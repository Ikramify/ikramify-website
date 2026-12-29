/* IkramiFy — Company Website scripts
   Mobile nav, header shadow, scroll reveal, hero canvas,
   counters, FAQ accordion, contact form (FlowForm + WhatsApp fallback). */
(function () {
  "use strict";
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile navigation ---------- */
  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".main-nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && !e.target.closest(".site-header")) {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        burger.focus();
      }
    });
  }

  /* ---------- Header shadow + scroll progress + back to top ---------- */
  var header = document.querySelector(".site-header");
  var progress = document.querySelector(".scroll-progress");
  var toTop = document.querySelector(".to-top");
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.height = (max > 0 ? (y / max) * 100 : 0) + "%";
    }
    if (toTop) toTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Animated counters ---------- */
  function animateCounter(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    if (isNaN(target)) return;
    if (reducedMotion) { el.textContent = target + suffix; return; }
    var start = null, duration = 1300;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCounter);
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function (other) {
        other.classList.remove("open");
        var b = other.querySelector(".faq-q");
        if (b) b.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------- Hero canvas: soft orbs + connected nodes ---------- */
  var canvas = document.getElementById("hero-canvas");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var W = 0, H = 0, nodes = [], orbs = [], raf = null, running = true;
    var DPR = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      W = rect.width; H = rect.height;
      canvas.width = W * DPR; canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      seed();
    }
    function seed() {
      var count = Math.max(18, Math.min(46, Math.floor(W / 34)));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
          r: 1.4 + Math.random() * 2.1,
          gold: Math.random() < 0.32,
          phase: Math.random() * Math.PI * 2
        });
      }
      orbs = [
        { x: W * 0.82, y: H * 0.18, r: Math.min(W, H) * 0.34, c: "201,162,39", a: 0.13, p: 0 },
        { x: W * 0.08, y: H * 0.92, r: Math.min(W, H) * 0.30, c: "233,199,102", a: 0.09, p: 2.1 },
        { x: W * 0.55, y: H * 0.55, r: Math.min(W, H) * 0.42, c: "58,84,140", a: 0.16, p: 4.2 }
      ];
    }
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      orbs.forEach(function (o) {
        var breathe = reducedMotion ? 1 : 1 + Math.sin(t / 2600 + o.p) * 0.07;
        var g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r * breathe);
        g.addColorStop(0, "rgba(" + o.c + "," + o.a + ")");
        g.addColorStop(1, "rgba(" + o.c + ",0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(o.x, o.y, o.r * breathe, 0, Math.PI * 2); ctx.fill();
      });
      var i, j, a, b, dx, dy, d;
      for (i = 0; i < nodes.length; i++) {
        for (j = i + 1; j < nodes.length; j++) {
          a = nodes[i]; b = nodes[j];
          dx = a.x - b.x; dy = a.y - b.y; d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            ctx.strokeStyle = "rgba(233,199,102," + (0.16 * (1 - d / 130)).toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      nodes.forEach(function (n) {
        var pulse = reducedMotion ? 0 : Math.sin(t / 1400 + n.phase) * 0.35;
        ctx.fillStyle = n.gold ? "rgba(233,199,102,0.85)" : "rgba(199,210,232,0.55)";
        ctx.beginPath(); ctx.arc(n.x, n.y, Math.max(0.6, n.r + pulse), 0, Math.PI * 2); ctx.fill();
        if (n.gold) {
          ctx.strokeStyle = "rgba(201,162,39,0.35)";
          ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 5 + pulse * 2, 0, Math.PI * 2); ctx.stroke();
        }
        if (!reducedMotion) {
          n.x += n.vx; n.y += n.vy;
          if (n.x < -10) n.x = W + 10; if (n.x > W + 10) n.x = -10;
          if (n.y < -10) n.y = H + 10; if (n.y > H + 10) n.y = -10;
        }
      });
    }
    function loop(t) {
      if (!running) return;
      draw(t || 0);
      raf = requestAnimationFrame(loop);
    }
    resize();
    if (reducedMotion) {
      draw(0);
    } else {
      loop(0);
      document.addEventListener("visibilitychange", function () {
        running = !document.hidden;
        if (running) loop(0); else if (raf) cancelAnimationFrame(raf);
      });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          var visible = entries[0].isIntersecting;
          if (visible && !running && !document.hidden) { running = true; loop(0); }
          if (!visible) { running = false; if (raf) cancelAnimationFrame(raf); }
        }).observe(canvas);
      }
    }
    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { resize(); if (reducedMotion) draw(0); }, 180);
    });
  }

  /* ---------- Contact form: FlowForm direct submit + WhatsApp fallback ---------- */
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");
    var submitBtn = document.getElementById("form-submit");
    var whatsappBtn = document.getElementById("form-whatsapp");

    function field(id) {
      var el = document.getElementById(id);
      return el ? el.value.trim() : "";
    }
    function collect() {
      return {
        name: field("f-name"),
        email: field("f-email"),
        service: field("f-service"),
        budget: field("f-budget"),
        subject: field("f-subject"),
        message: field("f-message")
      };
    }
    function whatsappLink(data) {
      var lines = [
        "Hello IkramiFy, I would like to start a project.",
        "",
        "Name: " + data.name,
        "Email: " + data.email,
        "Service: " + data.service,
        "Budget: " + data.budget,
        "Subject: " + data.subject,
        "",
        data.message
      ];
      return "https://wa.me/923010226151?text=" + encodeURIComponent(lines.join("\n"));
    }
    function showStatus(type, text) {
      if (!status) return;
      status.className = "form-status show " + type;
      status.textContent = text;
    }
    function valid(data) {
      if (!data.name || !data.email || !data.message) {
        showStatus("error", "Please fill in your name, email and message.");
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        showStatus("error", "Please enter a valid email address.");
        return false;
      }
      return true;
    }

    if (whatsappBtn) {
      whatsappBtn.addEventListener("click", function () {
        var data = collect();
        if (!valid(data)) return;
        window.open(whatsappLink(data), "_blank", "noopener");
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = collect();
      if (!valid(data)) return;
      if (status) status.className = "form-status";
      var original = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";
      form.setAttribute("aria-busy", "true");

      var controller = ("AbortController" in window) ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, 8000) : null;

      fetch("https://flowform.to/ikramifystudio@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data),
        signal: controller ? controller.signal : undefined
      }).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (body) {
          return { ok: res.ok, body: body };
        });
      }).then(function (result) {
        if (timer) clearTimeout(timer);
        var success = result.ok && (result.body.success === true || result.body.success === "true");
        if (success) {
          showStatus("success", "Message sent successfully. We will reply within 1–2 business days.");
          form.reset();
        } else {
          throw new Error("delivery-failed");
        }
      }).catch(function () {
        if (timer) clearTimeout(timer);
        showStatus("error", "Direct sending failed right now. Your message is still here — please use the WhatsApp button below, or email ikramifystudio@gmail.com.");
      }).finally(function () {
        submitBtn.disabled = false;
        submitBtn.innerHTML = original;
        form.removeAttribute("aria-busy");
      });
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
