package be.eliquidlab.app;

import android.content.Context;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Afdrukken via het Android-afdrukmenu (elke printer of afdrukservice die je telefoon kent, ook PDF). */
@CapacitorPlugin(name = "LabelPrint")
public class LabelPrintPlugin extends Plugin {
  private WebView keep;

  @PluginMethod
  public void printPage(final PluginCall call) {
    final String name = call.getString("name", "E-Liquid Lab");
    getActivity().runOnUiThread(new Runnable() {
      @Override public void run() {
        try {
          PrintManager pm = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
          pm.print(name, getBridge().getWebView().createPrintDocumentAdapter(name), new PrintAttributes.Builder().build());
          call.resolve();
        } catch (Exception e) {
          call.reject(String.valueOf(e.getMessage()));
        }
      }
    });
  }

  @PluginMethod
  public void printImage(final PluginCall call) {
    final String data = call.getString("data");
    final String name = call.getString("name", "Etiket");
    final double w = call.getDouble("wmm", 50.0);
    final double h = call.getDouble("hmm", 30.0);
    if (data == null || data.isEmpty()) {
      call.reject("geen afbeelding");
      return;
    }
    getActivity().runOnUiThread(new Runnable() {
      @Override public void run() {
        try {
          final WebView wv = new WebView(getActivity());
          keep = wv;
          wv.setWebViewClient(new WebViewClient() {
            @Override public void onPageFinished(WebView v, String u) {
              try {
                PrintManager pm = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
                PrintAttributes.MediaSize ms = new PrintAttributes.MediaSize("elab_label", "Etiket",
                    (int) Math.round(w / 25.4 * 1000), (int) Math.round(h / 25.4 * 1000));
                PrintAttributes at = new PrintAttributes.Builder().setMediaSize(ms)
                    .setMinMargins(PrintAttributes.Margins.NO_MARGINS).build();
                pm.print(name, v.createPrintDocumentAdapter(name), at);
                call.resolve();
              } catch (Exception e) {
                call.reject(String.valueOf(e.getMessage()));
              }
            }
          });
          String html = "<html><body style='margin:0'><img src='data:image/png;base64," + data
              + "' style='width:100%;height:auto;display:block'/></body></html>";
          wv.loadDataWithBaseURL(null, html, "text/html", "utf-8", null);
        } catch (Exception e) {
          call.reject(String.valueOf(e.getMessage()));
        }
      }
    });
  }
}
