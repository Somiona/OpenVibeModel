/* OVMBoard Core Runtime: Ground-Rail Infinite Workbench store, camera, frontend SHA-256, color math & plugin registry */
window.OVMBoard = (() => {
  const raw = JSON.parse(document.getElementById("board-data").textContent || "{}");
  const modules = [];
  const contextActions = [];
  const addMenuItems = [];
  const listeners = new Set();

  function clamp01(v) { return Math.max(0, Math.min(1, Number(v) || 0)); }
  function normalizeHex(h) {
    if (!h || typeof h !== "string") return null;
    const t = h.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(t)) return t.toUpperCase();
    if (/^[0-9a-fA-F]{6}$/.test(t)) return "#" + t.toUpperCase();
    return null;
  }
  function rgbToHex(r, g, b) {
    return "#" + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("").toUpperCase();
  }
  function hexToRgb(hex) {
    const h = normalizeHex(hex) || "#888888";
    return { r: parseInt(h.slice(1, 3), 16), g: parseInt(h.slice(3, 5), 16), b: parseInt(h.slice(5, 7), 16) };
  }
  function rgbToHsv(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    let h = 0;
    if (d !== 0) {
      if (max === r) h = ((g - b) / d) % 6;
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h = Math.round(h * 60);
      if (h < 0) h += 360;
    }
    return { h, s: max === 0 ? 0 : d / max, v: max };
  }
  function hsvToRgb(h, s, v) {
    h = ((h % 360) + 360) % 360;
    s = clamp01(s); v = clamp01(v);
    const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; } else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
    return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) };
  }
  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    const l = (max + min) / 2;
    let h = 0, s = 0;
    if (d !== 0) {
      s = d / (1 - Math.abs(2 * l - 1));
      if (max === r) h = ((g - b) / d) % 6;
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h = Math.round(h * 60);
      if (h < 0) h += 360;
    }
    return { h, s: clamp01(s), l: clamp01(l) };
  }
  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = clamp01(s); l = clamp01(l);
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; } else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
    return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) };
  }
  function fmtCoord(x, y) {
    return (x == null || y == null) ? "未定位" : `(${x.toFixed(3)}, ${y.toFixed(3)})`;
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2400);
  }

  // Native frontend SHA-256 (works on http://127.0.0.1 and https://)
  async function sha256Hex(arrayBuffer) {
    if (window.crypto && window.crypto.subtle) {
      const digest = await window.crypto.subtle.digest("SHA-256", arrayBuffer);
      return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
    }
    return null;
  }

  const state = {
    raw,
    title: raw.title || "OVM Board",
    stage: raw.stage || "Visual Board",
    subtitle: raw.subtitle || "",
    liveSave: Boolean(raw.liveSave),
    submitted: false,
    panelCollapsed: false,
    // World camera (maps world coords -> viewport CSS px: sx = wx * scale + x)
    cam: { x: 80, y: 520, scale: 1 },
    images: (raw.images || []).map((img, i) => ({
      id: img.id || ("img" + i),
      label: img.label || ("图 " + (i + 1)),
      path: img.path || "",
      sha256: img.sha256 || null,
      src: img.dataUri || img.src || img.path || "",
      onRail: img.rail !== undefined ? Boolean(img.rail) : (img.role !== "free"),
      wx: typeof img.wx === "number" ? img.wx : null,
      wy: typeof img.wy === "number" ? img.wy : null,
      wDisp: typeof img.wDisp === "number" ? img.wDisp : null,
      hDisp: typeof img.hDisp === "number" ? img.hDisp : null,
      rot: typeof img.rot === "number" ? img.rot : 0,
      userPositioned: typeof img.wx === "number" && typeof img.wy === "number",
      dropped: false,
      reusedExisting: false,
      w: 0, h: 0, canvas: null, ctx: null
    })),
    activeImageId: (raw.images && raw.images[0] && (raw.images[0].id || "img0")) || null,
    selection: [], // [{ kind: "image"|"card", id }] — ordered, supports single & multi-select
    overlayCompare: null, // { primaryId, secondaryId, opacity: 0.5, wipe: false }
    canvasBg: "bg-gallery",
    pinColorOverride: null, // null = auto (show only on Palette tab); true/false = manual dock override
    pinNoteOverride: null,  // null = auto (show only on Notes tab); true/false = manual dock override
    flipped: false,
    grayscale: false,
    activeModuleId: raw.defaultTab || null,
    linkFocus: null,
    data: {}
  };

  function sampleImagePixel(imgObj, nx, ny) {
    if (!imgObj || !imgObj.ctx || !imgObj.w || !imgObj.h) return null;
    try {
      const cx = Math.max(0, Math.min(imgObj.w - 1, Math.round(nx * (imgObj.w - 1))));
      const cy = Math.max(0, Math.min(imgObj.h - 1, Math.round(ny * (imgObj.h - 1))));
      const rad = 2;
      const x0 = Math.max(0, cx - rad), y0 = Math.max(0, cy - rad);
      const x1 = Math.min(imgObj.w - 1, cx + rad), y1 = Math.min(imgObj.h - 1, cy + rad);
      const px = imgObj.ctx.getImageData(x0, y0, x1 - x0 + 1, y1 - y0 + 1).data;
      const rs = [], gs = [], bs = [];
      for (let i = 0; i < px.length; i += 4) {
        if (px[i + 3] < 20) continue;
        rs.push(px[i]); gs.push(px[i + 1]); bs.push(px[i + 2]);
      }
      if (!rs.length) return null;
      rs.sort((a, b) => a - b); gs.sort((a, b) => a - b); bs.sort((a, b) => a - b);
      const mid = Math.floor(rs.length / 2);
      return rgbToHex(rs[mid], gs[mid], bs[mid]);
    } catch { return null; }
  }

  function renderPixelLoupe(imgObj, nx, ny, hex, clientX, clientY) {
    const loupe = document.getElementById("loupe");
    const c = document.getElementById("loupeCanvas");
    const ctx = c.getContext("2d");
    const grid = 9, cell = c.width / grid;
    ctx.clearRect(0, 0, c.width, c.height);
    if (imgObj && imgObj.canvas && imgObj.w && imgObj.h) {
      const cx = Math.round(nx * (imgObj.w - 1));
      const cy = Math.round(ny * (imgObj.h - 1));
      const half = Math.floor(grid / 2);
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = "#222";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(imgObj.canvas, cx - half, cy - half, grid, grid, 0, 0, c.width, c.height);
      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      ctx.lineWidth = 1;
      for (let i = 1; i < grid; i++) {
        ctx.beginPath(); ctx.moveTo(i * cell, 0); ctx.lineTo(i * cell, c.height); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i * cell); ctx.lineTo(c.width, i * cell); ctx.stroke();
      }
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.strokeRect(half * cell + 1, half * cell + 1, cell - 2, cell - 2);
    }
    document.getElementById("loupeSwatch").style.background = hex;
    document.getElementById("loupeHex").textContent = hex;
    document.getElementById("loupeCoord").textContent = fmtCoord(nx, ny);
    loupe.classList.add("show");
    loupe.style.left = Math.min(window.innerWidth - 210, clientX + 20) + "px";
    loupe.style.top = Math.max(12, clientY - 96) + "px";
  }
  function hideLoupe() { document.getElementById("loupe").classList.remove("show"); }

  function registerModule(mod) {
    modules.push(mod);
    modules.sort((a, b) => (a.order || 50) - (b.order || 50));
  }
  function getModules() { return modules; }

  // Extensible Smart Contextual Action Registry
  function registerContextAction(action) {
    const idx = contextActions.findIndex(a => a.id === action.id);
    if (idx >= 0) contextActions[idx] = action;
    else contextActions.push(action);
    contextActions.sort((a, b) => (a.priority || 50) - (b.priority || 50));
  }
  function getContextActions() { return contextActions; }

  // Extensible Right-Click "Add Here" Menu Registry
  function registerAddMenuItem(item) {
    const idx = addMenuItems.findIndex(a => a.id === item.id);
    if (idx >= 0) addMenuItems[idx] = item;
    else addMenuItems.push(item);
    addMenuItems.sort((a, b) => (a.priority || 50) - (b.priority || 50));
  }
  function getAddMenuItems() { return addMenuItems; }

  // Multi-Selection Model (single source of truth for single & multi-node operations)
  function findNodeObj(kind, id) {
    if (kind === "card") return (state.data.cards || []).find(c => c.id === id) || null;
    if (kind === "zone") return (state.data.zones || []).find(z => z.id === id) || null;
    return state.images.find(i => i.id === id) || null;
  }
  function getSelection() {
    return state.selection
      .map(ref => ({ ...ref, obj: findNodeObj(ref.kind, ref.id) }))
      .filter(item => item.obj);
  }
  function isSelected(kind, id) {
    return state.selection.some(s => s.kind === kind && s.id === id);
  }
  function setSelection(items) {
    const seen = new Set();
    state.selection = (items || []).filter(it => {
      const k = `${it.kind}:${it.id}`;
      if (seen.has(k) || !findNodeObj(it.kind, it.id)) return false;
      seen.add(k);
      return true;
    }).map(it => ({ kind: it.kind, id: it.id }));
    const firstImg = state.selection.find(s => s.kind === "image");
    if (firstImg) state.activeImageId = firstImg.id;
    emit("selection");
  }
  function toggleSelection(kind, id) {
    if (isSelected(kind, id)) {
      setSelection(state.selection.filter(s => !(s.kind === kind && s.id === id)));
    } else {
      setSelection([...state.selection, { kind, id }]);
    }
  }
  function clearSelection() {
    if (!state.selection.length) return;
    state.selection = [];
    emit("selection");
  }

  // Universal Release / Deselect Protocol:
  // Triggered by clicking blank canvas ("canvas-blank") or pressing Esc ("escape").
  // Any module can opt in by implementing onRelease(api, reason).
  function release(reason = "canvas-blank") {
    let changed = false;
    if (state.selection.length) { state.selection = []; changed = true; }
    if (state.linkFocus) { state.linkFocus = null; changed = true; }
    modules.forEach(m => {
      if (typeof m.onRelease === "function") {
        if (m.onRelease(api, reason) === true) changed = true;
      }
    });
    if (changed) refresh();
    else emit("selection");
  }

  function getVisiblePanelModules() {
    return modules.filter(m => typeof m.renderPanel === "function" && (!m.isVisible || m.isVisible(api)));
  }

  function emit(reason) { listeners.forEach(fn => fn(reason)); }
  function onChange(fn) { listeners.add(fn); }
  function setLinkFocus(focus) { state.linkFocus = focus; emit("link"); }

  function shouldShowColorPins() {
    return state.pinColorOverride !== null ? state.pinColorOverride : (state.activeModuleId === "palette");
  }
  function shouldShowNotePins() {
    return state.pinNoteOverride !== null ? state.pinNoteOverride : (state.activeModuleId === "notes");
  }

  function setActiveModule(id) {
    state.activeModuleId = id;
    state.linkFocus = null;
    state.pinColorOverride = null;
    state.pinNoteOverride = null;
    renderPanelTabbar();
    renderActivePanel();
    emit("module");
  }

  function renderPanelTabbar() {
    const host = document.getElementById("panelTabbar");
    host.innerHTML = "";
    const visible = getVisiblePanelModules();
    if (!visible.some(m => m.id === state.activeModuleId) && visible.length) {
      state.activeModuleId = visible[0].id;
    }
    visible.forEach(m => {
      const btn = document.createElement("button");
      btn.className = "app-tab" + (m.id === state.activeModuleId ? " active" : "");
      btn.setAttribute("role", "tab");
      const count = typeof m.getBadge === "function" ? m.getBadge(api) : null;
      const iconHtml = m.icon ? `<span class="app-tab-icon">${m.icon}</span>` : "";
      const badgeHtml = (count !== null && count !== "") ? `<span class="app-tab-badge">${escapeHtml(count)}</span>` : "";
      btn.innerHTML = `${iconHtml}<span>${escapeHtml(m.label)}</span>${badgeHtml}`;
      btn.onclick = () => setActiveModule(m.id);
      host.appendChild(btn);
    });
  }

  function renderActivePanel() {
    const mod = getVisiblePanelModules().find(m => m.id === state.activeModuleId);
    const heading = document.getElementById("panelHeading");
    const actions = document.getElementById("panelHeaderActions");
    const subtitle = document.getElementById("boardSubtitle");
    const body = document.getElementById("panelBody");
    actions.innerHTML = "";
    body.innerHTML = "";
    if (!mod) return;
    heading.textContent = mod.heading || mod.label;
    const subText = typeof mod.getSubtitle === "function" ? mod.getSubtitle(api) : "";
    subtitle.textContent = subText || "";
    subtitle.style.display = subText ? "block" : "none";
    if (typeof mod.renderHeaderActions === "function") mod.renderHeaderActions(actions, api);
    mod.renderPanel(body, api);
  }

  function renderDock() {
    const slot = document.getElementById("dockTools");
    slot.innerHTML = "";
    modules.forEach(m => { if (typeof m.renderDock === "function") m.renderDock(slot, api); });
  }

  function updateChangeBadge() {
    let total = 0;
    modules.forEach(m => { if (typeof m.getChangeCount === "function") total += m.getChangeCount(api); });
    const el = document.getElementById("changeCounter");
    if (total > 0) { el.textContent = `已改动 ${total}`; el.style.display = "inline-flex"; }
    else { el.style.display = "none"; }
  }

  function refresh() {
    renderPanelTabbar();
    renderActivePanel();
    updateChangeBadge();
    emit("refresh");
  }

  function loadImageAsset(imgObj, cb) {
    const el = new Image();
    el.onload = () => {
      imgObj.w = el.naturalWidth; imgObj.h = el.naturalHeight;
      const c = document.createElement("canvas");
      c.width = imgObj.w; c.height = imgObj.h;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(el, 0, 0);
      imgObj.canvas = c; imgObj.ctx = ctx;
      modules.forEach(m => { if (typeof m.onImageLoaded === "function") m.onImageLoaded(imgObj, api); });
      if (cb) cb(imgObj);
    };
    el.onerror = () => { if (cb) cb(imgObj); };
    el.src = imgObj.src;
  }

  function loadAllImages(done) {
    if (!state.images.length) { done(); return; }
    let left = state.images.length;
    state.images.forEach(imgObj => loadImageAsset(imgObj, () => { if (--left === 0) done(); }));
  }

  const api = {
    state, clamp01, normalizeHex, rgbToHex, hexToRgb, rgbToHsv, hsvToRgb, rgbToHsl, hslToRgb,
    fmtCoord, escapeHtml, showToast, sha256Hex, sampleImagePixel, renderPixelLoupe, hideLoupe,
    loadImageAsset, registerModule, getModules, registerContextAction, getContextActions,
    registerAddMenuItem, getAddMenuItems,
    findNodeObj, getSelection, isSelected, setSelection, toggleSelection, clearSelection, release,
    shouldShowColorPins, shouldShowNotePins,
    setActiveModule, setLinkFocus, refresh, emit, onChange, renderDock
  };

  function boot() {
    document.getElementById("boardTitle").textContent = state.title;
    document.getElementById("stageBadge").textContent = state.stage;
    const dot = document.getElementById("liveDot");
    const cta = document.getElementById("btnPrimarySubmit");
    if (state.liveSave) {
      dot.classList.add("live");
      dot.title = "直连模式：提交自动回传，拖入新图自动去重落盘";
      cta.textContent = "提交反馈给 Agent";
    } else {
      dot.title = "静态单文件模式：点此一键复制反馈";
      cta.textContent = "复制反馈给 Agent";
    }

    const panelBtn = document.getElementById("btnTogglePanel");
    panelBtn.onclick = () => {
      state.panelCollapsed = !state.panelCollapsed;
      document.getElementById("workspaceGrid").classList.toggle("panel-collapsed", state.panelCollapsed);
      panelBtn.classList.toggle("active", state.panelCollapsed);
      setTimeout(() => { emit("camera"); emit("link"); }, 220);
    };

    modules.forEach(m => { if (typeof m.init === "function") m.init(api); });
    loadAllImages(() => {
      renderDock();
      refresh();
      emit("ready");
    });
  }

  api.boot = boot;
  return api;
})();
