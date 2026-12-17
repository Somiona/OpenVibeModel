/* Module 02 · Palette: Direct canvas click/scrub sampling + Color Studio + Group Management & Drag-Drop Reorder */
OVMBoard.registerModule({
  id: "palette",
  label: "色卡",
  heading: "固有色色卡",
  icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8Z"/></svg>',
  order: 10,
  init(api) {
    const raw = api.state.raw;
    const defaultImgId = (api.state.images[0] && api.state.images[0].id) || "img0";
    api.state.data.swatches = (raw.swatches || []).map((s, i) => ({
      id: s.id || ("sw" + i),
      group: s.group || "核心配色",
      label: s.label || ("色块 " + (i + 1)),
      imageId: s.imageId || defaultImgId,
      x: typeof s.x === "number" ? api.clamp01(s.x) : null,
      y: typeof s.y === "number" ? api.clamp01(s.y) : null,
      hex: api.normalizeHex(s.hex) || "auto",
      origHex: api.normalizeHex(s.hex) || null,
      modified: false
    }));
    const initGroups = [...new Set(api.state.data.swatches.map(s => s.group))];
    api.state.data.swatchGroups = initGroups.length ? initGroups : ["核心配色"];
    api.state.data.editingGroupName = null;
    api.state.data.selectedSwatchId = null;
    api.state.data.pickerMode = "wheel";
    api.state.data.sliderMode = "hsl";

    // Right-click inside any image -> sample exact pixel & create swatch right here!
    api.registerAddMenuItem({
      id: "add-swatch-here",
      group: "image",
      priority: 10,
      icon: "◉",
      label: "在此处新增色块",
      when: ({ target }) => target.kind === "image",
      run: ({ target }) => {
        const targetGroup = getPreferredGroup(api);
        const sw = createSwatchAt(api, target.imgObj.id, target.nx, target.ny, targetGroup);
        api.state.data.swatches.push(sw);
        api.state.data.selectedSwatchId = sw.id;
        api.state.pinColorOverride = true;
        api.state.activeImageId = target.imgObj.id;
        if (api.state.activeModuleId !== "palette") api.setActiveModule("palette");
        else api.refresh();
        api.setLinkFocus({ kind: "swatch", id: sw.id, color: "#111111" });
        api.showToast(`已在「${targetGroup}」新增色块 ${sw.hex}`);
      }
    });
  },
  isVisible(api) { return api.state.data.swatches.length > 0 || api.state.images.length > 0; },
  getBadge(api) { return api.state.data.swatches.length; },
  getChangeCount(api) { return api.state.data.swatches.filter(s => s.modified).length; },
  getSubtitle() { return ""; },
  // Only hijack image pointer for sampling while a swatch is actively armed!
  wantsCanvasPointer(api) { return Boolean(api.state.data.selectedSwatchId); },
  onRelease(api) {
    let changed = false;
    if (api.state.data.selectedSwatchId) { api.state.data.selectedSwatchId = null; changed = true; }
    if (api.state.data.editingGroupName) { api.state.data.editingGroupName = null; changed = true; }
    return changed;
  },
  onImageLoaded(imgObj, api) {
    api.state.data.swatches.forEach(sw => {
      if (sw.imageId === imgObj.id && sw.x != null && sw.y != null && (sw.hex === "auto" || !api.normalizeHex(sw.hex))) {
        sw.hex = api.sampleImagePixel(imgObj, sw.x, sw.y) || "#888888";
        if (!sw.origHex) sw.origHex = sw.hex;
      }
    });
  },
  // Continuous direct click/scrub on canvas while a swatch is armed
  onCanvasScrub({ imgObj, nx, ny, clientX, clientY, phase }, api) {
    const swatches = api.state.data.swatches;
    const sel = swatches.find(s => s.id === api.state.data.selectedSwatchId);
    if (!sel) return;

    const sampled = api.sampleImagePixel(imgObj, nx, ny) || sel.hex || "#888888";
    sel.imageId = imgObj.id;
    sel.x = nx; sel.y = ny;
    sel.hex = sampled;
    sel.modified = true;

    if (!api.shouldShowColorPins()) api.state.pinColorOverride = true;

    const pin = document.querySelector(`[data-link-pin="swatch:${sel.id}"]`);
    if (pin) {
      pin.style.left = (nx * 100) + "%";
      pin.style.top = (ny * 100) + "%";
      pin.style.background = sampled;
      const pop = pin.querySelector(".pin-popover");
      if (pop) pop.textContent = `${sel.label} · ${sampled}`;
    }
    const rowDot = document.querySelector(`[data-swatch-dot="${sel.id}"]`);
    if (rowDot) rowDot.style.background = sampled;
    const rowHex = document.querySelector(`[data-swatch-hex="${sel.id}"]`);
    if (rowHex) rowHex.textContent = sampled;
    const seg = document.querySelector(`[data-harmony-seg="${sel.id}"]`);
    if (seg) seg.style.background = sampled;

    api.setLinkFocus({ kind: "swatch", id: sel.id, color: "#111111" });

    if (phase === "move") {
      api.renderPixelLoupe(imgObj, nx, ny, sampled, clientX, clientY);
    } else if (phase === "end") {
      api.hideLoupe();
      api.refresh();
    }
  },
  renderOverlay(overlay, imgObj, api) {
    if (!api.shouldShowColorPins()) return;
    const swatches = api.state.data.swatches;
    const selId = api.state.data.selectedSwatchId;
    swatches.filter(s => s.imageId === imgObj.id && s.x != null && s.y != null).forEach(sw => {
      const pin = document.createElement("div");
      pin.className = "color-pin" + (sw.id === selId ? " selected" : "");
      pin.dataset.linkPin = "swatch:" + sw.id;
      pin.style.left = (sw.x * 100) + "%";
      pin.style.top = (sw.y * 100) + "%";
      pin.style.background = api.normalizeHex(sw.hex) || "#888";

      const pop = document.createElement("div");
      pop.className = "pin-popover";
      pop.textContent = `${sw.label} · ${sw.hex}`;
      pin.appendChild(pop);

      pin.addEventListener("mouseenter", () => api.setLinkFocus({ kind: "swatch", id: sw.id, color: "#111111" }));
      pin.addEventListener("mouseleave", () => {
        if (api.state.activeModuleId === "palette" && api.state.data.selectedSwatchId) {
          api.setLinkFocus({ kind: "swatch", id: api.state.data.selectedSwatchId, color: "#111111" });
        } else api.setLinkFocus(null);
      });

      pin.addEventListener("mousedown", (ev) => {
        if (ev.button !== 0) return;
        ev.stopPropagation();
        ev.preventDefault();
        // Lock live overlay rect FIRST (AGENTS.md DOM invariant!)
        const rect = overlay.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        api.state.data.selectedSwatchId = sw.id;
        overlay.querySelectorAll(".color-pin.selected").forEach(el => el.classList.remove("selected"));
        pin.classList.add("selected");
        api.setLinkFocus({ kind: "swatch", id: sw.id, color: "#111111" });

        const onMove = (me) => {
          const p = api.clientToImageNorm
            ? api.clientToImageNorm(imgObj, me.clientX, me.clientY, { clamp: true })
            : { nx: api.state.flipped ? (1 - api.clamp01((me.clientX - rect.left) / rect.width)) : api.clamp01((me.clientX - rect.left) / rect.width), ny: api.clamp01((me.clientY - rect.top) / rect.height) };
          sw.x = p.nx; sw.y = p.ny;
          const sampled = api.sampleImagePixel(imgObj, p.nx, p.ny);
          if (sampled) sw.hex = sampled;
          sw.modified = true;
          pin.style.left = (p.nx * 100) + "%";
          pin.style.top = (p.ny * 100) + "%";
          pin.style.background = sw.hex;
          pop.textContent = `${sw.label} · ${sw.hex}`;
          const rowDot = document.querySelector(`[data-swatch-dot="${sw.id}"]`);
          if (rowDot) rowDot.style.background = sw.hex;
          const rowHex = document.querySelector(`[data-swatch-hex="${sw.id}"]`);
          if (rowHex) rowHex.textContent = sw.hex;
          api.renderPixelLoupe(imgObj, p.nx, p.ny, sw.hex, me.clientX, me.clientY);
          api.emit("link");
        };
        const onUp = () => {
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseup", onUp);
          api.hideLoupe();
          if (api.state.activeModuleId !== "palette") api.setActiveModule("palette");
          api.refresh();
        };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
      });
      overlay.appendChild(pin);
    });
  },
  renderPanel(body, api) {
    const swatches = api.state.data.swatches;
    const groups = ensureSwatchGroups(api);
    if (api.state.data.selectedSwatchId && !swatches.some(s => s.id === api.state.data.selectedSwatchId)) {
      api.state.data.selectedSwatchId = null;
    }
    const sel = swatches.find(s => s.id === api.state.data.selectedSwatchId);

    // 1. Artist Color Studio at top (shown when a swatch is armed)
    if (sel) {
      const studioHost = document.createElement("div");
      OVMColorPicker.mount(studioHost, {
        api,
        hex: api.normalizeHex(sel.hex) || "#888888",
        origHex: sel.origHex || sel.hex,
        pickerMode: api.state.data.pickerMode,
        sliderMode: api.state.data.sliderMode,
        onModeChange: ({ pickerMode, sliderMode }) => {
          api.state.data.pickerMode = pickerMode;
          api.state.data.sliderMode = sliderMode;
          api.refresh();
        },
        onRevert: (orig) => {
          sel.hex = orig; sel.modified = false;
          api.showToast(`已还原「${sel.label}」为原采样色 ${orig}`);
          api.refresh();
        },
        onChange: (newHex, isFinal) => {
          sel.hex = newHex;
          sel.modified = (newHex !== sel.origHex);
          const pin = document.querySelector(`[data-link-pin="swatch:${sel.id}"]`);
          if (pin) pin.style.background = newHex;
          const rowDot = document.querySelector(`[data-swatch-dot="${sel.id}"]`);
          if (rowDot) rowDot.style.background = newHex;
          const rowHex = document.querySelector(`[data-swatch-hex="${sel.id}"]`);
          if (rowHex) rowHex.textContent = newHex;
          const seg = document.querySelector(`[data-harmony-seg="${sel.id}"]`);
          if (seg) seg.style.background = newHex;
          if (isFinal) api.refresh();
        }
      });
      body.appendChild(studioHost);
    }

    // 2. Harmony Strip
    if (swatches.length) {
      const strip = document.createElement("div");
      strip.className = "harmony-strip" + (api.state.grayscale ? " grayscale" : "");
      strip.title = "整体配色色带（开「明度」同步检查灰度层次）";
      swatches.forEach(sw => {
        const seg = document.createElement("div");
        seg.className = "harmony-seg" + (sw.id === api.state.data.selectedSwatchId ? " selected" : "");
        seg.dataset.harmonySeg = sw.id;
        seg.style.background = api.normalizeHex(sw.hex) || "#888";
        seg.title = `${sw.label} (${sw.hex})`;
        seg.onclick = () => {
          api.state.data.selectedSwatchId = sw.id;
          if (sw.imageId) {
            api.state.activeImageId = sw.imageId;
            if (api.ensureNodeVisible) api.ensureNodeVisible("image", sw.imageId);
          }
          api.setLinkFocus({ kind: "swatch", id: sw.id, color: "#111111" });
          api.refresh();
        };
        strip.appendChild(seg);
      });
      body.appendChild(strip);
    }

    // 3. Editable, Drag-Drop-Aware Swatch Group Blocks
    let draggedSwatchId = null;

    groups.forEach(gName => {
      const block = document.createElement("div");
      block.className = "swatch-group-block";
      block.dataset.groupName = gName;

      // Group-level drop target (allows dragging any swatch into this group, even if empty!)
      block.addEventListener("dragover", (e) => {
        if (!draggedSwatchId) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        block.classList.add("drop-hot");
      });
      block.addEventListener("dragleave", (e) => {
        if (!block.contains(e.relatedTarget)) block.classList.remove("drop-hot");
      });
      block.addEventListener("drop", (e) => {
        if (!draggedSwatchId) return;
        e.preventDefault();
        block.classList.remove("drop-hot");
        // Only handle group-end drop if not already handled by a specific swatch row
        if (!e.target.closest(".swatch-item")) {
          moveSwatch(api, draggedSwatchId, gName, null, false);
        }
        draggedSwatchId = null;
      });

      // Group Header (inline rename + quick add to group + delete group)
      const head = document.createElement("div");
      head.className = "swatch-group-head";

      if (api.state.data.editingGroupName === gName) {
        const inp = document.createElement("input");
        inp.className = "swatch-group-input";
        inp.value = gName;
        inp.placeholder = "输入分组名称";
        let committed = false;
        const commit = () => {
          if (committed) return;
          committed = true;
          const next = inp.value.trim();
          api.state.data.editingGroupName = null;
          if (next && next !== gName) renameSwatchGroup(api, gName, next);
          api.refresh();
        };
        inp.onblur = commit;
        inp.onkeydown = (e) => {
          if (e.key === "Enter") { e.preventDefault(); commit(); }
          else if (e.key === "Escape") { committed = true; api.state.data.editingGroupName = null; api.refresh(); }
        };
        head.appendChild(inp);
        setTimeout(() => { inp.focus(); inp.select(); }, 15);
      } else {
        const titleEl = document.createElement("span");
        titleEl.className = "swatch-group-title";
        titleEl.textContent = gName;
        titleEl.title = "双击重命名分组";
        titleEl.ondblclick = () => { api.state.data.editingGroupName = gName; api.refresh(); };

        const acts = document.createElement("div");
        acts.className = "swatch-group-acts";

        const editBtn = document.createElement("button");
        editBtn.type = "button"; editBtn.className = "group-mini-btn"; editBtn.textContent = "✎"; editBtn.title = "重命名分组";
        editBtn.onclick = () => { api.state.data.editingGroupName = gName; api.refresh(); };

        const addInGroup = document.createElement("button");
        addInGroup.type = "button"; addInGroup.className = "group-mini-btn"; addInGroup.textContent = "+"; addInGroup.title = `在「${gName}」新增色块`;
        addInGroup.onclick = () => addCenteredSwatchInGroup(api, gName);

        acts.append(editBtn, addInGroup);
        if (groups.length > 1) {
          const delG = document.createElement("button");
          delG.type = "button"; delG.className = "group-mini-btn danger"; delG.textContent = "×"; delG.title = "删除分组（组内色块自动移入首组）";
          delG.onclick = () => deleteSwatchGroup(api, gName);
          acts.appendChild(delG);
        }
        head.append(titleEl, acts);
      }
      block.appendChild(head);

      const groupItems = swatches.filter(s => s.group === gName);
      if (!groupItems.length) {
        const empty = document.createElement("div");
        empty.className = "group-empty-hint";
        empty.textContent = "拖色块到这里，或点右上角 + 新增";
        block.appendChild(empty);
      }

      groupItems.forEach(sw => {
        const isSel = sw.id === api.state.data.selectedSwatchId;
        const item = document.createElement("div");
        item.className = "swatch-item" + (isSel ? " selected" : "");
        item.dataset.linkPanel = "swatch:" + sw.id;
        item.draggable = true;

        item.addEventListener("dragstart", (e) => {
          if (["INPUT", "SELECT", "BUTTON"].includes(e.target.tagName)) { e.preventDefault(); return; }
          draggedSwatchId = sw.id;
          item.classList.add("dragging-row");
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("text/plain", sw.id);
        });
        item.addEventListener("dragend", () => {
          draggedSwatchId = null;
          item.classList.remove("dragging-row");
          body.querySelectorAll(".drop-before, .drop-after, .drop-hot").forEach(el => el.classList.remove("drop-before", "drop-after", "drop-hot"));
        });
        item.addEventListener("dragover", (e) => {
          if (!draggedSwatchId || draggedSwatchId === sw.id) return;
          e.preventDefault();
          e.stopPropagation();
          const rect = item.getBoundingClientRect();
          const after = (e.clientY - rect.top) > rect.height / 2;
          item.classList.toggle("drop-before", !after);
          item.classList.toggle("drop-after", after);
        });
        item.addEventListener("dragleave", () => {
          item.classList.remove("drop-before", "drop-after");
        });
        item.addEventListener("drop", (e) => {
          if (!draggedSwatchId || draggedSwatchId === sw.id) return;
          e.preventDefault();
          e.stopPropagation();
          const rect = item.getBoundingClientRect();
          const after = (e.clientY - rect.top) > rect.height / 2;
          item.classList.remove("drop-before", "drop-after");
          block.classList.remove("drop-hot");
          moveSwatch(api, draggedSwatchId, gName, sw.id, after);
          draggedSwatchId = null;
        });

        item.addEventListener("mouseenter", () => api.setLinkFocus({ kind: "swatch", id: sw.id, color: "#111111" }));
        item.addEventListener("mouseleave", () => {
          if (api.state.data.selectedSwatchId) api.setLinkFocus({ kind: "swatch", id: api.state.data.selectedSwatchId, color: "#111111" });
          else api.setLinkFocus(null);
        });

        const sum = document.createElement("div");
        sum.className = "swatch-summary";
        sum.onclick = (e) => {
          if (["INPUT", "BUTTON", "SELECT"].includes(e.target.tagName)) return;
          api.state.data.selectedSwatchId = sw.id;
          if (sw.imageId) {
            api.state.activeImageId = sw.imageId;
            if (api.ensureNodeVisible) api.ensureNodeVisible("image", sw.imageId);
          }
          api.setLinkFocus({ kind: "swatch", id: sw.id, color: "#111111" });
          api.refresh();
        };

        const grip = document.createElement("span");
        grip.className = "drag-grip";
        grip.textContent = "⋮⋮";
        grip.title = "拖拽排序或移入其他分组";

        const dot = document.createElement("div");
        dot.className = "swatch-dot";
        dot.dataset.swatchDot = sw.id;
        dot.style.background = api.normalizeHex(sw.hex) || "#888";

        const text = document.createElement("div");
        text.className = "swatch-text";
        const nameEl = document.createElement("div");
        nameEl.className = "swatch-name";
        nameEl.textContent = sw.label;
        const sub = document.createElement("div");
        sub.className = "swatch-sub";
        const hexEl = document.createElement("span");
        hexEl.className = "mono-chip";
        hexEl.dataset.swatchHex = sw.id;
        hexEl.textContent = sw.hex;
        const coordEl = document.createElement("span");
        coordEl.className = "mono-chip";
        coordEl.style.opacity = "0.6";
        coordEl.textContent = api.fmtCoord(sw.x, sw.y);
        sub.append(hexEl, coordEl);
        if (sw.modified) {
          const ed = document.createElement("span");
          ed.className = "edited-dot"; ed.textContent = "已校准";
          sub.appendChild(ed);
        }
        text.append(nameEl, sub);
        sum.append(grip, dot, text);
        item.appendChild(sum);

        if (isSel) {
          const ed = document.createElement("div");
          ed.className = "swatch-editor";
          const nameInp = document.createElement("input");
          nameInp.className = "soft-input";
          nameInp.value = sw.label;
          nameInp.placeholder = "部位名称";
          nameInp.onchange = (e) => { sw.label = e.target.value.trim() || sw.label; sw.modified = true; api.refresh(); };

          const grpSel = document.createElement("select");
          grpSel.className = "swatch-group-select";
          grpSel.title = "所属分组";
          groups.forEach(gn => {
            const opt = document.createElement("option");
            opt.value = gn; opt.textContent = gn; opt.selected = gn === sw.group;
            grpSel.appendChild(opt);
          });
          grpSel.onchange = (e) => { sw.group = e.target.value; sw.modified = true; api.refresh(); };

          const delBtn = document.createElement("button");
          delBtn.className = "ghost-pill";
          delBtn.textContent = "删除";
          delBtn.onclick = () => {
            api.state.data.swatches = api.state.data.swatches.filter(x => x.id !== sw.id);
            api.state.data.selectedSwatchId = null;
            api.setLinkFocus(null);
            api.refresh();
          };
          ed.append(nameInp, grpSel, delBtn);
          item.appendChild(ed);
        }
        block.appendChild(item);
      });

      body.appendChild(block);
    });

    // 4. Unified Bottom Dashed Add Row (+ 新增色块 / + 新增分组)
    const addRow = document.createElement("div");
    addRow.className = "dashed-add-row";
    addRow.appendChild(OVMUI.createDashedAddCard({
      label: "新增色块",
      onClick: () => addCenteredSwatchInGroup(api, getPreferredGroup(api))
    }));
    addRow.appendChild(OVMUI.createDashedAddCard({
      label: "新增分组",
      onClick: () => {
        const gs = ensureSwatchGroups(api);
        let idx = gs.length + 1;
        let name = `分组 ${idx}`;
        while (gs.includes(name)) name = `分组 ${++idx}`;
        gs.push(name);
        api.state.data.editingGroupName = name;
        api.refresh();
      }
    }));
    body.appendChild(addRow);

    if (sel) api.setLinkFocus({ kind: "swatch", id: sel.id, color: "#111111" });
  },
  collectFeedback(api) {
    const swatches = api.state.data.swatches;
    if (!swatches.length) return null;
    const lines = ["### 固有色色卡（以图片左上角为 (0,0) 相对坐标）"];
    const groups = ensureSwatchGroups(api);
    const ordered = [];
    groups.forEach(g => swatches.filter(s => s.group === g).forEach(s => ordered.push(s)));
    swatches.filter(s => !groups.includes(s.group)).forEach(s => ordered.push(s));
    ordered.forEach(s => {
      const pos = (s.x != null && s.y != null) ? ` @ (${s.x.toFixed(3)}, ${s.y.toFixed(3)})` : "";
      lines.push(`- [${s.group}] ${s.label}: \`${s.hex}\`${pos}${s.modified ? " [已校准]" : ""}`);
    });
    return {
      key: "swatches",
      summary: `色卡 ${ordered.length} 块（校准 ${ordered.filter(s => s.modified).length} 块）`,
      markdown: lines.join("\n"),
      data: ordered.map(s => ({
        group: s.group, label: s.label, hex: s.hex, imageId: s.imageId,
        x: s.x != null ? +s.x.toFixed(4) : null, y: s.y != null ? +s.y.toFixed(4) : null,
        modified: Boolean(s.modified)
      }))
    };
  }
});

function ensureSwatchGroups(api) {
  if (!Array.isArray(api.state.data.swatchGroups)) api.state.data.swatchGroups = [];
  const gs = api.state.data.swatchGroups;
  api.state.data.swatches.forEach(s => {
    if (s.group && !gs.includes(s.group)) gs.push(s.group);
  });
  if (!gs.length) gs.push("核心配色");
  return gs;
}

function getPreferredGroup(api) {
  const gs = ensureSwatchGroups(api);
  const sel = api.state.data.swatches.find(s => s.id === api.state.data.selectedSwatchId);
  return (sel && sel.group) || gs[0];
}

function createSwatchAt(api, imageId, x, y, group) {
  const imgObj = api.state.images.find(i => i.id === imageId) || api.state.images[0];
  const hex = (imgObj && api.sampleImagePixel(imgObj, x, y)) || "#888888";
  return {
    id: "sw_" + Date.now() + "_" + Math.floor(Math.random() * 100),
    group: group || getPreferredGroup(api),
    label: "新色块 " + (api.state.data.swatches.length + 1),
    imageId, x, y, hex, origHex: hex, modified: true
  };
}

function addCenteredSwatchInGroup(api, groupName) {
  const imgId = api.state.activeImageId || (api.state.images[0] && api.state.images[0].id) || "img0";
  const sw = createSwatchAt(api, imgId, 0.5, 0.5, groupName);
  api.state.data.swatches.push(sw);
  api.state.data.selectedSwatchId = sw.id;
  api.state.pinColorOverride = true;
  api.refresh();
  api.setLinkFocus({ kind: "swatch", id: sw.id, color: "#111111" });
  api.showToast(`已在「${groupName}」新增色块，直接点击图中目标处即可取色`);
}

function renameSwatchGroup(api, oldName, newName) {
  const gs = ensureSwatchGroups(api);
  const idx = gs.indexOf(oldName);
  if (idx >= 0) {
    if (gs.includes(newName)) gs.splice(idx, 1); // merge into existing group cleanly
    else gs[idx] = newName;
  }
  api.state.data.swatches.forEach(s => { if (s.group === oldName) { s.group = newName; s.modified = true; } });
  api.showToast(`分组已重命名为「${newName}」`);
}

function deleteSwatchGroup(api, groupName) {
  const gs = ensureSwatchGroups(api);
  if (gs.length <= 1) return;
  const nextGroups = gs.filter(g => g !== groupName);
  const fallback = nextGroups[0];
  api.state.data.swatchGroups = nextGroups;
  let moved = 0;
  api.state.data.swatches.forEach(s => { if (s.group === groupName) { s.group = fallback; s.modified = true; moved++; } });
  api.refresh();
  api.showToast(moved ? `已删除「${groupName}」，${moved} 个色块移入「${fallback}」` : `已删除空分组「${groupName}」`);
}

function moveSwatch(api, draggedId, targetGroup, targetSwatchId, insertAfter) {
  const list = api.state.data.swatches;
  const fromIdx = list.findIndex(s => s.id === draggedId);
  if (fromIdx < 0) return;
  const [sw] = list.splice(fromIdx, 1);
  sw.group = targetGroup;
  sw.modified = true;
  if (targetSwatchId) {
    const toIdx = list.findIndex(s => s.id === targetSwatchId);
    if (toIdx >= 0) {
      list.splice(insertAfter ? toIdx + 1 : toIdx, 0, sw);
    } else {
      list.push(sw);
    }
  } else {
    list.push(sw);
  }
  api.refresh();
}
