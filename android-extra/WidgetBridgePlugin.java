package be.eliquidlab.app;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** De web-app zet hier de tekst van de widget ("ml vandaag"). */
@CapacitorPlugin(name = "WidgetBridge")
public class WidgetBridgePlugin extends Plugin {
  @PluginMethod
  public void setStats(PluginCall call) {
    Context c = getContext();
    c.getSharedPreferences("eliq", Context.MODE_PRIVATE).edit().putString("line", call.getString("line", "")).apply();
    AppWidgetManager m = AppWidgetManager.getInstance(c);
    int[] ids = m.getAppWidgetIds(new ComponentName(c, ElabWidget.class));
    for (int id : ids) m.updateAppWidget(id, ElabWidget.build(c));
    call.resolve();
  }

  @PluginMethod
  public void setData(PluginCall call) {
    Context c = getContext();
    c.getSharedPreferences("eliq", Context.MODE_PRIVATE).edit()
        .putString("w_steep", call.getString("steep", ""))
        .putString("w_stock", call.getString("stock", "")).apply();
    TextWidget.refresh(c);
    call.resolve();
  }
}
