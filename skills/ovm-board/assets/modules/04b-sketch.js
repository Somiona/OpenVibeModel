/* Module 04b · Ultra-Light Image Sketch (8 Preset Colors, Eraser, Undo & Composite Review PNG Export)
 * - Controls live cleanly inside the Single-Image Smart Context Bar (Lucide Pen, Lucide Eraser, 8 Preset Colors)
 * - Pure distraction-free freehand sketching (draw as many strokes as you want);
 *   annotate any sketched region cleanly using the unified "+ 新增批注" pin/box tool!
 * - On submit, automatically composites Original Image + Sketch Strokes + Numbered Pins/Boxes into PNG for Agent!
 */
const SKETCH_PRESET_COLORS = [
  { hex: "#E5484D", name: "朱红" },
  { hex: "#2F6FED", name: "钴蓝" },
  { hex: "#149E5A", name: "翠绿" },
  { hex: "#F59E0B", name: "琥珀" },
  { hex: "#8B5CF6", name: "紫罗兰" },
  { hex: "#EC4899", name: "玫粉" },
  { hex: "#111111", name: "纯黑" },
  { hex: "#FFFFFF", name: "纯白" }
];

OVMBoard.registerModule({
  id: "sketch",
  order: 35,
  init(api) {
    api.state.data.sketches = (api.state.raw.sketches || []).map((s, i) => ({
      id: s.id || ("sk_" + i),
      imageId: s.imageId,
      color: s.color || SKETCH_PRESET_COLORS[0].hex,
      points: Array.isArray(s.points) ? s.points : []
    }));
    api.state.data.sketchTool = null; // null | "pen" | "eraser"
    api.state.data.sketchImageId = null;
    api.state.data.sketchColor = SKETCH_PRESET_COLORS[0].hex;
    api.state.data.sketchColorOpen = false;

    // Register Pen, Eraser (Lucide inline SVGs) & 8-Preset-Color Swatch inside Single-Image Smart Context Bar
    api.registerContextAction({
      id: "ctx-sketch-pen",
      group: "sketch",
      priority: 10,
      iconSvg: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>',
      title: "涂鸦画笔（可连续画多笔，点空白或 Esc 退出）",
      active: ({ images, state }) => state.data.sketchTool === "pen" && state.data.sketchImageId === images[0].id,
      when: ({ images, cards }) => images.length === 1 && cards.length === 0,
      run: ({ images, state }) => {
        const same = state.data.sketchTool === "pen" && state.data.sketchImageId === images[0].id;
        state.data.sketchTool = same ? null : "pen";
        state.data.sketchImageId = same ? null : images[0].id;
        state.data.sketchColorOpen = false;
        if (!same) state.data.addingNote = false;
        api.emit("viewport");
      }
    });

    api.registerContextAction({
      id: "ctx-sketch-eraser",
      group: "sketch",
      priority: 12,
      iconSvg: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/></svg>',
      title: "橡皮擦（点击或划过线条擦除）",
      active: ({ images, state }) => state.data.sketchTool === "eraser" && state.data.sketchImageId === images[0].id,
      when: ({ images, cards }) => images.length === 1 && cards.length === 0,
      run: ({ images, state }) => {
        const same = state.data.sketchTool === "eraser" && state.data.sketchImageId === images[0].id;
        state.data.sketchTool = same ? null : "eraser";
        state.data.sketchImageId = same ? null : images[0].id;
        state.data.sketchColorOpen = false;
        if (!same) state.data.addingNote = false;
        api.emit("viewport");
      }
    });

    api.registerContextAction({
      id: "ctx-sketch-color",
      group: "sketch",
      priority: 14,
      when: ({ images, cards }) => images.length === 1 && cards.length === 0,
      render: (ctx) => renderPresetColorControl(ctx, api)
    });

    api.isSketchActiveOn = (imgId) => Boolean(api.state.data.sketchTool && api.state.data.sketchImageId === imgId);
    api.handleSketchPointerDown = (e, overlay, imgObj) => handleSketchPointerDown(e, overlay, imgObj, api);
    api.buildSketchExports = () => buildSketchExports(api);
  },
  getChangeCount(api) {
    return (api.state.data.sketches || []).length;
  },
  onRelease(api) {
    let changed = false;
    if (api.state.data.sketchTool) { api.state.data.sketchTool = null; api.state.data.sketchImageId = null; changed = true; }
    if (api.state.data.sketchColorOpen) { api.state.data.sketchColorOpen = false; changed = true; }
    return changed;
  },
  renderOverlay(overlay, imgObj, api) {
    const tool = api.state.data.sketchTool;
    const isTarget = tool && api.state.data.sketchImageId === imgObj.id;
    if (isTarget) {
      overlay.classList.add(tool === "eraser" ? "sketch-eraser" : "sketch-pen");
    }

    const strokes = (api.state.data.sketches || []).filter(s => s.imageId === imgObj.id && s.points.length >= 2);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "sketch-svg");
    svg.setAttribute("viewBox", "0 0 1000 1000");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.dataset.sketchSvg = imgObj.id;

    strokes.forEach(st => {
      const d = pointsToSvgPath(st.points);
      const isLight = st.color.toUpperCase() === "#FFFFFF";
      const halo = document.createElementNS("http://www.w3.org/2000/svg", "path");
      halo.setAttribute("class", "sketch-stroke-path");
      halo.setAttribute("d", d);
      halo.setAttribute("stroke", isLight ? "rgba(17,17,17,0.55)" : "rgba(255,255,255,0.75)");
      halo.setAttribute("stroke-width", "6");

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("class", "sketch-stroke-path");
      path.setAttribute("d", d);
      path.setAttribute("stroke", st.color);
      path.setAttribute("stroke-width", "3.2");

      svg.append(halo, path);

      // Only attach stroke hit-targets while Eraser is active so strokes NEVER block normal selection/pin/box!
      if (isTarget && tool === "eraser") {
        const hit = document.createElementNS("http://www.w3.org/2000/svg", "path");
        hit.setAttribute("class", "sketch-stroke-hit");
        hit.setAttribute("d", d);
        hit.addEventListener("mousedown", (ev) => {
          if (ev.button !== 0) return;
          ev.stopPropagation(); ev.preventDefault();
          eraseStroke(api, st.id);
        });
        svg.appendChild(hit);
      }
    });

    overlay.appendChild(svg);
  },
  collectFeedback(api) {
    const strokes = (api.state.data.sketches || []).filter(s => s.points.length >= 2);
    if (!strokes.length) return null;
    const byImg = new Map();
    strokes.forEach(s => {
      if (!byImg.has(s.imageId)) byImg.set(s.imageId, []);
      byImg.get(s.imageId).push(s);
    });
    const lines = ["### 图面红线涂鸦（已与红标批注一并合成导图）"];
    const data = [];
    byImg.forEach((list, imgId) => {
      const im = api.state.images.find(i => i.id === imgId);
      const imgLabel = im ? im.label : imgId;
      const colorCounts = {};
      list.forEach(s => {
        const cName = (SKETCH_PRESET_COLORS.find(c => c.hex === s.color) || {}).name || s.color;
        colorCounts[cName] = (colorCounts[cName] || 0) + 1;
      });
      const colorDesc = Object.entries(colorCounts).map(([k, v]) => `${k}×${v}`).join("、");
      lines.push(`- **${imgLabel}**（共 ${list.length} 笔：${colorDesc}；合成对照图：\`sketch_${imgId}.png\`）`);
      data.push({ imageId: imgId, image: imgLabel, count: list.length, colors: colorCounts, exportFile: `sketch_${imgId}.png` });
    });
    return {
      key: "sketches",
      summary: `涂鸦 ${strokes.length} 笔`,
      markdown: lines.join("\n"),
      data
    };
  }
});

function renderPresetColorControl(ctx, api) {
  const { state } = api;
  const imgObj = ctx.images[0];
  const wrap = document.createElement("div");
  wrap.className = "sketch-color-wrap";

  const trig = document.createElement("button");
  trig.type = "button";
  trig.className = "sketch-color-trigger";
  const curColor = SKETCH_PRESET_COLORS.find(c => c.hex === state.data.sketchColor) || SKETCH_PRESET_COLORS[0];
  trig.title = `涂鸦颜色（${curColor.name} · 8 种预设）`;
  const dot = document.createElement("span");
  dot.className = "sketch-color-dot";
  dot.style.background = curColor.hex;
  trig.appendChild(dot);
  trig.onmousedown = (e) => e.stopPropagation();
  trig.onclick = (e) => {
    e.stopPropagation();
    state.data.sketchColorOpen = !state.data.sketchColorOpen;
    if (api.updateContextBar) api.updateContextBar();
  };
  wrap.appendChild(trig);

  if (state.data.sketchColorOpen) {
    const pop = document.createElement("div");
    const popDir = ctx.placement === "bottom" ? "dir-down" : (ctx.placement === "right" ? "dir-right" : (ctx.placement === "left" ? "dir-left" : "dir-up"));
    pop.className = "sketch-color-pop " + popDir;
    pop.onmousedown = (e) => e.stopPropagation();
    SKETCH_PRESET_COLORS.forEach(c => {
      const sw = document.createElement("button");
      sw.type = "button";
      sw.className = "sketch-swatch-btn" + (c.hex === state.data.sketchColor ? " active" : "");
      sw.style.background = c.hex;
      sw.title = c.name;
      sw.onclick = (e) => {
        e.stopPropagation();
        state.data.sketchColor = c.hex;
        state.data.sketchTool = "pen";
        state.data.sketchImageId = imgObj.id;
        state.data.sketchColorOpen = false;
        state.data.addingNote = false;
        api.emit("viewport");
      };
      pop.appendChild(sw);
    });
    wrap.appendChild(pop);
  }
  return wrap;
}

function handleSketchPointerDown(e, overlay, imgObj, api) {
  const tool = api.state.data.sketchTool;
  if (!tool || api.state.data.sketchImageId !== imgObj.id) return false;

  // Lock live overlay rect FIRST (AGENTS.md DOM invariant!)
  const rect = overlay.getBoundingClientRect();
  if (!rect.width || !rect.height) return false;
  const toNorm = (cx, cy) => {
    if (api.clientToImageNorm) {
      const p = api.clientToImageNorm(imgObj, cx, cy, { clamp: true });
      return [+p.nx.toFixed(4), +p.ny.toFixed(4)];
    }
    const rawNx = api.clamp01((cx - rect.left) / rect.width);
    return [+(api.state.flipped ? 1 - rawNx : rawNx).toFixed(4), +api.clamp01((cy - rect.top) / rect.height).toFixed(4)];
  };

  if (tool === "eraser") {
    const hitErase = (cx, cy) => {
      const pt = toNorm(cx, cy);
      const list = api.state.data.sketches || [];
      const hit = list.find(s => s.imageId === imgObj.id && isNearStroke(pt, s.points, 0.022));
      if (hit) eraseStroke(api, hit.id);
    };
    hitErase(e.clientX, e.clientY);
    const onMove = (me) => hitErase(me.clientX, me.clientY);
    const onUp = () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return true;
  }

  const svg = overlay.querySelector(`[data-sketch-svg="${imgObj.id}"]`);
  if (!svg) return false;
  const color = api.state.data.sketchColor || SKETCH_PRESET_COLORS[0].hex;
  const pts = [toNorm(e.clientX, e.clientY)];

  const livePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
  livePath.setAttribute("class", "sketch-stroke-path");
  livePath.setAttribute("stroke", color);
  livePath.setAttribute("stroke-width", "3.2");
  livePath.setAttribute("d", pointsToSvgPath(pts));
  svg.appendChild(livePath);

  const onMove = (me) => {
    const p = toNorm(me.clientX, me.clientY);
    const last = pts[pts.length - 1];
    if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 0.003) return;
    pts.push(p);
    livePath.setAttribute("d", pointsToSvgPath(pts));
  };
  const onUp = () => {
    window.removeEventListener("mousemove", onMove);
    window.removeEventListener("mouseup", onUp);
    livePath.remove();
    if (pts.length >= 2) {
      api.state.data.sketches.push({
        id: "sk_" + Date.now() + "_" + Math.floor(Math.random() * 100),
        imageId: imgObj.id,
        color,
        points: pts
      });
      api.refresh();
    }
  };
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onUp);
  return true;
}

function eraseStroke(api, strokeId) {
  api.state.data.sketches = (api.state.data.sketches || []).filter(s => s.id !== strokeId);
  api.refresh();
}

function pointsToSvgPath(pts) {
  if (!pts || !pts.length) return "";
  return pts.map((p, i) => `${i === 0 ? "M" : "L"} ${(p[0] * 1000).toFixed(1)} ${(p[1] * 1000).toFixed(1)}`).join(" ");
}

function isNearStroke(pt, pts, tol) {
  for (let i = 0; i < pts.length; i++) {
    if (Math.hypot(pt[0] - pts[i][0], pt[1] - pts[i][1]) <= tol) return true;
  }
  return false;
}

// Composite Original Image + All Sketch Strokes + Numbered Pins/Boxes into ONE clear review PNG for Agent!
function buildSketchExports(api) {
  const strokes = (api.state.data.sketches || []).filter(s => s.points.length >= 2);
  if (!strokes.length) return [];
  const anns = api.state.data.annotations || [];
  const imgIds = [...new Set(strokes.map(s => s.imageId))];
  const exports = [];

  imgIds.forEach(imgId => {
    const imgObj = api.state.images.find(i => i.id === imgId);
    if (!imgObj || !imgObj.canvas || !imgObj.w || !imgObj.h) return;
    const c = document.createElement("canvas");
    c.width = imgObj.w; c.height = imgObj.h;
    const ctx = c.getContext("2d");
    ctx.drawImage(imgObj.canvas, 0, 0);

    const minDim = Math.min(imgObj.w, imgObj.h);
    const lineW = Math.max(3, Math.round(minDim * 0.0045));

    // 1. Draw all sketch strokes
    strokes.filter(s => s.imageId === imgId).forEach(s => {
      const drawStroke = (color, width) => {
        ctx.beginPath();
        s.points.forEach((p, idx) => {
          const x = p[0] * imgObj.w, y = p[1] * imgObj.h;
          if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = color; ctx.lineWidth = width;
        ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.stroke();
      };
      drawStroke(s.color === "#FFFFFF" ? "rgba(17,17,17,0.6)" : "rgba(255,255,255,0.8)", lineW * 1.85);
      drawStroke(s.color, lineW);
    });

    // 2. Overlay numbered annotations (#1, #2...) so Agent visually matches each box/pin to the strokes inside!
    const badgeR = Math.max(12, Math.round(minDim * 0.018));
    anns.forEach((an, idx) => {
      if (an.imageId !== imgId) return;
      const col = an.tag === "保护区勿动" ? "#149E5A" : "#E5484D";
      const ax = an.x * imgObj.w, ay = an.y * imgObj.h;
      if (an.shape === "box" && an.w && an.h) {
        ctx.save();
        ctx.strokeStyle = col;
        ctx.lineWidth = Math.max(2, lineW * 0.7);
        ctx.setLineDash([lineW * 2, lineW * 1.5]);
        ctx.strokeRect(ax, ay, an.w * imgObj.w, an.h * imgObj.h);
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(ax, ay, badgeR, 0, Math.PI * 2);
      ctx.fillStyle = col; ctx.fill();
      ctx.lineWidth = Math.max(2, lineW * 0.5); ctx.strokeStyle = "#fff"; ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.font = `700 ${Math.round(badgeR * 1.15)}px -apple-system, sans-serif`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(String(idx + 1), ax, ay);
    });

    try {
      exports.push({ imageId: imgId, label: imgObj.label, dataUri: c.toDataURL("image/png") });
    } catch { /* ignore */ }
  });
  return exports;
}
