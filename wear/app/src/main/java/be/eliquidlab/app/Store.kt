package be.eliquidlab.app

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject

/** Opslag op het horloge: toestellen van de telefoon en de eigen laatste vullingen. */
class Store(ctx: Context) {
    private val p = ctx.applicationContext.getSharedPreferences("elab_w", Context.MODE_PRIVATE)

    fun devices(): List<Dev> = try {
        val a = JSONArray(p.getString("devs", "[]"))
        (0 until a.length()).map { i ->
            val o = a.getJSONObject(i)
            Dev(o.optString("id"), o.optString("name", "Toestel"), o.optDouble("ml", 0.0),
                o.optLong("last", 0), o.optDouble("med", 0.0), o.optInt("today", 0))
        }.filter { it.id.isNotEmpty() }
    } catch (e: Exception) { emptyList() }

    fun device(id: String?): Dev? = devices().firstOrNull { it.id == id }

    fun phoneTs(): Long = p.getLong("devsTs", 0)

    fun saveDevices(json: String, ts: Long) {
        p.edit().putString("devs", json).putLong("devsTs", ts).apply()
    }

    @Synchronized fun own(): List<OwnFill> = try {
        val a = JSONArray(p.getString("own", "[]"))
        (0 until a.length()).map { i -> a.getJSONObject(i).let { OwnFill(it.getString("u"), it.getString("id"), it.getLong("t")) } }
    } catch (e: Exception) { emptyList() }

    @Synchronized fun addOwn(f: OwnFill) = saveOwn((own() + f).takeLast(50))

    @Synchronized fun removeOwn(u: String) = saveOwn(own().filter { it.u != u })

    private fun saveOwn(l: List<OwnFill>) {
        val a = JSONArray()
        l.forEach { a.put(JSONObject().put("u", it.u).put("id", it.id).put("t", it.t)) }
        p.edit().putString("own", a.toString()).apply()
    }
}
