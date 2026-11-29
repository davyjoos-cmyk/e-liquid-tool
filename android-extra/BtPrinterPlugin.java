package be.eliquidlab.app;

import android.Manifest;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothDevice;
import android.bluetooth.BluetoothSocket;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Color;
import android.os.Build;
import android.util.Base64;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.io.ByteArrayOutputStream;
import java.io.OutputStream;
import java.util.Set;
import java.util.UUID;

/** Bluetooth-labelprinter (58 mm thermisch, ESC/POS, zoals de SK58): gekoppelde printers tonen en een etiket als raster afdrukken. */
@CapacitorPlugin(name = "BtPrinter", permissions = {
    @Permission(strings = {Manifest.permission.BLUETOOTH_CONNECT}, alias = "bt")
})
public class BtPrinterPlugin extends Plugin {
  private static final UUID SPP = UUID.fromString("00001101-0000-1000-8000-00805F9B34FB");

  private boolean allowed() {
    return Build.VERSION.SDK_INT < 31 || getPermissionState("bt") == PermissionState.GRANTED;
  }

  @PluginMethod
  public void list(PluginCall call) {
    if (!allowed()) {
      requestPermissionForAlias("bt", call, "listPerm");
      return;
    }
    doList(call);
  }

  @PermissionCallback
  private void listPerm(PluginCall call) {
    if (!allowed()) { call.reject("Bluetooth-toestemming geweigerd"); return; }
    doList(call);
  }

  private void doList(PluginCall call) {
    try {
      BluetoothAdapter ad = BluetoothAdapter.getDefaultAdapter();
      if (ad == null) { call.reject("Geen Bluetooth op dit toestel"); return; }
      if (!ad.isEnabled()) { call.reject("Zet Bluetooth aan en koppel de printer eerst in de Android-instellingen"); return; }
      JSArray arr = new JSArray();
      Set<BluetoothDevice> set = ad.getBondedDevices();
      if (set != null) {
        for (BluetoothDevice d : set) {
          JSObject o = new JSObject();
          o.put("name", d.getName() == null ? d.getAddress() : d.getName());
          o.put("address", d.getAddress());
          arr.put(o);
        }
      }
      JSObject r = new JSObject();
      r.put("devices", arr);
      call.resolve(r);
    } catch (Exception e) {
      call.reject(String.valueOf(e.getMessage()));
    }
  }

  @PluginMethod
  public void print(PluginCall call) {
    if (!allowed()) {
      requestPermissionForAlias("bt", call, "printPerm");
      return;
    }
    doPrint(call);
  }

  @PermissionCallback
  private void printPerm(PluginCall call) {
    if (!allowed()) { call.reject("Bluetooth-toestemming geweigerd"); return; }
    doPrint(call);
  }

  private void doPrint(final PluginCall call) {
    final String address = call.getString("address");
    final String data = call.getString("data");
    final int dots = Math.max(64, Math.min(832, call.getInt("dots", 384)));
    final int density = call.getInt("threshold", 150);
    if (address == null || address.isEmpty()) { call.reject("Kies eerst een printer"); return; }
    if (data == null || data.isEmpty()) { call.reject("geen afbeelding"); return; }
    new Thread(new Runnable() {
      @Override public void run() {
        BluetoothSocket sock = null;
        try {
          byte[] raw = Base64.decode(data, Base64.DEFAULT);
          Bitmap src = BitmapFactory.decodeByteArray(raw, 0, raw.length);
          if (src == null) { call.reject("afbeelding onleesbaar"); return; }
          int w = dots;
          int h = Math.max(1, Math.round(src.getHeight() * (w / (float) src.getWidth())));
          Bitmap bg = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
          Canvas cv = new Canvas(bg);
          cv.drawColor(Color.WHITE);
          cv.drawBitmap(Bitmap.createScaledBitmap(src, w, h, true), 0, 0, null);
          int bytesPerRow = (w + 7) / 8;
          byte[] img = new byte[bytesPerRow * h];
          int[] px = new int[w];
          for (int y = 0; y < h; y++) {
            bg.getPixels(px, 0, w, 0, y, w, 1);
            for (int x = 0; x < w; x++) {
              int c = px[x];
              int a = Color.alpha(c);
              int lum = (Color.red(c) * 30 + Color.green(c) * 59 + Color.blue(c) * 11) / 100;
              if (a > 40 && lum < density) img[y * bytesPerRow + (x >> 3)] |= (byte) (0x80 >> (x & 7));
            }
          }
          BluetoothAdapter ad = BluetoothAdapter.getDefaultAdapter();
          BluetoothDevice dev = ad.getRemoteDevice(address);
          ad.cancelDiscovery();
          sock = dev.createRfcommSocketToServiceRecord(SPP);
          sock.connect();
          OutputStream os = sock.getOutputStream();
          os.write(new byte[] {0x1B, 0x40}); // ESC @ init
          int rows = 0;
          while (rows < h) {
            int n = Math.min(128, h - rows);
            ByteArrayOutputStream b = new ByteArrayOutputStream();
            b.write(new byte[] {0x1D, 0x76, 0x30, 0x00, (byte) (bytesPerRow & 0xFF), (byte) (bytesPerRow >> 8), (byte) (n & 0xFF), (byte) (n >> 8)});
            b.write(img, rows * bytesPerRow, n * bytesPerRow);
            os.write(b.toByteArray());
            os.flush();
            rows += n;
            Thread.sleep(60);
          }
          os.write(new byte[] {0x1B, 0x64, 0x03}); // 3 regels doorvoeren
          os.flush();
          Thread.sleep(700);
          call.resolve();
        } catch (Exception e) {
          call.reject(String.valueOf(e.getMessage()));
        } finally {
          try { if (sock != null) sock.close(); } catch (Exception ignored) {}
        }
      }
    }).start();
  }
}
