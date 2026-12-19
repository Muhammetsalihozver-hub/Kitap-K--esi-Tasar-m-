/* =========================================================
   Kitaplık Köşesi — Etkileşimler (Vanilla JS)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ---------- 1. Mobil menü ---------- */
  const menuToggle = $("#menuToggle");
  const nav = $("#nav");

  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    menuToggle.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", open);
    menuToggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    document.body.classList.toggle("no-scroll", open);
  };

  menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  // Menüdeki bir bağlantıya tıklanınca menüyü kapat
  $$("a", nav).forEach((link) => link.addEventListener("click", () => setMenu(false)));
  // ESC ile kapat
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  /* ---------- 2. Kaydırma: header gölgesi, yukarı çık butonu, aktif menü ---------- */
  const header = $("#header");
  const toTop = $("#toTop");
  const navLinks = $$(".nav__link");
  const sections = navLinks.map((link) => $(link.getAttribute("href")));

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 20);
    toTop.classList.toggle("show", y > 600);

    // Ekranın üst üçte birine giren son bölümü aktif say
    const offset = y + window.innerHeight / 3;
    let current = sections[0];
    sections.forEach((sec) => { if (sec && sec.offsetTop <= offset) current = sec; });
    navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`));
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- 3. Kaydırınca beliren içerik + sayaç animasyonu ---------- */
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  $$(".reveal").forEach((el) => revealObserver.observe(el));

  const animateCounter = (el) => {
    const target = Number(el.dataset.target);
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      el.textContent = Math.round(target * eased).toLocaleString("tr-TR");
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      obs.unobserve(entry.target);
    });
  });
  $$(".counter").forEach((el) => counterObserver.observe(el));

  /* ---------- 4. Mekân filtreleri ---------- */
  const filters = $$(".filter");
  const cards = $$("#spaceCards .card");

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.filter;
      filters.forEach((b) => b.classList.toggle("active", b === btn));
      cards.forEach((card) => card.classList.toggle("hidden", value !== "all" && card.dataset.category !== value));
    });
  });

  /* ---------- 5. Paketler: tek seferlik / abonelik geçişi ---------- */
  const billingSwitch = $("#billingSwitch");

  billingSwitch.addEventListener("click", () => {
    const monthly = billingSwitch.getAttribute("aria-checked") !== "true";
    billingSwitch.setAttribute("aria-checked", monthly);
    $("#labelOnce").classList.toggle("active", !monthly);
    $("#labelMonthly").classList.toggle("active", monthly);

    $$(".plan").forEach((plan) => {
      const price = $(".price", plan);
      price.textContent = monthly ? price.dataset.monthly : price.dataset.once;
      // "Teklif" yazan pakete "/ay" ekleme
      $(".plan__period", plan).textContent = monthly && price.dataset.monthly !== "Teklif" ? " / ay" : "";
    });
  });

  // "Bu paketi seç" -> formdaki paket alanını otomatik doldur
  $$(".plan__btn").forEach((btn) => {
    btn.addEventListener("click", () => { $("#plan").value = btn.dataset.plan; });
  });

  /* ---------- 6. Yorum slider'ı ---------- */
  const slides = $$(".slide");
  const dotsWrap = $("#sliderDots");
  let currentSlide = 0;
  let autoplay;

  const dots = slides.map((_, i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", `${i + 1}. yorum`);
    dot.addEventListener("click", () => { goTo(i); restartAutoplay(); });
    dotsWrap.appendChild(dot);
    return dot;
  });

  const goTo = (index) => {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
    dots.forEach((d, i) => d.classList.toggle("active", i === currentSlide));
  };

  const restartAutoplay = () => {
    clearInterval(autoplay);
    autoplay = setInterval(() => goTo(currentSlide + 1), 6000);
  };

  $("#prevSlide").addEventListener("click", () => { goTo(currentSlide - 1); restartAutoplay(); });
  $("#nextSlide").addEventListener("click", () => { goTo(currentSlide + 1); restartAutoplay(); });
  goTo(0);
  restartAutoplay();

  /* ---------- 7. SSS akordeonu (aynı anda tek soru açık) ---------- */
  const faqItems = $$(".faq__item");

  faqItems.forEach((item) => {
    $(".faq__q", item).addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");
      faqItems.forEach((other) => {
        other.classList.remove("open");
        $(".faq__q", other).setAttribute("aria-expanded", "false");
      });
      item.classList.toggle("open", willOpen);
      $(".faq__q", item).setAttribute("aria-expanded", willOpen);
    });
  });

  /* ---------- 8. Teklif formu doğrulama ---------- */
  const form = $("#quoteForm");
  const success = $("#formSuccess");

  const rules = {
    name: (v) => v.trim().length >= 3 || "Lütfen adınızı ve soyadınızı girin.",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Geçerli bir e-posta adresi girin.",
    space: (v) => v !== "" || "Lütfen mekân türünü seçin.",
    message: (v) => v.trim().length >= 10 || "Lütfen en az 10 karakterlik bir açıklama yazın.",
  };

  // Tek bir alanı doğrular, hatayı gösterir; geçerliyse true döner
  const validateField = (input) => {
    const result = rules[input.name](input.value);
    const field = input.closest(".field");
    const valid = result === true;
    field.classList.toggle("invalid", !valid);
    $(".field__error", field).textContent = valid ? "" : result;
    return valid;
  };

  const ruleInputs = Object.keys(rules).map((name) => form.elements[name]);

  // Hatalı alan düzeltildikçe hatayı anında kaldır
  ruleInputs.forEach((input) => {
    input.addEventListener("input", () => input.closest(".field").classList.contains("invalid") && validateField(input));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const allValid = ruleInputs.map(validateField).every(Boolean);

    if (!allValid) {
      form.querySelector(".invalid input, .invalid select, .invalid textarea").focus();
      return;
    }

    // Gerçek projede burada fetch() ile sunucuya gönderim yapılır
    form.reset();
    success.hidden = false;
    setTimeout(() => { success.hidden = true; }, 5000);
  });

  /* ---------- 9. Footer yılı ---------- */
  $("#year").textContent = new Date().getFullYear();
});
