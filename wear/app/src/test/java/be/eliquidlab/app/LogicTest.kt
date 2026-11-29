package be.eliquidlab.app

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class LogicTest {
    private val m = 60_000L
    private val h = 60 * m

    @Test fun sinceText() {
        assertEquals("2u12", Logic.sinceText(2 * h + 12 * m))
        assertEquals("45 min", Logic.sinceText(45 * m))
        assertEquals("net", Logic.sinceText(20_000))
        assertEquals("3 d", Logic.sinceText(80 * h))
    }

    @Test fun medText() {
        assertEquals("±3u", Logic.medText(3.0))
        assertEquals("±2,5u", Logic.medText(2.5))
        assertEquals("", Logic.medText(0.0))
    }

    @Test fun top4SortsByTodayThenLast() {
        val d = listOf(
            Dev("a", "A", 1.5, 100, 0.0, 0), Dev("b", "B", 1.5, 500, 0.0, 2),
            Dev("c", "C", 1.5, 900, 0.0, 2), Dev("d", "D", 1.5, 50, 0.0, 1), Dev("e", "E", 1.5, 10, 0.0, 0),
        )
        assertEquals(listOf("c", "b", "d", "a"), Logic.top4(d, emptyList(), 0, 0).map { it.id })
    }

    @Test fun ownFillsCountUntilPhoneSynced() {
        val dev = Dev("a", "A", 1.5, 1_000, 0.0, 1)
        val own = listOf(OwnFill("u1", "a", 2_000), OwnFill("u0", "a", 500))
        assertEquals(2, Logic.todayOf(dev, own, phoneTs = 1_500, day0 = 0))
        assertEquals(2_000, Logic.lastOf(dev, own))
    }

    @Test fun undoOnlyWithinTenMinutes() {
        assertTrue(Logic.canUndo(0, 10 * m))
        assertFalse(Logic.canUndo(0, 10 * m + 1))
        assertFalse(Logic.canUndo(null, 0))
    }
}
