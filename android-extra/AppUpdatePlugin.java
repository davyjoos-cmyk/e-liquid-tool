package be.eliquidlab.app;

import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/** Haalt de nieuwste apk op (GitHub Release) en start de installatie. */
@CapacitorPlugin(name = "AppUpdate")
public class AppUpdatePlugin extends Plugin {
  @PluginMethod
  public void install(final PluginCall call) {
    final String url = call.getString("url");
    final String current = call.getString("current", "");
    if (url == null || !url.startsWith("https://")) {
      call.reject("ongeldige link");
      return;
    }
    final Context c = getContext();
    if (Build.VERSION.SDK_INT >= 26 && !c.getPackageManager().canRequestPackageInstalls()) {
      Intent s = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + c.getPackageName()));
      s.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
      c.startActivity(s);
      JSObject r = new JSObject();
      r.put("needPermission", true);
      call.resolve(r);
      return;
    }
    new Thread(new Runnable() {
      @Override public void run() {
        try {
          File out = new File(c.getCacheDir(), "update.apk");
          HttpURLConnection h = (HttpURLConnection) new URL(url).openConnection();
          h.setInstanceFollowRedirects(true);
          h.setConnectTimeout(15000);
          h.setReadTimeout(30000);
          int code = h.getResponseCode();
          if (code >= 400) throw new Exception("HTTP " + code);
          long total = h.getContentLengthLong();
          InputStream in = h.getInputStream();
          FileOutputStream fo = new FileOutputStream(out);
          byte[] buf = new byte[32768];
          long done = 0;
          int last = -1;
          int n;
          while ((n = in.read(buf)) > 0) {
            fo.write(buf, 0, n);
            done += n;
            if (total > 0) {
              int p = (int) (done * 100 / total);
              if (p != last && p % 5 == 0) {
                last = p;
                JSObject e = new JSObject();
                e.put("pct", p);
                notifyListeners("progress", e);
              }
            }
          }
          fo.close();
          in.close();
          PackageInfo pi = c.getPackageManager().getPackageArchiveInfo(out.getAbsolutePath(), 0);
          String ver = pi != null && pi.versionName != null ? pi.versionName : "";
          JSObject r = new JSObject();
          r.put("version", ver);
          if (ver.isEmpty()) throw new Exception("apk onleesbaar");
          if (!current.isEmpty() && current.equals(ver)) {
            r.put("installed", false);
            call.resolve(r);
            return;
          }
          Uri uri = FileProvider.getUriForFile(c, c.getPackageName() + ".fileprovider", out);
          Intent i = new Intent(Intent.ACTION_VIEW);
          i.setDataAndType(uri, "application/vnd.android.package-archive");
          i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
          c.startActivity(i);
          r.put("installed", true);
          call.resolve(r);
        } catch (Exception e) {
          call.reject(String.valueOf(e.getMessage()));
        }
      }
    }).start();
  }
}
