package be.eliquidlab.app;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

public class ElabWidget extends AppWidgetProvider {
  @Override
  public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
    for (int id : ids) m.updateAppWidget(id, build(c));
  }

  public static RemoteViews build(Context c) {
    RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_elab);
    String line = c.getSharedPreferences("eliq", Context.MODE_PRIVATE).getString("line", "E-Liquid Lab");
    v.setTextViewText(R.id.w_line, line == null || line.isEmpty() ? "E-Liquid Lab" : line);
    v.setOnClickPendingIntent(R.id.w_fill, pi(c, "fill", 11));
    v.setOnClickPendingIntent(R.id.w_pods, pi(c, "pods", 12));
    v.setOnClickPendingIntent(R.id.w_line, pi(c, "today", 13));
    return v;
  }

  static PendingIntent pi(Context c, String act, int req) {
    Intent i = new Intent(c, MainActivity.class);
    i.setAction(Intent.ACTION_MAIN);
    i.putExtra("act", act);
    i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
    return PendingIntent.getActivity(c, req, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
  }
}
