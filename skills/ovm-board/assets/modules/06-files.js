/* Module 06 · Dynamic Interactive Project Asset Browser
 * - Zero hard-coded folder waterfall: dynamically derives top-level directory filter chips from GET /api/files
 *   (e.g. design / model / export / textures / rig — whatever folders actually exist in the project!)
 * - Offline graceful fallback builds folder chips from raw.files + images currently on the board
 * - Direct canvas linkage: click on-board images to locate/focus; drag or click "+ 贴入" to place project images;
 *   pin .md/.json files as Markdown cards; click non-image files to copy relative path
 */
const FOLDER_FRIENDLY_LABELS = {
  design: "design · 设计",
  model: "model · 建模",
  export: "export · 导出",
  work: "work · 工作区",
  textures: "textures · 贴图",
  rig: "rig · 绑定"
};

OVMBoard.registerModule({
  id: "files",
  label: "资产库",
  heading: "项目资产库",
  icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
  order: 50,
  init(api) {
    api.state.data.rawFileHints = Array.isArray(api.state.raw.files) ? api.state.raw.files : [];
    api.state.data.liveFiles = null; // populated via GET /api/files in serve mode
    api.state.data.liveTopDirs = null;
    api.state.data.assetFilter = "all";

    api.placeProjectAsset = (asset, worldPt) => placeProjectAssetOnBoard(api, asset, worldPt);

    if (api.state.liveSave) {
      refreshLiveFiles(api, true);
    }
  },
  isVisible(api) {
    return api.state.liveSave || api.state.data.rawFileHints.length > 0 || api.state.images.length > 0;
  },
  getBadge(api) {
    const items = buildAssetList(api);
    return items.length ? items.length : "";
  },
  getSubtitle() { return ""; },
  renderHeaderActions(host, api) {
    if (!api.state.liveSave) return;
    const btn = document.createElement("button");
    btn.className = "ghost-pill";
    btn.textContent = "↻ 刷新目录";
    btn.onclick = () => refreshLiveFiles(api, false);
    host.appendChild(btn);
  },
  renderPanel(body, api) {
    const allAssets = buildAssetList(api);
    const chips = buildDynamicFolderChips(api, allAssets);
    if (api.state.data.assetFilter !== "all" && !chips.some(c => c.id === api.state.data.assetFilter)) {
      api.state.data.assetFilter = "all";
    }
    const activeFilter = api.state.data.assetFilter;

    // 1. Dynamic Top-Level Folder Filter Chips
    const filterBar = document.createElement("div");
    filterBar.className = "asset-filter-bar";
    chips.forEach(ch => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSelected = activeFilter === ch.id;
      btn.className = "filter-chip" + (isSelected ? " active" : "");
      const txt = document.createElement("span");
      txt.textContent = ch.label;
      btn.appendChild(txt);
      btn.onclick = () => {
        api.state.data.assetFilter = (activeFilter === ch.id && ch.id !== "all") ? "all" : ch.id;
        api.refresh();
      };
      filterBar.appendChild(btn);
    });
    body.appendChild(filterBar);

    // 2. Filtered Interactive Asset List
    const visible = activeFilter === "all"
      ? allAssets
      : allAssets.filter(a => (a.topDir || ".") === activeFilter);

    if (!visible.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = activeFilter === "all"
        ? "当前项目目录暂无资产文件"
        : `${activeFilter === "." ? "根目录" : activeFilter + "/"} 暂无文件`;
      body.appendChild(empty);
      return;
    }

    visible.forEach(asset => {
      const boardImg = findBoardImageForAsset(api, asset);
      const isImg = asset.kind === "image";
      const isMd = asset.kind === "markdown";

      const row = document.createElement("div");
      row.className = "asset-row" + (boardImg ? " on-board" : "");

      // Allow dragging project images directly from the Asset Browser onto the infinite canvas!
      if (isImg && !boardImg && api.state.liveSave) {
        row.draggable = true;
        row.title = "拖拽到左侧画板，或点右侧「+ 贴入」";
        row.addEventListener("dragstart", (e) => {
          e.dataTransfer.setData("application/x-ovm-asset", JSON.stringify(asset));
          e.dataTransfer.effectAllowed = "copy";
        });
      }

      const thumb = document.createElement("div");
      thumb.className = "asset-thumb";
      if (boardImg && boardImg.src) {
        const im = document.createElement("img");
        im.src = boardImg.src;
        thumb.appendChild(im);
      } else if (isImg && api.state.liveSave && !asset.isDir) {
        const im = document.createElement("img");
        im.src = `/api/file?path=${encodeURIComponent(asset.path)}`;
        im.loading = "lazy";
        thumb.appendChild(im);
      } else {
        thumb.textContent = asset.isDir ? "📁" : (isMd ? "📝" : (isImg ? "🖼" : "📦"));
      }

      const info = document.createElement("div");
      info.className = "asset-info";
      const pathEl = document.createElement("div");
      pathEl.className = "file-path";
      pathEl.textContent = asset.path;
      const meta = document.createElement("div");
      meta.className = "file-desc";
      const parts = [];
      if (asset.desc) parts.push(asset.desc);
      if (asset.size) parts.push(fmtBytes(asset.size));
      if (boardImg) parts.push(boardImg.onRail ? "基准轨 Z=0" : "自由区");
      meta.textContent = parts.join(" · ") || (asset.isDir ? "项目目录" : "点击复制相对路径");
      info.append(pathEl, meta);

      const act = document.createElement("button");
      act.type = "button";
      act.className = "ghost-pill asset-act";

      if (boardImg) {
        act.textContent = "定位";
        act.title = "在画板上聚焦并选中该图";
        const go = (e) => {
          if (e) e.stopPropagation();
          if (api.focusNode) api.focusNode("image", boardImg.id);
        };
        act.onclick = go;
        row.onclick = go;
      } else if (isImg && api.state.liveSave && !asset.isDir) {
        act.textContent = "+ 贴入";
        act.title = "贴入画板（复用项目原文件，不重复拷贝）";
        const place = (e) => {
          if (e) e.stopPropagation();
          placeProjectAssetOnBoard(api, asset, null);
        };
        act.onclick = place;
        row.onclick = place;
      } else if (isMd && api.state.liveSave && !asset.isDir) {
        act.textContent = "贴便签";
        act.title = "读取内容并贴为画板 Markdown 便签";
        const pinMd = (e) => {
          if (e) e.stopPropagation();
          placeProjectAssetOnBoard(api, asset, null);
        };
        act.onclick = pinMd;
        row.onclick = pinMd;
      } else {
        act.textContent = "复制路径";
        const copyPath = (e) => {
          if (e) e.stopPropagation();
          copyText(asset.path);
          api.showToast(`已复制路径：${asset.path}`);
        };
        act.onclick = copyPath;
        row.onclick = copyPath;
      }

      row.append(thumb, info, act);
      body.appendChild(row);
    });
  }
});

async function refreshLiveFiles(api, silent) {
  try {
    const resp = await fetch("/api/files");
    if (!resp.ok) return;
    const data = await resp.json();
    api.state.data.liveFiles = Array.isArray(data.files) ? data.files : [];
    api.state.data.liveTopDirs = Array.isArray(data.topDirs) ? data.topDirs : null;
    api.refresh();
    if (!silent) api.showToast(`已扫描项目目录（共 ${api.state.data.liveFiles.length} 个文件）`);
  } catch {
    // Ignore when offline
  }
}

function buildDynamicFolderChips(api, allAssets) {
  const dirs = [];
  const seen = new Set();
  const pushDir = (d) => {
    if (!d || seen.has(d)) return;
    seen.add(d);
    dirs.push(d);
  };
  if (Array.isArray(api.state.data.liveTopDirs)) {
    api.state.data.liveTopDirs.forEach(pushDir);
  }
  const preferred = ["design", "model", "export", "work"];
  const assetDirs = new Set();
  let hasRoot = false;
  allAssets.forEach(a => {
    const td = a.topDir || inferTopDir(a.path);
    if (td === ".") hasRoot = true;
    else assetDirs.add(td);
  });
  preferred.forEach(d => { if (assetDirs.has(d)) pushDir(d); });
  [...assetDirs].sort().forEach(pushDir);

  const chips = [{ id: "all", label: "全部" }];
  dirs.forEach(d => {
    chips.push({ id: d, label: FOLDER_FRIENDLY_LABELS[d] || d });
  });
  if (hasRoot) chips.push({ id: ".", label: "根目录" });
  return chips;
}

function buildAssetList(api) {
  const hintMap = new Map();
  (api.state.data.rawFileHints || []).forEach(h => {
    if (h && h.path) hintMap.set(normalizeRelPath(h.path), h.desc || "");
  });

  if (Array.isArray(api.state.data.liveFiles)) {
    return api.state.data.liveFiles.map(f => ({
      ...f,
      topDir: f.topDir || inferTopDir(f.path),
      isDir: false,
      desc: hintMap.get(normalizeRelPath(f.path)) || ""
    }));
  }

  // Offline / static fallback: combine raw.files with images currently on board
  const seen = new Set();
  const out = [];
  (api.state.data.rawFileHints || []).forEach(f => {
    const p = f.path || "";
    if (!p) return;
    const norm = normalizeRelPath(p);
    seen.add(norm);
    const isDir = p.endsWith("/");
    out.push({
      path: p,
      name: p.split("/").filter(Boolean).pop() || p,
      topDir: inferTopDir(p),
      kind: isDir ? "dir" : inferFileKind(p),
      isDir,
      size: 0,
      desc: f.desc || ""
    });
  });
  api.state.images.forEach(img => {
    const p = normalizeRelPath(img.path || img.label);
    if (!p || seen.has(p)) return;
    seen.add(p);
    out.push({
      path: img.path || img.label,
      name: img.label,
      topDir: inferTopDir(img.path || ""),
      kind: "image",
      isDir: false,
      size: 0,
      desc: img.label
    });
  });
  return out;
}

function findBoardImageForAsset(api, asset) {
  if (asset.isDir) return null;
  const target = normalizeRelPath(asset.path);
  return api.state.images.find(im => {
    const imNorm = normalizeRelPath(im.path || "");
    return imNorm && (imNorm === target || imNorm.endsWith("/" + target) || target.endsWith("/" + imNorm));
  }) || null;
}

async function placeProjectAssetOnBoard(api, asset, worldPt) {
  if (!asset || !asset.path) return;
  const url = `/api/file?path=${encodeURIComponent(asset.path)}`;
  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error("读取文件失败");
    if (asset.kind === "markdown") {
      const text = await resp.text();
      const sha = resp.headers.get("X-File-Sha256") || "";
      const area = document.getElementById("canvasArea");
      const r = area.getBoundingClientRect();
      const pt = worldPt || api.screenToWorld(r.left + r.width / 2, r.top + r.height * 0.72);
      const truncated = text.length > 128000;
      const bodyText = truncated ? text.slice(0, 128000) : text;
      const card = {
        id: "card_file_" + Date.now(),
        title: asset.name || asset.path,
        filePath: asset.path,
        markdown: bodyText,
        baseSha256: sha,
        lastSavedMarkdown: bodyText,
        readOnlyTruncated: truncated,
        dirty: false,
        saveState: truncated ? "readonly" : "clean",
        conflictDiskMarkdown: "",
        conflictDiskSha256: "",
        wx: Math.round(pt.wx - 150),
        wy: Math.round(pt.wy - 80),
        wDisp: 310,
        hDisp: 210,
        userPositioned: true,
        editing: false,
        userCreated: true,
        modified: false
      };
      api.state.data.cards.push(card);
      api.setSelection([{ kind: "card", id: card.id }]);
      api.refresh();
      api.showToast(`已将「${asset.name}」贴为画板文档卡片（自动同步磁盘）`);
      return;
    }

    if (asset.kind === "image") {
      const blob = await resp.blob();
      const sha = await api.sha256Hex(await blob.arrayBuffer());
      const dataUri = await new Promise((resolve, reject) => {
        const fr = new FileReader();
        fr.onload = () => resolve(fr.result);
        fr.onerror = reject;
        fr.readAsDataURL(blob);
      });
      const area = document.getElementById("canvasArea");
      const r = area.getBoundingClientRect();
      const pt = worldPt || api.screenToWorld(r.left + r.width / 2, r.top + r.height * 0.48);
      const snapToRail = Math.abs(pt.wy) < 110;
      const newImg = {
        id: "asset_" + Date.now(),
        label: (asset.name || asset.path).replace(/\.[^.]+$/, ""),
        path: asset.path,
        sha256: sha || "",
        src: dataUri,
        onRail: snapToRail,
        wx: Math.round(pt.wx - 140),
        wy: snapToRail ? -420 : Math.round(pt.wy - 120),
        wDisp: null,
        hDisp: snapToRail ? 420 : 240,
        userPositioned: true,
        dropped: true,
        reusedExisting: true,
        w: 0, h: 0, canvas: null, ctx: null
      };
      api.state.images.push(newImg);
      api.loadImageAsset(newImg, () => {
        const aspect = (newImg.w && newImg.h) ? (newImg.w / newImg.h) : 1;
        newImg.wDisp = Math.round(newImg.hDisp * aspect);
        if (newImg.onRail) newImg.wy = -newImg.hDisp;
        api.setSelection([{ kind: "image", id: newImg.id }]);
        api.refresh();
        api.showToast(`已贴入项目图片「${newImg.label}」（复用原文件）`);
      });
    }
  } catch (err) {
    api.showToast("贴入失败：" + err.message);
  }
}

function normalizeRelPath(p) {
  return String(p || "").replace(/^(\.\.\/|\.\/)+/, "").replace(/\\/g, "/");
}

function inferTopDir(p) {
  const s = normalizeRelPath(p).replace(/\/+$/, "");
  if (!s) return ".";
  const parts = s.split("/").filter(Boolean);
  if (p.endsWith("/")) return parts[0] || ".";
  return parts.length > 1 ? parts[0] : ".";
}

function inferFileKind(p) {
  const ext = (String(p).toLowerCase().match(/\.[a-z0-9]+$/) || [""])[0];
  if ([".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp", ".svg"].includes(ext)) return "image";
  if ([".md", ".txt", ".json"].includes(ext)) return "markdown";
  return "file";
}

function fmtBytes(b) {
  if (b < 1024) return b + " B";
  if (b < 1024 * 1024) return (b / 1024).toFixed(1) + " KB";
  return (b / (1024 * 1024)).toFixed(1) + " MB";
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
    return;
  }
  const ta = document.createElement("textarea");
  ta.value = text; document.body.appendChild(ta); ta.select();
  document.execCommand("copy"); ta.remove();
}
