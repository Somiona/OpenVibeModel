/* Module 05 · Left-Edge Head-Unit Ruler + Dual-Scope Orthographic Guides
 * - Slides out a calibrated Head-Unit vertical ruler along the left edge of the stage (0H locked to Z=0 Ground Rail)
 * - Draggable guide handles live neatly on the left ruler strip instead of covering artwork edges
 * - Selected Free-Zone images display their own local mini-ruler along their left edge independently of the Ground Rail
 * - Strict OVMUI toggle-radio mode: click active preset again to turn OFF, dirty-only Reset action
 */
const DEFAULT_GUIDE_RATIOS = [
  { id: "crown", label: "头顶", r: 0.11, core: true },
  { id: "eye", label: "眼线", r: 0.19, core: true },
  { id: "chin", label: "下巴", r: 0.25, core: true },
  { id: "shoulder", label: "肩线", r: 0.30, core: false },
  { id: "waist", label: "腰线", r: 0.45, core: false },
  { id: "hip", label: "胯部", r: 0.54, core: true },
  { id: "knee", label: "膝盖", r: 0.74, core: false },
  { id: "ground", label: "脚底", r: 0.93, core: true }
];

OVMBoard.registerModule({
  id: "guides",
  order: 0.5,
  init(api) {
    // Main-axis Head-Unit Ruler & Core 5 guides are ALWAYS ON by default (user can still toggle off anytime!)
    api.state.data.guidePreset = "core5";
    api.state.data.railGuidesDirty = false;
    api.state.data.railGuides = makeDefaultRailGuides(420);
    api.state.data.freeGuides = {};

    const syncRuler = () => {
      renderLeftHeadRuler(api);
      updateRatioHud(api);
    };
    const ratioHud = document.getElementById("ratioHud");
    if (ratioHud) {
      ratioHud.onclick = () => {
        const selImg = getActiveImage(api);
        if (selImg && !selImg.onRail && api.focusNode) api.focusNode("image", selImg.id);
        else if (api.fitRail) api.fitRail();
      };
    }
    api.onChange((reason) => {
      if (reason === "link") return;
      syncRuler();
    });
    window.addEventListener("resize", syncRuler);
  },
  renderDock(slot, api) {
    const menu = OVMUI.createFloatingPillMenu({
      label: "标尺 & 对齐线",
      mode: "toggle-radio",
      direction: "up",
      closeOnSelect: false,
      active: () => api.state.data.guidePreset !== null,
      getValue: () => api.state.data.guidePreset,
      onChange: (nextVal) => {
        api.state.data.guidePreset = nextVal;
        api.emit("guides");
      },
      items: () => [
        { value: "core5", label: "精简 5 线" },
        { value: "full8", label: "完整 8 线" },
        {
          kind: "action",
          label: "重置线位",
          visible: () => {
            if (!api.state.data.guidePreset) return false;
            const selImg = getActiveImage(api);
            if (selImg && !selImg.onRail) {
              const fg = api.state.data.freeGuides[selImg.id];
              return Boolean(fg && fg.dirty);
            }
            return Boolean(api.state.data.railGuidesDirty);
          },
          onClick: () => {
            const selImg = getActiveImage(api);
            if (selImg && !selImg.onRail) {
              delete api.state.data.freeGuides[selImg.id];
            } else {
              api.state.data.railGuides = makeDefaultRailGuides(getRailRefHeight(api));
              api.state.data.railGuidesDirty = false;
            }
            api.emit("guides");
            api.showToast("已重置标尺与对齐线");
          }
        }
      ]
    });
    api.state.data._guideMenu = menu;
    slot.appendChild(menu.el);
  },
  // Clean horizontal dashed guide lines across all Ground-Rail images (handles live on the Left Head Ruler!)
  renderWorld(world, api) {
    renderLeftHeadRuler(api);
    updateRatioHud(api);
    const preset = api.state.data.guidePreset;
    if (!preset) return;
    const railImgs = api.state.images.filter(i => i.onRail && i.wx != null);
    if (!railImgs.length) return;

    const minX = Math.min(...railImgs.map(i => i.wx)) - 32;
    const maxX = Math.max(...railImgs.map(i => i.wx + i.wDisp)) + 32;
    const spanW = Math.max(300, maxX - minX);
    const list = preset === "full8"
      ? api.state.data.railGuides
      : api.state.data.railGuides.filter(g => g.core !== false);

    list.forEach(g => {
      const line = document.createElement("div");
      line.className = "h-guide rail-guide" + (g.id === "ground" ? " ground-lock" : "");
      line.dataset.railGuideId = g.id;
      line.style.left = minX + "px";
      line.style.width = spanW + "px";
      line.style.top = g.wy + "px";

      if (g.id !== "ground") {
        line.addEventListener("mousedown", (ev) => startRailGuideDrag(ev, g, api));
      }
      world.appendChild(line);
    });
  },
  // Independent Local Mini-Ruler + Guides for selected Free-Zone Image
  renderOverlay(overlay, imgObj, api) {
    const preset = api.state.data.guidePreset;
    if (!preset || imgObj.onRail) return;
    if (api.state.activeImageId !== imgObj.id) return;

    const fg = getOrCreateFreeGuides(api, imgObj.id);
    const list = preset === "full8" ? fg.lines : fg.lines.filter(g => g.core !== false);

    // Local mini-ruler strip attached cleanly to the left edge of this Free-Zone image
    const localRuler = document.createElement("div");
    localRuler.className = "local-ruler";
    const startLocalDrag = (ev, g, lineEl, tagEl) => {
      ev.stopPropagation(); ev.preventDefault();
      const rect = overlay.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const onMove = (me) => {
        g.y = api.clamp01((me.clientY - rect.top) / rect.height);
        fg.dirty = true;
        if (lineEl) lineEl.style.top = (g.y * 100) + "%";
        if (tagEl) tagEl.style.top = (g.y * 100) + "%";
        updateRatioHud(api);
      };
      const onUp = () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
        if (api.state.data._guideMenu) api.state.data._guideMenu.sync();
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    };

    list.forEach(g => {
      const line = document.createElement("div");
      line.className = "h-guide";
      line.style.top = (g.y * 100) + "%";

      const tag = document.createElement("span");
      tag.className = "local-ruler-tag";
      tag.style.top = (g.y * 100) + "%";
      tag.textContent = g.label;
      tag.title = `上下拖动调整「${g.label}」`;

      line.addEventListener("mousedown", (ev) => startLocalDrag(ev, g, line, tag));
      tag.addEventListener("mousedown", (ev) => startLocalDrag(ev, g, line, tag));
      localRuler.appendChild(tag);
      overlay.appendChild(line);
    });
    overlay.appendChild(localRuler);
  },
  collectFeedback(api) {
    if (!api.state.data.guidePreset) return null;
    const ratio = computeRailRatio(api);
    if (!ratio) return null;
    return {
      key: "measuredRatio",
      summary: `基准轨头身比 ≈ ${ratio.toFixed(2)}H`,
      markdown: `### 基准轨实测比例\n- 实测头身比（头顶至下巴=1H，脚底贴基准地平线）：\`${ratio.toFixed(2)}H\``,
      data: { railHeadRatio: +ratio.toFixed(2) }
    };
  }
});

function startRailGuideDrag(ev, g, api) {
  ev.stopPropagation();
  ev.preventDefault();
  const startY = ev.clientY;
  const origWy = g.wy;
  const scale = api.state.cam.scale;
  const onMove = (me) => {
    g.wy = Math.min(-4, origWy + (me.clientY - startY) / scale);
    api.state.data.railGuidesDirty = true;
    const line = document.querySelector(`[data-rail-guide-id="${g.id}"]`);
    if (line) line.style.top = g.wy + "px";
    renderLeftHeadRuler(api);
    updateRatioHud(api);
  };
  const onUp = () => {
    window.removeEventListener("mousemove", onMove);
    window.removeEventListener("mouseup", onUp);
    if (api.state.data._guideMenu) api.state.data._guideMenu.sync();
  };
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onUp);
}

function renderLeftHeadRuler(api) {
  const ruler = document.getElementById("headRuler");
  const stage = document.getElementById("stageCard");
  if (!ruler || !stage) return;

  const preset = api.state.data.guidePreset;
  if (!preset) {
    ruler.classList.remove("open");
    stage.classList.remove("ruler-open");
    ruler.innerHTML = "";
    return;
  }
  ruler.classList.add("open");
  stage.classList.add("ruler-open");

  const { y: camY, scale } = api.state.cam;
  const rulerH = ruler.clientHeight || stage.clientHeight || 600;
  const gs = api.state.data.railGuides || [];
  const crown = gs.find(g => g.id === "crown");
  const chin = gs.find(g => g.id === "chin");
  const headWorld = (crown && chin && chin.wy > crown.wy + 4) ? (chin.wy - crown.wy) : 58;

  ruler.innerHTML = "";

  // 1. Head-Unit Scale Ticks anchored at 0H = Z=0 Ground Rail!
  for (let h = 0; h <= 12; h++) {
    const wy = -h * headWorld;
    const sy = wy * scale + camY;
    if (sy < -20 || sy > rulerH + 20) continue;
    const tick = document.createElement("div");
    tick.className = "ruler-tick" + (h === 0 ? " ground" : " major");
    tick.style.top = sy + "px";
    const lbl = document.createElement("span");
    lbl.className = "ruler-tick-lbl";
    lbl.textContent = `${h}H`;
    tick.appendChild(lbl);
    ruler.appendChild(tick);
  }

  // 2. Draggable Guide Handles docked cleanly on the right lane of the Left Ruler
  const list = preset === "full8" ? gs : gs.filter(g => g.core !== false);
  list.forEach(g => {
    const sy = g.wy * scale + camY;
    if (sy < -24 || sy > rulerH + 24) return;
    const hdl = document.createElement("div");
    hdl.className = "ruler-handle" + (g.id === "ground" ? " ground-lock" : "");
    hdl.style.top = sy + "px";
    hdl.textContent = g.label;
    hdl.title = g.id === "ground" ? "基准地平线（脚底对齐线）" : `上下拖动调整「${g.label}」`;
    if (g.id !== "ground") {
      hdl.addEventListener("mousedown", (ev) => startRailGuideDrag(ev, g, api));
    }
    ruler.appendChild(hdl);
  });
}

function makeDefaultRailGuides(refH) {
  return DEFAULT_GUIDE_RATIOS.map(g => ({
    id: g.id, label: g.label, core: g.core,
    wy: g.id === "ground" ? 0 : -(1 - g.r) * refH
  }));
}

function getRailRefHeight(api) {
  const railImgs = api.state.images.filter(i => i.onRail && i.hDisp);
  return railImgs.length ? Math.max(...railImgs.map(i => i.hDisp)) : 420;
}

function getActiveImage(api) {
  return api.state.images.find(i => i.id === api.state.activeImageId) || null;
}

function getOrCreateFreeGuides(api, imgId) {
  if (!api.state.data.freeGuides[imgId]) {
    api.state.data.freeGuides[imgId] = {
      dirty: false,
      lines: DEFAULT_GUIDE_RATIOS.map(g => ({ id: g.id, label: g.label, y: g.r, core: g.core }))
    };
  }
  return api.state.data.freeGuides[imgId];
}

function computeRailRatio(api) {
  const gs = api.state.data.railGuides || [];
  const crown = gs.find(g => g.id === "crown");
  const chin = gs.find(g => g.id === "chin");
  const ground = gs.find(g => g.id === "ground");
  if (crown && chin && ground && chin.wy > crown.wy + 4 && ground.wy > chin.wy) {
    return (ground.wy - crown.wy) / (chin.wy - crown.wy);
  }
  return null;
}

function updateRatioHud(api) {
  const hud = document.getElementById("ratioHud");
  if (!hud) return;
  if (!api.state.data.guidePreset) { hud.style.display = "none"; return; }

  const selImg = getActiveImage(api);
  if (selImg && !selImg.onRail) {
    const fg = getOrCreateFreeGuides(api, selImg.id).lines;
    const crown = fg.find(g => g.id === "crown");
    const chin = fg.find(g => g.id === "chin");
    const ground = fg.find(g => g.id === "ground");
    if (crown && chin && ground && chin.y > crown.y + 0.01 && ground.y > chin.y) {
      const h = (ground.y - crown.y) / (chin.y - crown.y);
      hud.textContent = `${selImg.label}（自由区标尺）≈ ${h.toFixed(2)}H`;
      hud.style.display = "inline-flex";
      return;
    }
  }

  const ratio = computeRailRatio(api);
  if (ratio) {
    hud.textContent = `基准轨标尺 ≈ ${ratio.toFixed(2)}H`;
    hud.style.display = "inline-flex";
  } else {
    hud.style.display = "none";
  }
}
