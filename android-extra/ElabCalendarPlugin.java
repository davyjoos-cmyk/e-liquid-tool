package be.eliquidlab.app;

import android.Manifest;
import android.content.ContentUris;
import android.content.ContentValues;
import android.database.Cursor;
import android.net.Uri;
import android.provider.CalendarContract;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.util.TimeZone;

/** Zet steep-klaar en alarmen in de agenda van de telefoon. */
@CapacitorPlugin(
    name = "ElabCalendar",
    permissions = {
      @Permission(strings = {Manifest.permission.READ_CALENDAR, Manifest.permission.WRITE_CALENDAR}, alias = "calendar")
    })
public class ElabCalendarPlugin extends Plugin {
  private boolean granted() {
    return getPermissionState("calendar") == PermissionState.GRANTED;
  }

  @PluginMethod
  public void status(PluginCall call) {
    JSObject r = new JSObject();
    r.put("granted", granted());
    call.resolve(r);
  }

  @PluginMethod
  public void requestAccess(PluginCall call) {
    if (granted()) {
      status(call);
      return;
    }
    requestPermissionForAlias("calendar", call, "accessCb");
  }

  @PermissionCallback
  private void accessCb(PluginCall call) {
    status(call);
  }

  private long calendarId() {
    long best = -1;
    Cursor c = getContext().getContentResolver().query(
        CalendarContract.Calendars.CONTENT_URI,
        new String[] {CalendarContract.Calendars._ID, CalendarContract.Calendars.ACCOUNT_TYPE},
        CalendarContract.Calendars.CALENDAR_ACCESS_LEVEL + ">=500 AND " + CalendarContract.Calendars.VISIBLE + "=1",
        null, null);
    if (c != null) {
      try {
        while (c.moveToNext()) {
          long id = c.getLong(0);
          if (best < 0) best = id;
          if ("com.google".equals(c.getString(1))) {
            best = id;
            break;
          }
        }
      } finally {
        c.close();
      }
    }
    return best;
  }

  @PluginMethod
  public void add(PluginCall call) {
    if (!granted()) {
      call.reject("geen toegang tot de agenda");
      return;
    }
    try {
      long cal = calendarId();
      if (cal < 0) {
        call.reject("geen agenda gevonden");
        return;
      }
      long start = (long) call.getDouble("start", 0.0).doubleValue();
      long end = (long) call.getDouble("end", (double) (start + 1800000L)).doubleValue();
      ContentValues v = new ContentValues();
      v.put(CalendarContract.Events.CALENDAR_ID, cal);
      v.put(CalendarContract.Events.TITLE, call.getString("title", "E-Liquid Lab"));
      v.put(CalendarContract.Events.DESCRIPTION, call.getString("desc", ""));
      v.put(CalendarContract.Events.DTSTART, start);
      v.put(CalendarContract.Events.DTEND, end);
      v.put(CalendarContract.Events.EVENT_TIMEZONE, TimeZone.getDefault().getID());
      Uri u = getContext().getContentResolver().insert(CalendarContract.Events.CONTENT_URI, v);
      if (u == null) {
        call.reject("toevoegen mislukt");
        return;
      }
      JSObject r = new JSObject();
      r.put("id", String.valueOf(ContentUris.parseId(u)));
      call.resolve(r);
    } catch (Exception e) {
      call.reject(String.valueOf(e.getMessage()));
    }
  }

  @PluginMethod
  public void remove(PluginCall call) {
    if (!granted()) {
      call.reject("geen toegang tot de agenda");
      return;
    }
    try {
      long id = Long.parseLong(call.getString("id", "0"));
      getContext().getContentResolver().delete(ContentUris.withAppendedId(CalendarContract.Events.CONTENT_URI, id), null, null);
      call.resolve();
    } catch (Exception e) {
      call.reject(String.valueOf(e.getMessage()));
    }
  }
}
