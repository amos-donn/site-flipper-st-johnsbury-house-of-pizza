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
