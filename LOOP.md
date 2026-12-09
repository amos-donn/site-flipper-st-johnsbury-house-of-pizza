# LOOP: site flipping, Caledonia County, Vermont

Owner's brief: pick a real small business near St. Johnsbury whose web presence is weak, write a detailed dossier from its site and social media, then build and deploy a much better site as a pitch. Later passes improve it every half hour, and a sales email follows in a separate message.

## Standing rules for every pass

1. Business must be real, independent, in St. Johnsbury or Caledonia County. No chains, no franchises, no business that already has a recent clean site.
2. Every fact in `dossier.md` carries a URL. If it is not public, write "not public". Do not guess.
3. Reviews are quoted word for word, with the site they came from, the name and the date.
4. Site is plain static HTML, CSS and a little JS. No framework, no build step, no external account. No webfonts over 100 KB.
5. Copy comes from the dossier only. Short, plain, specific. No invented praise.
6. Banned phrases: "Welcome to", "we pride ourselves", "in today's fast-paced world", "look no further", "your one-stop shop", "nestled in", "commitment to excellence", "whether you're", em dashes, emoji in headings. Vary sentence length. No sentence that could sit on any other Vermont business's site.
7. Real photos and logo only, downloaded into `assets/`, with alt text. No generated images of their food, staff, building or logo. If there is no real photo, use none.
8. Flat and calm: hairline dividers, generous space, one restrained accent from the brand, 16px body text or larger on phones, no gradients, no glass blur, no stock illustration.
9. Must be excellent at 360px with no sideways scroll. Fast: no heavy libraries.
10. Real contact details do real work: `tel:` links, a map link that opens the address, hours in the markup, an order or booking action where one exists. No contact form that goes nowhere.
11. Each pass must check: 360px and desktop width, no sideways scroll, all assets load, phone and map links correct, no overflow, no banned phrase (grep), page weight.
12. The repo `README.md` says this is a speculative redesign built for a pitch, not the business's own site, and lists every source.

## Current target

St. Johnsbury House of Pizza, 287 Portland Street, St. Johnsbury VT 05819. Live site being replaced: https://www.houseofpizzavt.com/ (Wix, one page, menu as photographs, no `tel:` links).

Pitch site: https://amos-donn.github.io/site-flipper-st-johnsbury-house-of-pizza/

## Log

- Run 1, 2026-12-09: Picked St. Johnsbury House of Pizza over runner-up Anthony's Diner. Wrote `dossier.md` (47 years trading, 2023 sale to the Bennetts, full menu with prices read from the four photographed menu pages, reviews from Yelp, TripAdvisor and Google). Built a one-page site: phone-first header, live open/closed state in Vermont time, full priced menu as text, hours table, about, visit details, four review quotes. Assets: their logo and their own sign photograph, both from their Wix CDN. Deployed to GitHub Pages at https://amos-donn.github.io/site-flipper-st-johnsbury-house-of-pizza/. No sales email yet.
  - Checked live at 360 px and 1265 px: `document.scrollWidth` equals the viewport width at both sizes, no element crosses the edge, both images load (logo 300x230, sign 440x484), the page has `tel:` links to +1 802 748 5144 and +1 802 748 5145, three map links to the Portland Street address, body text 17 px, open/closed state correct on a Wednesday morning in Vermont.
  - Grep of the live HTML for the banned phrases and for em dashes and en dashes: 0 hits.
  - Weight: 69,213 bytes for the whole page (HTML 17,238; CSS 8,068; JS 2,033; logo 6,190; sign 35,684). HTML is 4,762 bytes gzipped. No webfonts, no libraries.
- Pass 1, 2026-12-09: Added a flat list of section links under the Menu heading (Pizza, Grinders, Wraps, Salads, Pasta, Greek, Appetizers, Wings). Each one is a plain `#` link to an id on its own menu heading, so the address bar changes and the back button works with JavaScript off. Checked at 360 px (two rows of four, no sideways scroll) and at 1280 px (one row); every link lands its heading 14 px from the top of the screen, clear of the call bar.
  - Open: prices and hours need the owner to confirm them; delivery and gluten free are not public; there is no online ordering to link to. The sign photograph is the only photograph of theirs on the site, because their site has no food or interior photos.
- Pass 2, 2026-12-09: The pizza price table is now one block per pizza below 560 px, so a phone shows the dish name on its own line and then Small, Medium, Large and Calzone as label-and-price pairs, two to a line. The labels come from CSS on each cell, not from new text in the HTML, and the hidden header row is the only table part that leaves the tree. At 560 px and wider the table is the same as before, with the same header row. No colour, box or rule changed; the footnote stays after the table. Checked at 360, 480, 559, 560 and 1280 px: prices match the printed menu, `scrollWidth` under the viewport at every width, table switches from blocks to the table between 559 and 560 px.
- Pass 3, 2026-12-09: Moved the size names from CSS into the HTML. Every price cell now holds its own name (Small, Medium, Large, Calzone) in a span, hidden on wide screens and shown on narrow ones, and the CSS that generated the labels is gone, so nothing is read twice. The three empty cells in the Add ricotta row stay empty text, so they read nothing. Checked at 360 px and 1280 px: screenshots before and after are identical pixel for pixel, `scrollWidth` under the viewport, and the browser's accessibility tree gives every price cell its size in order ("Small 9.99", "Medium 12.75", "Large 14.75", "Calzone 9.50").
- Pass 4, 2026-12-09: Gave the section list one even rhythm. Below 560 px it is one column, each link 38.6 px tall with a hairline under the one above; from 560 px it is four equal columns, and from 720 px eight equal columns, so the dividers fall at even steps instead of hugging the longest name. Checked at 360, 480, 559, 560, 720 and 1280 px: every link starts at 20 px from the left in one column and the list sits on the same left edge as the Menu heading and the PIZZA heading; row gaps are 38.6 px apart; `scrollWidth` under the viewport at every width; no link is cut off. The list is 232.6 px taller on phones, so the menu below it starts lower there; on a wide screen the list height is unchanged.
- Pass 5, 2026-12-09: Changed the phone section list from one column to two even columns, so it is four rows of two. Each link keeps its 11 px padding and its own hairline, and a 24 px gap keeps the two rules apart. Checked at 360 and 559 px: the list is 155.4 px tall where it was 309.8 px, links are 140.5 px wide, rows stay 38.6 px, the columns start at 20 px and 184.5 px, no link wraps, and `scrollWidth` stays under the viewport. At 560, 720 and 1280 px every measured value is the same as before, so wide screens did not change.
- Pass 6, 2026-12-09: Added one quiet link at the end of the menu, "Back to the menu sections", a plain `#menu-sections` anchor to the section list, 44 px tall and underlined in the accent colour, with a 2 px accent focus ring 3 px outside it. Checked at 360 px and 1280 px: it is the last item in the menu section before the section divider, it starts on the same left edge as the headings (20 px and 292.5 px), it is 173.6 by 44 px with no box or fill, the keyboard focus ring shows, and Enter moves the page to the section list with its top 14 px below the screen edge.
