/**
 * IN MY SPACE — MAIN.JS
 * Reads IMS data object, renders nav/footer/components.
 * Never edit this file — edit data.js instead.
 */

const q  = s => document.querySelector(s);
const qa = s => [...document.querySelectorAll(s)];

/* ── Logo SVG ───────────────────────────────────────────── */
const LOGO_SVG = `<svg width="28" height="28" viewBox="0 0 28 28" fill="none">
  <rect width="28" height="28" rx="4" fill="rgba(195,245,255,0.06)"/>
  <path d="M7 14 L14 7 L21 14 L14 21 Z" stroke="#c3f5ff" stroke-width="1.5" fill="none"/>
  <circle cx="14" cy="14" r="2" fill="#c3f5ff"/>
</svg>`;

/* ── Nav ────────────────────────────────────────────────── */
function buildNav(active) {
  const el = q('#nav'); if (!el) return;
  const links = IMS.nav.map(n =>
    `<a href="${n.href}" class="nav-link${n.label===active?' active':''}">${n.label}</a>`
  ).join('');
  el.innerHTML = `<div class="glass nav-inner">
    <a href="index.html" class="nav-logo">${LOGO_SVG}${IMS.brand.name}</a>
    <nav class="nav-links">${links}</nav>
    <div class="nav-actions">
      <a href="${IMS.navSignIn.href}" class="nav-signin">${IMS.navSignIn.label}</a>
      <a href="${IMS.navCTA.href}" class="btn btn-primary">${IMS.navCTA.label}</a>
    </div>
  </div>`;
}

/* ── Footer ─────────────────────────────────────────────── */
function buildFooter() {
  const el = q('#footer'); if (!el) return;
  const cols = IMS.footer.map(col => {
    if (col.newsletter) return `<div>
      <div class="footer-h">${col.heading}</div>
      <div class="nl-row">
        <input class="nl-input" type="email" placeholder="${col.placeholder}"/>
        <button class="nl-btn" onclick="handleNL(event)">GO</button>
      </div>
    </div>`;
    return `<div>
      <div class="footer-h">${col.heading}</div>
      <div class="footer-links">
        ${col.links.map(l=>`<a href="${l.href}" class="footer-link">${l.label}</a>`).join('')}
      </div>
    </div>`;
  }).join('');
  el.innerHTML = `<div class="footer-grid">
    <div>
      <div class="footer-brand">${IMS.brand.name}</div>
      <div class="footer-copy">${IMS.brand.copyright}<br>${IMS.brand.tagline}</div>
    </div>
    ${cols}
  </div>
  <div class="footer-bottom">
    <span class="footer-copy" style="font-size:0.65rem">Built on Synthetic Horizon Intelligence</span>
    <div class="footer-version">${IMS.brand.version}</div>
  </div>`;
}

window.handleNL = e => {
  const btn = e.target;
  btn.textContent = '✓';
  btn.style.background = '#1a4d2e';
  btn.style.color = '#4ade80';
};

/* ── Scroll reveal ──────────────────────────────────────── */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('fade-up');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  qa('[data-r]').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.animationDelay = (i % 4) * 0.08 + 's';
    obs.observe(el);
  });
}

/* ── Score ring ──────────────────────────────────────────── */
function buildRing(wrap, score) {
  if (!wrap) return;
  const r = 42, c = 2 * Math.PI * r;
  const off = c - (score / 100) * c;
  wrap.innerHTML = `<div style="position:relative;width:110px;height:110px">
    <svg viewBox="0 0 100 100" width="110" height="110">
      <circle cx="50" cy="50" r="${r}" fill="none" stroke="#2a2a2b" stroke-width="7"/>
      <circle cx="50" cy="50" r="${r}" fill="none" stroke="#c3f5ff" stroke-width="7"
        stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}"
        class="score-ring" style="filter:drop-shadow(0 0 6px rgba(195,245,255,0.5))"/>
    </svg>
    <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:var(--font-head);font-size:1.5rem;font-weight:700;color:var(--primary)" class="glow-text">${score}%</div>
  </div>`;
}

/* ── Candidate cards ─────────────────────────────────────── */
function buildCandidates(id) {
  const el = q(`#${id}`); if (!el) return;
  el.innerHTML = IMS.hiring.candidates.map(c => {
    const bCls   = {approved:'#c3f5ff', pending:'#3a393a', rejected:'#ffb4ab'}[c.status];
    const bIco   = {approved:'check',   pending:'schedule', rejected:'close'}[c.status];
    const bTxt   = {approved:'#00363d', pending:'#fff',     rejected:'#690005'}[c.status];
    const sCyan  = c.score >= 80;
    const sColor = sCyan ? 'var(--primary)' : c.status==='rejected' ? 'var(--error)' : 'var(--outline)';
    const sIcon  = sCyan ? 'bolt' : 'warning';
    const sText  = sCyan ? `AI SCORE: ${c.score}/100` : `LOW MATCH: ${c.score}/100`;
    return `<div class="cand-card" data-r>
      <div class="cand-avatar">
        <span class="material-symbols-outlined">person</span>
        <div class="cand-badge" style="background:${bCls}">
          <span class="material-symbols-outlined" style="font-size:9px;color:${bTxt}">${bIco}</span>
        </div>
      </div>
      <p style="font-family:var(--font-head);font-size:0.88rem;font-weight:600;margin-bottom:3px">${c.name}</p>
      <p class="body-sm" style="font-size:0.72rem;margin-bottom:12px">${c.role}</p>
      <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:14px">
        ${c.tags.map(t=>`<span class="tag">${t}</span>`).join('')}
      </div>
      <div style="display:flex;align-items:center;gap:6px;font-size:0.62rem;letter-spacing:0.1em;color:${sColor}">
        <span class="material-symbols-outlined" style="font-size:14px">${sIcon}</span>${sText}
      </div>
    </div>`;
  }).join('');
}

/* ── Hub mini bars ───────────────────────────────────────── */
function buildHubBars(id, heights=['30%','52%','38%','68%','44%','90%'], lastHi=true) {
  const el = q(`#${id}`); if (!el) return;
  el.innerHTML = heights.map((h,i) =>
    `<div class="hub-bar${i===heights.length-1&&lastHi?' hi':''}" style="height:${h}"></div>`
  ).join('');
  qa(`#${id} .hub-bar`).forEach((b,i)=>{
    b.style.animationDelay = i*0.08+'s';
    b.classList.add('bar-grow');
  });
}

/* ── Contact form ────────────────────────────────────────── */
function buildForm(id) {
  const el = q(`#${id}`); if (!el) return;
  el.innerHTML = IMS.contact.fields.map(f => {
    let input;
    if (f.type === 'textarea') {
      input = `<textarea id="${f.id}" class="field" placeholder="${f.placeholder}" rows="4"></textarea>`;
    } else if (f.type === 'select') {
      const opts = f.options.map(o=>`<option>${o}</option>`).join('');
      input = `<select id="${f.id}" class="field"><option value="" disabled selected>Select a product…</option>${opts}</select>`;
    } else {
      input = `<input id="${f.id}" type="${f.type}" class="field" placeholder="${f.placeholder}"/>`;
    }
    return `<div class="field-wrap">${input}</div>`;
  }).join('');
  el.insertAdjacentHTML('beforeend',
    `<button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:8px" onclick="handleForm(event)">
       ${IMS.contact.submitLabel}
     </button>`
  );
}

window.handleForm = e => {
  const btn = e.target;
  btn.textContent = 'TRANSMITTING…';
  btn.style.opacity = '0.7';
  setTimeout(()=>{
    btn.textContent = '✓ MESSAGE SENT';
    btn.style.opacity = '1';
    btn.style.background = '#1a4d2e';
    btn.style.color = '#4ade80';
    btn.style.boxShadow = 'none';
  }, 1400);
};

/* ── Init ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
});