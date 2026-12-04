package be.eliquidlab.app;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.ContentUris;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.provider.MediaStore;
import android.provider.DocumentsContract;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.PluginMethod;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/** Back-up naar een map die de gebruiker kiest (ook een map in Google Drive of een SD-kaart). */
@CapacitorPlugin(name = "FolderBackup")
public class FolderBackupPlugin extends Plugin {
  private static final String PREFS = "eliq";
  private static final String KEY = "backupTree";

  private Uri tree() {
    String s = getContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(KEY, null);
    return s == null ? null : Uri.parse(s);
  }

  private String label(Uri u) {
    try {
      String id = DocumentsContract.getTreeDocumentId(u);
      return Uri.decode(id).replace("primary:", "Telefoon/");
    } catch (Exception e) {
      return u.toString();
    }
  }

  @PluginMethod
  public void pick(PluginCall call) {
    Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE);
    i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION
        | Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION | Intent.FLAG_GRANT_PREFIX_URI_PERMISSION);
    startActivityForResult(call, i, "pickResult");
  }

  @ActivityCallback
  private void pickResult(PluginCall call, ActivityResult result) {
    if (call == null) return;
    if (result.getResultCode() != Activity.RESULT_OK || result.getData() == null || result.getData().getData() == null) {
      call.reject("geannuleerd");
      return;
    }
    Uri u = result.getData().getData();
    try {
      getContext().getContentResolver().takePersistableUriPermission(u,
          Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
    } catch (Exception ignored) { }
    getContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString(KEY, u.toString()).apply();
    JSObject o = new JSObject();
    o.put("uri", u.toString());
    o.put("name", label(u));
    call.resolve(o);
  }

  @PluginMethod
  public void status(PluginCall call) {
    Uri t = tree();
    JSObject o = new JSObject();
    o.put("set", t != null);
    o.put("name", t == null ? "" : label(t));
    call.resolve(o);
  }

  /** Leest alle .json-bestanden in de map waarvan de naam met 'prefix' begint (voor synchronisatie tussen toestellen). */
  @PluginMethod
  public void readAll(PluginCall call) {
    Uri t = tree();
    String prefix = call.getString("prefix", "eliquid-sync-");
    if (t == null) { call.reject("geen map gekozen"); return; }
    try {
      ContentResolver cr = getContext().getContentResolver();
      String treeId = DocumentsContract.getTreeDocumentId(t);
      Uri children = DocumentsContract.buildChildDocumentsUriUsingTree(t, treeId);
      JSArray arr = new JSArray();
      Cursor c = cr.query(children, new String[]{DocumentsContract.Document.COLUMN_DOCUMENT_ID,
          DocumentsContract.Document.COLUMN_DISPLAY_NAME}, null, null, null);
      if (c != null) {
        try {
          while (c.moveToNext()) {
            String id = c.getString(0), dn = c.getString(1);
            if (dn == null || !dn.startsWith(prefix) || !dn.endsWith(".json")) continue;
            InputStream is = cr.openInputStream(DocumentsContract.buildDocumentUriUsingTree(t, id));
            if (is == null) continue;
            try {
              ByteArrayOutputStream bo = new ByteArrayOutputStream();
              byte[] buf = new byte[16384];
              int n;
              while ((n = is.read(buf)) > 0) {
                bo.write(buf, 0, n);
                if (bo.size() > 16 * 1024 * 1024) break;
              }
              JSObject o = new JSObject();
              o.put("name", dn);
              o.put("data", new String(bo.toByteArray(), StandardCharsets.UTF_8));
              arr.put(o);
            } finally { is.close(); }
          }
        } finally { c.close(); }
      }
      JSObject res = new JSObject();
      res.put("files", arr);
      call.resolve(res);
    } catch (Exception e) {
      call.reject("lezen mislukt: " + e.getMessage());
    }
  }

  @PluginMethod
  public void write(PluginCall call) {
    Uri t = tree();
    String name = call.getString("name");
    String data = call.getString("data");
    int keep = call.getInt("keep", 14);
    if (t == null) { call.reject("geen map gekozen"); return; }
    if (name == null || data == null) { call.reject("naam of gegevens ontbreken"); return; }
    try {
      ContentResolver cr = getContext().getContentResolver();
      String treeId = DocumentsContract.getTreeDocumentId(t);
      Uri parent = DocumentsContract.buildDocumentUriUsingTree(t, treeId);
      Uri children = DocumentsContract.buildChildDocumentsUriUsingTree(t, treeId);
      List<String[]> mine = new ArrayList<>();
      Cursor c = cr.query(children, new String[]{DocumentsContract.Document.COLUMN_DOCUMENT_ID,
          DocumentsContract.Document.COLUMN_DISPLAY_NAME}, null, null, null);
      if (c != null) {
        try {
          while (c.moveToNext()) {
            String id = c.getString(0), dn = c.getString(1);
            if (dn != null && (dn.startsWith("eliquid-backup-") || dn.equals(name))) mine.add(new String[]{dn, id});
          }
        } finally { c.close(); }
      }
      for (String[] m : mine) {
        if (m[0].equals(name)) {
          DocumentsContract.deleteDocument(cr, DocumentsContract.buildDocumentUriUsingTree(t, m[1]));
        }
      }
      Uri doc = DocumentsContract.createDocument(cr, parent, "application/json", name);
      if (doc == null) { call.reject("bestand maken mislukt"); return; }
      OutputStream os = cr.openOutputStream(doc, "wt");
      if (os == null) { call.reject("schrijven mislukt"); return; }
      try { os.write(data.getBytes(StandardCharsets.UTF_8)); } finally { os.close(); }
      // oude back-ups opruimen: de nieuwste 'keep' blijven staan
      List<String[]> old = new ArrayList<>();
      for (String[] m : mine) if (!m[0].equals(name)) old.add(m);
      Collections.sort(old, (a, b) -> b[0].compareTo(a[0]));
      for (int k = Math.max(0, keep - 1); k < old.size(); k++) {
        try { DocumentsContract.deleteDocument(cr, DocumentsContract.buildDocumentUriUsingTree(t, old.get(k)[1])); }
        catch (Exception ignored) { }
      }
      call.resolve();
    } catch (Exception e) {
      call.reject("back-up mislukt: " + e.getMessage());
    }
  }

  /** Slaat een back-up op in Downloads/E-Liquid Lab (MediaStore, geen extra toestemming nodig, Android 10+). */
  @PluginMethod
  public void saveDownload(PluginCall call) {
    String name = call.getString("name");
    String data = call.getString("data");
    int keep = call.getInt("keep", 30);
    if (name == null || data == null) { call.reject("naam of gegevens ontbreken"); return; }
    if (Build.VERSION.SDK_INT < 29) { call.reject("Opslaan in Downloads vraagt Android 10 of nieuwer"); return; }
    try {
      ContentResolver cr = getContext().getContentResolver();
      Uri coll = MediaStore.Downloads.EXTERNAL_CONTENT_URI;
      String rel = "Download/E-Liquid Lab/";
      List<Object[]> mine = new ArrayList<>();
      Cursor c = cr.query(coll, new String[]{MediaStore.MediaColumns._ID, MediaStore.MediaColumns.DISPLAY_NAME},
          MediaStore.MediaColumns.RELATIVE_PATH + "=? AND " + MediaStore.MediaColumns.DISPLAY_NAME + " LIKE ?",
          new String[]{rel, "eliquid-backup-%"}, null);
      if (c != null) {
        try {
          while (c.moveToNext()) mine.add(new Object[]{c.getString(1), c.getLong(0)});
        } finally { c.close(); }
      }
      for (Object[] m : mine) {
        if (name.equals(m[0])) {
          try { cr.delete(ContentUris.withAppendedId(coll, (Long) m[1]), null, null); } catch (Exception ignored) { }
        }
      }
      ContentValues v = new ContentValues();
      v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
      v.put(MediaStore.MediaColumns.MIME_TYPE, "application/json");
      v.put(MediaStore.MediaColumns.RELATIVE_PATH, rel);
      v.put(MediaStore.MediaColumns.IS_PENDING, 1);
      Uri u = cr.insert(coll, v);
      if (u == null) { call.reject("bestand maken mislukt"); return; }
      OutputStream os = cr.openOutputStream(u, "wt");
      if (os == null) { call.reject("schrijven mislukt"); return; }
      try { os.write(data.getBytes(StandardCharsets.UTF_8)); } finally { os.close(); }
      ContentValues done = new ContentValues();
      done.put(MediaStore.MediaColumns.IS_PENDING, 0);
      cr.update(u, done, null, null);
      List<Object[]> old = new ArrayList<>();
      for (Object[] m : mine) if (!name.equals(m[0])) old.add(m);
      Collections.sort(old, (a, b) -> ((String) b[0]).compareTo((String) a[0]));
      for (int k = Math.max(0, keep - 1); k < old.size(); k++) {
        try { cr.delete(ContentUris.withAppendedId(coll, (Long) old.get(k)[1]), null, null); }
        catch (Exception ignored) { }
      }
      JSObject o = new JSObject();
      o.put("path", rel + name);
      call.resolve(o);
    } catch (Exception e) {
      call.reject("opslaan in Downloads mislukt: " + e.getMessage());
    }
  }
}
