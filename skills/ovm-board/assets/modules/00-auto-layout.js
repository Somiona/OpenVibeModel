/* Module 00b · 3-Band Barycenter + 1D PAV Cluster-Packing Auto-Layout Engine
 * - Middle Band: Central Z=0 Ground Rail images left-to-right (feet locked at Z=0)
 * - Upper Band: Free-zone items linked to upper body (anchor y < 0.5) + unlinked detail images
 * - Lower Band: Free-zone items linked to lower body (anchor y >= 0.5) + unlinked Markdown cards
 * - Multi-link nodes take the exact barycenter of all target X coordinates (minimizes total wire length & crossings)
 * - Overlapping nodes in a band are merged via Pool-Adjacent-Violators (PAV) cluster packing (minimum squared displacement)
 */
OVMBoard.registerModule({
  id: "auto-layout",
  order: 0.2,
  init(api) {
    api.autoLayout = ({ force = false } = {}) => runAutoLayout(api, force);

    api.registerContextAction({
      id: "ctx-auto-layout",
      label: "自动排布",
      group: "layout",
      priority: 45,
      when: ({ items }) => items.length >= 2,
      run: () => {
        api.autoLayout({ force: true });
        api.emit("viewport");
        if (api.fitAll) api.fitAll();
        api.showToast("已按连线重心自动排布");
      }
    });
  }
});

function runAutoLayout(api, force) {
  const { state } = api;
  const RAIL_H = 420, RAIL_GAP = 48;
  const FREE_H = 225, BAND_GAP = 28, VERTICAL_PAD = 72;

  // 1. Ensure intrinsic display sizes for all images & cards
  state.images.forEach(img => {
    const aspect = (img.w && img.h) ? (img.w / img.h) : 1;
    if (img.hDisp == null) img.hDisp = img.onRail ? RAIL_H : FREE_H;
    if (img.wDisp == null) img.wDisp = Math.round(img.hDisp * aspect);
  });
  const cards = state.data.cards || [];
  cards.forEach(c => {
    if (c.wDisp == null) c.wDisp = 280;
    if (c.hDisp == null) c.hDisp = 175;
  });

  // 2. Layout Middle Band (Z=0 Ground Rail) left-to-right
  const railImgs = state.images.filter(i => i.onRail);
  if (force) {
    railImgs.sort((a, b) => (a.wx ?? 0) - (b.wx ?? 0));
  }
  let rx = 0;
  railImgs.forEach(img => {
    if (force || !img.userPositioned || img.wx == null) {
      img.wx = rx;
      img.wy = -img.hDisp;
      if (force) img.userPositioned = false;
    } else if (img.wy == null) {
      img.wy = -img.hDisp;
    }
    rx = Math.max(rx, img.wx + img.wDisp + RAIL_GAP);
  });

  const maxRailH = railImgs.length ? Math.max(...railImgs.map(i => i.hDisp)) : RAIL_H;
  const railSpanMaxX = railImgs.length ? Math.max(...railImgs.map(i => i.wx + i.wDisp)) : 0;

  // 3. Collect Free-Zone nodes needing layout (all free images + all cards)
  const freeNodes = [
    ...state.images.filter(i => !i.onRail).map(obj => ({ kind: "image", id: obj.id, obj, defaultBand: "upper" })),
    ...cards.map(obj => ({ kind: "card", id: obj.id, obj, defaultBand: "lower" }))
  ];
  const needLayout = freeNodes.filter(n => force || !n.obj.userPositioned || n.obj.wx == null || n.obj.wy == null);
  if (!needLayout.length) return;

  const links = state.data.links || [];
  const keyOf = (ref) => `${ref.kind}:${ref.id}`;

  // Build adjacency: nodeKey -> list of { otherRef, selfRef }
  const adj = new Map();
  const addEdge = (a, b) => {
    const ka = keyOf(a);
    if (!adj.has(ka)) adj.set(ka, []);
    adj.get(ka).push({ other: b, self: a });
  };
  links.forEach(l => {
    if (!l.from || !l.to) return;
    addEdge(l.from, l.to);
    addEdge(l.to, l.from);
  });

  // Helper: resolve a node/anchor's current X and normalized Y if already placed
  const placedMap = new Map();
  railImgs.forEach(img => placedMap.set(`image:${img.id}`, { kind: "image", obj: img, isRail: true }));
  freeNodes.forEach(n => {
    if (!needLayout.includes(n) && n.obj.wx != null) {
      placedMap.set(keyOf(n), { kind: n.kind, obj: n.obj, isRail: false });
    }
  });

  // 2-pass barycenter resolution (Pass 1 anchors direct rail links; Pass 2 pulls 2-hop free-node chains)
  const desired = new Map(); // key -> { idealCx, band, linked }
  for (let pass = 0; pass < 2; pass++) {
    needLayout.forEach(n => {
      const k = keyOf(n);
      if (desired.has(k) && desired.get(k).linked) return;
      const edges = adj.get(k) || [];
      const xs = [], ys = [];
      edges.forEach(({ other }) => {
        const ok = keyOf(other);
        const placed = placedMap.get(ok);
        if (placed) {
          const tx = (typeof other.x === "number")
            ? placed.obj.wx + other.x * placed.obj.wDisp
            : placed.obj.wx + placed.obj.wDisp / 2;
          xs.push(tx);
          if (placed.isRail && typeof other.y === "number") ys.push(other.y);
        } else if (pass === 1 && desired.has(ok) && desired.get(ok).linked) {
          xs.push(desired.get(ok).idealCx);
          ys.push(desired.get(ok).band === "upper" ? 0.25 : 0.75);
        }
      });
      if (xs.length) {
        const idealCx = xs.reduce((a, b) => a + b, 0) / xs.length;
        const band = ys.length
          ? ((ys.reduce((a, b) => a + b, 0) / ys.length) < 0.5 ? "upper" : "lower")
          : n.defaultBand;
        desired.set(k, { idealCx, band, linked: true });
      }
    });
  }

  // Partition into upper & lower bands, separating linked vs unlinked
  const bands = { upper: { linked: [], unlinked: [] }, lower: { linked: [], unlinked: [] } };
  needLayout.forEach(n => {
    const info = desired.get(keyOf(n));
    if (info && info.linked) {
      bands[info.band].linked.push({ node: n, idealCx: info.idealCx, w: n.obj.wDisp });
    } else {
      bands[n.defaultBand].unlinked.push({ node: n, w: n.obj.wDisp });
    }
  });

  // Pack each band via exact 1D Pool-Adjacent-Violators (PAV) cluster packing
  ["upper", "lower"].forEach(bandName => {
    const linked = bands[bandName].linked.sort((a, b) => a.idealCx - b.idealCx);
    const clusters = [];

    linked.forEach(item => {
      clusters.push({
        items: [item],
        sumIdeal: item.idealCx,
        totalW: item.w,
        left: item.idealCx - item.w / 2,
        right: item.idealCx + item.w / 2
      });
      // Merge overlapping adjacent clusters symmetrically around their combined barycenter
      while (clusters.length >= 2) {
        const cur = clusters[clusters.length - 1];
        const prev = clusters[clusters.length - 2];
        if (prev.right + BAND_GAP <= cur.left) break;
        clusters.pop();
        prev.items.push(...cur.items);
        prev.sumIdeal += cur.sumIdeal;
        prev.totalW += BAND_GAP + cur.totalW;
        const center = prev.sumIdeal / prev.items.length;
        prev.left = center - prev.totalW / 2;
        prev.right = center + prev.totalW / 2;
      }
    });

    let maxRight = 0;
    clusters.forEach(cl => {
      let x = cl.left;
      cl.items.forEach(it => {
        it.node.obj.wx = Math.round(x);
        it.node.obj.wy = bandName === "upper"
          ? -(maxRailH + VERTICAL_PAD + it.node.obj.hDisp)
          : VERTICAL_PAD - 16;
        if (force) it.node.obj.userPositioned = false;
        x += it.w + BAND_GAP;
      });
      maxRight = Math.max(maxRight, cl.right);
    });

    // Place unlinked nodes cleanly after occupied span without overlapping
    let ux = clusters.length ? (maxRight + BAND_GAP + 16) : 0;
    if (!clusters.length && railSpanMaxX > 0 && bands[bandName].unlinked.length) {
      ux = 0;
    }
    bands[bandName].unlinked.forEach(it => {
      it.node.obj.wx = Math.round(ux);
      it.node.obj.wy = bandName === "upper"
        ? -(maxRailH + VERTICAL_PAD + it.node.obj.hDisp)
        : VERTICAL_PAD - 16;
      if (force) it.node.obj.userPositioned = false;
      ux += it.w + BAND_GAP;
    });
  });
}
