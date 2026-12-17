/* OVMUI: Official Reusable UI Component Primitives for OVMBoard
 *
 * Floating Pill Menu Grammar (`createFloatingPillMenu`):
 *   - Parent trigger ALWAYS opens/closes the floating sub-pill stack (never silently mutates state).
 *   - `direction`: "up" | "down" | "left" | "right" (multiple sub-pills stack outward in this direction).
 *   - `closeOnSelect`: true (auto-collapse after pick) | false (stay open for rapid switching/toggling).
 *   - `mode`:
 *       "radio"        — exactly one value active at all times (e.g., canvas backdrop).
 *       "toggle-radio" — mutually exclusive, and clicking the already-active pill turns it OFF (null).
 *       "multi"        — independent boolean toggles (each item owns its on/off state).
 *   - Active visual law: solid ink pill = ON/Selected, frosted white pill = OFF/Unselected. No redundant "Close/Clear" buttons.
 */
window.OVMUI = (() => {
  const openMenus = new Set();

  document.addEventListener("mousedown", (e) => {
    openMenus.forEach(ctrl => {
      if (!ctrl.el.contains(e.target)) ctrl.setOpen(false);
    });
  });

  function createFloatingPillMenu(cfg) {
    const dir = cfg.direction || "up";
    const mode = cfg.mode || "multi"; // "radio" | "toggle-radio" | "multi"
    const closeOnSelect = cfg.closeOnSelect !== undefined ? cfg.closeOnSelect : (mode === "radio");

    const anchor = document.createElement("div");
    anchor.className = "fp-anchor";
    let isOpen = Boolean(cfg.initialOpen);

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "fp-trigger";

    const stack = document.createElement("div");
    stack.className = `fp-stack dir-${dir}`;

    const ctrl = {
      el: anchor,
      setOpen(next) {
        isOpen = Boolean(next);
        anchor.classList.toggle("open", isOpen);
        if (isOpen) {
          openMenus.forEach(other => { if (other !== ctrl) other.setOpen(false); });
          openMenus.add(ctrl);
        } else {
          openMenus.delete(ctrl);
        }
      },
      sync() {
        const isAct = typeof cfg.active === "function" ? cfg.active() : Boolean(cfg.active);
        trigger.classList.toggle("active", isAct);
        const caret = `<span class="fp-caret">${dir === "down" ? "▾" : "▴"}</span>`;
        const lbl = typeof cfg.label === "function" ? cfg.label() : cfg.label;
        trigger.innerHTML = `<span>${OVMBoard.escapeHtml(lbl)}</span>${caret}`;

        stack.innerHTML = "";
        const rawItems = typeof cfg.items === "function" ? cfg.items() : (cfg.items || []);
        const currentVal = typeof cfg.getValue === "function" ? cfg.getValue() : null;

        rawItems.forEach(item => {
          if (item.visible === false || (typeof item.visible === "function" && !item.visible())) return;
          const b = document.createElement("button");
          b.type = "button";

          let itemAct = false;
          if (item.kind !== "action") {
            if (mode === "radio" || mode === "toggle-radio") {
              itemAct = currentVal === item.value;
            } else {
              itemAct = typeof item.active === "function" ? item.active() : Boolean(item.active);
            }
          }
          b.className = "fp-subpill" + (itemAct ? " active" : "");

          if (item.swatchColor) {
            const dot = document.createElement("span");
            dot.className = "fp-dot";
            dot.style.background = item.swatchColor;
            b.appendChild(dot);
          }
          const span = document.createElement("span");
          span.textContent = typeof item.label === "function" ? item.label() : item.label;
          b.appendChild(span);

          b.onclick = (e) => {
            e.stopPropagation();
            if (item.kind === "action") {
              if (typeof item.onClick === "function") item.onClick();
            } else if (mode === "toggle-radio") {
              const nextVal = (currentVal === item.value) ? null : item.value;
              if (typeof cfg.onChange === "function") cfg.onChange(nextVal);
            } else if (mode === "radio") {
              if (currentVal !== item.value && typeof cfg.onChange === "function") cfg.onChange(item.value);
            } else {
              if (typeof item.onClick === "function") item.onClick();
            }
            ctrl.sync();
            if (closeOnSelect) ctrl.setOpen(false);
          };
          stack.appendChild(b);
        });
      }
    };

    // Parent trigger has one pure responsibility: toggle the floating stack open/closed
    trigger.onclick = (e) => {
      e.stopPropagation();
      ctrl.sync();
      ctrl.setOpen(!isOpen);
    };

    anchor.append(trigger, stack);
    ctrl.sync();
    if (isOpen) ctrl.setOpen(true);
    return ctrl;
  }

  function createDashedAddCard({ label, onClick }) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dashed-add-card";
    btn.innerHTML = `<span class="dashed-plus">+</span><span>${OVMBoard.escapeHtml(label)}</span>`;
    btn.onclick = onClick;
    return btn;
  }

  function createSegmentedControl({ options, value, onChange }) {
    const wrap = document.createElement("div");
    wrap.className = "mini-seg";
    options.forEach(([val, lbl]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = val === value ? "active" : "";
      b.textContent = lbl;
      b.onclick = () => onChange(val);
      wrap.appendChild(b);
    });
    return wrap;
  }

  function createPillChoices({ choices, value, onChange, pillClass, getOptionClass }) {
    const row = document.createElement("div");
    row.className = pillClass ? "tag-pills" : "choice-pills";
    const base = pillClass || "choice-pill";
    choices.forEach(ch => {
      const b = document.createElement("button");
      b.type = "button";
      const isSel = value === ch;
      const extra = typeof getOptionClass === "function" ? (getOptionClass(ch, isSel) || "") : "";
      b.className = base + (isSel ? (pillClass ? " active" : " selected") : "") + (extra ? " " + extra : "");
      b.textContent = ch;
      b.onclick = () => onChange(ch);
      row.appendChild(b);
    });
    return row;
  }

  return { createFloatingPillMenu, createDashedAddCard, createSegmentedControl, createPillChoices };
})();
