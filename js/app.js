/**
 * KNUT RACING — Interactive UI Hydration & Logic
 */
(function () {
  const data = window.KNUT_DATA;
  if (!data) return;

  let currentLang = "ko";
  let activeCarId = data.cars[0].id;
  let activeZoneId = data.brandingZones[0].id;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function t(obj, key) {
    if (!obj) return "";
    const suffixed = currentLang === "ko" ? `${key}Kr` : `${key}En`;
    if (obj[suffixed] !== undefined) return obj[suffixed];
    if (obj[key] !== undefined) return obj[key];
    return "";
  }

  function showToast(msg) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  function applyStaticLabels() {
    $$("[data-ko]").forEach((el) => {
      const val = el.getAttribute(`data-${currentLang}`);
      if (val !== null) el.innerHTML = val;
    });

    const univEl = $("[data-i18n-univ]");
    if (univEl) {
      univEl.textContent =
        currentLang === "ko"
          ? `${data.meta.universityKr} · E-FORMULA`
          : "KNUT · E-FORMULA";
    }
  }

  function renderHero() {
    $("#heroEyebrow").textContent = t(data.hero, "eyebrow");
    $("#heroTitle1").textContent = data.hero.titleLine1;
    $("#heroTitle2").textContent = data.hero.titleLine2;
    $("#heroSubtitle").textContent = t(data.hero, "subtitle");

    $("#heroStats").innerHTML = data.hero.stats
      .map(
        (item) => `
        <div class="stat-card">
          <div class="stat-value">${item.value}</div>
          <div class="stat-label">${t(item, "label")}</div>
        </div>
      `
      )
      .join("");
  }

  function renderCompetitionsAndWhy() {
    $("#compEyebrow").textContent = data.competitions.eyebrow;
    $("#compTitle").textContent = t(data.competitions, "title");
    $("#compLead").textContent = t(data.competitions, "lead");

    $("#compGrid").innerHTML = data.competitions.events
      .map(
        (ev) => `
        <article class="comp-card">
          <span class="comp-badge">${ev.badge}</span>
          <h3 class="comp-name">${t(ev, "name")}</h3>
          <p class="comp-desc">${t(ev, "desc")}</p>
        </article>
      `
      )
      .join("");

    $("#whyEyebrow").textContent = data.whySponsor.eyebrow;
    $("#whyTitle").textContent = t(data.whySponsor, "title");
    $("#whyLead").textContent = t(data.whySponsor, "lead");

    $("#pillarsGrid").innerHTML = data.whySponsor.pillars
      .map(
        (p) => `
        <article class="pillar-card">
          <div class="pillar-top">
            <span class="pillar-code">${p.code}</span>
            <span class="pillar-tag">${p.tag}</span>
          </div>
          <h3 class="pillar-title">${t(p, "title")}</h3>
          <p class="pillar-desc">${t(p, "desc")}</p>
        </article>
      `
      )
      .join("");
  }

  function renderCarsAndTeams() {
    const tabsEl = $("#carsTabs");
    tabsEl.innerHTML = data.cars
      .map(
        (car) => `
        <button type="button" class="car-tab-btn ${car.id === activeCarId ? "is-active" : ""}" data-car-id="${car.id}" role="tab" aria-selected="${car.id === activeCarId}">
          ${car.name}
        </button>
      `
      )
      .join("");

    $$("[data-car-id]", tabsEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCarId = btn.getAttribute("data-car-id");
        renderCarsAndTeams();
      });
    });

    const car = data.cars.find((c) => c.id === activeCarId) || data.cars[0];
    $("#carShowcase").innerHTML = `
      <div class="car-visual-frame">
        <div class="car-badge-bar">
          <span class="car-badge">${car.badge}</span>
          <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-muted); font-weight: 700;">KNUT E-FORMULA</span>
        </div>
        <div class="car-image-wrap ${car.isCad ? "is-cad" : ""}">
          <img src="${car.image}" alt="${car.name}" />
        </div>
      </div>

      <div class="car-info-panel">
        <div>
          <h3 class="car-model-title">${car.name}</h3>
          <p class="car-model-sub">${t(car, "subtitle")}</p>
          <p class="car-summary">${t(car, "summary")}</p>
        </div>

        <div class="specs-grid">
          ${car.specs
            .map(
              (sp) => `
              <div class="spec-cell">
                <div class="spec-label">${t(sp, "label")}</div>
                <div class="spec-val">${sp.value}</div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    `;

    $("#subsystemsGrid").innerHTML = data.subsystems
      .map(
        (s) => `
        <article class="subsystem-card">
          <div class="subsystem-code">${s.code}</div>
          <h3 class="subsystem-name">${t(s, "name")}</h3>
          <p class="subsystem-desc">${t(s, "desc")}</p>
        </article>
      `
      )
      .join("");
  }

  function renderActivities() {
    $("#actEyebrow").textContent = data.activities.eyebrow;
    $("#actTitle").textContent = t(data.activities, "title");
    $("#actLead").textContent = t(data.activities, "lead");

    $("#activitiesGrid").innerHTML = data.activities.items
      .map(
        (act) => `
        <article class="activity-card">
          <div class="activity-media">
            <img src="${act.image}" alt="${t(act, "title")}" />
            <span class="activity-badge">${act.tag}</span>
          </div>
          <div class="activity-body">
            <span class="activity-date">${act.date}</span>
            <h3 class="activity-title">${t(act, "title")}</h3>
            <p class="activity-desc">${t(act, "desc")}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderBrandingMap() {
    const svgGroup = $("#brandingHotspots");
    svgGroup.innerHTML = data.brandingZones
      .map(
        (z) => `
        <g class="zone-hotspot ${z.id === activeZoneId ? "is-active" : ""}" data-zone-id="${z.id}" tabindex="0" role="button" aria-label="${t(z, "name")}">
          <circle class="ring" cx="${z.cx}" cy="${z.cy}" r="18"></circle>
          <circle class="core" cx="${z.cx}" cy="${z.cy}" r="11"></circle>
          <text x="${z.cx}" y="${z.cy + 4}" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">${z.num}</text>
        </g>
      `
      )
      .join("");

    $$("[data-zone-id]", svgGroup).forEach((node) => {
      const selectZone = () => {
        activeZoneId = node.getAttribute("data-zone-id");
        renderBrandingMap();
      };
      node.addEventListener("click", selectZone);
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectZone();
        }
      });
    });

    const activeZone =
      data.brandingZones.find((z) => z.id === activeZoneId) || data.brandingZones[0];

    const pillsHtml = data.brandingZones
      .map(
        (z) => `
        <button type="button" class="zone-pill ${z.id === activeZoneId ? "is-active" : ""}" data-pill-zone="${z.id}">
          ${z.num} · ${currentLang === "ko" ? z.nameKr.split(" ")[0] : z.nameEn.split(" ")[0]}
        </button>
      `
      )
      .join("");

    $("#zoneInspector").innerHTML = `
      <div class="zone-pills">${pillsHtml}</div>
      <div>
        <div class="zone-detail-num">PLACEMENT ZONE ${activeZone.num}</div>
        <h3 class="zone-detail-title">${t(activeZone, "name")}</h3>
        <span class="zone-tier-badge">${activeZone.placementTag}</span>
      </div>
      <p class="zone-detail-desc">${t(activeZone, "note")}</p>
      <div style="padding-top: 8px; border-top: 1px solid var(--border-light);">
        <a href="#contact" class="btn btn-primary btn-sm">
          ${currentLang === "ko" ? "스폰서십 문의하기" : "Inquire Sponsorship"}
        </a>
      </div>
    `;

    $$("[data-pill-zone]", $("#zoneInspector")).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeZoneId = btn.getAttribute("data-pill-zone");
        renderBrandingMap();
      });
    });
  }

  function renderPartnersAndContact() {
    $("#partnersNotice").textContent = t(data.partners, "notice");
    $("#partnersGrid").innerHTML = data.partners.list
      .map(
        (item) => `
        <div class="partner-slot">
          <div class="partner-name">${item.name}</div>
          <div class="partner-desc">${t(item, "role")}</div>
        </div>
      `
      )
      .join("");

    $("#contactManager").textContent = `Project Manager ${data.meta.projectManager}`;
    $("#contactEmail").textContent = data.meta.email;
    const phoneLink = $("#contactPhoneLink");
    phoneLink.textContent = data.meta.phone;
    phoneLink.href = `tel:${data.meta.phone.replace(/[^0-9]/g, "")}`;
    $("#contactAddress").textContent =
      currentLang === "ko" ? data.meta.campusAddressKr : data.meta.campusAddressEn;
    $("#instagramLink").href = data.meta.instagramUrl;
  }

  function renderAll() {
    applyStaticLabels();
    renderHero();
    renderCompetitionsAndWhy();
    renderCarsAndTeams();
    renderActivities();
    renderBrandingMap();
    renderPartnersAndContact();
  }

  $$(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLang = btn.getAttribute("data-lang");
      $$(".lang-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderAll();
    });
  });

  const navToggle = $("#navToggle");
  const navLinks = $("#navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    $$("a", navLinks).forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const copyBtn = $("#copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(data.meta.email);
        showToast(
          currentLang === "ko"
            ? `이메일 주소(${data.meta.email})가 복사되었습니다.`
            : `Email copied: ${data.meta.email}`
        );
      } catch {
        showToast(data.meta.email);
      }
    });
  }

  const sponsorForm = $("#sponsorForm");
  if (sponsorForm) {
    sponsorForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const company = $("#companyInput").value.trim();
      const person = $("#personInput").value.trim();
      const contactInfo = $("#emailInput").value.trim();
      const supportType = $("#supportSelect").value;
      const message = $("#messageInput").value.trim();

      const endpoint = (data.meta.formEndpoint || "").trim();
      if (endpoint) {
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ company, person, contactInfo, supportType, message })
          });
          if (res.ok) {
            sponsorForm.reset();
            showToast(
              currentLang === "ko"
                ? "스폰서십 문의가 정상 접수되었습니다."
                : "Inquiry submitted! We will reply shortly."
            );
            return;
          }
        } catch {
          // Fall back to mailto below
        }
      }

      const subject = encodeURIComponent(`[KNUT RACING 스폰서십 문의] ${company} (${supportType})`);
      const body = encodeURIComponent(
        `기업/기관명: ${company}\n담당자: ${person}\n회신 연락처/이메일: ${contactInfo}\n희망 협력 분야: ${supportType}\n\n문의 내용:\n${message}`
      );
      window.location.href = `mailto:${data.meta.email}?subject=${subject}&body=${body}`;
      showToast(
        currentLang === "ko"
          ? "메일 앱을 열어 문의를 전송합니다."
          : "Opening your email client to send the inquiry."
      );
    });
  }

  const header = $("#siteHeader");
  window.addEventListener(
    "scroll",
    () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
    },
    { passive: true }
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  $$(".reveal").forEach((el) => revealObserver.observe(el));

  renderAll();
})();
