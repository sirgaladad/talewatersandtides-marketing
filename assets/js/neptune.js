/* /neptune/ — entry page interactions. No dependencies.
   Every number drawn here also sits in the page's HTML tables, so the page reads
   the same with scripts off. Figures and their sources: README "Facts used on the site". */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- the name wink: PocketFish[In]Guide ---- */
  var wink = document.getElementById('np-in');
  if (wink) {
    wink.addEventListener('click', function () {
      var on = wink.getAttribute('aria-pressed') !== 'true';
      wink.setAttribute('aria-pressed', String(on));
      wink.setAttribute('aria-label', on ? 'In stands for Intelligence. Tap to shorten' : 'Show what the In stands for');
    });
  }

  /* ---- the build cycle: six steps as tabs ---- */
  var tabs = [].slice.call(document.querySelectorAll('.np-step'));
  function selectTab(i, focus) {
    tabs.forEach(function (t, n) {
      var on = n === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(i, false); });
    t.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); selectTab((i + 1) % tabs.length, true); }
      if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); selectTab((i + tabs.length - 1) % tabs.length, true); }
      if (k === 'Home') { e.preventDefault(); selectTab(0, true); }
      if (k === 'End') { e.preventDefault(); selectTab(tabs.length - 1, true); }
    });
  });
  // One lap of light around the steps when the cycle first scrolls into view.
  var cycle = document.querySelector('.np-cycle');
  if (cycle && !reduce && 'IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { cycle.classList.add('is-lap'); seen.disconnect(); } });
    }, { threshold: 0.4 });
    seen.observe(cycle);
  }

  /* ---- the tide chart ---- */
  var CHARTS = {
    reach: {
      title: 'U.S. visitors per month, 2026',
      kpi: ['13x', 'U.S. visitors: 63 in September, 843 for November 1 to 23'],
      story: 'Growth began with in-person selling on October 21.',
      rows: [['Sep', 63], ['Oct', 425], ['Nov 1 to 23', 843]]
    },
    leads: {
      title: 'Local business listings, October 19 to November 24',
      kpi: ['22%', 'of people who opened a listing tapped to call, book or visit'],
      story: 'A listing works like an ad with a measured result.',
      rows: [['Seen', 2566], ['Opened', 334], ['Call, book or visit', 73]]
    },
    output: {
      title: 'Updates shipped per month, 2026',
      kpi: ['1,212', 'updates shipped by one person with AI since February'],
      story: 'Two surges: accounts in June, clubs in October.',
      rows: [['Feb', 65], ['Mar', 36], ['Apr', 10], ['May', 24], ['Jun', 327], ['Jul', 111], ['Aug', 11], ['Sep', 8], ['Oct', 562], ['Nov', 58]]
    }
  };
  var chart = document.getElementById('np-chart');
  var chartTitle = document.getElementById('np-chart-title');
  var chartStory = document.getElementById('np-chart-story');
  var chartSeen = false;
  var current = 'reach';
  var chartKpi = document.getElementById('np-chart-kpi');

  function fmt(n) { return n.toLocaleString('en-US'); }

  function draw(key) {
    var c = CHARTS[key];
    if (!chart || !c) return;
    current = key;
    var max = Math.max.apply(null, c.rows.map(function (r) { return r[1]; }));
    chart.textContent = '';
    c.rows.forEach(function (r) {
      var bar = document.createElement('div');
      bar.className = 'np-bar' + (r[1] === max ? ' is-peak' : '');
      var v = document.createElement('span'); v.className = 'np-bar-v'; v.textContent = fmt(r[1]);
      var f = document.createElement('span'); f.className = 'np-bar-fill';
      f.setAttribute('data-h', String(Math.max(1.5, (r[1] / max) * 82)));
      var l = document.createElement('span'); l.className = 'np-bar-l'; l.textContent = r[0];
      bar.appendChild(v); bar.appendChild(f); bar.appendChild(l);
      chart.appendChild(bar);
    });
    if (chartTitle) chartTitle.textContent = c.title;
    if (chartStory) chartStory.textContent = c.story;
    if (chartKpi) {
      chartKpi.textContent = '';
      var k = document.createElement('b'); k.textContent = c.kpi[0];
      chartKpi.appendChild(k); chartKpi.appendChild(document.createTextNode(c.kpi[1]));
    }
    if (chartSeen) grow();
  }
  function grow() {
    var fills = chart.querySelectorAll('.np-bar-fill');
    var set = function () { [].forEach.call(fills, function (f) { f.style.height = f.getAttribute('data-h') + '%'; }); };
    if (reduce) set(); else requestAnimationFrame(function () { requestAnimationFrame(set); });
  }
  [].forEach.call(document.querySelectorAll('.np-tog'), function (b) {
    b.addEventListener('click', function () {
      [].forEach.call(document.querySelectorAll('.np-tog'), function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      draw(b.getAttribute('data-chart'));
    });
  });
  draw(current);

  /* ---- picture stages: chips swap the scene and its caption ---- */
  [].forEach.call(document.querySelectorAll('[data-pick]'), function (stage) {
    var img = stage.querySelector('[data-pick-img]');
    var cap = stage.querySelector('[data-pick-cap]');
    var chips = [].slice.call(stage.querySelectorAll('.np-chip'));
    chips.forEach(function (chip) {
      // Warm the next image so the swap does not flash.
      chip.addEventListener('pointerenter', function () { new Image().src = chip.getAttribute('data-src'); }, { once: true });
      chip.addEventListener('click', function () {
        chips.forEach(function (o) { o.setAttribute('aria-pressed', String(o === chip)); });
        var apply = function () {
          img.src = chip.getAttribute('data-src');
          img.alt = chip.getAttribute('data-alt');
          img.classList.remove('is-swap');
        };
        if (cap) cap.textContent = chip.getAttribute('data-cap');
        if (reduce) { apply(); return; }
        img.classList.add('is-swap');
        setTimeout(apply, 220);
      });
    });
  });

  /* ---- flip cards ---- */
  [].forEach.call(document.querySelectorAll('.np-flip'), function (card) {
    card.addEventListener('click', function () {
      card.setAttribute('aria-pressed', String(card.getAttribute('aria-pressed') !== 'true'));
    });
  });

  /* ---- printing: the page doubles as the entry PDF, so open the tables first ---- */
  window.addEventListener('beforeprint', function () {
    [].forEach.call(document.querySelectorAll('details.np-table'), function (d) { d.open = true; });
    // Bars are sized on scroll; size them now, without the transition, so a PDF made from the top still shows them.
    [waits, cost].forEach(function (el) {
      if (!el) return;
      [].forEach.call(el.querySelectorAll('i[data-w]'), function (i) { i.style.transition = 'none'; });
      showBars(el);
    });
  });

  /* ---- reveal on scroll: chart bars and the 2018 / 2019 wait bars ---- */
  var waits = document.getElementById('np-waits');
  var cost = document.getElementById('np-cost');
  function showBars(el) {
    [].forEach.call(el.querySelectorAll('i[data-w]'), function (i) { i.style.width = i.getAttribute('data-w') + '%'; });
  }
  function showWaits() { if (waits) showBars(waits); }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        if (e.target === chart) { chartSeen = true; grow(); }
        if (e.target === waits || e.target === cost) showBars(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.25 });
    if (chart) io.observe(chart);
    if (waits) io.observe(waits);
    if (cost) io.observe(cost);
  } else {
    chartSeen = true; if (chart) grow();
    if (waits) showWaits();
    if (cost) showBars(cost);
  }
})();
