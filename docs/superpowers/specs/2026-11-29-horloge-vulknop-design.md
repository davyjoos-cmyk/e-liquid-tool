# Horloge-vulknop (Wear OS) — ontwerp

Datum: 2026-11-29 · Goedgekeurd door de gebruiker in de chat.

## Doel en waarom
Op de TicWatch Pro 3 GPS en Pro 5 met één tik een pod-vulling loggen in E-Liquid Lab, zonder de telefoon te pakken.
Het equivalent van de bestaande 💧-tegel (snelle instellingen) van de apk, maar op de pols.

## Gekozen aanpak
**A. Eigen Wear OS-app die via de Wearable Data Layer met de apk praat** (gekozen).
- B. Horloge opent een link op de telefoon (werkt met PWA, maar opent telkens de telefoon-app en vereist verbinding) — afgewezen.
- C. Via een clouddienst / Home Assistant — overbodig complex — afgewezen.

De gebruiker gebruikt de apk (Capacitor, `be.eliquidlab.app`). De horloge-app heeft hetzelfde applicationId en dezelfde
handtekening (elab.keystore), anders weigert de Data Layer de verbinding.

## Functies (v1)
1. **Vulknop**: tegel "💧 Vulling" met een knop per toestel (max. 4, de meest gebruikte). Tik = trilling + bevestiging.
   Volledige lijst + "↩️ Laatste ongedaan maken" in de horloge-app.
2. **(9) Tijd sinds laatste vulling**: per toestel "2u12 geleden · normaal ±3u". "Normaal" (mediaan interval) berekent de
   web-app en stuurt ze mee; de tijd sinds telt het horloge zelf (ook met eigen, nog niet gesynchroniseerde vullingen).
3. **(10) Hartslag**: na de tik één meting (Health Services, max. ±15 s). De vulling is eerst al opgeslagen; de hartslag
   wordt toegevoegd als ze lukt. Statistiek in de app: gemiddelde hartslag bij vullen, per dagdeel.
4. **(11) Plaats-tags**: horloge stuurt bij een vulling één locatie (laatst bekende / snelle fix) en snelheid mee.
   De web-app zet die om in een tag (eigen plaatsen, straal 200 m; "onderweg" bij > 15 km/u; anders "elders") en
   bewaart **nooit** de coördinaten. Plaatsen stel je in onder Pods en toestellen ("📍 Hier is …").
   Statistiek: ml per plaats.

## Datastroom
- Telefoon → horloge: DataItem `/devices` (JSON: id, naam, ml per vulling, laatste vulling, mediaan interval, vandaag ×).
  De web-app stuurt dit bij elke wijziging via de Capacitor-plugin `WatchBridge.setDevices`.
- Horloge → telefoon: elke vulling als DataItem `/fill/<uuid>` (id, t, hr?, lat?, lon?, acc?, spd?) en undo als
  `/undo/<uuid>`. DataItems worden door Google Play-services gebufferd tot er verbinding is → niets gaat verloren.
- Telefoon: `WatchListenerService` (WearableListenerService) zet ze in een wachtrij (SharedPreferences) en verwijdert
  het DataItem. Is de app open, dan meldt de plugin het meteen; anders haalt de web-app de wachtrij op bij openen/hervatten
  (`WatchBridge.takePending`) en boekt in met `pfAdd(id, true, t)` (bestaand, ondersteunt tijdstip).
- Velden per vulling in de app: bestaande `{t, ml, nc, lq, dl}` + nieuw `hr` (bpm), `pl` (tag), `src:'w'`.

## Niet in v1
Complicatie, dagdoel-trilling, pod-wissel, mix-assistent, steep-tegel, liquid kiezen op het horloge, tags voor
vullingen vanaf de telefoon.

## Beperkingen
- Geen Android SDK lokaal: bouwen gebeurt in GitHub Actions (nieuwe job in `apk.yml`), resultaat
  `e-liquid-lab-wear.apk` in de release. Installeren via ADB over wifi.
- Niet getest op een echt horloge; de gebruiker test de eerste keer.

## Keuzes van de bouwer
- Kotlin + Compose for Wear OS, Tiles (protolayout), minSdk 30 (Wear OS 3).
- Tegel ververst bij elke nieuwe `/devices` en elke tik; tijd sinds wordt afgerond op minuten (tegel-freshness 1 min).
- Ongedaan maken: alleen de laatste vulling vanaf dit horloge, binnen 10 min.
