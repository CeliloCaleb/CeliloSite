// Frame geometry: data from Scott's geometry sheets, plus a to-scale side-view
// drawing generated from the numbers. Add a model by adding an entry to GEO and
// a <div data-geo="name"> to its page.
(function () {
  var SIZES = ["XS", "S", "M", "L", "XL"];
  var GEO = {
    redd: {
      name: "Redd",
      wheelR: 622 / 2 + 50, tire: 50,  // 700c x 50mm
      hta: 71, rake: 50,
      cs: 424, drop: 71,
      torso: ["21-22", "22-23", "23-24", "24-25", "25-26"],
      inseam: ["28.5-30", "30-31.5", "31.5-33", "33-34.5", "34.5-36"],
      stack: [530, 558, 574, 594, 622],
      reach: [380, 388, 400, 415, 430],
      htLen: [107, 135, 150, 170, 195],
      sta: [75.5, 74.5, 73, 73, 73],
      stl: [365, 443, 455, 475, 500],
      frontCenter: [595, 603, 620, 642, 667],
      standover: [726, 752, 763, 804, 842],
      crank: [165, 165, 170, 172.5, 175],
      dropper: [125, 125, 150, 150, 150],
      trail: [["Trail, 45mm tire", 72], ["Trail, 50mm tire", 74]]
    },
    anadromous: {
      name: "Anadromous",
      wheelR: 622 / 2 + 2.3 * 25.4, tire: 2.3 * 25.4,  // 29 x 2.3"
      hta: 69, rake: 60,
      cs: 429, drop: 71,
      torso: ["21-22", "22-23", "23-24", "24-25", "25-26"],
      inseam: ["28.5-30", "30-31.5", "31.5-33", "33-34.5", "34.5-36"],
      stack: [530, 558, 574, 594, 622],
      reach: [380, 388, 400, 415, 430],
      htLen: [107, 117, 134, 165, 185],
      sta: [75.5, 74.5, 73, 73, 73],
      stl: [369, 404, 407, 438, 475],
      standover: [729, 766, 776, 798, 822],
      crank: [165, 165, 170, 172.5, 175],
      dropper: [125, 125, 150, 150, 150],
      trail: [['Trail, 2.3" tire', 80]]
    }
  };

  var rad = function (d) { return d * Math.PI / 180; };
  function frame(g, i) {
    var a = rad(g.hta), s = rad(g.sta[i]);
    var ra = { x: -Math.sqrt(g.cs * g.cs - g.drop * g.drop), y: g.drop };
    var st = { x: -g.stl[i] * Math.cos(s), y: g.stl[i] * Math.sin(s) };
    var ht = { x: g.reach[i], y: g.stack[i] };
    var htl = g.htLen[i];
    var hb = { x: ht.x + htl * Math.cos(a), y: ht.y - htl * Math.sin(a) };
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
      '<figure class="geo-draw"><svg viewBox="' + [minX, -maxY, W, H].join(" ") + '" role="img" aria-label="Side-view drawing of the ' + g.name + ' frame with reach, stack, angles, chainstay and BB drop marked for the selected size"></svg>' +
      '<dl class="geo-key" aria-live="polite"></dl></figure>' +
      '<div class="scroll"><table class="cmp geo-table"><caption class="sr">' + g.name + " geometry by size</caption></table></div>";
    var svg = box.querySelector("svg"), table = box.querySelector("table"), key = box.querySelector(".geo-key");

    var P = function (p) { return p.x.toFixed(1) + "," + (-p.y).toFixed(1); };
    var add = function (a, b, t) { return { x: a.x + b.x * t, y: a.y + b.y * t }; };
    var line = function (a, b, c) { return '<line class="' + c + '" x1="' + a.x.toFixed(1) + '" y1="' + (-a.y).toFixed(1) + '" x2="' + b.x.toFixed(1) + '" y2="' + (-b.y).toFixed(1) + '"/>'; };
    // Organic side view of the selected size: tapered, gently curved tubes that
    // merge at rounded joints, like the molded monocoque. Widths are in mm.
    function tube(a, b, wa, wb, bow) {
      var dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
      var n = { x: -dy / L, y: dx / L };
      var c = { x: (a.x + b.x) / 2 + n.x * bow, y: (a.y + b.y) / 2 + n.y * bow };
      var off = function (p, w) { return { x: p.x + n.x * w, y: p.y + n.y * w }; };
      var wc = (wa + wb) / 4;
      return "M" + P(off(a, wa / 2)) + " Q" + P(off(c, wc)) + " " + P(off(b, wb / 2)) +
        " L" + P(off(b, -wb / 2)) + " Q" + P(off(c, -wc)) + " " + P(off(a, -wa / 2)) + " Z";
    }
    function dot(p, r) {
      return "M" + (p.x - r).toFixed(1) + "," + (-p.y).toFixed(1) + " a" + r + "," + r + " 0 1,0 " + 2 * r + ",0 a" + r + "," + r + " 0 1,0 " + -2 * r + ",0 Z";
    }
    function organic(f) {
      var crown = { x: f.hb.x + 18 * Math.cos(rad(g.hta)), y: f.hb.y - 18 * Math.sin(rad(g.hta)) };
      var d = [
        tube(f.bb, f.ra, 30, 18, 0),          // chainstay
        tube(f.st, f.ra, 26, 16, 10),         // seatstay
        tube(f.bb, f.st, 44, 36, 0),          // seat tube
        tube(f.st, f.ht, 40, 46, -8),         // top tube
        tube(f.bb, f.hb, 62, 52, 18),         // down tube
        tube(f.ht, f.hb, 54, 60, 0),          // head tube
        tube(crown, f.fa, 40, 18, -6),        // fork
        dot(f.bb, 34), dot(f.ra, 15), dot(f.st, 22), dot(f.ht, 27), dot(f.hb, 30), dot(f.fa, 11)
      ];
      // Group opacity (in the CSS) keeps overlapping tubes from darkening.
      return '<g class="g-frame">' + d.map(function (x) { return '<path d="' + x + '"/>'; }).join("") + "</g>";
    }
    function wheel(c) {
      var tw = g.tire, r = g.wheelR;
      return '<circle class="g-tire" cx="' + c.x.toFixed(1) + '" cy="' + (-c.y).toFixed(1) + '" r="' + (r - tw / 2).toFixed(1) + '" style="stroke-width:' + tw + '"/>' +
        '<circle class="g-rim" cx="' + c.x.toFixed(1) + '" cy="' + (-c.y).toFixed(1) + '" r="' + (r - tw).toFixed(1) + '"/>' +
        '<circle class="g-hub" cx="' + c.x.toFixed(1) + '" cy="' + (-c.y).toFixed(1) + '" r="14"/>';
    }

    function draw() {
      var px = svg.getBoundingClientRect().width;
      var small = px < 560;
      var fsN = small ? 11 : 13, fsV = small ? 12.5 : 15;
      // Size the drawing for the largest frame so switching sizes doesn't jump.
      var hi = Math.max.apply(null, g.stack), f = fs[sel], i = sel;
      var gy = g.drop - g.wheelR;
      var k0 = px / W || 1;
      var gap = 34 / k0;                        // distance of a dimension line from what it measures
      var topY = hi + gap + 8 / k0, fcY = gy - gap;
      var vbTop = topY + (fsV + 12) / k0, vbBot = (g.frontCenter ? fcY - (fsV + 14) / k0 : gy - 14 / k0);
      svg.setAttribute("viewBox", [minX, -vbTop, W, vbTop - vbBot].join(" "));
      var k = px / W || 1, u = function (n) { return n / k; };

      function label(p, name, val, anchor, rot, dy) {
        var tr = rot ? ' transform="rotate(' + (-rot).toFixed(1) + " " + p.x.toFixed(1) + " " + (-p.y).toFixed(1) + ')"' : "";
        return '<text class="g-lab" x="' + p.x.toFixed(1) + '" y="' + (-p.y).toFixed(1) + '" dy="' + (dy || 0) + 'em" text-anchor="' + (anchor || "middle") + '"' + tr + '>' +
          '<tspan class="g-n" style="font-size:' + u(fsN).toFixed(1) + 'px">' + name + '</tspan>' +
          '<tspan class="g-v" style="font-size:' + u(fsV).toFixed(1) + 'px" dx="' + u(5).toFixed(1) + '">' + val + "</tspan></text>";
      }
      // Dimension line from a to b with small end ticks.
      function dim(a, b) {
        var dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
        var t = { x: (dx / L + -dy / L) * u(3.5), y: (dy / L + dx / L) * u(3.5) };
        var tick = function (p) { return line({ x: p.x - t.x, y: p.y - t.y }, { x: p.x + t.x, y: p.y + t.y }, "g-dim"); };
        return line(a, b, "g-dim") + tick(a) + tick(b);
      }
      function arc(c, r, a0, a1) {
        var p0 = { x: c.x + r * Math.cos(rad(a0)), y: c.y + r * Math.sin(rad(a0)) };
        var p1 = { x: c.x + r * Math.cos(rad(a1)), y: c.y + r * Math.sin(rad(a1)) };
        return '<path class="g-dim" d="M' + P(p0) + " A" + r.toFixed(1) + "," + r.toFixed(1) + " 0 0," + (a1 > a0 ? 0 : 1) + " " + P(p1) + '"/>';
      }

      var o = [];
      o.push(line({ x: minX + 20, y: gy }, { x: maxX - 20, y: gy }, "g-ground"));
      o.push(wheel(f.ra), wheel(f.fa));
      o.push(line({ x: f.ra.x, y: g.drop }, { x: f.fa.x, y: g.drop }, "g-ext"));   // axle line
      o.push(organic(f));

      // Reach (top) and stack (vertical at the head tube top)
      o.push(line(f.bb, { x: 0, y: topY + u(6) }, "g-ext"), line(f.ht, { x: f.ht.x, y: topY + u(6) }, "g-ext"));
      o.push(dim({ x: 0, y: topY }, { x: f.ht.x, y: topY }));
      o.push(label({ x: f.ht.x / 2, y: topY + u(9) }, "Reach", g.reach[i]));
      o.push(line({ x: u(10), y: 0 }, { x: f.ht.x + u(6), y: 0 }, "g-ext"));
      o.push(dim({ x: f.ht.x, y: 0 }, { x: f.ht.x, y: f.ht.y - u(4) }));
      o.push(label({ x: f.ht.x + u(9), y: f.ht.y * 0.42 }, "Stack", g.stack[i], "start", 0, 0.35));

      // Head angle: arc in front of the head tube top, between level and the steering axis
      var hr = u(small ? 34 : 44);
      o.push(line(f.ht, { x: f.ht.x + hr + u(10), y: f.ht.y }, "g-ext"));
      o.push(arc(f.ht, hr, 0, -g.hta));
      o.push(label({ x: f.ht.x + hr + u(8), y: f.ht.y - hr * 0.55 }, small ? "HA" : "Head", g.hta + "°", "start", 0, 0.35));

      // Seat angle: arc behind the bottom bracket, between level and the seat tube
      var sr = u(small ? 40 : 52);
      o.push(line(f.bb, { x: -sr - u(10), y: 0 }, "g-ext"));
      o.push(arc(f.bb, sr, 180, 180 - g.sta[i]));
      o.push(label({ x: -sr - u(8), y: sr * 0.5 }, small ? "SA" : "Seat", g.sta[i] + "°", "end", 0, 0.35));

      // Chainstay: along the stay, below it
      var cl = Math.hypot(f.ra.x, f.ra.y), cn = { x: f.ra.y / cl, y: -f.ra.x / cl };   // unit normal, pointing down
      cn = { x: -cn.x, y: -cn.y };
      if (cn.y > 0) cn = { x: -cn.x, y: -cn.y };
      var c0 = add(f.bb, cn, u(22)), c1 = add(f.ra, cn, u(22));
      o.push(line(add(f.bb, cn, u(8)), add(f.bb, cn, u(28)), "g-ext"), line(add(f.ra, cn, u(8)), add(f.ra, cn, u(28)), "g-ext"));
      o.push(dim(c0, c1));
      var ca = Math.atan2(f.ra.y, -f.ra.x) * 180 / Math.PI;
      o.push(label(add({ x: f.ra.x / 2, y: f.ra.y / 2 }, cn, u(30)), small ? "CS" : "Chainstay", g.cs, "middle", -ca, 0.35));

      // BB drop: between the axle line and the bottom bracket, just ahead of it
      var dx = Math.min(f.fa.x - g.wheelR - u(18), u(small ? 30 : 46));
      o.push(dim({ x: dx, y: 0 }, { x: dx, y: g.drop }));
      o.push(label({ x: dx + u(7), y: -u(13) }, small ? "Drop" : "BB drop", g.drop, "start", 0, 0.35));

      // Front center, under the ground line (only where the sheet gives it)
      if (g.frontCenter) {
        o.push(line({ x: 0, y: -u(10) }, { x: 0, y: fcY - u(6) }, "g-ext"), line({ x: f.fa.x, y: f.fa.y - g.wheelR - u(4) }, { x: f.fa.x, y: fcY - u(6) }, "g-ext"));
        o.push(dim({ x: 0, y: fcY }, { x: f.fa.x, y: fcY }));
        o.push(label({ x: f.fa.x / 2, y: fcY - u(9) }, "Front center", g.frontCenter[i], "middle", 0, 0.8));
      }
      o.push('<circle class="g-bb" cx="0" cy="0" r="' + u(3.5).toFixed(1) + '"/>');
      svg.innerHTML = o.join("");

      key.innerHTML = keyRows.map(function (r) {
        return "<div><dt>" + r[0] + "</dt><dd>" + r[1][i] + "</dd></div>";
      }).join("");
      box.querySelectorAll(".geo-sizes button").forEach(function (b, j) { b.setAttribute("aria-pressed", j === sel ? "true" : "false"); });
      table.querySelectorAll("[data-c]").forEach(function (c) { c.classList.toggle("on", +c.getAttribute("data-c") === sel); });
    }

    var same = function (v) { return SIZES.map(function () { return v; }); };
    var mm = function (a) { return a.map(function (v) { return v + '<small>mm</small>'; }); };
    var keyRows = [
      ["Reach", mm(g.reach)], ["Stack", mm(g.stack)],
      ["Head angle", same(g.hta + "°")], ["Seat angle", g.sta.map(function (v) { return v + "°"; })],
      ["Chainstay", mm(same(g.cs))], ["BB drop", mm(same(g.drop))]
    ];
    if (g.frontCenter) keyRows.push(["Front center", mm(g.frontCenter)]);
    keyRows.push(["Head tube", mm(g.htLen)], ["Standover", mm(g.standover)]);
    var RIDER = ["5'2\"-5'5\"", "5'5\"-5'8\"", "5'8\"-6'0\"", "6'0\"-6'3\"", "6'3\"-6'6\""];
    var rows = [
      ["Rider height", RIDER], ["Fits inseam (in)", g.inseam], ["Fits torso (in)", g.torso],
      ["Reach", g.reach], ["Stack", g.stack],
      ["Head tube length", g.htLen],
      ["Head tube angle", same(g.hta + "°")],
      ["Seat tube angle", g.sta.map(function (v) { return v + "°"; })],
      ["Seat tube length", g.stl],
      ["Chainstay", same(g.cs)],
      ["BB drop", same(g.drop)]
    ];
    if (g.frontCenter) rows.push(["Front center", g.frontCenter]);
    rows.push(["Fork rake", same(g.rake)]);
    g.trail.forEach(function (t) { rows.push([t[0], same(t[1])]); });
    rows.push(["Standover", g.standover], ["Crank length", g.crank], ["Dropper travel", g.dropper]);
    table.insertAdjacentHTML("beforeend",
      "<thead><tr><td></td>" + SIZES.map(function (s, i) { return '<th scope="col" data-c="' + i + '">' + s + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) {
        return '<tr><th scope="row" class="label">' + r[0] + "</th>" + r[1].map(function (v, i) { return '<td data-c="' + i + '">' + String(v).replace(/(\d"?)-(?=\d)/, "$1-<wbr>") + "</td>"; }).join("") + "</tr>";
      }).join("") + "</tbody>");
    box.insertAdjacentHTML("beforeend", '<p class="muted small">Lengths in millimeters unless noted.</p>');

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
