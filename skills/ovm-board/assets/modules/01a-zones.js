/* Module 01a · Pure-Canvas Free-Zone Virtual Zones (Sections)
 * - Strictly non-nested and non-overlapping (enforced by live AABB collision checks against other zones & Main Rail)
 * - Pure canvas logical grouping (zero risky disk mv/rmdir; default = zero zones!)
 * - Drag header to move the zone & all images/cards inside together; double-click title to rename inline
 * - Press-and-drag 🔗 on zone header to pull a Callout Link from an entire reference group onto any exact image spot!
 */
OVMBoard.registerModule({
  id: "zones",
  order: 1.5,
  init(api) {
    const raw = api.state.raw;
    api.state.data.zones = (raw.zones || []).map((z, i) => ({
      id: z.id || ("zone_" + i),
      title: z.title || ("参考分区 " + (i + 1)),
      wx: typeof z.wx === "number" ? z.wx : null,
      wy: typeof z.wy === "number" ? z.wy : null,
      wDisp: typeof z.wDisp === "number" ? z.wDisp : 420,
      hDisp: typeof z.hDisp === "number" ? z.hDisp : 300
    }));
    api.state.data.editingZoneId = null;

    // Right-click blank canvas in Free Zone -> "+ 新建虚拟分区"
    api.registerAddMenuItem({
      id: "add-virtual-zone",
      group: "zone",
      priority: 40,
      icon: "▢",
      label: "新建虚拟分区",
      when: ({ target }) => target.kind === "blank" && !target.nearRail,
      run: ({ target }) => createVirtualZone(api, { wx: target.wx - 210, wy: target.wy - 140, wDisp: 420, hDisp: 300 })
    });

    // Select >= 1 Free-Zone items -> "框为分区" in Smart Context Bar!
    api.registerContextAction({
      id: "ctx-wrap-zone",
      group: "zone",
      priority: 38,
      label: "框为分区",
      when: ({ items, images }) => items.length >= 1 && items.every(i => i.kind !== "zone") && images.every(im => !im.onRail),
      run: ({ items }) => wrapItemsInZone(api, items)
    });
  },
  getChangeCount(api) {
    return (api.state.data.zones || []).length;
  },
  onRelease(api) {
    if (!api.state.data.editingZoneId) return false;
    api.state.data.editingZoneId = null;
    return true;
  },
  renderWorld(world, api) {
    const zones = api.state.data.zones || [];
    ensureZonePositions(api, zones);

    zones.forEach(z => {
      const box = document.createElement("div");
      box.className = "virtual-zone";
      box.dataset.zoneId = z.id;
      box.style.left = z.wx + "px";
      box.style.top = z.wy + "px";
      box.style.width = z.wDisp + "px";
      box.style.height = z.hDisp + "px";

      // Allow dropping click-to-link directly onto a virtual zone
      box.addEventListener("mousedown", (e) => {
        if (e.button !== 0) return;
        if (api.state.data._linkingFrom && api.completeCalloutLink) {
          e.stopPropagation(); e.preventDefault();
          api.completeCalloutLink(e.clientX, e.clientY);
        }
      });

      const head = document.createElement("div");
      head.className = "zone-head";

      if (api.state.data.editingZoneId === z.id) {
        const inp = document.createElement("input");
        inp.className = "zone-title-input";
        inp.value = z.title;
        inp.placeholder = "输入分区名称";
        let done = false;
        const commit = (save) => {
          if (done) return;
          done = true;
          const next = inp.value.trim();
          api.state.data.editingZoneId = null;
          if (save && next) z.title = next;
          api.refresh();
        };
        inp.onmousedown = (e) => e.stopPropagation();
        inp.onblur = () => commit(true);
        inp.onkeydown = (e) => {
          if (e.key === "Enter") { e.preventDefault(); commit(true); }
          else if (e.key === "Escape") { e.preventDefault(); commit(false); }
        };
        head.appendChild(inp);
        setTimeout(() => { inp.focus(); inp.select(); }, 15);
      } else {
        const lbl = document.createElement("span");
        lbl.className = "zone-head-title";
        lbl.textContent = z.title;
        lbl.title = "双击重命名分区";
        lbl.ondblclick = (e) => { e.stopPropagation(); api.state.data.editingZoneId = z.id; api.emit("viewport"); };

        const cnt = getNodesInsideZone(api, z).length;
        const cntChip = document.createElement("span");
        cntChip.className = "zone-count-chip";
        cntChip.textContent = `${cnt} 项`;

        // Direct press-and-drag 🔗 to link this entire Virtual Zone onto any exact image spot!
        const linkBtn = document.createElement("button");
        linkBtn.type = "button";
        linkBtn.className = "zone-link-btn";
        linkBtn.textContent = "🔗";
        linkBtn.title = "按住拖拽到任意图的部位，把整组分区素材连线标注过去";
        linkBtn.addEventListener("mousedown", (ev) => {
          if (ev.button !== 0) return;
          ev.stopPropagation(); ev.preventDefault();
          if (api.startCalloutLinkDrag) api.startCalloutLinkDrag({ kind: "zone", id: z.id }, ev);
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "zone-del-btn";
        delBtn.textContent = "×";
        delBtn.title = "移除虚拟分区框（保留内部全部图片与便签）";
        delBtn.onmousedown = (e) => e.stopPropagation();
        delBtn.onclick = (e) => {
          e.stopPropagation();
          api.state.data.zones = (api.state.data.zones || []).filter(x => x.id !== z.id);
          if (api.state.data.links) {
            api.state.data.links = api.state.data.links.filter(l => !(l.from.kind === "zone" && l.from.id === z.id) && !(l.to.kind === "zone" && l.to.id === z.id));
          }
          api.refresh();
          api.showToast(`已移除分区框「${z.title}」`);
        };

        head.append(lbl, cntChip, linkBtn, delBtn);
      }

      // Drag zone header -> moves the zone AND all images/cards inside it together (blocking overlap!)
      head.addEventListener("mousedown", (ev) => {
        if (ev.button !== 0 || ["INPUT", "BUTTON"].includes(ev.target.tagName)) return;
        ev.stopPropagation(); ev.preventDefault();
        const sx = ev.clientX, sy = ev.clientY;
        const ox = z.wx, oy = z.wy;
        const scale = api.state.cam.scale;
        const children = getNodesInsideZone(api, z).map(c => ({ ...c, ox: c.obj.wx, oy: c.obj.wy }));

        const onMove = (me) => {
          const dx = (me.clientX - sx) / scale;
          const dy = (me.clientY - sy) / scale;
          const cand = { wx: ox + dx, wy: oy + dy, wDisp: z.wDisp, hDisp: z.hDisp };
          if (zoneCollides(cand, z.id, api)) {
            box.classList.add("collide");
            return;
          }
          box.classList.remove("collide");
          z.wx = cand.wx; z.wy = cand.wy;
          box.style.left = z.wx + "px"; box.style.top = z.wy + "px";
          children.forEach(({ kind, id, obj, ox: cox, oy: coy }) => {
            obj.wx = cox + dx; obj.wy = coy + dy;
            obj.userPositioned = true;
            const el = document.querySelector(`.canvas-node[data-node-kind="${kind}"][data-node-id="${id}"]`);
            if (el) { el.style.left = obj.wx + "px"; el.style.top = obj.wy + "px"; }
          });
          if (api.redrawWorldLinks) api.redrawWorldLinks();
          if (api.updateContextBar) api.updateContextBar();
          api.emit("link");
        };
        const onUp = () => {
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseup", onUp);
          box.classList.remove("collide");
          api.emit("viewport");
        };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
      });

      const grip = document.createElement("div");
      grip.className = "zone-resize-grip";
      grip.title = "拖拽调整分区大小";
      grip.addEventListener("mousedown", (ev) => {
        if (ev.button !== 0) return;
        ev.stopPropagation(); ev.preventDefault();
        const sx = ev.clientX, sy = ev.clientY;
        const sw = z.wDisp, sh = z.hDisp;
        const scale = api.state.cam.scale;
        const onMove = (me) => {
          const cand = {
            wx: z.wx, wy: z.wy,
            wDisp: Math.max(220, sw + (me.clientX - sx) / scale),
            hDisp: Math.max(150, sh + (me.clientY - sy) / scale)
          };
          if (zoneCollides(cand, z.id, api)) {
            box.classList.add("collide");
            return;
          }
          box.classList.remove("collide");
          z.wDisp = cand.wDisp; z.hDisp = cand.hDisp;
          box.style.width = z.wDisp + "px"; box.style.height = z.hDisp + "px";
          if (api.redrawWorldLinks) api.redrawWorldLinks();
        };
        const onUp = () => {
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseup", onUp);
          box.classList.remove("collide");
          api.emit("viewport");
        };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
      });

      box.append(head, grip);
      world.appendChild(box);
    });
  },
  collectFeedback(api) {
    const zones = api.state.data.zones || [];
    if (!zones.length) return null;
    const lines = ["### 画板逻辑虚拟分区（自由区参考归组）"];
    const data = zones.map(z => {
      const children = getNodesInsideZone(api, z);
      const imgs = children.filter(c => c.kind === "image").map(c => c.obj.path || c.obj.label);
      const cards = children.filter(c => c.kind === "card").map(c => c.obj.title);
      lines.push(`- **${z.title}**（共 ${children.length} 项）`);
      if (imgs.length) lines.push(`  - 图片：${imgs.map(x => `\`${x}\``).join(" · ")}`);
      if (cards.length) lines.push(`  - 便签/文档：${cards.map(x => `\`${x}\``).join(" · ")}`);
      return { id: z.id, title: z.title, images: imgs, cards };
    });
    return { key: "zones", summary: `虚拟分区 ${zones.length} 个`, markdown: lines.join("\n"), data };
  }
});

function getRailBandY(api) {
  const railImgs = api.state.images.filter(i => i.onRail && i.hDisp);
  const bandH = railImgs.length ? Math.max(440, Math.max(...railImgs.map(i => i.hDisp)) + 36) : 460;
  return { top: -bandH, bottom: 72 };
}

function rectsOverlap(a, b, pad = 14) {
  return !(a.wx + a.wDisp + pad <= b.wx || b.wx + b.wDisp + pad <= a.wx || a.wy + a.hDisp + pad <= b.wy || b.wy + b.hDisp + pad <= a.wy);
}

function zoneCollides(cand, excludeId, api) {
  const rail = getRailBandY(api);
  if (cand.wy < rail.bottom && (cand.wy + cand.hDisp) > rail.top) return true;
  const zones = api.state.data.zones || [];
  return zones.some(other => other.id !== excludeId && other.wx != null && rectsOverlap(cand, other, 14));
}

function ensureZonePositions(api, zones) {
  const rail = getRailBandY(api);
  let nextX = 0;
  zones.forEach(z => {
    if (z.wx != null && z.wy != null) return;
    const cand = { wx: nextX, wy: rail.top - z.hDisp - 44, wDisp: z.wDisp, hDisp: z.hDisp };
    while (zoneCollides(cand, z.id, api)) cand.wx += 160;
    z.wx = cand.wx; z.wy = cand.wy;
    nextX = cand.wx + cand.wDisp + 32;
  });
}

function getNodesInsideZone(api, z) {
  const res = [];
  const inside = (obj) => {
    if (obj.wx == null) return false;
    const cx = obj.wx + (obj.wDisp || 200) / 2;
    const cy = obj.wy + (obj.hDisp || 160) / 2;
    return cx >= z.wx && cx <= z.wx + z.wDisp && cy >= z.wy && cy <= z.wy + z.hDisp;
  };
  api.state.images.forEach(im => { if (!im.onRail && inside(im)) res.push({ kind: "image", id: im.id, obj: im }); });
  (api.state.data.cards || []).forEach(c => { if (inside(c)) res.push({ kind: "card", id: c.id, obj: c }); });
  return res;
}

function createVirtualZone(api, rect, initialTitle) {
  const zones = api.state.data.zones || [];
  let idx = zones.length + 1;
  let title = initialTitle || `参考分区 ${idx}`;
  while (zones.some(z => z.title === title)) title = `参考分区 ${++idx}`;

  const cand = { wx: Math.round(rect.wx), wy: Math.round(rect.wy), wDisp: Math.round(rect.wDisp), hDisp: Math.round(rect.hDisp) };
  if (zoneCollides(cand, null, api)) {
    const rail = getRailBandY(api);
    cand.wy = cand.wy < 0 ? (rail.top - cand.hDisp - 36) : (rail.bottom + 28);
    let tries = 0;
    while (zoneCollides(cand, null, api) && tries++ < 20) cand.wx += 140;
  }

  const z = { id: "zone_" + Date.now(), title, ...cand };
  api.state.data.zones.push(z);
  api.state.data.editingZoneId = z.id;
  api.refresh();
  api.showToast(`已创建虚拟分区「${title}」（可按顶部 🔗 整组拉关联线）`);
  return z;
}

function wrapItemsInZone(api, items) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  items.forEach(({ obj }) => {
    if (obj.wx == null) return;
    minX = Math.min(minX, obj.wx); minY = Math.min(minY, obj.wy);
    maxX = Math.max(maxX, obj.wx + obj.wDisp); maxY = Math.max(maxY, obj.wy + obj.hDisp);
  });
  if (!isFinite(minX)) return;
  const pad = 34;
  const rect = { wx: minX - pad, wy: minY - pad - 24, wDisp: Math.max(260, maxX - minX + pad * 2), hDisp: Math.max(200, maxY - minY + pad * 2 + 24) };
  if (zoneCollides(rect, null, api)) {
    api.showToast("所选元素与主轴区或其他分区重叠，无法直接成区");
    return;
  }
  createVirtualZone(api, rect);
  api.clearSelection();
}
