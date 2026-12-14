/*
  FORMULIER-INSTELLINGEN (platte site)
  ------------------------------------
  De formulieren zien er precies zo uit als op je WordPress-site, maar versturen nu naar Google Forms.

  mode: "test"   → er wordt niets verstuurd, je ziet alleen een bevestiging (handig om lokaal te testen).
  mode: "google" → de antwoorden gaan naar jouw Google Form(s).

  Koppelen (per formulier):
  1. Maak in Google Forms een formulier met dezelfde vragen (gebruik "Korte antwoord", voor Bericht "Alinea").
  2. ⋮ → "Vooraf ingevulde link ophalen" → vul overal iets in → "Link ophalen" → kopieer de link.
  3. In die link staan stukjes als entry.123456789=… Zet dat nummer hieronder achter het juiste veld.
  4. action = de link van je formulier, met /formResponse in plaats van /viewform aan het eind.

  Formulier 4 = het kennismakingsformulier onderaan bijna elke pagina
  Formulier 3 = het formulier op /contact/
  Formulier 2 = het brochureformulier op /brochure/
*/
window.ES_FORMS = {
  mode: "test",

  // Na het brochureformulier verschijnt een downloadknop. Zet je pdf op deze plek in de map:
  brochurePdf: "static/trouwbrochure.pdf",

  forms: {
    "4": {
      action: "https://docs.google.com/forms/d/e/JOUW-FORM-ID/formResponse",
      fields: {
        "input_1.3": "entry.0000000001",   // Voornaam
        "input_1.6": "entry.0000000002",   // Achternaam
        "input_2":   "entry.0000000003",   // E-mailadres
        "input_3":   "entry.0000000004",   // Bericht
        "input_4":   "entry.0000000005"    // Hoe hebben jullie mij gevonden?
      }
    },
    "3": {
      action: "https://docs.google.com/forms/d/e/JOUW-FORM-ID/formResponse",
      fields: {
        "input_1.3": "entry.0000000001",   // Voornaam
        "input_1.6": "entry.0000000002",   // Achternaam
        "input_3":   "entry.0000000003",   // E-mailadres
        "input_4":   "entry.0000000005",   // Hoe hebben jullie mij gevonden?
        "input_5":   "entry.0000000004"    // Bericht
      }
    },
    "2": {
      action: "https://docs.google.com/forms/d/e/JOUW-BROCHURE-FORM-ID/formResponse",
      fields: {
        "input_1.3": "entry.0000000011",   // Voornaam
        "input_1.6": "entry.0000000012",   // Achternaam
        "input_3":   "entry.0000000013",   // E-mailadres
        "input_6":   "entry.0000000014"    // Hoe zijn jullie bij mij gekomen?
      }
    }
  }
};
