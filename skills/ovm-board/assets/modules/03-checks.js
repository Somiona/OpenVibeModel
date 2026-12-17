/* Module 03 · Checks: On-Canvas Pending Decision Pins + Inline Decision Popover + Dual-Archetype Overview
 * - Anchored checks in "review" (amber) or "fix" (red) render soft-glow solid markers with thin black ring on the artwork
 * - Hover a marker -> lightweight preview card; Click a marker -> locked inline decision popover directly on canvas!
 * - Confirmed ("ok") checks disappear automatically from the artwork (still highlight on sidebar hover / "定位 ↗")
 * - Top-right prominent pending badge ("N 项待核对") catches BOTH anchored & global unanchored checks
 * - Clean dual-archetype semantics:
 *     * Choice cards (choices.length > 0): Confirm chip + choice pills + always-available custom note input
 *     * Statement cards (choices.length === 0): "准确 / 需修正" toggle + correction input
 */
OVMBoard.registerModule({
  id: "checks",
  label: "核对",
  heading: "读图与决策核对",
  icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  order: 20,
  init(api) {
    api.state.data.checks = (api.state.raw.checks || []).map((c, i) => ({
      id: c.id || ("ck" + i),
      title: c.title || ("核对项 " + (i + 1)),
      value: c.value || "",
      choices: Array.isArray(c.choices) ? c.choices : [],
      selectedChoice: c.selectedChoice || (Array.isArray(c.choices) && c.choices[0]) || "",
      origChoice: c.selectedChoice || (Array.isArray(c.choices) && c.choices[0]) || "",
      status: c.status || "ok",
      correction: c.correction || "",
      anchor: c.anchor || null
    }));
    api.state.data.hoveredCheckId = null;
    api.state.data.openCheckPopoverId = null;    // click-locked inline popover on canvas
    api.state.data.previewCheckPopoverId = null; // hover-only lightweight preview on canvas

    const syncHudAndPop = () => {
      updatePendingHud(api);
      requestAnimationFrame(() => renderCheckPopover(api));
    };

    const hudBtn = document.getElementById("pendingChecksHud");
    if (hudBtn) {
      hudBtn.onclick = (e) => {
        e.stopPropagation();
        jumpToNextPendingCheck(api);
      };
    }

    // Close click-locked popover when clicking outside popover & pins
    window.addEventListener("mousedown", (e) => {
      const pop = document.getElementById("checkPopover");
      if (!api.state.data.openCheckPopoverId || !pop) return;
      if (pop.contains(e.target) || (e.target.closest && e.target.closest(".check-pin"))) return;
      api.state.data.openCheckPopoverId = null;
      renderCheckPopover(api);
    });

    api.onChange((reason) => {
      if (reason === "link") return;
      syncHudAndPop();
    });
    window.addEventListener("resize", () => renderCheckPopover(api));
  },
  isVisible(api) { return api.state.data.checks.length > 0; },
  getBadge(api) {
    const pending = getPendingChecks(api).length;
    return pending > 0 ? pending : "";
  },
  getChangeCount(api) {
    return api.state.data.checks.filter(c => c.status === "fix" || c.correction.trim() || c.selectedChoice !== c.origChoice).length;
  },
  getSubtitle() { return ""; },
  onRelease(api) {
    let changed = false;
    if (api.state.data.openCheckPopoverId) { api.state.data.openCheckPopoverId = null; changed = true; }
    if (api.state.data.previewCheckPopoverId) { api.state.data.previewCheckPopoverId = null; changed = true; }
    if (changed) renderCheckPopover(api);
    return false;
  },
  renderHeaderActions(host, api) {
    const hasPending = api.state.data.checks.some(c => c.status === "review");
    if (!hasPending) return;
    const btn = document.createElement("button");
    btn.className = "ghost-pill";
    btn.textContent = "全部按默认确认";
    btn.onclick = () => {
      api.state.data.checks.forEach(c => { if (c.status === "review") c.status = "ok"; });
      api.state.data.openCheckPopoverId = null;
      api.state.data.previewCheckPopoverId = null;
      api.showToast("已确认全部待核实项");
      api.refresh();
    };
    host.appendChild(btn);
  },
  // Render prominent soft-glow amber decision pins on artwork ONLY for genuinely unresolved checks!
  renderOverlay(overlay, imgObj, api) {
    const pendingAnchored = getPendingChecks(api).filter(
      c => c.anchor && c.anchor.imageId === imgObj.id
    );
    pendingAnchored.forEach(ck => {
      const pin = document.createElement("button");
      pin.type = "button";
      const isOpen = api.state.data.openCheckPopoverId === ck.id;
      pin.className = `check-pin status-${ck.status}` + (isOpen ? " active" : "");
      pin.dataset.checkPinId = ck.id;
      pin.dataset.linkPin = "check:" + ck.id;
      pin.style.left = (api.clamp01(ck.anchor.x) * 100) + "%";
      pin.style.top = (api.clamp01(ck.anchor.y) * 100) + "%";

      pin.addEventListener("mouseenter", () => {
        if (!api.state.data.openCheckPopoverId) {
          api.state.data.previewCheckPopoverId = ck.id;
          renderCheckPopover(api);
        }
        api.setLinkFocus({ kind: "check", id: ck.id, color: ck.status === "fix" ? "#E5484D" : "#D97706" });
      });
      pin.addEventListener("mouseleave", () => {
        if (api.state.data.previewCheckPopoverId === ck.id) {
          api.state.data.previewCheckPopoverId = null;
          renderCheckPopover(api);
        }
        api.setLinkFocus(null);
      });
      pin.addEventListener("mousedown", (e) => e.stopPropagation());
      pin.onclick = (e) => {
        e.stopPropagation();
        const same = api.state.data.openCheckPopoverId === ck.id;
        api.state.data.openCheckPopoverId = same ? null : ck.id;
        api.state.data.previewCheckPopoverId = null;
        renderCheckPopover(api);
        if (!same) api.setLinkFocus({ kind: "check", id: ck.id, color: ck.status === "fix" ? "#E5484D" : "#D97706" });
        else api.setLinkFocus(null);
      };
      overlay.appendChild(pin);
    });
  },
  renderPanel(body, api) {
    // Unresolved review items stay on top; already-handled ("fix" with note & "ok") sit calmly below
    const rank = (c) => {
      if (isCheckPending(c)) return 0;
      if (c.status === "fix" || c.correction.trim()) return 1;
      return 2;
    };
    const sorted = [...api.state.data.checks].sort((a, b) => rank(a) - rank(b));

    sorted.forEach(ck => {
      const card = buildCheckCardDom(ck, api, { inline: false });
      body.appendChild(card);
    });
  },
  collectFeedback(api) {
    const checks = api.state.data.checks;
    if (!checks.length) return null;
    const lines = ["### 结构理解与决策确认"];
    checks.forEach(c => {
      const ch = c.selectedChoice ? ` → 选定「${c.selectedChoice}」` : "";
      const note = c.correction.trim();
      if (c.status === "fix") {
        lines.push(`- [需修正] ${c.title}${ch}：${note || "请按讨论修正"}`);
      } else {
        const extra = note ? `（补充：${note}）` : "";
        lines.push(`- [✓ 确认] ${c.title}${ch}${extra}`);
      }
    });
    const fixCnt = checks.filter(c => c.status === "fix").length;
    return {
      key: "checks",
      summary: `核对 ${checks.length} 项（需修正 ${fixCnt} 项）`,
      markdown: lines.join("\n"),
      data: checks.map(c => ({
        title: c.title,
        status: c.status === "review" ? "ok" : c.status,
        selectedChoice: c.selectedChoice || null,
        correction: c.correction.trim() || null
      }))
    };
  }
});

function isCheckPending(c) {
  if (c.status === "review") return true;
  if (c.status === "fix" && !String(c.correction || "").trim()) return true;
  return false;
}

function getPendingChecks(api) {
  return (api.state.data.checks || []).filter(isCheckPending);
}

function updatePendingHud(api) {
  const hud = document.getElementById("pendingChecksHud");
  if (!hud) return;
  const pending = getPendingChecks(api);
  if (!pending.length) {
    hud.style.display = "none";
    return;
  }
  hud.className = "pending-hud";
  hud.innerHTML = `<span class="pending-hud-dot"></span><span>${pending.length} 项待核对</span>`;
  hud.style.display = "inline-flex";
}

function jumpToNextPendingCheck(api, afterId) {
  const pending = getPendingChecks(api);
  if (!pending.length) {
    api.state.data.openCheckPopoverId = null;
    renderCheckPopover(api);
    api.showToast("全部核对项已确认完成！");
    return;
  }
  // Pick next pending check (preferring anchored checks when stepping from an inline popover)
  let next = pending[0];
  if (afterId) {
    const idx = pending.findIndex(c => c.id === afterId);
    next = pending[(idx + 1) % pending.length];
  } else {
    next = pending.find(c => c.anchor && c.anchor.imageId) || pending[0];
  }

  // Open sidebar & switch to Checks so global unanchored decisions are always visible too
  if (api.state.panelCollapsed) {
    api.state.panelCollapsed = false;
    const grid = document.getElementById("workspaceGrid");
    const btn = document.getElementById("btnTogglePanel");
    if (grid) grid.classList.remove("panel-collapsed");
    if (btn) btn.classList.remove("active");
  }
  if (api.state.activeModuleId !== "checks") api.setActiveModule("checks");

  if (next.anchor && next.anchor.imageId) {
    if (api.ensureNodeVisible) api.ensureNodeVisible("image", next.anchor.imageId);
    api.state.data.openCheckPopoverId = next.id;
    api.state.data.previewCheckPopoverId = null;
    requestAnimationFrame(() => renderCheckPopover(api));
  } else {
    api.state.data.openCheckPopoverId = null;
    renderCheckPopover(api);
    setTimeout(() => {
      const card = document.querySelector(`[data-link-panel="check:${next.id}"]`);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 40);
  }
}

// Shared Clean Dual-Archetype Card Builder (used in both Right Sidebar Overview & On-Canvas Inline Popover!)
function buildCheckCardDom(ck, api, { inline = false } = {}) {
  const isChoiceCard = ck.choices.length > 0;
  const hasWrittenFix = ck.status === "fix" && Boolean(ck.correction.trim());
  const visualState = hasWrittenFix ? "noted" : ck.status;
  const card = document.createElement("div");
  card.className = (inline ? "check-pop-inner " : "check-card ") + `status-${visualState}`;
  if (!inline) card.dataset.linkPanel = "check:" + ck.id;

  if (!inline && ck.anchor) {
    card.addEventListener("mouseenter", () => {
      api.state.data.hoveredCheckId = ck.id;
      if (ck.anchor.imageId) api.state.activeImageId = ck.anchor.imageId;
      syncCheckAnchorRing(api, ck);
      api.setLinkFocus({ kind: "check", id: ck.id, color: "#111111" });
    });
    card.addEventListener("mouseleave", () => {
      api.state.data.hoveredCheckId = null;
      syncCheckAnchorRing(api, null);
      api.setLinkFocus(null);
    });
    card.addEventListener("click", (e) => {
      if (["INPUT", "BUTTON"].includes(e.target.tagName)) return;
      if (ck.anchor.imageId && api.ensureNodeVisible) api.ensureNodeVisible("image", ck.anchor.imageId);
    });
  }

  const top = document.createElement("div");
  top.className = "check-top";
  const title = document.createElement("div");
  title.className = "check-title";
  title.textContent = ck.title;

  if (ck.status === "review") {
    const chip = document.createElement("span");
    chip.className = "stage-chip amber";
    chip.textContent = "待核实";
    title.appendChild(chip);
  } else if (hasWrittenFix) {
    const chip = document.createElement("span");
    chip.className = "stage-chip";
    chip.textContent = "已纠偏";
    title.appendChild(chip);
  }
  if (!inline && ck.anchor && ck.anchor.imageId) {
    const loc = document.createElement("button");
    loc.type = "button";
    loc.className = "anchor-chip";
    loc.textContent = "定位 ↗";
    loc.title = "聚焦图中对应部位";
    loc.onclick = (e) => {
      e.stopPropagation();
      if (api.focusNode) api.focusNode("image", ck.anchor.imageId);
      setTimeout(() => {
        if (ck.status === "review" || ck.status === "fix") {
          api.state.data.openCheckPopoverId = ck.id;
          renderCheckPopover(api);
        } else {
          syncCheckAnchorRing(api, ck);
          api.setLinkFocus({ kind: "check", id: ck.id, color: "#111111" });
        }
      }, 40);
    };
    title.appendChild(loc);
  }

  // Dual-archetype status control:
  // - Choice card: clean "确认" / "✓ 已确认" chip (no awkward "准确/需修正"!)
  // - Statement card: clean "准确 / 需修正" segmented toggle
  if (isChoiceCard) {
    const confirmBtn = document.createElement("button");
    confirmBtn.type = "button";
    confirmBtn.className = "confirm-chip" + (ck.status === "ok" ? " done" : "");
    confirmBtn.textContent = ck.status === "ok" ? "✓ 已确认" : "确认";
    confirmBtn.onclick = (e) => {
      e.stopPropagation();
      ck.status = (ck.status === "ok" && !inline) ? "review" : "ok";
      if (inline && ck.status === "ok") api.state.data.openCheckPopoverId = null;
      api.refresh();
    };
    top.append(title, confirmBtn);
  } else {
    const seg = document.createElement("div");
    seg.className = "seg-toggle";
    const okB = document.createElement("button");
    okB.type = "button";
    okB.className = "seg-btn ok" + (ck.status === "ok" ? " active" : "");
    okB.textContent = "准确";
    okB.onclick = (e) => {
      e.stopPropagation();
      ck.status = "ok";
      if (inline) api.state.data.openCheckPopoverId = null;
      api.refresh();
    };
    const fixB = document.createElement("button");
    fixB.type = "button";
    fixB.className = "seg-btn fix" + (ck.status === "fix" ? " active" : "");
    fixB.textContent = "纠偏/补充";
    fixB.onclick = (e) => {
      e.stopPropagation();
      ck.status = "fix";
      api.refresh();
      setTimeout(() => {
        const sel = inline ? `#checkPopover [data-check-input="${ck.id}"]` : `[data-check-input="${ck.id}"]`;
        const el = document.querySelector(sel);
        if (el) el.focus();
      }, 25);
    };
    seg.append(okB, fixB);
    top.append(title, seg);
  }
  card.appendChild(top);

  if (ck.value) {
    const p = document.createElement("p");
    p.className = "check-desc";
    p.textContent = ck.value;
    card.appendChild(p);
  }

  if (isChoiceCard) {
    card.appendChild(OVMUI.createPillChoices({
      choices: ck.choices,
      value: ck.selectedChoice,
      onChange: (ch) => {
        ck.selectedChoice = ch;
        ck.status = "ok";
        if (inline) api.state.data.openCheckPopoverId = null;
        api.refresh();
      }
    }));
  }

  // Auto-growing multi-line textarea so long 3D/design clarifications are never truncated!
  const showInput = isChoiceCard || inline || ck.status === "review" || ck.status === "fix" || Boolean(ck.correction.trim());
  if (showInput) {
    const ta = document.createElement("textarea");
    ta.className = "soft-input auto-textarea";
    ta.rows = 2;
    ta.dataset.checkInput = ck.id;
    ta.placeholder = isChoiceCard ? "补充说明或其他想法（直接输入，可选）" : "如有偏差，直接写出正确理解或补充细节…";
    ta.value = ck.correction;
    const autoSize = () => {
      ta.style.height = "auto";
      ta.style.height = Math.min(180, Math.max(46, ta.scrollHeight)) + "px";
    };
    ta.oninput = (e) => {
      ck.correction = e.target.value;
      autoSize();
      if (!isChoiceCard && ck.correction.trim()) ck.status = "fix";
      updatePendingHud(api);
      if (api.schedulePersist) api.schedulePersist();
    };
    ta.onchange = () => {
      if (isChoiceCard && ck.correction.trim() && ck.status === "review") ck.status = "ok";
      if (!inline) api.refresh();
    };
    ta.onkeydown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && inline) {
        e.preventDefault();
        if (isChoiceCard) ck.status = "ok";
        api.state.data.openCheckPopoverId = null;
        api.refresh();
      }
    };
    card.appendChild(ta);
    requestAnimationFrame(autoSize);
  }

  // Footer quick actions when opened inline on canvas
  if (inline) {
    const foot = document.createElement("div");
    foot.className = "check-pop-foot";
    const others = getPendingChecks(api).filter(c => c.id !== ck.id);
    if (others.length) {
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "ghost-pill";
      nextBtn.textContent = "确认并看下一项 →";
      nextBtn.onclick = (e) => {
        e.stopPropagation();
        if (ck.status === "review") ck.status = "ok";
        api.refresh();
        jumpToNextPendingCheck(api, ck.id);
      };
      foot.appendChild(nextBtn);
    }
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "ghost-pill";
    closeBtn.textContent = "收起";
    closeBtn.onclick = (e) => {
      e.stopPropagation();
      api.state.data.openCheckPopoverId = null;
      renderCheckPopover(api);
    };
    foot.appendChild(closeBtn);
    card.appendChild(foot);
  }

  return card;
}

function renderCheckPopover(api) {
  const pop = document.getElementById("checkPopover");
  const stage = document.getElementById("stageCard");
  if (!pop || !stage) return;

  const lockedId = api.state.data.openCheckPopoverId;
  const targetId = lockedId || api.state.data.previewCheckPopoverId;
  if (!targetId) {
    pop.style.display = "none";
    pop.removeAttribute("data-popover-check-id");
    pop.innerHTML = "";
    return;
  }

  const ck = api.state.data.checks.find(c => c.id === targetId);
  if (!ck || !ck.anchor || !isCheckPending(ck)) {
    api.state.data.openCheckPopoverId = null;
    api.state.data.previewCheckPopoverId = null;
    pop.style.display = "none";
    pop.removeAttribute("data-popover-check-id");
    pop.innerHTML = "";
    return;
  }

  const pinEl = document.querySelector(`[data-check-pin-id="${ck.id}"]`);
  if (!pinEl) {
    pop.style.display = "none";
    return;
  }

  const pr = pinEl.getBoundingClientRect();
  const sr = stage.getBoundingClientRect();
  const px = pr.left + pr.width / 2 - sr.left;
  const py = pr.top + pr.height / 2 - sr.top;

  // Hide if pin is panned outside visible stage
  if (px < 0 || px > sr.width || py < 0 || py > sr.height) {
    pop.style.display = "none";
    return;
  }

  const isPreviewOnly = !lockedId;
  pop.className = "check-popover" + (isPreviewOnly ? " preview-only" : " locked");
  pop.dataset.popoverCheckId = ck.id;
  pop.innerHTML = "";

  if (isPreviewOnly) {
    const head = document.createElement("div");
    head.className = "check-preview-head";
    head.innerHTML = `<span class="check-preview-title">${api.escapeHtml(ck.title)}</span><span class="stage-chip ${ck.status === "fix" ? "danger-chip" : "amber"}">${ck.status === "fix" ? "需修正" : "待核实"}</span>`;
    pop.appendChild(head);
    if (ck.value) {
      const desc = document.createElement("div");
      desc.className = "check-preview-desc";
      desc.textContent = ck.value;
      pop.appendChild(desc);
    }
    const hint = document.createElement("div");
    hint.className = "check-preview-hint";
    hint.textContent = "点击圆标直接就地确认或补充";
    pop.appendChild(hint);
  } else {
    pop.appendChild(buildCheckCardDom(ck, api, { inline: true }));
  }

  pop.style.display = "block";
  pop.style.visibility = "hidden";
  const bw = pop.offsetWidth;
  const bh = pop.offsetHeight;
  const minX = stage.classList.contains("ruler-open") ? 84 : 12;
  const maxX = sr.width - bw - 12;
  const maxY = sr.height - bh - 74;

  // Prefer placing to the right of pin with crisp clearance (no overlap with pin glow); flip left if crowded
  const pinGap = 24;
  let left = (px + pinGap + bw <= sr.width - 12) ? (px + pinGap) : (px - pinGap - bw);
  let top = py - bh / 2;
  left = Math.max(minX, Math.min(maxX, left));
  top = Math.max(12, Math.min(maxY, top));

  pop.style.left = Math.round(left) + "px";
  pop.style.top = Math.round(top) + "px";
  pop.style.visibility = "visible";
  api.emit("link");
}

// Zero-flicker lightweight DOM update for hovered/located check anchor ring (works for already-confirmed "ok" checks too!)
function syncCheckAnchorRing(api, ck) {
  document.querySelectorAll(".anchor-ring[data-hover-ring]").forEach(el => el.remove());
  if (!ck || !ck.anchor) return;
  const ov = document.querySelector(`[data-image-overlay-id="${ck.anchor.imageId}"]`);
  if (!ov) return;
  const ring = document.createElement("div");
  ring.className = "anchor-ring";
  ring.dataset.hoverRing = "1";
  ring.dataset.linkPin = "check:" + ck.id;
  ring.style.left = (api.clamp01(ck.anchor.x) * 100) + "%";
  ring.style.top = (api.clamp01(ck.anchor.y) * 100) + "%";
  ov.appendChild(ring);
}
