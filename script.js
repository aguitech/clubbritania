/* Club Britania Morelia — interactions */

(() => {
  "use strict";

  // Year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ===== Reveal on scroll =====
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // ===== Animated counters =====
  const counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    const co = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target;
          const target = parseInt(el.getAttribute("data-count") || "0", 10);
          const duration = 1400;
          const start = performance.now();
          const tick = (now) => {
            const elapsed = now - start;
            const t = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = Math.round(target * eased).toString();
            if (t < 1) requestAnimationFrame(tick);
            else el.textContent = target.toString();
          };
          requestAnimationFrame(tick);
          co.unobserve(el);
        }
      },
      { threshold: 0.4 }
    );
    counters.forEach((el) => co.observe(el));
  }

  // ===== Smooth active-link =====
  const navLinks = document.querySelectorAll(".topbar__nav a");
  const sections = Array.from(navLinks)
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const so = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = "#" + e.target.id;
          const link = document.querySelector(`.topbar__nav a[href="${id}"]`);
          if (link && e.isIntersecting) {
            navLinks.forEach((l) => l.style.color = "");
            link.style.color = "var(--text)";
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => so.observe(s));
  }

  // ===== Magnetic primary buttons =====
  const magneticBtns = document.querySelectorAll(".btn--primary");
  magneticBtns.forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.12}px, ${y * 0.18}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });

  // ===== WhatsApp pre-fill from form =====
  // TODO: Replace with real Britania Morelia WhatsApp number (international format, no '+' or spaces)
  const WA_PHONE = "524431234567";   // e.g. 52 443 123 4567 → 524431234567
  const submitBtn = document.getElementById("submit-whatsapp");
  if (submitBtn) {
    submitBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const form = document.querySelector(".cta__form");
      if (!form) return;
      const get = (name) => {
        const el = form.querySelector(`[name="${name}"]`);
        return el ? el.value.trim() : "";
      };
      const player = get("player");
      const age = get("age");
      const parent = get("parent");
      const phone = get("phone");
      const category = get("category");
      const message = get("message");
      if (!player || !phone) {
        alert("Por favor llena al menos el nombre del jugador y el teléfono.");
        return;
      }
      const lines = [
        "⚽ *Inscripción Club Britania Morelia*",
        "",
        `👦 *Jugador:* ${player}`,
        `🎂 *Edad:* ${age || "—"}`,
        `👨‍👩‍👧 *Tutor:* ${parent || "—"}`,
        `📞 *Teléfono:* ${phone}`,
        `🏆 *Categoría de interés:* ${category || "—"}`,
      ];
      if (message) lines.push("", `💬 ${message}`);
      const text = encodeURIComponent(lines.join("\n"));
      submitBtn.href = `https://wa.me/${WA_PHONE}?text=${text}`;
      submitBtn.target = "_blank";
      window.open(submitBtn.href, "_blank", "noopener");
    });
  }

  // ===== WhatsApp quick link (icon button) =====
  const waLink = document.getElementById("wa-link");
  if (waLink) {
    waLink.href = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent("Hola, me interesa inscribirme en Club Britania Morelia.")}`;
  }
})();
