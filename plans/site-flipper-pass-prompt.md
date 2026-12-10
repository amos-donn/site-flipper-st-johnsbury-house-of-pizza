# Site flipper: the daily brief

Twice over: this is the whole instruction set for a new day's run, and the brief for every pass on
the site that run produces. Read it before you start, and again before each pass.

The goal of a run is one page a shop owner would look at, believe, and pay for. Not a template, not a
demo, not "AI made a website". A page that does the shop's one job better than the page it has now.

---

## 1. What a pass is for

Owner's words, 2026-12-09: "the sites arent horrible, they are just not ideal... make sure it has a
good visual flow, cues, etc." A pass that only moves a pixel is not a pass. Every pass must move one
of the six things below, and must be able to say which one:

1. **Flow.** The page has one job: get a hungry person to call or drive over. Reading order is
   name -> what it is and where -> open now -> the action -> the price -> proof -> the story -> where
   and when. If a section interrupts that order, the section moves.
2. **Cues.** Every section must say what it is at a glance: a heading whose size matches its
   importance, a rule before it, a label where the heading is not enough, a price column the eye can
   scan. A page where every section looks equally important has no cues.
3. **The menu is the product.** It is the centre of the page, not one section among five. The
   prices are one tap from the first screen, and the parts of the menu (Pizza, Grinders, Wraps...)
   have headings big enough to scan to, with a hairline above each.
4. **Proof before story.** A real rating and count, a real review, the year it opened: high on the
   page, with the month it was checked in small grey type. Never invent a number, a review, a
   rating or a claim.
5. **Space is a cue.** Tight inside a block, generous between blocks. Cut dead bands over 80px that
   hold nothing. But do not tighten two different ideas into one: if the gap is doing work, it stays.
6. **Small screens first.** 360px is the real page. If a pass cannot be seen at 360px, it did not
   happen.

When you have no honest fault left, say so and stop. Do not invent work. Do not report a fault you
cannot show, and do not report a fix you cannot measure.

---

## 2. Structure the page must have

Every run produces these, in this order, unless the business gives a reason to differ:

- **A sticky bar** with the shop name, the phone number (the loudest thing in it) and a site menu.
  On wide screens the links sit in one row between the name and the phone, about 13px, in the
  page's grey. On phones the links get their own hairline row inside the same bar, 44px tap height,
  in one row that scrolls sideways rather than wrapping. Whole bar 100px or less at 360px, and
  nothing in it wraps except by design.
- **The site menu carries the sections that exist**, four or five at most, one word each, and the
  words must be the same words the sections' own headings use. Two names for one block is a fault.
- **A first screen** with the name as the one big thing, the address, one line of what it is and
  since when, whether it is open right now in local time with a no-script fallback, the real rating
  line, the two actions (call, directions), the shop's own best photo, one plain link to the prices,
  and one real review.
- **The menu**, the product, with the largest section heading after the name.
- **Find us**, with hours as a real table, today marked, closed days closed.
- **The shop**, the story, in the owner's own facts, with the emblem or logo.
- **Reviews**, more than one source, each named.
- **A footer** with the address, phone, hours and the sharing tags.

Keep in every site: the section link list, the per-item phone blocks with size names in the HTML,
the back-to-sections link, tel: links, the address map link, the emblem, the hours table, the
sharing tags.

---

## 3. Interaction rules (learned the hard way)

- **A click on a site-menu link scrolls, it does not jump.** Use the browser's own smooth scrolling,
  about half a second, and respect the reduced-motion setting: if a person has asked for less
  motion, the jump comes back. No hand-written animation, no library.
- **No underline at rest on the bar links.** The current section is marked with the page's accent
  colour and a 2px bottom border, and the marking follows the section actually on screen, including
  from the first line of a section whose name differs from the link.
- **Hover is one quiet cue:** text darkens to the ink colour and a faint hairline border appears
  under it, around 120ms. No lift, no shadow, no fill. Hover and current must look different. On
  touch screens nothing sticks after a tap.
- **Keyboard still works:** a visible focus ring on every link and button, because the underline is
  gone.
- **Anchors land clear of the sticky bar** at every width: set scroll padding to the measured bar
  height plus a few pixels, and check by clicking, not by eye.
- **44px minimum** for anything a thumb taps on a phone.
- **No sideways scroll at any width.** Measure document scroll width against the viewport.

### The cache trap
Static hosts cache the stylesheet. New HTML drawn with an old stylesheet is the fault that broke the
bar once: links stacked in a column and the name wrapped to four lines, and the numbers measured in
the build looked fine. **Version the asset URLs** (`styles.css?v=NN`, `app.js?v=NN`) on every push
and bump the number with the change, so a new page can never be dressed in an old stylesheet. Then
check the live page with a fresh URL, not a rebuild.

---

## 4. Rules that never change

- **No invented facts, reviews, ratings, hours, prices or photos.** No AI images of the business, no
  stock photos. Real assets from their own site and public pages only.
- **No AI slop:** no "Welcome to", no "we pride ourselves", no "in today's fast-paced world", no
  em dashes, no emoji headings, no self-moving carousels, no fake numbers.
- **Taste:** clean and flat. Hairline dividers, faint rules (`#e2d9cb` on paper), generous space,
  real type. No gradients, glass, shadows, icon fonts.
- **Contrast applies to text, not to separator lines.** A faint rule is a separator and may stay
  faint. A control's edge, like a button border, is not: it needs 3:1 if you darken anything.
- **Free only.** GitHub Pages, Cloudflare free tiers. No keys, no paid services, no tokens.
- **The sales email is never sent.** Draft it, put it in the repo and in the report, and stop there.
  If a price goes in it, the price is what the shop paid for its last site, and changes are free.
  Do not invent a number that the owner would flinch at saying out loud.

---

## 5. How to verify (do this every pass)

1. Rebuild and push, then load the **live** page with a fresh URL.
2. Measure, do not eyeball: bar height, link tap heights, page height, document scroll width at 360,
   320, 480, 560, 720, 1280; where each anchor lands after a click; the section marked at each scroll
   position.
3. Take before and after screenshots at 360px and 1280px of the thing you changed, and of the whole
   page if the change moved anything.
4. State the numbers in the report, and then the honest **still weak** list: what is wrong now that
   you did not fix, and what needs a fact only the owner has.
5. Add one line to `LOOP.md`.

## 6. Pass shape

Name one weakness and why it costs the shop money. Say what to change and what not to touch. Say
what to check and measure afterwards. Push. Log. Report the numbers and the screenshot paths.

---

## Day 1 done-list (2026-12-09, House of Pizza) - all completed, for reference

Hierarchy (menu heading largest, others stepping down); menu part headings lifted to 17-19px with a
hairline above; proof line in the hero from the dossier with the month checked; one plain "Pizza
prices" anchor from the first screen; section list with no half-finished rows and 44px taps; the
site menu bar; smooth scrolling, no underline, hover and current-section marking; the cache fix.

## What is left on every site, and needs the owner, not the code

- prices and hours confirmed by the business
- real photos of the food and the room
- a Google review quoted with the shop's own source
- the price to put in the pitch
