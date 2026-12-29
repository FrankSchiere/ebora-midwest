/* Mid-West drukverschilmeter-configurator van Ebora (Frank 15-12-2026, "net zoals de ACI-configurator").
 * Data: data/configurator.json (scripts/midwest_configurator_publiceer.py): modellen, segmenten met NL/EN/DE-labels,
 * beperkingen uit het Mid-West PRICEBOOK en het prijsmodel (lijstprijs = som van onderdeelprijzen, exact volgens de
 * EZ Quote 2027). Een prijs wordt alleen getoond als hij eenduidig uit de prijslijst volgt (rijruimte-toets), anders
 * "prijs op aanvraag". Aanvragen gaan via het Logic4-contactformulier van ebora.nl (iframe, zoals de ACI-configurator).
 */
(function () {
  "use strict";
  const S = window.MIDWEST || {};
  // extra talen (Frans, Spaans, Italiaans, Pools): configurator_samen/talen.js; zonder dat bestand blijft het bij Nederlands, Engels en Duits
  const TL = window.EBORA_TALEN || { LIJST: {}, is: () => false, laad: () => Promise.resolve(), scherm: (T, x) => T[x] || T.nl, label: (o, x) => (o && (o[x] || o.nl || o.en)) || "", tekst: (x) => x, begin: (x) => (["nl", "en", "de"].includes(x) ? x : "en"), noot() {}, bel: () => "" };
  const TALEN = [["nl", "Nederlands"], ["en", "English"], ["de", "Deutsch"]].concat(Object.entries(TL.LIJST));
  // teksten bij ons advies (Frank 26-12)
  const AT = {
    nl: { vanaf: "vanaf {p}", scheid: "Houdt beide kanten volledig gescheiden", nauw: "Heel nauwkeurig: ±{n}%", voorraad: "Uit voorraad leverbaar", zender: "Ook met schakelaar of 4-20 mA signaal", schakel: "Ook met schakelaar", atex: "Leverbaar voor een ATEX-zone", kleur: "In één oogopslag af te lezen: groen, geel, rood",
      vuilGoed: "Kan ook tegen nat gas en product met vaste deeltjes", vuilLus: "Zet een lus of bezinkbuis in de leiding naar de meter, zodat het vuil er niet in komt", aVuil: "Minder geschikt bij vaste deeltjes", openVraag: "Is de lage kant open naar de buitenlucht? Dan mag deze zuigermeter niet", aWarm: "Mag minder warm worden, tot {n} °C", aMits: "Minder goed bestand tegen {m}", aEx: "Explosieveilig gebouwd, dat is hier niet nodig", aFlow: "Minder nauwkeurig, dat telt bij debiet", aTank: "Niet speciaal gemaakt voor tankniveau", aPrijs: "Prijs alleen op aanvraag", warm: "De meter mag tot {n} °C worden. Uw product is warmer: laat het in de leiding naar de meter afkoelen. Wij controleren dit", vac: "Er kan vacuüm ontstaan: wij controleren of deze meter daartegen kan", zuiger: "Er kan een klein beetje product langs de zuiger lopen", grof: "Minder nauwkeurig: ±{n}%", wijzer: "Alleen een wijzer, geen schakelaar of signaal", ex: "Explosieveilig gebouwd: duurder als dat niet nodig is", huis: "Kies als huis: {x}", dicht: "Kies als afdichting: {x}", o2: "Kies de optie voor zuurstof (zuurstofvrij gereinigd)",
      brand: "{m} is brandbaar. Controleer of de meter in een ATEX-zone komt." },
    en: { vanaf: "from {p}", scheid: "Keeps both sides completely separate", nauw: "Very accurate: ±{n}%", voorraad: "Available from stock", zender: "Also with a switch or 4-20 mA signal", schakel: "Also with a switch", atex: "Available for an ATEX zone", kleur: "Read at a glance: green, yellow, red",
      vuilGoed: "Also suitable for wet gas and product with solid particles", vuilLus: "Put a loop or drop leg in the line to the gauge, so that dirt does not enter", aVuil: "Less suitable with solid particles", openVraag: "Is the low side open to the atmosphere? Then this piston gauge is not allowed", aWarm: "Has a lower temperature limit, up to {n} °C", aMits: "Less resistant to {m}", aEx: "Built explosion-proof, which is not needed here", aFlow: "Less accurate, which matters for flow", aTank: "Not specially made for tank level", aPrijs: "Price on request only", warm: "The gauge may reach {n} °C. Your product is hotter: let it cool down in the line to the gauge. We will check this", vac: "A vacuum can occur: we will check whether this gauge can withstand it", zuiger: "A small amount of product can pass the piston", grof: "Less accurate: ±{n}%", wijzer: "Dial only, no switch or signal", ex: "Built explosion-proof: more expensive if that is not needed", huis: "Choose as body: {x}", dicht: "Choose as seal: {x}", o2: "Choose the option for oxygen (cleaned for oxygen service)",
      brand: "{m} is flammable. Check whether the gauge will be in an ATEX zone." },
    de: { vanaf: "ab {p}", scheid: "Hält beide Seiten vollständig getrennt", nauw: "Sehr genau: ±{n}%", voorraad: "Ab Lager lieferbar", zender: "Auch mit Schalter oder 4-20-mA-Signal", schakel: "Auch mit Schalter", atex: "Für eine ATEX-Zone lieferbar", kleur: "Auf einen Blick ablesbar: grün, gelb, rot",
      vuilGoed: "Auch für Nassgas und Produkt mit Feststoffen geeignet", vuilLus: "Setzen Sie eine Schleife oder ein Absetzrohr in die Leitung zum Gerät, damit kein Schmutz hineinkommt", aVuil: "Weniger geeignet bei Feststoffen", openVraag: "Ist die Niederdruckseite zur Umgebung offen? Dann ist dieses Kolbenmanometer nicht zulässig", aWarm: "Darf weniger warm werden, bis {n} °C", aMits: "Weniger beständig gegen {m}", aEx: "Explosionsgeschützt gebaut, das ist hier nicht nötig", aFlow: "Weniger genau, das zählt beim Durchfluss", aTank: "Nicht speziell für Füllstand gebaut", aPrijs: "Preis nur auf Anfrage", warm: "Das Messgerät darf bis {n} °C warm werden. Ihr Produkt ist heißer: Lassen Sie es in der Leitung zum Messgerät abkühlen. Wir prüfen das", vac: "Es kann ein Vakuum entstehen: Wir prüfen, ob das Messgerät dem standhält", zuiger: "Eine kleine Menge Produkt kann am Kolben vorbeiströmen", grof: "Weniger genau: ±{n}%", wijzer: "Nur ein Zeiger, kein Schalter oder Signal", ex: "Explosionsgeschützt gebaut: teurer, wenn das nicht nötig ist", huis: "Als Gehäuse wählen: {x}", dicht: "Als Dichtung wählen: {x}", o2: "Wählen Sie die Option für Sauerstoff (für Sauerstoff gereinigt)",
      brand: "{m} ist entzündlich. Prüfen Sie, ob das Manometer in einer ATEX-Zone sitzt." },
  };
  const T = {
    nl: {
      opnieuw: "Opnieuw beginnen", mailOns: "Vragen? Mail ons", distributeur: "Distributeur van", titel: "Drukverschilmeter-configurator",
      sub: "Stel uw Mid-West drukverschilmanometer samen — met bestelcode en prijs", vorige: "← Vorige stap",
      voet: "Productgegevens: Mid-West Instrument, prijsboek 2027", offlineTitel: "Tijdelijk niet beschikbaar",
      offline: "De configurator kon niet laden. Mail ons gerust: ", bestelcode: "Bestelcode", prijsNu: "Prijs", verder: "Verder",
      geenOpties: "Geen opties", meerKeuze: "Meerdere opties mogelijk. Klik op Verder als u klaar bent.",
      alleenBij: "Niet mogelijk met de huidige keuze", opAanvraag: "prijs op aanvraag", exBtw: "excl. btw",
      prijsNoot: "Ebora-prijs {j} voor een standaard meetbereik, excl. btw en verzending. Levertijd {l}.",
      prijsAanvraagNoot: "Deze combinatie staat niet eenduidig in het prijsboek: u ontvangt een offerte op maat.",
      bereikUitleg: "Welk meetbereik heeft u nodig? Bijvoorbeeld 0-1,6 bar, 0-500 mbar of een dubbele schaal 0-25 PSID & 0-1,75 bar.",
      bereikPh: "bijv. 0-1,6 bar", bereikVerder: "Naar overzicht", configuratie: "Uw configuratie", model: "Model",
      direct: "Dit artikel staat in onze webshop", directKnop: "Direct bestellen", aanvraagTitel: "Offerte aanvragen",
      aanvraagIntro: "Vul uw gegevens in; u ontvangt zo snel mogelijk een offerte van Ebora.",
      aanhef: "Aanhef", aanhefOpties: ["Dhr.", "Mevr.", "-"], voornaam: "Voornaam", achternaam: "Achternaam", bedrijf: "Bedrijf",
      land: "Land", landPh: "bijv. Nederland", email: "E-mail", emailPh: "naam@bedrijf.nl", telefoon: "Telefoon", telPh: "optioneel",
      aantal: "Aantal", bericht: "Bericht", berichtPh: "Toepassing, medium, setpoint schakelaar, tagnummer …",
      akkoord: ["Ik ga akkoord met de verwerking van mijn gegevens volgens de ", "privacyverklaring", " van Ebora."],
      knop: "Offerte aanvragen", bezig: "Bezig met versturen…", bedankt: "Bedankt!",
      bedanktTekst: "Uw aanvraag is verstuurd (referentie {r}). U ontvangt zo snel mogelijk een offerte van ons.",
      mislukt: "Versturen is niet gelukt", mailtoKnop: "Aanvraag mailen", stap: "Stap", groepen: "Soort meter",
      pastNietBij: "Past niet bij: {x}", bereikLaag: "Te klein voor uw drukverschil", bereikAdvies: "Blauw omrand: past bij uw drukverschil.",
      optieLaag: "Met deze optie hoogstens {n} bar",
      weetNiet: "Weet ik niet",
      situatie: "Uw situatie", kOpen: "Lage kant open", kVuil: "Vaste deeltjes of nat gas", kTerug: "Druk kan omdraaien", situatieUitleg: "Met uw antwoorden zoeken wij de beste meter. Weet u iets niet, sla het dan over.", toonAdvies: "Toon ons advies", signaalNiet: "Past niet bij het gekozen signaal", geenPast: "Geen enkel model past bij al uw antwoorden. Laat een van deze antwoorden weg:", modelNiet: "De {m} past niet bij al uw antwoorden. Dit zijn de modellen die wel passen.", geenModel: "Nog geen meter, of onbekend", neem: "Overnemen", kTemp: "Temperatuur", kVac: "Vacuüm mogelijk", kEx: "Explosiegevaar", kApp: "Toepassing",
      werkdruk: "Werkdruk", uitlegMeet: "Wat wordt gemeten", uitlegBereik: "Bereik", uitlegAdvies: "Advies", nietAtex: "Niet ATEX-gecertificeerd", nietDiv: "Geen Class I Div. 1/2-uitvoering", watBetekent: "Wat betekent dit?", hulpEigenWaarde: "Eigen waarde, bijv. 1,6", hulpPassen: "van de {m} modellen passen", hulpWeetModel: "Ik weet het model al: toon alle modellen", hulpStart: "Hulp nodig bij het kiezen? Start de keuzehulp", hulpPast: "Past bij uw antwoorden", hulpOverig: "Overige modellen", uitlegTitel: "Toepassingen en uitleg", uitlegModellen: "Geschikte modellen:", uitlegKies: "Start de keuzehulp met deze toepassing", sluiten: "Sluiten", werkdrukTeLaag: "Werkdruk lager dan uw systeemdruk", hulpDp: "Uw opgave in de keuzehulp: drukverschil {w}", bereikVast: "Kies het meetbereik (driekleurige wijzerplaat: groen, geel, rood).", bereik555: "Kies het meetbereik. De kleurgrenzen staan erbij (groen = schoon, geel = vervangen, rood = vervuild).", kleuren: "groen {g} · geel {y} · rood {r} PSID", bereikUitleg2: "Kies de eenheid en daarna een standaard meetbereik uit het Mid-West-prijsboek.", eenheid: "Eenheid", standaardBereiken: "Standaard meetbereiken", tweezijdigNaam: "Tweezijdig (±)", dubbelNaam: "Dubbele schaal", anderBereik: "Ander bereik", biNoot: "Tweezijdige bereiken zijn alleen mogelijk met een tweezijdige wijzerplaat (kies die bij Wijzerplaat).", afwijkendNoot: "Een afwijkend bereik (of schaal, kleuren, logo) maakt Mid-West op maat: prijs en levertijd op aanvraag.", customNoot: "Ander bereik, dubbele schaal, kleurvlakken of uw logo op de wijzerplaat zijn op aanvraag mogelijk (custom dial).", afwijkend: "afwijkend bereik, op aanvraag", geenMeerprijs: "geen meerprijs", ligtKlaar: "Deze meter hebben wij op voorraad: {n}. U kunt hem direct bestellen.", meerNodig: "Hebt u er meer nodig? Dan kost een nieuwe {p}, levertijd {l}.", perStuk: "per stuk, op voorraad", voorraadTitel: "Uit voorraad leverbaar", voorraadIntro: "Deze Mid-West-meter(s) hebben wij op voorraad en zijn mogelijk ook geschikt:", gelijk: "Precies dezelfde uitvoering.", verschil: "Verschillen met uw keuze:", inPlaats: "in plaats van", extraOptie: "extra", mistOptie: "zonder", stuks: "op voorraad", bekijk: "Bekijk artikel", bereikArtikel: "Meetbereik", datablad: "Datablad (pdf) met alle maten en gegevens", nauwkeurigheid: "Nauwkeurigheid", bereik: "Meetbereik", meetbereik: "Meetbereik", schakelaar: "Schakelaar",
    },
    en: {
      opnieuw: "Start again", mailOns: "Questions? Mail us", distributeur: "Distributor of", titel: "Differential pressure gauge configurator",
      sub: "Configure your Mid-West differential pressure gauge — with order code and price", vorige: "← Previous step",
      voet: "Product data: Mid-West Instrument, price book 2027", offlineTitel: "Temporarily unavailable",
      offline: "The configurator could not load. Please mail us: ", bestelcode: "Order code", prijsNu: "Price", verder: "Continue",
      geenOpties: "No options", meerKeuze: "Several options possible. Click Continue when you are done.",
      alleenBij: "Not possible with the current choice", opAanvraag: "price on request", exBtw: "excl. VAT",
      prijsNoot: "Ebora price {j} for a standard range, excl. VAT and shipping. Delivery time {l}.",
      prijsAanvraagNoot: "This combination is not listed unambiguously in the price book: you will receive a tailored quotation.",
      bereikUitleg: "Which range do you need? For example 0-1.6 bar, 0-500 mbar or a dual scale 0-25 PSID & 0-1.75 bar.",
      bereikPh: "e.g. 0-1.6 bar", bereikVerder: "To overview", configuratie: "Your configuration", model: "Model",
      direct: "This item is available in our web shop", directKnop: "Order directly", aanvraagTitel: "Request a quotation",
      aanvraagIntro: "Enter your details; you will receive a quotation from Ebora as soon as possible.",
      aanhef: "Salutation", aanhefOpties: ["Mr", "Ms", "-"], voornaam: "First name", achternaam: "Last name", bedrijf: "Company",
      land: "Country", landPh: "e.g. Germany", email: "E-mail", emailPh: "name@company.com", telefoon: "Phone", telPh: "optional",
      aantal: "Quantity", bericht: "Message", berichtPh: "Application, medium, switch set point, tag number …",
      akkoord: ["I agree to the processing of my data according to Ebora's ", "privacy statement", "."],
      knop: "Request quotation", bezig: "Sending…", bedankt: "Thank you!",
      bedanktTekst: "Your request has been sent (reference {r}). You will receive a quotation from us as soon as possible.",
      mislukt: "Sending failed", mailtoKnop: "Mail request", stap: "Step", groepen: "Gauge type",
      pastNietBij: "Does not match: {x}", bereikLaag: "Too small for your differential pressure", bereikAdvies: "Blue outline: suits your differential pressure.",
      optieLaag: "With this option at most {n} bar",
      weetNiet: "I do not know",
      situatie: "Your situation", kOpen: "Low side open", kVuil: "Solid particles or wet gas", kTerug: "Pressure can reverse", situatieUitleg: "Your answers help us find the best gauge. If you do not know something, just skip it.", toonAdvies: "Show our advice", signaalNiet: "Does not match the chosen signal", geenPast: "No model matches all your answers. Leave out one of these answers:", modelNiet: "The {m} does not match all your answers. These models do.", geenModel: "No gauge yet, or unknown", neem: "Apply", kTemp: "Temperature", kVac: "Vacuum possible", kEx: "Hazardous area", kApp: "Application",
      werkdruk: "Working pressure", uitlegMeet: "What is measured", uitlegBereik: "Range", uitlegAdvies: "Recommendation", nietAtex: "Not ATEX certified", nietDiv: "No Class I Div. 1/2 version", watBetekent: "What does this mean?", hulpEigenWaarde: "Own value, e.g. 25", hulpPassen: "of the {m} models fit", hulpWeetModel: "I know the model: show all models", hulpStart: "Need help choosing? Start the guided finder", hulpPast: "Fits your answers", hulpOverig: "Other models", uitlegTitel: "Applications and explanation", uitlegModellen: "Suitable models:", uitlegKies: "Start the guided finder with this application", sluiten: "Close", werkdrukTeLaag: "Working pressure below your system pressure", hulpDp: "Your answer in the finder: differential {w}", bereikVast: "Choose the range (three-color dial: green, yellow, red).", bereik555: "Choose the range. The colour bands are shown (green = clean, yellow = change, red = dirty).", kleuren: "green {g} · yellow {y} · red {r} PSID", bereikUitleg2: "Choose the unit and then a standard range from the Mid-West price book.", eenheid: "Unit", standaardBereiken: "Standard ranges", tweezijdigNaam: "Bi-directional (±)", dubbelNaam: "Dual scale", anderBereik: "Other range", biNoot: "Bi-directional ranges require a bi-directional dial (choose it under Dial).", afwijkendNoot: "Mid-West makes a non-standard range (or scale, colours, logo) to order: price and lead time on request.", customNoot: "Other ranges, dual scales, colour bands or your logo on the dial are available on request (custom dial).", afwijkend: "non-standard range, on request", geenMeerprijs: "no extra charge", ligtKlaar: "We have this gauge in stock: {n}. You can order it directly.", meerNodig: "Do you need more? A new one costs {p}, delivery time {l}.", perStuk: "each, in stock", voorraadTitel: "Available from stock", voorraadIntro: "We have these Mid-West gauge(s) in stock; they may also suit your application:", gelijk: "Exactly the same version.", verschil: "Differences from your choice:", inPlaats: "instead of", extraOptie: "extra", mistOptie: "without", stuks: "in stock", bekijk: "View item", bereikArtikel: "Range", datablad: "Data sheet (pdf) with all dimensions and data", nauwkeurigheid: "Accuracy", bereik: "Range", meetbereik: "Range", schakelaar: "Switch",
    },
    de: {
      opnieuw: "Neu beginnen", mailOns: "Fragen? Mailen Sie uns", distributeur: "Distributor von", titel: "Differenzdruckmanometer-Konfigurator",
      sub: "Konfigurieren Sie Ihr Mid-West-Differenzdruckmanometer — mit Bestellcode und Preis", vorige: "← Vorheriger Schritt",
      voet: "Produktdaten: Mid-West Instrument, Preisbuch 2027", offlineTitel: "Vorübergehend nicht verfügbar",
      offline: "Der Konfigurator konnte nicht geladen werden. Mailen Sie uns gerne: ", bestelcode: "Bestellcode", prijsNu: "Preis",
      verder: "Weiter", geenOpties: "Keine Optionen", meerKeuze: "Mehrere Optionen möglich. Klicken Sie auf Weiter, wenn Sie fertig sind.",
      alleenBij: "Mit der aktuellen Auswahl nicht möglich", opAanvraag: "Preis auf Anfrage", exBtw: "zzgl. MwSt.",
      prijsNoot: "Ebora-Preis {j} für einen Standard-Messbereich, zzgl. MwSt. und Versand. Lieferzeit {l}.",
      prijsAanvraagNoot: "Diese Kombination steht nicht eindeutig im Preisbuch: Sie erhalten ein individuelles Angebot.",
      bereikUitleg: "Welchen Messbereich benötigen Sie? Zum Beispiel 0-1,6 bar, 0-500 mbar oder eine Doppelskala 0-25 PSID & 0-1,75 bar.",
      bereikPh: "z. B. 0-1,6 bar", bereikVerder: "Zur Übersicht", configuratie: "Ihre Konfiguration", model: "Modell",
      direct: "Dieser Artikel ist in unserem Webshop erhältlich", directKnop: "Direkt bestellen", aanvraagTitel: "Angebot anfordern",
      aanvraagIntro: "Geben Sie Ihre Daten ein; Sie erhalten schnellstmöglich ein Angebot von Ebora.",
      aanhef: "Anrede", aanhefOpties: ["Herr", "Frau", "-"], voornaam: "Vorname", achternaam: "Nachname", bedrijf: "Firma",
      land: "Land", landPh: "z. B. Deutschland", email: "E-Mail", emailPh: "name@firma.de", telefoon: "Telefon", telPh: "optional",
      aantal: "Menge", bericht: "Nachricht", berichtPh: "Anwendung, Medium, Schaltpunkt, Messstellennummer …",
      akkoord: ["Ich bin mit der Verarbeitung meiner Daten gemäß der ", "Datenschutzerklärung", " von Ebora einverstanden."],
      knop: "Angebot anfordern", bezig: "Wird gesendet…", bedankt: "Vielen Dank!",
      bedanktTekst: "Ihre Anfrage wurde gesendet (Referenz {r}). Sie erhalten schnellstmöglich ein Angebot von uns.",
      mislukt: "Senden fehlgeschlagen", mailtoKnop: "Anfrage mailen", stap: "Schritt", groepen: "Manometertyp",
      pastNietBij: "Passt nicht zu: {x}", bereikLaag: "Zu klein für Ihren Differenzdruck", bereikAdvies: "Blau umrandet: passt zu Ihrem Differenzdruck.",
      optieLaag: "Mit dieser Option höchstens {n} bar",
      weetNiet: "Weiß ich nicht",
      situatie: "Ihre Situation", kOpen: "Niederdruckseite offen", kVuil: "Feststoffe oder Nassgas", kTerug: "Druck kann sich umkehren", situatieUitleg: "Mit Ihren Antworten finden wir das beste Messgerät. Was Sie nicht wissen, überspringen Sie einfach.", toonAdvies: "Unsere Empfehlung zeigen", signaalNiet: "Passt nicht zum gewählten Signal", geenPast: "Kein Modell passt zu allen Ihren Antworten. Lassen Sie eine dieser Antworten weg:", modelNiet: "Das {m} passt nicht zu allen Ihren Antworten. Diese Modelle passen.", geenModel: "Noch kein Messgerät oder unbekannt", neem: "Übernehmen", kTemp: "Temperatur", kVac: "Vakuum möglich", kEx: "Explosionsgefahr", kApp: "Anwendung",
      werkdruk: "Betriebsdruck", uitlegMeet: "Was gemessen wird", uitlegBereik: "Messbereich", uitlegAdvies: "Empfehlung", nietAtex: "Nicht ATEX-zertifiziert", nietDiv: "Keine Class I Div. 1/2-Ausführung", watBetekent: "Was bedeutet das?", hulpEigenWaarde: "Eigener Wert, z. B. 1,6", hulpPassen: "der {m} Modelle passen", hulpWeetModel: "Ich kenne das Modell: alle Modelle anzeigen", hulpStart: "Hilfe bei der Auswahl? Auswahlhilfe starten", hulpPast: "Passt zu Ihren Antworten", hulpOverig: "Weitere Modelle", uitlegTitel: "Anwendungen und Erklärung", uitlegModellen: "Geeignete Modelle:", uitlegKies: "Auswahlhilfe mit dieser Anwendung starten", sluiten: "Schließen", werkdrukTeLaag: "Betriebsdruck unter Ihrem Systemdruck", hulpDp: "Ihre Angabe in der Auswahlhilfe: Differenzdruck {w}", bereikVast: "Wählen Sie den Messbereich (dreifarbiges Zifferblatt: grün, gelb, rot).", bereik555: "Wählen Sie den Messbereich. Die Farbbereiche stehen dabei (grün = sauber, gelb = wechseln, rot = verschmutzt).", kleuren: "grün {g} · gelb {y} · rot {r} PSID", bereikUitleg2: "Wählen Sie die Einheit und dann einen Standard-Messbereich aus dem Mid-West-Preisbuch.", eenheid: "Einheit", standaardBereiken: "Standard-Messbereiche", tweezijdigNaam: "Zweiseitig (±)", dubbelNaam: "Doppelskala", anderBereik: "Anderer Bereich", biNoot: "Zweiseitige Bereiche nur mit zweiseitigem Zifferblatt (unter Zifferblatt wählen).", afwijkendNoot: "Einen abweichenden Bereich (oder Skala, Farben, Logo) fertigt Mid-West auf Bestellung: Preis und Lieferzeit auf Anfrage.", customNoot: "Andere Bereiche, Doppelskalen, Farbfelder oder Ihr Logo auf dem Zifferblatt sind auf Anfrage möglich (Custom Dial).", afwijkend: "abweichender Bereich, auf Anfrage", geenMeerprijs: "kein Aufpreis", ligtKlaar: "Dieses Manometer haben wir auf Lager: {n}. Sie können es direkt bestellen.", meerNodig: "Benötigen Sie mehr? Ein neues kostet {p}, Lieferzeit {l}.", perStuk: "pro Stück, auf Lager", voorraadTitel: "Ab Lager lieferbar", voorraadIntro: "Diese Mid-West-Manometer haben wir auf Lager; sie sind eventuell auch geeignet:", gelijk: "Genau dieselbe Ausführung.", verschil: "Unterschiede zu Ihrer Auswahl:", inPlaats: "statt", extraOptie: "zusätzlich", mistOptie: "ohne", stuks: "auf Lager", bekijk: "Artikel ansehen", bereikArtikel: "Messbereich", datablad: "Datenblatt (pdf) mit allen Maßen und Daten", nauwkeurigheid: "Genauigkeit", bereik: "Messbereich", meetbereik: "Messbereich", schakelaar: "Schalter",
    },
  };
  const BEREIK_VOORBEELD = {
    zuiger: ["0-0,6 bar", "0-1 bar", "0-1,6 bar", "0-2,5 bar", "0-4 bar", "0-6 bar", "0-25 PSID & 0-1,75 bar"],
    ex: ["0-0,6 bar", "0-1 bar", "0-1,6 bar", "0-2,5 bar", "0-4 bar", "0-25 PSID & 0-1,75 bar"],
    membraan: ["0-50 mbar", "0-100 mbar", "0-250 mbar", "0-500 mbar", "0-1 bar", "0-1,6 bar"],
    balg: ["0-25 mbar", "0-50 mbar", "0-100 mbar", "0-250 mbar", "0-500 mbar", "0-1 bar"],
    bourdon: ["0-1 bar", "0-4 bar", "0-10 bar", "0-25 bar", "0-60 bar", "0-100 bar"],
    tank: ["0-100 cm H2O", "0-250 cm H2O", "0-500 mbar", "0-1000 mm H2O", "0-2000 mm H2O"],
  };

  let data = null, taal = "nl", model = null, keuzes = {}, stapNr = 0;
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, tekst) => { const e = document.createElement(tag); if (cls) e.className = cls; if (tekst != null) e.textContent = tekst; return e; };
  const t = (k, v) => { let s = TL.scherm(T, taal)[k]; if (s == null) s = T.nl[k]; if (typeof s === "string" && v) Object.keys(v).forEach((x) => { s = s.replace("{" + x + "}", v[x]); }); return s; };
  const lab = (o) => TL.label(o, taal);
  const euro = (x) => "€ " + x.toLocaleString(taal === "en" ? "en-GB" : "nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // ── taal ───────────────────────────────────────────────────────────────────────────────────────
  function begintaal() {
    const u = new URLSearchParams(location.search);
    return TL.begin(u.get("taal") || u.get("lang"));
  }
  function vasteTeksten() {
    document.documentElement.lang = taal;
    document.querySelectorAll("[data-t]").forEach((e) => { e.textContent = t(e.getAttribute("data-t")); });
    $("taal-code").textContent = taal.toUpperCase(); TL.noot(taal);
  }
  function taalMenu() {
    const m = $("taal-menu");
    m.textContent = "";
    TALEN.forEach(([c, n]) => {
      const b = el("button", c === taal ? "actief" : "");
      b.type = "button";
      b.append(el("span", "taal-code", c.toUpperCase()), n);
      b.onclick = async () => { m.hidden = true; await TL.laad(c); taal = c; vasteTeksten(); taalMenu(); teken(); };
      m.append(b);
    });
  }

  // ── stappen ────────────────────────────────────────────────────────────────────────────────────
  const seg = (key) => model && model.segmenten.find((s) => s.key === key);
  function stappen() {
    const lijst = ["model"];
    if (!model) return lijst;
    if (model.vast) return ["model"].concat(model.segmenten.map((s) => s.key), ["bereik", "klaar"]);   // 555A/522C: vaste lijst bestelcodes
    ["md_mat", "md_dial", "s", "c", "o", "e1"].forEach((k) => { if (seg(k)) lijst.push(k); });
    if (keuzes.e1 && keuzes.e1 !== "O") ["e2", "e3"].forEach((k) => { if (seg(k)) lijst.push(k); });
    lijst.push("bereik", "klaar");
    return lijst;
  }
  function gekozen(key) {
    if (key === "model") return !!model;
    if (key === "o") return keuzes.o !== undefined;
    if (key === "bereik") return keuzes.bereik !== undefined;
    if (key === "klaar") return false;
    return !!keuzes[key];
  }

  // ── geldigheid (regels uit het PRICEBOOK) ──────────────────────────────────────────────────────
  function waardeVan(sec) { return sec === "o" ? Array.from(keuzes.o || []) : (keuzes[sec] ? [keuzes[sec]] : []); }
  function regelBotst(regel, zelfSec) {
    const [soort, inhoud] = Object.entries(regel)[0];
    for (const [sec, codes] of Object.entries(inhoud)) {
      if (sec === zelfSec) continue;
      const w = waardeVan(sec);
      if (!w.length || (sec === "e1" && w[0] === "O")) continue;
      if (soort === "niet" && w.some((x) => codes.includes(x))) return true;
      if (soort === "alleen" && !w.some((x) => codes.includes(x))) return true;
    }
    return false;
  }
  function optieVan(sec, code) { const s = seg(sec); return s && s.opties.find((o) => o.code === code); }
  // transmitter hoort bij lusvoeding en een 4-20 mA-uitgang, een schakelaar bij een contact (Frank 27-12: 121AA-00-O-TA bestaat niet)
  // optie met een eigen, lagere werkdruk (142: NACE 103 bar, CRN 95 bar), in PSI; Infinity = geen aparte grens
  const optieDruk = (o) => { const x = /(\d+)\s*PSIG[^)]*\)\s*max working/i.exec((o && o.label.en) || ""); return x ? +x[1] : Infinity; };
  const isZender = (o) => /4-20|transmitter/i.test(o.label.nl + " " + o.label.en);
  function zenderBotst(e1, sec, optie) {
    const a = optieVan("e1", e1); return !!a && e1 !== "O" && ["e2", "e3"].includes(sec) && seg(sec).opties.some(isZender) && isZender(a) !== isZender(optie);
  }
  function blokkade(sec, optie) {
    if (model.vast) return !model.vast.some((c) => c.attrs[sec] === optie.code && vastPast(c, keuzes, sec));
    if (keuzes.e1 && zenderBotst(keuzes.e1, sec, optie)) return true;
    // eigen regels
    if ((optie.regels || []).some((r) => regelBotst(r, sec))) return true;
    // regels van eerder gekozen opties die deze optie uitsluiten
    for (const s of model.segmenten) {
      if (s.key === sec) continue;
      for (const c of waardeVan(s.key)) {
        const o = optieVan(s.key, c);
        if (!o) continue;
        for (const r of o.regels || []) {
          const [soort, inhoud] = Object.entries(r)[0];
          if (!(sec in inhoud)) continue;
          if (soort === "niet" && inhoud[sec].includes(optie.code)) return true;
          if (soort === "alleen" && !inhoud[sec].includes(optie.code)) return true;
        }
      }
    }
    if (sec === "md_mat" && keuzes.md_dial && !model.geldigMd.includes(optie.code + keuzes.md_dial)) return true;
    if (sec === "md_dial" && keuzes.md_mat && !model.geldigMd.includes(keuzes.md_mat + optie.code)) return true;
    if (sec === "e3" && keuzes.e2 && model.ingangUitgang[keuzes.e2] && !model.ingangUitgang[keuzes.e2].includes(optie.code)) return true;
    return false;
  }

  // ── code en prijs ──────────────────────────────────────────────────────────────────────────────
  // vaste modellen: elke bestelcode heeft attrs {stap: code} + bereik
  function vastPast(c, k, zonder) {
    return Object.entries(c.attrs).every(([s, w]) => s === zonder || !k[s] || k[s] === w);
  }
  function vastCode() {
    if (!model || !model.vast) return null;
    return model.vast.find((c) => c.bereik === keuzes.bereikCode && Object.entries(c.attrs).every(([s, w]) => keuzes[s] === w)) || null;
  }
  function codeDelen() {
    if (!model) return null;
    if (model.vast) { const v = vastCode(); return v ? v.code.split("-") : [model.id, "?"]; }
    const o = Array.from(keuzes.o || []).sort().join("") || "O";
    const e = !keuzes.e1 || keuzes.e1 === "O" ? "O" : keuzes.e1 + (keuzes.e2 || "") + (keuzes.e3 || "");
    return [model.id + (keuzes.md_mat || "?") + (keuzes.md_dial || "?"), (keuzes.s || "?") + (keuzes.c || "?"), keuzes.o === undefined ? "?" : o,
      keuzes.e1 === undefined ? "?" : e];
  }
  function code() { const d = codeDelen(); return d ? d.join("-") : ""; }
  function compleet() { return model && !code().includes("?"); }
  function prijs() {
    if (!compleet()) return null;
    if (model.vast) { const v = vastCode(); return v ? { bedrag: v.verkoop } : { aanvraag: true }; }
    return prijsVan(keuzes);
  }
  // Frank 16-12: meerprijs per optie. Prijs van een denkbeeldige configuratie (nog niet gekozen stappen = standaard).
  function aanvullen(k) {
    const r = Object.assign({}, k, { o: new Set(k.o || []) });
    ["md_mat", "md_dial", "s", "c"].forEach((x) => { if (!r[x]) r[x] = (model.standaard || {})[x] || (seg(x) && seg(x).opties[0].code); });
    if (!r.e1) r.e1 = "O";
    return r;
  }
  function prijsMin(k) {
    // bij een schakelaar/transmitter zonder gekozen specificatie: de goedkoopste geldige specificatie
    if (!k.e1 || k.e1 === "O") return prijsVan(k);
    const e2s = k.e2 ? [k.e2] : (seg("e2") ? seg("e2").opties.filter((o) => !zenderBotst(k.e1, "e2", o)).map((o) => o.code) : [""]);
    let beste = null;
    e2s.forEach((e2) => {
      const mag = model.ingangUitgang[e2];
      const e3s = k.e3 ? [k.e3] : (seg("e3") ? seg("e3").opties.filter((o) => !zenderBotst(k.e1, "e3", o)).map((o) => o.code).filter((c) => !mag || mag.includes(c)) : [""]);
      e3s.forEach((e3) => {
        const p = prijsVan(Object.assign({}, k, { e2, e3 }));
        if (p && !p.aanvraag && (beste === null || p.bedrag < beste)) beste = p.bedrag;
      });
    });
    return beste === null ? { aanvraag: true } : { bedrag: beste };
  }
  function meerprijs(sec, code) {
    const basis = aanvullen(keuzes);
    if (!model.geldigMd.includes(basis.md_mat + basis.md_dial) && sec !== "md_mat" && sec !== "md_dial") return null;
    if (sec === "o") {
      const met = new Set(basis.o); met.add(code);
      const zonder = new Set(basis.o); zonder.delete(code);
      const a = prijsMin(Object.assign({}, basis, { o: met })), b = prijsMin(Object.assign({}, basis, { o: zonder }));
      return a.aanvraag || b.aanvraag ? null : Math.round((a.bedrag - b.bedrag) * 100) / 100;
    }
    const wis = sec === "e1" ? { e2: undefined, e3: undefined } : sec === "e2" ? { e3: undefined } : {};
    const van = (c) => {
      const k = Object.assign({}, basis, wis, { [sec]: c });
      if (!model.geldigMd.includes(k.md_mat + k.md_dial)) {   // wijzerplaat/materiaal dat bij dit materiaal niet kan: ander kiezen
        const ander = sec === "md_mat" ? seg("md_dial").opties.find((o) => model.geldigMd.includes(c + o.code))
          : seg("md_mat").opties.find((o) => model.geldigMd.includes(o.code + c));
        if (!ander) return null;
        k[sec === "md_mat" ? "md_dial" : "md_mat"] = ander.code;
      }
      const p = prijsMin(k);
      return p.aanvraag ? null : p.bedrag;
    };
    // meerprijs t.o.v. de standaarduitvoering (Mid-West-basis, bij elektrisch: geen); anders t.o.v. de goedkoopste
    const ref = sec === "e1" ? "O" : (model.standaard || {})[sec];
    const refPrijs = ref ? van(ref) : null;
    const alle = seg(sec).opties.map((o) => van(o.code)).filter((x) => x !== null);
    const eigen = van(code);
    const basisPrijs = refPrijs !== null ? refPrijs : (alle.length ? Math.min(...alle) : null);
    return eigen === null || basisPrijs === null ? null : Math.round((eigen - basisPrijs) * 100) / 100;
  }
  function meerprijsTekst(sec, code) {
    if (!S.toonPrijs) return "";
    if (model.vast) {   // t.o.v. de standaardkeuze, verder dezelfde uitvoering
      const k = Object.assign({}, model.standaard || {}, keuzes);
      const zoek = (w) => model.vast.filter((c) => c.attrs[sec] === w && vastPast(c, k, sec) && (!keuzes.bereikCode || c.bereik === keuzes.bereikCode));
      const ref = (model.standaard || {})[sec], a = zoek(code), b = zoek(ref);
      const paar = a.map((x) => [x, b.find((y) => y.bereik === x.bereik)]).find((p) => p[1]);
      const m = paar ? paar[0].verkoop - paar[1].verkoop : null;
      if (m === null) return "";
      return Math.abs(m) < 0.005 ? t("geenMeerprijs") : (m > 0 ? "+ " : "− ") + euro(Math.abs(m));
    }
    const m = meerprijs(sec, code);
    if (m === null) return t("opAanvraag");
    if (Math.abs(m) < 0.005) return t("geenMeerprijs");
    return (m > 0 ? "+ " : "− ") + euro(Math.abs(m));
  }
  function prijsVan(k) {
    if (model.hoog && k.md_mat === model.hoog.mat) {   // 124X: prijs van de 124S-uitvoering + toeslag hoog bereik
      const q = prijsVan(Object.assign({}, k, { md_mat: model.hoog.als }));
      return q.aanvraag ? q : { bedrag: Math.round((q.bedrag + model.hoog.plus * (model.factor || 1)) * 100) / 100 };
    }
    const p = model.prijs, ix = {};
    p.kolommen.forEach((kol, i) => { ix[kol] = i; });
    const x = new Array(p.kolommen.length).fill(0);
    const feat = ["md:" + k.md_mat + k.md_dial, "s:" + k.s, "c:" + k.c];
    Array.from(k.o || []).forEach((c) => feat.push("o:" + c));
    if (k.e1 && k.e1 !== "O") (k.e1 + (k.e2 || "") + (k.e3 || "")).split("").forEach((ch, i) => feat.push("e" + (i + 1) + ":" + ch));
    for (const f of feat) {
      if (f in ix) x[ix[f]] = 1;
      else if (f !== "s:0" && f !== "c:" + p.connRef) return { aanvraag: true };
    }
    // rijruimte-toets: alleen een prijs als de combinatie eenduidig uit de prijslijst volgt
    for (let i = 0; i < x.length; i++) {
      let s = 0;
      for (let j = 0; j < x.length; j++) s += p.P[i][j] * x[j];
      if (Math.abs(s - x[i]) > 1e-4) return { aanvraag: true };
    }
    let som = 0;
    x.forEach((v, i) => { if (v) som += p.coef[i]; });
    return { bedrag: Math.round(som * (model.factor || 1) * 100) / 100 };
  }

  // ── tekenen ────────────────────────────────────────────────────────────────────────────────────
  function teken() {
    if (window.EBORA_VOORRAAD) window.EBORA_VOORRAAD.weg();
    if (window.EBORA_DOCUMENTEN) window.EBORA_DOCUMENTEN.type(model ? model.id : "");
    const st = stappen();
    if (stapNr >= st.length) stapNr = st.length - 1;
    tekenStappen(st);
    tekenBestelcode();
    tekenHeld();
    const key = st[stapNr];
    $("terug").hidden = stapNr === 0;
    $("stap-uitleg").hidden = true;
    const doos = $("opties");
    doos.textContent = "";
    doos.className = "opties";
    if (key === "model") tekenModellen(doos);
    else if (key === "bereik") tekenBereik(doos);
    else if (key === "klaar") tekenKlaar(doos);
    else { tekenSegment(doos, seg(key)); X.vast(doos, () => { stapNr = 0; hulp.open = true; teken(); }); }
    if (melding) { doos.prepend(el("p", "let-op", melding)); melding = ""; }
    if (samen) samen.naTeken();
  }
  function tekenStappen(st) {
    const nav = $("stappen");
    nav.textContent = "";
    st.forEach((k, i) => {
      const b = el("button", "stapblok" + (i === stapNr ? " actief" : "") + (gekozen(k) ? " klaar" : ""));
      b.type = "button";
      b.title = k === "model" ? lab(data.stapTitel.model) : k === "klaar" ? t("configuratie") : lab(data.stapTitel[k]);
      b.append(el("span", null, String(i + 1)));
      b.disabled = i > 0 && !st.slice(0, i).every((x) => gekozen(x));
      b.onclick = () => { stapNr = i; teken(); };
      nav.append(b);
    });
  }
  function tekenBestelcode() {
    const b = $("bestelcode");
    if (!model) { b.hidden = true; return; }
    b.hidden = false;
    b.textContent = "";
    const c = el("span", "bestelcode-code");
    codeDelen().forEach((d, i) => {
      if (i) c.append(el("span", "bc-streep", "-"));
      d.split("").forEach((ch) => c.append(el("span", ch === "?" ? "bc-open" : "bc-gekozen", ch === "?" ? "·" : ch)));
    });
    b.append(el("span", "bestelcode-label", t("bestelcode") + ":"), c);
    const p = prijs();
    if (p && S.toonPrijs) b.append(el("span", "bestelcode-noot", p.aanvraag ? t("opAanvraag") : t("prijsNu") + ": " + euro((bestaand() || { prijs: p.bedrag }).prijs) + " " + t("exBtw")));
  }
  function tekenHeld() {
    const h = $("held");
    h.textContent = "";
    if (model && model.foto) {
      const img = el("img", "actief");
      img.src = model.foto; img.alt = "Mid-West " + model.id;
      h.append(img);
    }
  }
  function kaart(titel, oms, gekozenNu, klik, extra) {
    const k = el("button", "kaart" + (gekozenNu ? " gekozen" : ""));
    k.type = "button";
    if (extra && extra.media) { const m = el("div", "media"); const i = el("img"); i.src = extra.media; i.alt = ""; m.append(i); k.append(m); }
    if (extra && extra.vinkje) k.append(el("span", "vinkje"));
    const d = el("div", "details");
    const n = el("div", "naam");
    if (extra && extra.code) n.append(el("span", "code-chip", extra.code));
    n.append(titel);
    d.append(n);
    if (oms) d.append(el("div", "oms", oms));
    if (extra && extra.meta) d.append(el("div", "model-meta", extra.meta));
    if (extra && extra.blok) { k.classList.add("geblokkeerd"); d.append(el("div", "blokkade", extra.blok)); k.title = extra.blok; }
    k.append(d);
    if (extra && extra.meerprijs) k.append(el("span", "meerprijs", extra.meerprijs));
    k.onclick = () => { if (!(extra && extra.blok)) klik(); };
    return k;
  }
  function tekenModellen(doos) {
    if (hulp.open && vragen().length) return tekenSituatie(doos);
    $("stap-titel").textContent = lab(data.stapTitel.model);
    if (vragen().length) hulpSamenvatting(doos);
    if (!hulpActief()) doos.append(X.codeVak());
    doos.classList.add("raster-2");
    const modelKaart = (m, ander) => {
      doos.append(kaart("Mid-West " + m.id, lab(m.toepassing), model && model.id === m.id, () => kiesModel(m),
        { media: m.foto, meta: lab(m.bereik) + " · " + lab(m.nauwkeurigheid) +
          ((data.voorraad || []).some((v) => v.code.slice(0, 3) === m.id) ? " · " + t("voorraadTitel").toLowerCase() : ""), blok: ander ? pastNiet(m) : "" }));
      if (ander) doos.lastChild.classList.add("hulp-ander");
    };
    const actief = hulpActief();
    const ja = actief ? passend() : data.modellen;
    if (actief) tekenAdvies(doos);
    else data.groepen.forEach((g) => {
      const ms = ja.filter((m) => m.soort === g.id);
      if (!ms.length) return;
      doos.append(el("div", "groep", lab(g.naam)));
      ms.forEach((m) => modelKaart(m, false));
    });
    if (actief) {
      const rest = data.modellen.filter((m) => !ja.includes(m));
      if (rest.length) {
        doos.append(el("div", "groep hulp-kop", t("hulpOverig") + " (" + rest.length + ")"));
        rest.forEach((m) => modelKaart(m, true));
      }
    }
  }
  function pastNiet(m) {               // welk antwoord sluit dit model uit? Een expert zegt dat erbij (Frank 26-12)
    const l = HULP_SCHERM.map(vraagVan).filter((v) => v && hulp.antw[v.key] != null && hulpPast(m, v.key)), alle = HULP_SCHERM.map(vraagVan).filter((v) => v && hulp.antw[v.key] != null);
    return t("pastNietBij", { x: (l.length ? l : alle).map(hulpTekst).join(", ") });
  }
  // Aanpassen mag geen andere keuzes kosten (Frank 26-12): bij een ander model gaat mee wat daar ook bestaat, en wie al bij het einde was komt daar terug
  let bijEinde = false, vorig = null, adviesTop = ""; const gezien = new Set();
  const eersteOpen = () => { const st = stappen(), i = st.findIndex((x) => !gekozen(x)); return i < 0 ? st.length - 1 : i; };
  function bewaar() {
    if (!model) return;
    const naam = (k, c) => { const o = optieVan(k, c); return o ? o.label.nl : ""; };
    vorig = { s: {}, o: keuzes.o && [...keuzes.o].map((c) => naam("o", c)), b: keuzes.bereikAfwijkend ? "" : keuzes.bereik, e: keuzes.bereikEenheid };
    model.segmenten.forEach((x) => { if (x.key !== "o" && keuzes[x.key]) vorig.s[x.key] = naam(x.key, keuzes[x.key]); });
  }
  function neemOver() {
    if (!vorig) return;
    model.segmenten.forEach((x) => {
      if (x.key === "o" || keuzes[x.key] || !vorig.s[x.key] || ["e2", "e3"].includes(x.key) && (keuzes.e1 || "O") === "O") return;
      const o = x.opties.find((q) => q.label.nl === vorig.s[x.key]); if (o && !blokkade(x.key, o) && !werkdrukBlok(x.key, o)) keuzes[x.key] = o.code;
    });
    if (vorig.o && seg("o")) { keuzes.o = keuzes.o || new Set(); seg("o").opties.forEach((o) => { if (vorig.o.includes(o.label.nl) && !blokkade("o", o) && !werkdrukBlok("o", o)) keuzes.o.add(o.code); }); }
    if (vorig.b && !model.vast && bereikKan(vorig.b)) { keuzes.bereik = vorig.b; keuzes.bereikEenheid = vorig.e; keuzes.bereikAfwijkend = false; }
  }
  const bereikKan = (b) => { const p = ((model.bereiken || {}).per_materiaal || {})[keuzes.md_mat]; return p ? p.includes(b) : standaardBereiken().includes(b); };
  const keuzesNu = () => { const x = Object.assign({}, keuzes); x.o = keuzes.o ? [...keuzes.o].sort().join() : undefined; return x; };
  function meldVerlies(oud, zonder) {
    const nu = keuzesNu(), l = stappen().filter((k) => !["model", "klaar", zonder].includes(k) && oud[k] && nu[k] !== oud[k]);
    if (l.length) melding = (melding ? melding + " " : "") + C.t("veranderd", { x: l.map((k) => lab(data.stapTitel[k] || seg(k).titel)).join(", ") });
  }
  function kiesModel(m) {
    if (!model || model.id !== m.id) { bewaar(); model = m; keuzes = {}; vulStandaard(); eisenVooraf(); neemOver(); }
    if (hulpActief()) { const l = adviesLijst(); adviesTop = l.length ? l[0].m.id : ""; }
    hulp.open = false; volgende();
  }
  function eisenVooraf() {
    (hulp.antw.eisen || []).forEach((e) => ((model.eisen || {})[e] || []).slice(0, 1).forEach((sc) => {
      const [sec, code] = sc.split(":");
      if (sec === "o" && optieVan("o", code)) { keuzes.o = keuzes.o || new Set(); keuzes.o.add(code); }
    }));
    const l = e1Vrij(); if (signaal().length && l.length === 1) { keuzes.e1 = l[0].code; vulEnig(); }      // gekozen signaal: maar een mogelijkheid, dus al ingevuld
  }
  // ── schakelcontact of analoog signaal (Frank 27-12): het antwoord werkt door in model, prijs en de stap elektrisch ──
  const e1Soort = (o) => (o.code === "O" ? "indicating" : /4-20/.test(o.label.nl) ? "transmitter" : /^Twee/.test(o.label.nl) ? "switch2" : "switch");
  const signaal = () => hulp.antw.out || [];
  const e1Van = (m) => (m.segmenten.find((x) => x.key === "e1") || { opties: [{ code: "O", label: { nl: "" } }] }).opties;
  const e1Kan = (m, o) => { const omg = hulp.antw.omgeving; return (!signaal().length || signaal().includes(e1Soort(o))) && (o.code === "O" || !["atex", "div"].includes(omg) || ((m.eisen || {})[omg] || []).includes("e1:" + o.code)); };
  const e1Vrij = () => (seg("e1") ? seg("e1").opties.filter((o) => e1Kan(model, o) && !blokkade("e1", o)) : []);
  const vulEnig = () => { if (keuzes.e1 && keuzes.e1 !== "O") ["e2", "e3"].forEach((k) => { const sg = seg(k); if (!sg) return; const vrij = sg.opties.filter((x) => !blokkade(k, x)); if (vrij.length === 1) keuzes[k] = vrij[0].code; }); };
  // hoogste temperatuur van de meter bij dit signaal, 0 = product is niet te warm
  const teWarm = (m, soort) => { const w = { t65: 65, t93: 93, t150: 150, tmeer: 200 }[hulp.antw.temp], g = (m.finder || {}).temp; if (!w || !g) return 0; const n = g[soort === "transmitter" ? 2 : /^switch/.test(soort || "") ? 1 : 0]; return w > n ? n : 0; };
  function vulStandaard() {
    // segmenten met één mogelijkheid direct invullen; standaard basis (goedkoopste EZ-code) alleen als hint
    model.segmenten.forEach((s) => { if (s.key !== "o" && s.key !== "e1" && s.opties.length === 1) keuzes[s.key] = s.opties[0].code; });
  }
  function werkdrukBlok(sec, o) {
    if (hulp.antw.med && bestendig(o) === 0) return X.t("niet", { m: X.inZin(hulp.antw.med) });
    const omg = hulp.antw.omgeving, eis = (model.eisen || {})[omg];
    if (sec === "e1" && (omg === "atex" || omg === "div") && o.code !== "O" && !(eis || []).includes("e1:" + o.code))
      return omg === "atex" ? t("nietAtex") : t("nietDiv");
    // een eis die in deze stap wordt ingevuld (dubbele schaal, IP65/66): alleen de uitvoeringen die eraan voldoen
    const mist = (hulp.antw.eisen || []).find((q) => { const l = (model.eisen || {})[q] || []; return l.length && l.every((x) => x.startsWith(sec + ":")) && sec !== "o" && o.code !== "O" && !l.includes(sec + ":" + o.code); });
    if (mist) return t("pastNietBij", { x: lab(vraagVan("eisen").opties.find((q) => q.v === mist).label) });
    if (sec === "md_mat" && (hulp.antw.eisen || []).includes("tweezijdig") && !((model.eisen || {}).tweezijdig || []).some((x) => x.startsWith("md_dial:") && model.geldigMd.includes(o.code + x.slice(8)))) return t("pastNietBij", { x: lab(vraagVan("eisen").opties.find((q) => q.v === "tweezijdig").label) });      // geen tweezijdige wijzerplaat bij dit huis
    if (sec === "e1" && signaal().length && !signaal().includes(e1Soort(o))) return t("signaalNiet");
    if (sec === "o" && hulp.antw.mwp && optieDruk(o) < hulp.antw.mwp.psi * 0.999) return t("optieLaag", { n: bar(optieDruk(o)) });
    if (sec !== "md_mat" || !hulp.antw.mwp) return "";
    const m = /([\d,]+)\s*PSIG/i.exec(o.label.en || "");
    const psig = m ? parseFloat(m[1].replace(/,/g, "")) : null;
    return psig && psig < hulp.antw.mwp.psi * 0.999 ? t("werkdrukTeLaag") + " (" + bar(hulp.antw.mwp.psi) + " bar)" : "";
  }
  function tekenSegment(doos, s) {
    $("stap-titel").textContent = lab(s.titel);
    if (s.meer) {
      const uitleg = $("stap-uitleg");
      uitleg.hidden = false; uitleg.textContent = t("meerKeuze");
      if (!keuzes.o) keuzes.o = new Set();
    }
    const aanrader = ["md_mat", "s"].includes(s.key) ? adviesOptie(s.key) : "";
    s.opties.forEach((o) => {
      const blok = blokkade(s.key, o) ? t("alleenBij") : werkdrukBlok(s.key, o);
      const isGekozen = s.meer ? keuzes.o.has(o.code) : keuzes[s.key] === o.code;
      const info = (o.info || []).length ? "Mid-West: " + o.info.join("; ") : "";
      doos.append(kaart(lab(o.label), info, isGekozen, () => kies(s, o), { code: o.code === "O" ? "" : o.code, vinkje: s.meer,
        blok: isGekozen ? "" : blok, meerprijs: blok && !isGekozen ? "" : meerprijsTekst(s.key, o.code) }));
      if (s.meer) doos.lastChild.classList.add("meer");
      const best = bestendig(o); if (best && !blok) doos.lastChild.querySelector(".details").append(el("div", "bestendig bestendig-" + best, (aanrader === o.code ? X.t("onsAdvies") + ": " : "") + X.t(best === 2 ? "goed" : "mits", { m: X.inZin(hulp.antw.med) })));
    });
    if (s.meer) {
      const v = el("button", "knop-verder", t("verder"));
      v.type = "button";
      v.onclick = volgende;
      doos.append(v);
    }
  }
  function wisNa(key) {
    const st = stappen(), i = st.indexOf(key);
    st.slice(i + 1).forEach((k) => {
      if (k === "o") { if (keuzes.o) keuzes.o.forEach((c) => { const o = optieVan("o", c); if (o && blokkade("o", o)) keuzes.o.delete(c); }); }
      else if (keuzes[k] && k !== "bereik") { const o = optieVan(k, keuzes[k]); if (o && blokkade(k, o)) delete keuzes[k]; }
    });
    if (key === "e1" && keuzes.e1 === "O") { delete keuzes.e2; delete keuzes.e3; }
    if (keuzes.bereik && !keuzes.bereikAfwijkend && !model.vast && !bereikKan(keuzes.bereik)) delete keuzes.bereik;      // ander huis, ander meetbereik
  }
  function kies(s, o) {
    if (s.meer) {
      if (keuzes.o.has(o.code)) keuzes.o.delete(o.code); else keuzes.o.add(o.code);
      wisNa("o");
      return teken();
    }
    const oud = keuzesNu(); keuzes[s.key] = o.code;
    wisNa(s.key);
    if (s.key === "e1" && o.code !== "O") {   // enige mogelijkheid voor specificatie meteen invullen
      vulEnig();
    }
    meldVerlies(oud, s.key); volgende();
  }
  function volgende() {
    const st = stappen(); gezien.add(st[stapNr]);
    let i = stapNr + 1;
    if (bijEinde) i = eersteOpen(); else while (i < st.length - 1 && gekozen(st[i]) && gezien.has(st[i]) || i < st.length - 1 && gekozen(st[i]) && st[i] !== "o" && st[i] !== "bereik" && seg(st[i]) && (seg(st[i]).opties.length === 1 || st[i] === "e1" && signaal().length && e1Vrij().length === 1)) i++;
    stapNr = Math.min(i, st.length - 1);
    teken();
    document.querySelector(".configpaneel").scrollTop = 0;
  }
  // Frank 16-12: eerst de eenheid, dan de standaard meetbereiken uit het Mid-West-prijsboek; afwijkend = op aanvraag
  function getal(x) { return taal === "en" ? x : x.replace(/(\d)\.(\d)/g, "$1,$2"); }
  function isTweezijdig() {
    const o = optieVan("md_dial", keuzes.md_dial);
    return !!o && /bi-?directional|tweezijdig|zweiseitig/i.test(o.label.en + " " + o.label.nl);
  }
  function tekenBereik(doos) {
    $("stap-titel").textContent = lab(data.stapTitel.bereik);
    if (model.vast) return tekenBereikVast(doos);
    const u = $("stap-uitleg"); u.hidden = false; u.textContent = t("bereikUitleg2");
    const dpw = hulp.antw.dp;
    if (dpw) u.textContent += " " + t("hulpDp", { w: dpw.snel ? lab(dpw.snel.label) : dpw.tekst + " " + dpw.eenheid }) + ".";
    const bd = model.bereiken || {};
    const eenheden = Object.keys(bd.bereiken || {});
    const groepen = [];
    eenheden.forEach((e) => groepen.push({ id: e, naam: e, lijst: bd.bereiken[e].map((r) => r + " " + e) }));
    if ((bd.tweezijdig || []).length) groepen.push({ id: "bi", naam: t("tweezijdigNaam"), lijst: bd.tweezijdig, alleenBi: true });
    if ((bd.dubbel || []).length) groepen.push({ id: "dubbel", naam: t("dubbelNaam"), lijst: bd.dubbel });
    const perMat = (bd.per_materiaal || {})[keuzes.md_mat];
    if (perMat) groepen.splice(0, groepen.length, { id: "mat", naam: "PSID", lijst: perMat });
    if (!keuzes.bereikEenheid || keuzes.bereikEenheid !== "anders" && !groepen.some((g) => g.id === keuzes.bereikEenheid))
      keuzes.bereikEenheid = groepen.length ? (isTweezijdig() && groepen.some((g) => g.alleenBi) ? "bi" : groepen[0].id) : "anders";
    const tabs = el("div", "bereik-suggesties");
    groepen.concat([{ id: "anders", naam: t("anderBereik") }]).forEach((g) => {
      const k = el("button", keuzes.bereikEenheid === g.id ? "actief" : "", g.naam); k.type = "button";
      k.onclick = () => { keuzes.bereikEenheid = g.id; teken(); };
      tabs.append(k);
    });
    doos.append(el("div", "groep", t("eenheid")), tabs);
    const g = groepen.find((x) => x.id === keuzes.bereikEenheid);
    if (g) {
      if (g.alleenBi && !isTweezijdig()) doos.append(el("p", "prijs-noot", t("biNoot")));
      const lijst = el("div", "bereik-suggesties"); let tip = false;
      g.lijst.forEach((r) => {
        const k = el("button", keuzes.bereik === r && !keuzes.bereikAfwijkend ? "actief" : "", getal(r)), dp = hulp.antw.dp, eind = dp ? eindbereik(r) : null; k.type = "button";
        if (eind) { const lo = dp.psi != null ? dp.psi : dp.lo, hi = dp.psi != null ? dp.psi * 3 : dp.hi; if (lo != null && eind < lo * 0.99) { k.disabled = true; k.title = t("bereikLaag"); } else if (hi == null || eind <= hi * 1.1) { k.classList.add("bereik-past"); tip = true; } }
        k.onclick = () => { keuzes.bereik = r; keuzes.bereikAfwijkend = false; volgende(); };
        lijst.append(k);
      });
      doos.append(el("div", "groep", t("standaardBereiken")), lijst); if (tip) doos.append(el("p", "prijs-noot", t("bereikAdvies")));
    } else {
      const inv = el("input", "form-invoer bereik-invoer");
      inv.type = "text"; inv.placeholder = t("bereikPh"); inv.value = keuzes.bereikAfwijkend ? keuzes.bereik || "" : "";
      const v = el("button", "knop-verder", t("bereikVerder")); v.type = "button";
      v.onclick = () => { keuzes.bereik = inv.value.trim(); keuzes.bereikAfwijkend = !!keuzes.bereik; volgende(); };
      inv.addEventListener("keydown", (e) => { if (e.key === "Enter") v.click(); });
      doos.append(inv, el("p", "prijs-noot", t("afwijkendNoot")), v);
    }
    if (bd.opmerking && taal === "nl") doos.append(el("p", "prijs-noot", bd.opmerking));
    doos.append(el("p", "prijs-noot", t("customNoot")));
  }
  function tekenBereikVast(doos) {
    const u = $("stap-uitleg"); u.hidden = false; u.textContent = t("bereik555");
    const kop = el("div", "kaart-kop-555");
    if (!model.vast.some((c) => c.groen)) u.textContent = t("bereikVast");
    model.vast.filter((c) => vastPast(c, keuzes)).forEach((c) => {
      const psid = parseFloat(c.bereik);
      const bar = Math.round(psid * 0.0689476 * 100) / 100;     // Frank 16-12: naast PSI altijd ook bar
      const titel = "0-" + getal(String(psid)) + " PSID (0-" + getal(String(bar)) + " bar)";
      const oms = c.groen ? t("kleuren", { g: getal(c.groen), y: getal(c.geel), r: getal(c.rood) }) : "";
      doos.append(kaart(titel, oms, keuzes.bereikCode === c.bereik, () => {
        keuzes.bereikCode = c.bereik; keuzes.bereik = titel; keuzes.bereikAfwijkend = false; volgende();
      }, { meerprijs: S.toonPrijs ? euro(c.verkoop) : "", blok: hulp.antw.dp && psid < (hulp.antw.dp.psi != null ? hulp.antw.dp.psi : hulp.antw.dp.lo || 0) * 0.99 ? t("bereikLaag") : "" }));
    });
    doos.append(el("p", "prijs-noot", t("customNoot")));
  }
  function samenvatting() {
    const rijen = [[t("model"), "Mid-West " + model.id + " — " + lab(model.soortNaam)]];
    model.segmenten.forEach((s) => {
      if (s.key === "o") {
        const os = Array.from(keuzes.o || []).sort().filter((c) => optieVan("o", c)).map((c) => lab(optieVan("o", c).label));
        rijen.push([lab(s.titel), os.length ? os.join("; ") : t("geenOpties")]);
      } else if (keuzes[s.key] && !(s.key !== "e1" && s.key.startsWith("e") && keuzes.e1 === "O")) {
        const o = optieVan(s.key, keuzes[s.key]);
        if (o) rijen.push([lab(s.titel), lab(o.label)]);
      }
    });
    rijen.push([t("nauwkeurigheid"), lab(model.nauwkeurigheid)]);
    if (hulp.antw.med) rijen.push([X.t("product"), X.naam(hulp.antw.med)]);
    [["temp", "kTemp"], ["mwp", "werkdruk"], ["vac", "kVac"], ["omgeving", "kEx"], ["app", "kApp"], ["open", "kOpen"], ["vuil", "kVuil"], ["terug", "kTerug"]].forEach(([k, n]) => { const v = vraagVan(k); if (v && hulp.antw[k] != null) rijen.push([t(n), hulpTekst(v, true)]); });
    if (keuzes.bereik) rijen.push([t("meetbereik"), getal(keuzes.bereik) + (keuzes.bereikAfwijkend ? " (" + t("afwijkend") + ")" : "")]);
    return rijen;
  }
  // ── technische eindcontrole (Frank 26-12): alles nog een keer uit de regels van Mid-West en de antwoorden ──
  const C = window.EBORA_CONTROLE({ taal: () => taal });
  function eindbereik(tekst) {         // eindwaarde van de schaal in PSI, of null
    const m = /(\d+(?:[.,]\d+)?)\s*(psi|mbar|bar|kpa|inch|in\b|"|cm\s*h2o|mm\s*h2o)/i.exec(String(tekst || "")); if (!m) return null;
    const e = m[2].toLowerCase().replace(/\s+/g, ""), f = e === "psi" ? 1 : e === "mbar" ? 0.0145038 : e === "bar" ? 14.5038 : e === "kpa" ? 0.145038 : e.startsWith("cm") ? 0.0142233 : e.startsWith("mm") ? 0.00142233 : 0.0361273;
    return parseFloat(m[1].replace(",", ".")) * f;
  }
  function controle() {
    const a = hulp.antw, uit = [], add = (soort, k, v, ga, vraag) => uit.push(C.punt(soort, k, v, ga, vraag)), vr = (k) => () => hulpVraag(vraagVan(k), () => naSituatie(true)), naar = (k) => () => { stapNr = Math.max(0, stappen().indexOf(k)); teken(); }, sit = () => { stapNr = 0; hulp.open = true; teken(); };
    const naam = (k) => { const o = optieVan(k, keuzes[k]); return o ? lab(o.label) : ""; }, mis = [], eisNaam = (q) => lab(vraagVan("eisen").opties.find((z) => z.v === q).label);
    model.segmenten.filter((s) => s.key !== "o" && keuzes[s.key] && !(["e2", "e3"].includes(s.key) && (keuzes.e1 || "O") === "O")).forEach((s) => { const o = optieVan(s.key, keuzes[s.key]); if (!o || blokkade(s.key, o)) mis.push([s.key, lab(s.titel) + " (" + naam(s.key) + ")"]); });
    Array.from(keuzes.o || []).forEach((c) => { const o = optieVan("o", c); if (!o || blokkade("o", o)) mis.push(["o", o ? lab(o.label) : c]); });
    mis.forEach(([k, x]) => add("fout", "combiFout", { x }, naar(k))); if (!mis.length) add("ok", "combi");
    stappen().slice(1, -1).filter((k) => !["o", "bereik"].includes(k) && !gekozen(k)).forEach((k) => add("fout", "openStap", { x: lab(data.stapTitel[k] || seg(k).titel) }, naar(k)));
    // werkdruk van dit huis
    const barT = (psi) => bar(psi) + " bar", m = /([\d,]+)\s*PSIG/i.exec((optieVan("md_mat", keuzes.md_mat) || { label: {} }).label.en || ""), huis = Math.min(m ? parseFloat(m[1].replace(/,/g, "")) : (model.finder || {}).mwp || Infinity, ...Array.from(keuzes.o || []).map((c) => optieDruk(optieVan("o", c))));
    if (huis !== Infinity) { if (!a.mwp) add("let", "drukOpen", { b: barT(huis) }, sit, vr("mwp")); else if (a.mwp.psi > huis * 1.001) add("fout", "drukFout", { a: barT(a.mwp.psi), b: barT(huis) }, seg("md_mat") ? naar("md_mat") : sit); else add("ok", "druk", { a: hulpTekst(vraagVan("mwp")), b: barT(huis) }); }
    // temperatuur bij het gekozen signaal
    const e1 = keuzes.e1 && optieVan("e1", keuzes.e1), srt = e1 ? e1Soort(e1) : "indicating", g = (model.finder || {}).temp, tMax = g ? g[srt === "transmitter" ? 2 : /^switch/.test(srt) ? 1 : 0] : 0;
    if (tMax) { if (!a.temp) add("let", "tempOpen", { b: tMax + " °C" }, sit, vr("temp")); else if (teWarm(model, srt)) add("let", "tempKoel", { b: tMax + " °C" }); else add("ok", "temp", { a: hulpTekst(vraagVan("temp")) }); }
    if (!a.med) add("let", "productOpen", {}, sit, vr("medium"));
    else {
      const p = X.inZin(a.med), l = ["md_mat", "s"].filter((k) => keuzes[k]).map((k) => [bestendig(optieVan(k, keuzes[k])), naam(k), k]).concat(model.huis ? [[huisCijfer(model), "Mid-West " + model.id, null]] : []).filter((x) => x[0] != null), min = l.filter((x) => x[0] < 2);
      min.forEach(([c, x, k]) => add(c ? "let" : "fout", c ? "productMits" : "productFout", { x, m: p }, k ? naar(k) : null)); if (l.length && !min.length) add("ok", "product", { m: p });
      if (a.med === "zuurstof" && !(a.eisen || []).includes("zuurstof") && !((model.eisen || {}).zuurstof || []).some((sc) => (keuzes.o || new Set()).has(sc.split(":")[1]))) add("fout", "eisFout", { x: eisNaam("zuurstof") }, naar("o"));
    }
    if (model.finder && model.finder.sep === false && !a.open) uit.push({ soort: "let", tekst: at("openVraag"), ga: sit, vraag: vr("open") });
    if (a.vuil === "ja" && !/^522/.test(model.id)) uit.push({ soort: "let", tekst: at("vuilLus") });
    if (a.vac === "ja") add("let", "vacuumLet"); else if (!a.vac) add("let", "vacuumOpen", {}, sit, vr("vac"));
    const sNaam = (w) => lab(vraagVan("out").opties.find((q) => q.v === w).label), sOk = !signaal().length || signaal().includes(srt); add(sOk ? "ok" : "fout", sOk ? "signaal" : "signaalFout", { a: sNaam(srt), b: signaal().map(sNaam).join(" / ") }, seg("e1") ? naar("e1") : sit);
    if (["atex", "div"].includes(a.omgeving)) { const ok = srt === "indicating" || e1Kan(model, e1); add(ok ? "ok" : "fout", ok ? "ex" : "exFout", {}, seg("e1") ? naar("e1") : sit); } else if (!a.omgeving && srt !== "indicating") add("let", "exOpen", {}, sit, vr("omgeving"));
    // meetbereik tegen het gevraagde drukverschil
    const eind = eindbereik(keuzes.bereik);
    if (!keuzes.bereik) add("let", "bereikOpen", {}, naar("bereik"));
    else if (a.dp && eind) {
      const lo = a.dp.psi != null ? a.dp.psi : a.dp.lo, hi = a.dp.psi != null ? a.dp.psi * 3 : a.dp.hi != null ? a.dp.hi * 1.6 : null, uitslag = lo != null && eind < lo * 0.99 ? ["fout", "bereikKlein"] : hi != null && eind > hi ? ["let", "bereikGroot"] : ["ok", "bereik"];
      add(uitslag[0], uitslag[1], { a: getal(keuzes.bereik), b: hulpTekst(vraagVan("dp")) }, naar("bereik"));
    }
    (a.eisen || []).forEach((q) => { const lijst = (model.eisen || {})[q]; if (q === "ip66" && srt === "indicating") return; const ok = !!lijst && !lijst.length || (lijst || []).some((sc) => { const [sec, c] = sc.split(":"); return sec === "o" ? !!keuzes.o && keuzes.o.has(c) : keuzes[sec] === c; }); add(ok ? "ok" : "fout", ok ? "eis" : "eisFout", { x: eisNaam(q) }, naar("o")); });
    const p = prijs(); if (!p || p.aanvraag) add("let", "prijsOpen");
    return uit;
  }
  const controleNl = () => { const oud = taal; taal = "nl"; try { return C.regels(controle()); } finally { taal = oud; } };
  // bestaand artikel met precies deze bestelcode en dit meetbereik (Frank 28-12): meteen te bestellen, wat op voorraad ligt gaat voor
  const bereikKaal = (x) => String(x || "").replace(/\s+/g, "").toUpperCase().replace(/,/g, ".").replace(/–/g, "-").replace(/&/g, "/").replace(/PSID/g, "PSI").replace(/(?:INCH|IN|["“”])H[2₂]?[O0]/g, "INH2O");
  let tochNieuw = "";                  // alleen lokaal: medewerker wil een nieuw exemplaar op de offerte in plaats van dat uit voorraad
  const uitvoering = () => code() + "|" + bereikKaal(keuzes.bereik);
  function bestaand() { if (model.vast || !keuzes.bereik) return null; const c = code(), b = bereikKaal(keuzes.bereik), l = (data.bestaand || []).filter((x) => x.code === c && x.bereik === b);
    if (S.intern && l.length && window.EBORA_VOORRAAD) window.EBORA_VOORRAAD.live(l.map((x) => x.id)).then((d) => { let anders = false; l.forEach((x) => { const n = d.aantal(x.id); if (n != null && n !== x.aantal) { x.aantal = n; anders = true; } }); if (anders) teken(); }).catch(() => { /* dan de stand van vannacht */ });      // actuele stand uit Logic4
    return l.find((x) => x.aantal > 0) || l.find((x) => !x.opIsOp) || null; }
  function bestaandBlok(b, p) {
    const blok = el("div", "webshop-blok direct-blok");
    blok.append(el("p", null, b.aantal > 0 ? t("ligtKlaar", { n: b.aantal }) : t("direct") + " (" + b.artikel + ")."));
    if (S.artikelUrl) { const a = el("a", "knop-bestellen", t("directKnop") + (S.toonPrijs ? " · " + euro(b.prijs) : "")); a.href = S.artikelUrl.replace("{id}", b.id); a.target = "_top"; blok.append(a); }
    if (b.aantal > 0 && S.toonPrijs && p && !p.aanvraag && p.bedrag !== b.prijs) blok.append(el("p", "prijs-noot", t("meerNodig", { p: euro(p.bedrag), l: lab(S.levertijd) })));
    if (S.intern && b.aantal > 0) { const nw = tochNieuw === uitvoering(), k = el("button", "link-knop", nw ? "Toch de meter uit voorraad op de offerte (" + b.artikel + ")" : "Voor de offerte liever een nieuw exemplaar"); k.type = "button"; k.onclick = () => { tochNieuw = nw ? "" : uitvoering(); teken(); }; blok.append(k); }
    return blok;
  }
  function tekenKlaar(doos) {
    bijEinde = true;
    $("stap-titel").textContent = t("configuratie");
    doos.className = "laatste-stap";
    const kaartS = el("div", "samenvatting-kaart"), best = bestaand();
    kaartS.append(el("h3", null, t("bestelcode") + ": " + code())); if (best) kaartS.append(bestaandBlok(best, prijs())); kaartS.append(C.kaart(controle()));
    const ul = el("ul", "samenvatting-lijst");
    samenvatting().forEach(([k, v]) => { const li = el("li", "samenvatting-item"); li.append(el("span", "samenvatting-label", k), el("span", "samenvatting-waarde", v)); ul.append(li); });
    kaartS.append(ul);
    const p = prijs();
    const pt = el("div", "prijs-totaal");
    if (S.toonPrijs && best) {
      const b = el("span", "prijs-vast", euro(best.prijs)); b.append(el("small", null, t("exBtw") + (best.aantal > 0 ? " " + t("perStuk") : ""))); pt.append(b); kaartS.append(pt);
    } else if (S.toonPrijs && p && !p.aanvraag) {
      const b = el("span", "prijs-vast", euro(p.bedrag)); b.append(el("small", null, t("exBtw")));
      pt.append(b);
      kaartS.append(pt, el("p", "prijs-noot", t("prijsNoot", { j: data.prijsjaar, l: lab(S.levertijd) })));
    } else {
      pt.append(el("span", "prijs-aanvraag", t("opAanvraag")));
      kaartS.append(pt, el("p", "prijs-noot", t("prijsAanvraagNoot")));
    }
    const ws = data.webshop[code()];
    if (ws && !best && S.artikelUrl) {
      const blok = el("div", "webshop-blok");
      blok.append(el("p", null, t("direct") + " (" + ws.code + ")."));
      const a = el("a", "knop-bestellen", t("directKnop"));
      a.href = S.artikelUrl.replace("{id}", ws.id); a.target = "_top";
      blok.append(a);
      kaartS.append(blok);
    }
    const vb = voorraadBlok();
    if (vb) kaartS.append(vb);
    if (model.datablad) {
      const p2 = el("p", "prijs-noot");
      const a = el("a", null, t("datablad"));
      a.href = model.datablad; a.target = "_blank"; a.rel = "noopener";
      p2.append(a);
      kaartS.append(p2);
    }
    kaartS.append(X.kenmerkRegel(maakKenmerk()));
    doos.append(kaartS, l4 && (!model.vast || data.webshop[code()]) ? l4.kaart() : aanvraagKaart());
  }

  // ── Voorraad (Frank 16-12): Midwest-meters van dit model die we op voorraad hebben, met de verschillen ──
  function delenVan(c) {
    const m = /^(\d{3})([A-Z])([A-Z])-(\d)(\d)-([A-Z]+)-([A-Z]+)$/.exec(c);
    if (!m) return null;
    const e = m[7] === "O" ? "" : m[7];
    return { md_mat: m[2], md_dial: m[3], s: m[4], c: m[5], o: m[6] === "O" ? [] : m[6].split(""), e1: e ? e[0] : "O", e2: e[1], e3: e[2] };
  }
  function labelVan(sec, c) { const o = optieVan(sec, c); return o ? lab(o.label) : c; }
  function verschillen(v) {
    const d = delenVan(v.code);
    if (!d) return null;
    const uit = [];
    ["md_mat", "md_dial", "s", "c", "e1", "e2", "e3"].forEach((sec) => {
      const mijn = keuzes[sec] || (sec === "e1" ? "O" : undefined);
      if (!seg(sec) || d[sec] === undefined && mijn === undefined) return;
      if (sec !== "e1" && sec.startsWith("e") && (d.e1 === "O" && (keuzes.e1 || "O") === "O")) return;
      if ((d[sec] || "") !== (mijn || "")) uit.push(lab(seg(sec).titel) + ": " + (d[sec] ? labelVan(sec, d[sec]) : "-") + " " + t("inPlaats") + " " + (mijn ? labelVan(sec, mijn) : "-"));
    });
    const mijnO = Array.from(keuzes.o || []);
    d.o.filter((c) => !mijnO.includes(c)).forEach((c) => uit.push(t("extraOptie") + ": " + labelVan("o", c)));
    mijnO.filter((c) => !d.o.includes(c)).forEach((c) => uit.push(t("mistOptie") + ": " + labelVan("o", c)));
    return uit;
  }
  function voorraadBlok() {
    const lijst = (data.voorraad || []).filter((v) => v.code.slice(0, 3) === model.id && String(v.id) !== String((bestaand() || {}).id))
      .map((v) => Object.assign({}, v, { versch: verschillen(v) })).filter((v) => v.versch && v.versch.length <= 4)
      .sort((a, b) => a.versch.length - b.versch.length).slice(0, 3);
    if (!lijst.length) return null;
    const blok = el("div", "webshop-blok");
    blok.append(el("p", null, t("voorraadTitel") + " — " + t("voorraadIntro")));
    lijst.forEach((v) => {
      const kaartje = el("div", "voorraad-item");
      const kop = el("div", "voorraad-kop");
      kop.append(el("strong", null, v.code), " · " + v.aantal + " " + t("stuks") + (v.prijs ? " · " + euro(v.prijs) + " " + t("exBtw") : ""));
      kaartje.append(kop);
      const b = /(?:range|rang|bereik|scale|dial)\s*[:.]?\s*(.+)$/i.exec(v.naam);
      if (b) kaartje.append(el("div", "voorraad-regel", t("bereikArtikel") + ": " + b[1].trim()));
      if (!v.versch.length) kaartje.append(el("div", "voorraad-regel", t("gelijk")));
      else {
        kaartje.append(el("div", "voorraad-regel", t("verschil")));
        const ul = el("ul", "voorraad-lijst");
        v.versch.forEach((x) => ul.append(el("li", null, x)));
        kaartje.append(ul);
      }
      if (S.artikelUrl) {
        const a = el("a", "knop-bestellen", t("bekijk"));
        a.href = S.artikelUrl.replace("{id}", v.id); a.target = "_top";
        kaartje.append(a);
      }
      blok.append(kaartje);
    });
    return blok;
  }

  // ── Interne versie (dashboard op de Ebora-pc): artikel direct in Logic4 aanmaken ───────────────
  const l4 = window.EBORA_LOGIC4 ? window.EBORA_LOGIC4({      // scherm en offerte: configurator_samen/intern.js (alleen lokaal)
    S, lab, prijs: true, levertijd: "7", sleutel: () => code() + "|" + (keuzes.bereik || "") + (tochNieuw === uitvoering() ? "|nieuw" : ""),
    body: () => ({ code: code(), bereik: keuzes.bereik || "", model: model.id }),
    offerte: () => ({ code: code() + (keuzes.bereik ? " " + keuzes.bereik : ""), samenvatting: samenvatting().concat(controleNl().map((x) => ["Technische controle", x])), gesprek: samen ? samen.gesprek() : [] }),
    bestaand: () => { const b = tochNieuw === uitvoering() ? null : bestaand(); if (b) return { product_id: b.id, artikelcode: b.artikel }; const w = model.vast && data.webshop[code()]; return w ? { product_id: w.id, artikelcode: w.code } : null; },
    uitleg: () => "Maakt een nieuw Mid-West-artikel aan met het eerste vrije artikelnummer: bestelcode en meetbereik, prijs 2027, leverancier Mid-West, foto, datablad, teksten NL/EN/DE en kenmerken." + (keuzes.bereik ? "" : " Tip: vul bij Meetbereik het bereik in, dat komt in de artikelnaam."),
    pdfMap: "Dashboard\\Midwest\\Configuraties bij offertes",
  }) : null;

  // ── aanvraag ───────────────────────────────────────────────────────────────────────────────────
  function veld(label, invoer, verplicht) {
    const g = el("div", "form-groep");
    const l = el("label", null, label + (verplicht ? " *" : ""));
    l.htmlFor = invoer.id;
    if (verplicht) invoer.required = true;
    g.append(l, invoer);
    return g;
  }
  function invoer(naam, type, ph) {
    const i = el(type === "textarea" ? "textarea" : "input", "form-invoer");
    if (type !== "textarea") i.type = type;
    i.name = naam; i.id = "f-" + naam; if (ph) i.placeholder = ph;
    return i;
  }
  function aanvraagTekst(c, referentie) {
    const p = prijs();
    const r = ["Drukverschilmeter-configurator Mid-West — aanvraag " + referentie, "", "Bestelcode: " + code()];
    const oud = taal; taal = "nl";
    samenvatting().forEach(([k, v]) => r.push(k + ": " + v));
    taal = oud;
    const heet = teWarm(model, keuzes.e1 && optieVan("e1", keuzes.e1) ? e1Soort(optieVan("e1", keuzes.e1)) : "");
    if (heet) r.push("LET OP: product is warmer dan de meter mag worden (" + heet + " °C). Koelende leiding nodig, bij Mid-West navragen.");
    if (hulp.antw.vac === "ja") r.push("LET OP: er kan vacuüm ontstaan. Bij Mid-West navragen of deze meter daartegen kan.");
    r.push("Prijs " + data.prijsjaar + ": " + (p && !p.aanvraag ? euro(p.bedrag) + " excl. btw (Ebora-verkoopprijs)" : "op aanvraag"));
    r.push("", "Technische controle:", ...controleNl().map((x) => "- " + x), "");
    r.push("Referentie: " + maakKenmerk());
    { const b = bestaand(); if (b) r.push("Bestaand artikel " + b.artikel + ": " + euro(b.prijs) + " excl. btw" + (b.aantal > 0 ? ", " + b.aantal + " op voorraad" : "")); }
    if (data.webshop[code()]) r.push("Staat in de webshop: artikel " + data.webshop[code()].code);
    r.push("", "Aantal: " + (c.aantal || "1"), "Aanhef: " + (c.aanhef || "-"), "Naam: " + [c.voornaam, c.achternaam].filter(Boolean).join(" "),
      "Land: " + (c.land || "-"), "Taal klant: " + taal.toUpperCase(), "Privacy-akkoord: " + (c.akkoord === "ja" ? "ja" : "nee"));
    const q = new URLSearchParams(location.search);
    if (q.get("artikel") || q.get("pagina")) {
      r.push("", "Vanaf artikel: " + [q.get("artikel"), q.get("artikelnaam")].filter(Boolean).join(" — "));
      if (q.get("pagina")) r.push(q.get("pagina"));
    }
    if (c.toelichting) r.push("", "Bericht van de klant:", c.toelichting);
    return r.join("\n");
  }
  function referentie() {
    const n = new Date(), p = (x) => String(x).padStart(2, "0");
    return "MW-" + n.getFullYear() + p(n.getMonth() + 1) + p(n.getDate()) + "-" + p(n.getHours()) + p(n.getMinutes()) + p(n.getSeconds());
  }
  function viaOuderpagina(c, ref) {
    const doel = new URLSearchParams(location.search).get("ouder") || "";
    if (window.parent === window || !(S.ouderOrigins || []).includes(doel)) return null;
    return new Promise((klaar, fout) => {
      let wacht;
      const wachtOp = (ms) => { clearTimeout(wacht); wacht = setTimeout(() => { window.removeEventListener("message", ontvang); fout(new Error("geen antwoord van de pagina")); }, ms); };
      wachtOp(5000);
      function ontvang(ev) {
        if (ev.origin !== doel || ev.source !== window.parent) return;
        const m = ev.data || {};
        if (m.referentie !== ref) return;
        if (m.type === "ebora-midwest-bezig") { const k = document.querySelector(".knop-aanvraag"); if (k) k.textContent = t("bezig"); return wachtOp(45000); }
        if (m.type !== "ebora-midwest-antwoord") return;
        clearTimeout(wacht);
        window.removeEventListener("message", ontvang);
        if (m.ok) klaar(); else fout(new Error(m.fout || "formulier niet gevonden"));
      }
      window.addEventListener("message", ontvang);
      window.parent.postMessage({ type: "ebora-midwest-aanvraag", referentie: ref, taal,
        naam: [c.voornaam, c.achternaam].filter(Boolean).join(" "), bedrijf: c.bedrijf || "", email: c.email || "",
        telefoon: c.telefoon || "", land: c.land || "", bericht: aanvraagTekst(c, ref) }, doel);
    });
  }
  function aanvraagKaart() {
    const k = el("div", "aanvraag-kaart");
    k.append(el("h3", null, t("aanvraagTitel")), el("p", null, t("aanvraagIntro")));
    const f = el("form", "aanvraag-form");
    const sel = el("select", "form-invoer"); sel.name = "aanhef"; sel.id = "f-aanhef";
    t("aanhefOpties").forEach((o) => sel.append(el("option", null, o)));
    const namen = el("div", "form-rij");
    namen.append(veld(t("voornaam"), invoer("voornaam", "text"), true), veld(t("achternaam"), invoer("achternaam", "text"), true));
    const rij2 = el("div", "form-rij");
    const aantal = invoer("aantal", "number"); aantal.min = "1"; aantal.value = "1";
    rij2.append(veld(t("telefoon"), invoer("telefoon", "tel", t("telPh")), false), veld(t("aantal"), aantal, true));
    const akk = el("div", "form-akkoord");
    const v = el("input"); v.type = "checkbox"; v.name = "akkoord"; v.id = "f-akkoord"; v.required = true; v.value = "ja";
    const l = el("label"); l.htmlFor = "f-akkoord";
    const [a1, a2, a3] = t("akkoord");
    l.append(a1);
    if (S.privacyUrl) { const a = el("a", null, a2); a.href = S.privacyUrl; a.target = "_blank"; a.rel = "noopener noreferrer"; l.append(a); } else l.append(a2);
    l.append(a3);
    akk.append(v, l);
    const knop = el("button", "knop-aanvraag", t("knop")); knop.type = "submit";
    const uit = el("p", "uitkomst");
    f.append(veld(t("aanhef"), sel, true), namen, veld(t("bedrijf"), invoer("bedrijf", "text"), true),
      veld(t("land"), invoer("land", "text", t("landPh")), true), veld(t("email"), invoer("email", "email", t("emailPh")), true),
      rij2, veld(t("bericht"), invoer("toelichting", "textarea", t("berichtPh")), false), akk, knop, uit);
    f.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const c = Object.fromEntries(new FormData(f).entries());
      const ref = referentie();
      const via = viaOuderpagina(c, ref);
      if (!via) {   // los geopend (geen ebora.nl eromheen): aanvraag via de mailclient
        location.href = "mailto:" + (S.contactEmail || "info@ebora.nl") + "?subject=" + encodeURIComponent("Aanvraag Mid-West " + code() + " (" + ref + ")") +
          "&body=" + encodeURIComponent(aanvraagTekst(c, ref));
        return;
      }
      knop.disabled = true; uit.textContent = "";
      try {
        await via;
        const klaar = el("div", "aanvraag-klaar");
        klaar.append(el("div", "klaar-vink"), el("h4", null, t("bedankt")), el("p", null, t("bedanktTekst", { r: ref })));
        f.replaceWith(klaar);
      } catch (e) {
        knop.disabled = false; knop.textContent = t("knop");
        uit.textContent = t("mislukt") + " (" + e.message + "). " + (S.contactEmail || "");
      }
    });
    k.append(f);
    if (window.parent !== window) {
      const ouder = new URLSearchParams(location.search).get("ouder") || "";
      if ((S.ouderOrigins || []).includes(ouder)) window.parent.postMessage({ type: "ebora-midwest-laatste-stap" }, ouder);
    }
    return k;
  }

  if (window.parent !== window) {
    document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") window.parent.postMessage({ type: "ebora-midwest-esc" }, "*"); });
    const meld = () => window.parent.postMessage({ type: "ebora-midwest-hoogte", hoogte: document.documentElement.scrollHeight, smal: window.innerWidth <= 760 }, "*");
    try { new ResizeObserver(meld).observe(document.body); } catch (e) { /* oude browser */ }
    window.addEventListener("load", meld);
  }

  // ── ons advies, medium, referentie en bestelcode (Frank 26-12: zoals bij Dinel) ──
  const X = window.EBORA_EXTRA({ taal: () => taal, prefix: "MD", tabel: { lijst: {}, bits: {} }, codePh: "142AA-00-O-O / MD-…", open: (x) => openInvoer(x) });
  let melding = "";
  const at = (k, v) => { let x = TL.scherm(AT, taal)[k]; Object.keys(v || {}).forEach((n) => { x = x.replace("{" + n + "}", v[n]); }); return x; };
  // hoe goed kan dit huis of deze afdichting tegen het product: het zwakste materiaal telt (media_bestendig.py, indicatie van Ebora)
  const bestendig = (o) => { const p = hulp.antw.med; if (!p || !o.mat || !o.mat.length) return null; const l = o.mat.map((m) => X.oordeel(p, m)).filter((x) => x != null); return l.length ? Math.min(...l) : null; };
  const matOpties = (m, sec) => { const s = m.segmenten.find((x) => x.key === sec); return s ? s.opties.filter((o) => o.mat && o.mat.length) : []; };
  const huisCijfer = (m) => (m.huis ? bestendig({ mat: m.huis }) : null);      // model zonder keuze van het huis (555A)
  const huisDruk = (o) => { const x = /([\d,]+)\s*PSIG/i.exec(o.label.en || ""); return x ? parseFloat(x[1].replace(/,/g, "")) : Infinity; };
  const drukKan = (m) => { const l = (m.segmenten.find((x) => x.key === "md_mat") || { opties: [] }).opties, w = hulp.antw.mwp; return !w || !l.length || l.some((o) => huisDruk(o) >= w.psi * 0.999 && bestendig(o) !== 0); };
  const matKan = (m) => huisCijfer(m) !== 0 && ["md_mat", "s"].every((sec) => { const l = matOpties(m, sec); return !l.length || l.some((o) => bestendig(o) !== 0); });
  function besteOpties(m, sec) {       // de opties die het best tegen het product kunnen, [] als het product niet bekend is
    if (!hulp.antw.med) return [];
    const l = matOpties(m, sec), top = Math.max(-1, ...l.map((o) => bestendig(o) ?? -1)); return top > 0 ? l.filter((o) => bestendig(o) === top) : [];
  }
  function adviesOptie(sec) {          // code die wij aanraden in deze stap: standaard als die goed is, anders de eerste goede
    const l = besteOpties(model, sec).filter((o) => !blokkade(sec, o) && !werkdrukBlok(sec, o)); if (!l.length) return "";
    return (l.find((o) => o.code === (model.standaard || {})[sec]) || l[0]).code;
  }
  function vanafPrijs(m) {             // goedkoopste prijs van dit model met een geschikt huis, geschikte afdichting en het gevraagde signaal (anders zonder schakelaar)
    const oud = [model, keuzes]; model = m; keuzes = {};
    try {
      vulStandaard(); eisenVooraf();
      ["md_mat", "s"].forEach((sec) => { const c = adviesOptie(sec); if (c) keuzes[sec] = c; });
      const uitgang = signaal().length ? e1Van(m).filter((o) => e1Kan(m, o)).map((o) => o.code) : [];
      if (m.vast) { const l = m.vast.filter((c) => vastPast(c, keuzes) && (!uitgang.length || !c.attrs.e1 || uitgang.includes(c.attrs.e1))).map((c) => c.verkoop).filter((x) => x > 0); return l.length ? Math.min(...l) : null; }
      let k = aanvullen(keuzes);
      if (!m.geldigMd.includes(k.md_mat + k.md_dial)) { const d = seg("md_dial").opties.find((o) => m.geldigMd.includes(k.md_mat + o.code)); if (d) k = Object.assign({}, k, { md_dial: d.code }); }
      const ps = (uitgang.length ? uitgang : ["O"]).map((e1) => prijsMin(Object.assign({}, k, { e1, e2: undefined, e3: undefined }))).filter((p) => !p.aanvraag).map((p) => p.bedrag); return ps.length ? Math.min(...ps) : null;
    } catch (e) { return null; } finally { [model, keuzes] = oud; }
  }
  const VUIL = ["140", "142", "522", "522C"];      // datablad: ook voor nat gas en product met veel vaste deeltjes
  function adviesLijst() {
    const a = hulp.antw, l = passend().map((m) => ({ m, p: vanafPrijs(m), f: m.finder || {} })), goedkoop = Math.min(...l.map((x) => x.p || 1e9)), med = X.medium(a.med);
    l.forEach((x) => {
      const f = x.f, eis = x.m.eisen || {}, voorraad = (data.voorraad || []).some((v) => v.code.slice(0, 3) === x.m.id), pc = (n) => getal(String(n));
      const kort = (o) => { const n = lab(o.label), i = n.lastIndexOf(", "); return i > 0 && /PSIG/i.test(n) ? n.slice(0, i) : n; };
      x.plus = []; x.min = []; x.vw = [];
      if (f.sep) x.plus.push(at("scheid")); if (f.acc <= 1) x.plus.push(at("nauw", { n: pc(f.acc) })); if (eis.driekleurig) x.plus.push(at("kleur"));
      if (eis.atex && a.omgeving !== "nee") x.plus.unshift(at("atex")); if ((f.outputs || []).includes("transmitter")) x.plus.push(at("zender")); else if ((f.outputs || []).includes("switch")) x.plus.push(at("schakel")); if (voorraad) x.plus.push(at("voorraad"));
      if (f.sep === false) x.min.push(at("zuiger")); if (f.acc >= 5) x.min.push(at("grof", { n: pc(f.acc) })); if ((f.outputs || []).length === 1 && signaal()[0] !== "indicating") x.min.push(at("wijzer")); if (f.hazOnly && !["atex", "div"].includes(a.omgeving)) x.min.push(at("ex"));
      let mits = 0; const heet = teWarm(x.m, signaal()[0]); if (heet) { x.vw.push(at("warm", { n: heet })); } if (a.vac === "ja") x.vw.push(at("vac"));
      if (huisCijfer(x.m) === 1) { mits++; x.vw.push(X.t("mits", { m: X.inZin(a.med) })); }
      [["md_mat", "huis"], ["s", "dicht"]].forEach(([sec, tk]) => { const b = besteOpties(x.m, sec); if (!b.length) return; const c = bestendig(b[0]); if (c === 1) mits++; if (c === 1 || b.length < matOpties(x.m, sec).length) x.vw.push(at(tk, { x: [...new Set(b.map(kort))].join(" / ") }) + (c === 1 ? ". " + X.t("mits", { m: X.inZin(a.med) }) : "")); });
      if (a.vuil === "ja") { if (VUIL.includes(x.m.id)) x.plus.unshift(at("vuilGoed")); if (!/^522/.test(x.m.id)) x.vw.push(at("vuilLus")); }
      if (a.med === "zuurstof") x.vw.push(at("o2"));
      if (med && med.brandbaar && !a.omgeving) x.vw.push(at("brand", { m: X.naam(a.med) }));
      // volgorde: goedkoper eerst, tenzij het product alleen onder voorwaarden kan of de uitvoering zwaarder is dan nodig
      x.deel = [["prijs", x.p ? Math.log2(x.p / goedkoop) * 0.5 : 0.8, x.p ? "" : at("aPrijs")], ["sep", overgeslagen.has("sep") && a.sep == null && f.sep === false ? 0.01 : 0, at("zuiger")], ["heet", heet ? (signaal()[0] === "transmitter" || heet < 93 ? 1.5 : 1) : 0, at("aWarm", { n: heet })], ["mits", mits, a.med ? at("aMits", { m: X.inZin(a.med) }) : ""],
        ["vuil", a.vuil === "ja" && !VUIL.includes(x.m.id) ? (f.sep === false ? 1.6 : 1) : 0, at("aVuil")], ["ex", f.hazOnly && !["atex", "div"].includes(a.omgeving) ? 2 : 0, at("aEx")], ["flow", a.app === "flow" && !(f.acc <= 1) ? 0.4 : 0, at("aFlow")], ["tank", a.app === "tank" && !["114", "115", "116"].includes(x.m.id) ? 0.4 : 0, at("aTank")]];
      x.straf = X.som(x.deel);      // alleen techniek en prijs, voorraad telt niet mee (Frank 26-12)
    });
    l.sort((x, y) => x.straf - y.straf); const top = l[0], geld = (n) => euro(Math.round(n)).replace(/[.,]00$/, "");
    l.slice(1).forEach((x) => {
      const d = x.p && top.p && S.toonPrijs ? x.p - top.p : 0; if (d >= 1) x.deel[0][2] = X.t("duurder", { d: geld(d) });
      x.top = X.evenGoed(x, top); x.achter = X.achter(x, top); if (d <= -1) x.achter.push(X.t("goedkoper", { d: geld(-d) }));
    });
    return l;
  }
  // alleen lokaal: ligt er iets dat bij deze antwoorden past? null = voldoet niet, anders aandachtspunten
  function voorraadPast(v) {
    const d = delenVan(v.code), m = data.modellen.find((x) => x.id === v.code.slice(0, 3)), a = hulp.antw, uit = [], oud = [model, keuzes]; if (!d || !m || !passend().includes(m)) return null;
    model = m; keuzes = {};
    try {
      for (const sec of ["md_mat", "md_dial", "s", "c", "e1", "e2", "e3"]) { const o = d[sec] && optieVan(sec, d[sec]); if (o && werkdrukBlok(sec, o)) return null; if (o && bestendig(o) === 1) uit.push(X.t("mits", { m: X.inZin(a.med) }) + " (" + lab(o.label) + ")"); }
      if ((a.eisen || []).some((e) => !((m.eisen || {})[e] || []).some((sc) => { const [sec, c] = sc.split(":"); return sec === "o" ? d.o.includes(c) : d[sec] === c; }))) return null;
    } finally { [model, keuzes] = oud; }
    if (a.dp) {                        // eindbereik van de schaal: groot genoeg, maar niet veel te groot
      if (!v.psi) uit.push("meetbereik nakijken"); else if (a.dp.psi != null ? v.psi < a.dp.psi * 0.99 || v.psi > a.dp.psi * 3 : a.dp.lo != null && v.psi <= a.dp.lo || a.dp.hi != null && v.psi > a.dp.hi * 1.1) return null;
    }
    const heet = teWarm(m, d.e1 && optieVanModel(m, "e1", d.e1) ? e1Soort(optieVanModel(m, "e1", d.e1)) : ""); if (heet) uit.push(at("warm", { n: heet })); if (a.vac === "ja") uit.push(at("vac"));
    return uit;
  }
  const optieVanModel = (m, sec, c) => (m.segmenten.find((x) => x.key === sec) || { opties: [] }).opties.find((o) => o.code === c);
  function voorraadKies(v) {           // uitvoering overnemen, antwoorden blijven staan
    const d = delenVan(v.code), n = staatNu();
    zetStaat(Object.assign(n, { m: v.code.slice(0, 3), k: ["md_mat", "md_dial", "s", "c", "e1", "e2", "e3"].filter((s) => d[s]).map((s) => [s, d[s]]), o: d.o, b: v.psi ? "0-" + v.psi + " PSID" : null, a: !!v.psi, e: v.psi ? "anders" : "", p: "klaar", h: [0, false, n.h[2]] }));
  }
  // gelijke stand: de open vraag die het meeste onderscheid maakt (Frank 26-12)
  const overgeslagen = new Set();      // "Weet ik niet" op het adviesscherm: niet nog eens vragen
  function verschilBlok(l) {
    const a = hulp.antw, n = l.filter((x, i) => !i || x.top).length, weetNiet = () => ["?", t("weetNiet"), false], mist = ["medium", "temp", "mwp", "dp", "out"].map(vraagVan).find((q) => q && a[q.key] == null && !overgeslagen.has(q.key));
    if (mist) {                        // eerst wat een expert altijd wil weten
      const k = mist.key, kies = (i) => { if (i === "?") overgeslagen.add(k); else a[k] = mist.soort === "maat" ? maat(mist.snel[i]) : mist.meer ? [mist.opties[i].v] : mist.opties[i].v; teken(); };
      const volg = k === "out" ? [0, 1, 3, 2] : (mist.snel || mist.opties).map((_, i) => i);
      const v = vraagBlok("h-" + k, volg.filter((i) => { const oud = a[k]; a[k] = mist.soort === "maat" ? maat(mist.snel[i]) : mist.meer ? [mist.opties[i].v] : mist.opties[i].v; try { return passend().length; } finally { if (oud === undefined) delete a[k]; else a[k] = oud; } }).map((i) => [i, lab((mist.snel || mist.opties)[i].label), false]).concat([weetNiet()]), kies);
      if (k === "medium") v.insertBefore(X.zoekvak(null, (id) => { a.med = id; a.medium = X.medium(id).groep; teken(); }), v.lastChild);
      v.eerst = true; return v;
    }
    if (n < 2) return null;
    const kan = HULP_SCHERM.map(vraagVan).filter((v) => v && v.key !== "medium" && a[v.key] == null && !overgeslagen.has(v.key)), wa = (v, i) => (v.soort === "maat" ? maat(v.snel[i]) : v.meer ? [v.opties[i].v] : v.opties[i].v);
    const met = (v, i, doe) => { a[v.key] = wa(v, i); try { return doe(); } finally { delete a[v.key]; } }, zoek = (k) => kan.find((v) => v.key === k), groep = l.slice(0, n).map((x) => x.m.id);
    const b = X.verschilVraag(n, kan.map((v) => [v.key, (v.snel || v.opties).map((_, i) => i)]), (k, i) => met(zoek(k), i, () => { const u = adviesLijst().filter((x) => groep.includes(x.m.id)); return u.length ? u.filter((x) => X.evenGoed(x, u[0])).length : 0; }));
    if (!b) return null;
    const v = zoek(b.k), mag = b.opties.filter((i) => b.over[i] || met(v, i, () => passend().length));
    return vraagBlok("h-" + b.k, mag.map((i) => [i, lab((v.snel || v.opties)[i].label), false]).concat([weetNiet()]), (i) => { if (i === "?") overgeslagen.add(b.k); else a[b.k] = wa(v, i); teken(); });
  }
  function tekenAdvies(doos) {
    if (S.intern && window.EBORA_VOORRAAD) window.EBORA_VOORRAAD.toon({ past: voorraadPast, kies: voorraadKies });
    const l = adviesLijst(); if (!l.length) return;
    X.advies(doos, l.map((x) => ({ titel: "Mid-West " + x.m.id, kort: x.m.id, oms: lab(x.m.toepassing), foto: x.m.foto, plus: x.plus, min: x.min, voorwaarden: x.vw, achter: x.achter, top: x.top,
      meta: lab(x.m.soortNaam) + " · " + lab(x.m.bereik) + (S.toonPrijs && x.p ? " · " + at("vanaf", { p: euro(x.p) }) : ""), kies: () => kiesModel(x.m) })), verschilBlok(l));
    if (hulp.antw.med) doos.append(el("p", "prijs-noot", X.t("bron")));
  }

  // Referentie: vaste volgorde, alleen achteraan aanvullen (midwest_kenmerk_tabel.json)
  const KM_SEG = ["md_mat", "md_dial", "s", "c", "e1", "e2", "e3"], KM_36 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ", KM_HULP = ["app", "omgeving", "sep", "medium", "dp", "mwp", "acc"], KM_MEER = ["out", "eisen"];
  function maakKenmerk() {
    const w = X.schrijver(), d = staatNu(), h = d.h[2];
    w.uit("med", hulp.antw.med || null);
    KM_HULP.forEach((k) => w.uit("h:" + k, h[k] == null ? null : typeof h[k] === "object" ? (h[k].s >= 0 ? "s" + h[k].s : null) : String(h[k])));
    KM_MEER.forEach((k) => { const l = h[k] || [], tb = X.lijst("h:" + k); w.zet(l.length ? 1 : 0, 1); if (l.length) for (let n = 0; n < 12; n++) w.zet(tb[n] && l.includes(tb[n]) ? 1 : 0, 1); });
    w.uit("model", d.m);
    if (d.m) {
      const k = Object.fromEntries(d.k); KM_SEG.forEach((s) => { w.zet(k[s] ? 1 : 0, 1); if (k[s]) w.zet(KM_36.indexOf(k[s]), 6); });
      w.zet(d.o ? 1 : 0, 1); if (d.o) { const l = d.o.slice(0, 15); w.zet(l.length, 4); l.forEach((c) => w.zet(KM_36.indexOf(c), 6)); }
      const vrij = d.a && d.b ? d.b.slice(0, 31) : ""; w.zet(vrij ? 1 : 0, 1);
      if (vrij) { w.zet(vrij.length, 5); [...vrij].forEach((c) => w.zet(c.charCodeAt(0) & 127, 7)); } else w.uit("b:" + d.m, d.b || null);
      w.uit("eenheid", d.e || null);
    }
    w.uit("h:temp", h.temp || null); w.uit("h:vac", h.vac || null); ["open", "vuil", "terug"].forEach((k) => w.uit("h:" + k, h[k] || null));      // later toegevoegd: altijd achteraan
    return w.klaar();
  }
  function openKenmerk(code) {
    let d, med;
    try {
      const r = X.lezer(code); if (!r) return X.t("fout");
      const h = {}; med = r.uit("med");
      KM_HULP.forEach((k) => { const w = r.uit("h:" + k); if (w != null) h[k] = /^s\d+$/.test(w) && ["dp", "mwp"].includes(k) ? { s: +w.slice(1) } : k === "acc" ? +w : w; });
      KM_MEER.forEach((k) => { if (!r.lees(1)) return; const tb = X.lijst("h:" + k); h[k] = []; for (let n = 0; n < 12; n++) if (r.lees(1) && tb[n]) h[k].push(tb[n]); });
      const m = r.uit("model") || null; d = { m, k: [], o: null, e: "", b: null, a: false, p: "klaar", h: [0, false, h], md: med || null };
      if (m) {
        KM_SEG.forEach((s) => { if (r.lees(1)) d.k.push([s, KM_36[r.lees(6)]]); });
        if (r.lees(1)) { const n = r.lees(4); d.o = []; for (let i = 0; i < n; i++) d.o.push(KM_36[r.lees(6)]); }
        if (r.lees(1)) { const n = r.lees(5); d.a = true; d.b = ""; for (let i = 0; i < n; i++) d.b += String.fromCharCode(r.lees(7)); } else d.b = r.uit("b:" + m) || null;
        d.e = r.uit("eenheid") || "";
      }
      try { ["temp", "vac", "open", "vuil", "terug"].forEach((k) => { const w = r.uit("h:" + k); if (w) h[k] = w; }); } catch (e) { /* referentie van voor deze vragen */ }
    } catch (e) { return X.t("fout"); }
    if (!zetStaat(d)) return X.t("fout");
    if (d.k.some(([s, c]) => keuzes[s] !== c) || (d.o || []).some((c) => !keuzes.o || !keuzes.o.has(c)) || d.b && !keuzes.bereik) { melding = X.t("oud"); teken(); }
    return "";
  }
  function openInvoer(x) {             // Meekijk-ID, referentie of bestelcode; "" = gelukt
    if (samen && samen.isNummer(x)) { samen.open(x.trim()); return ""; }
    if (X.lijkt(x)) return openKenmerk(x);
    const c = x.trim().toUpperCase().replace(/[\u2010-\u2015]/g, "-").replace(/^MID-?WEST\s*/, ""), leeg = { o: null, e: "", b: null, a: false, p: "klaar", h: [0, false, {}] };
    const vm = data.modellen.find((m) => m.vast && m.vast.some((v) => v.code.toUpperCase() === c.replace(/\s+/g, "")));
    if (vm) { const v = vm.vast.find((y) => y.code.toUpperCase() === c.replace(/\s+/g, "")); zetStaat(Object.assign(leeg, { m: vm.id, k: Object.entries(v.attrs), b: v.bereik })); return ""; }
    const g = /^(\d{3})-?([A-Z])([A-Z])\s*-\s*([A-Z0-9])([A-Z0-9])\s*-\s*([A-Z0]+)\s*-\s*([A-Z0]+)(?:[\s\/,]+(.*))?$/.exec(c), m = g && data.modellen.find((y) => y.id === g[1] && !y.vast);
    if (!m) return X.t("codeFout");
    const opt = g[6].replace(/0/g, "O"), e = g[7].replace(/0/g, "O"), k = [["md_mat", g[2]], ["md_dial", g[3]], ["s", g[4]], ["c", g[5]], ["e1", e === "O" ? "O" : e[0]]].concat(e !== "O" && e[1] ? [["e2", e[1]]] : [], e !== "O" && e[2] ? [["e3", e[2]]] : []);
    const heeft = (sec, w) => { const sg = m.segmenten.find((y) => y.key === sec); return !!sg && sg.opties.some((o) => o.code === w); };
    if (k.some(([sec, w]) => !heeft(sec, w) && !(sec === "e1" && w === "O"))) return X.t("codeFout");
    const oud = model; model = m; const sb = standaardBereiken(); model = oud;
    zetStaat(Object.assign(leeg, { m: m.id, k: k.filter(([sec, w]) => heeft(sec, w)), o: opt === "O" ? [] : opt.split(""), b: g[8] ? sb.find((y) => y.toUpperCase().replace(/\s/g, "") === g[8].replace(/\s/g, "")) || null : null }));
    melding = X.t(k.some(([sec, w]) => heeft(sec, w) && keuzes[sec] !== w) ? "oud" : "codeDeel"); if (stappen()[stapNr] === "klaar") melding = ""; teken(); return "";
  }

  // ── keuzehulp (Frank 16-12: "het moeilijkste is het typenummer selecteren"; naar de Mid-West Guided Gauge Finder) ──
  // Antwoorden staan los van de modelkeuzes; elke vraag is over te slaan. Modelkenmerken: model.finder (midwest_finder.json).
  const hulp = { vraag: 0, antw: {}, open: true };
  const vragen = () => (data.keuzehulp || {}).vragen || [];
  // is er een complete uitvoering die aan alle antwoorden samen voldoet (huis, eisen en signaal tegelijk)? Anders loopt de klant later vast
  function uitvoerbaar(m) {
    if (m.vast || !m.segmenten.some((x) => x.key === "md_mat")) return true;
    const oud = [model, keuzes]; model = m; keuzes = {};
    try { eisenVooraf(); const o = keuzes.o; if (hulp.antw.mwp && Array.from(o || []).some((c) => optieDruk(optieVan("o", c)) < hulp.antw.mwp.psi * 0.999)) return false; return seg("md_mat").opties.some((x) => { keuzes = { o }; if (blokkade("md_mat", x) || werkdrukBlok("md_mat", x)) return false; keuzes.md_mat = x.code; return !seg("e1") || !signaal().length && !["atex", "div"].includes(hulp.antw.omgeving) || e1Vrij().some((y) => !werkdrukBlok("e1", y)); }); } finally { [model, keuzes] = oud; }
  }
  function hulpPast(m, zonder) {
    const f = m.finder;
    if (!f) return true;
    if (!zonder && !uitvoerbaar(m)) return false;
    const a = hulp.antw;
    if (zonder !== "app" && a.app && a.app !== "other" && !f.apps.includes(a.app)) return false;
    if (zonder !== "sep" && a.sep === "yes" && !f.sep) return false;
    if (zonder !== "open" && a.open === "ja" && !f.sep) return false;      // handleiding zuigermeters: lage kant niet open naar de buitenlucht
    if (zonder !== "terug" && a.terug === "ja" && ["522", "522C"].includes(m.id)) return false;      // datablad: reverse pressure should be avoided
    if (zonder !== "medium" && a.med && (!matKan(m) || a.med === "zuurstof" && !(m.eisen || {}).zuurstof)) return false;
    if (zonder !== "medium" && !a.med && a.medium === "agressief" && !f.body.some((b) => /stainless|monel/.test(b))) return false;
    if (zonder !== "dp" && a.dp) {
      const lo = a.dp.lo != null ? a.dp.lo : a.dp.psi, hi = a.dp.hi != null ? a.dp.hi : a.dp.psi;
      if ((hi != null && f.dpMin > hi) || (lo != null && (a.dp.psi != null ? f.dpMax < lo : f.dpMax <= lo))) return false;
    }
    if (zonder !== "mwp" && a.mwp && (f.mwp < a.mwp.psi * 0.999 || zonder !== "medium" && !drukKan(m))) return false;
    if (zonder !== "acc" && a.acc != null && f.acc > a.acc) return false;
    if (zonder !== "out" && signaal().length && !e1Van(m).some((o) => signaal().includes(e1Soort(o)) && (zonder === "omgeving" || e1Kan(m, o)))) return false;
    // ATEX / Div: geldt voor de elektriek; met alleen een wijzer (uitgang 'alleen aanwijzen') geen beperking
    const alleenWijzer = a.out && a.out.length && a.out.every((o) => o === "indicating");
    const eis = m.eisen || {};
    if (zonder !== "omgeving" && !alleenWijzer) {
      if (a.omgeving === "atex" && !eis.atex) return false;
      if (a.omgeving === "div" && !eis.div) return false;
      if (a.omgeving === "nee" && f.hazOnly) return false;
    }
    if (zonder !== "eisen" && a.eisen && a.eisen.some((e) => !eis[e])) return false;
    return true;
  }
  const passend = (zonder) => data.modellen.filter((m) => hulpPast(m, zonder));
  const hulpActief = () => Object.keys(hulp.antw).some((k) => hulp.antw[k] != null && !(Array.isArray(hulp.antw[k]) && !hulp.antw[k].length));
  function getalInvoer(x) { const v = parseFloat(String(x).replace(",", ".")); return isFinite(v) && v > 0 ? v : null; }
  function bar(psi) { const b = psi / 14.5038; return getal(String(b < 1 ? Math.round(b * 1000) / 1000 : b < 10 ? Math.round(b * 10) / 10 : Math.round(b))); }

  const HULP_SCHERM = ["medium", "temp", "mwp", "vac", "dp", "out", "omgeving", "app", "sep", "open", "vuil", "terug", "acc", "eisen"];      // Frank 27-12: beginnen met medium, temperatuur en druk
  const vraagVan = (k) => vragen().find((v) => v.key === k);
  const maat = (s) => (s.v != null ? { psi: s.v, snel: s } : { lo: s.lo, hi: s.hi, snel: s });
  const KORT = { open: "kOpen", vuil: "kVuil", terug: "kTerug" };
  function hulpTekst(v, kaal) {        // antwoord in woorden; bij ja/nee staat erbij waar het over gaat
    if (KORT[v.key]) { const x = lab(v.opties.find((o) => o.v === hulp.antw[v.key]).label); return kaal ? x : t(KORT[v.key]) + ": " + x.toLowerCase(); }
    const w = hulp.antw[v.key]; if (v.key === "medium" && hulp.antw.med) return X.naam(hulp.antw.med);
    return v.soort === "maat" ? (w.snel ? lab(w.snel.label) : getal(w.tekst) + " " + w.eenheid) : [].concat(w).map((x) => lab(v.opties.find((o) => o.v === x).label)).join(" + ");
  }
  function vraagBlok(id, opties, zet) {      // zelfde uiterlijk als bij Dinel en ACI; tip alleen voor Ebora
    const b = (window.MIDWEST_VRAGEN || {})[id] || {}, [vraag, waarom] = TL.label(b, taal) || ["", ""], v = el("div", "vraag"), r = el("div", "bereik-suggesties");
    v.setAttribute("role", "group"); v.setAttribute("aria-label", vraag); v.dataset.vraag = id;
    opties.forEach(([w, naam, aan, uitleg]) => { const k = el("button", aan ? "actief" : "", naam); k.type = "button"; k.setAttribute("aria-pressed", String(!!aan)); if (uitleg) k.title = uitleg; k.onclick = () => zet(w); r.append(k); });
    v.append(el("h4", null, vraag), el("p", "vraag-waarom", waarom)); if (S.intern && b.tip) v.append(el("p", "vraag-tip", "Tip: " + b.tip));
    v.append(r); return v;
  }
  function hulpVraag(v, na) {          // een vraag met antwoordknoppen; na = wat er na het antwoord gebeurt
    const a = hulp.antw, desc = (o) => (typeof o.desc === "string" ? o.desc : lab(o.desc));
    const k = v.key; let b;
    if (k === "medium") {
      b = vraagBlok("h-medium", [], null);
      b.append(X.zoekvak(a.med, (id) => { if (id) { a.med = id; a.medium = X.medium(id).groep; } else { delete a.med; delete a.medium; } na(); if (!id) { const i = document.querySelector(".medium-vak input"); if (i) i.focus(); } }));
      if (!a.med) { const r = el("div", "bereik-suggesties"); v.opties.forEach((o) => { const q = el("button", a.medium === o.v ? "actief" : "", lab(o.label)); q.type = "button"; q.title = desc(o); q.setAttribute("aria-pressed", String(a.medium === o.v)); q.onclick = () => { if (a.medium === o.v) delete a.medium; else a.medium = o.v; na(); }; r.append(q); }); b.append(r); }
      else b.append(el("p", "vraag-waarom", X.t("bron")));
    } else if (v.soort === "maat") {
      const eigen = a[k] && a[k].tekst;
      b = vraagBlok("h-" + k, v.snel.map((s, i) => [i, lab(s.label), !!a[k] && a[k].snel === s, desc(s)]).concat(eigen ? [["eigen", hulpTekst(v), true]] : []), (w) => { if (w === "eigen" || a[k] && a[k].snel === v.snel[w]) delete a[k]; else a[k] = maat(v.snel[w]); na(); });
      hulp.eenheid = hulp.eenheid || {};
      const f = el("form", "code-rij eigen-waarde"), i = el("input", "form-invoer"), s = el("select", "form-invoer hulp-eenheid"), ok = el("button", "knop-verder", t("neem"));
      i.type = "text"; i.inputMode = "decimal"; i.autocomplete = "off"; i.placeholder = t("hulpEigenWaarde"); i.setAttribute("aria-label", t("hulpEigenWaarde")); s.setAttribute("aria-label", t("eenheid")); ok.type = "submit";
      v.eenheden.forEach((e) => { const o = el("option", null, e.label); o.value = e.u; o.selected = e.u === hulp.eenheid[k]; s.append(o); }); s.onchange = () => { hulp.eenheid[k] = s.value; };
      f.onsubmit = (ev) => { ev.preventDefault(); const w = getalInvoer(i.value), e = v.eenheden.find((x) => x.u === s.value); if (!w) return i.focus(); a[k] = { psi: w * e.mult, tekst: i.value.trim(), eenheid: e.label }; na(); };
      f.append(i, s, ok); b.append(f);
    } else {
      const lijst = k === "out" ? ["indicating", "switch", "switch2", "transmitter"].map((w) => v.opties.find((o) => o.v === w)) : v.opties, meer = v.meer && k !== "out";
      b = vraagBlok("h-" + k, lijst.map((o) => [o.v, lab(o.label), v.meer ? (a[k] || []).includes(o.v) : a[k] === o.v, desc(o)]), (w) => {
        if (meer) { const l = new Set(a[k] || []); if (l.has(w)) l.delete(w); else l.add(w); if (l.size) a[k] = [...l]; else delete a[k]; }
        else if (v.meer ? (a[k] || []).includes(w) : a[k] === w) delete a[k]; else a[k] = v.meer ? [w] : w;
        na();
      });
      if (k === "vac" && a.vac === "ja") b.append(el("p", "let-op", at("vac") + "."));
    }
    if (v.uitleg && !["temp", "vac"].includes(k)) b.querySelector(".vraag-waarom").append(" ", X.knop("link-knop", t("watBetekent"), () => toonUitleg(v.uitleg)));
    return b;
  }
  function tekenSituatie(doos) {       // alle vragen op een scherm; overslaan mag, nog een keer klikken = antwoord weg
    const a = hulp.antw, desc = (o) => (typeof o.desc === "string" ? o.desc : lab(o.desc));
    $("stap-titel").textContent = t("situatie"); doos.className = "situatie";
    doos.append(X.codeVak(), el("p", "situatie-uitleg", t("situatieUitleg")));
    HULP_SCHERM.map(vraagVan).filter(Boolean).forEach((v) => doos.append(hulpVraag(v, teken)));
    const vv = vraagBlok("k-model", [], null), s = el("select", "form-invoer form-select"), leeg = el("option", null, t("geenModel")); leeg.value = ""; s.append(leeg); s.setAttribute("aria-label", t("model"));
    data.modellen.forEach((m) => { const o = el("option", null, "Mid-West " + m.id); o.value = m.id; o.selected = !!model && model.id === m.id; s.append(o); });
    s.onchange = () => { bewaar(); model = data.modellen.find((m) => m.id === s.value) || null; keuzes = {}; if (model) { vulStandaard(); neemOver(); } teken(); };
    vv.append(s); doos.append(vv);
    const n = passend().length, balk = el("div", "hulp-balk"), teller = el("div", "hulp-teller"); teller.setAttribute("role", "status");
    teller.append(el("strong", null, String(n)), " " + t("hulpPassen", { m: data.modellen.length })); balk.append(teller);
    if (!n) {                          // welke antwoorden maken het onmogelijk?
      const r = el("div", "bereik-suggesties");
      HULP_SCHERM.map(vraagVan).filter((v) => v && a[v.key] != null && passend(v.key).length).forEach((v) => r.append(X.knop("", hulpTekst(v) + " ×", () => { delete a[v.key]; if (v.key === "medium") delete a.med; teken(); })));
      balk.append(el("p", "let-op", t("geenPast")), r);
    } else { const k = X.knop("knop-verder", hulpActief() && !(model && passend().includes(model)) ? t("toonAdvies") : t("verder"), naSituatie); balk.append(k); }
    doos.append(balk, X.knop("link-knop hulp-al", t("hulpWeetModel"), () => { hulp.open = false; hulp.antw = {}; model = null; keuzes = {}; teken(); }));
  }
  function naSituatie(blijf) {         // blijf = beantwoord vanuit de eindcontrole: dan ook op dezelfde plek blijven
    const paneel = document.querySelector(".configpaneel"), plek = [paneel.scrollTop, window.scrollY], boven = () => { paneel.scrollTop = 0; }; hulp.open = false;
    if (model && passend().includes(model)) {      // model was al bekend: alleen laten vervallen wat niet meer past
      const oud = keuzesNu(), l = hulpActief() ? adviesLijst() : [], nu = l.find((x) => x.m === model);
      model.segmenten.forEach((s) => { if (s.key !== "o" && keuzes[s.key]) { const o = optieVan(s.key, keuzes[s.key]); if (!o || werkdrukBlok(s.key, o)) { delete keuzes[s.key]; if (s.key === "e1") { delete keuzes.e2; delete keuzes.e3; } } } });
      if (keuzes.o) keuzes.o.forEach((c) => { const o = optieVan("o", c); if (!o || werkdrukBlok("o", o)) keuzes.o.delete(c); });
      eisenVooraf(); meldVerlies(oud);
      if (nu && adviesTop && l[0].m.id !== adviesTop && !X.evenGoed(nu, l[0])) melding = C.t("ander_advies", { x: "Mid-West " + model.id, b: "Mid-West " + l[0].m.id }) + (melding ? " " + melding : "");
      if (l.length) adviesTop = l[0].m.id;
      stapNr = 0; volgende(); if (blijf && stapNr === stappen().length - 1) { paneel.scrollTop = plek[0]; window.scrollTo(0, plek[1]); } return;
    }
    if (model) { bewaar(); melding = C.t("past_niet", { x: "Mid-West " + model.id }); model = null; keuzes = {}; }
    stapNr = 0; teken(); boven();
  }
  function hulpSamenvatting(doos) {
    const a = hulp.antw, chips = el("div", "hulp-chips"), naam = { vac: "kVac", omgeving: "kEx" };
    HULP_SCHERM.map(vraagVan).filter((v) => v && a[v.key] != null && !(Array.isArray(a[v.key]) && !a[v.key].length)).forEach((v) => {
      const c = X.knop("hulp-chip", (naam[v.key] ? t(naam[v.key]) + ": " : "") + hulpTekst(v), () => { hulp.open = true; teken(); const q = document.querySelector('[data-vraag="h-' + v.key + '"]'); if (q) q.scrollIntoView({ block: "center" }); });
      c.title = lab(v.vraag); chips.append(c);
    });
    chips.append(X.knop("link-knop", hulpActief() ? X.t("wijzig") : t("hulpStart"), () => { hulp.open = true; teken(); }));
    doos.append(chips);
  }

  // ── uitleg in de linkerbalk ('Toepassingen en uitleg') ─────────────────────────────────────────
  function toonUitleg(id) {
    const p = $("uitleg-paneel"), inh = $("uitleg-inhoud");
    inh.textContent = "";
    ((data && data.keuzehulp) || {}).uitleg.forEach((s) => {
      const sec = el("section", "uitleg-blok"); sec.id = "uitleg-" + s.id;
      sec.append(el("h3", null, lab(s.titel)), el("p", null, lab(s.tekst)));
      if (s.apps) {
        const ms = data.modellen.filter((m) => m.finder && m.finder.apps.includes(s.apps));
        const rij = el("div", "hulp-ids");
        ms.forEach((m) => { const c = el("button", "hulp-id", m.id); c.type = "button"; c.title = lab(m.toepassing);
          c.onclick = () => { sluitUitleg(); hulp.open = false; stapNr = 0; kiesModel(m); }; rij.append(c); });
        sec.append(el("div", "uitleg-modellen", t("uitlegModellen")), rij);
        const k = el("button", "link-knop", t("uitlegKies")); k.type = "button";
        k.onclick = () => { sluitUitleg(); hulp.antw = { app: s.apps }; hulp.open = true; model = null; keuzes = {}; stapNr = 0; teken(); };
        sec.append(k);
      }
      inh.append(sec);
      if (s.id === "toepassing") toepassingenBlok(inh);
    });
    p.hidden = false;
    $("uitleg-knop").classList.add("actief");
    const doel = id && document.getElementById("uitleg-" + id);
    if (doel) { doel.classList.add("uitgelicht"); setTimeout(() => doel.scrollIntoView({ block: "start" }), 30); } else inh.scrollTop = 0;
  }
  function toepassingenBlok(inh) {
    (data.keuzehulp.toepassingen || []).forEach((a) => {
      const sec = el("section", "uitleg-blok uitleg-toep"); sec.id = "uitleg-" + a.id;
      const img = el("img", "uitleg-img"); img.src = "toepassingen/" + a.id + ".svg"; img.alt = lab(a.titel); img.loading = "lazy";
      sec.append(el("h3", null, lab(a.titel)), img, el("p", null, lab(a.tekst)));
      const ul = el("ul", "uitleg-lijst");
      [["meet", "uitlegMeet"], ["bereik", "uitlegBereik"], ["advies", "uitlegAdvies"]].forEach(([k, l]) => {
        const li = el("li"); li.append(el("strong", null, t(l) + ": "), lab(a[k])); ul.append(li);
      });
      sec.append(ul);
      const ms = data.modellen.filter((m) => a.modellen.includes(m.id));
      if (ms.length) {
        const rij = el("div", "hulp-ids");
        ms.forEach((m) => { const c = el("button", "hulp-id", m.id); c.type = "button"; c.title = lab(m.toepassing);
          c.onclick = () => { sluitUitleg(); hulp.open = false; stapNr = 0; kiesModel(m); }; rij.append(c); });
        sec.append(el("div", "uitleg-modellen", t("uitlegModellen")), rij);
        const k = el("button", "link-knop", t("uitlegKies")); k.type = "button";
        k.onclick = () => { sluitUitleg(); hulp.antw = { app: a.app }; hulp.open = true; model = null; keuzes = {}; stapNr = 0; teken(); };
        sec.append(k);
      }
      inh.append(sec);
    });
  }
  function sluitUitleg() { $("uitleg-paneel").hidden = true; $("uitleg-knop").classList.remove("actief"); }

  // ── samen kijken en vragen voor de klant: gedeelde kern in configurator_samen/ (Frank 26-12) ──
  const VRIJ_BEREIK = /^[-+]?\d[\d .,+\-\/]*(\s?[A-Za-z"]{1,6}(\s?[A-Za-z0-9"]{1,6})?)?$/;       // eigen bereik: alleen getallen met een eenheid, geen vrije tekst
  const standaardBereiken = () => { const b = model.bereiken || {}; return Object.entries(b.bereiken || {}).flatMap(([e, l]) => l.map((r) => r + " " + e)).concat(b.tweezijdig || [], b.dubbel || [], Object.values(b.per_materiaal || {}).flat()); };
  function staatNu() {
    const h = {};
    vragen().forEach((v) => {
      const w = hulp.antw[v.key]; if (w == null) return;
      h[v.key] = v.soort !== "maat" ? w : w.snel ? { s: (v.snel || []).findIndex((x) => x.label.nl === w.snel.label.nl) } : { w: String(getalInvoer(w.tekst)), u: w.eenheid };
    });
    const vrij = keuzes.bereikAfwijkend && !VRIJ_BEREIK.test(keuzes.bereik || "");
    return { m: model ? model.id : null, k: model ? model.segmenten.filter((s) => s.key !== "o" && keuzes[s.key]).map((s) => [s.key, keuzes[s.key]]) : [], o: keuzes.o ? [...keuzes.o].sort() : null, e: keuzes.bereikEenheid || "",
      b: keuzes.bereik === undefined ? null : model && model.vast ? keuzes.bereikCode || null : vrij ? "" : keuzes.bereik, a: !!keuzes.bereikAfwijkend, p: stappen()[stapNr], h: [hulp.vraag, hulp.open, h], md: hulp.antw.med || null };
  }
  function zetStaat(d) {               // alleen waarden die hier bestaan; al het andere valt weg
    if (!d || !Array.isArray(d.k) || !Array.isArray(d.h) || !d.h[2] || typeof d.h[2] !== "object") return false;
    const m = d.m == null ? null : data.modellen.find((x) => x.id === d.m);
    if (m === undefined) return false;
    const vs = vragen(), a = {};
    vs.forEach((v) => {
      const w = d.h[2][v.key]; if (w == null) return;
      const mag = (x) => v.opties.some((q) => q.v === x);
      if (v.soort === "maat") {
        const s = (v.snel || [])[w.s], e = v.eenheden.find((x) => x.label === w.u), n = typeof w.w === "string" && w.w.length < 12 ? getalInvoer(w.w) : null;
        if (s) a[v.key] = s.v != null ? { psi: s.v, snel: s } : { lo: s.lo, hi: s.hi, snel: s };
        else if (n && e) a[v.key] = { psi: n * e.mult, tekst: String(n), eenheid: e.label };
      } else if (v.meer) { if (Array.isArray(w)) a[v.key] = w.filter(mag); } else if (mag(w)) a[v.key] = w;
    });
    if (X.medium(d.md)) { a.med = d.md; a.medium = X.medium(d.md).groep; }
    hulp.antw = a; hulp.vraag = Number.isInteger(d.h[0]) ? Math.max(0, Math.min(d.h[0], vs.length - 1)) : 0; hulp.open = d.h[1] === true;
    model = m; keuzes = {};
    if (m) {
      d.k.forEach((x) => { if (Array.isArray(x) && x[0] !== "o" && optieVan(x[0], x[1])) keuzes[x[0]] = x[1]; });
      if (Array.isArray(d.o)) keuzes.o = new Set(d.o.filter((c) => optieVan("o", c)));
      m.segmenten.forEach((s) => { if (s.key !== "o" && keuzes[s.key] && blokkade(s.key, optieVan(s.key, keuzes[s.key]))) delete keuzes[s.key]; });
      if (typeof d.e === "string" && (["bi", "dubbel", "mat", "anders"].includes(d.e) || Object.keys((m.bereiken || {}).bereiken || {}).includes(d.e))) keuzes.bereikEenheid = d.e;
      if (m.vast) {
        const c = m.vast.find((x) => x.bereik === d.b);
        if (c) { const p = parseFloat(c.bereik); keuzes.bereikCode = c.bereik; keuzes.bereikAfwijkend = false; keuzes.bereik = "0-" + getal(String(p)) + " PSID (0-" + getal(String(Math.round(p * 0.0689476 * 100) / 100)) + " bar)"; }
      } else if (d.b === "" || typeof d.b === "string" && (d.a === true ? d.b.length < 40 && VRIJ_BEREIK.test(d.b) : standaardBereiken().includes(d.b))) { keuzes.bereik = d.b; keuzes.bereikAfwijkend = d.a === true && !!d.b; }
    }
    const st = stappen(), p = st.indexOf(d.p), eerst = st.findIndex((x) => !gekozen(x));
    stapNr = p < 0 || eerst >= 0 && p > eerst ? Math.max(0, eerst) : p;
    teken();
    return true;
  }
  // mogelijke antwoorden op een vraag (zelfde lijst bij klant en Ebora)
  function vraagKnoppen(id) {
    if (!data) return [];
    const nu = stappen()[stapNr];
    if (id === "k-model") return nu === "model" && !hulp.open ? passend().map((m) => m.id) : [];
    if (id !== "k-" + nu || !model) return [];
    if (nu === "bereik") return model.vast ? model.vast.filter((c) => vastPast(c, keuzes)).map((c) => c.bereik) : ((model.bereiken || {}).per_materiaal || {})[keuzes.md_mat] || (((model.bereiken || {}).bereiken || {})[keuzes.bereikEenheid] || []).map((r) => r + " " + keuzes.bereikEenheid);
    const s = seg(nu); return s ? s.opties.filter((q) => !blokkade(nu, q) && !werkdrukBlok(nu, q)).map((q) => q.code) : [];
  }
  function vraagTekstAntwoord(w, id) {
    if (id === "k-model") return "Mid-West " + w;
    if (id === "k-bereik") return getal(model.vast ? "0-" + w.replace(/^0-/, "") + (/psi/i.test(w) ? "" : " PSID") : w);
    const q = optieVan(id.slice(2), w); return q ? lab(q.label) : w;
  }
  function vraagAntwoord(id, w) {
    if (!vraagKnoppen(id).includes(w)) return;
    if (id === "k-model") { hulp.open = false; stapNr = 0; return kiesModel(data.modellen.find((m) => m.id === w)); }
    if (id === "k-bereik") {
      if (model.vast) { const d = staatNu(); d.b = w; d.p = "klaar"; zetStaat(d); return; }
      keuzes.bereik = w; keuzes.bereikAfwijkend = false; return volgende();
    }
    kies(seg(id.slice(2)), optieVan(id.slice(2), w));
  }
  const isGekozen = (id) => (w) => (id === "k-model" ? !!model && model.id === w : id === "k-o" ? !!keuzes.o && keuzes.o.has(w) : id === "k-bereik" ? (model.vast ? keuzes.bereikCode : keuzes.bereik) === w : keuzes[id.slice(2)] === w);
  const samen = window.EBORA_SAMEN ? window.EBORA_SAMEN({
    onderwerp: "midwest", naam: "Mid-West-configurator", S, taal: () => taal, zetTaal: (x) => { taal = x; }, klaar: () => !!data && !$("app").hidden,
    staat: staatNu, zet: (d) => { vorig = null; return zetStaat(d); }, begin: (d) => !d.m && !Object.keys((d.h || [])[2] || {}).length, stap: () => [stappen()[stapNr], hulp.open], teken: () => teken(), teksten: window.MIDWEST_VRAGEN,
    vragen: () => { const k = stappen()[stapNr]; return (k === "klaar" ? ["stuks", "wanneer", "mail"] : k === "model" && hulp.open ? [] : ["k-" + k]).map((id) => ({ id, knoppen: vraagKnoppen(id), gekozen: isGekozen(id) })); }, knoppen: vraagKnoppen, antwoord: vraagAntwoord, antwoordTekst: vraagTekstAntwoord,
    anders: (x) => openInvoer(x), verder: () => (stappen()[stapNr] !== "klaar" ? [] : { filter: ["v-filterdeel", "v-leiding", "v-druktemp"], flow: ["v-flow", "v-afsluiter", "v-leiding"], tank: ["v-niveau", "v-veilig", "v-leiding"] }[hulp.antw.app] || ["v-filterdeel", "v-druktemp", "v-leiding"]),
    notitie: () => (model ? ["Bestelcode: " + code() + (keuzes.bereik ? ", bereik " + keuzes.bereik : "")] : []),
  }) : null;

  // ── start ──────────────────────────────────────────────────────────────────────────────────────
  async function start() {
    const eerste = begintaal(); await TL.laad(eerste); taal = eerste;
    vasteTeksten();
    taalMenu();
    $("taal-knop").onclick = () => { const m = $("taal-menu"); m.hidden = !m.hidden; };
    $("opnieuw").onclick = () => { bijEinde = false; vorig = null; adviesTop = ""; gezien.clear(); if (samen) samen.wisAntwoorden(); if (l4) l4.opnieuw(); model = null; keuzes = {}; stapNr = 0; hulp.open = true; hulp.antw = {}; hulp.vraag = 0; overgeslagen.clear(); teken(); };
    $("uitleg-knop").onclick = () => { if ($("uitleg-paneel").hidden) toonUitleg(); else sluitUitleg(); };
    $("uitleg-sluit").onclick = sluitUitleg;
    $("terug").onclick = () => { stapNr = Math.max(0, stapNr - 1); teken(); };
    $("zij-mail").href = "mailto:" + (S.contactEmail || "info@ebora.nl");
    try {
      const r = await fetch(S.dataUrl, { cache: "no-cache" });
      data = await r.json();
      const json = (u) => fetch(u, { cache: "no-cache" }).then((q) => q.json()).catch(() => null), [md, km] = await Promise.all([json("data/media.json"), json("data/kenmerk.json")]);
      X.media(md || {}); X.tabel(km);
    } catch (e) {
      $("offline").hidden = false;
      $("offline-contact").textContent = t("offline") + (S.contactEmail || "info@ebora.nl");
      return;
    }
    const vast = new URLSearchParams(location.search).get("model");
    const m = vast && data.modellen.find((x) => x.id === vast);
    if (m) { model = m; vulStandaard(); }      // vanaf een productpagina: het model staat vast, de vragen komen eerst
    const app = new URLSearchParams(location.search).get("app");      // CMS-pagina: keuzehulp starten met deze toepassing
    if (!m && app && ["filter", "flow", "tank", "other"].includes(app)) { hulp.antw = { app }; }
    $("app").hidden = false;
    const km = new URLSearchParams(location.search).get("kenmerk");
    if (!(km && openKenmerk(km) === "")) teken();
    if (window.EBORA_MEDIUM) window.EBORA_MEDIUM.koppel("midwest", (r) => { const m = r.bestendig; X.voeg(m); model = null; keuzes = {}; stapNr = 0; hulp.open = true; hulp.antw.med = m.id; hulp.antw.medium = m.groep; teken(); });
  }
  start();
})();
