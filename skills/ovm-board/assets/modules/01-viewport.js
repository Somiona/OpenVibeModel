/* Module 01 · Figma-Style Ground-Rail Infinite Workbench Viewport
 * - Central infinite Z=0 Ground Rail with magnetic snap & bottom-anchored scaling
 * - Left-drag empty canvas = Marquee Multi-Selection; Shift+Click = Multi-select toggle
 * - Two-finger scroll / Space+drag = Pan; Trackpad Pinch / Ctrl(Cmd)+Wheel = Cursor-centered Zoom
 * - Quiet minimal node headers; contextual actions delegated to OVMBoard.registerContextAction()
 * - Frontend SHA-256 dedup drag-and-drop image upload
 */
OVMBoard.registerModule({
  id: "viewport",
  order: 1,
  init(api) {
    const { state } = api;
    const area = document.getElementById("canvasArea");
    const marqueeEl = document.getElementById("marqueeBox");
    let spaceHeld = false;
    let initialFitDone = false;

    function screenToWorld(clientX, clientY) {
      const r = area.getBoundingClientRect();
      return {
        wx: (clientX - r.left - state.cam.x) / state.cam.scale,
        wy: (clientY - r.top - state.cam.y) / state.cam.scale
      };
    }

    // Universal Rotation-Accurate Coordinate Math (works at ANY rotation angle, flip & zoom!)
    function clientToImageNorm(imgObj, clientX, clientY, { clamp = true } = {}) {
      const pt = screenToWorld(clientX, clientY);
      const cx = imgObj.wx + imgObj.wDisp / 2;
      const cy = imgObj.wy + imgObj.hDisp / 2;
      const rad = -((imgObj.rot || 0) * Math.PI / 180);
      const cos = Math.cos(rad), sin = Math.sin(rad);
      const dx = pt.wx - cx, dy = pt.wy - cy;
      const lx = dx * cos - dy * sin;
      const ly = dx * sin + dy * cos;
      const rawNx = (lx + imgObj.wDisp / 2) / Math.max(1, imgObj.wDisp);
      const rawNy = (ly + imgObj.hDisp / 2) / Math.max(1, imgObj.hDisp);
      const inside = rawNx >= 0 && rawNx <= 1 && rawNy >= 0 && rawNy <= 1;
      const uNx = clamp ? api.clamp01(rawNx) : rawNx;
      const uNy = clamp ? api.clamp01(rawNy) : rawNy;
      return { nx: state.flipped ? (1 - uNx) : uNx, ny: uNy, inside };
    }

    function imageNormToWorld(imgObj, nx, ny) {
      const effNx = state.flipped ? (1 - nx) : nx;
      const lx = (effNx - 0.5) * imgObj.wDisp;
      const ly = (ny - 0.5) * imgObj.hDisp;
      const rad = (imgObj.rot || 0) * Math.PI / 180;
      const cos = Math.cos(rad), sin = Math.sin(rad);
      const cx = imgObj.wx + imgObj.wDisp / 2;
      const cy = imgObj.wy + imgObj.hDisp / 2;
      return {
        x: cx + lx * cos - ly * sin,
        y: cy + lx * sin + ly * cos
      };
    }

    function getNodeWorldAABB(obj) {
      const w = obj.wDisp || 280, h = obj.hDisp || 180;
      const rot = obj.rot || 0;
      if (!rot) {
        return { minX: obj.wx, minY: obj.wy, maxX: obj.wx + w, maxY: obj.wy + h };
      }
      const rad = rot * Math.PI / 180;
      const ac = Math.abs(Math.cos(rad)), as = Math.abs(Math.sin(rad));
      const bw = w * ac + h * as;
      const bh = w * as + h * ac;
      const cx = obj.wx + w / 2, cy = obj.wy + h / 2;
      return { minX: cx - bw / 2, minY: cy - bh / 2, maxX: cx + bw / 2, maxY: cy + bh / 2 };
    }

    let zoomMenu = null;

    function setZoomCentered(targetScale) {
      const r = area.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const cx = r.width / 2, cy = r.height / 2;
      const oldScale = state.cam.scale;
      const nextScale = Math.max(0.15, Math.min(5, targetScale));
      state.cam.x = cx - (cx - state.cam.x) * (nextScale / oldScale);
      state.cam.y = cy - (cy - state.cam.y) * (nextScale / oldScale);
      state.cam.scale = nextScale;
      applyCamera();
    }

    function fitRail() {
      const railImgs = state.images.filter(i => i.onRail && i.wx != null);
      if (!railImgs.length) { fitAll(); return; }
      const b = getWorldBounds(railImgs);
      fitBox(b.minX, b.minY, b.maxX, b.maxY, 72);
      const railEl = document.getElementById("groundRailLine");
      if (railEl) {
        railEl.classList.add("snap-hot");
        setTimeout(() => railEl.classList.remove("snap-hot"), 650);
      }
    }

    function applyCamera() {
      const wl = document.getElementById("worldLayer");
      if (wl) wl.style.transform = `translate(${state.cam.x}px, ${state.cam.y}px) scale(${state.cam.scale})`;
      if (zoomMenu) {
        const lbl = zoomMenu.el.querySelector(".fp-trigger > span:first-child");
        if (lbl) lbl.textContent = Math.round(state.cam.scale * 100) + "%";
      }
      api.emit("camera");
      api.emit("link");
    }

    // Mount interactive Figma-style Zoom HUD dropdown
    const zoomHost = document.getElementById("zoomHudHost");
    if (zoomHost) {
      zoomMenu = OVMUI.createFloatingPillMenu({
        label: "100%",
        mode: "multi",
        direction: "up",
        closeOnSelect: true,
        active: false,
        items: [
          { kind: "action", label: "全局适配 (0)", onClick: () => fitAll() },
          { kind: "action", label: "聚焦基准轨", onClick: () => fitRail() },
          { kind: "action", label: "50%", onClick: () => setZoomCentered(0.5) },
          { kind: "action", label: "100%", onClick: () => setZoomCentered(1.0) },
          { kind: "action", label: "200%", onClick: () => setZoomCentered(2.0) }
        ]
      });
      zoomHost.appendChild(zoomMenu.el);
    }

    // Interactive ? Shortcut Cheat-Sheet Toggle
    const helpBtn = document.getElementById("btnHelp");
    const helpPop = document.getElementById("helpPopover");
    if (helpBtn && helpPop) {
      helpBtn.onclick = (e) => {
        e.stopPropagation();
        const open = helpPop.style.display === "none";
        helpPop.style.display = open ? "flex" : "none";
        helpBtn.classList.toggle("active", open);
      };
      window.addEventListener("mousedown", (e) => {
        if (helpPop.style.display !== "none" && !helpPop.contains(e.target) && e.target !== helpBtn) {
          helpPop.style.display = "none";
          helpBtn.classList.remove("active");
        }
      });
    }

    function arrangeRail() {
      const RAIL_GAP = 46;
      const railImgs = state.images.filter(i => i.onRail).sort((a, b) => (a.wx || 0) - (b.wx || 0));
      let x = 0;
      railImgs.forEach(img => {
        img.wx = x;
        // Preserve user's fine-tuned foot offset below Z=0 if already within rail band!
        const curBottom = (img.wy != null) ? (img.wy + img.hDisp) : 0;
        if (!(curBottom >= 0 && curBottom <= img.hDisp * 0.28)) {
          img.wy = -img.hDisp;
        }
        x += img.wDisp + RAIL_GAP;
      });
      api.emit("guides");
      fitAll();
      api.showToast("已按 Z=0 基准轨重新排齐");
    }

    function getWorldBounds(nodes) {
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      const includeObj = (obj) => {
        if (obj.wx == null) return;
        const b = getNodeWorldAABB(obj);
        minX = Math.min(minX, b.minX); minY = Math.min(minY, b.minY - 36);
        maxX = Math.max(maxX, b.maxX); maxY = Math.max(maxY, b.maxY);
      };
      if (nodes && nodes.length) {
        nodes.forEach(includeObj);
      } else {
        state.images.forEach(includeObj);
        (state.data.cards || []).forEach(includeObj);
        (state.data.zones || []).forEach(includeObj);
      }
      if (!isFinite(minX)) return { minX: -200, minY: -300, maxX: 600, maxY: 200 };
      return { minX, minY, maxX, maxY };
    }

    function fitBox(minX, minY, maxX, maxY, pad = 74) {
      const r = area.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const stage = document.getElementById("stageCard");
      const leftPad = (stage && stage.classList.contains("ruler-open")) ? pad + 44 : pad;
      const bw = Math.max(120, maxX - minX);
      const bh = Math.max(120, maxY - minY);
      const scale = Math.max(0.18, Math.min(2.2, Math.min((r.width - leftPad - pad) / bw, (r.height - pad * 2 - 52) / bh)));
      state.cam.scale = scale;
      state.cam.x = leftPad + (r.width - leftPad - pad - bw * scale) / 2 - minX * scale;
      state.cam.y = (r.height - 40 - bh * scale) / 2 - minY * scale;
      applyCamera();
    }

    function fitAll() {
      const b = getWorldBounds();
      fitBox(b.minX, b.minY, b.maxX, b.maxY, 64);
    }

    function focusNode(kind, id) {
      const node = api.findNodeObj(kind, id);
      if (!node || node.wx == null) return;
      api.setSelection([{ kind, id }]);
      fitBox(node.wx, node.wy - 32, node.wx + node.wDisp, node.wy + node.hDisp, 76);
    }

    function focusSelection() {
      const sel = api.getSelection();
      if (!sel.length) { fitAll(); return; }
      const b = getWorldBounds(sel.map(s => s.obj));
      fitBox(b.minX, b.minY, b.maxX, b.maxY, 76);
    }

    function ensureNodeVisible(kind, id) {
      const node = api.findNodeObj(kind, id);
      if (!node || node.wx == null) return;
      const r = area.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const sx1 = node.wx * state.cam.scale + state.cam.x;
      const sy1 = node.wy * state.cam.scale + state.cam.y;
      const sx2 = (node.wx + node.wDisp) * state.cam.scale + state.cam.x;
      const sy2 = (node.wy + node.hDisp) * state.cam.scale + state.cam.y;
      const visible = sx2 > 64 && sx1 < r.width - 48 && sy2 > 48 && sy1 < r.height - 72;
      if (!visible) {
        const cx = node.wx + node.wDisp / 2;
        const cy = node.wy + node.hDisp / 2;
        state.cam.x = r.width / 2 - cx * state.cam.scale;
        state.cam.y = (r.height - 36) / 2 - cy * state.cam.scale;
        applyCamera();
      }
    }

    // Shared group drag helper used by images, cards & group bounding box
    function startMoveSelection(startEv, draggedRef) {
      if (draggedRef && !api.isSelected(draggedRef.kind, draggedRef.id)) {
        api.setSelection([draggedRef]);
      }
      const moving = api.getSelection();
      if (!moving.length) return;

      const sx = startEv.clientX, sy = startEv.clientY;
      const scale = state.cam.scale;
      const origins = moving.map(m => ({ ...m, ox: m.obj.wx, oy: m.obj.wy }));
      const singleImg = (origins.length === 1 && origins[0].kind === "image") ? origins[0].obj : null;
      const railEl = document.getElementById("groundRailLine");
      const railZoneEl = document.getElementById("railZoneBand");
      let moved = false;

      const onMove = (me) => {
        const dx = (me.clientX - sx) / scale;
        const dy = (me.clientY - sy) / scale;
        if (!moved && Math.hypot(me.clientX - sx, me.clientY - sy) < 3) return;
        moved = true;

        origins.forEach(({ kind, id, obj, ox, oy }) => {
          obj.wx = ox + dx;
          let nextWy = oy + dy;
          if (singleImg && obj === singleImg) {
            const topY = nextWy;
            const bottomY = nextWy + obj.hDisp;
            const wasOnRail = obj.onRail;
            // Smooth zero-friction Main Rail Zone check (NO sticky pixel clamp fighting micro-nudges!)
            const inRailZone = (bottomY >= -36) && (topY < 0) && (bottomY <= obj.hDisp * 0.40);
            obj.onRail = inRailZone;
            if (railZoneEl) railZoneEl.classList.toggle("drag-hot", inRailZone);
            if (railEl) railEl.classList.toggle("snap-hot", inRailZone);
            if (wasOnRail !== inRailZone) {
              const el = document.querySelector(`.canvas-node[data-node-kind="image"][data-node-id="${obj.id}"]`);
              if (el) {
                el.classList.toggle("on-rail", inRailZone);
                el.classList.toggle("off-rail", !inRailZone);
                const zTag = el.querySelector(".zone-tag");
                if (zTag) {
                  zTag.className = "zone-tag " + (inRailZone ? "on-rail" : "off-rail");
                  zTag.textContent = inRailZone ? "主轴" : "自由区";
                }
              }
            }
          } else if (kind === "image") {
            const topY = nextWy;
            const bottomY = nextWy + obj.hDisp;
            obj.onRail = (bottomY >= -36) && (topY < 0) && (bottomY <= obj.hDisp * 0.40);
          }
          obj.wy = nextWy;
          obj.userPositioned = true;
          const el = document.querySelector(`.canvas-node[data-node-kind="${kind}"][data-node-id="${id}"]`);
          if (el) { el.style.left = obj.wx + "px"; el.style.top = obj.wy + "px"; el.classList.add("dragging"); }
        });

        const gBox = document.getElementById("groupSelBox");
        if (gBox && origins.length >= 2) {
          const b = getWorldBounds(origins.map(o => o.obj));
          gBox.style.left = (b.minX - 10) + "px";
          gBox.style.top = (b.minY + 26) + "px";
        }
        if (api.redrawWorldLinks) api.redrawWorldLinks();
        if (api.updateContextBar) api.updateContextBar();
        api.emit("link");
      };
      const onUp = () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
        if (railEl) railEl.classList.remove("snap-hot");
        if (railZoneEl) railZoneEl.classList.remove("drag-hot");
        if (moved) api.emit("guides");
        else if (draggedRef && state.selection.length > 1) api.setSelection([draggedRef]);
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    }

    api.screenToWorld = screenToWorld;
    api.clientToImageNorm = clientToImageNorm;
    api.imageNormToWorld = imageNormToWorld;
    api.getNodeWorldAABB = getNodeWorldAABB;
    api.applyCamera = applyCamera;
    api.fitAll = fitAll;
    api.fitRail = fitRail;
    api.focusNode = focusNode;
    api.focusSelection = focusSelection;
    api.ensureNodeVisible = ensureNodeVisible;
    api.arrangeRail = arrangeRail;
    api.startMoveSelection = startMoveSelection;

    // Native Trackpad & Mouse Wheel Navigation (Mac & Windows Precision Touchpad)
    // - Pinch (ctrlKey) or Ctrl/Cmd+Wheel -> Cursor-centered Zoom
    // - Two-finger scroll (no ctrlKey/metaKey) -> Smooth 2D Pan
    area.addEventListener("wheel", (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        const r = area.getBoundingClientRect();
        const mx = e.clientX - r.left, my = e.clientY - r.top;
        const oldScale = state.cam.scale;
        const delta = e.deltaMode === 1 ? e.deltaY * 18 : e.deltaY;
        const factor = Math.exp(-Math.max(-160, Math.min(160, delta)) * 0.005);
        const nextScale = Math.max(0.15, Math.min(5, oldScale * factor));
        state.cam.x = mx - (mx - state.cam.x) * (nextScale / oldScale);
        state.cam.y = my - (my - state.cam.y) * (nextScale / oldScale);
        state.cam.scale = nextScale;
      } else {
        const mult = e.deltaMode === 1 ? 24 : 1;
        state.cam.x -= e.deltaX * mult;
        state.cam.y -= e.deltaY * mult;
      }
      applyCamera();
    }, { passive: false });

    // Single-Canonical Keyboard Shortcuts (zero duplicate bindings!)
    // Space = hold to pan | 0 = fit all | F = focus selection | Esc = clear/cancel
    window.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
      if (e.code === "Space" && !e.repeat) {
        e.preventDefault();
        spaceHeld = true;
        area.classList.add("space-pan");
      } else if (e.key === "0") {
        fitAll();
      } else if (e.key.toLowerCase() === "f") {
        focusSelection();
      } else if (e.key === "Escape") {
        api.release("escape");
      }
    });
    window.addEventListener("keyup", (e) => {
      if (e.code === "Space") {
        spaceHeld = false;
        area.classList.remove("space-pan");
      }
    });

    // Canvas Pointer Interaction:
    // - Space + Left-drag OR Middle-mouse drag -> Pan
    // - Left-drag on empty canvas -> Marquee Multi-Selection (Shift adds to selection)
    // - Click empty canvas (no drag) -> Universal api.release("canvas-blank")
    area.addEventListener("mousedown", (e) => {
      const isPanGesture = (e.button === 1) || (e.button === 0 && spaceHeld);
      if (isPanGesture) {
        e.preventDefault();
        area.classList.add("panning-active");
        const sx = e.clientX - state.cam.x, sy = e.clientY - state.cam.y;
        const onMove = (me) => { state.cam.x = me.clientX - sx; state.cam.y = me.clientY - sy; applyCamera(); };
        const onUp = () => {
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseup", onUp);
          area.classList.remove("panning-active");
        };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
        return;
      }

      if (e.button !== 0) return;
      const onEmpty = e.target === area || e.target.id === "worldLayer" || e.target.id === "groundRailLine" || e.target.id === "worldLinksSvg" || e.target.classList.contains("virtual-zone");
      if (!onEmpty) return;
      if (api.state.data._linkingFrom) { api.release("canvas-blank"); return; }

      e.preventDefault();
      const stageRect = document.getElementById("stageCard").getBoundingClientRect();
      const startX = e.clientX - stageRect.left, startY = e.clientY - stageRect.top;
      const baseSel = e.shiftKey ? [...state.selection] : [];
      let dragged = false;

      const onMove = (me) => {
        const curX = me.clientX - stageRect.left, curY = me.clientY - stageRect.top;
        if (!dragged && Math.hypot(curX - startX, curY - startY) < 6) return;
        dragged = true;
        const x1 = Math.min(startX, curX), y1 = Math.min(startY, curY);
        const w = Math.abs(curX - startX), h = Math.abs(curY - startY);
        marqueeEl.style.display = "block";
        marqueeEl.style.left = x1 + "px"; marqueeEl.style.top = y1 + "px";
        marqueeEl.style.width = w + "px"; marqueeEl.style.height = h + "px";

        const p1 = screenToWorld(stageRect.left + x1, stageRect.top + y1);
        const p2 = screenToWorld(stageRect.left + x1 + w, stageRect.top + y1 + h);
        const hits = [...baseSel];
        const testHit = (kind, obj) => {
          if (obj.wx == null) return;
          const overlap = obj.wx <= p2.wx && (obj.wx + obj.wDisp) >= p1.wx && obj.wy <= p2.wy && (obj.wy + obj.hDisp) >= p1.wy;
          if (overlap) hits.push({ kind, id: obj.id });
        };
        state.images.forEach(im => testHit("image", im));
        (state.data.cards || []).forEach(c => testHit("card", c));
        api.setSelection(hits);
      };

      const onUp = () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
        marqueeEl.style.display = "none";
        if (!dragged && !e.shiftKey) api.release("canvas-blank");
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    });

    // Unified Image Import Pipeline (shared by Drag-and-Drop, Right-Click File Picker, and Clipboard Paste!)
    async function importImageFiles(files, dropPt) {
      const imgFiles = Array.from(files || []).filter(f => f && (!f.type || f.type.startsWith("image/")));
      if (!imgFiles.length) return;
      const pt = dropPt || screenToWorld(area.getBoundingClientRect().left + area.clientWidth / 2, area.getBoundingClientRect().top + area.clientHeight / 2);

      for (let idx = 0; idx < imgFiles.length; idx++) {
        const file = imgFiles[idx];
        const filename = file.name || ("clipboard_" + Date.now() + ".png");
        const buf = await file.arrayBuffer();
        const sha = await api.sha256Hex(buf);
        const dataUri = await blobToDataUri(file);

        let finalPath = filename, reused = false, finalSha = sha || "";
        if (state.liveSave) {
          try {
            let existsRes = { exists: false };
            if (sha) {
              const chk = await fetch("/api/check-hash", {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ sha256: sha, filename })
              });
              if (chk.ok) existsRes = await chk.json();
            }
            if (existsRes.exists && existsRes.relPath) {
              finalPath = existsRes.relPath; reused = true;
              if (existsRes.sha256) finalSha = existsRes.sha256;
              api.showToast(`已关联项目内现有文件：${finalPath}（未重复拷贝）`);
            } else {
              const up = await fetch("/api/upload", {
                method: "POST",
                headers: { "Content-Type": file.type || "image/png", "X-Filename": encodeURIComponent(filename) },
                body: buf
              });
              if (up.ok) {
                const upRes = await up.json();
                finalPath = upRes.relPath || finalPath; reused = Boolean(upRes.reused);
                if (upRes.sha256) finalSha = upRes.sha256;
                api.showToast(reused ? `已关联项目文件：${finalPath}` : `已自动保存到 ${finalPath}`);
              }
            }
          } catch { api.showToast(`仅本地预览：${filename}`); }
        } else { api.showToast(`离线模式已贴入预览：${filename}`); }

        const snapToRail = Math.abs(pt.wy) < 110;
        const newImg = {
          id: "drop_" + Date.now() + "_" + idx,
          label: filename.replace(/\.[^.]+$/, ""),
          path: finalPath, sha256: finalSha, src: dataUri, onRail: snapToRail,
          wx: pt.wx + idx * 40, wy: snapToRail ? -420 : (pt.wy - 120),
          wDisp: null, hDisp: snapToRail ? 420 : 240,
          userPositioned: true, dropped: true, reusedExisting: reused,
          w: 0, h: 0, canvas: null, ctx: null
        };
        state.images.push(newImg);
        api.loadImageAsset(newImg, () => {
          const aspect = (newImg.w && newImg.h) ? (newImg.w / newImg.h) : 1;
          newImg.wDisp = Math.round(newImg.hDisp * aspect);
          if (newImg.onRail) newImg.wy = -newImg.hDisp;
          api.setSelection([{ kind: "image", id: newImg.id }]);
          api.refresh();
        });
      }
    }

    async function pasteClipboardImage(dropPt) {
      if (!navigator.clipboard || !navigator.clipboard.read) {
        api.showToast("当前浏览器限制直接读剪贴板，请按 Ctrl/Cmd+V 粘贴图片");
        return;
      }
      try {
        const items = await navigator.clipboard.read();
        const files = [];
        for (const item of items) {
          const imgType = item.types.find(t => t.startsWith("image/"));
          if (imgType) {
            const blob = await item.getType(imgType);
            const ext = (imgType.split("/")[1] || "png").replace("jpeg", "jpg");
            files.push(new File([blob], `clipboard_${Date.now()}.${ext}`, { type: imgType }));
          }
        }
        if (files.length) await importImageFiles(files, dropPt);
        else api.showToast("剪贴板中没有图片");
      } catch {
        api.showToast("浏览器未授予剪贴板权限，请直接按 Ctrl/Cmd+V 粘贴图片");
      }
    }

    api.importImageFiles = importImageFiles;

    // Native Ctrl/Cmd+V paste image anywhere on the canvas (works even on file://!)
    window.addEventListener("paste", (e) => {
      if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
      const items = Array.from((e.clipboardData && e.clipboardData.items) || []);
      const files = items.filter(it => it.type && it.type.startsWith("image/")).map(it => it.getAsFile()).filter(Boolean);
      if (!files.length) return;
      e.preventDefault();
      importImageFiles(files, null);
    });

    // Register Built-in Smart Contextual Actions & Right-Click Add Items
    registerViewportContextActions(api);

    const fileInput = document.getElementById("fileImportInput");
    let pendingFileDropPt = null;
    if (fileInput) {
      fileInput.addEventListener("change", () => {
        if (fileInput.files && fileInput.files.length) {
          importImageFiles(fileInput.files, pendingFileDropPt);
          fileInput.value = "";
        }
      });
    }

    api.registerAddMenuItem({
      id: "add-import-image",
      group: "canvas",
      priority: 20,
      icon: "🖼",
      label: "导入本地参考图…",
      when: ({ target }) => target.kind === "blank",
      run: ({ target }) => {
        pendingFileDropPt = { wx: target.wx, wy: target.wy };
        if (fileInput) fileInput.click();
      }
    });

    api.registerAddMenuItem({
      id: "add-paste-image",
      group: "canvas",
      priority: 30,
      icon: "📋",
      label: "粘贴剪贴板图片",
      when: ({ target }) => target.kind === "blank",
      run: ({ target }) => pasteClipboardImage({ wx: target.wx, wy: target.wy })
    });

    // Drag & Drop local images with frontend SHA-256 dedup against project files
    const banner = document.getElementById("dropBanner");
    area.addEventListener("dragover", (e) => { e.preventDefault(); area.classList.add("drag-over"); banner.classList.add("show"); });
    area.addEventListener("dragleave", (e) => { if (e.target === area) { area.classList.remove("drag-over"); banner.classList.remove("show"); } });
    area.addEventListener("drop", async (e) => {
      e.preventDefault();
      area.classList.remove("drag-over");
      banner.classList.remove("show");
      const assetPayload = e.dataTransfer.getData("application/x-ovm-asset");
      if (assetPayload && api.placeProjectAsset) {
        try {
          const asset = JSON.parse(assetPayload);
          await api.placeProjectAsset(asset, screenToWorld(e.clientX, e.clientY));
          return;
        } catch { /* fall through */ }
      }
      const files = Array.from(e.dataTransfer.files || []).filter(f => f.type.startsWith("image/"));
      if (!files.length) return;
      await importImageFiles(files, screenToWorld(e.clientX, e.clientY));
    });

    api.onChange((reason) => {
      if (reason === "link" || reason === "camera") return;
      if (api.autoLayout) api.autoLayout({ force: false });
      renderWorld(api, () => spaceHeld);
      if (reason === "ready" && !initialFitDone) {
        initialFitDone = true;
        if (state._restoredFromDraft) applyCamera();
        else fitAll();
      }
    });
  },
  onRelease(api, reason) {
    let changed = false;
    const helpPop = document.getElementById("helpPopover");
    const helpBtn = document.getElementById("btnHelp");
    if (helpPop && helpPop.style.display !== "none") {
      helpPop.style.display = "none";
      if (helpBtn) helpBtn.classList.remove("active");
    }
    if (reason === "escape" && api.state.overlayCompare) {
      api.state.overlayCompare = null;
      changed = true;
    }
    return changed;
  },

  renderDock(slot, api) {
    const { state } = api;
    const visMenu = OVMUI.createFloatingPillMenu({
      label: "标点显示", mode: "multi", direction: "up", closeOnSelect: false,
      active: () => api.shouldShowColorPins() || api.shouldShowNotePins(),
      items: [
        {
          label: "色卡圆针",
          active: () => api.shouldShowColorPins(),
          onClick: () => { state.pinColorOverride = !api.shouldShowColorPins(); api.emit("vis"); }
        },
        {
          label: "红标批注",
          active: () => api.shouldShowNotePins(),
          onClick: () => { state.pinNoteOverride = !api.shouldShowNotePins(); api.emit("vis"); }
        }
      ]
    });
    api.onChange((reason) => {
      if (reason === "module" || reason === "vis" || reason === "refresh") visMenu.sync();
    });
    slot.appendChild(visMenu.el);

    const bgMenu = OVMUI.createFloatingPillMenu({
      label: "画布底色", mode: "radio", direction: "up", closeOnSelect: true, active: false,
      getValue: () => state.canvasBg,
      onChange: (val) => { state.canvasBg = val; applyBg(api); },
      items: [
        { value: "bg-gallery", label: "画廊浅灰", swatchColor: "#F3F3F3" },
        { value: "bg-mid", label: "18% 中性灰", swatchColor: "#80858E" },
        { value: "bg-dark", label: "深灰底", swatchColor: "#1F2126" }
      ]
    });
    slot.appendChild(bgMenu.el);

    const sep = document.createElement("div");
    sep.className = "dock-sep";
    slot.appendChild(sep);

    const flipBtn = document.createElement("button");
    flipBtn.className = "dock-btn" + (state.flipped ? " active" : "");
    flipBtn.textContent = "⇄ 镜像";
    flipBtn.onclick = () => { state.flipped = !state.flipped; flipBtn.classList.toggle("active", state.flipped); api.emit("viewport"); };
    slot.appendChild(flipBtn);

    const grayBtn = document.createElement("button");
    grayBtn.className = "dock-btn" + (state.grayscale ? " active" : "");
    grayBtn.textContent = "◐ 明度";
    grayBtn.onclick = () => { state.grayscale = !state.grayscale; grayBtn.classList.toggle("active", state.grayscale); api.refresh(); };
    slot.appendChild(grayBtn);

    const boardMenu = OVMUI.createFloatingPillMenu({
      label: "画板", mode: "multi", direction: "up", closeOnSelect: true, active: false,
      items: () => [
        { kind: "action", label: "全局适配 (0)", onClick: () => api.fitAll() },
        { kind: "action", label: "自动排布", onClick: () => { if (api.autoLayout) api.autoLayout({ force: true }); api.emit("viewport"); api.fitAll(); api.showToast("已按连线重心自动排布"); } },
        { kind: "action", label: "整理基准轨", onClick: () => api.arrangeRail() },
        {
          kind: "action",
          label: "重置本地草稿",
          visible: () => Boolean(api.hasLocalDraft && api.hasLocalDraft()),
          onClick: () => { if (api.clearLocalDraft) api.clearLocalDraft(); }
        }
      ]
    });
    slot.appendChild(boardMenu.el);
  },

  collectFeedback(api) {
    const rail = api.state.images.filter(i => i.onRail);
    const free = api.state.images.filter(i => !i.onRail);
    const dropped = api.state.images.filter(i => i.dropped);
    if (!rail.length && !free.length) return null;
    const lines = ["### 画板资产分区（基准轨 Z=0 vs 自由区）"];
    if (rail.length) lines.push("- **中央基准轨（等高对照链）**：" + rail.map(i => `\`${i.label}\` (${i.path || i.id})`).join(" · "));
    if (free.length) lines.push("- **周边自由区（局部/装备辅助）**：" + free.map(i => `\`${i.label}\` (${i.path || i.id})`).join(" · "));
    if (dropped.length) lines.push("- **用户新拖入参考图**：" + dropped.map(i => `\`${i.path}\`${i.reusedExisting ? " [复用项目原文件]" : " [已落盘]"}`).join(" · "));
    return {
      key: "boardImages",
      summary: `基准轨 ${rail.length} 图 · 自由区 ${free.length} 图`,
      markdown: lines.join("\n"),
      data: {
        rail: rail.map(i => ({ id: i.id, label: i.label, path: i.path, onRail: true, dropped: i.dropped })),
        free: free.map(i => ({ id: i.id, label: i.label, path: i.path, onRail: false, dropped: i.dropped }))
      }
    };
  }
});

function registerViewportContextActions(api) {
  // Exactly 2 Images: Bottom-Aligned Overlay / Wipe Compare (the natural multi-select home for 叠图!)
  api.registerContextAction({
    id: "ctx-overlay-compare",
    group: "compare",
    priority: 5,
    primary: true,
    label: ({ images, state }) => {
      const oc = state.overlayCompare;
      const active = oc && ((oc.primaryId === images[0].id && oc.secondaryId === images[1].id) || (oc.primaryId === images[1].id && oc.secondaryId === images[0].id));
      return active ? "退出叠图" : "底对齐叠图";
    },
    when: ({ images, cards }) => images.length === 2 && cards.length === 0,
    run: ({ images, state }) => {
      const oc = state.overlayCompare;
      const same = oc && ((oc.primaryId === images[0].id && oc.secondaryId === images[1].id) || (oc.primaryId === images[1].id && oc.secondaryId === images[0].id));
      if (same) {
        state.overlayCompare = null;
      } else {
        state.overlayCompare = { primaryId: images[0].id, secondaryId: images[1].id, opacity: 0.5, wipe: false };
        api.showToast(`已将「${images[1].label}」底对齐叠在「${images[0].label}」上`);
      }
      api.emit("viewport");
    }
  });

  // >= 2 Images: Match Heights
  api.registerContextAction({
    id: "ctx-match-height",
    group: "align",
    priority: 20,
    label: "等高对齐",
    when: ({ images, cards }) => images.length >= 2 && cards.length === 0,
    run: ({ images }) => {
      const targetH = images[0].hDisp || 420;
      images.forEach(img => {
        const aspect = (img.w && img.h) ? (img.w / img.h) : (img.wDisp / Math.max(1, img.hDisp));
        const bottomY = img.wy + img.hDisp;
        img.hDisp = targetH;
        img.wDisp = Math.round(targetH * aspect);
        img.wy = img.onRail ? -targetH : (bottomY - targetH);
        img.userPositioned = true;
      });
      api.emit("guides");
      api.showToast("已将所选图片统一高度并对齐脚底");
    }
  });

  // >= 2 Images (at least one off-rail): Snap All to Ground Rail
  api.registerContextAction({
    id: "ctx-all-rail",
    group: "align",
    priority: 22,
    label: "⚓ 全部入轨",
    when: ({ images, cards }) => images.length >= 2 && cards.length === 0 && images.some(i => !i.onRail),
    run: ({ images }) => {
      images.forEach(img => { img.onRail = true; img.wy = -img.hDisp; img.userPositioned = true; });
      api.emit("guides");
      api.showToast("已全部吸附至 Z=0 基准轨");
    }
  });

  // >= 2 Images: Tidy Horizontal Row
  api.registerContextAction({
    id: "ctx-row-align",
    group: "align",
    priority: 25,
    label: "水平排齐",
    when: ({ images, cards }) => images.length >= 2 && cards.length === 0,
    run: ({ images }) => {
      const sorted = [...images].sort((a, b) => (a.wx || 0) - (b.wx || 0));
      let x = sorted[0].wx;
      const baseBottom = sorted[0].onRail ? 0 : (sorted[0].wy + sorted[0].hDisp);
      sorted.forEach(img => {
        img.wx = x;
        img.wy = img.onRail ? -img.hDisp : (baseBottom - img.hDisp);
        img.userPositioned = true;
        x += img.wDisp + 42;
      });
      api.emit("guides");
    }
  });

  // Single Image: Reset Rotation (dirty-only: visible ONLY when image is rotated!)
  api.registerContextAction({
    id: "ctx-reset-rot",
    group: "view",
    priority: 55,
    label: ({ images }) => `0° 归正 (${(images[0].rot || 0).toFixed(1)}°)`,
    when: ({ images, cards }) => images.length === 1 && cards.length === 0 && Math.abs(images[0].rot || 0) > 0.05,
    run: ({ images }) => {
      images[0].rot = 0;
      api.emit("viewport");
    }
  });

  // Single Image: Focus
  api.registerContextAction({
    id: "ctx-focus-img",
    group: "view",
    priority: 60,
    label: "聚焦",
    when: ({ images, cards }) => images.length === 1 && cards.length === 0,
    run: ({ images }) => api.focusNode("image", images[0].id)
  });

  // Single Dropped Image: Remove
  api.registerContextAction({
    id: "ctx-remove-drop",
    group: "danger",
    priority: 90,
    label: "移出画板",
    danger: true,
    when: ({ images, cards }) => images.length === 1 && cards.length === 0 && Boolean(images[0].dropped),
    run: ({ images, state }) => {
      const id = images[0].id;
      state.images = state.images.filter(i => i.id !== id);
      if (state.data.links) state.data.links = state.data.links.filter(l => !(l.from.kind === "image" && l.from.id === id) && !(l.to.kind === "image" && l.to.id === id));
      if (state.overlayCompare && (state.overlayCompare.primaryId === id || state.overlayCompare.secondaryId === id)) state.overlayCompare = null;
      api.clearSelection();
      api.refresh();
    }
  });
}

function blobToDataUri(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(fr.result);
    fr.onerror = reject;
    fr.readAsDataURL(file);
  });
}

function applyBg(api) {
  document.getElementById("canvasArea").className = "canvas-viewport " + api.state.canvasBg;
}

function renderWorld(api, isSpaceHeld) {
  const { state, clamp01 } = api;
  const area = document.getElementById("canvasArea");
  applyBg(api);
  area.innerHTML = "";

  const railTag = document.createElement("button");
  railTag.type = "button";
  railTag.className = "ground-rail-tag";
  railTag.title = "点击一键回到中央 Z=0 基准轨";
  railTag.innerHTML = '<span class="ground-rail-dot"></span><span>Z=0 · 中央基准地平线</span>';
  railTag.addEventListener("mousedown", (e) => e.stopPropagation());
  railTag.onclick = (e) => { e.stopPropagation(); if (api.fitRail) api.fitRail(); };
  area.appendChild(railTag);

  const world = document.createElement("div");
  world.className = "world-layer";
  world.id = "worldLayer";
  world.style.transform = `translate(${state.cam.x}px, ${state.cam.y}px) scale(${state.cam.scale})`;

  // Subtle infinite Main Rail Zone studio band behind rail images (makes Main Rail vs Free Zone unmistakable!)
  const railZone = document.createElement("div");
  railZone.className = "rail-zone-band";
  railZone.id = "railZoneBand";
  const railImgsAll = state.images.filter(i => i.onRail && i.hDisp);
  const bandH = railImgsAll.length ? Math.max(440, Math.max(...railImgsAll.map(i => i.hDisp)) + 36) : 460;
  railZone.style.top = (-bandH) + "px";
  railZone.style.height = (bandH + 90) + "px";
  world.appendChild(railZone);

  const railLine = document.createElement("div");
  railLine.className = "ground-rail";
  railLine.id = "groundRailLine";
  world.appendChild(railLine);

  const linksSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  linksSvg.setAttribute("class", "world-links-svg");
  linksSvg.id = "worldLinksSvg";
  world.appendChild(linksSvg);

  // Multi-Selection Group Bounding Box (>= 2 nodes selected)
  const selItems = api.getSelection();
  if (selItems.length >= 2) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    selItems.forEach(({ obj }) => {
      if (obj.wx == null) return;
      minX = Math.min(minX, obj.wx); minY = Math.min(minY, obj.wy);
      maxX = Math.max(maxX, obj.wx + obj.wDisp); maxY = Math.max(maxY, obj.wy + obj.hDisp);
    });
    if (isFinite(minX)) {
      const gBox = document.createElement("div");
      gBox.className = "group-sel-box";
      gBox.id = "groupSelBox";
      gBox.style.left = (minX - 10) + "px";
      gBox.style.top = (minY - 10) + "px";
      gBox.style.width = (maxX - minX + 20) + "px";
      gBox.style.height = (maxY - minY + 20) + "px";
      gBox.addEventListener("mousedown", (ev) => {
        if (ev.button !== 0 || isSpaceHeld()) return;
        ev.stopPropagation();
        ev.preventDefault();
        api.startMoveSelection(ev, null);
      });
      world.appendChild(gBox);
    }
  }

  const activeMod = api.getModules().find(m => m.id === state.activeModuleId);
  const interactiveCanvas = Boolean(activeMod && typeof activeMod.wantsCanvasPointer === "function" && activeMod.wantsCanvasPointer(api));

  // Render Image Nodes
  state.images.forEach(imgObj => {
    const isSel = api.isSelected("image", imgObj.id);
    const node = document.createElement("div");
    node.className = "canvas-node" + (imgObj.onRail ? " on-rail" : " off-rail") + (isSel ? " selected" : "") + (state.flipped ? " flipped" : "") + (state.grayscale ? " grayscale" : "");
    node.dataset.nodeKind = "image";
    node.dataset.nodeId = imgObj.id;
    node.style.left = imgObj.wx + "px";
    node.style.top = imgObj.wy + "px";
    node.style.width = imgObj.wDisp + "px";
    node.style.height = imgObj.hDisp + "px";
    if (imgObj.rot) node.style.transform = `rotate(${imgObj.rot}deg)`;

    // Clear Zone-Aware Label Bar (Main Rail mint badge vs Free Zone muted badge)
    const bar = document.createElement("div");
    bar.className = "node-bar";
    const zTag = document.createElement("span");
    zTag.className = "zone-tag " + (imgObj.onRail ? "on-rail" : "off-rail");
    zTag.textContent = imgObj.onRail ? "主轴" : "自由区";
    const titleEl = document.createElement("span");
    titleEl.className = "node-title";
    titleEl.textContent = imgObj.label;
    bar.append(zTag, titleEl);

    bar.addEventListener("dblclick", (e) => { e.stopPropagation(); api.focusNode("image", imgObj.id); });
    bar.addEventListener("mousedown", (ev) => {
      if (ev.button !== 0 || isSpaceHeld()) return;
      ev.stopPropagation();
      ev.preventDefault();
      if (ev.shiftKey) {
        api.toggleSelection("image", imgObj.id);
        return;
      }
      api.startMoveSelection(ev, { kind: "image", id: imgObj.id });
    });
    node.appendChild(bar);

    const frame = document.createElement("div");
    frame.className = "image-frame";
    const media = document.createElement("div");
    media.className = "slot-media";
    const img = document.createElement("img");
    img.className = "main-img";
    img.src = imgObj.src;
    media.appendChild(img);

    // Multi-Select Triggered Overlay / Wipe Compare Layer
    const oc = state.overlayCompare;
    if (oc && oc.primaryId === imgObj.id) {
      const targetImg = state.images.find(o => o.id === oc.secondaryId);
      if (targetImg) {
        const cw = document.createElement("div");
        cw.className = "overlay-compare-wrap";
        if (oc.wipe) cw.style.clipPath = `inset(0 ${Math.round((1 - oc.opacity) * 100)}% 0 0)`;
        const ci = document.createElement("img");
        ci.src = targetImg.src;
        ci.style.opacity = oc.wipe ? "1" : String(oc.opacity);
        cw.appendChild(ci);
        media.appendChild(cw);

        const ctrl = document.createElement("div");
        ctrl.className = "compare-controls";
        const lbl = document.createElement("span");
        lbl.textContent = `叠图 · ${targetImg.label}`;
        const rng = document.createElement("input");
        rng.type = "range"; rng.min = "0"; rng.max = "100"; rng.value = String(Math.round(oc.opacity * 100));
        rng.oninput = (e) => {
          oc.opacity = Number(e.target.value) / 100;
          if (oc.wipe) cw.style.clipPath = `inset(0 ${Math.round((1 - oc.opacity) * 100)}% 0 0)`;
          else ci.style.opacity = String(oc.opacity);
        };
        const wipeB = document.createElement("button");
        wipeB.type = "button"; wipeB.className = "bar-mini-btn" + (oc.wipe ? " active" : "");
        wipeB.style.color = "#fff";
        wipeB.textContent = oc.wipe ? "卷帘" : "透明";
        wipeB.onclick = (e) => { e.stopPropagation(); oc.wipe = !oc.wipe; api.emit("viewport"); };
        const swapB = document.createElement("button");
        swapB.type = "button"; swapB.className = "bar-mini-btn"; swapB.style.color = "#fff";
        swapB.textContent = "⇄"; swapB.title = "互换上下层";
        swapB.onclick = (e) => { e.stopPropagation(); state.overlayCompare = { ...oc, primaryId: oc.secondaryId, secondaryId: oc.primaryId }; api.emit("viewport"); };
        const closeB = document.createElement("button");
        closeB.type = "button"; closeB.className = "bar-mini-btn"; closeB.style.color = "#fff";
        closeB.textContent = "✕"; closeB.title = "退出叠图 (Esc)";
        closeB.onclick = (e) => { e.stopPropagation(); state.overlayCompare = null; api.emit("viewport"); };
        ctrl.append(lbl, rng, wipeB, swapB, closeB);
        ctrl.addEventListener("mousedown", e => e.stopPropagation());
        frame.appendChild(ctrl);
      }
    }

    // Direct Manipulation Overlay (Palette / Notes) OR Direct Selection / Move (Checks / Files / Shift+Click)
    const overlay = document.createElement("div");
    overlay.className = "overlay-layer" + (interactiveCanvas ? " crosshair" : "");
    overlay.dataset.imageOverlayId = imgObj.id;

    overlay.addEventListener("mousedown", (e) => {
      if (e.target !== overlay || e.button !== 0 || isSpaceHeld()) return;
      // Linking mode intercepts click to anchor target point!
      if (api.state.data._linkingFrom && api.completeCalloutLink) {
        e.stopPropagation(); e.preventDefault();
        api.completeCalloutLink(e.clientX, e.clientY);
        return;
      }
      // Shift+Click ALWAYS toggles selection cleanly (even in Sketch/Palette/Notes!)
      if (e.shiftKey) {
        e.stopPropagation(); e.preventDefault();
        api.toggleSelection("image", imgObj.id);
        return;
      }
      // Lightweight Sketch Pen / Eraser takes priority on its armed image
      if (api.isSketchActiveOn && api.isSketchActiveOn(imgObj.id)) {
        e.stopPropagation(); e.preventDefault();
        api.handleSketchPointerDown(e, overlay, imgObj);
        return;
      }
      // On non-drawing tabs (Checks / Files), clicking image selects & drags like Figma!
      if (!interactiveCanvas) {
        e.stopPropagation(); e.preventDefault();
        api.startMoveSelection(e, { kind: "image", id: imgObj.id });
        return;
      }

      // Direct Palette scrub / Annotation pin & box — rotation-accurate world inverse transform!
      e.stopPropagation();
      e.preventDefault();
      state.activeImageId = imgObj.id;
      const toNorm = (cx, cy) => api.clientToImageNorm(imgObj, cx, cy, { clamp: true });
      const activeMod = api.getModules().find(m => m.id === state.activeModuleId);
      if (!activeMod) return;

      if (typeof activeMod.onCanvasScrub === "function") {
        const p0 = toNorm(e.clientX, e.clientY);
        activeMod.onCanvasScrub({ imgObj, nx: p0.nx, ny: p0.ny, clientX: e.clientX, clientY: e.clientY, phase: "start" }, api);
        const onMove = (me) => {
          const p = toNorm(me.clientX, me.clientY);
          activeMod.onCanvasScrub({ imgObj, nx: p.nx, ny: p.ny, clientX: me.clientX, clientY: me.clientY, phase: "move" }, api);
        };
        const onUp = (me) => {
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseup", onUp);
          const p = toNorm(me.clientX, me.clientY);
          activeMod.onCanvasScrub({ imgObj, nx: p.nx, ny: p.ny, clientX: me.clientX, clientY: me.clientY, phase: "end" }, api);
        };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
        return;
      }

      const start = toNorm(e.clientX, e.clientY);
      const sx = e.clientX, sy = e.clientY;
      let ghost = null;
      const onMove = (me) => {
        if (typeof activeMod.onCanvasBox !== "function" || Math.hypot(me.clientX - sx, me.clientY - sy) < 10) return;
        if (!ghost) { ghost = document.createElement("div"); ghost.className = "red-box"; overlay.appendChild(ghost); }
        const cur = toNorm(me.clientX, me.clientY);
        ghost.style.left = (Math.min(start.nx, cur.nx) * 100) + "%";
        ghost.style.top = (Math.min(start.ny, cur.ny) * 100) + "%";
        ghost.style.width = (Math.abs(cur.nx - start.nx) * 100) + "%";
        ghost.style.height = (Math.abs(cur.ny - start.ny) * 100) + "%";
      };
      const onUp = (me) => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
        if (ghost) ghost.remove();
        const end = toNorm(me.clientX, me.clientY);
        if (Math.hypot(me.clientX - sx, me.clientY - sy) >= 10 && typeof activeMod.onCanvasBox === "function") {
          activeMod.onCanvasBox({ imgObj, x: Math.min(start.nx, end.nx), y: Math.min(start.ny, end.ny), w: Math.abs(end.nx - start.nx), h: Math.abs(end.ny - start.ny) }, api);
        } else if (typeof activeMod.onCanvasClick === "function") {
          activeMod.onCanvasClick({ imgObj, nx: start.nx, ny: start.ny }, api);
        }
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    });

    api.getModules().forEach(m => { if (typeof m.renderOverlay === "function") m.renderOverlay(overlay, imgObj, api); });
    media.appendChild(overlay);
    frame.appendChild(media);

    // 8-Handle Proportional Transform Box + 4 Outer-Corner Free Rotate Zones
    const tBox = document.createElement("div");
    tBox.className = "transform-handles";
    const HANDLES = [
      { id: "nw", ax: -0.5, ay: -0.5 }, { id: "n", ax: 0, ay: -0.5 }, { id: "ne", ax: 0.5, ay: -0.5 },
      { id: "e",  ax: 0.5,  ay: 0 },    { id: "se", ax: 0.5, ay: 0.5 }, { id: "s", ax: 0, ay: 0.5 },
      { id: "sw", ax: -0.5, ay: 0.5 },  { id: "w", ax: -0.5, ay: 0 }
    ];
    HANDLES.forEach(h => {
      const el = document.createElement("div");
      el.className = `t-handle h-${h.id}`;
      el.title = "拖拽等比缩放";
      el.addEventListener("mousedown", (ev) => {
        if (ev.button !== 0) return;
        ev.stopPropagation(); ev.preventDefault();
        startProportionalHandleResize(ev, imgObj, h, node, api);
      });
      tBox.appendChild(el);
    });

    ["nw", "ne", "se", "sw"].forEach(corner => {
      const rz = document.createElement("div");
      rz.className = `t-rot-zone r-${corner}`;
      rz.title = "拖拽旋转（按住 Shift 15° 步进，近 0° 自动吸附）";
      rz.addEventListener("mousedown", (ev) => {
        if (ev.button !== 0) return;
        ev.stopPropagation(); ev.preventDefault();
        startCornerRotate(ev, imgObj, node, api);
      });
      tBox.appendChild(rz);
    });

    frame.appendChild(tBox);
    node.appendChild(frame);
    world.appendChild(node);
  });

  api.getModules().forEach(m => { if (typeof m.renderWorld === "function") m.renderWorld(world, api); });
  area.appendChild(world);
  if (api.redrawWorldLinks) api.redrawWorldLinks();
  api.emit("link");
}

// Rigid-body proportional scaling from ANY of the 8 handles (works seamlessly at ANY rotation angle!)
function startProportionalHandleResize(startEv, imgObj, handle, node, api) {
  const startW = imgObj.wDisp, startH = imgObj.hDisp;
  const aspect = startW / Math.max(1, startH);
  const rad = (imgObj.rot || 0) * Math.PI / 180;
  const cos = Math.cos(rad), sin = Math.sin(rad);

  // Opposite anchor in local coordinates (fixed in world space during resize!)
  const oppLx = -handle.ax * startW;
  const oppLy = -handle.ay * startH;
  const cx0 = imgObj.wx + startW / 2;
  const cy0 = imgObj.wy + startH / 2;
  const anchorWx = cx0 + oppLx * cos - oppLy * sin;
  const anchorWy = cy0 + oppLx * sin + oppLy * cos;

  const onMove = (me) => {
    const pt = api.screenToWorld(me.clientX, me.clientY);
    const dxW = pt.wx - anchorWx, dyW = pt.wy - anchorWy;
    // Project pointer vector from fixed opposite anchor onto image's local axes
    const localDx = dxW * cos + dyW * sin;
    const localDy = -dxW * sin + dyW * cos;

    let nextW = startW, nextH = startH;
    if (handle.ax !== 0 && handle.ay !== 0) {
      // Corner handle: proportional scale driven by larger projected dimension
      const signX = handle.ax > 0 ? 1 : -1;
      const signY = handle.ay > 0 ? 1 : -1;
      const candW = Math.max(100, localDx * signX);
      const candH = Math.max(100 / aspect, localDy * signY);
      if (candW / startW >= candH / startH) {
        nextW = candW; nextH = nextW / aspect;
      } else {
        nextH = candH; nextW = nextH * aspect;
      }
    } else if (handle.ax !== 0) {
      // Left / Right edge midpoint: proportional scale from horizontal span
      const signX = handle.ax > 0 ? 1 : -1;
      nextW = Math.max(100, localDx * signX);
      nextH = nextW / aspect;
    } else {
      // Top / Bottom edge midpoint: proportional scale from vertical span
      const signY = handle.ay > 0 ? 1 : -1;
      nextH = Math.max(100 / aspect, localDy * signY);
      nextW = nextH * aspect;
    }

    // Recompute world center from fixed opposite anchor so the anchor NEVER drifts!
    const newCenterLocalX = handle.ax * nextW;
    const newCenterLocalY = handle.ay * nextH;
    const newCx = anchorWx + newCenterLocalX * cos - newCenterLocalY * sin;
    const newCy = anchorWy + newCenterLocalX * sin + newCenterLocalY * cos;

    imgObj.wDisp = nextW;
    imgObj.hDisp = nextH;
    imgObj.wx = newCx - nextW / 2;
    imgObj.wy = newCy - nextH / 2;
    imgObj.userPositioned = true;

    node.style.left = imgObj.wx + "px";
    node.style.top = imgObj.wy + "px";
    node.style.width = imgObj.wDisp + "px";
    node.style.height = imgObj.hDisp + "px";
    if (api.redrawWorldLinks) api.redrawWorldLinks();
    if (api.updateContextBar) api.updateContextBar();
    api.emit("link");
  };

  const onUp = () => {
    window.removeEventListener("mousemove", onMove);
    window.removeEventListener("mouseup", onUp);
    api.emit("guides");
  };
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onUp);
}

// Smooth outer-corner free rotation around image center (Shift = 15° snap, ±3° gentle snap to 0°/±90°/180°)
function startCornerRotate(startEv, imgObj, node, api) {
  const cx = imgObj.wx + imgObj.wDisp / 2;
  const cy = imgObj.wy + imgObj.hDisp / 2;
  const p0 = api.screenToWorld(startEv.clientX, startEv.clientY);
  const startAngle = Math.atan2(p0.wy - cy, p0.wx - cx) * 180 / Math.PI;
  const origRot = imgObj.rot || 0;
  const hud = document.getElementById("rotAngleHud");

  const onMove = (me) => {
    const pt = api.screenToWorld(me.clientX, me.clientY);
    const curAngle = Math.atan2(pt.wy - cy, pt.wx - cx) * 180 / Math.PI;
    let rot = origRot + (curAngle - startAngle);
    // Normalize to [-180, 180]
    while (rot > 180) rot -= 360;
    while (rot < -180) rot += 360;

    if (me.shiftKey) {
      rot = Math.round(rot / 15) * 15;
    } else {
      for (const snap of [0, 90, -90, 180, -180]) {
        if (Math.abs(rot - snap) <= 3) { rot = snap === -180 ? 180 : snap; break; }
      }
    }
    imgObj.rot = +rot.toFixed(1);
    imgObj.userPositioned = true;
    node.style.transform = imgObj.rot ? `rotate(${imgObj.rot}deg)` : "";

    if (hud) {
      hud.textContent = `${imgObj.rot.toFixed(1)}°`;
      hud.style.display = "block";
      hud.style.left = (me.clientX + 16) + "px";
      hud.style.top = (me.clientY - 28) + "px";
    }
    if (api.redrawWorldLinks) api.redrawWorldLinks();
    if (api.updateContextBar) api.updateContextBar();
    api.emit("link");
  };

  const onUp = () => {
    window.removeEventListener("mousemove", onMove);
    window.removeEventListener("mouseup", onUp);
    if (hud) hud.style.display = "none";
    api.emit("viewport");
  };
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onUp);
}
