// Frame geometry: data from Scott's geometry sheets, plus a to-scale side-view
// drawing generated from the numbers. Add a model by adding an entry to GEO and
// a <div data-geo="name"> to its page.
(function () {
  var SIZES = ["XS", "S", "M", "L", "XL"];
  var GEO = {
    redd: {
      name: "Redd",
      wheelR: 622 / 2 + 50,            // 700c x 50mm
      hta: 71, rake: 50,
      cs: 424, drop: 71,
      // head tube bottom height above BB, from a ~395mm axle-to-crown gravel fork
      htBottomY: 71 + 395 * Math.sin(71 * Math.PI / 180),
      torso: ["21-22", "22-23", "23-24", "24-25", "25-26"],
      inseam: ["28.5-30", "30-31.5", "31.5-33", "33-34.5", "34.5-36"],
      stack: [520, 548, 564, 584, 612],
      reach: [380, 388, 400, 415, 430],
      sta: [76, 74.5, 73, 73, 73],
      stl: [410, 443, 442, 475, 545],
      standover: [721, 752, 779, 804, 828],
      crank: [165, 165, 170, 172.5, 175],
      dropper: [125, 125, 150, 150, 150],
      tire: "700c x 50mm"
    },
    anadromous: {
      name: "Anadromous",
      wheelR: 622 / 2 + 2.3 * 25.4,    // 29 x 2.3"
      hta: 69, rake: 60,
      cs: 429, drop: 71,
      // from the listed head tube lengths (M 145, L 166.5)
      htBottomY: 574 - 145 * Math.sin(69 * Math.PI / 180),
      torso: ["21-22", "22-23", "23-24", "24-25", "25-26"],
      inseam: ["28.5-30", "30-31.5", "31.5-33", "33-34.5", "34.5-36"],
      stack: [530, 558, 574, 594, 622],
      reach: [380, 388, 400, 415, 430],
      sta: [76, 74.5, 73, 73, 73],
      stl: [410, 443, 442, 475, 545],
      standover: [721, 752, 779, 804, 828],
      crank: [165, 165, 170, 172.5, 175],
      dropper: [125, 125, 150, 150, 150],
      tire: '29 x 2.3"'
    }
  };

  var rad = function (d) { return d * Math.PI / 180; };
  function trail(g) {
    return (g.wheelR * Math.cos(rad(g.hta)) - g.rake) / Math.sin(rad(g.hta));
  }
  function frame(g, i) {
    var a = rad(g.hta), s = rad(g.sta[i]);
    var ra = { x: -Math.sqrt(g.cs * g.cs - g.drop * g.drop), y: g.drop };
    var st = { x: -g.stl[i] * Math.cos(s), y: g.stl[i] * Math.sin(s) };
    var ht = { x: g.reach[i], y: g.stack[i] };
    var htl = (g.stack[i] - g.htBottomY) / Math.sin(a);
    var hb = { x: ht.x + htl * Math.cos(a), y: g.htBottomY };
    var fa = { x: ht.x + (g.stack[i] - g.drop) / Math.tan(a) + g.rake / Math.sin(a), y: g.drop };
    return { ra: ra, st: st, ht: ht, hb: hb, fa: fa, bb: { x: 0, y: 0 } };
  }
  var f1 = function (n) { return Math.round(n * 10) / 10; };

  document.querySelectorAll("[data-geo]").forEach(function (box) {
    var g = GEO[box.getAttribute("data-geo")];
    if (!g) return;
    var sel = 2;
    var fs = SIZES.map(function (_, i) { return frame(g, i); });
    var minX = Math.min.apply(null, fs.map(function (f) { return f.ra.x; })) - g.wheelR - 40;
    var maxX = Math.max.apply(null, fs.map(function (f) { return f.fa.x; })) + g.wheelR + 40;
    var maxY = Math.max.apply(null, g.stack) + 140;
    var minY = g.drop - g.wheelR - 30;
    var W = maxX - minX, H = maxY - minY;

    box.innerHTML =
      '<div class="geo-sizes" role="group" aria-label="Frame size">' +
      SIZES.map(function (s, i) { return '<button type="button" data-i="' + i + '">' + s + "</button>"; }).join("") +
      "</div>" +
      '<figure class="geo-draw"><svg viewBox="' + [minX, -maxY, W, H].join(" ") + '" role="img" aria-label="Side-view drawing of the ' + g.name + ' frame in all five sizes, with the selected size highlighted"></svg>' +
      "<figcaption>Drawn to scale from the numbers below, all five sizes overlaid. Tubes are drawn straight; the real frame is curved.</figcaption></figure>" +
      '<div class="scroll"><table class="cmp geo-table"><caption class="sr">' + g.name + " geometry by size</caption></table></div>";
    var svg = box.querySelector("svg"), table = box.querySelector("table");

    var P = function (p) { return p.x.toFixed(1) + "," + (-p.y).toFixed(1); };
    var line = function (a, b, c) { return '<line class="' + c + '" x1="' + a.x.toFixed(1) + '" y1="' + (-a.y).toFixed(1) + '" x2="' + b.x.toFixed(1) + '" y2="' + (-b.y).toFixed(1) + '"/>'; };
    function tubes(f, c) {
      return '<polyline class="' + c + '" points="' + [f.ra, f.bb, f.st, f.ra].map(P).join(" ") + '"/>' +
        '<polyline class="' + c + '" points="' + [f.st, f.ht, f.hb, f.bb].map(P).join(" ") + '"/>' +
        line(f.hb, f.fa, c + " fork");
    }
    function label(x, y, t, anchor, k) {
      return '<text x="' + x.toFixed(1) + '" y="' + (-y).toFixed(1) + '" text-anchor="' + (anchor || "middle") + '" style="font-size:' + (13 / k).toFixed(1) + 'px">' + t + "</text>";
    }

    function draw() {
      var k = svg.getBoundingClientRect().width / W || 1;
      var top0 = Math.max.apply(null, g.stack) + 60;
      var vbTop = top0 + 34 / k;
      svg.setAttribute("viewBox", [minX, -vbTop, W, vbTop - minY].join(" "));
      var small = svg.getBoundingClientRect().width < 520;
      var f = fs[sel], o = [];
      var gy = g.drop - g.wheelR;
      o.push(line({ x: minX + 20, y: gy }, { x: maxX - 20, y: gy }, "g-ground"));
      o.push('<circle class="g-wheel" cx="' + f.ra.x.toFixed(1) + '" cy="' + (-f.ra.y).toFixed(1) + '" r="' + g.wheelR.toFixed(1) + '"/>');
      o.push('<circle class="g-wheel" cx="' + f.fa.x.toFixed(1) + '" cy="' + (-f.fa.y).toFixed(1) + '" r="' + g.wheelR.toFixed(1) + '"/>');
      fs.forEach(function (ff, i) { if (i !== sel) o.push(tubes(ff, "g-ghost")); });
      o.push(tubes(f, "g-tube"));
      // dimensions
      var top = Math.max.apply(null, g.stack) + 60;
      o.push(line({ x: 0, y: 0 }, { x: 0, y: top }, "g-ext"));
      o.push(line({ x: f.ht.x, y: f.ht.y }, { x: f.ht.x, y: top }, "g-ext"));
      o.push(line({ x: 0, y: top }, { x: f.ht.x, y: top }, "g-dim"));
      o.push(label(f.ht.x / 2, top + 14 / k, "Reach " + g.reach[sel], "middle", k));
      o.push(line({ x: f.ht.x, y: 0 }, { x: f.ht.x, y: f.ht.y }, "g-dim"));
      o.push(label(f.ht.x - 10 / k, f.ht.y * 0.55, "Stack " + g.stack[sel], "end", k));
      if (!small) {
        o.push(label(f.hb.x + 18 / k, (f.ht.y + f.hb.y) / 2, "Head " + g.hta + "°", "start", k));
        o.push(label(f.st.x - 12 / k, f.st.y * 0.55, "Seat " + g.sta[sel] + "°", "end", k));
        o.push(label(f.ra.x / 2, -30 / k, "Chainstay " + g.cs, "middle", k));
        o.push(label(10 / k, -22 / k, "BB drop " + g.drop, "start", k));
      }
      o.push('<circle class="g-bb" cx="0" cy="0" r="' + (5 / k).toFixed(1) + '"/>');
      svg.innerHTML = o.join("");
      box.querySelectorAll(".geo-sizes button").forEach(function (b, i) { b.setAttribute("aria-pressed", i === sel ? "true" : "false"); });
      table.querySelectorAll("[data-c]").forEach(function (c) { c.classList.toggle("on", +c.getAttribute("data-c") === sel); });
    }

    var rows = [
      ["Fits inseam (in)", g.inseam], ["Fits torso (in)", g.torso],
      ["Reach", g.reach], ["Stack", g.stack],
      ["Head tube angle", SIZES.map(function () { return g.hta + "°"; })],
      ["Seat tube angle", g.sta.map(function (v) { return v + "°"; })],
      ["Seat tube length", g.stl],
      ["Chainstay", SIZES.map(function () { return g.cs; })],
      ["BB drop", SIZES.map(function () { return g.drop; })],
      ["Fork rake", SIZES.map(function () { return g.rake; })],
      ["Trail, " + g.tire, SIZES.map(function () { return Math.round(trail(g)); })],
      ["Standover", g.standover],
      ["Crank length", g.crank],
      ["Dropper travel", g.dropper]
    ];
    table.insertAdjacentHTML("beforeend",
      "<thead><tr><td></td>" + SIZES.map(function (s, i) { return '<th scope="col" data-c="' + i + '">' + s + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) {
        return '<tr><th scope="row" class="label">' + r[0] + "</th>" + r[1].map(function (v, i) { return '<td data-c="' + i + '">' + v + "</td>"; }).join("") + "</tr>";
      }).join("") + "</tbody>");
    box.insertAdjacentHTML("beforeend", '<p class="muted small">Lengths in millimeters unless noted. Trail is calculated from the head angle, fork rake and tire size.</p>');

    box.querySelector(".geo-sizes").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      sel = +b.getAttribute("data-i"); draw();
    });
    table.addEventListener("click", function (e) {
      var c = e.target.closest("[data-c]"); if (!c) return;
      sel = +c.getAttribute("data-c"); draw();
    });
    draw();
    if (window.ResizeObserver) { var ro = new ResizeObserver(draw); ro.observe(svg); }
  });
})();
