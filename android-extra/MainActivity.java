package be.eliquidlab.app;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/** Deelmenu, snelkoppelingen, widget en tegel sturen hier naartoe. */
public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    registerPlugin(FolderBackupPlugin.class);
    registerPlugin(WidgetBridgePlugin.class);
    registerPlugin(AppUpdatePlugin.class);
    registerPlugin(OcrPlugin.class);
    registerPlugin(LabelPrintPlugin.class);
    registerPlugin(ElabCalendarPlugin.class);
    registerPlugin(WatchBridgePlugin.class);
    super.onCreate(savedInstanceState);
    handle(getIntent(), true);
  }

  @Override
  protected void onNewIntent(Intent intent) {
    super.onNewIntent(intent);
    setIntent(intent);
    handle(intent, false);
  }

  private void handle(Intent i, boolean cold) {
    if (i == null) return;
    String act = i.getStringExtra("act");
    if (act != null && !act.isEmpty()) {
      i.removeExtra("act");
      act = act.replaceAll("[^a-z]", "");
      if (cold) {
        run("https://localhost/index.html?act=" + act, 1500, true);
      } else {
        run("window.natAct&&natAct('" + act + "')", 120, false);
      }
      return;
    }
    if (!Intent.ACTION_SEND.equals(i.getAction())) return;
    String text = i.getStringExtra(Intent.EXTRA_TEXT);
    String title = i.getStringExtra(Intent.EXTRA_SUBJECT);
    if (text == null && title == null) return;
    String body = text == null ? "" : text;
    String url = "";
    Matcher m = Pattern.compile("https?://\\S+").matcher(body);
    if (m.find()) {
      url = m.group();
      body = body.replace(url, "").trim();
    }
    Uri.Builder b = new Uri.Builder()
        .appendQueryParameter("title", title == null ? "" : title)
        .appendQueryParameter("text", body)
        .appendQueryParameter("url", url);
    run("https://localhost/index.html?" + b.build().getEncodedQuery(), cold ? 1500 : 150, true);
    i.setAction(Intent.ACTION_MAIN);
  }

  private void run(final String what, long delayMs, final boolean isUrl) {
    getBridge().getWebView().postDelayed(new Runnable() {
      @Override public void run() {
        if (isUrl) getBridge().getWebView().loadUrl(what);
        else getBridge().getWebView().evaluateJavascript(what, null);
      }
    }, delayMs);
  }
}
