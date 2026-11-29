package be.eliquidlab.app

import androidx.wear.protolayout.ActionBuilders
import androidx.wear.protolayout.ColorBuilders.argb
import androidx.wear.protolayout.DimensionBuilders.dp
import androidx.wear.protolayout.DimensionBuilders.expand
import androidx.wear.protolayout.DimensionBuilders.sp
import androidx.wear.protolayout.DimensionBuilders.wrap
import androidx.wear.protolayout.LayoutElementBuilders
import androidx.wear.protolayout.ModifiersBuilders
import androidx.wear.protolayout.ResourceBuilders
import androidx.wear.protolayout.TimelineBuilders
import androidx.wear.tiles.RequestBuilders
import androidx.wear.tiles.TileBuilders
import androidx.wear.tiles.TileService
import com.google.common.util.concurrent.Futures
import com.google.common.util.concurrent.ListenableFuture
import java.util.Calendar

/** Tegel "💧 Vulling": een knop per toestel (max. 4), met tijd sinds de laatste vulling. */
class FillTileService : TileService() {
    private val res = "1"

    override fun onTileRequest(requestParams: RequestBuilders.TileRequest): ListenableFuture<TileBuilders.Tile> =
        Futures.immediateFuture(
            TileBuilders.Tile.Builder()
                .setResourcesVersion(res)
                .setFreshnessIntervalMillis(60_000)
                .setTileTimeline(TimelineBuilders.Timeline.fromLayoutElement(layout()))
                .build()
        )

    override fun onTileResourcesRequest(requestParams: RequestBuilders.ResourcesRequest): ListenableFuture<ResourceBuilders.Resources> =
        Futures.immediateFuture(ResourceBuilders.Resources.Builder().setVersion(res).build())

    private fun text(s: String, size: Float, color: Int, lines: Int = 1) =
        LayoutElementBuilders.Text.Builder().setText(s).setMaxLines(lines)
            .setFontStyle(LayoutElementBuilders.FontStyle.Builder().setSize(sp(size)).setColor(argb(color)).build())
            .build()

    private fun launch(cls: String, id: String?): ModifiersBuilders.Clickable {
        val a = ActionBuilders.AndroidActivity.Builder().setPackageName(packageName).setClassName(cls)
        if (id != null) a.addKeyToExtraMapping("id", ActionBuilders.AndroidStringExtra.Builder().setValue(id).build())
        return ModifiersBuilders.Clickable.Builder().setId("c_" + (id ?: "app"))
            .setOnClick(ActionBuilders.LaunchAction.Builder().setAndroidActivity(a.build()).build()).build()
    }

    private fun spacer(h: Float) = LayoutElementBuilders.Spacer.Builder().setHeight(dp(h)).build()

    private fun layout(): LayoutElementBuilders.LayoutElement {
        val st = Store(this)
        val now = System.currentTimeMillis()
        val day0 = Calendar.getInstance().apply {
            set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0)
        }.timeInMillis
        val own = st.own()
        val devs = Logic.top4(st.devices(), own, st.phoneTs(), day0)
        val col = LayoutElementBuilders.Column.Builder().setWidth(expand())
            .setHorizontalAlignment(LayoutElementBuilders.HORIZONTAL_ALIGN_CENTER)
        col.addContent(text("💧 Vulling", 15f, 0xFF7DD3FC.toInt()))
        col.addContent(spacer(6f))
        if (devs.isEmpty()) {
            col.addContent(
                LayoutElementBuilders.Box.Builder().setWidth(dp(160f)).setHeight(wrap())
                    .setModifiers(ModifiersBuilders.Modifiers.Builder().setClickable(launch(MainActivity::class.java.name, null)).build())
                    .addContent(text("Open E-Liquid Lab op je telefoon", 13f, 0xFFFFFFFF.toInt(), 3)).build()
            )
        }
        devs.forEachIndexed { i, d ->
            if (i > 0) col.addContent(spacer(4f))
            val inner = LayoutElementBuilders.Column.Builder()
                .setHorizontalAlignment(LayoutElementBuilders.HORIZONTAL_ALIGN_CENTER)
                .addContent(text("${d.name} · +${Logic.mlText(d.ml)}", 14f, 0xFFFFFFFF.toInt()))
                .addContent(text(Logic.line(d, own, now).replace(" geleden", "").replace("normaal ", ""), 11f, 0xFFBAE6FD.toInt()))
                .build()
            col.addContent(
                LayoutElementBuilders.Box.Builder().setWidth(dp(168f)).setHeight(dp(40f))
                    .setModifiers(
                        ModifiersBuilders.Modifiers.Builder()
                            .setClickable(launch(TapActivity::class.java.name, d.id))
                            .setBackground(
                                ModifiersBuilders.Background.Builder().setColor(argb(0xFF0C4A6E.toInt()))
                                    .setCorner(ModifiersBuilders.Corner.Builder().setRadius(dp(20f)).build()).build()
                            ).build()
                    )
                    .addContent(inner).build()
            )
        }
        return LayoutElementBuilders.Box.Builder().setWidth(expand()).setHeight(expand()).addContent(col.build()).build()
    }
}
