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

## Design 4: A Very Shining Wedding (`/vhs/`, reworked Dec 29 2026)

Brief: match the VHS invitation Jess sent, colors included, fully themed for The Shining. No Friday the 13th, no drive-in, no purple.

- Colors: blood red, burnt orange, amber, worn ivory, near-black brown.
- Titles and menu: Caretaker (`assets/fonts/caretaker.woff2`), slanted scissor-cut capitals with dotted i and j, modified from Luckiest Guy (Apache 2.0). Capitals and lowercase are two cuts of each letter.
- The closest commercial font is Shining NFI by Norfok (49 euros, norfok.com). Its demo stamps "DEMO VERSION!" over O and Q, so it is not used. To swap the full version in, change the `@font-face` file in `vhs.css` and `index.html`.
- Reading text: Anton (Jess's pick). VT323 for the clock, Special Elite for typed text.
- Hero: tape and box over big sleeve stripes (Jess did not like wood grain). Cover art is original (`cover.svg`): hallway, carpet, couple, REDRUM on the wall (Deirram, married backwards, is a tape title). Hover, tap or scroll pulls the tape out with a new title each time (`vhs.js`).
- Sections: ballroom photo wall, title cards on black, amber hallway, manuscript page behind the registry, hexagon carpet behind the RSVP.

## Design 5: Yeehaw (`/western/`)

Brief: funky, hip western, "way more yeehaw", not old country, no pink. The first version (turquoise, smiling sun and moon) read as a nursery and was dropped, along with its custom font.

- Display type: Danfo (SIL OFL, self-hosted `assets/fonts/danfo.woff2`). Names use the carved cut (ELSH 100) as SVG outlines, headings use the plain cut. Too dense below about 1.75rem, so small headings use Solway bold.
- Body: Solway. Colors: rodeo red, gold, tangerine, turquoise, ivory, oxblood.
- Hero: sunburst, longhorn in roses, lasso around the details, flame boots that kick on hover or tap, jacket fringe (`assets/js/western.js`) that swings with the pointer and scroll.
- Sections: buckle photo, cowhide snapshots, boot-print schedule, snap-pocket stays, mirrorball hat registry, RSVP on red bandana paisley (`assets/img/western/bandana.svg`).

## Design 6: Dracula (`/dracula/`, Dec 30 2026)

Brief: Jessica asked for "dark romance/gothic Dracula vibes".

- Colors: fog blue, near black, wine, candle gold, bone, old letter paper. Titles: Manufacturing Consent. Reading text: IM Fell DW Pica, with EB Garamond numbers.
- Reworked Dec 30 2026 from Jessica's reference photos: the site opens on a full-screen iron gate; tapping it swings the gates open into a cathedral that stays behind every section. A link with a # (like /dracula/#rsvp) skips the gate. The mirror loses its reflection when tapped.
- Quotes are from the 1897 novel, except "oceans of time" (1992 film).
- Pexels photos (free license), edited: 29134783 iron gate (one half cut out, mirrored and darkened), 34153112 cathedral, 9951169 rose, 6059749 mirror. Nothing on the gate screen is drawn except the bats: Jess found the first, drawn gate "tacky like clip art".
- Runs on `assets/js/site-live.js`, a copy of the live site's script. The RSVP form's `data-endpoint` is empty here on purpose, so preview replies never reach the real guest list.

Dec 30 2026, both Dracula designs: every photo is black and white (done in CSS, so new color photos turn black and white by themselves). Jessica also cut "are getting married in a cave" and the "Let's get weird" line.

## Design 7: The Walk (`/dracula2/`, Dec 30 2026)

Brief from Jess: "It should flow like you're walking with them on their journey of goth love" and "It needs to be sexy, not cute." An option next to design 6, not a replacement.

- The first try moved photo cutouts in fake 3D. Jess: "looks like an old cheap video game." Do not go back to cutouts, parallax layers or drawn bats in the opening.
- Black, blood red, skin and candlelight. No jokes in the copy, no gold frames, no clip-art roses.
- Mash-up asked for by Jessica (Dec 30 2026): design 6's layout, cream and gold lettering, cathedral arches and opening gates, with design 7's red. Names are in Pinyon Script. The title stays put while the gates in the photo swing open behind it, then the cathedral appears.
- One canvas behind the page: churchyard photo with its own gates opening (60 frames), red cathedral with candles, then church aisle footage, then candles at the RSVP. Red silk is only in the phone menu now. Frames are in `assets/img/dracula/film/` (`p-` for phones, `w-` for wide screens).
- The cathedral candles are one real photo of burning tapers, darkened and run off the bottom edge. A bright mirrored brass candelabra was rejected as "clip art."
- Section titles have a gold divider (`assets/img/dracula/divider.svg`), drawn for this site. Its spear points copy the tops of the entrance gate. Chosen from four options.
- Loads `dracula.css` first, then `dracula2.css`. Script: `dracula2.js`. Changes to `dracula.css` affect both designs.
- With reduced motion on, the red cathedral stays still behind the page.
- Pexels (free license), regraded: photos 29822219 church and gates, 29678665 church tapers, plus the design 6 cathedral; videos 7677235 silk, 9349397 aisle, 1543735 candles. The RSVP form's `data-endpoint` is empty here too.
