/* Module 01c · World-Space Cross-Item Callout Links
 * - Supports linking from/to images (exact (x, y) spot or whole image), Markdown cards, AND Virtual Zones!
 * - Press-and-drag 🔗 on any selected node or Virtual Zone header to pull a link in 1 fluid gesture
 * - Click a link curve or label pill to select it; press Delete / Backspace to delete cleanly!
 * - Drag any exact endpoint anchor handle (.callout-anchor-handle) to reposition it smoothly (even onto another image!)
 */
OVMBoard.registerModule({
  id: "callout-links",
  order: 3,
  init(api) {
    const raw = api.state.raw;
    api.state.data.links = (raw.links || []).map((l, i) => ({
      id: l.id || ("lnk_" + i),
      from: l.from,
      to: l.to,
      label: l.label || "",
      modified: false
    }));
    api.state.data.selectedLinkId = null;
    api.state.data._linkingFrom = null;
    api.state.data._draftLink = null;

    let moveHandler = null;

    function cancelCalloutLink() {
      api.state.data._linkingFrom = null;
      api.state.data._draftLink = null;
      const area = document.getElementById("canvasArea");
      if (area) area.classList.remove("linking-active");
      if (moveHandler) { window.removeEventListener("mousemove", moveHandler); moveHandler = null; }
      drawAllWorldLinks(api);
      if (api.updateContextBar) api.updateContextBar();
    }

    function beginCalloutLink(fromRef) {
      cancelCalloutLink();
      const refCopy = { kind: fromRef.kind, id: fromRef.id };
      if (typeof fromRef.x === "number" && typeof fromRef.y === "number") {
        refCopy.x = +fromRef.x.toFixed(4);
        refCopy.y = +fromRef.y.toFixed(4);
      }
      api.state.data._linkingFrom = refCopy;
      const obj = api.findNodeObj(refCopy.kind, refCopy.id);
      const tx = obj ? obj.wx + (refCopy.x != null ? refCopy.x * obj.wDisp : obj.wDisp / 2) : 0;
      const ty = obj ? obj.wy + (refCopy.y != null ? refCopy.y * obj.hDisp : obj.hDisp / 2) : 0;
      api.state.data._draftLink = { from: refCopy, tx, ty };
      const area = document.getElementById("canvasArea");
      if (area) area.classList.add("linking-active");
      if (api.updateContextBar) api.updateContextBar();
      api.showToast("点击另一张图上的目标部位、便签或分区即可连线（Esc 取消）");

      moveHandler = (me) => {
        if (!api.state.data._draftLink) return;
        const pt = api.screenToWorld(me.clientX, me.clientY);
        api.state.data._draftLink.tx = pt.wx;
        api.state.data._draftLink.ty = pt.wy;
        drawAllWorldLinks(api);
      };
      window.addEventListener("mousemove", moveHandler);
      drawAllWorldLinks(api);
    }

    function completeCalloutLink(clientX, clientY) {
      const fromRef = api.state.data._linkingFrom;
      if (!fromRef) return false;
      const hit = findDropTarget(clientX, clientY, fromRef, api);
      cancelCalloutLink();
      if (hit) {
        const lnk = { id: "lnk_" + Date.now(), from: fromRef, to: hit, label: "关联细节", modified: true };
        api.state.data.links.push(lnk);
        api.state.data.selectedLinkId = lnk.id;
        api.showToast("已创建跨图连线（拖圆点调位置，Del 删除，点标签改名）");
        api.refresh();
        return true;
      }
      return false;
    }

    function startCalloutLinkDrag(fromRef, startEv) {
      cancelCalloutLink();
      const refCopy = { kind: fromRef.kind, id: fromRef.id };
      const startW = api.screenToWorld(startEv.clientX, startEv.clientY);
      api.state.data._draftLink = { from: refCopy, tx: startW.wx, ty: startW.wy };
      const area = document.getElementById("canvasArea");
      if (area) area.classList.add("linking-active");
      if (api.updateContextBar) api.updateContextBar();
      drawAllWorldLinks(api);

      const onMove = (me) => {
        if (!api.state.data._draftLink) return;
        const pt = api.screenToWorld(me.clientX, me.clientY);
        api.state.data._draftLink.tx = pt.wx;
        api.state.data._draftLink.ty = pt.wy;
        drawAllWorldLinks(api);
      };
      const onUp = (me) => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
        api.state.data._draftLink = null;
        if (area) area.classList.remove("linking-active");
        const hit = findDropTarget(me.clientX, me.clientY, refCopy, api);
        if (hit) {
          const lnk = { id: "lnk_" + Date.now(), from: refCopy, to: hit, label: "关联细节", modified: true };
          api.state.data.links.push(lnk);
          api.state.data.selectedLinkId = lnk.id;
          api.showToast("已创建跨图连线（拖圆点调位置，Del 删除，点标签改名）");
          api.refresh();
        } else {
          drawAllWorldLinks(api);
          if (api.updateContextBar) api.updateContextBar();
        }
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    }

    // Delete / Backspace removes the currently selected Callout Link cleanly!
    window.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
      if ((e.key === "Delete" || e.key === "Backspace") && api.state.data.selectedLinkId) {
        e.preventDefault();
        const delId = api.state.data.selectedLinkId;
        api.state.data.links = api.state.data.links.filter(l => l.id !== delId);
        api.state.data.selectedLinkId = null;
        api.refresh();
        api.showToast("已删除选中关联连线");
      }
    });

    api.redrawWorldLinks = () => drawAllWorldLinks(api);
    api.beginCalloutLink = beginCalloutLink;
    api.startCalloutLinkDrag = startCalloutLinkDrag;
    api.completeCalloutLink = completeCalloutLink;
    api.cancelCalloutLink = cancelCalloutLink;

    api.registerContextAction({
      id: "ctx-callout-link",
      group: "link",
      priority: 30,
      icon: "🔗",
      title: "按住拖拽到另一张图的任意部位拉出关联连线",
      when: ({ items }) => items.length === 1,
      onMouseDown: (ev, { items }) => startCalloutLinkDrag(items[0], ev)
    });

    api.registerAddMenuItem({
      id: "add-link-from-spot",
      group: "image",
      priority: 30,
      icon: "🔗",
      label: "从此部位拉关联线",
      when: ({ target }) => target.kind === "image",
      run: ({ target }) => beginCalloutLink({ kind: "image", id: target.imgObj.id, x: target.nx, y: target.ny })
    });
  },
  getChangeCount(api) {
    return (api.state.data.links || []).filter(l => l.modified).length;
  },
  onRelease(api) {
    let changed = false;
    if (api.state.data._linkingFrom && api.cancelCalloutLink) {
      api.cancelCalloutLink();
      changed = true;
    }
    if (api.state.data.selectedLinkId) {
      api.state.data.selectedLinkId = null;
      drawAllWorldLinks(api);
      changed = true;
    }
    return changed;
  },
  renderWorld(world, api) {
    drawAllWorldLinks(api);
  },
  collectFeedback(api) {
    const links = api.state.data.links || [];
    if (!links.length) return null;
    const nodeName = (ref) => {
      const o = api.findNodeObj(ref.kind, ref.id);
      if (!o) return ref.id;
      const prefix = ref.kind === "zone" ? "分区·" : "";
      return prefix + (o.label || o.title || ref.id);
    };
    const fmtRef = (ref) => {
      const base = nodeName(ref);
      return (typeof ref.x === "number" && typeof ref.y === "number")
        ? `${base} @ (${ref.x.toFixed(3)}, ${ref.y.toFixed(3)})`
        : base;
    };
    const lines = ["### 跨图关联连线（装备/分区/便签 ──▶ 对应部位）"];
    const data = links.map(l => {
      lines.push(`- [${fmtRef(l.from)}] ──▶ [${fmtRef(l.to)}]${l.label ? `：${l.label}` : ""}`);
      return { from: { ...l.from, name: nodeName(l.from) }, to: { ...l.to, name: nodeName(l.to) }, label: l.label };
    });
    return { key: "links", summary: `跨图连线 ${links.length} 条`, markdown: lines.join("\n"), data };
  }
});

function resolveAnchorWorld(ref, otherCenter, api) {
  const obj = api.findNodeObj(ref.kind, ref.id);
  if (!obj || obj.wx == null) return null;
  if (typeof ref.x === "number" && typeof ref.y === "number") {
    if (ref.kind === "image" && api.imageNormToWorld) {
      const pt = api.imageNormToWorld(obj, ref.x, ref.y);
      return { x: pt.x, y: pt.y, exact: true };
    }
    return { x: obj.wx + ref.x * obj.wDisp, y: obj.wy + ref.y * obj.hDisp, exact: true };
  }
  const cx = obj.wx + obj.wDisp / 2, cy = obj.wy + obj.hDisp / 2;
  if (!otherCenter) return { x: cx, y: cy, exact: false };
  const dx = otherCenter.x - cx, dy = otherCenter.y - cy;
  const b = api.getNodeWorldAABB ? api.getNodeWorldAABB(obj) : { minX: obj.wx, minY: obj.wy, maxX: obj.wx + obj.wDisp, maxY: obj.wy + obj.hDisp };
  const bw = b.maxX - b.minX, bh = b.maxY - b.minY;
  if (Math.abs(dx) * bh > Math.abs(dy) * bw) {
    return { x: dx >= 0 ? b.maxX : b.minX, y: cy, exact: false };
  }
  return { x: cx, y: dy >= 0 ? b.maxY : b.minY, exact: false };
}

function findDropTarget(clientX, clientY, excludeRef, api) {
  // 1. Images first (exact (x, y) point, rotation-accurate!)
  const imgs = [...api.state.images].reverse();
  for (const imgObj of imgs) {
    if (excludeRef && excludeRef.kind === "image" && excludeRef.id === imgObj.id) continue;
    if (imgObj.wx == null || !api.clientToImageNorm) continue;
    const hit = api.clientToImageNorm(imgObj, clientX, clientY, { clamp: false });
    if (hit.inside) {
      return { kind: "image", id: imgObj.id, x: +api.clamp01(hit.nx).toFixed(4), y: +api.clamp01(hit.ny).toFixed(4) };
    }
  }
  // 2. Markdown cards
  const cards = document.querySelectorAll('.canvas-node[data-node-kind="card"]');
  for (const el of cards) {
    const id = el.dataset.nodeId;
    if (excludeRef && excludeRef.kind === "card" && excludeRef.id === id) continue;
    const r = el.getBoundingClientRect();
    if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
      return { kind: "card", id };
    }
  }
  // 3. Virtual Zones
  const zones = document.querySelectorAll(".virtual-zone[data-zone-id]");
  for (const el of zones) {
    const id = el.dataset.zoneId;
    if (excludeRef && excludeRef.kind === "zone" && excludeRef.id === id) continue;
    const r = el.getBoundingClientRect();
    if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
      return { kind: "zone", id };
    }
  }
  return null;
}

function evalCubic(p1, c1, c2, p2, t) {
  const mt = 1 - t;
  return {
    x: mt * mt * mt * p1.x + 3 * mt * mt * t * c1.x + 3 * mt * t * t * c2.x + t * t * t * p2.x,
    y: mt * mt * mt * p1.y + 3 * mt * mt * t * c1.y + 3 * mt * t * t * c2.y + t * t * t * p2.y
  };
}

function startLinkAnchorDrag(ev, link, endKey, api) {
  ev.stopPropagation();
  ev.preventDefault();
  api.state.data.selectedLinkId = link.id;
  const otherKey = endKey === "to" ? "from" : "to";

  const onMove = (me) => {
    const ref = link[endKey];
    // Try snapping to any image under cursor (allows moving anchor within same image OR onto another image!)
    const hit = findDropTarget(me.clientX, me.clientY, link[otherKey], api);
    if (hit && hit.kind === "image") {
      link[endKey] = hit;
      link.modified = true;
      drawAllWorldLinks(api);
      return;
    }
    // Otherwise clamp smoothly inside current image if it's an image endpoint
    if (ref.kind === "image" && api.clientToImageNorm) {
      const imgObj = api.findNodeObj("image", ref.id);
      if (imgObj) {
        const p = api.clientToImageNorm(imgObj, me.clientX, me.clientY, { clamp: true });
        ref.x = +p.nx.toFixed(4);
        ref.y = +p.ny.toFixed(4);
        link.modified = true;
        drawAllWorldLinks(api);
      }
    }
  };
  const onUp = (me) => {
    window.removeEventListener("mousemove", onMove);
    window.removeEventListener("mouseup", onUp);
    const hit = findDropTarget(me.clientX, me.clientY, link[otherKey], api);
    if (hit) {
      link[endKey] = hit;
      link.modified = true;
    }
    api.refresh();
  };
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onUp);
}

function drawAllWorldLinks(api) {
  const svg = document.getElementById("worldLinksSvg");
  const world = document.getElementById("worldLayer");
  if (!svg || !world) return;
  svg.innerHTML = "";
  world.querySelectorAll(".callout-label-pill, .callout-anchor-handle").forEach(el => el.remove());

  const selLinkId = api.state.data.selectedLinkId;
  const placedLabels = [];
  const links = api.state.data.links || [];

  links.forEach(l => {
    const toObj = api.findNodeObj(l.to.kind, l.to.id);
    const fromObj = api.findNodeObj(l.from.kind, l.from.id);
    if (!toObj || !fromObj) return;
    const toCenter = { x: toObj.wx + toObj.wDisp / 2, y: toObj.wy + toObj.hDisp / 2 };
    const fromCenter = { x: fromObj.wx + fromObj.wDisp / 2, y: fromObj.wy + fromObj.hDisp / 2 };
    const p1 = resolveAnchorWorld(l.from, toCenter, api);
    const p2 = resolveAnchorWorld(l.to, fromCenter, api);
    if (!p1 || !p2) return;

    const isSel = l.id === selLinkId;
    const stroke = isSel ? "#111111" : "#5258E4";
    const dx = p2.x - p1.x, dy = p2.y - p1.y;
    const horiz = Math.abs(dx) >= Math.abs(dy);
    const c1 = { x: horiz ? (p1.x + dx * 0.45) : p1.x, y: horiz ? p1.y : (p1.y + dy * 0.45) };
    const c2 = { x: horiz ? (p2.x - dx * 0.45) : p2.x, y: horiz ? p2.y : (p2.y - dy * 0.45) };
    const d = `M ${p1.x} ${p1.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${p2.x} ${p2.y}`;

    // Visible curve + clickable transparent hit-path so clicking the wire selects it for Delete/Backspace!
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.innerHTML = `
      <path d="${d}" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="${isSel ? 6.5 : 5}" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="${stroke}" stroke-width="${isSel ? 3 : 2.2}" stroke-linecap="round"/>
      <circle cx="${p1.x}" cy="${p1.y}" r="4.5" fill="${stroke}" stroke="#fff" stroke-width="2"/>
      ${p2.exact ? `<circle cx="${p2.x}" cy="${p2.y}" r="13" fill="none" stroke="${stroke}" stroke-width="1.6" stroke-dasharray="3 3" opacity="0.8"/>` : ""}
    `;
    const hit = document.createElementNS("http://www.w3.org/2000/svg", "path");
    hit.setAttribute("class", "world-link-hit");
    hit.setAttribute("d", d);
    hit.addEventListener("mousedown", (ev) => {
      if (ev.button !== 0) return;
      ev.stopPropagation();
      api.state.data.selectedLinkId = l.id;
      drawAllWorldLinks(api);
    });
    g.appendChild(hit);
    svg.appendChild(g);

    // Draggable endpoint anchor handles (drag to adjust exact (x, y) point on image or re-attach!)
    [
      { key: "to", pt: p2, ref: l.to },
      ...(p1.exact ? [{ key: "from", pt: p1, ref: l.from }] : [])
    ].forEach(({ key, pt }) => {
      const hdl = document.createElement("div");
      hdl.className = "callout-anchor-handle" + (isSel ? " selected" : "");
      hdl.style.left = pt.x + "px";
      hdl.style.top = pt.y + "px";
      hdl.title = "拖拽调整连线锚点位置（选中后按 Del 可删除连线）";
      hdl.addEventListener("mousedown", (ev) => {
        if (ev.button !== 0) return;
        startLinkAnchorDrag(ev, l, key, api);
      });
      world.appendChild(hdl);
    });

    // Non-overlapping midpoint label pill (click to select; double-click / click text to rename inline; × to delete)
    const candidates = [0.5, 0.38, 0.62, 0.28, 0.72];
    let pt = evalCubic(p1, c1, c2, p2, 0.5);
    for (const t of candidates) {
      const cand = evalCubic(p1, c1, c2, p2, t);
      const collides = placedLabels.some(pl => Math.abs(pl.x - cand.x) < 110 && Math.abs(pl.y - cand.y) < 30);
      if (!collides) { pt = cand; break; }
    }
    placedLabels.push(pt);

    const pill = document.createElement("div");
    pill.className = "callout-label-pill" + (isSel ? " selected" : "");
    pill.style.left = pt.x + "px";
    pill.style.top = pt.y + "px";
    pill.addEventListener("mousedown", (e) => {
      e.stopPropagation();
      if (api.state.data.selectedLinkId !== l.id) {
        api.state.data.selectedLinkId = l.id;
        drawAllWorldLinks(api);
      }
    });

    const span = document.createElement("span");
    span.textContent = l.label || "关联";
    span.title = "点击编辑连线说明（按 Delete 键删除连线）";
    span.onclick = (e) => {
      e.stopPropagation();
      if (pill.querySelector("input")) return;
      const inp = document.createElement("input");
      inp.className = "callout-inline-input";
      inp.value = l.label || "";
      inp.placeholder = "连线说明";
      let done = false;
      const commit = (save) => {
        if (done) return;
        done = true;
        if (save) { l.label = inp.value.trim(); l.modified = true; }
        api.refresh();
      };
      inp.onmousedown = (ev) => ev.stopPropagation();
      inp.onblur = () => commit(true);
      inp.onkeydown = (ev) => {
        if (ev.key === "Enter") { ev.preventDefault(); commit(true); }
        else if (ev.key === "Escape") { ev.preventDefault(); commit(false); }
      };
      span.replaceWith(inp);
      inp.focus();
      inp.select();
    };

    const del = document.createElement("button");
    del.type = "button"; del.className = "callout-del"; del.textContent = "×"; del.title = "删除连线";
    del.onclick = (e) => {
      e.stopPropagation();
      api.state.data.links = api.state.data.links.filter(x => x.id !== l.id);
      if (api.state.data.selectedLinkId === l.id) api.state.data.selectedLinkId = null;
      api.refresh();
    };
    pill.append(span, del);
    world.appendChild(pill);
  });

  const draft = api.state.data._draftLink;
  if (draft) {
    const p1 = resolveAnchorWorld(draft.from, { x: draft.tx, y: draft.ty }, api);
    if (p1) {
      const d = `M ${p1.x} ${p1.y} L ${draft.tx} ${draft.ty}`;
      svg.insertAdjacentHTML("beforeend", `
        <path d="${d}" fill="none" stroke="#5258E4" stroke-width="2.2" stroke-dasharray="6 5" stroke-linecap="round"/>
        <circle cx="${draft.tx}" cy="${draft.ty}" r="5" fill="#5258E4" stroke="#fff" stroke-width="2"/>
      `);
    }
  }
}
