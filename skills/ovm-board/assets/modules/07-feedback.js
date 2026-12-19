/* Module 07 · Feedback: aggregates all registered modules, renders submit modal, live POST / copy / JSON export */
OVMBoard.registerModule({
  id: "feedback",
  order: 99,
  init(api) {
    const modal = document.getElementById("submitModal");
    const openBtn = document.getElementById("btnPrimarySubmit");
    const closeBtn = document.getElementById("btnCloseModal");
    const liveBtn = document.getElementById("btnConfirmLive");
    const copyBtn = document.getElementById("btnConfirmCopy");
    const jsonBtn = document.getElementById("btnExportJson");
    const noteEl = document.getElementById("globalNote");

    function collectAll() {
      const sections = [];
      const payload = { title: api.state.title, stage: api.state.stage };
      api.getModules().forEach(m => {
        if (typeof m.collectFeedback !== "function") return;
        const res = m.collectFeedback(api);
        if (!res) return;
        sections.push(res);
        payload[res.key] = res.data;
      });
      const globalNote = noteEl.value.trim();
      payload.globalNote = globalNote;

      const mdLines = [`## OVM 看板确认反馈 · ${api.state.title}（${api.state.stage}）`];
      sections.forEach(s => { if (s.markdown) mdLines.push("\n" + s.markdown); });
      if (globalNote) mdLines.push(`\n### 补充说明\n${globalNote}`);

      return {
        summaryList: sections.map(s => s.summary).filter(Boolean),
        markdown: mdLines.join("\n"),
        payload
      };
    }

    function syncPreview() {
      const { summaryList, markdown } = collectAll();
      document.getElementById("modalSummary").textContent = summaryList.length
        ? summaryList.join(" · ")
        : "所有项目将按当前默认状态确认。";
      document.getElementById("feedbackPreview").textContent = markdown;
    }

    function openModal() {
      syncPreview();
      const tag = document.getElementById("modalModeTag");
      if (api.state.liveSave) {
        tag.textContent = "直连模式 · 提交自动落盘";
        tag.className = "stage-chip mint";
        liveBtn.style.display = "inline-flex";
        copyBtn.style.flex = "0 0 auto";
        copyBtn.classList.remove("pill-cta");
        copyBtn.classList.add("ghost-pill");
        copyBtn.textContent = "复制";
      } else {
        tag.textContent = "静态单文件模式";
        tag.className = "stage-chip";
        liveBtn.style.display = "none";
        copyBtn.style.flex = "1";
        copyBtn.classList.add("pill-cta");
        copyBtn.classList.remove("ghost-pill");
        copyBtn.textContent = "一键复制反馈给 Agent";
      }
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    }

    function closeModal() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }

    openBtn.onclick = openModal;
    const changeBtn = document.getElementById("changeCounter");
    if (changeBtn) changeBtn.onclick = openModal;
    closeBtn.onclick = closeModal;
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
    noteEl.oninput = syncPreview;

    copyBtn.onclick = async () => {
      const { markdown } = collectAll();
      try {
        await navigator.clipboard.writeText(markdown);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = markdown; document.body.appendChild(ta); ta.select();
        document.execCommand("copy"); ta.remove();
      }
      api.showToast("已复制结构化反馈，直接粘贴回对话即可");
      closeModal();
    };

    jsonBtn.onclick = () => {
      const { payload } = collectAll();
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "board-feedback.json";
      a.click();
      api.showToast("已导出 board-feedback.json");
    };

    const reloadBtn = document.getElementById("reloadNoticeBtn");
    const initialWsSha = api.state.raw && api.state.raw.workspaceSha256 ? String(api.state.raw.workspaceSha256) : "";
    if (api.state.liveSave && initialWsSha && reloadBtn) {
      let pollBusy = false;
      const pollVersion = async () => {
        if (pollBusy || api.state.submitted || document.visibilityState === "hidden") return;
        pollBusy = true;
        try {
          const res = await fetch("/api/version", { cache: "no-store" });
          if (res.ok) {
            const info = await res.json();
            if (info && info.workspaceSha256 && info.workspaceSha256 !== initialWsSha) {
              const stageTxt = info.stage ? `（${info.stage}）` : "";
              reloadBtn.textContent = "↻ 有新补丁 · 刷新";
              reloadBtn.title = `画板工作区已在磁盘更新${stageTxt}，点击刷新加载最新图与核对项`;
              reloadBtn.style.display = "inline-flex";
            }
          }
        } catch (_) {
          /* ignore transient poll error */
        } finally {
          pollBusy = false;
        }
      };
      setInterval(pollVersion, 8000);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") pollVersion();
      });
      reloadBtn.onclick = async () => {
        if (typeof api.flushDirtyFileCards === "function") {
          const flushRes = await api.flushDirtyFileCards();
          if (!flushRes.ok && flushRes.conflicts && flushRes.conflicts.length) {
            const names = flushRes.conflicts.map(c => c.filePath || c.title).join("、");
            api.showToast(`存在文档冲突（${names}），请先处理冲突卡片再刷新`);
            return;
          }
        }
        window.location.reload();
      };
    }

    liveBtn.onclick = async () => {
      liveBtn.disabled = true;
      if (typeof api.flushDirtyFileCards === "function") {
        const flushRes = await api.flushDirtyFileCards();
        if (!flushRes.ok && flushRes.conflicts && flushRes.conflicts.length) {
          liveBtn.disabled = false;
          closeModal();
          const names = flushRes.conflicts.map(c => c.filePath || c.title).join("、");
          api.showToast(`存在磁盘冲突（${names}），请先在卡片上选择「重新加载」或「覆盖写入」后再提交`);
          return;
        }
      }
      const { markdown, payload } = collectAll();
      const sketchExports = typeof api.buildSketchExports === "function" ? api.buildSketchExports() : [];
      const workspaceState = buildWorkspaceState(api);
      try {
        const resp = await fetch("/api/save", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ markdown, payload, sketchExports, workspaceState })
        });
        if (!resp.ok) throw new Error(await resp.text());
        api.state.submitted = true;
        openBtn.textContent = "✓ 已提交给 Agent";
        openBtn.classList.add("mint-cta");
        closeModal();
        api.showToast("已提交并写入本地反馈文件，可以切回对话继续！");
      } catch (err) {
        liveBtn.disabled = false;
        api.showToast("直连提交失败，请点「复制」粘贴回对话：" + err.message);
      }
    };
  }
});

function buildWorkspaceState(api) {
  const { state } = api;
  const d = state.data;
  return {
    images: state.images.map(im => {
      const out = {
        id: im.id,
        label: im.label,
        path: im.path,
        rail: Boolean(im.onRail),
        wx: typeof im.wx === "number" ? Math.round(im.wx) : undefined,
        wy: typeof im.wy === "number" ? Math.round(im.wy) : undefined,
        wDisp: typeof im.wDisp === "number" ? Math.round(im.wDisp) : undefined,
        hDisp: typeof im.hDisp === "number" ? Math.round(im.hDisp) : undefined,
        rot: im.rot || 0
      };
      if (im.sha256) out.sha256 = im.sha256;
      if (im.dropped) out.dropped = true;
      return out;
    }),
    zones: (d.zones || []).map(z => ({
      id: z.id, title: z.title,
      wx: Math.round(z.wx || 0), wy: Math.round(z.wy || 0),
      wDisp: Math.round(z.wDisp || 420), hDisp: Math.round(z.hDisp || 300)
    })),
    cards: (d.cards || []).map(c => {
      const out = {
        id: c.id, title: c.title, markdown: c.markdown || "",
        wx: Math.round(c.wx || 0), wy: Math.round(c.wy || 0),
        wDisp: Math.round(c.wDisp || 280), hDisp: Math.round(c.hDisp || 175)
      };
      if (c.filePath) out.filePath = c.filePath;
      return out;
    }),
    links: (d.links || []).map(l => ({
      id: l.id, from: { ...l.from }, to: { ...l.to }, label: l.label || ""
    })),
    swatches: (d.swatches || []).map(s => ({
      id: s.id, name: s.name, group: s.group, hex: s.hex,
      imageId: s.imageId, x: s.x, y: s.y, note: s.note || ""
    })),
    swatchGroups: Array.isArray(d.swatchGroups) ? [...d.swatchGroups] : [],
    checks: (d.checks || []).map(c => {
      const out = {
        id: c.id, title: c.title, description: c.description,
        status: c.status, choices: c.choices || [],
        selectedChoice: c.selectedChoice || "", correction: c.correction || ""
      };
      if (c.anchor) out.anchor = { ...c.anchor };
      return out;
    })
  };
}
