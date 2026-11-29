package be.eliquidlab.app

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.style.TextAlign
import androidx.wear.compose.foundation.lazy.ScalingLazyColumn
import androidx.wear.compose.material.Chip
import androidx.wear.compose.material.ChipDefaults
import androidx.wear.compose.material.MaterialTheme
import androidx.wear.compose.material.Text
import com.google.android.gms.wearable.DataMapItem
import com.google.android.gms.wearable.Wearable
import java.util.Calendar

/** Lijst met alle toestellen, laatste vulling ongedaan maken, en toestemmingen vragen. */
class MainActivity : ComponentActivity() {
    private val tick = mutableIntStateOf(0)
    private val perms = registerForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) { }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val need = listOf(Manifest.permission.BODY_SENSORS, Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION)
            .filter { checkSelfPermission(it) != PackageManager.PERMISSION_GRANTED }
        if (need.isNotEmpty()) perms.launch(need.toTypedArray())
        setContent { MaterialTheme { Screen() } }
    }

    override fun onResume() {
        super.onResume()
        tick.intValue++
        // Bij de eerste start de toestellen ophalen die de telefoon al eerder klaarzette.
        Wearable.getDataClient(this).getDataItems(Uri.Builder().scheme("wear").path("/devices").build())
            .addOnSuccessListener { buf ->
                try {
                    for (item in buf) {
                        val m = DataMapItem.fromDataItem(item).dataMap
                        Store(this).saveDevices(m.getString("json") ?: "[]", m.getLong("ts"))
                    }
                } finally { buf.release() }
                tick.intValue++
                FillSender.refreshTile(this)
            }
    }

    private fun day0(): Long = Calendar.getInstance().apply {
        set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0)
    }.timeInMillis

    @androidx.compose.runtime.Composable
    private fun Screen() {
        tick.intValue
        val st = Store(this)
        val now = System.currentTimeMillis()
        val own = st.own()
        val devs = Logic.top4(st.devices(), own, st.phoneTs(), day0()) +
            st.devices().filter { d -> Logic.top4(st.devices(), own, st.phoneTs(), day0()).none { it.id == d.id } }
        val last = own.maxByOrNull { it.t }
        ScalingLazyColumn(Modifier.fillMaxWidth()) {
            item { Text("💧 Vulling", style = MaterialTheme.typography.title3) }
            if (devs.isEmpty()) {
                item { Text("Open E-Liquid Lab op je telefoon, dan verschijnen je toestellen hier.", textAlign = TextAlign.Center) }
            }
            devs.forEach { d ->
                item {
                    Chip(
                        onClick = { startActivity(Intent(this@MainActivity, TapActivity::class.java).putExtra("id", d.id)) },
                        label = { Text("${d.name} · +${Logic.mlText(d.ml)} ml", maxLines = 1) },
                        secondaryLabel = { Text(Logic.line(d, own, now) + " · vandaag " + Logic.todayOf(d, own, st.phoneTs(), day0()) + "×", maxLines = 2) },
                        colors = ChipDefaults.primaryChipColors(),
                        modifier = Modifier.fillMaxWidth(),
                    )
                }
            }
            if (last != null && Logic.canUndo(last.t, now)) {
                val name = st.device(last.id)?.name ?: "toestel"
                item {
                    Chip(
                        onClick = { FillSender.undo(this@MainActivity, last); tick.intValue++ },
                        label = { Text("↩️ Laatste ongedaan maken") },
                        secondaryLabel = { Text("$name · ${Logic.sinceText(now - last.t)} geleden") },
                        colors = ChipDefaults.secondaryChipColors(),
                        modifier = Modifier.fillMaxWidth(),
                    )
                }
            }
        }
    }
}
