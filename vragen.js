/* Vragen bij de stappen van de Mid-West-configurator (Frank 26-12-2026). Per vraag en taal: [vraag, waarom het belangrijk is];
   tip = alleen voor de medewerker. Algemene vragen: scripts/configurator_samen/vragen.js.
   "h-<sleutel>" = vraag uit de keuzehulp, "k-<stap>" = stap van de configuratie. */
window.MIDWEST_VRAGEN = {
  "h-app": {
    nl: ["Wat wilt u in de gaten houden: een filter, een debiet of het niveau in een tank?", "Dat bepaalt welk soort meter het beste past."],
    en: ["What do you want to monitor: a filter, a flow or the level in a tank?", "That determines which type of gauge fits best."],
    de: ["Was möchten Sie überwachen: einen Filter, einen Durchfluss oder den Füllstand in einem Behälter?", "Das bestimmt, welche Art Messgerät am besten passt."] },
  "h-omgeving": {
    nl: ["Komt de meter in een ATEX-zone?", "Een elektrisch contact moet daar speciaal voor goedgekeurd zijn."], tip: "De klant vindt de zone in het explosieveiligheidsdocument. Met alleen een wijzer is er meestal meer keuze.",
    en: ["Will the gauge be located in an ATEX zone?", "An electrical contact must be specially approved for that."],
    de: ["Kommt das Messgerät in eine ATEX-Zone?", "Ein elektrischer Kontakt muss dafür besonders zugelassen sein."] },
  "h-sep": {
    nl: ["Is het erg als er een klein beetje product van de ene naar de andere kant gaat?", "Sommige meters houden beide kanten volledig gescheiden, andere niet."], tip: "Bij een filter is het meestal geen probleem, bij twee verschillende vloeistoffen wel.",
    en: ["Is it a problem if a small amount of product passes from one side to the other?", "Some gauges keep both sides completely separate, others do not."],
    de: ["Ist es ein Problem, wenn ein wenig Produkt von einer Seite zur anderen gelangt?", "Manche Messgeräte halten beide Seiten vollständig getrennt, andere nicht."] },
  "h-open": {
    nl: ["Is de lage kant open naar de buitenlucht?", "Een zuigermeter mag dan niet, want er lekt altijd iets langs de zuiger."],
    en: ["Is the low side open to the atmosphere?", "A piston gauge is then not allowed, because a little always leaks past the piston."],
    de: ["Ist die Niederdruckseite zur Umgebung offen?", "Ein Kolbenmanometer ist dann nicht zulässig, weil am Kolben immer etwas vorbeileckt."] },
  "h-vuil": {
    nl: ["Zitten er vaste deeltjes in het product, of is het nat gas?", "Een membraanmeter kan daar beter tegen dan een zuiger."],
    en: ["Does the product contain solid particles, or is it wet gas?", "A diaphragm gauge copes better with that than a piston."],
    de: ["Enthält das Produkt Feststoffe, oder ist es Nassgas?", "Ein Membranmanometer verträgt das besser als ein Kolben."] },
  "h-terug": {
    nl: ["Kan de druk ook omdraaien, bijvoorbeeld bij terugspoelen?", "Niet elke meter mag omgekeerde druk krijgen."],
    en: ["Can the pressure also reverse, for example during backwashing?", "Not every gauge may be exposed to reverse pressure."],
    de: ["Kann sich der Druck auch umkehren, zum Beispiel beim Rückspülen?", "Nicht jedes Gerät darf umgekehrten Druck bekommen."] },
  "h-medium": {
    nl: ["Welk product gaat erdoorheen?", "Het huis en de afdichtingen moeten daartegen kunnen."],
    en: ["Which product passes through it?", "The body and seals must be able to withstand it."],
    de: ["Welches Produkt fließt hindurch?", "Gehäuse und Dichtungen müssen das vertragen."] },
  "h-temp": {
    nl: ["Hoe warm wordt het product?", "De hele meter mag tot 93 °C, met een analoog signaal tot 65 °C."], tip: "Is het product warmer, dan kan een langere leiding naar de meter het laten afkoelen.",
    en: ["How hot does the product get?", "The whole gauge may reach 93 °C, or 65 °C with an analogue signal."],
    de: ["Wie heiß wird das Produkt?", "Das ganze Messgerät darf bis 93 °C warm werden, mit Analogsignal bis 65 °C."] },
  "h-vac": {
    nl: ["Kan er vacuüm ontstaan?", "Bijvoorbeeld als een pomp de leiding leegzuigt."],
    en: ["Can a vacuum occur?", "For example when a pump sucks the pipe empty."],
    de: ["Kann ein Vakuum entstehen?", "Zum Beispiel wenn eine Pumpe die Leitung leer saugt."] },
  "h-dp": {
    nl: ["Bij welk drukverschil moet u ingrijpen, bijvoorbeeld het filter vervangen?", "De schaal moet daar ruim boven uitkomen, dan leest u het goed af."], tip: "Weet de klant het niet, dan staat het vaak in de gegevens van het filter.",
    en: ["At what differential pressure do you need to act, for example replace the filter?", "The scale must go well above that, so that it is easy to read."],
    de: ["Bei welchem Differenzdruck müssen Sie eingreifen, zum Beispiel den Filter wechseln?", "Die Skala muss deutlich darüber liegen, dann lässt es sich gut ablesen."] },
  "h-mwp": {
    nl: ["Wat is de hoogste druk in de leiding, ook bij een drukstoot?", "Het huis moet die druk aankunnen. Dat is iets anders dan het drukverschil."],
    en: ["What is the highest pressure in the pipe, including pressure surges?", "The body must withstand that pressure. This is not the same as the differential pressure."],
    de: ["Wie hoch ist der höchste Druck in der Leitung, auch bei einem Druckstoß?", "Das Gehäuse muss diesen Druck aushalten. Das ist etwas anderes als der Differenzdruck."] },
  "h-acc": {
    nl: ["Hoe precies moet u kunnen aflezen?", "Voor filterbewaking is een gewone nauwkeurigheid meestal genoeg. Preciezer is duurder."],
    en: ["How precisely do you need to read the value?", "For filter monitoring, standard accuracy is usually sufficient. More precise costs more."],
    de: ["Wie genau müssen Sie ablesen können?", "Für die Filterüberwachung reicht meist eine normale Genauigkeit. Genauer ist teurer."] },
  "h-out": {
    nl: ["Wilt u alleen aflezen, of ook een schakelcontact of een analoog signaal?", "Een schakelcontact geeft een melding bij een grens. Een signaal van 4-20 mA stuurt de waarde steeds door naar uw besturing."],
    en: ["Do you only want to read the dial, or also need a switch contact or an analogue signal?", "A switch contact gives an alert at a limit. A 4-20 mA signal continuously sends the value to your control system."],
    de: ["Möchten Sie nur ablesen, oder brauchen Sie auch einen Schaltkontakt oder ein Analogsignal?", "Ein Schaltkontakt meldet das Erreichen einer Grenze. Ein 4-20-mA-Signal sendet den Wert laufend an Ihre Steuerung."] },
  "h-eisen": {
    nl: ["Trilt de installatie, hangt de meter buiten of gaat het om zuurstof?", "Daar zijn speciale uitvoeringen voor."],
    en: ["Does the installation vibrate, is the gauge outdoors or does it involve oxygen?", "There are special versions for that."],
    de: ["Vibriert die Anlage, hängt das Messgerät im Freien oder geht es um Sauerstoff?", "Dafür gibt es besondere Ausführungen."] },
  "k-model": {
    nl: ["Zit er nu al een meter? Welk typenummer staat erop?", "Dan zien we meteen welke er past en of de aansluitingen gelijk blijven."], tip: "Vraag om een foto van de wijzerplaat en het typeplaatje.",
    en: ["Is there already a gauge? What type number is on it?", "Then we can see straight away which one fits and whether the connections stay the same."],
    de: ["Ist schon ein Messgerät eingebaut? Welche Typnummer steht darauf?", "Dann sehen wir sofort, welches passt und ob die Anschlüsse gleich bleiben."] },
  "k-md_mat": {
    nl: ["Kan het huis tegen het product en de omgeving, bijvoorbeeld zeewater of chemie?", "Het materiaal van het huis bepaalt ook de hoogste werkdruk."],
    en: ["Can the body withstand the product and the environment, for example seawater or chemicals?", "The body material also determines the maximum working pressure."],
    de: ["Hält das Gehäuse dem Produkt und der Umgebung stand, zum Beispiel Meerwasser oder Chemie?", "Der Werkstoff des Gehäuses bestimmt auch den höchsten Betriebsdruck."] },
  "k-md_dial": {
    nl: ["Van welke afstand moet u de meter kunnen aflezen?", "Een grotere wijzerplaat leest makkelijker, maar heeft meer ruimte nodig."],
    en: ["From what distance do you need to read the gauge?", "A larger dial is easier to read but needs more space."],
    de: ["Aus welcher Entfernung müssen Sie das Messgerät ablesen können?", "Ein größeres Zifferblatt ist leichter abzulesen, braucht aber mehr Platz."] },
  "k-s": {
    nl: ["Wat komt er tegen de afdichtingen aan, ook bij het reinigen?", "Een verkeerde afdichting gaat lekken."], tip: "Vraag ook naar de temperatuur.",
    en: ["What comes into contact with the seals, including during cleaning?", "The wrong seal will start to leak."],
    de: ["Womit kommen die Dichtungen in Berührung, auch beim Reinigen?", "Eine falsche Dichtung wird undicht."] },
  "k-c": {
    nl: ["Welke aansluiting zit er nu op de leidingen, en waar moet die zitten?", "Achter, onder of opzij maakt uit voor de montage."],
    en: ["Which connection do the pipes have now, and where should it be?", "Back, bottom or side makes a difference for installation."],
    de: ["Welchen Anschluss haben die Leitungen jetzt, und wo soll er sitzen?", "Hinten, unten oder seitlich macht bei der Montage einen Unterschied."] },
  "k-o": {
    nl: ["Trilt de installatie, of hangt de meter buiten?", "Bij trillingen helpt een vulling om de wijzer rustig te houden."],
    en: ["Does the installation vibrate, or is the gauge outdoors?", "With vibration, a liquid filling helps to keep the pointer steady."],
    de: ["Vibriert die Anlage, oder hängt das Messgerät im Freien?", "Bei Vibrationen hilft eine Füllung, den Zeiger ruhig zu halten."] },
  "k-e1": {
    nl: ["Moet er iets gebeuren als de grens is bereikt, zoals een lamp, alarm of stop?", "Daarvoor is een schakelcontact nodig. Achteraf toevoegen is lastiger."],
    en: ["Should something happen when the limit is reached, such as a light, alarm or stop?", "That requires a switch contact. Adding it later is more difficult."],
    de: ["Soll etwas passieren, wenn die Grenze erreicht ist, zum Beispiel Lampe, Alarm oder Stopp?", "Dafür ist ein Schaltkontakt nötig. Nachträglich ist das schwieriger."] },
  "k-e2": {
    nl: ["Welke spanning en stroom moet het contact schakelen?", "Een te licht contact brandt in."], tip: "Vraag of het contact een PLC aanstuurt of meteen een lamp of pomp.",
    en: ["What voltage and current must the contact switch?", "A contact that is too light will burn out."],
    de: ["Welche Spannung und welchen Strom muss der Kontakt schalten?", "Ein zu schwacher Kontakt brennt ein."] },
  "k-e3": {
    nl: ["Welk signaal verwacht uw besturing?", "De uitgang moet passen op de ingang van de PLC."],
    en: ["Which signal does your control system expect?", "The output must match the input of the PLC."],
    de: ["Welches Signal erwartet Ihre Steuerung?", "Der Ausgang muss zum Eingang der SPS passen."] },
  "k-bereik": {
    nl: ["Wat is het normale drukverschil, en wat is het hoogste?", "Het hoogste moet binnen de schaal vallen, en het normale wilt u goed kunnen aflezen."],
    en: ["What is the normal differential pressure, and what is the highest?", "The highest must fall within the scale, and the normal value must be easy to read."],
    de: ["Wie hoch ist der normale Differenzdruck, und wie hoch der höchste?", "Der höchste muss innerhalb der Skala liegen, und der normale soll gut ablesbar sein."] },
};
