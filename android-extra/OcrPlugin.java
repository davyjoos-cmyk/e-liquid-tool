package be.eliquidlab.app;

import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.util.Base64;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.gms.tasks.OnFailureListener;
import com.google.android.gms.tasks.OnSuccessListener;
import com.google.mlkit.vision.common.InputImage;
import com.google.mlkit.vision.text.Text;
import com.google.mlkit.vision.text.TextRecognition;
import com.google.mlkit.vision.text.TextRecognizer;
import com.google.mlkit.vision.text.latin.TextRecognizerOptions;

/** Tekst uit een foto lezen (ML Kit, werkt zonder internet). */
@CapacitorPlugin(name = "Ocr")
public class OcrPlugin extends Plugin {
  @PluginMethod
  public void recognize(final PluginCall call) {
    String data = call.getString("data");
    if (data == null || data.isEmpty()) {
      call.reject("geen afbeelding");
      return;
    }
    try {
      byte[] b = Base64.decode(data, Base64.DEFAULT);
      Bitmap bmp = BitmapFactory.decodeByteArray(b, 0, b.length);
      if (bmp == null) {
        call.reject("afbeelding onleesbaar");
        return;
      }
      final TextRecognizer rec = TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS);
      rec.process(InputImage.fromBitmap(bmp, 0))
          .addOnSuccessListener(new OnSuccessListener<Text>() {
            @Override public void onSuccess(Text t) {
              JSObject r = new JSObject();
              r.put("text", t.getText());
              call.resolve(r);
              rec.close();
            }
          })
          .addOnFailureListener(new OnFailureListener() {
            @Override public void onFailure(Exception e) {
              call.reject(String.valueOf(e.getMessage()));
              rec.close();
            }
          });
    } catch (Exception e) {
      call.reject(String.valueOf(e.getMessage()));
    }
  }
}
