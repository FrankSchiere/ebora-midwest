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
  "h-medium": {
    nl: ["Welk product gaat erdoorheen, en hoe warm is het?", "Het huis en de afdichtingen moeten daartegen kunnen."],
    en: ["Which product passes through it, and how hot is it?", "The body and seals must be able to withstand it."],
    de: ["Welches Produkt fließt hindurch, und wie heiß ist es?", "Gehäuse und Dichtungen müssen das vertragen."] },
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
    nl: ["Kijkt er iemand op de meter, of moet er vanzelf een melding komen?", "Voor een melding is een schakelaar of een signaal naar de besturing nodig."],
    en: ["Does someone look at the gauge, or should there be an automatic alert?", "An alert requires a switch or a signal to the control system."],
    de: ["Schaut jemand auf das Messgerät, oder soll automatisch eine Meldung kommen?", "Für eine Meldung ist ein Schalter oder ein Signal an die Steuerung nötig."] },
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
