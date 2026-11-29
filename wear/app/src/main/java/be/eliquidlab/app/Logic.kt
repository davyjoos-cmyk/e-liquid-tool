package be.eliquidlab.app

import kotlin.math.roundToInt

/** Een toestel zoals de telefoon het doorgeeft. med = gewone tijd tussen vullingen in uren (0 = onbekend). */
data class Dev(val id: String, val name: String, val ml: Double, val last: Long, val med: Double, val today: Int)

/** Een vulling die dit horloge zelf heeft verstuurd. */
data class OwnFill(val u: String, val id: String, val t: Long)

/** Pure rekenregels (getest in LogicTest). */
object Logic {
    const val UNDO_MS = 10 * 60_000L

    fun sinceText(ms: Long): String {
        if (ms < 60_000) return "net"
        val m = ms / 60_000
        if (m < 60) return "$m min"
        val h = m / 60
        if (h < 48) return "${h}u" + (m % 60).toString().padStart(2, '0')
        return "${h / 24} d"
    }

    fun medText(h: Double): String {
        if (h <= 0) return ""
        if (h < 1) return "±${(h * 60).roundToInt()} min"
        val r = (h * 2).roundToInt() / 2.0
        val s = if (r % 1.0 == 0.0) r.toInt().toString() else r.toString().replace('.', ',')
        return "±${s}u"
    }

    fun mlText(ml: Double): String {
        val r = (ml * 10).roundToInt() / 10.0
        return if (r % 1.0 == 0.0) r.toInt().toString() else r.toString().replace('.', ',')
    }

    fun lastOf(d: Dev, own: List<OwnFill>): Long =
        maxOf(d.last, own.filter { it.id == d.id }.maxOfOrNull { it.t } ?: 0L)

    /** Vandaag gelogd: wat de telefoon telde, plus eigen vullingen die de telefoon nog niet had. */
    fun todayOf(d: Dev, own: List<OwnFill>, phoneTs: Long, day0: Long): Int =
        d.today + own.count { it.id == d.id && it.t > phoneTs && it.t >= day0 }

    fun top4(devs: List<Dev>, own: List<OwnFill>, phoneTs: Long, day0: Long): List<Dev> =
        devs.sortedWith(
            compareByDescending<Dev> { todayOf(it, own, phoneTs, day0) }.thenByDescending { lastOf(it, own) }
        ).take(4)

    fun canUndo(t: Long?, now: Long): Boolean = t != null && now - t in 0..UNDO_MS

    /** "2u12 geleden · normaal ±3u" */
    fun line(d: Dev, own: List<OwnFill>, now: Long): String {
        val last = lastOf(d, own)
        val a = if (last > 0) sinceText(now - last) + " geleden" else "nog niet gevuld"
        val b = medText(d.med)
        return if (b.isEmpty()) a else "$a · normaal $b"
    }
}
