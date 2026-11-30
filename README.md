# 🧪 E-Liquid Lab

Een gratis hobby-app voor wie zelf e-liquid mengt. Alles draait lokaal op je toestel:
geen account, geen server, geen tracking. Eén bestand HTML/JS/CSS, Nederlandstalig.

Beschikbaar als **PWA** (installeren vanuit de browser) en als **Android-apk**.

## Wat kan het?

**Mixen**
- Calculator voor PG/VG, nicotine (freebase of nic salt), aroma-percentages en shortfills
- Waarschuwingen op basis van aanbevolen en maximale percentages en steeptijd
- Stapsgewijze mixwizard met gewichten, bijvullen en snel-vullen van pods
- Flesmeter: bereken de inhoud van een flesje uit diameter en vloeistofniveau, met een
  tekening die je versleept, een liniaal op het scherm en meten via een foto

**Beheren**
- Aroma-voorraad met flesjes, prijzen, webshop, kamer en koffer, plus een catalogus
- Recepten, liquids en steep-batches met proefnotities
- Webshop-import: plak de tekst van een productpagina (of haal hem op in de apk)
- Etiketten met QR-code, label-snelvuller en autocomplete in alle relevante velden

**Opvolgen**
- Pods, toestellen, gear en batterijen, dagverbruik en weekoverzicht
- Voorspelling van voorraad, besparing en statistieken
- Back-up en herstel op een eigen tabblad, met automatische dagelijkse kopieën

## Extra's in de apk
Meldingen en alarmen (ook als de app dicht is), dagsamenvatting, widgets voor het
beginscherm (snelknoppen, steep, voorraad), snelkoppelingen en een tegel in de snelle
instellingen, back-up naar een gekozen map (bijvoorbeeld Google Drive), delen van bestanden,
prijscontrole, scanner voor streepjescodes en QR, tekst uit foto's lezen, afdrukken via het
Android-afdrukmenu, agenda-afspraken en updaten vanuit de app.

## Installeren
- **Android-apk:** download de nieuwste via
  [Releases](https://github.com/davyjoos-cmyk/e-liquid-tool/releases/latest/download/e-liquid-lab.apk)
  en open hem op je telefoon (Android vraagt eenmalig om "onbekende apps" toe te staan).
  Updaten kan daarna met de 🔄-knop in de app. Je gegevens blijven behouden.
- **PWA:** open de app in je browser en kies "App installeren" of "Toevoegen aan beginscherm".
- De apk en de PWA bewaren hun gegevens apart: maak in de ene een back-up en importeer die in de andere.

## Privacy
Alle gegevens staan in de opslag van je toestel. De app stuurt niets naar een server van de maker.
Alleen als je zelf een functie gebruikt die het internet nodig heeft (productpagina ophalen,
prijscontrole, update-controle) maakt de app een verbinding. Gebruik je de optionele
Gemini-functie met je eigen API-sleutel, dan gaat de ingevoerde tekst naar Google.

## Disclaimer
Hobbyproject, geen medisch of juridisch advies. Nicotine is giftig en verslavend: meng
verantwoord, bewaar buiten bereik van kinderen en controleer alle berekeningen zelf.
De waarden in de aroma-catalogus zijn indicatief.

## Voor ontwikkelaars
De apk wordt bij elke wijziging automatisch gebouwd door GitHub Actions (Capacitor) en als
Release gepubliceerd. Elke build is met dezelfde sleutel ondertekend (`android-extra/elab.keystore`),
zodat updates over de vorige versie heen kunnen. Die sleutel staat in dit openbare project: dat is
prima voor een hobby-app, maar wil je dat niemand anders een update onder jouw naam kan maken, zet
dan zelf de geheimen `ELAB_KS_B64` (base64 van je eigen keystore) en `ELAB_KS_PASS` in
GitHub → Settings → Secrets; de workflow gebruikt die dan automatisch.

## Licentie
De app is vrij te gebruiken onder de MIT-licentie, zie `LICENSE`. Voor onderdelen van derden zie `LICENSE-jsQR.txt` en `THIRD-PARTY.md`.

## Steun het project
Vind je de app nuttig? Je kunt het project steunen via de knop **Sponsor** bovenaan de repository (GitHub Sponsors). Dit is volledig vrijblijvend.
