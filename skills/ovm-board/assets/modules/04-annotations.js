/* Module 04 · Annotations: Direct Click=Pin / Drag=Box on canvas + Dashed Add Card + Leader-Lines */
OVMBoard.registerModule({
  id: "notes",
  label: "批注",
  heading: "图面批注",
  icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  order: 30,
  init(api) {
    const defaultImgId = (api.state.images[0] && api.state.images[0].id) || "img0";
    api.state.data.annotations = (api.state.raw.annotations || []).map((a, i) => ({
      id: a.id || ("an" + i),
      imageId: a.imageId || defaultImgId,
      shape: a.shape || (a.w && a.h ? "box" : "pin"),
      x: api.clamp01(typeof a.x === "number" ? a.x : 0.5),
      y: api.clamp01(typeof a.y === "number" ? a.y : 0.5),
      w: typeof a.w === "number" ? api.clamp01(a.w) : null,
      h: typeof a.h === "number" ? api.clamp01(a.h) : null,
      tag: a.tag || "结构/比例",
      note: a.note || "",
      author: a.author || "agent"
    }));
    api.state.data.selectedNoteId = null;
    api.state.data.addingNote = false;

    // Right-click inside any image -> drop a numbered red pin right at (nx, ny)!
    api.registerAddMenuItem({
      id: "add-note-here",
      group: "image",
      priority: 20,
      icon: "📍",
      label: "在此处打红标批注",
      when: ({ target }) => target.kind === "image",
      run: ({ target }) => {
        api.state.activeImageId = target.imgObj.id;
        api.state.data.addingNote = false;
        if (api.state.activeModuleId !== "notes") api.setActiveModule("notes");
        addNote(api, { imageId: target.imgObj.id, shape: "pin", x: target.nx, y: target.ny, w: null, h: null });
      }
    });
  },
  isVisible(api) { return api.state.images.length > 0; },
  getBadge(api) { return api.state.data.annotations.length || ""; },
  getChangeCount(api) { return api.state.data.annotations.length; },
  getSubtitle(api) {
    return api.state.data.addingNote ? "请在任意图上单击打点，或按住拖拽框选（含涂鸦区域）；点空白或 Esc 取消。" : "";
  },
  // Only hijack image clicks when the user explicitly armed "+ 新增批注"!
  wantsCanvasPointer(api) { return Boolean(api.state.data.addingNote); },
  onRelease(api) {
    let changed = false;
    if (api.state.data.addingNote) { api.state.data.addingNote = false; changed = true; }
    if (api.state.data.selectedNoteId) { api.state.data.selectedNoteId = null; changed = true; }
    return changed;
  },
  onCanvasClick({ imgObj, nx, ny }, api) {
    api.state.data.addingNote = false;
    addNote(api, { imageId: imgObj.id, shape: "pin", x: nx, y: ny, w: null, h: null });
  },
  onCanvasBox({ imgObj, x, y, w, h }, api) {
    api.state.data.addingNote = false;
    addNote(api, { imageId: imgObj.id, shape: "box", x, y, w, h });
  },
  renderOverlay(overlay, imgObj, api) {
    if (!api.shouldShowNotePins()) return;
    const selId = api.state.data.selectedNoteId;
    api.state.data.annotations.forEach((an, idx) => {
      if (an.imageId !== imgObj.id) return;
      const isKeep = an.tag === "保护区勿动";
      const lineColor = isKeep ? "#149E5A" : "#E5484D";

      if (an.shape === "box" && an.w && an.h) {
        const box = document.createElement("div");
        box.className = "red-box" + (isKeep ? " keep-box" : "") + (an.id === selId ? " selected" : "");
        box.dataset.linkPin = "note:" + an.id;
        box.style.left = (an.x * 100) + "%"; box.style.top = (an.y * 100) + "%";
        box.style.width = (an.w * 100) + "%"; box.style.height = (an.h * 100) + "%";
        const badge = document.createElement("span");
        badge.className = "box-badge";
        badge.textContent = String(idx + 1);
        box.appendChild(badge);
        bindNoteEvents(box, an, overlay, lineColor, api);
        overlay.appendChild(box);
      } else {
        const pin = document.createElement("div");
        pin.className = "red-pin" + (isKeep ? " keep-pin" : "") + (an.id === selId ? " selected" : "");
        pin.dataset.linkPin = "note:" + an.id;
        pin.style.left = (an.x * 100) + "%"; pin.style.top = (an.y * 100) + "%";
        pin.textContent = String(idx + 1);
        if (an.note) {
          const pop = document.createElement("div");
          pop.className = "pin-popover";
          pop.textContent = an.note.slice(0, 26) + (an.note.length > 26 ? "…" : "");
          pin.appendChild(pop);
        }
        bindNoteEvents(pin, an, overlay, lineColor, api);
        overlay.appendChild(pin);
      }
    });
  },
  renderPanel(body, api) {
    const list = api.state.data.annotations;
    const TAGS = ["结构/比例", "计数/左右", "花纹/服饰", "保护区勿动"];

    list.forEach((an, idx) => {
      const imgObj = api.state.images.find(i => i.id === an.imageId);
      const isKeep = an.tag === "保护区勿动";
      const lineColor = isKeep ? "#149E5A" : "#E5484D";

      const card = document.createElement("div");
      card.className = "note-card" + (an.id === api.state.data.selectedNoteId ? " selected" : "");
      card.dataset.linkPanel = "note:" + an.id;
      card.addEventListener("mouseenter", () => {
        if (api.state.activeImageId !== an.imageId) api.state.activeImageId = an.imageId;
        api.setLinkFocus({ kind: "note", id: an.id, color: lineColor });
      });
      card.addEventListener("mouseleave", () => api.setLinkFocus(null));
      card.onclick = (e) => {
        if (["INPUT", "BUTTON"].includes(e.target.tagName)) return;
        api.state.data.selectedNoteId = an.id;
        api.state.activeImageId = an.imageId;
        if (api.ensureNodeVisible) api.ensureNodeVisible("image", an.imageId);
        api.refresh();
        api.setLinkFocus({ kind: "note", id: an.id, color: lineColor });
      };

      const head = document.createElement("div");
      head.className = "note-head";
      const left = document.createElement("div");
      left.style.cssText = "display:flex;align-items:center;gap:7px;";
      const geomTxt = an.shape === "box" && an.w && an.h
        ? `框 (${an.x.toFixed(2)},${an.y.toFixed(2)})`
        : api.fmtCoord(an.x, an.y);
      left.innerHTML = `<span class="note-num${isKeep ? " keep" : ""}">${idx + 1}</span><span style="font-size:12px;font-weight:550;">${api.escapeHtml(imgObj ? imgObj.label : an.imageId)}</span><span class="mono-chip">${geomTxt}</span>`;
      const del = document.createElement("button");
      del.className = "ghost-pill";
      del.style.padding = "2px 8px";
      del.textContent = "删除";
      del.onclick = () => {
        api.state.data.annotations = api.state.data.annotations.filter(x => x.id !== an.id);
        if (api.state.data.selectedNoteId === an.id) api.state.data.selectedNoteId = null;
        api.setLinkFocus(null);
        api.refresh();
      };
      head.append(left, del);

      const tagRow = OVMUI.createPillChoices({
        choices: TAGS,
        value: an.tag,
        pillClass: "tag-pill",
        getOptionClass: (t, isSel) => (isSel && t === "保护区勿动" ? "keep-tag" : ""),
        onChange: (t) => { an.tag = t; api.refresh(); }
      });

      const inp = document.createElement("input");
      inp.className = "soft-input";
      inp.dataset.noteInput = an.id;
      inp.placeholder = isKeep ? "说明要锁死不动的保护区" : "描述此处问题与目标改法";
      inp.value = an.note;
      inp.onchange = (e) => { an.note = e.target.value; api.refresh(); };
      inp.oninput = (e) => { an.note = e.target.value; };
      card.append(head, tagRow, inp);
      body.appendChild(card);
    });

    // Unified Dashed Add Card at bottom — arms click-pin / drag-box placement cleanly!
    const isArmed = Boolean(api.state.data.addingNote);
    const addCard = OVMUI.createDashedAddCard({
      label: isArmed ? "请在图上点选或框选…（再点取消）" : "新增批注",
      onClick: () => {
        api.state.data.addingNote = !api.state.data.addingNote;
        if (api.state.data.addingNote) {
          api.state.pinNoteOverride = true;
          // Exit sketch drawing if active so crosshair clearly targets annotation placement
          if (api.state.data.sketchTool) { api.state.data.sketchTool = null; api.state.data.sketchImageId = null; }
        }
        api.refresh();
      }
    });
    if (isArmed) addCard.classList.add("armed");
    body.appendChild(addCard);
  },
  collectFeedback(api) {
    const list = api.state.data.annotations;
    if (!list.length) return null;
    const strokes = api.state.data.sketches || [];
    const lines = ["### 图面红标批注（以图片左上角为 (0,0) 相对坐标）"];
    const items = list.map((a, i) => {
      const imgObj = api.state.images.find(im => im.id === a.imageId);
      const label = imgObj ? imgObj.label : a.imageId;
      const loc = a.shape === "box" && a.w && a.h
        ? `区域 x=${a.x.toFixed(3)}, y=${a.y.toFixed(3)}, w=${a.w.toFixed(3)}, h=${a.h.toFixed(3)}`
        : `(${a.x.toFixed(3)}, ${a.y.toFixed(3)})`;
      const hitStrokes = findStrokesForAnnotation(a, strokes);
      const skHint = hitStrokes.length ? `（关联区域内 ${hitStrokes.length} 笔涂鸦线）` : "";
      lines.push(`- #${i + 1} [${a.tag} · ${label} @ ${loc}] ${a.note.trim() || "(未填说明)"}${skHint}`);
      return {
        index: i + 1, tag: a.tag, shape: a.shape, image: label,
        x: +a.x.toFixed(4), y: +a.y.toFixed(4),
        w: a.w ? +a.w.toFixed(4) : null, h: a.h ? +a.h.toFixed(4) : null,
        note: a.note.trim(),
        relatedSketchCount: hitStrokes.length
      };
    });
    return { key: "annotations", summary: `图面批注 ${list.length} 处`, markdown: lines.join("\n"), data: items };
  }
});

function findStrokesForAnnotation(an, strokes) {
  const pad = 0.04;
  return strokes.filter(s => {
    if (s.imageId !== an.imageId || !s.points || s.points.length < 2) return false;
    if (an.shape === "box" && an.w && an.h) {
      const x1 = an.x - pad, y1 = an.y - pad, x2 = an.x + an.w + pad, y2 = an.y + an.h + pad;
      return s.points.some(p => p[0] >= x1 && p[0] <= x2 && p[1] >= y1 && p[1] <= y2);
    }
    return s.points.some(p => Math.hypot(p[0] - an.x, p[1] - an.y) <= 0.08);
  });
}

function addNote(api, geom) {
  const an = { id: "an_" + Date.now(), tag: "结构/比例", note: "", author: "user", ...geom };
  api.state.data.annotations.push(an);
  api.state.data.selectedNoteId = an.id;
  api.state.pinNoteOverride = true;
  api.refresh();
  setTimeout(() => { const el = document.querySelector(`[data-note-input="${an.id}"]`); if (el) el.focus(); }, 30);
}

function bindNoteEvents(el, an, overlay, lineColor, api) {
  el.addEventListener("mouseenter", () => api.setLinkFocus({ kind: "note", id: an.id, color: lineColor }));
  el.addEventListener("mouseleave", () => api.setLinkFocus(null));
  el.addEventListener("mousedown", (ev) => {
    if (ev.button !== 0) return;
    ev.stopPropagation();
    ev.preventDefault();
    const rect = overlay.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    api.state.data.selectedNoteId = an.id;
    const imgObj = api.state.images.find(i => i.id === an.imageId);
    const startNorm = (imgObj && api.clientToImageNorm)
      ? api.clientToImageNorm(imgObj, ev.clientX, ev.clientY, { clamp: false })
      : null;
    const ox = ev.clientX, oy = ev.clientY;
    const initX = an.x, initY = an.y;
    const onMove = (me) => {
      let dx, dy;
      if (startNorm && imgObj && api.clientToImageNorm) {
        const curNorm = api.clientToImageNorm(imgObj, me.clientX, me.clientY, { clamp: false });
        dx = curNorm.nx - startNorm.nx;
        dy = curNorm.ny - startNorm.ny;
      } else {
        dx = (me.clientX - ox) / rect.width * (api.state.flipped ? -1 : 1);
        dy = (me.clientY - oy) / rect.height;
      }
      const maxX = (an.shape === "box" && an.w) ? Math.max(0, 1 - an.w) : 1;
      const maxY = (an.shape === "box" && an.h) ? Math.max(0, 1 - an.h) : 1;
      an.x = Math.max(0, Math.min(maxX, initX + dx));
      an.y = Math.max(0, Math.min(maxY, initY + dy));
      el.style.left = (an.x * 100) + "%";
      el.style.top = (an.y * 100) + "%";
      api.emit("link");
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      if (api.state.activeModuleId !== "notes") api.setActiveModule("notes");
      api.refresh();
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  });
}
