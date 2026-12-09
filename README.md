# St. Johnsbury House of Pizza: speculative redesign

This is **not** the business's website. It is a speculative redesign, built for a pitch to the owners of St. Johnsbury House of Pizza, 287 Portland Street, St. Johnsbury, Vermont. It is not run by them, not approved by them, and not connected to them. The live site is [houseofpizzavt.com](https://www.houseofpizzavt.com/).

## What is here

- `index.html`, `styles.css`, `app.js`: a single static page. No framework, no build step, no accounts, no tracking.
- `assets/`: the shop's own logo and one of their own photographs, taken from their current website.
- `dossier.md`: the research file. Every fact has a URL.
- `LOOP.md`: the rules for the build and the log of each pass.

## What the page does

- Phone number in the header and in a bar fixed to the bottom on phones, both `tel:` links.
- Live open or closed state, worked out in Vermont time from the published hours, with today's row marked in the hours table.
- The full menu with prices as text, taken from the four photographed menu pages on the current site, so it can be read on a phone and found by search engines.
- One-tap directions to 287 Portland Street.
- The shop's real logo, their real sign photograph, and review quotes from Yelp and TripAdvisor.

## Sources

Business facts, hours, menu and prices, and the two images:

- Current site: https://www.houseofpizzavt.com/
- Pizza menu page photograph: https://static.wixstatic.com/media/40cb32_79b11041ef22475f8d4342d99e8adfd1~mv2.jpg
- Grinders menu page photograph: https://static.wixstatic.com/media/40cb32_32563d8f35ca41838e7eb05495930a21~mv2.jpg
- Salads and pasta menu page photograph: https://static.wixstatic.com/media/40cb32_03e001a05e6a401c87422285df803e8b~mv2.jpg
- Greek, appetizers and wings page photograph: https://static.wixstatic.com/media/40cb32_8826d524c2bd43ad883867f435b2f9fc~mv2.jpg
- Logo: https://static.wixstatic.com/media/40cb32_0ae8dad90c6e45ac99976035627fdb2d~mv2.png
- Sign photograph: https://static.wixstatic.com/media/40cb32_835a659d73e54da2a188de500646b6ea~mv2.jpg
- Google listing: https://www.google.com/maps/place?q=place_id:ChIJ97wioDpGtEwRGytS4z5lfT4
- Yelp: https://www.yelp.com/biz/st-johnsbury-house-of-pizza-st-johnsbury
- TripAdvisor: https://www.tripadvisor.com/Restaurant_Review-g57387-d4160312-Reviews-St_Johnsbury_House_of_Pizza-Saint_Johnsbury_Northeast_Kingdom_Vermont.html
- Caledonian Record, sale of the business in 2023: https://www.caledonianrecord.com/news/local/kapoukranidis-family-sells-house-of-pizza-after-44-years/article_ee47da56-ea67-58f2-9cb0-ca7e0a068fa0.html
- North Star Monthly obituary of Dimitrios Kapoukranidis: https://www.northstarmonthly.com/obituaries/dimitrios-jimmy-kapoukranidis/article_e4f6c0e3-86a9-4354-8e2a-591ad08e23ff.html
- Better Business Bureau profile: https://www.bbb.org/us/vt/st-johnsbury/profile/pizza/st-johnsbury-house-of-pizza-0021-169255
- Instagram: https://www.instagram.com/houseofpizzavt

## Run it

Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000
