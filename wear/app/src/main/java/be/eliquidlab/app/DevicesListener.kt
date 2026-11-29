package be.eliquidlab.app

import com.google.android.gms.wearable.DataEvent
import com.google.android.gms.wearable.DataEventBuffer
import com.google.android.gms.wearable.DataMapItem
import com.google.android.gms.wearable.WearableListenerService

/** Ontvangt de lijst met toestellen van de telefoon en ververst de tegel. */
class DevicesListener : WearableListenerService() {
    override fun onDataChanged(events: DataEventBuffer) {
        for (ev in events) {
            if (ev.type != DataEvent.TYPE_CHANGED || ev.dataItem.uri.path != "/devices") continue
            val m = DataMapItem.fromDataItem(ev.dataItem).dataMap
            Store(this).saveDevices(m.getString("json") ?: "[]", m.getLong("ts"))
            FillSender.refreshTile(this)
        }
    }
}
