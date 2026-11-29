# Horloge-vulknop Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Wear OS-app (tegel + scherm) die pod-vullingen met tijd, hartslag en locatie naar de E-Liquid Lab-apk stuurt; de web-app boekt ze in met plaats-tag en toont statistiek.

**Architecture:** Wearable Data Layer tussen twee apks met hetzelfde applicationId `be.eliquidlab.app` en dezelfde sleutel. Telefoon: `WatchListenerService` + Capacitor-plugin `WatchBridge`. Web-app (`app.js`): pure functies voor tag/inboeken/statistiek + UI. Horloge: zelfstandig Gradle-project `wear/` gebouwd in een extra job van `.github/workflows/apk.yml`.

**Tech Stack:** Vanilla JS (app.js), Java (Capacitor 6 plugins), Kotlin + Compose for Wear OS + Tiles/ProtoLayout + Health Services + play-services-wearable/location, GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-11-29-horloge-vulknop-design.md`

## Global Constraints
- applicationId horloge = `be.eliquidlab.app`; signing = `elab.keystore`, alias `elab` (zelfde logica als `patch_android.py`).
- Wear minSdk 30, targetSdk 34. Telefoon minSdk blijft 23.
- Data Layer-paden: `/devices`, `/fill/<uuid>`, `/undo/<uuid>`. JSON-velden vulling: `id,t,hr?,lat?,lon?,acc?,spd?,u` (u = uuid).
- Coördinaten worden nooit opgeslagen in de app; enkel tag `pl`.
- Plaats-straal 200 m; "onderweg" bij snelheid > 15 km/u (4,17 m/s); anders "elders".
- Ongedaan maken: alleen laatste horlogevulling, binnen 10 min.
- Alle UI-tekst in het Nederlands.
- Geen Android SDK lokaal: native code wordt geverifieerd door een groene Actions-run.

## Review Focus
- Dezelfde vulling twee keer ontvangen (DataItem opnieuw geleverd) → mag maar één keer ingeboekt worden (dedupe op `u`).
- Vulling voor een toestel-id dat intussen verwijderd is → niet crashen, overslaan met melding.
- Undo komt binnen vóór de vulling ingeboekt is (app dicht) → beide uit de wachtrij, niets ingeboekt.
- Geen plaatsen ingesteld of geen locatie → tag leeg, vulling gewoon ingeboekt.
- Horloge zonder `/devices` (app nooit geopend) → scherm toont "Open E-Liquid Lab op je telefoon".

---

### Task 1: Web-app logica (pure functies) + tests

**Files:** Modify `app.js` (nieuw blok `/* ===== v5.30.0: horloge ===== */`); Create `tests/watch.test.js` (node, laadt functies via `vm` uit het blok tussen markers).

**Interfaces — Produces:**
- `wPlaceTag(lat:number|null, lon:number|null, spd:number|null, places:{n,lat,lon}[]) -> string` ('' / 'onderweg' / naam / 'elders')
- `wIngest(queue:object[], devs, applied:Set<string>) -> {fills:{id,t,hr,pl,u}[], undone:string[], skipped:number}` — dedupe op `u`, undo heft vulling met zelfde `ref` op.
- `wDevPayload(devs) -> {id,name,ml,last,med,today}[]`
- `wHrStats(devs) -> {avg:number|null, byPart:{nacht,ochtend,middag,avond}}`, `wPlaceStats(devs) -> {[tag]:ml}`

- [ ] Step 1: tests — tag binnen 150 m van "Thuis" → 'Thuis'; spd 10 m/s → 'onderweg'; geen places en coords → 'elders'; lat null → ''; dubbele `u` → 1 vulling; undo vóór ingest → 0 vullingen, `undone` bevat ref; onbekend id → skipped 1.
- [ ] Step 2: `node tests/watch.test.js` → FAIL.
- [ ] Step 3: implementeren (haversine; `pfAdd` uitbreiden met optioneel 4e arg `extra` dat `hr,pl,src` op de fill zet).
- [ ] Step 4: tests PASS. Step 5: commit.

### Task 2: Web-app UI + bridge-aanroepen

**Files:** Modify `app.js`, `index.html` (kaart "⌚ Horloge" onder Pods en toestellen), `sw.js` versie → `v5.30.0`.

**Interfaces — Consumes:** Task 1. Native: `Capacitor.Plugins.WatchBridge.setDevices({json})`, `.takePending() -> {items: string}` (JSON-array), event `watchFill`.
- [ ] Plaatsenbeheer: "📍 Hier is …" (naam-invoer, `navigator.geolocation`), lijst met verwijderen; opslag `vape_places`.
- [ ] Na `store('vape_devs')` en bij opstart: `wSync()` stuurt `wDevPayload` (no-op zonder plugin).
- [ ] Bij opstart, `visibilitychange` en `watchFill`: `wPull()` → `takePending` → `wIngest` → `pfAdd(id,true,t,{hr,pl,src:'w'})`, toast "⌚ n vulling(en) van je horloge".
- [ ] Vullingenlijst toont `❤️ hr` en `📍 pl`; statistiekkaart toont `wHrStats` en `wPlaceStats`.
- [ ] Verificatie: `node --check app.js`, test van Task 1 PASS, in headless Chrome geen console-fouten. Commit.

### Task 3: Telefoon-native (apk)

**Files:** Create `android-extra/WatchBridgePlugin.java`, `android-extra/WatchListenerService.java`; Modify `android-extra/patch_android.py`, `MainActivity.java` (registerPlugin), `android-extra/res/values/wear.xml` (`android_wear_capabilities` = `elab_phone`).
- [ ] Service: `onDataChanged` voor `/fill/*` en `/undo/*` → JSON (met `kind`) in SharedPreferences `eliq_watch` key `q`, DataItem verwijderen, `WatchBridgePlugin.notifyIfActive()`.
- [ ] Plugin: `setDevices` → `PutDataMapRequest("/devices")` met `json` + `ts`, urgent; `takePending` leegt de wachtrij atomisch.
- [ ] patch_android.py: dependency `com.google.android.gms:play-services-wearable:18.2.0`, service in manifest met intent-filter `DATA_CHANGED` (scheme wear, host *, pathPrefix /fill en /undo).
- [ ] Verificatie: Actions-job "build" groen. Commit.

### Task 4: Wear-app `wear/`

**Files:** `wear/settings.gradle.kts`, `wear/build.gradle.kts`, `wear/app/build.gradle.kts`, `wear/app/src/main/AndroidManifest.xml`, Kotlin in `wear/app/src/main/java/be/eliquidlab/app/`: `Store.kt` (devices + eigen laatste vullingen, SharedPreferences), `FillSender.kt` (DataItem + hartslag + locatie), `MainActivity.kt` (Compose-lijst + undo), `FillTileService.kt` (ProtoLayout-tegel, max 4 knoppen, klik → `TapActivity` zonder UI die logt en sluit), `DevicesListener.kt` (WearableListenerService `/devices`), `res/values/wear.xml` (`elab_watch`); unit test `wear/app/src/test/.../StoreTest.kt`.
- [ ] StoreTest: `sinceText(now - 2h12m) == "2u12"`, `top4` sorteert op `today` dan `last`; `canUndo` false na 10 min.
- [ ] FillSender: één DataItem per vulling, meteen geschreven met `t` en `u`; hartslag (MeasureClient, timeout 15 s) en `lastLocation` (timeout 5 s) vullen een tweede `PutDataMapRequest` op hetzelfde pad (overschrijft, zelfde `u`). Trilling 80 ms bij tik.
- [ ] Permissies: BODY_SENSORS, ACCESS_FINE/COARSE_LOCATION, gevraagd in MainActivity bij eerste start.
- [ ] Workflow: job `wear` in `apk.yml` (setup-java 17, android-actions/setup-android, `gradle` 8.7 via gradle/actions/setup-gradle, keystore zoals telefoon), `./gradlew :app:testDebugUnitTest :app:assembleDebug`, upload `e-liquid-lab-wear.apk` naar dezelfde release.
- [ ] Verificatie: beide jobs groen, release bevat beide apks. Commit.

### Task 5: Publiceren en installatie-uitleg
- [ ] README-sectie "⌚ Horloge installeren" (ADB over wifi: ontwikkelaarsopties, ADB-foutopsporing + Debuggen via wifi, `adb pair`/`adb connect`, `adb install e-liquid-lab-wear.apk`).
- [ ] Gepubliceerd artefact bijwerken (bestaande slug) met nieuwe index.html-build. Push, Actions groen.
