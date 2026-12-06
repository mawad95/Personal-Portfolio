/* Animated particle background */
(function () {
  var c = document.getElementById("bg");
  var x = c.getContext("2d");
  var w, h, raf;
  var m = { x: -999, y: -999 };
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function size() { w = c.width = innerWidth; h = c.height = innerHeight; }
  size();

  var N = innerWidth < 700 ? 36 : 80;
  var P = Array.from({ length: N }, function () {
    return { x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 };
  });

  function draw() {
    x.clearRect(0, 0, w, h);
    P.forEach(function (p) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      x.fillStyle = "rgba(0,229,255,.8)";
      x.fillRect(p.x, p.y, 1.8, 1.8);
    });
    for (var i = 0; i < N; i++) {
      for (var j = i + 1; j < N; j++) {
        var a = P[i], b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) {
          x.strokeStyle = "rgba(139,92,246," + (1 - d / 130) * 0.35 + ")";
          x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
        }
      }
    }
    P.forEach(function (p) {
      var d = Math.hypot(p.x - m.x, p.y - m.y);
      if (d < 160) {
        x.strokeStyle = "rgba(0,229,255," + (1 - d / 160) * 0.5 + ")";
        x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(m.x, m.y); x.stroke();
      }
    });
    if (!still) raf = requestAnimationFrame(draw);
  }
  draw();

  addEventListener("resize", size);
  addEventListener("pointermove", function (e) { m = { x: e.clientX, y: e.clientY }; });
})();

/* Scroll reveal */
(function () {
  var els = document.querySelectorAll(".card,.stats>div,h2");
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(function (e) { e.classList.add("rv"); io.observe(e); });
})();

/* Typing effect */
(function () {
  var ROLES = ["Customer Success", "Technical Support Engineer", "Application Support", "Product Support Engineer"];
  var out = document.getElementById("typer-text");
  var i = 0, n = 0, del = false;

  function tick() {
    var word = ROLES[i];
    var delay = !del && n === word.length ? 1400 : del ? 40 : 80;
    setTimeout(function () {
      if (!del) {
        if (n < word.length) n++; else del = true;
      } else if (n > 0) {
        n--;
      } else {
        del = false;
        i = (i + 1) % ROLES.length;
      }
      out.textContent = ROLES[i].slice(0, n);
      tick();
    }, delay);
  }
  out.textContent = "";
  tick();
})();
