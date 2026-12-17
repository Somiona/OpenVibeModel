/* Module 00 · Global SVG Leader Lines: connects hovered/selected sidebar items directly to image pins */
OVMBoard.registerModule({
  id: "leader-lines",
  order: 0,
  init(api) {
    const redraw = () => requestAnimationFrame(() => drawLeader(api));
    api.onChange(redraw);
    window.addEventListener("resize", redraw);
    document.getElementById("panelBody").addEventListener("scroll", redraw, { passive: true });
    document.getElementById("canvasArea").addEventListener("scroll", redraw, { passive: true });
  }
});

function drawLeader(api) {
  const svg = document.getElementById("leaderSvg");
  if (!svg) return;
  svg.innerHTML = "";
  if (api.state.panelCollapsed) return;
  const focus = api.state.linkFocus;
  if (!focus || !focus.id) return;

  const panelEl = document.querySelector(`[data-link-panel="${focus.kind}:${focus.id}"]`);
  const popEl = focus.kind === "check"
    ? document.querySelector(`#checkPopover[data-popover-check-id="${focus.id}"]`)
    : null;
  const popVisible = popEl && popEl.style.display !== "none" && popEl.style.visibility !== "hidden";
  const pinEl = document.querySelector(`[data-link-pin="${focus.kind}:${focus.id}"]`);
  const targetEl = popVisible ? popEl : pinEl;
  if (!panelEl || !targetEl) return;

  const pr = panelEl.getBoundingClientRect();
  const tr = targetEl.getBoundingClientRect();
  const panelBody = document.getElementById("panelBody").getBoundingClientRect();
  const canvasBox = document.getElementById("canvasArea").getBoundingClientRect();

  // Hide leader if either endpoint is scrolled completely out of view
  if (pr.bottom < panelBody.top || pr.top > panelBody.bottom) return;
  if (tr.right < canvasBox.left || tr.left > canvasBox.right || tr.bottom < canvasBox.top || tr.top > canvasBox.bottom) return;

  const x1 = pr.left + 2;
  const y1 = Math.max(panelBody.top + 8, Math.min(panelBody.bottom - 8, pr.top + pr.height / 2));
  const x2 = popVisible ? (tr.right - 1) : (tr.left + tr.width / 2);
  const y2 = tr.top + tr.height / 2;
  const dx = Math.max(36, Math.abs(x1 - x2) * 0.42);
  const d = `M ${x1} ${y1} C ${x1 - dx} ${y1}, ${x2 + dx} ${y2}, ${x2} ${y2}`;
  const strokeColor = focus.color || "#111111";

  svg.innerHTML = `
    <path d="${d}" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="4.5" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="${strokeColor}" stroke-width="2" stroke-linecap="round"/>
    <circle cx="${x1}" cy="${y1}" r="4.5" fill="${strokeColor}" stroke="#fff" stroke-width="2"/>
    ${popVisible
      ? `<circle cx="${x2}" cy="${y2}" r="4.5" fill="${strokeColor}" stroke="#fff" stroke-width="2"/>`
      : `<circle cx="${x2}" cy="${y2}" r="14" fill="none" stroke="${strokeColor}" stroke-width="1.8" stroke-dasharray="3 3" opacity="0.75"/>`}
  `;
}
