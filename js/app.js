/**
 * KNUT RACING — Interactive UI Hydration, Official Logo & Activity Photo Uploader
 */
(function () {
  const data = window.KNUT_DATA;
  if (!data) return;

  const STORAGE_KEY = "knut_custom_activities_v1";

  let currentLang = "ko";
  let activeCarId = data.cars[0].id;
  let activeZoneId = data.brandingZones[0].id;
  let remoteActivities = [];
  let pendingCompressedDataUrl = "";
  let lastSavedLocalItem = null;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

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

  function hasSupabaseConfig() {
    return Boolean(
      (data.meta.supabaseUrl || "").trim() &&
        (data.meta.supabaseAnonKey || "").trim()
    );
  }

  function loadLocalActivities() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveLocalActivities(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      return true;
    } catch {
      return false;
    }
  }

  async function fetchRemoteActivities() {
    if (!hasSupabaseConfig()) return;
    const base = data.meta.supabaseUrl.replace(/\/+$/, "");
    const table = data.meta.supabaseTable || "activities";
    const key = data.meta.supabaseAnonKey;
    try {
      const res = await fetch(
        `${base}/rest/v1/${table}?select=*&order=created_at.desc`,
        {
          headers: {
            apikey: key,
            Authorization: `Bearer ${key}`
          }
        }
      );
      if (!res.ok) return;
      const rows = await res.json();
      if (Array.isArray(rows)) {
        remoteActivities = rows.map((r) => ({
          id: `remote-${r.id}`,
          tag: r.tag || "TEAM ACTIVITY",
          date: r.date || "",
          titleKr: r.title || "",
          titleEn: r.title || "",
          descKr: r.description || "",
          descEn: r.description || "",
          image: r.image_url,
          source: "remote"
        }));
        renderActivities();
      }
    } catch {
      // Fall back quietly to static + local items
    }
  }

  function compressImageFile(file, maxWidth = 1200, quality = 0.84) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("File read failed"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Invalid image"));
        img.onload = () => {
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const w = Math.round(img.width * scale);
          const h = Math.round(img.height * scale);
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function dataUrlToBlob(dataUrl) {
    const parts = dataUrl.split(",");
    const mime = parts[0].match(/:(.*?);/)[1];
    const bin = atob(parts[1]);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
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
          <div class="stat-value">${escapeHtml(item.value)}</div>
          <div class="stat-label">${escapeHtml(t(item, "label"))}</div>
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
          <span class="comp-badge">${escapeHtml(ev.badge)}</span>
          <h3 class="comp-name">${escapeHtml(t(ev, "name"))}</h3>
          <p class="comp-desc">${escapeHtml(t(ev, "desc"))}</p>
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
            <span class="pillar-code">${escapeHtml(p.code)}</span>
            <span class="pillar-tag">${escapeHtml(p.tag)}</span>
          </div>
          <h3 class="pillar-title">${escapeHtml(t(p, "title"))}</h3>
          <p class="pillar-desc">${escapeHtml(t(p, "desc"))}</p>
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
          ${escapeHtml(car.name)}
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
          <span class="car-badge">${escapeHtml(car.badge)}</span>
          <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-muted); font-weight: 700;">KNUT E-FORMULA</span>
        </div>
        <div class="car-image-wrap ${car.isCad ? "is-cad" : ""}">
          <img src="${escapeHtml(car.image)}" alt="${escapeHtml(car.name)}" />
        </div>
      </div>

      <div class="car-info-panel">
        <div>
          <h3 class="car-model-title">${escapeHtml(car.name)}</h3>
          <p class="car-model-sub">${escapeHtml(t(car, "subtitle"))}</p>
          <p class="car-summary">${escapeHtml(t(car, "summary"))}</p>
        </div>

        <div class="specs-grid">
          ${car.specs
            .map(
              (sp) => `
              <div class="spec-cell">
                <div class="spec-label">${escapeHtml(t(sp, "label"))}</div>
                <div class="spec-val">${escapeHtml(sp.value)}</div>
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
          <div class="subsystem-code">${escapeHtml(s.code)}</div>
          <h3 class="subsystem-name">${escapeHtml(t(s, "name"))}</h3>
          <p class="subsystem-desc">${escapeHtml(t(s, "desc"))}</p>
        </article>
      `
      )
      .join("");
  }

  function renderActivities() {
    $("#actEyebrow").textContent = data.activities.eyebrow;
    $("#actTitle").textContent = t(data.activities, "title");
    $("#actLead").textContent = t(data.activities, "lead");

    const localItems = loadLocalActivities();
    const combined = [...localItems, ...remoteActivities, ...data.activities.items];

    $("#activitiesGrid").innerHTML = combined
      .map((act) => {
        const isLocal = act.source === "local";
        const isRemote = act.source === "remote";
        const statusTag = isLocal
          ? `<span class="activity-local-badge">
               <span>${currentLang === "ko" ? "브라우저 임시 저장" : "LOCAL PREVIEW"}</span>
               <button type="button" class="activity-delete-btn" data-delete-local="${escapeHtml(act.id)}" aria-label="삭제">×</button>
             </span>`
          : isRemote
            ? `<span class="activity-local-badge">${currentLang === "ko" ? "실시간 공유됨" : "SHARED LIVE"}</span>`
            : "";

        return `
          <article class="activity-card">
            <div class="activity-media">
              <img src="${escapeHtml(act.image)}" alt="${escapeHtml(t(act, "title"))}" />
              <span class="activity-badge">${escapeHtml(act.tag)}</span>
              ${statusTag}
            </div>
            <div class="activity-body">
              <span class="activity-date">${escapeHtml(act.date)}</span>
              <h3 class="activity-title">${escapeHtml(t(act, "title"))}</h3>
              <p class="activity-desc">${escapeHtml(t(act, "desc"))}</p>
            </div>
          </article>
        `;
      })
      .join("");

    $$("[data-delete-local]", $("#activitiesGrid")).forEach((btn) => {
      btn.addEventListener("click", () => {
        const idToDelete = btn.getAttribute("data-delete-local");
        const remaining = loadLocalActivities().filter((item) => item.id !== idToDelete);
        saveLocalActivities(remaining);
        renderActivities();
        showToast(
          currentLang === "ko"
            ? "임시 저장된 활동 카드를 삭제했습니다."
            : "Removed local preview activity."
        );
      });
    });

    const statusBar = $("#activitiesStatusBar");
    if (localItems.length > 0) {
      statusBar.classList.remove("is-hidden");
      statusBar.innerHTML = `
        <span>
          ${
            currentLang === "ko"
              ? `이 브라우저에 <strong>${localItems.length}건</strong>의 활동 사진이 임시 저장되어 있습니다. 모든 방문자에게 공개하려면 "+ 활동 사진 추가" 창의 내보내기 또는 팀 메일 제보를 이용해 주세요.`
              : `${localItems.length} preview photo(s) saved in this browser. Use export or email inside "+ Add Activity Photo" to publish for all visitors.`
          }
        </span>
        <button type="button" class="btn btn-outline btn-sm" id="clearLocalActivitiesBtn">
          ${currentLang === "ko" ? "임시 항목 모두 지우기" : "Clear Local Previews"}
        </button>
      `;
      $("#clearLocalActivitiesBtn").addEventListener("click", () => {
        saveLocalActivities([]);
        renderActivities();
        showToast(
          currentLang === "ko"
            ? "브라우저 임시 저장 항목을 초기화했습니다."
            : "Cleared all local preview activities."
        );
      });
    } else {
      statusBar.classList.add("is-hidden");
      statusBar.innerHTML = "";
    }
  }

  function renderBrandingMap() {
    const svgGroup = $("#brandingHotspots");
    svgGroup.innerHTML = data.brandingZones
      .map(
        (z) => `
        <g class="zone-hotspot ${z.id === activeZoneId ? "is-active" : ""}" data-zone-id="${z.id}" tabindex="0" role="button" aria-label="${escapeHtml(t(z, "name"))}">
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
          ${z.num} · ${escapeHtml(currentLang === "ko" ? z.nameKr.split(" ")[0] : z.nameEn.split(" ")[0])}
        </button>
      `
      )
      .join("");

    $("#zoneInspector").innerHTML = `
      <div class="zone-pills">${pillsHtml}</div>
      <div>
        <div class="zone-detail-num">PLACEMENT ZONE ${activeZone.num}</div>
        <h3 class="zone-detail-title">${escapeHtml(t(activeZone, "name"))}</h3>
        <span class="zone-tier-badge">${escapeHtml(activeZone.placementTag)}</span>
      </div>
      <p class="zone-detail-desc">${escapeHtml(t(activeZone, "note"))}</p>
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
          <div class="partner-name">${escapeHtml(item.name)}</div>
          <div class="partner-desc">${escapeHtml(t(item, "role"))}</div>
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

  function updateModalStorageNotice() {
    const noticeEl = $("#modalStorageNotice");
    if (!noticeEl) return;
    if (hasSupabaseConfig()) {
      noticeEl.textContent =
        currentLang === "ko"
          ? "실시간 공유 모드(Supabase)가 연결되어 있습니다. 등록 시 모든 방문자에게 즉시 반영됩니다."
          : "Live shared storage is connected. Submitted photos appear for all visitors immediately.";
    } else {
      noticeEl.textContent =
        currentLang === "ko"
          ? "안내: 현재 GitHub Pages 정적 사이트 모드입니다. 추가한 사진은 내 브라우저에 즉시 미리보기로 저장되며, 모든 방문자에게 공개하려면 등록 후 나오는 'GitHub 반영 코드 / 팀 메일 제보'를 이용해 주세요."
          : "Note: Running in static GitHub Pages mode. Uploaded photos save in your browser immediately; use the export or team email helper after adding to publish globally.";
    }
  }

  function renderAll() {
    applyStaticLabels();
    renderHero();
    renderCompetitionsAndWhy();
    renderCarsAndTeams();
    renderActivities();
    renderBrandingMap();
    renderPartnersAndContact();
    updateModalStorageNotice();
  }

  // Activity Modal Logic
  const activityModal = $("#activityModal");
  const openModalBtn = $("#openActivityModalBtn");
  const closeModalBtn = $("#closeActivityModalBtn");
  const cancelModalBtn = $("#cancelActivityModalBtn");
  const actPhotoInput = $("#actPhotoInput");
  const actPhotoPreviewBox = $("#actPhotoPreviewBox");
  const actPhotoPreviewImg = $("#actPhotoPreviewImg");
  const activityForm = $("#activityUploadForm");
  const exportHelper = $("#activityExportHelper");

  function openActivityModal() {
    if (!activityModal) return;
    updateModalStorageNotice();
    activityModal.classList.remove("is-hidden");
    document.body.style.overflow = "hidden";
  }

  function closeActivityModal() {
    if (!activityModal) return;
    activityModal.classList.add("is-hidden");
    document.body.style.overflow = "";
  }

  if (openModalBtn) openModalBtn.addEventListener("click", openActivityModal);
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeActivityModal);
  if (cancelModalBtn) cancelModalBtn.addEventListener("click", closeActivityModal);
  if (activityModal) {
    activityModal.addEventListener("click", (e) => {
      if (e.target === activityModal) closeActivityModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activityModal && !activityModal.classList.contains("is-hidden")) {
      closeActivityModal();
    }
  });

  if (actPhotoInput) {
    actPhotoInput.addEventListener("change", async () => {
      const file = actPhotoInput.files && actPhotoInput.files[0];
      if (!file) {
        pendingCompressedDataUrl = "";
        actPhotoPreviewBox.classList.add("is-hidden");
        return;
      }
      try {
        pendingCompressedDataUrl = await compressImageFile(file);
        actPhotoPreviewImg.src = pendingCompressedDataUrl;
        actPhotoPreviewBox.classList.remove("is-hidden");
      } catch {
        pendingCompressedDataUrl = "";
        showToast(
          currentLang === "ko"
            ? "이미지를 읽을 수 없습니다. 다른 사진 파일을 선택해 주세요."
            : "Could not read image file."
        );
      }
    });
  }

  if (activityForm) {
    activityForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!pendingCompressedDataUrl) {
        showToast(
          currentLang === "ko"
            ? "활동 사진을 먼저 선택해 주세요."
            : "Please select an image first."
        );
        return;
      }

      const tag = $("#actTagInput").value.trim();
      const date = $("#actDateInput").value.trim();
      const title = $("#actTitleInput").value.trim();
      const desc = $("#actDescInput").value.trim();

      if (hasSupabaseConfig()) {
        const submitBtn = $("#submitActivityBtn");
        submitBtn.disabled = true;
        try {
          const base = data.meta.supabaseUrl.replace(/\/+$/, "");
          const key = data.meta.supabaseAnonKey;
          const bucket = data.meta.supabaseBucket || "activity-photos";
          const table = data.meta.supabaseTable || "activities";
          const fileName = `act-${Date.now()}.jpg`;
          const blob = dataUrlToBlob(pendingCompressedDataUrl);

          const uploadRes = await fetch(
            `${base}/storage/v1/object/${bucket}/${fileName}`,
            {
              method: "POST",
              headers: {
                apikey: key,
                Authorization: `Bearer ${key}`,
                "Content-Type": "image/jpeg"
              },
              body: blob
            }
          );
          if (!uploadRes.ok) throw new Error("Upload failed");

          const publicUrl = `${base}/storage/v1/object/public/${bucket}/${fileName}`;
          const insertRes = await fetch(`${base}/rest/v1/${table}`, {
            method: "POST",
            headers: {
              apikey: key,
              Authorization: `Bearer ${key}`,
              "Content-Type": "application/json",
              Prefer: "return=representation"
            },
            body: JSON.stringify({
              tag,
              date,
              title,
              description: desc,
              image_url: publicUrl
            })
          });
          if (!insertRes.ok) throw new Error("Insert failed");

          await fetchRemoteActivities();
          activityForm.reset();
          pendingCompressedDataUrl = "";
          actPhotoPreviewBox.classList.add("is-hidden");
          closeActivityModal();
          showToast(
            currentLang === "ko"
              ? "활동 사진이 전체 홈페이지에 실시간 등록되었습니다!"
              : "Activity published live for all visitors!"
          );
          return;
        } catch {
          showToast(
            currentLang === "ko"
              ? "서버 업로드에 실패하여 브라우저 임시 저장으로 전환합니다."
              : "Remote upload failed; falling back to local preview."
          );
        } finally {
          submitBtn.disabled = false;
        }
      }

      const fileSlug = `activity-${Date.now()}.jpg`;
      const newLocalItem = {
        id: `local-${Date.now()}`,
        tag,
        date,
        titleKr: title,
        titleEn: title,
        descKr: desc,
        descEn: desc,
        image: pendingCompressedDataUrl,
        suggestedFilename: fileSlug,
        source: "local"
      };

      const existing = loadLocalActivities();
      const updated = [newLocalItem, ...existing];
      if (!saveLocalActivities(updated)) {
        showToast(
          currentLang === "ko"
            ? "브라우저 저장 공간이 부족합니다. 기존 임시 항목을 지우고 다시 시도하세요."
            : "Browser storage full. Please clear older preview items."
        );
        return;
      }

      lastSavedLocalItem = newLocalItem;
      renderActivities();
      exportHelper.classList.remove("is-hidden");

      const mailSubject = encodeURIComponent(`[KNUT RACING 활동 사진 등록 제보] ${title}`);
      const mailBody = encodeURIComponent(
        `활동 구분: ${tag}\n날짜/장소: ${date}\n제목: ${title}\n설명: ${desc}\n\n* 방금 저장한 이미지 파일(${fileSlug})을 이 메일에 첨부해 보내주세요.`
      );
      $("#submitEmailActivityBtn").href = `mailto:${data.meta.email}?subject=${mailSubject}&body=${mailBody}`;

      activityForm.reset();
      pendingCompressedDataUrl = "";
      actPhotoPreviewBox.classList.add("is-hidden");
      showToast(
        currentLang === "ko"
          ? "활동 카드가 추가되었습니다! 아래 버튼으로 팀에 영구 반영할 수 있습니다."
          : "Activity card added! Use the export options below to publish globally."
      );
    });
  }

  const downloadImgBtn = $("#downloadCompressedImgBtn");
  if (downloadImgBtn) {
    downloadImgBtn.addEventListener("click", () => {
      if (!lastSavedLocalItem) return;
      const a = document.createElement("a");
      a.href = lastSavedLocalItem.image;
      a.download = lastSavedLocalItem.suggestedFilename || "activity-photo.jpg";
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
  }

  const copySnippetBtn = $("#copyActivitySnippetBtn");
  if (copySnippetBtn) {
    copySnippetBtn.addEventListener("click", async () => {
      if (!lastSavedLocalItem) return;
      const snippet = `{
  tag: ${JSON.stringify(lastSavedLocalItem.tag)},
  date: ${JSON.stringify(lastSavedLocalItem.date)},
  titleKr: ${JSON.stringify(lastSavedLocalItem.titleKr)},
  titleEn: ${JSON.stringify(lastSavedLocalItem.titleEn)},
  image: "./assets/images/${lastSavedLocalItem.suggestedFilename}",
  descKr: ${JSON.stringify(lastSavedLocalItem.descKr)},
  descEn: ${JSON.stringify(lastSavedLocalItem.descEn)}
},`;
      try {
        await navigator.clipboard.writeText(snippet);
        showToast(
          currentLang === "ko"
            ? "team-data.js에 붙여넣을 코드가 복사되었습니다!"
            : "Copied team-data.js snippet to clipboard!"
        );
      } catch {
        showToast("복사에 실패했습니다. 콘솔을 확인해 주세요.");
      }
    });
  }

  // Language & Mobile Menu & Contact Form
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
  fetchRemoteActivities();
})();
