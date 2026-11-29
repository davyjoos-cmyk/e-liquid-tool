package be.eliquidlab.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.mutableStateOf
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.sp
import androidx.lifecycle.lifecycleScope
import androidx.wear.compose.material.MaterialTheme
import androidx.wear.compose.material.Text
import kotlinx.coroutines.async
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

/** Wordt geopend door de tegel of de lijst: logt de vulling meteen, meet daarna hartslag en locatie en sluit. */
class TapActivity : ComponentActivity() {
    private val status = mutableStateOf("❤️ hartslag meten…")

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // Opnieuw aangemaakt (bv. draaien/geheugen): de vulling is al gelogd, niet nog eens.
        if (savedInstanceState != null) { finish(); return }
        val dev = Store(this).device(intent.getStringExtra("id"))
        if (dev == null) { finish(); return }
        val f = FillSender.log(this, dev)
        setContent {
            MaterialTheme {
                Column(
                    Modifier.fillMaxSize(),
                    verticalArrangement = Arrangement.Center,
                    horizontalAlignment = Alignment.CenterHorizontally,
                ) {
                    Text("✓", fontSize = 40.sp, color = MaterialTheme.colors.primary)
                    Text("${dev.name}\n+${Logic.mlText(dev.ml)} ml", textAlign = TextAlign.Center, fontSize = 18.sp)
                    Text(status.value, textAlign = TextAlign.Center, fontSize = 13.sp, color = MaterialTheme.colors.onSurfaceVariant)
                }
            }
        }
        val ctx = applicationContext
        lifecycleScope.launch {
            val loc = async { FillSender.location(ctx) }
            val hr = FillSender.heartRate(ctx)
            val l = loc.await()
            if (hr != null || l != null) FillSender.put(ctx, f, hr, l)
            status.value = if (hr != null) "❤️ $hr bpm" else "bewaard"
            delay(1_200)
            finish()
        }
    }
}
