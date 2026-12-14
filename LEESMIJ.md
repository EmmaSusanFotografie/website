# emmasusanfotografie.nl – platte versie

Dit is een exacte kopie van je huidige WordPress-site, met dezelfde opmaak, teksten, foto's, slider en lettertypes. Alleen werkt nu alles zonder WordPress. Alle 58 pagina's en alle vervolgpagina's (pagina 2, 3, …) zitten erin, met dezelfde adressen als nu. Je plek in Google en bestaande links blijven dus werken.

## Lokaal bekijken

- **Snel:** dubbelklik op `index.html`.
- **Beter:** start een lokale server, dan werkt alles net als online.
  - Mac: dubbelklik `hulpmiddelen/start-lokaal.command`. Krijg je een melding dat het niet mag? Klik dan met rechts → Open.
  - Windows: dubbelklik `hulpmiddelen/start-lokaal.bat`.

Let op de lettertypes: die komen van Adobe Fonts (Typekit) en zijn gekoppeld aan je domeinnaam. Lokaal kan de site daardoor in een ander lettertype verschijnen. Online, op emmasusanfotografie.nl, ziet het er weer precies goed uit.

## Wat is er veranderd ten opzichte van WordPress

| Onderdeel | Nu |
|---|---|
| Formulieren (Gravity Forms) | Zien er precies hetzelfde uit, maar versturen naar Google Forms. Instellen in `static/config.js`. Tot je dat doet staat het formulier in testmodus. |
| Brochureformulier | WordPress mailde de brochure. Nu verschijnt na het invullen een downloadknop. Zet je pdf neer als `static/trouwbrochure.pdf`. |
| Instagram-feed | Vaste foto's (de laatste 9 die op je site stonden), met een link naar Instagram. Er laadt geen Instagram-code meer. |
| Paginering (1, 2, 3, Volgende) | Gewone vervolgpagina's: `…/pagina-2/` enz. |
| WordPress-onderdelen | Inlog, database, xmlrpc, wp-json en dergelijke zijn weg. Er valt dus niets meer te hacken. |

Ongewijzigd gebleven: Google Tag Manager, de cookiemelding, de slider, de lightbox en de YouTube-video.

Op de reviewspagina werken de knoppen naar pagina 2–4 ook op je huidige site niet (fout 404). Die verwijzen nu naar dezelfde pagina.

## Formulieren koppelen aan Google Forms

1. Maak per formulier een Google Form met dezelfde vragen. Gebruik "Korte antwoord" en voor Bericht "Alinea". Maak in Google zelf geen velden verplicht: de controle gebeurt al op je site.
2. Ga naar ⋮ → **Vooraf ingevulde link ophalen**, vul overal iets in en kopieer de link.
3. In die link staan stukjes als `entry.123456789=`. Zet die nummers in `static/config.js` achter het juiste veld.
4. Verander `mode: "test"` in `mode: "google"`.
5. Zet in Google Forms bij Antwoorden **E-mailmeldingen** aan.

Er zijn drie formulieren:
- 4: het kennismakingsformulier onderaan bijna elke pagina
- 3: het formulier op de contactpagina
- 2: het brochureformulier

## Online zetten via GitHub Pages

1. Maak een repository aan en upload alle bestanden uit deze map. Gebruik daarvoor GitHub Desktop: de map is ±620 MB en dat is te groot voor uploaden via de website.
2. Ga naar Settings → Pages → *Deploy from a branch* → `main` / root.
3. Vul bij Custom domain `emmasusanfotografie.nl` in en pas je DNS aan zoals GitHub aangeeft. Zet daarna **Enforce HTTPS** aan.
4. Voeg in Adobe Fonts je GitHub-adres toe aan je webproject, zodat de lettertypes ook daar laden.

## Foto's (WebP)

De foto's zijn omgezet naar WebP in kwaliteit 85, met behoud van kleurprofiel en copyrightgegevens. Daardoor is de site van ±900 MB naar ±620 MB gegaan, ruim binnen de limiet van 1 GB van GitHub Pages.

- Kleine miniaturen waarbij WebP niet kleiner werd, zijn JPG gebleven.
- De foto's die social media tonen als je een link deelt (og:image), zijn ook JPG gebleven, voor de beste weergave op WhatsApp en Facebook.
- Nieuwe foto's voor de site kun je het beste als WebP aanleveren, met de lange zijde maximaal 2560 px. Of vraag Claude om ze om te zetten.

## Mappen

- `index.html` en de mappen met paginanamen: je pagina's
- `wp-content/`, `wp-includes/`: thema, plugins en foto's. De mapnamen zijn hetzelfde gebleven als in WordPress.
- `static/`: wat ik heb toegevoegd (formulierinstellingen, hulpscript, kleine CSS-aanvullingen)
- `hulpmiddelen/`: startbestanden om lokaal te testen
