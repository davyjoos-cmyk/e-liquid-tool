package be.eliquidlab.app;

import android.content.Context;
import android.content.SharedPreferences;
import android.net.Uri;
import com.google.android.gms.wearable.DataEvent;
import com.google.android.gms.wearable.DataEventBuffer;
import com.google.android.gms.wearable.DataItem;
import com.google.android.gms.wearable.DataMapItem;
import com.google.android.gms.wearable.Wearable;
import com.google.android.gms.wearable.WearableListenerService;
import org.json.JSONArray;
import org.json.JSONObject;

/** Ontvangt vullingen en "ongedaan maken" van het horloge, ook als de app dicht is, en zet ze in een wachtrij. */
public class WatchListenerService extends WearableListenerService {
  static final Object LOCK = new Object();
  static final String PREFS = "eliq_watch", KEY = "q";

  @Override
  public void onDataChanged(DataEventBuffer events) {
    boolean added = false;
    for (DataEvent ev : events) {
      if (ev.getType() != DataEvent.TYPE_CHANGED) continue;
      DataItem item = ev.getDataItem();
      Uri uri = item.getUri();
      String path = uri.getPath() == null ? "" : uri.getPath();
      String kind = path.startsWith("/fill/") ? "fill" : path.startsWith("/undo/") ? "undo" : null;
      if (kind == null) continue;
      try {
        String json = DataMapItem.fromDataItem(item).getDataMap().getString("json");
        if (json == null) continue;
        JSONObject o = new JSONObject(json);
        o.put("kind", kind);
        enqueue(this, o);
        added = true;
      } catch (Exception ignored) {
      }
      Wearable.getDataClient(this).deleteDataItems(uri);
    }
    if (added) WatchBridgePlugin.notifyActive();
  }

  static void enqueue(Context c, JSONObject o) throws Exception {
    synchronized (LOCK) {
      SharedPreferences p = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
      JSONArray a = new JSONArray(p.getString(KEY, "[]"));
      a.put(o);
      while (a.length() > 2000) a.remove(0);
      p.edit().putString(KEY, a.toString()).commit();
    }
  }

  static String takeAll(Context c) {
    synchronized (LOCK) {
      SharedPreferences p = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
      String s = p.getString(KEY, "[]");
      p.edit().putString(KEY, "[]").commit();
      return s;
    }
  }
}
