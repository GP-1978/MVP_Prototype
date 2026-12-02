// Rendered-page WCAG AA scan. Paste into the browser console on any page of the running docs site
// (npm run build && npm start, then open /patterns), or run it with the Claude browser tool.
//
// It opens every docs page in a hidden iframe, in light and dark, and checks:
//   text           4.5:1 (3:1 for large text)   every visible text node, against its real background
//   placeholder    4.5:1                        inputs and textareas
//   icon           3:1                          icon-only buttons and links
//   control-border 3:1                          input, textarea, input group, checkbox, switch
// Disabled controls, aria-hidden, sr-only and fully transparent (hidden-by-design) content are skipped.
// Prints "0 failures" or the list of failing elements with the measured ratio.
(async () => {
  const slugs = ["", "workspace", "tokens", "icons", "spacing", "button", "form-controls", "tabs", "badge-avatar", "feedback", "progress-ring", "prompt-input", "plan", "run-timeline", "confirmation", "suggestions", "terminal", "test-results", "diff-view", "app-shell", "workspace-layout", "master-detail", "side-panel", "page-header", "profile-menu", "list-page", "detail-page", "field-list", "form-page", "empty-error", "inbox-row", "decision-card", "play-bar", "activity-list", "preview-frame", "sources", "stack-trace", "model-badge", "process-match-card", "metric-tile", "chart", "run-controls", "connection-status", "thread", "auth-layout", "auth"];
  const cv = document.createElement("canvas");
  cv.width = cv.height = 1;
  const cx = cv.getContext("2d", { willReadFrequently: true });
  const parse = (c) => {
    cx.clearRect(0, 0, 1, 1);
    cx.fillStyle = "#000";
    cx.fillStyle = c;
    cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], d[3] / 255];
  };
  const lin = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  const L = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
  const ratio = (a, b) => (Math.max(L(a), L(b)) + 0.05) / (Math.min(L(a), L(b)) + 0.05);
  const over = (fg, bg) => [0, 1, 2].map((i) => fg[i] * fg[3] + bg[i] * (1 - fg[3]));
  const hex = (c) => "#" + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

  async function audit(slug, dark) {
    const f = document.createElement("iframe");
    f.style.cssText = "position:fixed;left:-10000px;top:0;width:1280px;height:900px;border:0";
    f.src = "/patterns/" + slug;
    document.body.appendChild(f);
    await new Promise((r) => (f.onload = r));
    await new Promise((r) => setTimeout(r, 700));
    const d = f.contentDocument;
    const w = f.contentWindow;
    const st = d.createElement("style");
    st.textContent = "*,*::before,*::after{transition:none!important;animation:none!important}";
    d.head.appendChild(st);
    d.documentElement.classList.toggle("dark", dark);
    d.documentElement.style.colorScheme = dark ? "dark" : "light";
    await new Promise((r) => setTimeout(r, 400));

    const eff = (el) => {
      const chain = [];
      for (let e = el; e; e = e.parentElement) chain.push(e);
      let base = [255, 255, 255];
      for (const e of chain.reverse()) {
        const c = parse(w.getComputedStyle(e).backgroundColor);
        if (c[3] > 0) base = over(c, base);
      }
      return base;
    };
    const opac = (el) => {
      let o = 1;
      for (let e = el; e; e = e.parentElement) o *= parseFloat(w.getComputedStyle(e).opacity);
      return o;
    };
    const fails = [];
    let checked = 0;
    const add = (kind, el, fg, bg, need, label) => {
      checked++;
      const r = ratio(fg, bg);
      if (r < need - 0.005) fails.push({ page: slug || "(overview)", theme: dark ? "dark" : "light", kind, ratio: +r.toFixed(2), need, fg: hex(fg), bg: hex(bg), label: (label || "").slice(0, 40), el: el.tagName.toLowerCase() + "." + String(el.className).split(" ").slice(0, 4).join(".") });
    };
    const skip = (el) => el.closest(':disabled,[aria-disabled="true"],[aria-hidden="true"],.sr-only') || !el.getClientRects().length || el.getBoundingClientRect().width <= 1 || opac(el) === 0;

    const tw = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = tw.nextNode())) {
      const t = n.textContent.trim();
      const el = n.parentElement;
      if (!t || !el || ["SCRIPT", "STYLE"].includes(el.tagName) || skip(el)) continue;
      const cs = w.getComputedStyle(el);
      if (cs.visibility === "hidden") continue;
      const fc = parse(cs.color);
      if (fc[3] === 0) continue;
      fc[3] *= opac(el);
      const bg = eff(el);
      const size = parseFloat(cs.fontSize);
      const weight = parseInt(cs.fontWeight);
      add("text", el, over(fc, bg), bg, size >= 24 || (size >= 18.66 && weight >= 700) ? 3 : 4.5, t);
    }
    d.querySelectorAll("input[placeholder],textarea[placeholder]").forEach((el) => {
      if (el.value || skip(el)) return;
      const bg = eff(el);
      add("placeholder", el, over(parse(w.getComputedStyle(el, "::placeholder").color), bg), bg, 4.5, el.placeholder);
    });
    d.querySelectorAll("button,[role=button],a").forEach((b) => {
      if (skip(b) || (b.textContent || "").trim()) return;
      const s = b.querySelector("svg");
      if (!s) return;
      const fc = parse(w.getComputedStyle(s).color);
      fc[3] *= opac(s);
      const bg = eff(b);
      add("icon", b, over(fc, bg), bg, 3, b.getAttribute("aria-label") || "");
    });
    d.querySelectorAll("[data-slot=input],[data-slot=textarea],[data-slot=input-group],[data-slot=checkbox],[data-slot=switch]").forEach((el) => {
      if (skip(el)) return;
      const cs = w.getComputedStyle(el);
      const par = eff(el.parentElement);
      const c = parseFloat(cs.borderTopWidth) > 0 ? parse(cs.borderTopColor) : parse(cs.backgroundColor);
      if (c[3] === 0) return;
      add("control-border", el, over(c, par), par, 3, el.getAttribute("data-slot"));
    });
    f.remove();
    return { fails, checked };
  }

  const all = [];
  let total = 0;
  for (const dark of [false, true]) {
    for (const s of slugs) {
      const r = await audit(s, dark);
      all.push(...r.fails);
      total += r.checked;
    }
  }
  console.log(`${total} checks across ${slugs.length} pages × 2 themes: ${all.length} failures`);
  if (all.length) console.table(all);
  return all;
})();
