package be.eliquidlab.app;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.gms.wearable.PutDataMapRequest;
import com.google.android.gms.wearable.PutDataRequest;
import com.google.android.gms.wearable.Wearable;

/** Brug tussen de web-app en het horloge: toestellen naar het horloge, ontvangen vullingen ophalen. */
@CapacitorPlugin(name = "WatchBridge")
public class WatchBridgePlugin extends Plugin {
  private static volatile WatchBridgePlugin active;

  @Override
  public void load() {
    active = this;
  }

  static void notifyActive() {
    WatchBridgePlugin p = active;
    if (p != null) {
      try {
        p.notifyListeners("watchFill", new JSObject());
      } catch (Exception ignored) {
      }
    }
  }

  @PluginMethod
  public void setDevices(PluginCall call) {
    String json = call.getString("json", "[]");
    PutDataMapRequest m = PutDataMapRequest.create("/devices");
    m.getDataMap().putString("json", json);
    m.getDataMap().putLong("ts", System.currentTimeMillis());
    PutDataRequest r = m.asPutDataRequest().setUrgent();
    Wearable.getDataClient(getContext()).putDataItem(r)
        .addOnSuccessListener(x -> call.resolve())
        .addOnFailureListener(e -> call.reject("Horloge niet bereikbaar: " + e.getMessage()));
  }

  @PluginMethod
  public void takePending(PluginCall call) {
    JSObject ret = new JSObject();
    ret.put("items", WatchListenerService.takeAll(getContext()));
    call.resolve(ret);
  }
}
