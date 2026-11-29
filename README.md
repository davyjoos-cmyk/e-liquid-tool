# E-Liquid Lab als app op je smartphone

Deze map is een complete PWA (installeerbare web-app). Na installatie start hij schermvullend vanaf je beginscherm, werkt hij zonder internet en blijft alles op je telefoon staan.

## Bestanden
- `index.html`, `style.css`, `app.js`: de app (opmaak en code staan nu in aparte bestanden)
- `manifest.webmanifest`: naam, kleuren en iconen
- `sw.js`: service worker voor offline gebruik
- `icon-*.png`, `apple-touch-icon.png`: app-iconen

Zet alle bestanden in dezelfde map op één plek. Een PWA moet via **https** geladen worden, dus je hebt een gratis hostingplek nodig (stap 1).

## Stap 1 - Zet de map online (kies er één)
- **Netlify Drop**: ga naar app.netlify.com/drop en sleep de map erin. Je krijgt direct een https-link.
- **GitHub Pages**: maak een repository, upload de bestanden, zet onder Settings → Pages de bron op de hoofdmap van je branch. Je link wordt `https://jouwnaam.github.io/reponaam/`.
- **Cloudflare Pages**: kies "Direct Upload" en upload de map.

De pagina is dan publiek bereikbaar via de link, maar bevat geen persoonlijke gegevens: alles wat je invoert blijft in de opslag van je eigen toestel.

## Stap 2 - Installeer op je telefoon
- **Android (Chrome)**: open de link, tik op ⋮ → *App installeren* (of *Toevoegen aan startscherm*). Binnen de app staat ook een knop **📲 Installeer** in de header en in de tab Backup.
- **iPhone (Safari)**: open de link, tik op het deel-icoon → *Zet op beginscherm*. Gebruik Safari, niet Chrome.

Open de app daarna één keer met internet, zodat hij zichzelf offline beschikbaar maakt.

## Je gegevens
- Recepten, voorraad, liquids en instellingen staan in de opslag van je toestel, per app en per telefoon. Een andere telefoon of browser begint leeg.
- **Maak regelmatig een backup** (tab Backup → Exporteer). Wis je browser- of sitegegevens, dan verdwijnt alles. De app herinnert je na 14 dagen.
- Verhuizen naar een nieuwe telefoon: exporteer, stuur het .json-bestand naar jezelf en importeer het.
- Op de telefoon gaan PNG-etiketten en backups via het deelmenu, zodat je ze direct kunt opslaan in Bestanden/Foto's of delen met een printer-app.

## Etiketten printen
- De PNG heeft 300 dpi en de exacte afmetingen in mm. Print hem in je labelprinter-app op **100% / werkelijke grootte**, zonder "aanpassen aan pagina".
- Voor een thermische printer kies je kleurmodus **Zwart-wit**.

## Gemini-achtergronden
In de tab Etiket kun je een API-sleutel van Google AI Studio invullen. De sleutel wordt alleen in je telefoon bewaard. Gebruik bij voorkeur een sleutel met een laag budget of een beperking, en deel hem nooit. Zonder sleutel kun je ook gewoon de instructie kopiëren en in de Gemini-app plakken.

## Updaten
Upload de gewijzigde bestanden en verhoog de versie in `sw.js` (bijv. `v5.5.5` → `v5.5.6`). De app controleert bij het openen en bij terugkeren of er een nieuwe versie is en toont dan een balk "Vernieuwen". Upload altijd de hele map.

## Testen op je computer
Open een terminal in deze map en start `python3 -m http.server 8000`, ga naar `http://localhost:8000`. Op je telefoon via het wifi-adres (http) werkt installeren niet: daar is https voor nodig.

## Snelkoppelingen
Na installeren geeft lang drukken op het app-icoon (Android) snelkoppelingen naar Nieuwe mix, Voorraad, Steep-batches en Recepten. Heb je de app al geïnstalleerd, verwijder hem dan en installeer opnieuw om ze te krijgen.

## Android-app (apk)

De apk wordt bij elke wijziging automatisch gebouwd door GitHub Actions (Capacitor) en als **Release** gepubliceerd.

- **Downloaden:** https://github.com/davyjoos-cmyk/e-liquid-tool/releases/latest/download/e-liquid-lab.apk (op je telefoon openen en installeren; Android vraagt eenmalig om "onbekende apps" toe te staan).
- **Updaten:** tik in de app op 🔄 bovenaan. Is er een nieuwere versie, dan haalt de app de apk op en vraagt Android om de installatie te bevestigen. Je gegevens blijven behouden, omdat elke build met dezelfde sleutel is ondertekend (`android-extra/elab.keystore`).
- Gegevens van de apk staan los van die van de PWA: maak in de PWA een back-up en importeer die in de apk.
- Extra's in de apk: meldingen en alarmen, dagsamenvatting, widgets (snelknoppen, steep, voorraad), snelkoppelingen en tegel, back-up naar een gekozen map, delen van bestanden, webshop-pagina's ophalen, prijscontrole, scanner, tekst uit foto's lezen, afdrukken via het Android-afdrukmenu en agenda-afspraken.

Opmerking: de ondertekeningssleutel staat in dit openbare project. Dat is prima voor een hobby-app, maar wil je dat niemand anders een update onder jouw naam kan maken, zet dan zelf een geheim `ELAB_KS_B64` (base64 van je eigen keystore) en `ELAB_KS_PASS` in GitHub → Settings → Secrets; de workflow gebruikt die dan automatisch.

## ⌚ Horloge (Wear OS)

Met de horloge-app log je een pod-vulling met één tik, ook als je telefoon niet in de buurt is. Werkt op Wear OS 3 of nieuwer (bv. TicWatch Pro 3 GPS en Pro 5) en alleen samen met de **apk** op je telefoon, niet met de PWA.

**Wat het doet**
- Tegel **💧 Vulling** met een knop per toestel (de 4 die je het meest gebruikt): naam, ml per vulling, tijd sinds de laatste vulling en hoe lang je normaal wacht.
- Open je de app op het horloge, dan zie je al je toestellen en **↩️ Laatste ongedaan maken** (tot 10 minuten na de tik).
- Na een tik meet het horloge kort je **hartslag** en stuurt het één keer je **locatie** mee. De app op je telefoon maakt daar een plaats-tag van (je eigen plaatsen binnen 200 m, "onderweg" als je rijdt, anders "elders") en bewaart de coördinaten niet. Plaatsen stel je in op de kaart **⌚ Horloge** onder Pods en toestellen.
- Zonder verbinding bewaart het horloge de vulling en stuurt het die later door. Op de telefoon verschijnt ze als je de app opent.

**Installeren (eenmalig, via ADB over wifi)**
1. Download `e-liquid-lab-wear.apk` op je computer: https://github.com/davyjoos-cmyk/e-liquid-tool/releases/latest/download/e-liquid-lab-wear.apk
2. Installeer op je computer de [Android platform-tools](https://developer.android.com/tools/releases/platform-tools) (daar zit `adb` in).
3. Op het horloge: **Instellingen → Systeem → Info → Versies** en tik 7× op **Build-nummer**. Ga daarna naar **Instellingen → Ontwikkelaarsopties** en zet **ADB-foutopsporing** en **Foutopsporing via wifi** aan. Horloge en computer moeten op hetzelfde wifi-netwerk zitten.
4. Tik in **Foutopsporing via wifi** op **Nieuw apparaat koppelen**. Je ziet een koppelcode en een IP-adres met poort. Typ op je computer `adb pair IP:POORT` en dan de code.
5. Typ `adb connect IP:POORT`, met de poort uit het hoofdscherm van **Foutopsporing via wifi**. Typ daarna `adb install e-liquid-lab-wear.apk`.
6. Open **E-Liquid Lab** op het horloge en sta hartslag en locatie toe. Open daarna de apk op je telefoon één keer, zodat je toestellen naar het horloge gaan. Voeg tot slot de tegel toe: veeg op je wijzerplaat naar links, houd een tegel ingedrukt en kies **+ → 💧 Vulling**.

Updaten gaat met hetzelfde `adb install` (eventueel met `-r`). Herhaal dit voor elk horloge. Zet ADB-foutopsporing daarna gerust weer uit.
