/* Module 01b · Markdown Sticky Note & File-Bound Memory Cards on the Infinite Canvas
 * - Quiet minimal bar matching image nodes; Shift+Click multi-select & group drag
 * - File-bound .md cards (e.g. design/spec.md, design/checklist.md) support:
 *     * Blur / exit-edit autosave + 30s periodic autosave via Copy-on-Write POST /api/save-card
 *     * Optimistic CAS conflict detection (HTTP 409) when disk file changed externally:
 *       pauses autosave & prompts user inline to Reload Disk Version or Overwrite Disk (no heavy auto-merge)
 * - Registers Smart Contextual Actions via registerContextAction()
 */
OVMBoard.registerModule({
  id: "md-cards",
  order: 2,
  init(api) {
    const raw = api.state.raw;
    const AUTOSAVE_MS = 30000;
    const inFlight = new Map();

    api.state.data.cards = (raw.cards || []).map((c, i) => ({
      id: c.id || ("card_" + i),
      title: c.title || ("便签 " + (i + 1)),
      filePath: c.filePath || "",
      markdown: c.markdown || "",
      baseSha256: c.baseSha256 || "",
      lastSavedMarkdown: c.markdown || "",
      readOnlyTruncated: Boolean(c.readOnlyTruncated),
      dirty: false,
      saveState: c.readOnlyTruncated ? "readonly" : "clean", // clean | dirty | saving | saved | conflict | error | readonly
      conflictDiskMarkdown: "",
      conflictDiskSha256: "",
      wx: typeof c.wx === "number" ? c.wx : null,
      wy: typeof c.wy === "number" ? c.wy : null,
      wDisp: typeof c.wDisp === "number" ? c.wDisp : 280,
      hDisp: typeof c.hDisp === "number" ? c.hDisp : 175,
      userPositioned: typeof c.wx === "number" && typeof c.wy === "number",
      editing: false,
      userCreated: false,
      modified: false
    }));

    function syncBadgeText(card) {
      if (!card.filePath) return null;
      if (card.readOnlyTruncated || card.saveState === "readonly") return { text: "文件过大只读", cls: "warn" };
      if (card.saveState === "conflict") return { text: "磁盘冲突", cls: "conflict" };
      if (card.saveState === "saving") return { text: "保存中…", cls: "saving" };
      if (card.dirty || card.saveState === "dirty") return { text: "未保存", cls: "dirty" };
      if (card.saveState === "error") return { text: "保存失败", cls: "conflict" };
      if (card.saveState === "saved") return { text: "已同步", cls: "saved" };
      return null;
    }

    function updateCardSyncBadge(card) {
      const node = document.querySelector(`.md-node[data-node-id="${CSS.escape(card.id)}"]`);
      if (!node) return;
      const badge = node.querySelector(".card-sync-badge");
      if (!badge) return;
      const info = syncBadgeText(card);
      if (!info) {
        badge.style.display = "none";
        badge.textContent = "";
        badge.className = "card-sync-badge";
      } else {
        badge.style.display = "inline-flex";
        badge.textContent = info.text;
        badge.className = "card-sync-badge " + info.cls;
      }
    }

    async function saveFileCard(card, { force = false, silent = false } = {}) {
      if (!api.state.liveSave || !card || !card.filePath || card.readOnlyTruncated) {
        return { ok: true, skipped: true };
      }
      if (!force && !card.dirty && card.saveState !== "error") {
        return { ok: true, unchanged: true };
      }
      if (!force && card.saveState === "conflict") {
        return { ok: false, conflict: true, card };
      }
      if (inFlight.has(card.id)) {
        return inFlight.get(card.id);
      }

      const sentMarkdown = card.markdown || "";
      const wasConflict = card.saveState === "conflict";
      card.saveState = "saving";
      updateCardSyncBadge(card);

      const job = (async () => {
        try {
          const resp = await fetch("/api/save-card", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              filePath: card.filePath,
              markdown: sentMarkdown,
              baseSha256: card.baseSha256 || "",
              force: Boolean(force)
            })
          });
          let res = {};
          try { res = await resp.json(); } catch { res = {}; }

          if (resp.status === 409 && res.conflict) {
            card.saveState = "conflict";
            card.conflictDiskMarkdown = typeof res.diskMarkdown === "string" ? res.diskMarkdown : "";
            card.conflictDiskSha256 = res.diskSha256 || "";
            api.showToast(`⚠️「${card.title}」在磁盘上已被外部修改，已暂停自动保存`);
            api.refresh();
            return { ok: false, conflict: true, card };
          }
          if (!resp.ok || !res.ok) {
            card.saveState = "error";
            updateCardSyncBadge(card);
            if (!silent) api.showToast(`保存「${card.title}」失败：${res.error || resp.status}`);
            return { ok: false, error: res.error || String(resp.status), card };
          }

          if (res.sha256) card.baseSha256 = res.sha256;
          card.lastSavedMarkdown = sentMarkdown;
          card.conflictDiskMarkdown = "";
          card.conflictDiskSha256 = "";
          card.dirty = (card.markdown || "") !== card.lastSavedMarkdown;
          card.saveState = card.dirty ? "dirty" : "saved";
          updateCardSyncBadge(card);
          if (api.schedulePersist) api.schedulePersist();
          if (wasConflict || force) {
            api.refresh();
            api.showToast(`已覆盖写入磁盘：${card.filePath}`);
          } else if (!silent && !res.unchanged) {
            api.showToast(`已同步写入：${card.filePath}`);
          }
          return { ok: true, unchanged: Boolean(res.unchanged), sha256: res.sha256 };
        } catch (err) {
          card.saveState = "error";
          updateCardSyncBadge(card);
          if (!silent) api.showToast(`无法写入「${card.title}」：${err.message}`);
          return { ok: false, error: err.message, card };
        } finally {
          inFlight.delete(card.id);
        }
      })();

      inFlight.set(card.id, job);
      return job;
    }

    async function reloadFileCardFromDisk(card) {
      if (!api.state.liveSave || !card || !card.filePath) return;
      try {
        const resp = await fetch(`/api/file?path=${encodeURIComponent(card.filePath)}`);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const text = await resp.text();
        const sha = resp.headers.get("X-File-Sha256") || "";
        card.markdown = text;
        card.lastSavedMarkdown = text;
        if (sha) card.baseSha256 = sha;
        card.dirty = false;
        card.saveState = "clean";
        card.conflictDiskMarkdown = "";
        card.conflictDiskSha256 = "";
        card.editing = false;
        api.refresh();
        api.emit("cards");
        api.showToast(`已重新加载磁盘版本：${card.filePath}`);
      } catch (err) {
        api.showToast(`读取磁盘文件失败：${err.message}`);
      }
    }

    async function flushDirtyFileCards() {
      if (!api.state.liveSave) return { ok: true, conflicts: [] };
      const cards = (api.state.data.cards || []).filter(c => c.filePath && !c.readOnlyTruncated);
      const conflicts = [];
      for (const card of cards) {
        if (card.saveState === "conflict") {
          conflicts.push(card);
          continue;
        }
        if (card.dirty || card.saveState === "error") {
          const res = await saveFileCard(card, { force: false, silent: true });
          if (res && res.conflict) conflicts.push(card);
        }
      }
      return { ok: conflicts.length === 0, conflicts };
    }

    api.saveFileCard = saveFileCard;
    api.reloadFileCardFromDisk = reloadFileCardFromDisk;
    api.flushDirtyFileCards = flushDirtyFileCards;

    // Periodic 30-second autosave for dirty non-conflicting file-bound cards
    if (api.state.liveSave) {
      window.setInterval(() => {
        if (api.state.submitted) return;
        (api.state.data.cards || []).forEach(card => {
          if (card.filePath && !card.readOnlyTruncated && card.dirty && card.saveState !== "saving" && card.saveState !== "conflict") {
            saveFileCard(card, { force: false, silent: true });
          }
        });
      }, AUTOSAVE_MS);

      window.addEventListener("beforeunload", (e) => {
        if (api.state.submitted) return;
        const hasPending = (api.state.data.cards || []).some(
          c => c.filePath && !c.readOnlyTruncated && (c.dirty || c.saveState === "conflict")
        );
        if (hasPending) {
          e.preventDefault();
          e.returnValue = "";
        }
      });
    }

    api.addMarkdownCard = (worldPt) => {
      const area = document.getElementById("canvasArea");
      const r = area.getBoundingClientRect();
      const pt = worldPt || api.screenToWorld(r.left + r.width / 2, r.top + r.height * 0.72);
      const card = {
        id: "card_" + Date.now(),
        title: "用户便签 " + (api.state.data.cards.length + 1),
        filePath: "",
        markdown: "在这里写修改备注或设计说明…\n- 选中后可点上下文胶囊里的「🔗 拉关联线」指向图中部位",
        baseSha256: "",
        lastSavedMarkdown: "",
        readOnlyTruncated: false,
        dirty: false,
        saveState: "clean",
        conflictDiskMarkdown: "",
        conflictDiskSha256: "",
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
      when: ({ images, cards }) => cards.length === 1 && images.length === 0 && !cards[0].readOnlyTruncated,
      run: ({ cards }) => {
        const card = cards[0];
        const wasEditing = card.editing;
        card.editing = !card.editing;
        api.refresh();
        if (wasEditing && card.filePath && card.dirty && card.saveState !== "conflict") {
          saveFileCard(card, { force: false, silent: false });
        }
      }
    });

    api.registerContextAction({
      id: "ctx-card-reload",
      group: "card",
      priority: 25,
      label: "重读磁盘",
      when: ({ images, cards }) =>
        api.state.liveSave && cards.length === 1 && images.length === 0 && Boolean(cards[0].filePath) && !cards[0].editing,
      run: ({ cards }) => reloadFileCardFromDisk(cards[0])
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
    (api.state.data.cards || []).forEach(c => {
      if (c.editing) {
        c.editing = false;
        changed = true;
        if (c.filePath && c.dirty && c.saveState !== "conflict" && typeof api.saveFileCard === "function") {
          api.saveFileCard(c, { force: false, silent: true });
        }
      }
    });
    return changed;
  },
  renderWorld(world, api) {
    const { state } = api;
    (state.data.cards || []).forEach(card => {
      const isSel = api.isSelected("card", card.id);
      const node = document.createElement("div");
      node.className = "canvas-node md-node"
        + (isSel ? " selected" : "")
        + (card.saveState === "conflict" ? " has-conflict" : "");
      node.dataset.nodeKind = "card";
      node.dataset.nodeId = card.id;
      node.style.left = card.wx + "px";
      node.style.top = card.wy + "px";
      node.style.width = card.wDisp + "px";
      node.style.height = card.hDisp + "px";

      // Trigger autosave when focus leaves the edit box / card node
      node.addEventListener("focusout", (ev) => {
        if (!card.editing || !card.filePath || !card.dirty || card.saveState === "conflict") return;
        if (ev.relatedTarget && node.contains(ev.relatedTarget)) return;
        if (typeof api.saveFileCard === "function") {
          api.saveFileCard(card, { force: false, silent: true });
        }
      });

      // Quiet minimal header bar matching image nodes + subtle file sync pill
      const bar = document.createElement("div");
      bar.className = "node-bar";
      const dotCls = card.filePath ? "rail-dot file-dot" : "rail-dot";
      bar.innerHTML = `<span class="${dotCls}"></span><span class="node-title">${api.escapeHtml(card.title)}</span><span class="card-sync-badge" style="display:none"></span>`;
      const badgeEl = bar.querySelector(".card-sync-badge");
      if (card.filePath) {
        const badgeInfo = (() => {
          if (card.readOnlyTruncated || card.saveState === "readonly") return { text: "文件过大只读", cls: "warn" };
          if (card.saveState === "conflict") return { text: "磁盘冲突", cls: "conflict" };
          if (card.saveState === "saving") return { text: "保存中…", cls: "saving" };
          if (card.dirty || card.saveState === "dirty") return { text: "未保存", cls: "dirty" };
          if (card.saveState === "error") return { text: "保存失败", cls: "conflict" };
          if (card.saveState === "saved") return { text: "已同步", cls: "saved" };
          return null;
        })();
        if (badgeInfo) {
          badgeEl.style.display = "inline-flex";
          badgeEl.textContent = badgeInfo.text;
          badgeEl.className = "card-sync-badge " + badgeInfo.cls;
        }
      }
      bar.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        if (card.readOnlyTruncated) return;
        const wasEditing = card.editing;
        card.editing = !card.editing;
        api.refresh();
        if (wasEditing && card.filePath && card.dirty && card.saveState !== "conflict" && api.saveFileCard) {
          api.saveFileCard(card, { force: false, silent: true });
        }
      });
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
        if (card.editing || e.target.closest(".card-conflict-bar")) return;
        if (e.shiftKey) { e.preventDefault(); api.toggleSelection("card", card.id); return; }
        api.startMoveSelection(e, { kind: "card", id: card.id });
      });
      body.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        if (card.readOnlyTruncated || e.target.closest(".card-conflict-bar")) return;
        if (!card.editing) { card.editing = true; api.refresh(); }
      });

      // Inline conflict banner when external disk modification is detected (no heavy auto-merge)
      if (card.saveState === "conflict" && card.filePath) {
        const barConflict = document.createElement("div");
        barConflict.className = "card-conflict-bar";
        barConflict.innerHTML = `<div class="card-conflict-msg">⚠️ 磁盘上的 <code>${api.escapeHtml(card.filePath)}</code> 已被外部修改，自动保存已暂停</div>`;
        const actions = document.createElement("div");
        actions.className = "card-conflict-actions";

        const btnReload = document.createElement("button");
        btnReload.type = "button";
        btnReload.className = "card-conflict-btn";
        btnReload.textContent = "重新加载磁盘版本";
        btnReload.onclick = (ev) => {
          ev.stopPropagation();
          card.markdown = card.conflictDiskMarkdown;
          card.lastSavedMarkdown = card.conflictDiskMarkdown;
          if (card.conflictDiskSha256) card.baseSha256 = card.conflictDiskSha256;
          card.dirty = false;
          card.saveState = "clean";
          card.conflictDiskMarkdown = "";
          card.conflictDiskSha256 = "";
          card.editing = false;
          api.refresh();
          api.emit("cards");
          api.showToast(`已放弃画板未保存草稿，加载磁盘版本：${card.filePath}`);
        };

        const btnOverwrite = document.createElement("button");
        btnOverwrite.type = "button";
        btnOverwrite.className = "card-conflict-btn danger";
        btnOverwrite.textContent = "覆盖写入磁盘";
        btnOverwrite.onclick = (ev) => {
          ev.stopPropagation();
          if (api.saveFileCard) api.saveFileCard(card, { force: true, silent: false });
        };

        actions.append(btnReload, btnOverwrite);
        barConflict.appendChild(actions);

        if (card.conflictDiskMarkdown) {
          const det = document.createElement("details");
          det.className = "card-conflict-preview";
          det.innerHTML = `<summary>查看磁盘最新版本</summary><pre>${api.escapeHtml(card.conflictDiskMarkdown)}</pre>`;
          barConflict.appendChild(det);
        }
        body.appendChild(barConflict);
      }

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
        ta.oninput = (e) => {
          card.markdown = e.target.value;
          card.modified = true;
          if (card.filePath) {
            card.dirty = card.markdown !== card.lastSavedMarkdown;
            if (card.saveState !== "conflict") {
              card.saveState = card.dirty ? "dirty" : "clean";
              const liveBadge = node.querySelector(".card-sync-badge");
              if (liveBadge) {
                if (card.dirty) {
                  liveBadge.style.display = "inline-flex";
                  liveBadge.textContent = "未保存";
                  liveBadge.className = "card-sync-badge dirty";
                } else {
                  liveBadge.style.display = "none";
                  liveBadge.textContent = "";
                  liveBadge.className = "card-sync-badge";
                }
              }
            }
          }
        };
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
    const lines = ["### 画板 Markdown 便签与文档更新"];
    edited.forEach(c => {
      if (c.filePath) {
        const stateTag = c.saveState === "conflict" ? "（磁盘冲突待处理）" : (c.dirty ? "（有未写盘改动）" : "（已同步写回磁盘）");
        lines.push(`- **${c.title}**（\`${c.filePath}\`${stateTag}）`);
      } else {
        lines.push(`- **${c.title}**：${c.markdown.replace(/\n+/g, " / ")}`);
      }
    });
    return {
      key: "cards",
      summary: `便签/文档 ${edited.length} 项`,
      markdown: lines.join("\n"),
      data: edited.map(c => {
        const out = { id: c.id, title: c.title, markdown: c.markdown };
        if (c.filePath) out.filePath = c.filePath;
        return out;
      })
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
