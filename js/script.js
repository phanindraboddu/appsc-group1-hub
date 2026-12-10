// APPSC Group 1 Hub: shared behaviour for every page.
(function () {
  "use strict";
  var KEY = "appsc-g1-done";

  function loadDone() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function saveDone(d) {
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* storage blocked */ }
  }

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Root of the site, worked out from the stylesheet link
  var css = document.querySelector('link[href$="css/style.css"]');
  var root = css ? css.getAttribute("href").replace(/css\/style\.css$/, "") : "";

  // "Mark as done" on topic pages
  var done = loadDone();
  var btn = document.querySelector(".done-toggle");
  if (btn) {
    var id = btn.getAttribute("data-topic");
    var paint = function () {
      btn.classList.toggle("is-done", !!done[id]);
      btn.textContent = done[id] ? "✓ Done — click to undo" : "Mark as done";
    };
    paint();
    btn.addEventListener("click", function () {
      done = loadDone();
      if (done[id]) { delete done[id]; } else { done[id] = Date.now(); }
      saveDone(done);
      paint();
    });
  }

  // Progress on subject roadmaps and home page cards
  var items = document.querySelectorAll(".topic-list li");
  if (items.length) {
    var count = 0, total = 0;
    items.forEach(function (li) {
      var a = li.querySelector('a[href*="topics/"]');
      if (!a) return;
      total++;
      var key = a.getAttribute("href").replace(/^(\.\.\/)+/, "");
      if (done[key]) { li.classList.add("is-done"); count++; }
    });
    var list = document.querySelector(".topic-list");
    if (total && list) {
      var box = document.createElement("div");
      box.innerHTML = '<div class="progress-label">Your progress: ' + count + " of " + total +
        ' topics done</div><div class="progress"><span style="width:' + Math.round(100 * count / total) + '%"></span></div>';
      list.parentNode.insertBefore(box, list);
    }
  }
  document.querySelectorAll("[data-progress-subject]").forEach(function (el) {
    var subj = el.getAttribute("data-progress-subject");
    var n = Object.keys(done).filter(function (k) { return k.indexOf("topics/" + subj + "/") === 0; }).length;
    if (n) el.textContent = n + " topic" + (n > 1 ? "s" : "") + " done";
  });


  // Countdown: <strong data-countdown="YYYY-MM-DD">
  document.querySelectorAll("[data-countdown]").forEach(function (el) {
    var t = new Date(el.getAttribute("data-countdown") + "T09:30:00+05:30");
    var d = Math.ceil((t - new Date()) / 86400000);
    el.textContent = d > 0 ? d : "Exam day passed";
  });

  // Site search (search.html)
  var input = document.getElementById("site-search");
  if (input) {
    var out = document.getElementById("search-results");
    var index = null;
    var run = function () {
      var q = input.value.trim().toLowerCase();
      if (!index || q.length < 2) { out.innerHTML = ""; return; }
      var terms = q.split(/\s+/);
      var hits = index.filter(function (p) {
        var hay = (p.t + " " + p.s + " " + p.k).toLowerCase();
        return terms.every(function (t) { return hay.indexOf(t) !== -1; });
      }).slice(0, 40);
      out.innerHTML = hits.length ? hits.map(function (p) {
        return '<li><a href="' + root + p.u + '">' + p.t + '</a><br><span class="muted">' + p.s + "</span></li>";
      }).join("") : '<li class="muted">No pages match. Try a shorter word.</li>';
    };
    fetch(root + "js/search-index.json").then(function (r) { return r.json(); }).then(function (d) {
      index = d;
      var q = new URLSearchParams(location.search).get("q");
      if (q) input.value = q;
      run();
    }).catch(function () {
      out.innerHTML = '<li class="muted">Search needs the site to be opened through a web server (for example GitHub Pages), not as a local file.</li>';
    });
    input.addEventListener("input", run);
  }

  // Practice quizzes: <div class="quiz-q" data-answer="b"> with radio inputs
  var qs = document.querySelectorAll(".quiz-q");
  if (qs.length) {
    var score = document.querySelector(".quiz-score");
    var right = 0, attempted = 0;
    var update = function () {
      if (score) score.textContent = "Score: " + right + " / " + attempted + " attempted (" + qs.length + " questions)";
    };
    qs.forEach(function (q) {
      var ans = q.getAttribute("data-answer");
      q.querySelectorAll("input[type=radio]").forEach(function (r) {
        r.addEventListener("change", function () {
          if (q.classList.contains("answered")) return;
          q.classList.add("answered");
          attempted++;
          if (r.value === ans) right++;
          q.querySelectorAll("label").forEach(function (l) {
            var v = l.querySelector("input").value;
            if (v === ans) l.classList.add("correct");
            else if (v === r.value) l.classList.add("wrong");
            l.querySelector("input").disabled = true;
          });
          update();
        });
      });
    });
    update();
  }
})();
