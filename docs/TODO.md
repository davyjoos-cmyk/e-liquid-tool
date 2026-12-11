# To do – E-Liquid Lab

- [x] **Prijsverloop samenvoegen:** prijsgeschiedenis uit zoeken/handmatig wijzigen (`it.ph`) tonen in het bestaande prijsscherm (aankopen, `fl`), zodat er één overzicht is.
- [x] **Prijsdalers-lijst:** kaart met aroma's waarvan de laatste prijs lager is dan de vorige, gesorteerd op procentueel verschil (geen meldingen).
- [x] **Zoeken in alle tabs:** één zoekbalk over aroma's, liquids en recepten, met tikken om naar het resultaat te springen.
- [x] **Dubbele aroma's opsporen** (bv. "TPA Cola" en "TPA - Cola") met voorstel om samen te voegen.
- [x] **Alle prijzen in één keer zoeken** (alleen APK), met voortgangsbalk en pauze tussen de winkels.
- [x] **Filter op oude prijzen:** aroma's met een prijs ouder dan 90 dagen.
- [x] **Foutenlogboek aanvullen:** opslaan, laden en importeren loggen nu niets bij stille fouten. (Gedaan voor opslaan en laden; importeren en overige stille fouten nog niet.)
- [x] **Voorstel bij aanmaken:** naam en merk uit het enige aroma meteen invullen bij een nieuwe liquid.
- [x] (bestond al) **Voorraadwaarschuwing per recept:** tonen welk aroma tekortkomt vóór het mixen.
- [x] (bestond al) **Recept schalen:** een recept met één tik omrekenen naar een andere hoeveelheid, met waarschuwing bij te weinig aroma.
- [x] (bestond al) **Recept-versies:** aangepast recept bewaren als nieuwe versie, met vergelijking naast het origineel.
- [x] **Voorraadwaarde:** totaalbedrag in euro van alles wat in huis is.
- [x] **Kosten per dag vergeleken met vorige maand**, voor pods en coils.
- [x] **Recept uit een bestaande liquid afleiden:** een gekochte liquid ingeven en een aroma-mix voorgesteld krijgen die erop lijkt.
- [x] **Favoriete combinaties:** aroma's die je vaak samen gebruikt, met een snelle "voeg toe"-knop.
- [x] **Mengtimer:** timer na het shaken en voor het steepen, per recept in te stellen.
- [x] **Toelichting bij het aroma:** eigen opmerking zichtbaar in de receptenlijst.
- [x] (bestond al) **Voorraadtelling:** lijst om de werkelijke voorraad af te vinken en verschillen te corrigeren.
- [x] **Verbruik per aroma:** welke je het meest gebruikt en welke al maanden onaangeroerd staan.
- [x] (bestond al) **Coil-levensduur:** per toestel bijhouden hoeveel ml door een coil ging, met waarschuwing.
- [x] **Vergelijking met je vorige favoriet:** wat is er anders aan een nieuwe liquid?
- [x] (bestond al) **Shortfill-hulp:** direct uitrekenen hoeveel ml nicotine je aan een shortfill toevoegt.
- [x] **Statistiek per merk:** hoeveel je uitgaf en hoeveel je gebruikte.
- [x] (bestond al, als tags) **Recepten groeperen in mappen** (zomer, desserts, tabak).
- [x] **Seizoensoverzicht:** welke smaken je in de zomer of winter het meest gebruikt.
- [x] **Controle op onlogische waarden:** bv. voorraad -5 ml of een percentage boven 100.
- [x] (bestond al) **Gewicht van de lege fles** invoeren, zodat de app het netto gewicht kent.
- [x] **Aroma-dekking:** welke smaakfamilies je mist in je collectie.
- [x] **Dure aroma's:** lijst met de hoogste prijs per ml.
- [x] (bestond al) **Nicotine-inname per dag** berekend uit verbruik en sterkte.
- [x] **Gemini: dubbele aroma's herkennen** ("TPA Cola" / "TPA - Cola"): app maakt prompt, Gemini geeft groepen, gebruiker bevestigt per groep.
- [x] **Gemini: namen normaliseren** naar "Merk - Aroma", oude naam als alias bewaard.
- [x] **Gemini: merk afleiden uit de naam** bij aroma's en liquids zonder merk ("onbekend" toegestaan).
- [x] **Gemini: verkeerd ingedeelde items opsporen** (nicotine, coils, toestellen tussen de aroma's), als aanvulling op de trefwoorden.
- [x] (bestond al: familie via 'Via Gemini' invullen) **Gemini: smaakprofiel per aroma** (zoet, fris, romig, ...) voor de radar.
  - Opzet voor alle Gemini-punten: prompt kopiëren, antwoord terugplakken als voorstel (nooit direct opslaan), vast JSON-formaat, "onbekend" bij twijfel, berekeningen blijven in de app.
- [x] **Gemini: land of oorsprong van het merk** (voor de merkenstatistiek).
- [x] **Gemini: productnamen en omschrijvingen vertalen** van Spaanse/Engelse winkels naar Nederlands.
- [x] **Gemini: compatibiliteitscontrole** (past deze coil of pod op dit toestel?), als aanvulling op de modelnaam-koppeling.

## Fleslijst: vaste nummers (gepland)
- [x] Elke rij in Lege flessen krijgt een vast id; liquids (`bt`), aroma's (`bt`) en opmetingen (`eb`) koppelen daaraan in plaats van aan "grootte|typenaam". Typenamen mogen dan vrij gewijzigd worden.
- [x] Bestaande koppelingen (tekstsleutels) eenmalig omzetten naar id's, zonder gegevens te verliezen.
- [x] Zelfcontrole: waarschuw voor liquids/aroma's/opmetingen met een fles die niet meer bestaat, met knop om te herstellen of te wissen.
- [x] Hulpje om bestaande liquids en aroma's in één keer aan een fles-type te koppelen (voorstel per grootte of merk).
- [x] Bestaande opmetingen koppelen aan een fles met dezelfde naam of afmeting.
- [x] Tarra op één plek (de fles) in plaats van bij aroma, liquid en fleslijst.
- [ ] Testen met echte flessen en weegschaal op de telefoon.

## Algemeen (gepland)
- [x] **Sync van Lege flessen:** `vape_emptybt` (en `vape_bttare`) opnemen in de synchronisatie tussen toestellen, zodat flessen, types en gewichten meekomen.
- [x] **Back-upherinnering:** melding als er al X dagen geen back-up naar een bestand is gemaakt (de dagelijkse kopieën staan op dezelfde plek als de gegevens en beschermen niet tegen wissen van de opslag). (Bleek al te bestaan: melding op Vandaag/Aandachtspunten bij te oude back-up of veel wijzigingen. Nieuw: lege flessen tellen nu ook als wijziging.)
- [x] **Opmaak afmaken:** resterende oude kleuren en emoji's in minder gebruikte schermen aanpassen aan de rustige huisstijl.
- [x] **Korte uitleg per onderdeel:** een "wat kan ik hier?"-regel bij de zeldzamer gebruikte onderdelen, zodat schermen sneller vindbaar zijn.

## Wegen en inventariseren (gepland)
- [x] **Weeggeschiedenis per aroma:** elke weging bewaren (datum, gewicht, tarra, ml) in plaats van de voorraad te overschrijven. Daarmee echt verbruik per aroma, verwachte "leeg op"-datum en afwijkingen kunnen tonen, en voeden aan "Hoelang reikt je voorraad" en "Geleerde dosering". (Verbruik en leeg-op datum staan in het weegscherm en als tag in de voorraadlijst. Koppeling met 'Geleerde dosering' en 'Hoelang reikt je voorraad' nog niet gedaan.)
- [x] **Inventarisronde met de weegschaal:** aroma's één voor één afgaan (tarra via fles-type ingevuld), gewicht typen, automatisch naar het volgende; aan het eind overzicht "app dacht X ml, gewogen Y ml" en alles in één keer toepassen. Bouwt voort op de weeggeschiedenis.

## Calculator: foutmeldingen (gepland)
- [x] **Ongeldig volume:** bij volume 0, negatief of tekst nu een duidelijke melding "Vul een volume in" tonen, in plaats van stil met standaardwaarden door te rekenen.
- [x] **Nicotineshot-sterkte 0:** een eigen melding ("sterkte van de nicotineshot is 0") in plaats van de misleidende "de shot neemt 90% van het volume in". (De oorspronkelijke melding kwam van de MTL-tool; in de hoofdcalculator werd sterkte 0 stil 20 mg/ml. Nu een duidelijke melding.)

## Nieuwe ideeën (gepland)
- [x] **Flesjes die zich vullen:** in de voorraadlijst bij elk aroma en elke liquid de tekening van het fles-type tonen, gevuld tot het niveau van de resterende ml, met kleur bij "bijna op".
- [x] **Herbereken onderweg:** bij het mixen op gewicht, na te veel van een ingrediënt, uitrekenen wat er nu echt in zit (aroma-%, eindsterkte) en de rest (base, nicotineshot) bijstellen voor het doel. Nu bestaat dat alleen achteraf in de Corrector.
- [x] **Nicotine per dag:** uit verbruik en sterkte van je liquids het gemiddelde mg per dag berekenen, met weekverloop. Alleen een telling, zonder oordeel.

## Nieuwe ideeën 2 (gepland)
- [x] **Restjes opmaken:** bij een bijna leeg aroma recepten voorstellen die precies die resterende hoeveelheid gebruiken, zodat je het laatste restje niet half aanvult.
- [x] **Echt verbruik uit je wegingen:** de weeggeschiedenis gebruiken voor "Geleerde dosering" en "Hoelang reikt je voorraad", in plaats van schattingen.

## Nieuwe ideeën 3 (gepland)
- [x] **Recept-DNA:** een vingerafdruk per recept (familie, zoet/fris, totaal aroma-%) om recepten op gelijkenis te zoeken.
- [x] **"Wat als"-schuifbalk:** een aroma-% slepen en live zien hoe radar, kosten en nicotine veranderen.
- [x] **Smaak-evenwichtscheck:** melding als er bv. drie dominante romige aroma's in zitten en niets fris.
- [x] **Standaard-basis per recept:** onthouden welke VG/PG-basis je voor dit recept gebruikt.
- [x] **Gift-bijhouder:** liquids die je weggeeft, met aan wie en wanneer.
- [x] **Seizoenstips uit je eigen data:** welke recepten je bij koud weer vaker pakt. (Het bestaande seizoensoverzicht telt alleen per smaak; dit zou aanbevelingen geven.) _(uitbreiding op het bestaande seizoensoverzicht)_

## Nieuwe ideeën 4 (gepland)
- [x] **Tarra-herinnering:** tonen of je lege fles al gewogen is en anders eerst daarnaar vragen.
- [x] **Aroma-rollen:** per aroma "basis", "accent" of "koeling" markeren, zodat het evenwicht in een recept beter te zien is.
- [x] **Eigen receptsjablonen:** een basis (bv. 70/30, 3 mg) waar elk nieuw recept mee start.
- [x] **Kosten per batch bij het mixen:** vóór je begint zien wat deze fles gaat kosten. (Eerst nakijken: kostprijs per recept bestaat mogelijk al.)
- [x] **Prijs per ml van het eindproduct:** vergeleken met een gekochte liquid van hetzelfde type.
- [x] **Terugverdientijd:** na hoeveel flesjes zelf mengen goedkoper is dan kopen.
- [x] **Gegevens-gezondheid:** één scherm met wat er ontbreekt (merk, prijs, fles-type) en hoeveel dat scheelt. _(bestond al ("Wat ontbreekt er?"))_

## Nieuwe ideeën 5 (gepland)
- [x] **Smaakopbouw-uitleg:** de app beschrijft in een zin wat elk aroma in jouw recept doet. (Eerst nakijken tegen de bestaande kaart "Smaakopbouw".) _(bestaande kaart is radar/opbouw; nu een zin-versie erbij)_
- [x] **Instellingenzoeker:** zoeken in de opties zelf, want die lijst wordt lang. (Eerst nakijken tegen de bestaande zoekbalk en Index.)
- [x] **Eenvoudige modus:** een afgeslankte versie met alleen mixen en voorraad, voor als je even geen zin hebt in de rest.

## Nieuwe ideeën 6 (gepland)
- [x] **Receptketens:** "als dit goed is, probeer dan dit", als volgende stap in een reeks recepten.
- [x] **Evenwicht-meter:** een simpele balk zoet / fris / romig / droog per recept. (Eerst nakijken tegen de smaakradar en de geplande smaak-evenwichtscheck.)
- [x] **Eerste-indruk-notitie:** wat je meteen proeft, apart van de beoordeling na het steepen.
- [x] **Aroma-gebruiksgeschiedenis:** in welke recepten een aroma voorkomt en in welk percentage. (Eerst nakijken tegen "Verbruik per aroma".) _(deels al aanwezig ("In recepten"), nu aangevuld met percentages)_
- [x] **Lijst naar volgorde van gebruik:** de aroma's die je het vaakst pakt bovenaan.
- [x] **Snel-correctie in de lijst:** een tik op het voorraadgetal om het meteen te corrigeren. _(bestond al (getal in de lijst))_
- [x] **Voorraadtotalen per merk:** hoeveel ml en euro je per merk in huis hebt. (Eerst nakijken tegen de bestaande merkstatistiek.) _(deels al aanwezig, nu met ml per merk erbij)_
- [x] **Samenvatting voor de verzekering:** een nette lijst van je spullen met waarde.

## Nieuwe ideeën 7 (gepland)
- [x] **Meer-dan-één-fles-mix:** één recept verdelen over twee of meer flessen met precies dezelfde verhouding.

## Nieuwe ideeën 8 (gepland)
- [x] **Vakantie-modus:** een lijst van wat je meeneemt, met een reisformaat van je favorieten.
- [x] **Reiscalculator:** hoeveel ml je nodig hebt voor een reis van X dagen, uit je dagverbruik.
- [x] **App-dagboek:** een knop "dit werkte niet zoals ik hoopte" die een notitie voor jezelf of voor de ontwikkelaar bewaart.

## Nieuwe ideeën 9 (gepland)
- [x] **Nul-verspilling-planner:** een reeks batches die al je restjes precies opmaakt.
- [x] **Eén-aroma-wereld:** wat kun je allemaal maken met maar één aroma en je basis?

## Nieuwe ideeën 10 (koppelingen en velden)
- [x] **Merk bij liquid:** keuzelijst met bestaande merken (kant-en-klaar, shortfill, longfill), zoals bij aroma's (v8.52.0: ook in het bewerkformulier vooraf gekoppeld)
- [x] **Aankoopplek en -datum overal:** ook bij apparaten en materiaal (datum bestond al; v8.52.0 voegt "gekocht bij" toe bij apparaten, batterijen)
- [x] **Zelfde keuzelijsten in alle formulieren:** Soort, Nicotinetype en Carrier overal met dezelfde opties
- [x] **Corrigeer-modus uitbreiden:** ook namen van bases, apparaten en materiaal
- [x] **Recept ↔ liquid koppelen:** liquid → recept en recept → liquids die ervan gemaakt zijn
- [x] **Steeptijd 0 bij liquids:** "meteen klaar" kunnen invullen, leeg blijft ontbrekend (zoals bij aroma's)

## Nieuwe ideeën 11 (automatisch aanvullen)
- [x] **Merk uit de naam halen:** "Flavour Art - Tobacco" geeft het merk vóór het streepje; de app stelt voor, jij bevestigt
- [x] **Zelfde aroma, zelfde gegevens:** een dubbel aroma (andere fles) neemt merk, aanbevolen % en steeptijd van het eerste over
- [x] **Liquid uit het recept:** soort, nicotinetype, carrier en steeptijd uit het recept overnemen (de ontbrekende velden aanvullen)
- [x] **Steeptijd van een liquid uit de aroma's:** langste steeptijd van de gebruikte aroma's automatisch invullen
- [x] **Leeggewicht per fles automatisch:** na twee wegingen van dezelfde lege fles de tarra bewaren
- [x] **Dubbele namen samenvoegen:** bestond al (Beheer, dubbelen); de nieuwe kaart toont het aantal groepen en opent die tool

## Nieuwe ideeën 12 (nieuw recept)
- [x] **Knop "🆕 Nieuw recept"** naast de titel Recept: zet naam leeg, nicotine 10 mg, VG 50 %, inhoud 120 ml (Vul flesje blijft "Geen flesje"), vulling 100 %; wist ook aroma-regels, proefnotities en de koppeling met een geladen recept; laat nic shot en base staan; met undo, zonder bevestigingsvraag
- [x] **Liquid toevoegen:** knop "🆕 Leegmaken" die alles terugzet naar je standaard (soort, nicotine, VG, steeptijd)
- [x] **Aroma toevoegen:** formulier leegmaken na opslaan, met optie "volgend aroma van hetzelfde merk" (merk en fleshoogte blijven) voor bestellingen in één keer
- [x] **Nieuw recept op basis van dit recept:** naam leeg, aroma's blijven staan, alleen percentages aanpassen
- [x] **Eigen standaardwaarden voor "nieuw":** in de instellingen nicotine, VG, inhoud en vulling vastleggen (de knop Nieuw recept gebruikt ze)
- [x] **✖ Wis filters** per lijst (voorraad, liquids, recepten): alle filters in één tik terugzetten
- [x] **Wegingen en lege flessen:** na opslaan veld leegmaken en doorschuiven naar de volgende fles
- [x] **Bulkbewerking:** "Kies niets" en "Keer selectie om" naast "Kies alles"
- [x] **Lege flessen zonder gewicht ook kiesbaar:** in "Vul flesje" (calculator), tarra bij een weging en tarra bij een liquid ook de types zonder bekend leeggewicht tonen ("· gewicht onbekend"); na keuze meteen om het gewicht vragen en bij die fles bewaren

## Nieuwe ideeën 13 (meer uit de prijscontrole halen)
- [x] **Ontbrekende gegevens aanvullen uit de productpagina:** bij een aroma met een link aanbevolen %, steeptijd en merk voorstellen (in de kaart Automatisch aanvullen, jij bevestigt)
- [x] **Prijs per ml bijhouden** in de prijshistoriek, zodat verschillende flesgroottes eerlijk vergelijkbaar zijn
- [x] **Actie of korting herkennen:** oude en nieuwe prijs van de pagina lezen en een echte korting melden
- [x] **Productafbeelding als miniatuur:** uit de productpagina halen (apk), verkleinen tot ±150 px JPEG (5-10 KB), apart van de gewone gegevens bewaren zodat opslaan en back-up snel blijven; plaatjes meenemen in de back-up als aparte optie
- [x] **Communitydata (v8.53.5):** gemiddeld %, bereik, aantal recepten, score en flavor notes van AllTheFlavors automatisch ophalen, per 5 aroma's met instelbare pauze (alleen APK). E-Liquid-Recipes verbiedt scrapen: die gegevens per aroma plakken via 📖 Naslag.

## Extra data via Gemini-import en sites (ideeën, 2026-12-11)
Aroma's: 1 smaakfamilie/tags, 2 smaakprofiel-score (zoet/zuur/fris/romig/…), 3 beste combinaties (partner-aroma's), 4 slechte combinaties, 5 smaakbeschrijving per fase (top/midden/basis), 6 sterkte/dosering (laag/hoog), 7 geschikt voor MTL/DTL, 8 base PG/VG/water/alcohol van het concentraat, 9 stabiliteit (verkleuring, nicotine-versnelling), 10 kleurende aroma, 11 sweetener-effect (verstopt coils), 12 veiligheid (diacetyl/acetyl-propionyl/cinnamaldehyde/benzaldehyde/vanilline-gehalte), 13 allergenen, 14 haalbaarheid/gemeenschapsscore + aantal stemmen, 15 populaire recepten met aandeel, 16 vervangers/gelijkaardige aroma's, 17 THT/verkrijgbaarheid per shop, 18 prijs per ml en per 10 ml, 19 inhoud/flesgrootte, 20 EAN/artikelnummer, 21 afbeelding, 22 bio/vegan/kosher/halal, 23 houdbaarheid/bewaartips, 24 land/fabrikant.
Recepten: aroma's-lijst met %, totaal-%, steep-tijd, VG/PG, nicotine, geschikt apparaat, rating, auteur, tags, notities/opmerkingen, link, variaties.
Apparaten/coils/pods: weerstand (Ω), type (mesh/rond), wattage-bereik, MTL/DTL, capaciteit pod, coil-levensduur, compatibiliteit, prijs, afbeelding.
Nicotine/base: sterkte, PG/VG, type (vrij/zout/synthetisch), batchnr., THT.
