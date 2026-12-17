/* Module 00d · Spatial Right-Click "Add Here" Context Menu
 * - Intercepts right-click inside #canvasArea (never breaks native right-click in <input>/<textarea>)
 * - Resolves exact spatial context: Blank Canvas (wx, wy, nearRail) OR Image Spot (imgObj, nx, ny)
 * - Renders declaratively registered creation items from OVMBoard.registerAddMenuItem()
 */
OVMBoard.registerModule({
  id: "add-menu",
  order: 0.4,
  init(api) {
    const area = document.getElementById("canvasArea");
    const menu = document.getElementById("addMenu");
    const stage = document.getElementById("stageCard");
    if (!area || !menu || !stage) return;

    function closeAddMenu() {
      if (menu.style.display === "none") return false;
      menu.style.display = "none";
      menu.innerHTML = "";
      return true;
    }

    api.closeAddMenu = closeAddMenu;

    area.addEventListener("contextmenu", (e) => {
      if (["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
      e.preventDefault();
      e.stopPropagation();

      const target = resolveRightClickTarget(e, api);
      const ctx = { target, clientX: e.clientX, clientY: e.clientY, state: api.state, api };
      const items = api.getAddMenuItems().filter(it => {
        try { return typeof it.when === "function" ? it.when(ctx) : true; } catch { return false; }
      });

      if (!items.length) { closeAddMenu(); return; }
      renderAddMenu(menu, stage, e.clientX, e.clientY, target, items, ctx, closeAddMenu);
    });

    // Close automatically on left-click outside, camera zoom/pan, or universal release
    window.addEventListener("mousedown", (e) => {
      if (menu.style.display !== "none" && !menu.contains(e.target)) closeAddMenu();
    }, true);
    api.onChange((reason) => {
      if (reason === "camera") closeAddMenu();
    });
  },
  onRelease(api) {
    return api.closeAddMenu ? api.closeAddMenu() : false;
  }
});

function resolveRightClickTarget(e, api) {
  const worldPt = api.screenToWorld(e.clientX, e.clientY);
  // Check top-most image first using rotation-accurate world inverse transform
  const imgs = [...api.state.images].reverse();
  for (const imgObj of imgs) {
    if (imgObj.wx == null || !api.clientToImageNorm) continue;
    const hit = api.clientToImageNorm(imgObj, e.clientX, e.clientY, { clamp: false });
    if (hit.inside) {
      return { kind: "image", imgObj, nx: api.clamp01(hit.nx), ny: api.clamp01(hit.ny), wx: worldPt.wx, wy: worldPt.wy, nearRail: false };
    }
  }
  return {
    kind: "blank",
    imgObj: null,
    nx: null,
    ny: null,
    wx: worldPt.wx,
    wy: worldPt.wy,
    nearRail: Math.abs(worldPt.wy) < 110
  };
}

function renderAddMenu(menu, stage, clientX, clientY, target, items, ctx, closeAddMenu) {
  menu.innerHTML = "";

  // Subtle spatial location header
  const head = document.createElement("div");
  head.className = "add-menu-head";
  const dot = document.createElement("span");
  dot.className = "add-menu-dot" + (target.kind === "image" ? " img" : target.nearRail ? " rail" : "");
  const lbl = document.createElement("span");
  if (target.kind === "image") {
    lbl.textContent = `添加至「${target.imgObj.label}」(${target.nx.toFixed(2)}, ${target.ny.toFixed(2)})`;
  } else {
    lbl.textContent = target.nearRail ? "添加至 基准轨 Z=0" : "添加至 自由区";
  }
  head.append(dot, lbl);
  menu.appendChild(head);

  let lastGroup = null;
  items.forEach(it => {
    if (lastGroup && it.group && it.group !== lastGroup) {
      const sep = document.createElement("div");
      sep.className = "add-menu-sep";
      menu.appendChild(sep);
    }
    lastGroup = it.group || lastGroup;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "add-menu-item";
    btn.setAttribute("role", "menuitem");
    const icon = document.createElement("span");
    icon.className = "add-menu-icon";
    icon.textContent = it.icon || "+";
    const text = document.createElement("span");
    text.textContent = typeof it.label === "function" ? it.label(ctx) : it.label;
    btn.append(icon, text);
    btn.onclick = (ev) => {
      ev.stopPropagation();
      closeAddMenu();
      it.run(ctx);
    };
    menu.appendChild(btn);
  });

  // Position cleanly inside stageCard bounds (avoiding ruler & bottom dock)
  const sr = stage.getBoundingClientRect();
  menu.style.display = "flex";
  menu.style.visibility = "hidden";
  const mw = menu.offsetWidth;
  const mh = menu.offsetHeight;
  const minX = stage.classList.contains("ruler-open") ? 82 : 10;
  const maxX = sr.width - mw - 10;
  const maxY = sr.height - mh - 70;
  const x = Math.max(minX, Math.min(maxX, clientX - sr.left));
  const y = Math.max(10, Math.min(maxY, clientY - sr.top));
  menu.style.left = Math.round(x) + "px";
  menu.style.top = Math.round(y) + "px";
  menu.style.visibility = "visible";
}
