// Instellingen per plek waar de Mid-West-configurator draait (het enige plekafhankelijke bestand).
window.MIDWEST = {
  dataUrl: "data/configurator.json",
  toonPrijs: true,                 // Ebora-verkoopprijs (= Mid-West-lijstprijs 2027) tonen; false = alleen "prijs op aanvraag"
  aanvraagVia: "ouderpagina",      // aanvraag via het Logic4-contactformulier van de pagina eromheen (zoals de ACI-configurator)
  ouderOrigins: ["https://ebora.nl", "https://www.ebora.nl"],
  artikelUrl: "https://ebora.nl/artikel/{id}/drukverschilmeter.html",
  contactEmail: "info@ebora.nl",
  privacyUrl: "https://www.ebora.nl/i/privacy-policy.html",
  levertijd: { nl: "ca. 2-3 weken", en: "approx. 2-3 weeks", de: "ca. 2-3 Wochen" }
};
