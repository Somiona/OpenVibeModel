/* Module 08 · Global Undo/Redo (Cmd/Ctrl+Z & Cmd/Ctrl+Shift+Z) + localStorage Auto-Save Draft
 * - Runs at order 90 (after all data modules initialize) to hydrate any saved draft cleanly before first render
 * - Captures lightweight deduplicated snapshots (never stores multi-MB baked base64 images!)
 * - Protects all edits (checks, swatches, groups, annotations, sketches, cards, links, transforms, guides, camera)
 *   across accidental browser refreshes!
 */
OVMBoard.registerModule({
  id: "history",
  order: 90,
  init(api) {
    const storageKey = makeBoardStorageKey(api.state.raw);
    const undoStack = [];
    const redoStack = [];
    const MAX_STACK = 60;
    let lastSerialized = null;
    let restoring = false;
    let persistTimer = null;
    let hasDraft = false;

    // 1. Hydrate existing draft from localStorage BEFORE initial render!
    try {
      const savedRaw = window.localStorage.getItem(storageKey);
      if (savedRaw) {
        const saved = JSON.parse(savedRaw);
        if (saved && saved.v === 1) {
          applySnapshot(api, saved, { restoreCamera: true });
          hasDraft = true;
          api.state._restoredFromDraft = true;
          setTimeout(() => api.showToast("已自动恢复上次编辑进度"), 380);
        }
      }
    } catch { /* ignore storage restrictions */ }

    function capture(pushUndo = true) {
      if (restoring) return;
      const snap = takeSnapshot(api);
      const str = JSON.stringify(snap);
      if (str === lastSerialized) return;
      if (pushUndo && lastSerialized !== null) {
        undoStack.push(lastSerialized);
        if (undoStack.length > MAX_STACK) undoStack.shift();
        redoStack.length = 0;
      }
      lastSerialized = str;
      schedulePersist(snap);
    }

    function persistNow(snapObj) {
      try {
        const payload = snapObj || takeSnapshot(api);
        payload.cam = { ...api.state.cam };
        payload.activeModuleId = api.state.activeModuleId;
        payload.canvasBg = api.state.canvasBg;
        window.localStorage.setItem(storageKey, JSON.stringify(payload));
        hasDraft = true;
      } catch {
        // QuotaExceededError or private mode: ignore silently without disrupting UX
      }
    }

    function schedulePersist(snapObj) {
      clearTimeout(persistTimer);
      persistTimer = setTimeout(() => persistNow(snapObj), 220);
    }

    function undo() {
      if (!undoStack.length) return;
      restoring = true;
      try {
        if (lastSerialized !== null) redoStack.push(lastSerialized);
        const prevStr = undoStack.pop();
        lastSerialized = prevStr;
        const prev = JSON.parse(prevStr);
        applySnapshot(api, prev, { restoreCamera: false });
        persistNow(prev);
        api.refresh();
        api.showToast("已撤销");
      } finally {
        restoring = false;
      }
    }

    function redo() {
      if (!redoStack.length) return;
      restoring = true;
      try {
        if (lastSerialized !== null) undoStack.push(lastSerialized);
        const nextStr = redoStack.pop();
        lastSerialized = nextStr;
        const next = JSON.parse(nextStr);
        applySnapshot(api, next, { restoreCamera: false });
        persistNow(next);
        api.refresh();
        api.showToast("已重做");
      } finally {
        restoring = false;
      }
    }

    function clearLocalDraft() {
      try { window.localStorage.removeItem(storageKey); } catch { /* ignore */ }
      hasDraft = false;
      window.location.reload();
    }

    api.undo = undo;
    api.redo = redo;
    api.canUndo = () => undoStack.length > 0;
    api.canRedo = () => redoStack.length > 0;
    api.hasLocalDraft = () => hasDraft;
    api.clearLocalDraft = clearLocalDraft;
    api.schedulePersist = () => schedulePersist();

    // Seed baseline snapshot once images & initial layout are ready
    api.onChange((reason) => {
      if (restoring) return;
      if (reason === "ready") {
        lastSerialized = JSON.stringify(takeSnapshot(api));
        return;
      }
      if (reason === "camera") {
        if (hasDraft) schedulePersist();
        return;
      }
      if (reason === "link" || reason === "selection") return;
      capture(true);
    });

    window.addEventListener("beforeunload", () => {
      if (hasDraft || undoStack.length > 0) persistNow();
    });

    // Global Single-Canonical Undo / Redo shortcuts (preserves native undo inside <input>/<textarea>!)
    window.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
      if (!(e.metaKey || e.ctrlKey)) return;
      if (e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      }
    });
  }
});

function makeBoardStorageKey(raw) {
  const sig = [
    raw.title || "",
    raw.stage || "",
    ...(raw.images || []).map(i => `${i.id || ""}:${i.path || i.label || ""}`)
  ].join("|");
  // Simple deterministic FNV-1a 32-bit hash (zero deps, short clean key)
  let h = 2166136261;
  for (let i = 0; i < sig.length; i++) {
    h ^= sig.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return "ovm_board_draft_v1:" + (h >>> 0).toString(36);
}

function takeSnapshot(api) {
  const { state } = api;
  const d = state.data;
  return {
    v: 1,
    imagesLayout: state.images.map(im => ({
      id: im.id, onRail: Boolean(im.onRail),
      wx: im.wx, wy: im.wy, wDisp: im.wDisp, hDisp: im.hDisp,
      rot: im.rot || 0, userPositioned: Boolean(im.userPositioned)
    })),
    addedImages: state.liveSave
      ? state.images.filter(im => im.dropped && im.path).map(im => ({
          id: im.id, label: im.label, path: im.path, sha256: im.sha256 || "", onRail: Boolean(im.onRail),
          wx: im.wx, wy: im.wy, wDisp: im.wDisp, hDisp: im.hDisp,
          rot: im.rot || 0, reusedExisting: Boolean(im.reusedExisting)
        }))
      : [],
    zones: (d.zones || []).map(z => ({ ...z })),
    swatches: (d.swatches || []).map(s => ({ ...s })),
    swatchGroups: Array.isArray(d.swatchGroups) ? [...d.swatchGroups] : [],
    checks: (d.checks || []).map(c => ({
      id: c.id, status: c.status, selectedChoice: c.selectedChoice, correction: c.correction
    })),
    annotations: (d.annotations || []).map(a => ({ ...a })),
    sketches: (d.sketches || []).map(s => ({
      id: s.id, imageId: s.imageId, color: s.color,
      points: s.points.map(p => [p[0], p[1]])
    })),
    cards: (d.cards || []).map(c => ({ ...c, editing: false })),
    links: (d.links || []).map(l => ({
      id: l.id, from: { ...l.from }, to: { ...l.to }, label: l.label, modified: Boolean(l.modified)
    })),
    guidePreset: d.guidePreset ?? "core5",
    railGuidesDirty: Boolean(d.railGuidesDirty),
    railGuides: (d.railGuides || []).map(g => ({ ...g })),
    freeGuides: JSON.parse(JSON.stringify(d.freeGuides || {})),
    flipped: Boolean(state.flipped),
    grayscale: Boolean(state.grayscale)
  };
}

function applySnapshot(api, snap, { restoreCamera = false } = {}) {
  const { state } = api;
  const d = state.data;

  if (Array.isArray(snap.addedImages) && state.liveSave) {
    snap.addedImages.forEach(ai => {
      if (state.images.some(im => im.id === ai.id)) return;
      const newImg = {
        ...ai, src: `/api/file?path=${encodeURIComponent(ai.path)}`,
        userPositioned: true, dropped: true, w: 0, h: 0, canvas: null, ctx: null
      };
      state.images.push(newImg);
    });
  }

  if (Array.isArray(snap.imagesLayout)) {
    snap.imagesLayout.forEach(savedImg => {
      const target = state.images.find(im => im.id === savedImg.id);
      if (!target) return;
      target.onRail = Boolean(savedImg.onRail);
      if (typeof savedImg.wx === "number") target.wx = savedImg.wx;
      if (typeof savedImg.wy === "number") target.wy = savedImg.wy;
      if (typeof savedImg.wDisp === "number") target.wDisp = savedImg.wDisp;
      if (typeof savedImg.hDisp === "number") target.hDisp = savedImg.hDisp;
      target.rot = typeof savedImg.rot === "number" ? savedImg.rot : 0;
      target.userPositioned = Boolean(savedImg.userPositioned);
    });
  }

  if (Array.isArray(snap.zones)) d.zones = snap.zones.map(z => ({ ...z }));
  if (Array.isArray(snap.swatches)) d.swatches = snap.swatches.map(s => ({ ...s }));
  if (Array.isArray(snap.swatchGroups) && snap.swatchGroups.length) d.swatchGroups = [...snap.swatchGroups];

  if (Array.isArray(snap.checks) && Array.isArray(d.checks)) {
    snap.checks.forEach(sc => {
      const ck = d.checks.find(c => c.id === sc.id);
      if (!ck) return;
      ck.status = sc.status || ck.status;
      ck.selectedChoice = sc.selectedChoice != null ? sc.selectedChoice : ck.selectedChoice;
      ck.correction = typeof sc.correction === "string" ? sc.correction : ck.correction;
    });
  }

  if (Array.isArray(snap.annotations)) d.annotations = snap.annotations.map(a => ({ ...a }));
  if (Array.isArray(snap.sketches)) {
    d.sketches = snap.sketches.map(s => ({
      id: s.id, imageId: s.imageId, color: s.color,
      points: (s.points || []).map(p => [p[0], p[1]])
    }));
  }
  if (Array.isArray(snap.cards)) {
    const freshById = new Map((d.cards || []).map(c => [c.id, c]));
    d.cards = snap.cards.map(sc => {
      const merged = { ...sc, editing: false };
      if (restoreCamera && sc.filePath) {
        const fresh = freshById.get(sc.id);
        if (fresh) {
          if (!sc.dirty) {
            merged.markdown = fresh.markdown;
            merged.lastSavedMarkdown = fresh.markdown;
            merged.baseSha256 = fresh.baseSha256 || "";
            merged.readOnlyTruncated = Boolean(fresh.readOnlyTruncated);
            merged.saveState = fresh.readOnlyTruncated ? "readonly" : "clean";
            merged.conflictDiskMarkdown = "";
            merged.conflictDiskSha256 = "";
          } else if (fresh.baseSha256 && sc.baseSha256 && fresh.baseSha256 !== sc.baseSha256) {
            merged.saveState = "conflict";
            merged.conflictDiskMarkdown = fresh.markdown;
            merged.conflictDiskSha256 = fresh.baseSha256;
          }
        }
      }
      return merged;
    });
  }
  if (Array.isArray(snap.links)) {
    d.links = snap.links.map(l => ({
      id: l.id, from: { ...l.from }, to: { ...l.to }, label: l.label || "", modified: Boolean(l.modified)
    }));
  }

  if (snap.guidePreset !== undefined) d.guidePreset = snap.guidePreset;
  if (typeof snap.railGuidesDirty === "boolean") d.railGuidesDirty = snap.railGuidesDirty;
  if (Array.isArray(snap.railGuides) && snap.railGuides.length) d.railGuides = snap.railGuides.map(g => ({ ...g }));
  if (snap.freeGuides && typeof snap.freeGuides === "object") d.freeGuides = JSON.parse(JSON.stringify(snap.freeGuides));

  if (typeof snap.flipped === "boolean") state.flipped = snap.flipped;
  if (typeof snap.grayscale === "boolean") state.grayscale = snap.grayscale;

  if (restoreCamera) {
    if (snap.cam && typeof snap.cam.scale === "number") state.cam = { ...snap.cam };
    if (snap.activeModuleId) state.activeModuleId = snap.activeModuleId;
    if (snap.canvasBg) state.canvasBg = snap.canvasBg;
  }
}
