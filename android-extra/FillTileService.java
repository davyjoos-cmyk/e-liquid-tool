package be.eliquidlab.app;

import android.app.PendingIntent;
import android.content.Intent;
import android.os.Build;
import android.service.quicksettings.Tile;
import android.service.quicksettings.TileService;
import androidx.annotation.RequiresApi;

/** Tegel in de snelle instellingen: opent meteen het scherm om een vulling te loggen. */
@RequiresApi(api = Build.VERSION_CODES.N)
public class FillTileService extends TileService {
  @Override
  public void onStartListening() {
    Tile t = getQsTile();
    if (t != null) {
      t.setState(Tile.STATE_INACTIVE);
      t.updateTile();
    }
  }

  @Override
  public void onClick() {
    Intent i = new Intent(this, MainActivity.class);
    i.setAction(Intent.ACTION_MAIN);
    i.putExtra("act", "fill");
    i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
    if (Build.VERSION.SDK_INT >= 34) {
      PendingIntent p = PendingIntent.getActivity(this, 21, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
      startActivityAndCollapse(p);
    } else {
      startActivityAndCollapse(i);
    }
  }
}
