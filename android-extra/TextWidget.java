package be.eliquidlab.app;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

/** Hulpklasse voor de tekst-widgets (steep en voorraad). */
public final class TextWidget {
  private TextWidget() {}

  public static RemoteViews build(Context c, String title, String key, String act, int req) {
    RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_text);
    String body = c.getSharedPreferences("eliq", Context.MODE_PRIVATE).getString(key, "Open de app om te vernieuwen");
    v.setTextViewText(R.id.t_title, title);
    v.setTextViewText(R.id.t_body, body == null || body.isEmpty() ? "Niets te melden" : body);
    Intent i = new Intent(c, MainActivity.class);
    i.setAction(Intent.ACTION_MAIN);
    i.putExtra("act", act);
    i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
    PendingIntent p = PendingIntent.getActivity(c, req, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    v.setOnClickPendingIntent(R.id.t_root, p);
    return v;
  }

  public static void refresh(Context c) {
    AppWidgetManager m = AppWidgetManager.getInstance(c);
    for (int id : m.getAppWidgetIds(new ComponentName(c, SteepWidget.class)))
      m.updateAppWidget(id, build(c, "⏳ Steep", "w_steep", "steep", 21));
    for (int id : m.getAppWidgetIds(new ComponentName(c, StockWidget.class)))
      m.updateAppWidget(id, build(c, "📦 Voorraad laag", "w_stock", "inv", 22));
  }
}
