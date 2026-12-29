# Wedding website: design (Dec 29 2026)

For Jess's friends Dylan & Jessica: Wednesday, June 9, 2027, Luray Caverns, Virginia.
Copy comes from her Joy draft (screenshots Dec 29 2026), kept word for word, typos included, until Jess OKs fixes.

## Intent
A phone-first wedding site in the burgundy photo-booth mood of four Etsy Canva templates she liked
(VowVells, StudioHouseofV, EverHundred, AmourBloomStudio). Original design, not a copy of any of them.

## Guests need to find
Schedule of events, locations, places to stay (hotels, Airbnb, VRBO), travel, registry, RSVP.

## Approaches
- A. One custom scrolling page, RSVP into a Google Sheet she owns, free hosting. **Picked** (recommended; Jess went ahead on it).
- B. Same design split into pages. More tapping on phones.
- C. Buy a $10 to $21 Canva template. Not her own design, RSVP locked in Canva.

## Design
- Palette: oxblood #5E0B15, wine #7A1322, darkroom #1C0D10, print white #F1EEEC, chrome #C7CBD1, silver ink #8E8A8C.
- Type: Mrs Saint Delafield (names only), Bodoni Moda (headings), Libre Franklin (body).
- The one bold thing: a chrome photo-booth strip whose four frames "develop" from black when scrolled into view.
  Everything else stays quiet.
- Sections: hero (B&W photo, names, date, play our song) > countdown > story with photo strip > schedule
  (ticket stubs) > locations (cards + Leaflet/OSM pin map) > stay (hotel cards + prefilled Airbnb/VRBO search
  links) > travel > registry > RSVP form > footer.
- RSVP posts to a Google Apps Script web app (apps-script/Code.gs) that appends a row and emails her.
- Placeholders are outlined with a badge; remove the `show-placeholders` class on <body> to hide them.

## Left to fill
Story, photos (originals of the bone-wall hero and drive-in photo on her Joy site), hotels, Airbnb address,
shuttle pickup and return, airports, registry links, meal choices, contact number, song file, domain.
Joy's Where to Stay and Travel pages have not been sent yet.

## Design 4: 'Til Death (vhs/, Dec 29 2026)
Asked for after Jessica shared her VHS-style invitations and film-strip save-the-date magnets: VHS horror plus a
Mahoning-style drive-in. All artwork (assets/img/vhs/) is original; it does not copy the invitation or any film.
- Hero: worn rental box, cave mouth with stalactite teeth, Countdown is a VCR clock.
- Us: drive-in screen at sunset showing their real drive-in photo. Schedule: road signs. RSVP: striped card.
- Section titles (h2): the same Friday13 lettering as the names, as inline SVG with plain words in .sr. Changing a title means
  redrawing its SVG. Jess rejected every Shining-style version (hexagon letters, red behind letters, lowercase i in caps).
- RSVP sits on a hexagon carpet tile, assets/img/vhs/carpet.svg, after The Shining.
- Type: Friday13 by Norfok (couple names, section titles, movie title, tape titles), drawn as SVG outlines because its license forbids passing the
  font file around; changing one of those means redrawing its SVG. It has no "&" or apostrophe. Anton for all other text (Jess's pick, one weight only), with the smaller headers (h3, h4) in all caps,
  VT323 for the VCR clock. Jess rejected Trade Winds and Archivo.
- Easter egg (assets/js/vhs.js): hover, tap or scroll pulls the tape out with a surprise title, a new one each time.
  First is "Friday the 11th", because the morning after the house party really is Friday, June 11, 2027.
- No marquee bulbs, no flashing, couple photos stay in color. Copy matches the other designs.

## Design 5: Yeehaw (`/western/`)

Brief: funky, hip western, "way more yeehaw", not old country, no pink. The first version (turquoise, smiling sun and moon) read as a nursery and was dropped, along with its custom font.

- Display type: Danfo (SIL OFL, self-hosted `assets/fonts/danfo.woff2`). Names use the carved cut (ELSH 100) as SVG outlines, headings use the plain cut. Too dense below about 1.75rem, so small headings use Solway bold.
- Body: Solway. Colors: rodeo red, gold, tangerine, turquoise, ivory, oxblood.
- Hero: sunburst, longhorn in roses, lasso around the details, flame boots that kick on hover or tap, jacket fringe (`assets/js/western.js`) that swings with the pointer and scroll.
- Sections: buckle photo, cowhide snapshots, boot-print schedule, snap-pocket stays, mirrorball hat registry, RSVP on red bandana paisley (`assets/img/western/bandana.svg`).
