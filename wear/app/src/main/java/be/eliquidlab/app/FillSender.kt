package be.eliquidlab.app

import android.Manifest
import android.annotation.SuppressLint
import android.content.Context
import android.content.pm.PackageManager
import android.location.Location
import android.os.VibrationEffect
import android.os.Vibrator
import androidx.health.services.client.HealthServices
import androidx.health.services.client.MeasureCallback
import androidx.health.services.client.data.Availability
import androidx.health.services.client.data.DataPointContainer
import androidx.health.services.client.data.DataType
import androidx.health.services.client.data.DeltaDataType
import androidx.wear.tiles.TileService
import com.google.android.gms.location.LocationServices
import com.google.android.gms.location.Priority
import com.google.android.gms.tasks.CancellationTokenSource
import com.google.android.gms.wearable.PutDataMapRequest
import com.google.android.gms.wearable.Wearable
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlinx.coroutines.tasks.await
import kotlinx.coroutines.withTimeoutOrNull
import org.json.JSONObject
import java.util.UUID
import kotlin.coroutines.resume
import kotlin.math.roundToInt

/** Verstuurt vullingen en "ongedaan maken" naar de telefoon. Google Play-services bewaart ze tot er verbinding is. */
object FillSender {

    /** Logt meteen (zonder hartslag of locatie) en geeft de vulling terug. */
    fun log(ctx: Context, dev: Dev): OwnFill {
        val f = OwnFill(UUID.randomUUID().toString(), dev.id, System.currentTimeMillis())
        Store(ctx).addOwn(f)
        put(ctx, f, null, null)
        vibrate(ctx)
        refreshTile(ctx)
        return f
    }

    /** Zelfde vulling opnieuw, nu met hartslag en/of locatie: de telefoon voegt ze samen op u. */
    fun put(ctx: Context, f: OwnFill, hr: Int?, loc: Location?) {
        val o = JSONObject().put("u", f.u).put("id", f.id).put("t", f.t)
        if (hr != null) o.put("hr", hr)
        if (loc != null) {
            o.put("lat", loc.latitude).put("lon", loc.longitude).put("acc", loc.accuracy.toDouble())
            if (loc.hasSpeed()) o.put("spd", loc.speed.toDouble())
        }
        val m = PutDataMapRequest.create("/fill/${f.u}")
        m.dataMap.putString("json", o.toString())
        Wearable.getDataClient(ctx).putDataItem(m.asPutDataRequest().setUrgent())
    }

    fun undo(ctx: Context, f: OwnFill) {
        val u = UUID.randomUUID().toString()
        val m = PutDataMapRequest.create("/undo/$u")
        m.dataMap.putString("json", JSONObject().put("u", u).put("ref", f.u).toString())
        Wearable.getDataClient(ctx).putDataItem(m.asPutDataRequest().setUrgent())
        Store(ctx).removeOwn(f.u)
        refreshTile(ctx)
    }

    fun refreshTile(ctx: Context) {
        try { TileService.getUpdater(ctx).requestUpdate(FillTileService::class.java) } catch (_: Exception) {}
    }

    private fun vibrate(ctx: Context) {
        try {
            ctx.getSystemService(Vibrator::class.java)?.vibrate(VibrationEffect.createOneShot(80, VibrationEffect.DEFAULT_AMPLITUDE))
        } catch (_: Exception) {}
    }

    private fun has(ctx: Context, p: String) = ctx.checkSelfPermission(p) == PackageManager.PERMISSION_GRANTED

    /** Eén hartslagmeting, of null als het niet lukt binnen de tijd. */
    suspend fun heartRate(ctx: Context, timeoutMs: Long = 15_000): Int? {
        if (!has(ctx, Manifest.permission.BODY_SENSORS)) return null
        val client = HealthServices.getClient(ctx).measureClient
        var cb: MeasureCallback? = null
        return try {
            withTimeoutOrNull(timeoutMs) {
                suspendCancellableCoroutine { cont ->
                    val c = object : MeasureCallback {
                        override fun onAvailabilityChanged(dataType: DeltaDataType<*, *>, availability: Availability) {}
                        override fun onDataReceived(data: DataPointContainer) {
                            val v = data.getData(DataType.HEART_RATE_BPM).lastOrNull()?.value
                            if (v != null && v > 25 && cont.isActive) cont.resume(v.roundToInt())
                        }
                    }
                    cb = c
                    client.registerMeasureCallback(DataType.HEART_RATE_BPM, c)
                }
            }
        } catch (e: Exception) {
            null
        } finally {
            cb?.let { try { client.unregisterMeasureCallbackAsync(DataType.HEART_RATE_BPM, it) } catch (_: Exception) {} }
        }
    }

    /** Huidige locatie (snel, zuinig), anders de laatst bekende. De telefoon maakt er een tag van en gooit ze weg. */
    @SuppressLint("MissingPermission")
    suspend fun location(ctx: Context): Location? {
        if (!has(ctx, Manifest.permission.ACCESS_FINE_LOCATION) && !has(ctx, Manifest.permission.ACCESS_COARSE_LOCATION)) return null
        val fused = LocationServices.getFusedLocationProviderClient(ctx)
        return try {
            withTimeoutOrNull(8_000) {
                fused.getCurrentLocation(Priority.PRIORITY_BALANCED_POWER_ACCURACY, CancellationTokenSource().token).await()
            } ?: fused.lastLocation.await()
        } catch (e: Exception) {
            null
        }
    }
}
