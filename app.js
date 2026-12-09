(function () {
  var hours = {
    0: [10, 20],
    1: [10, 20],
    3: [10, 20],
    4: [10, 20],
    5: [10, 21],
    6: [10, 20]
  };
  var names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  var el = document.getElementById("status");
  if (!el) return;

  // The markup already holds the plain hours. Keep them as the fallback.
  var fallback = el.textContent;

  function label(h) {
    var suffix = h >= 12 ? "pm" : "am";
    var hour = h % 12;
    if (hour === 0) hour = 12;
    return hour + suffix;
  }

  // Read the day and the time in the shop's own zone, never the visitor's.
  var today, minutes;
  try {
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).formatToParts(new Date());
    var get = function (t) {
      for (var i = 0; i < parts.length; i++) if (parts[i].type === t) return parts[i].value;
      return "";
    };
    var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    today = map[get("weekday")];
    minutes = parseInt(get("hour"), 10) * 60 + parseInt(get("minute"), 10);
  } catch (e) {
    today = undefined;
  }

  if (typeof today !== "number" || isNaN(minutes)) {
    el.textContent = fallback;
    return;
  }

  var row = document.querySelector('.hours tr[data-day="' + today + '"]');
  if (row) row.setAttribute("data-today", "");

  var span = hours[today];
  var text;

  if (span && minutes >= span[0] * 60 && minutes < span[1] * 60) {
    text = "Open now. Kitchen closes at " + label(span[1]) + ".";
    el.className = "status open";
  } else {
    var nextDay = today;
    var next = null;
    for (var i = 1; i <= 7; i++) {
      var d = (today + i) % 7;
      if (hours[d]) {
        nextDay = d;
        next = hours[d];
        break;
      }
    }
    if (span && minutes < span[0] * 60) {
      text = "Closed right now. Opens today at " + label(span[0]) + ".";
    } else if (next) {
      text = "Closed now. Opens " + names[nextDay] + " at " + label(next[0]) + ".";
    } else {
      text = "Closed now.";
    }
    el.className = "status shut";
  }

  el.textContent = text;
})();

// Mark the bar link for the section you are in. Without scripts the links are
// plain anchors and none of them is marked.
(function () {
  var nav = document.querySelector(".topnav");
  if (!nav) return;

  var bar = document.querySelector(".topbar");
  var links = nav.querySelectorAll("a[href^='#']");
  var items = [];
  var i;

  // Each link is judged by the whole section it points into, so "Hours" is
  // marked for the whole of Find us, where the hours block lives.
  for (i = 0; i < links.length; i++) {
    var el = document.getElementById(links[i].getAttribute("href").slice(1));
    var section = el && el.closest ? el.closest("section") : null;
    if (section) items.push({ link: links[i], section: section });
  }
  if (!items.length) return;

  // Sort by document order, so the last section above the line is the one on
  // screen whatever order the links sit in.
  items.sort(function (a, b) {
    return a.section.compareDocumentPosition(b.section) & 4 ? -1 : 1;
  });

  var current = null;

  function onScreen() {
    var line = (bar ? bar.getBoundingClientRect().height : 0) + 32;
    var doc = document.documentElement;
    var atEnd =
      window.innerHeight + (window.pageYOffset || doc.scrollTop) >=
      Math.max(doc.scrollHeight, document.body.scrollHeight) - 2;
    var found = null;
    for (var n = 0; n < items.length; n++) {
      if (items[n].section.getBoundingClientRect().top <= line) found = items[n];
    }
    // At the bottom of the page the last section is the one being read.
    if (atEnd) found = items[items.length - 1];
    return found;
  }

  function mark() {
    var found = onScreen();
    if (found === current) return;
    if (current) current.link.removeAttribute("aria-current");
    if (found) found.link.setAttribute("aria-current", "true");
    current = found;
  }

  var queued = false;
  function later() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      mark();
    });
  }

  mark();
  window.addEventListener("scroll", later, { passive: true });
  window.addEventListener("resize", later);
  window.addEventListener("load", later);
  window.addEventListener("pageshow", later);
})();
