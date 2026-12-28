(() => {
  const I18N = {
    zh: {
      badge: "产品介绍视频 · 3D 交互爆炸图",
      title: "NobiFeed 智能单牛自动饲喂站",
      subtitle: "先看完整工作流程与结构介绍视频，或随时进入 360° 可交互 3D 爆炸拆解视图",
      open3d: "打开 3D 交互爆炸图",
      open3dLoading: "打开 3D 交互爆炸图（后台加载中）",
      download: "下载介绍视频 (MP4)",
      meta1: "96 秒高清介绍 · 英文旁白 / 英西双语字幕",
      meta2: "44 项可交互部件 · 360° 全景拆解",
      meta3: "支持称重、耳标识别、分段下料与翻转冲洗演示",
      viewerBtn: "介绍视频",
      viewerBtnTitle: "返回产品介绍视频",
      footerRight: "视频与 3D 在线演示"
    },
    en: {
      badge: "Intro Video · Interactive 3D Exploded View",
      title: "NobiFeed Automated Dairy Feeding Station",
      subtitle: "Watch the full product & workflow intro video, or switch anytime to the interactive 360° 3D exploded showcase",
      open3d: "Open 3D Exploded View",
      open3dLoading: "Open 3D Exploded View (Loading…)",
      download: "Download Video (MP4)",
      meta1: "96s HD Intro · English Audio / EN & ES Subtitles",
      meta2: "44 Interactive Components · 360° Panorama",
      meta3: "Weighing, RFID, Dosing & Washdown Tilt",
      viewerBtn: "Intro Video",
      viewerBtnTitle: "Back to Product Intro Video",
      footerRight: "Video & 3D Interactive Showcase"
    },
    es: {
      badge: "Video de presentación · Vista 3D interactiva",
      title: "NobiFeed · Estación Automática de Alimentación",
      subtitle: "Vea el video completo del producto y flujo de trabajo, o abra en cualquier momento la vista 3D interactiva de despiece 360°",
      open3d: "Abrir vista 3D interactiva",
      open3dLoading: "Abrir vista 3D interactiva (Cargando…)",
      download: "Descargar video (MP4)",
      meta1: "96 s HD · Audio en inglés / Subtítulos EN y ES",
      meta2: "44 componentes interactivos · Panorama 360°",
      meta3: "Pesaje, RFID, dosificación y plataforma abatible",
      viewerBtn: "Ver video",
      viewerBtnTitle: "Volver al video de presentación",
      footerRight: "Demostración en video y 3D"
    }
  };

  function getLang() {
    const l = document.documentElement.dataset.lang || "en";
    return I18N[l] ? l : "en";
  }

  function is3dReady() {
    const viewer = document.getElementById("viewer");
    return viewer && !viewer.hidden && !viewer.inert;
  }

  function applyI18n() {
    const t = I18N[getLang()];
    document.querySelectorAll("[data-hub-i18n]").forEach((el) => {
      const key = el.getAttribute("data-hub-i18n");
      if (key === "open3d") {
        el.textContent = is3dReady() ? t.open3d : t.open3d;
      } else if (t[key]) {
        el.textContent = t[key];
      }
    });
    const openVideoBtn = document.getElementById("openVideo");
    if (openVideoBtn) {
      openVideoBtn.setAttribute("aria-label", t.viewerBtn);
      openVideoBtn.setAttribute("title", t.viewerBtnTitle);
      const sp = openVideoBtn.querySelector("span");
      if (sp) sp.textContent = t.viewerBtn;
    }
  }

  function show3D() {
    if (typeof window.__start3dFetch === "function") window.__start3dFetch();
    const hub = document.getElementById("videoHub");
    const vid = document.getElementById("introVideo");
    if (vid && !vid.paused) {
      try { vid.pause(); } catch {}
    }
    if (hub) hub.hidden = true;
    try {
      if (location.hash !== "#3d") {
        history.replaceState(history.state, "", "#3d");
      }
    } catch {}
    window.dispatchEvent(new Event("resize"));
  }

  function showVideo() {
    const hub = document.getElementById("videoHub");
    if (hub) hub.hidden = false;
    try {
      if (location.hash === "#3d") {
        history.replaceState(history.state, "", location.pathname + location.search);
      }
    } catch {}
  }

  function init() {
    const enterBtn = document.getElementById("enter3dBtn");
    const openVideoBtn = document.getElementById("openVideo");
    if (enterBtn) enterBtn.addEventListener("click", show3D);
    if (openVideoBtn) openVideoBtn.addEventListener("click", showVideo);

    if (location.hash === "#3d") {
      show3D();
    }

    window.addEventListener("hashchange", () => {
      if (location.hash === "#3d") show3D();
      else showVideo();
    });

    window.addEventListener("nobifeed-language-change", applyI18n);
    // Re-apply after access.js initializes language
    setTimeout(applyI18n, 50);
    setTimeout(applyI18n, 300);
    applyI18n();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
