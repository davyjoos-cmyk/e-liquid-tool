package be.eliquidlab.app;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/** Ontvangt "Delen" van andere apps (bijv. Chrome) en geeft de tekst door aan de web-app. */
public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    handleShare(getIntent(), 1500);
  }

  @Override
  protected void onNewIntent(Intent intent) {
    super.onNewIntent(intent);
    setIntent(intent);
    handleShare(intent, 150);
  }

  private void handleShare(Intent i, long delayMs) {
    if (i == null || !Intent.ACTION_SEND.equals(i.getAction())) return;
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
    final String target = "https://localhost/index.html?" + b.build().getEncodedQuery();
    getBridge().getWebView().postDelayed(new Runnable() {
      @Override public void run() { getBridge().getWebView().loadUrl(target); }
    }, delayMs);
    i.setAction(Intent.ACTION_MAIN);
  }
}
