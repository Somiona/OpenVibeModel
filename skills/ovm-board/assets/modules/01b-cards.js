/* Module 01b · Markdown Sticky Note Cards on the Infinite Canvas
 * - Quiet minimal bar matching image nodes; Shift+Click multi-select & group drag
 * - Registers its own Smart Contextual Actions (Edit / Done / Delete) cleanly via registerContextAction()
 */
OVMBoard.registerModule({
  id: "md-cards",
  order: 2,
  init(api) {
    const raw = api.state.raw;
    api.state.data.cards = (raw.cards || []).map((c, i) => ({
      id: c.id || ("card_" + i),
      title: c.title || ("便签 " + (i + 1)),
      filePath: c.filePath || "",
      markdown: c.markdown || "",
      wx: typeof c.wx === "number" ? c.wx : null,
      wy: typeof c.wy === "number" ? c.wy : null,
      wDisp: typeof c.wDisp === "number" ? c.wDisp : 280,
      hDisp: typeof c.hDisp === "number" ? c.hDisp : 175,
      userPositioned: typeof c.wx === "number" && typeof c.wy === "number",
      editing: false,
      userCreated: false,
      modified: false
    }));

    api.addMarkdownCard = (worldPt) => {
      const area = document.getElementById("canvasArea");
      const r = area.getBoundingClientRect();
      const pt = worldPt || api.screenToWorld(r.left + r.width / 2, r.top + r.height * 0.72);
      const card = {
        id: "card_" + Date.now(),
        title: "用户便签 " + (api.state.data.cards.length + 1),
        markdown: "在这里写修改备注或设计说明…\n- 选中后可点上下文胶囊里的「🔗 拉关联线」指向图中部位",
        wx: Math.round(pt.wx - 140),
        wy: Math.round(pt.wy - 40),
        wDisp: 280,
        hDisp: 160,
        userPositioned: true,
        editing: true,
        userCreated: true,
        modified: true
      };
      api.state.data.cards.push(card);
      api.setSelection([{ kind: "card", id: card.id }]);
      api.refresh();
    };

    // Register right-click "Add Markdown Sticky Note" at exact cursor coordinates!
    api.registerAddMenuItem({
      id: "add-markdown-card",
      group: "canvas",
      priority: 10,
      icon: "✎",
      label: "新建 Markdown 便签",
      when: ({ target }) => target.kind === "blank",
      run: ({ target }) => api.addMarkdownCard({ wx: target.wx, wy: target.wy })
    });

    // Register card-specific contextual actions
    api.registerContextAction({
      id: "ctx-card-edit",
      group: "card",
      priority: 10,
      primary: ({ cards }) => Boolean(cards[0].editing),
      label: ({ cards }) => cards[0].editing ? "完成编辑" : "编辑便签",
      when: ({ images, cards }) => cards.length === 1 && images.length === 0,
      run: ({ cards }) => {
        cards[0].editing = !cards[0].editing;
        api.refresh();
      }
    });

    api.registerContextAction({
      id: "ctx-card-delete",
      group: "danger",
      priority: 90,
      label: "删除便签",
      danger: true,
      when: ({ images, cards }) => cards.length === 1 && images.length === 0,
      run: ({ cards, state }) => {
        const id = cards[0].id;
        state.data.cards = state.data.cards.filter(x => x.id !== id);
        if (state.data.links) state.data.links = state.data.links.filter(l => !(l.from.kind === "card" && l.from.id === id) && !(l.to.kind === "card" && l.to.id === id));
        api.clearSelection();
        api.refresh();
      }
    });
  },
  getChangeCount(api) {
    return (api.state.data.cards || []).filter(c => c.userCreated || c.modified).length;
  },
  onRelease(api) {
    let changed = false;
    (api.state.data.cards || []).forEach(c => { if (c.editing) { c.editing = false; changed = true; } });
    return changed;
  },
  renderWorld(world, api) {
    const { state } = api;
    (state.data.cards || []).forEach(card => {
      const isSel = api.isSelected("card", card.id);
      const node = document.createElement("div");
      node.className = "canvas-node md-node" + (isSel ? " selected" : "");
      node.dataset.nodeKind = "card";
      node.dataset.nodeId = card.id;
      node.style.left = card.wx + "px";
      node.style.top = card.wy + "px";
      node.style.width = card.wDisp + "px";
      node.style.height = card.hDisp + "px";

      // Quiet minimal header bar matching image nodes
      const bar = document.createElement("div");
      bar.className = "node-bar";
      bar.innerHTML = `<span class="rail-dot"></span><span class="node-title">${api.escapeHtml(card.title)}</span>`;
      bar.addEventListener("dblclick", (e) => { e.stopPropagation(); card.editing = !card.editing; api.refresh(); });
      bar.addEventListener("mousedown", (ev) => {
        if (ev.button !== 0) return;
        ev.stopPropagation(); ev.preventDefault();
        if (ev.shiftKey) { api.toggleSelection("card", card.id); return; }
        api.startMoveSelection(ev, { kind: "card", id: card.id });
      });
      node.appendChild(bar);

      const body = document.createElement("div");
      body.className = "md-card-body";
      body.addEventListener("mousedown", (e) => {
        if (e.button !== 0) return;
        if (api.state.data._linkingFrom && api.completeCalloutLink) {
          e.stopPropagation(); e.preventDefault();
          api.completeCalloutLink(e.clientX, e.clientY);
          return;
        }
        e.stopPropagation();
        if (card.editing) return;
        if (e.shiftKey) { e.preventDefault(); api.toggleSelection("card", card.id); return; }
        api.startMoveSelection(e, { kind: "card", id: card.id });
      });
      body.addEventListener("dblclick", (e) => { e.stopPropagation(); if (!card.editing) { card.editing = true; api.refresh(); } });

      if (card.editing) {
        const titleInp = document.createElement("input");
        titleInp.className = "soft-input";
        titleInp.style.marginBottom = "8px";
        titleInp.value = card.title;
        titleInp.placeholder = "便签标题";
        titleInp.oninput = (e) => { card.title = e.target.value; card.modified = true; };
        const ta = document.createElement("textarea");
        ta.className = "md-editor";
        ta.value = card.markdown;
        ta.oninput = (e) => { card.markdown = e.target.value; card.modified = true; };
        body.append(titleInp, ta);
      } else {
        const md = document.createElement("div");
        md.className = "md-render";
        md.innerHTML = renderMiniMarkdown(card.markdown, api.escapeHtml);
        body.appendChild(md);
      }
      node.appendChild(body);

      const grip = document.createElement("div");
      grip.className = "resize-grip";
      grip.addEventListener("mousedown", (ev) => {
        ev.stopPropagation(); ev.preventDefault();
        const sx = ev.clientX, sy = ev.clientY;
        const sw = card.wDisp, sh = card.hDisp;
        const scale = state.cam.scale;
        const onMove = (me) => {
          card.wDisp = Math.max(190, sw + (me.clientX - sx) / scale);
          card.hDisp = Math.max(100, sh + (me.clientY - sy) / scale);
          card.userPositioned = true;
          node.style.width = card.wDisp + "px"; node.style.height = card.hDisp + "px";
          if (api.redrawWorldLinks) api.redrawWorldLinks();
          if (api.updateContextBar) api.updateContextBar();
        };
        const onUp = () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); api.emit("cards"); };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
      });
      node.appendChild(grip);
      world.appendChild(node);
    });
  },
  collectFeedback(api) {
    const edited = (api.state.data.cards || []).filter(c => c.userCreated || c.modified);
    if (!edited.length) return null;
    const lines = ["### 画板 Markdown 便签"];
    edited.forEach(c => lines.push(`- **${c.title}**：${c.markdown.replace(/\n+/g, " / ")}`));
    return {
      key: "cards",
      summary: `便签 ${edited.length} 张`,
      markdown: lines.join("\n"),
      data: edited.map(c => ({ id: c.id, title: c.title, markdown: c.markdown }))
    };
  }
});

function renderMiniMarkdown(text, esc) {
  const lines = String(text || "").split("\n");
  let out = "", inUl = false;
  const fmt = (s) => esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
  lines.forEach(rawLine => {
    const line = rawLine.trim();
    if (!line) { if (inUl) { out += "</ul>"; inUl = false; } return; }
    if (/^[-*]\s+/.test(line)) {
      if (!inUl) { out += "<ul>"; inUl = true; }
      out += `<li>${fmt(line.replace(/^[-*]\s+/, ""))}</li>`;
    } else {
      if (inUl) { out += "</ul>"; inUl = false; }
      if (/^#{1,3}\s+/.test(line)) out += `<h3>${fmt(line.replace(/^#{1,3}\s+/, ""))}</h3>`;
      else out += `<p>${fmt(line)}</p>`;
    }
  });
  if (inUl) out += "</ul>";
  return out;
}
