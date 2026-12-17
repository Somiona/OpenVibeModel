/* Reusable Artist Color Picker Studio:
 * - Hue Wheel + 45°-rotated HSL Diamond (Top=White, Bottom=Black, Left=Gray, Right=Pure Hue)
 * - 2D HSV Square + Vertical Hue Bar
 * - Live HSL / HSV / RGB Sliders + Before/After Split Chip + HEX input
 */
window.OVMColorPicker = (() => {
  function mount(host, opts) {
    const { api, hex, origHex, pickerMode, sliderMode, onChange, onModeChange, onRevert } = opts;
    const rgb = api.hexToRgb(hex);
    const cur = {
      pickerMode: pickerMode || "wheel", // wheel | square
      sliderMode: sliderMode || "hsl", // hsl | hsv | rgb
      ...api.rgbToHsl(rgb.r, rgb.g, rgb.b),
      hsv: api.rgbToHsv(rgb.r, rgb.g, rgb.b),
      rgb
    };
    // Preserve hue even at pure white/black/gray during active drag
    let stickyHue = cur.h;

    const studio = document.createElement("div");
    studio.className = "color-studio";

    // Top bar: Hue-Wheel Diamond / SV Square switch + HSL / HSV / RGB switch
    const topBar = document.createElement("div");
    topBar.className = "studio-top-bar";

    const modeSeg = OVMUI.createSegmentedControl({
      options: [["wheel", "色环 · 菱形"], ["square", "方形色域"]],
      value: cur.pickerMode,
      onChange: (m) => onModeChange({ pickerMode: m, sliderMode: cur.sliderMode })
    });

    const slSeg = OVMUI.createSegmentedControl({
      options: [["hsl", "HSL"], ["hsv", "HSV"], ["rgb", "RGB"]],
      value: cur.sliderMode,
      onChange: (m) => onModeChange({ pickerMode: cur.pickerMode, sliderMode: m })
    });
    topBar.append(modeSeg, slSeg);
    studio.appendChild(topBar);

    // Picker stage: Canvas + right Before/After & HEX
    const stage = document.createElement("div");
    stage.className = "picker-stage";

    const cWrap = document.createElement("div");
    cWrap.className = "picker-canvas-wrap";
    const SIZE = 164;
    const canvas = document.createElement("canvas");
    canvas.width = SIZE; canvas.height = SIZE;
    canvas.style.width = SIZE + "px"; canvas.style.height = SIZE + "px";
    cWrap.appendChild(canvas);
    stage.appendChild(cWrap);

    const side = document.createElement("div");
    side.className = "picker-side";

    // Before / After comparison chip
    const ba = document.createElement("div");
    ba.className = "before-after";
    const beforeHalf = document.createElement("div");
    beforeHalf.className = "ba-half";
    beforeHalf.style.background = origHex || hex;
    beforeHalf.title = "点击还原为原始取样色";
    beforeHalf.innerHTML = "<span>原色</span>";
    beforeHalf.onclick = () => { if (origHex && onRevert) onRevert(origHex); };

    const afterHalf = document.createElement("div");
    afterHalf.className = "ba-half";
    afterHalf.style.background = hex;
    afterHalf.innerHTML = "<span>当前</span>";
    ba.append(beforeHalf, afterHalf);

    const hexInp = document.createElement("input");
    hexInp.className = "soft-input mono";
    hexInp.style.width = "100%";
    hexInp.value = hex;
    hexInp.onchange = (e) => {
      const nh = api.normalizeHex(e.target.value);
      if (nh) emitHex(nh, true);
      else hexInp.value = api.rgbToHex(cur.rgb.r, cur.rgb.g, cur.rgb.b);
    };

    const sliderStack = document.createElement("div");
    sliderStack.className = "slider-stack";
    side.append(ba, hexInp, sliderStack);
    stage.appendChild(side);
    studio.appendChild(stage);
    host.appendChild(studio);

    const ctx = canvas.getContext("2d");

    // --- Hue Wheel + 45° Diamond geometry ---
    const CX = SIZE / 2, CY = SIZE / 2;
    const R_OUT = SIZE / 2 - 2;
    const R_IN = R_OUT - 17;
    const R_DIA = R_IN - 6;

    function drawDiamondWheel() {
      const img = ctx.createImageData(SIZE, SIZE);
      const d = img.data;
      for (let py = 0; py < SIZE; py++) {
        for (let px = 0; px < SIZE; px++) {
          const dx = px - CX, dy = py - CY;
          const dist = Math.hypot(dx, dy);
          const idx = (py * SIZE + px) * 4;
          if (dist >= R_IN && dist <= R_OUT) {
            let deg = Math.atan2(dy, dx) * 180 / Math.PI;
            if (deg < 0) deg += 360;
            const c = api.hslToRgb(deg, 1, 0.5);
            d[idx] = c.r; d[idx + 1] = c.g; d[idx + 2] = c.b;
            const edge = Math.min(dist - R_IN, R_OUT - dist);
            d[idx + 3] = Math.round(Math.min(1, Math.max(0, edge * 1.4)) * 255);
          } else if (Math.abs(dx) + Math.abs(dy) <= R_DIA) {
            // Exact bijective 45° rotated HSL diamond:
            // Top=(White L=1), Bottom=(Black L=0), Left=(Gray S=0,L=0.5), Right=(Pure Hue S=1,L=0.5)
            const l = api.clamp01((-dy / R_DIA + 1) / 2);
            const hw = R_DIA - Math.abs(dy);
            const s = hw > 0.5 ? api.clamp01((dx + hw) / (2 * hw)) : 0;
            const c = api.hslToRgb(stickyHue, s, l);
            d[idx] = c.r; d[idx + 1] = c.g; d[idx + 2] = c.b; d[idx + 3] = 255;
          }
        }
      }
      ctx.putImageData(img, 0, 0);

      // Subtle diamond border
      ctx.strokeStyle = "rgba(17,17,17,0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(CX, CY - R_DIA); ctx.lineTo(CX + R_DIA, CY);
      ctx.lineTo(CX, CY + R_DIA); ctx.lineTo(CX - R_DIA, CY);
      ctx.closePath(); ctx.stroke();

      // Hue indicator on ring
      const rad = stickyHue * Math.PI / 180;
      const rm = (R_IN + R_OUT) / 2;
      drawHandle(CX + Math.cos(rad) * rm, CY + Math.sin(rad) * rm, api.rgbToHex(...Object.values(api.hslToRgb(stickyHue, 1, 0.5))));

      // Diamond SL indicator
      const hy = R_DIA * (1 - 2 * cur.l);
      const hw = R_DIA - Math.abs(hy);
      const hx = (2 * cur.s - 1) * hw;
      drawHandle(CX + hx, CY + hy, api.rgbToHex(cur.rgb.r, cur.rgb.g, cur.rgb.b));
    }

    // --- SV Square + Hue Bar geometry ---
    const SQ_W = SIZE - 24;
    const BAR_X = SQ_W + 6;
    const BAR_W = SIZE - BAR_X;

    function drawSvSquare() {
      const img = ctx.createImageData(SIZE, SIZE);
      const d = img.data;
      for (let py = 0; py < SIZE; py++) {
        for (let px = 0; px < SIZE; px++) {
          const idx = (py * SIZE + px) * 4;
          if (px < SQ_W) {
            const s = px / (SQ_W - 1);
            const v = 1 - py / (SIZE - 1);
            const c = api.hsvToRgb(stickyHue, s, v);
            d[idx] = c.r; d[idx + 1] = c.g; d[idx + 2] = c.b; d[idx + 3] = 255;
          } else if (px >= BAR_X) {
            const h = (py / (SIZE - 1)) * 360;
            const c = api.hsvToRgb(h, 1, 1);
            d[idx] = c.r; d[idx + 1] = c.g; d[idx + 2] = c.b; d[idx + 3] = 255;
          }
        }
      }
      ctx.putImageData(img, 0, 0);
      drawHandle(cur.hsv.s * (SQ_W - 1), (1 - cur.hsv.v) * (SIZE - 1), api.rgbToHex(cur.rgb.r, cur.rgb.g, cur.rgb.b));
      const barY = (stickyHue / 360) * (SIZE - 1);
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 2.5;
      ctx.strokeRect(BAR_X + 1, Math.max(2, Math.min(SIZE - 6, barY - 3)), BAR_W - 2, 6);
      ctx.strokeStyle = "#111"; ctx.lineWidth = 1;
      ctx.strokeRect(BAR_X, Math.max(1, Math.min(SIZE - 7, barY - 4)), BAR_W, 8);
    }

    function drawHandle(x, y, fill) {
      ctx.beginPath(); ctx.arc(x, y, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = fill; ctx.fill();
      ctx.lineWidth = 2.5; ctx.strokeStyle = "#fff"; ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y, 7.5, 0, Math.PI * 2);
      ctx.lineWidth = 1; ctx.strokeStyle = "rgba(0,0,0,0.55)"; ctx.stroke();
    }

    function drawCanvas() {
      ctx.clearRect(0, 0, SIZE, SIZE);
      if (cur.pickerMode === "wheel") drawDiamondWheel();
      else drawSvSquare();
    }

    function emitHex(newHex, final) {
      const rgb2 = api.hexToRgb(newHex);
      cur.rgb = rgb2;
      const hsl2 = api.rgbToHsl(rgb2.r, rgb2.g, rgb2.b);
      const hsv2 = api.rgbToHsv(rgb2.r, rgb2.g, rgb2.b);
      if (hsl2.s > 0.01 && hsl2.l > 0.01 && hsl2.l < 0.99) stickyHue = hsl2.h;
      cur.h = stickyHue; cur.s = hsl2.s; cur.l = hsl2.l;
      cur.hsv = { h: stickyHue, s: hsv2.s, v: hsv2.v };
      afterHalf.style.background = newHex;
      hexInp.value = newHex;
      drawCanvas();
      renderSliders();
      onChange(newHex, final);
    }

    function renderSliders() {
      sliderStack.innerHTML = "";
      let defs;
      if (cur.sliderMode === "hsl") {
        const pure = api.rgbToHex(...Object.values(api.hslToRgb(stickyHue, 1, 0.5)));
        const gray = api.rgbToHex(...Object.values(api.hslToRgb(stickyHue, 0, cur.l)));
        const fullS = api.rgbToHex(...Object.values(api.hslToRgb(stickyHue, 1, cur.l)));
        defs = [
          { lbl: "H", min: 0, max: 359, val: Math.round(stickyHue), bg: "linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)",
            set: v => { stickyHue = v; const c = api.hslToRgb(v, cur.s, cur.l); emitHex(api.rgbToHex(c.r, c.g, c.b), false); } },
          { lbl: "S", min: 0, max: 100, val: Math.round(cur.s * 100), bg: `linear-gradient(90deg,${gray},${fullS})`,
            set: v => { cur.s = v / 100; const c = api.hslToRgb(stickyHue, cur.s, cur.l); emitHex(api.rgbToHex(c.r, c.g, c.b), false); } },
          { lbl: "L", min: 0, max: 100, val: Math.round(cur.l * 100), bg: `linear-gradient(90deg,#000,${pure},#fff)`,
            set: v => { cur.l = v / 100; const c = api.hslToRgb(stickyHue, cur.s, cur.l); emitHex(api.rgbToHex(c.r, c.g, c.b), false); } }
        ];
      } else if (cur.sliderMode === "hsv") {
        const pure = api.rgbToHex(...Object.values(api.hsvToRgb(stickyHue, 1, 1)));
        const leftS = api.rgbToHex(...Object.values(api.hsvToRgb(stickyHue, 0, cur.hsv.v)));
        const rightS = api.rgbToHex(...Object.values(api.hsvToRgb(stickyHue, 1, cur.hsv.v)));
        defs = [
          { lbl: "H", min: 0, max: 359, val: Math.round(stickyHue), bg: "linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)",
            set: v => { stickyHue = v; const c = api.hsvToRgb(v, cur.hsv.s, cur.hsv.v); emitHex(api.rgbToHex(c.r, c.g, c.b), false); } },
          { lbl: "S", min: 0, max: 100, val: Math.round(cur.hsv.s * 100), bg: `linear-gradient(90deg,${leftS},${rightS})`,
            set: v => { cur.hsv.s = v / 100; const c = api.hsvToRgb(stickyHue, cur.hsv.s, cur.hsv.v); emitHex(api.rgbToHex(c.r, c.g, c.b), false); } },
          { lbl: "V", min: 0, max: 100, val: Math.round(cur.hsv.v * 100), bg: `linear-gradient(90deg,#000,${pure})`,
            set: v => { cur.hsv.v = v / 100; const c = api.hsvToRgb(stickyHue, cur.hsv.s, cur.hsv.v); emitHex(api.rgbToHex(c.r, c.g, c.b), false); } }
        ];
      } else {
        const { r, g, b } = cur.rgb;
        defs = [
          { lbl: "R", min: 0, max: 255, val: r, bg: `linear-gradient(90deg,${api.rgbToHex(0,g,b)},${api.rgbToHex(255,g,b)})`,
            set: v => emitHex(api.rgbToHex(v, cur.rgb.g, cur.rgb.b), false) },
          { lbl: "G", min: 0, max: 255, val: g, bg: `linear-gradient(90deg,${api.rgbToHex(r,0,b)},${api.rgbToHex(r,255,b)})`,
            set: v => emitHex(api.rgbToHex(cur.rgb.r, v, cur.rgb.b), false) },
          { lbl: "B", min: 0, max: 255, val: b, bg: `linear-gradient(90deg,${api.rgbToHex(r,g,0)},${api.rgbToHex(r,g,255)})`,
            set: v => emitHex(api.rgbToHex(cur.rgb.r, cur.rgb.g, v), false) }
        ];
      }
      defs.forEach(def => {
        const row = document.createElement("div");
        row.className = "slider-row";
        const l = document.createElement("span"); l.className = "slider-lbl"; l.textContent = def.lbl;
        const r = document.createElement("input");
        r.type = "range"; r.className = "color-range"; r.min = def.min; r.max = def.max; r.value = def.val;
        r.style.background = def.bg;
        const v = document.createElement("span"); v.className = "slider-val"; v.textContent = def.val;
        r.oninput = (e) => def.set(Number(e.target.value));
        r.onchange = () => onChange(api.rgbToHex(cur.rgb.r, cur.rgb.g, cur.rgb.b), true);
        row.append(l, r, v);
        sliderStack.appendChild(row);
      });
    }

    // Canvas pointer drag
    canvas.addEventListener("mousedown", (ev) => {
      const rect = canvas.getBoundingClientRect();
      const sx = ev.clientX - rect.left, sy = ev.clientY - rect.top;
      let dragTarget = null;

      if (cur.pickerMode === "wheel") {
        const dist = Math.hypot(sx - CX, sy - CY);
        if (dist >= R_IN - 4 && dist <= R_OUT + 4) dragTarget = "ring";
        else dragTarget = "diamond";
      } else {
        dragTarget = sx >= BAR_X - 3 ? "ps-bar" : "ps-sq";
      }

      const updateFromEvent = (me, isFinal) => {
        const x = me.clientX - rect.left, y = me.clientY - rect.top;
        if (dragTarget === "ring") {
          let deg = Math.atan2(y - CY, x - CX) * 180 / Math.PI;
          if (deg < 0) deg += 360;
          stickyHue = deg;
          const c = api.hslToRgb(stickyHue, cur.s, cur.l);
          emitHex(api.rgbToHex(c.r, c.g, c.b), isFinal);
        } else if (dragTarget === "diamond") {
          let dx = x - CX, dy = y - CY;
          // Project cleanly onto the 45° diamond |dx| + |dy| <= R_DIA
          const man = Math.abs(dx) + Math.abs(dy);
          if (man > R_DIA) { dx = dx * R_DIA / man; dy = dy * R_DIA / man; }
          const l = api.clamp01((-dy / R_DIA + 1) / 2);
          const hw = R_DIA - Math.abs(dy);
          const s = hw > 0.5 ? api.clamp01((dx + hw) / (2 * hw)) : 0;
          cur.s = s; cur.l = l;
          const c = api.hslToRgb(stickyHue, s, l);
          emitHex(api.rgbToHex(c.r, c.g, c.b), isFinal);
        } else if (dragTarget === "ps-bar") {
          stickyHue = api.clamp01(y / (SIZE - 1)) * 359.9;
          const c = api.hsvToRgb(stickyHue, cur.hsv.s, cur.hsv.v);
          emitHex(api.rgbToHex(c.r, c.g, c.b), isFinal);
        } else if (dragTarget === "ps-sq") {
          const s = api.clamp01(x / (SQ_W - 1));
          const v = api.clamp01(1 - y / (SIZE - 1));
          cur.hsv.s = s; cur.hsv.v = v;
          const c = api.hsvToRgb(stickyHue, s, v);
          emitHex(api.rgbToHex(c.r, c.g, c.b), isFinal);
        }
      };

      updateFromEvent(ev, false);
      const onMove = (me) => updateFromEvent(me, false);
      const onUp = (me) => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
        updateFromEvent(me, true);
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    });

    drawCanvas();
    renderSliders();
  }

  return { mount };
})();
