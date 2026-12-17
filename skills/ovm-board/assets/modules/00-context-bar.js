/* Module 00c · Smart Contextual Floating Pill Bar
 * - Renders declaratively registered contextual actions (api.registerContextAction) beside single or multi-selection
 * - Supports standard click actions (run), direct press-and-drag actions (onMouseDown, e.g. 🔗 link drag),
 *   and custom inline widgets (render, e.g. 8-preset-color swatch popover)
 * - Automatically picks the clearest edge & orientation (horizontal top/bottom vs vertical right/left)
 */
OVMBoard.registerModule({
  id: "context-bar",
  order: 0.3,
  init(api) {
    const sync = () => requestAnimationFrame(() => renderContextBar(api));
    api.onChange((reason) => {
      if (reason === "link") return;
      sync();
    });
    window.addEventListener("resize", sync);
    api.updateContextBar = sync;
  }
});

function renderContextBar(api) {
  const bar = document.getElementById("contextBar");
  const stage = document.getElementById("stageCard");
  if (!bar || !stage) return;

  const items = api.getSelection();
  if (!items.length || api.state.data._linkingFrom || api.state.data._draftLink) {
    bar.style.display = "none";
    bar.innerHTML = "";
    return;
  }

  const ctx = {
    items,
    images: items.filter(i => i.kind === "image").map(i => i.obj),
    cards: items.filter(i => i.kind === "card").map(i => i.obj),
    state: api.state,
    api
  };

  const actions = api.getContextActions().filter(a => {
    try { return typeof a.when === "function" ? a.when(ctx) : true; } catch { return false; }
  });

  if (!actions.length) {
    bar.style.display = "none";
    bar.innerHTML = "";
    return;
  }

  const sr = stage.getBoundingClientRect();
  const { x: camX, y: camY, scale } = api.state.cam;
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  items.forEach(({ obj }) => {
    if (obj.wx == null) return;
    const b = api.getNodeWorldAABB ? api.getNodeWorldAABB(obj) : { minX: obj.wx, minY: obj.wy, maxX: obj.wx + obj.wDisp, maxY: obj.wy + obj.hDisp };
    const x1 = b.minX * scale + camX;
    const y1 = b.minY * scale + camY;
    const x2 = b.maxX * scale + camX;
    const y2 = b.maxY * scale + camY;
    minX = Math.min(minX, x1); minY = Math.min(minY, y1);
    maxX = Math.max(maxX, x2); maxY = Math.max(maxY, y2);
  });
  if (!isFinite(minX)) { bar.style.display = "none"; return; }

  const rulerW = stage.classList.contains("ruler-open") ? 84 : 12;
  const dockH = 74;
  const pad = 12;
  const safeLeft = rulerW;
  const safeTop = pad;
  const safeRight = sr.width - pad;
  const safeBottom = sr.height - dockH;

  if (maxX < safeLeft || minX > safeRight || maxY < safeTop || minY > safeBottom) {
    bar.style.display = "none";
    return;
  }

  const boxW = maxX - minX;
  const boxH = maxY - minY;
  const topClear = minY - safeTop;
  const bottomClear = safeBottom - maxY;
  const rightClear = safeRight - maxX;
  const leftClear = minX - safeLeft;

  const topOffset = items.length === 1 ? 36 : 14;
  let placement = "top";
  if (topClear >= topOffset + 46 && !(boxH > boxW * 1.45 && topClear < 84 && rightClear >= 140)) {
    placement = "top";
  } else if (rightClear >= 136) {
    placement = "right";
  } else if (leftClear >= 136) {
    placement = "left";
  } else if (bottomClear >= 54) {
    placement = "bottom";
  } else {
    placement = "inside-top";
  }

  const isVertical = placement === "right" || placement === "left";
  ctx.isVertical = isVertical;
  ctx.placement = placement;

  bar.className = "context-bar " + (isVertical ? "dir-vertical" : "dir-horizontal");
  bar.innerHTML = "";

  let lastGroup = null;
  actions.forEach(a => {
    if (lastGroup && a.group && a.group !== lastGroup) {
      const sep = document.createElement("div");
      sep.className = "ctx-sep";
      bar.appendChild(sep);
    }
    lastGroup = a.group || lastGroup;

    // Custom widget renderer (e.g., 8-preset-color popover trigger)
    if (typeof a.render === "function") {
      const el = a.render(ctx);
      if (el) bar.appendChild(el);
      return;
    }

    const btn = document.createElement("button");
    btn.type = "button";
    const isPrimary = typeof a.primary === "function" ? a.primary(ctx) : Boolean(a.primary);
    const isActive = typeof a.active === "function" ? a.active(ctx) : Boolean(a.active);
    const lbl = typeof a.label === "function" ? a.label(ctx) : (a.label || "");
    const hasIcon = Boolean(a.iconSvg || a.icon);
    const iconOnly = Boolean(hasIcon && !lbl);
    btn.className = "ctx-btn" + (iconOnly ? " icon-only" : "") + (isPrimary ? " primary" : "") + (isActive ? " active" : "") + (a.danger ? " danger" : "");
    if (a.iconSvg) {
      const wrap = document.createElement("span");
      wrap.style.cssText = "display:inline-flex;align-items:center;justify-content:center;";
      wrap.innerHTML = a.iconSvg;
      btn.appendChild(wrap);
      if (lbl) {
        const span = document.createElement("span");
        span.textContent = lbl;
        btn.appendChild(span);
      }
    } else {
      btn.textContent = a.icon ? (lbl ? `${a.icon} ${lbl}` : a.icon) : lbl;
    }
    if (a.title) btn.title = typeof a.title === "function" ? a.title(ctx) : a.title;

    if (typeof a.onMouseDown === "function") {
      btn.style.cursor = "grab";
      btn.onmousedown = (ev) => {
        if (ev.button !== 0) return;
        ev.stopPropagation();
        ev.preventDefault();
        a.onMouseDown(ev, ctx);
      };
    } else {
      btn.onmousedown = (e) => e.stopPropagation();
      btn.onclick = (e) => {
        e.stopPropagation();
        if (typeof a.run === "function") a.run(ctx);
      };
    }
    bar.appendChild(btn);
  });

  bar.style.display = "flex";
  bar.style.visibility = "hidden";
  const bw = bar.offsetWidth;
  const bh = bar.offsetHeight;

  let left = 0, top = 0;
  const gap = 10;
  if (placement === "top") {
    left = (minX + maxX) / 2 - bw / 2;
    top = minY - topOffset - bh;
  } else if (placement === "bottom") {
    left = (minX + maxX) / 2 - bw / 2;
    top = maxY + gap;
  } else if (placement === "right") {
    left = maxX + gap;
    top = Math.max(minY, safeTop) + Math.min(boxH, safeBottom - safeTop) * 0.18;
  } else if (placement === "left") {
    left = minX - gap - bw;
    top = Math.max(minY, safeTop) + Math.min(boxH, safeBottom - safeTop) * 0.18;
  } else {
    left = (Math.max(minX, safeLeft) + Math.min(maxX, safeRight)) / 2 - bw / 2;
    top = safeTop + 6;
  }

  left = Math.max(safeLeft, Math.min(safeRight - bw, left));
  top = Math.max(safeTop, Math.min(safeBottom - bh, top));
  bar.style.left = Math.round(left) + "px";
  bar.style.top = Math.round(top) + "px";
  bar.style.visibility = "visible";
}
