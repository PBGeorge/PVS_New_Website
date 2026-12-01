/* ============================================================
   Power Vantage Solutions — interactions
   header state · mobile menu · badge lifecycle run · contact form
   ============================================================ */

const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) document.body.classList.add('animated');

/* ---- Header hairline once the page scrolls ---- */
const header = document.getElementById('siteHeader');
function onScroll() {
  if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---- Mobile menu ---- */
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');
function setMenu(open) {
  if (!navToggle || !navMobile) return;
  navMobile.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
if (navToggle) navToggle.addEventListener('click', () => setMenu(!navMobile.classList.contains('open')));
if (navMobile) navMobile.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* ---- Preselect a service in the contact form: ?service=Employee+lifecycle or data-service links ---- */
function selectService(value) {
  const input = value && document.querySelector(`#serviceGroup input[value="${CSS.escape(value)}"]`);
  if (input) input.checked = true;
}
selectService(new URLSearchParams(location.search).get('service'));
document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    selectService(link.dataset.service);
  });
});

/* ============================================================
   Agent run (decorative, simulated)
   A record card (ticket, invoice batch, staff badge) being worked on
   by an agent. Each page picks a set with <figure data-run="...">.
   ============================================================ */
const BADGE_PERSON = { org: 'Halden Logistics', tile: 'SM', title: 'Sofia Martin', badge: true };
const RUNS = {
  home: [
    {
      tab: 'Support', tone: 'blue',
      source: 'Website chat · customer', text: 'Hi, invoice INV-2207 has the wrong VAT number on it.',
      org: 'Halden Logistics · Support', state: 'Resolved', tile: '#', title: 'Ticket 4821',
      sub: 'Wrong VAT number on INV-2207', meta: [['Customer', 'Ana Ribeiro'], ['Channel', 'Web chat']],
      tasks: [
        ['Customer and invoice found', 'Dynamics 365'],
        ['VAT number corrected on INV-2207', 'Dataverse'],
        ['Corrected invoice emailed', 'Outlook'],
        ['Ticket closed with a summary', 'Copilot Studio'],
      ],
    },
    {
      tab: 'Invoices', tone: 'teal',
      source: 'Outlook · finance inbox', text: 'Forwarded: 14 supplier invoices (PDF) for this week.',
      org: 'Halden Logistics · Finance', state: 'Posted', tile: 'PDF', title: 'Batch FIN-0312',
      sub: '14 supplier invoices', meta: [['Posted', '12 of 14'], ['For review', '2']],
      tasks: [
        ['Totals, dates and PO numbers read', 'AI Builder'],
        ['Matched against open purchase orders', 'Dynamics 365'],
        ['12 invoices posted to the ERP', 'Power Automate'],
        ['2 mismatches sent for review', 'Teams'],
      ],
    },
    {
      tab: 'New joiner', tone: 'gold', ...BADGE_PERSON,
      source: 'HR system · new starter', text: 'Sofia Martin joins Finance as an analyst on Monday 12 January.',
      state: 'Issued', sub: 'Finance analyst', meta: [['Staff ID', 'HL-20418'], ['Starts', '12 Jan 2027']],
      tasks: [
        ['Account and email created', 'Entra ID'],
        ['Microsoft 365 licence assigned', 'M365'],
        ['Added to the Finance team', 'Teams'],
        ['Laptop requested from IT', 'Power Automate'],
      ],
    },
  ],
  lifecycle: [
    {
      tab: 'Onboarding', tone: 'blue', ...BADGE_PERSON,
      source: 'HR system · new starter', text: 'Sofia Martin joins Finance as an analyst on Monday 12 January.',
      state: 'Issued', sub: 'Finance analyst', meta: [['Staff ID', 'HL-20418'], ['Starts', '12 Jan 2027']],
      tasks: [
        ['Account and email created', 'Entra ID'],
        ['Microsoft 365 licence assigned', 'M365'],
        ['Added to the Finance team', 'Teams'],
        ['Laptop requested from IT', 'Power Automate'],
        ['Welcome pack sent for day one', 'Outlook'],
      ],
    },
    {
      tab: 'Role change', tone: 'teal', ...BADGE_PERSON,
      source: 'Manager in Teams · role change', text: 'Sofia becomes Finance lead from 1 June. She needs invoice approval rights.',
      state: 'Updated', sub: 'Finance lead', meta: [['Staff ID', 'HL-20418'], ['Changed', '01 Jun 2027']],
      tasks: [
        ['Role and manager updated', 'Entra ID'],
        ['Approval rights granted', 'Dynamics 365'],
        ['Payroll site access added', 'SharePoint'],
        ['Old analyst permissions removed', 'Entra ID'],
        ['Change logged for audit', 'Dataverse'],
      ],
    },
    {
      tab: 'Offboarding', tone: 'gold', ...BADGE_PERSON, stamp: 'Access revoked',
      source: 'HR system · offboarding', text: "Sofia's last day is Friday 30 September.",
      state: 'Revoked', sub: 'Finance lead', meta: [['Staff ID', 'HL-20418'], ['Last day', '30 Sep 2027']],
      tasks: [
        ['Sign-in blocked at 17:00', 'Entra ID'],
        ['Licence released for reuse', 'M365'],
        ['Mailbox and files handed to manager', 'Exchange'],
        ['Laptop return booked', 'Power Automate'],
      ],
    },
  ],
};
const CHECK = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

document.querySelectorAll('[data-run]').forEach((run) => {
  const steps = RUNS[run.dataset.run];
  if (!steps) return;

  // ---- build the shell once ----
  const tabs = el('div', 'run-tabs');
  tabs.setAttribute('role', 'tablist');
  tabs.setAttribute('aria-label', 'Example');
  const tabBtns = steps.map((st, i) => {
    const b = el('button', 'run-tab', st.tab);
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.addEventListener('click', () => { paused = true; show(i); });
    tabs.appendChild(b);
    return b;
  });
  tabs.appendChild(el('span', 'run-tab-ind')).setAttribute('aria-hidden', 'true');
  tabs.style.setProperty('--n', steps.length);

  const request = el('p', 'run-request');
  const source = request.appendChild(el('span', 'run-source'));
  const text = request.appendChild(el('span', 'run-text'));

  const card = el('div', 'badge');
  const slot = card.appendChild(el('span', 'badge-slot'));
  slot.setAttribute('aria-hidden', 'true');
  const band = card.appendChild(el('div', 'badge-band'));
  const org = band.appendChild(el('span'));
  const state = band.appendChild(el('span', 'badge-state'));
  const body = card.appendChild(el('div', 'badge-body'));
  const tile = body.appendChild(el('span', 'badge-photo'));
  tile.setAttribute('aria-hidden', 'true');
  const id = body.appendChild(el('div', 'badge-id'));
  const title = id.appendChild(el('strong'));
  const sub = id.appendChild(el('span'));
  const meta = id.appendChild(el('dl', 'badge-meta'));
  const stamp = card.appendChild(el('span', 'badge-void'));
  stamp.setAttribute('aria-hidden', 'true');

  const list = el('ol', 'run-tasks');
  const foot = el('figcaption', 'run-foot');
  foot.innerHTML = '<span><span class="live-dot" aria-hidden="true"></span>Agent at work</span><span>Simulated example</span>';

  run.replaceChildren(tabs, request, card, list, foot);

  let timers = [];
  let current = 0;
  let paused = false;
  const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
  const clear = () => { timers.forEach(clearTimeout); timers = []; };

  function renderTasks(st, done) {
    list.replaceChildren(...st.tasks.map(([label, sys]) => {
      const li = el('li', 'run-task' + (done ? ' is-done' : ''));
      const mark = li.appendChild(el('span', 'run-task-mark'));
      mark.innerHTML = CHECK;
      li.appendChild(el('span', '', label));
      li.appendChild(el('span', 'run-task-sys', sys));
      return li;
    }));
  }

  function apply(st) {
    source.textContent = st.source;
    text.textContent = st.text;
    org.textContent = st.org;
    state.textContent = st.state;
    tile.textContent = st.tile;
    title.textContent = st.title;
    sub.textContent = st.sub;
    stamp.textContent = st.stamp || '';
    meta.replaceChildren(...st.meta.map(([k, v]) => {
      const d = el('div');
      d.append(el('dt', '', k), el('dd', '', v));
      return d;
    }));
    card.classList.toggle('badge--plain', !st.badge);
    request.classList.remove('is-swapping');
    card.classList.remove('is-swapping');
  }

  function show(i, { animate = true } = {}) {
    clear();
    current = i;
    const st = steps[i];
    const sameRecord = run.dataset.title === st.title;
    run.dataset.title = st.title;
    run.dataset.tone = st.tone;
    tabs.style.setProperty('--i', i);
    run.classList.remove('is-revoked');
    tabBtns.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));

    if (!animate || reduceMotion) {
      apply(st);
      renderTasks(st, true);
      if (st.stamp) run.classList.add('is-revoked');
      return;
    }

    request.classList.add('is-swapping');
    if (!sameRecord) card.classList.add('is-swapping');
    later(() => {
      apply(st);
      renderTasks(st, false);
      let t = 500;
      [...list.children].forEach((li, k) => {
        later(() => li.classList.add('is-working'), t);
        t += 650;
        later(() => {
          li.classList.remove('is-working');
          li.classList.add('is-done');
          if (st.stamp && k === 0) run.classList.add('is-revoked');
        }, t);
        t += 120;
      });
      later(() => { if (!paused) show((i + 1) % steps.length); }, t + 2600);
    }, 260);
  }

  if (reduceMotion) { show(0, { animate: false }); return; }
  apply(steps[0]);
  run.dataset.tone = steps[0].tone;
  run.dataset.title = steps[0].title;
  tabs.style.setProperty('--i', 0);
  tabBtns[0].setAttribute('aria-selected', 'true');
  renderTasks(steps[0], false);
  // run only while visible
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) { clear(); renderTasks(steps[current], true); }
    else if (!timers.length) show(current);
  }, { threshold: 0.2 }).observe(run);
});

/* ============================================================
   Approvals inbox (decorative, simulated) — /solutions/approvals/
   The visitor is the approver: drag a request right to approve or left
   to reject (or use the buttons); the log shows what the flow does next.
   ============================================================ */
const DESK = [
  {
    tone: 'blue', kind: 'Leave request', id: 'LV-1047', first: 'Ioana',
    title: 'Annual leave, 10 working days', who: 'Ioana Marin · Finance',
    rows: [['Dates', '11–22 Jan 2027'], ['Cover', 'Andrei Dobre']], file: null,
    role: "You're Ioana's line manager",
    approved: ['Over 5 days, so HR gets stage 2', 'HR approved', 'Ioana and Andrei told'],
  },
  {
    tone: 'teal', kind: 'Expense claim', id: 'EXP-0388', first: 'Matei',
    title: 'Hotel in Cluj, 2 nights', who: 'Matei Vlad · Sales',
    rows: [['Amount', '€412.60'], ['Category', 'Accommodation']], file: 'receipt.pdf',
    role: "You're Matei's line manager",
    approved: ['Over €250, so Finance gets stage 2', 'Finance approved', 'Finance told it is ready to pay'],
  },
  {
    tone: 'gold', kind: 'Purchase request', id: 'PR-0215', first: 'Elena',
    title: '3 laptops for new Finance hires', who: 'Elena Dumitru · Finance',
    rows: [['Amount', '€3,870.00'], ['Needed by', '02 Feb 2027']], file: 'quote.pdf',
    role: "You're the budget owner",
    approved: ['Over €2,500, so Procurement gets stage 2', 'Procurement approved', 'Procurement asked to raise the PO'],
  },
];
const CLIP = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.4 11.6-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/></svg>';

/* Critically damped by default (damping 1); response in seconds, not a duration.
   Starts from the current value and velocity, so it can be interrupted any time. */
function spring({ from, to, velocity = 0, response = 0.4, damping = 1, onUpdate, onDone }) {
  const k = (2 * Math.PI / response) ** 2;
  const c = (4 * Math.PI * damping) / response;
  let x = from, v = velocity, last = performance.now(), id;
  const step = (now) => {
    const dt = Math.min(0.032, (now - last) / 1000);
    last = now;
    v += (-k * (x - to) - c * v) * dt;
    x += v * dt;
    if (Math.abs(v) < 4 && Math.abs(x - to) < 0.4) { onUpdate(to, 0); if (onDone) onDone(); return; }
    if (onUpdate(x, v) === false) { if (onDone) onDone(); return; }
    id = requestAnimationFrame(step);
  };
  id = requestAnimationFrame(step);
  return () => cancelAnimationFrame(id);
}
// Apple's momentum projection: where a flick would come to rest
const project = (v, d = 0.99) => (v / 1000) * d / (1 - d);

document.querySelectorAll('[data-desk]').forEach((desk) => {
  const head = el('div', 'desk-head');
  const app = head.appendChild(el('span', 'desk-app'));
  app.innerHTML = '<i aria-hidden="true">' + CHECK + '</i>Approvals';
  const count = head.appendChild(el('span', 'desk-count'));

  const stack = el('div', 'desk-stack');
  const empty = stack.appendChild(el('div', 'desk-empty'));
  empty.innerHTML = '<span class="desk-empty-mark" aria-hidden="true">' + CHECK + '</span><strong>All caught up</strong><span class="desk-empty-sub"></span>';
  const again = empty.appendChild(el('button', 'btn btn-quiet btn-sm', 'Run it again'));
  again.type = 'button';

  const actions = el('div', 'desk-actions');
  const reject = actions.appendChild(el('button', 'btn btn-quiet', 'Reject'));
  const approve = actions.appendChild(el('button', 'btn btn-ink', 'Approve'));
  reject.type = approve.type = 'button';
  const tamper = el('button', 'desk-tamper', 'Or set it to Approved in SharePoint yourself');
  tamper.type = 'button';

  const log = el('ol', 'desk-log');
  log.setAttribute('aria-live', 'polite');
  log.setAttribute('aria-label', 'Approval log');
  const foot = el('figcaption', 'run-foot');
  foot.innerHTML = '<span>Drag the card or use the buttons</span><span>Simulated example</span>';

  desk.replaceChildren(head, stack, actions, tamper, log, foot);

  let cards = [];
  let decided = 0;
  let minute = 12;
  let timers = [];

  function write(text, item, tone) {
    const li = el('li', 'desk-line');
    li.style.setProperty('--c', `var(--${tone || 'ink'}-ink, var(--ink-3))`);
    li.append(el('time', '', `09:${String(minute++).padStart(2, '0')}`), el('span', 'desk-line-id', item || ''), el('span', '', text));
    log.prepend(li);
    while (log.children.length > 4) log.lastChild.remove();
  }
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function buildCard(r) {
    const c = el('article', 'ticket');
    c.dataset.tone = r.tone;
    const band = c.appendChild(el('div', 'ticket-band'));
    band.append(el('span', '', r.kind), el('span', 'ticket-stage', 'Stage 1 of 2'));
    const body = c.appendChild(el('div', 'ticket-body'));
    body.append(el('span', 'ticket-id', r.id), el('strong', 'ticket-title', r.title), el('span', 'ticket-who', r.who));
    const dl = body.appendChild(el('dl', 'badge-meta'));
    r.rows.forEach(([k, v]) => { const d = el('div'); d.append(el('dt', '', k), el('dd', '', v)); dl.appendChild(d); });
    if (r.file) { const f = body.appendChild(el('span', 'ticket-file')); f.innerHTML = CLIP; f.append(r.file); }
    body.appendChild(el('span', 'ticket-role', r.role));
    const ok = c.appendChild(el('span', 'ticket-hint ticket-hint--ok', 'Approve'));
    const no = c.appendChild(el('span', 'ticket-hint ticket-hint--no', 'Reject'));
    const stamp = c.appendChild(el('span', 'ticket-stamp', 'Reversed'));
    ok.setAttribute('aria-hidden', 'true'); no.setAttribute('aria-hidden', 'true'); stamp.setAttribute('aria-hidden', 'true');
    return { r, c, x: 0, stop: null };
  }

  function layout() {
    cards.forEach((k, d) => {
      k.c.style.setProperty('--d', d);
      k.c.classList.toggle('is-top', d === 0);
      k.c.classList.toggle('is-hidden', d > 2);
      k.c.setAttribute('aria-hidden', String(d !== 0));
    });
    const left = cards.length;
    count.textContent = left ? `${left} waiting` : 'Done';
    desk.classList.toggle('is-empty', !left);
    empty.querySelector('.desk-empty-sub').textContent = `${decided} decision${decided === 1 ? '' : 's'} logged`;
    [approve, reject, tamper].forEach((b) => { b.disabled = !left; });
  }

  function setX(k, x) {
    k.x = x;
    const rot = Math.max(-10, Math.min(10, x * 0.04));
    k.c.style.transform = `translateX(${x}px) rotate(${rot}deg)`;
    const p = Math.min(1, Math.abs(x) / 110);
    k.c.style.setProperty('--ok', x > 0 ? p : 0);
    k.c.style.setProperty('--no', x < 0 ? p : 0);
  }

  function settle(k, velocity = 0) {
    if (k.stop) k.stop();
    k.c.classList.add('is-live');
    // a little give only when the release carried momentum
    k.stop = spring({ from: k.x, to: 0, velocity, response: 0.4, damping: Math.abs(velocity) > 200 ? 0.8 : 1,
      onUpdate: (x) => setX(k, x),
      onDone: () => { k.c.classList.remove('is-live'); k.c.style.transform = ''; k.stop = null; } });
  }

  function decide(k, yes, velocity = 0) {
    if (k.stop) k.stop();
    cards = cards.filter((o) => o !== k);
    decided++;
    const r = k.r;
    k.c.classList.add('is-live', 'is-leaving');
    k.c.setAttribute('aria-hidden', 'true');
    const done = () => k.c.remove();
    if (reduceMotion) { k.c.style.opacity = '0'; setTimeout(done, 220); }
    else {
      const dir = yes ? 1 : -1;
      const far = dir * (stack.offsetWidth + 120);
      k.stop = spring({ from: k.x, to: far, velocity: velocity || dir * 900, response: 0.5,
        onUpdate: (x) => { setX(k, x); k.c.style.opacity = String(Math.max(0, 1 - Math.abs(x) / Math.abs(far))); return Math.abs(x) < Math.abs(far) - 2; },
        onDone: done });
    }
    layout();
    if (yes) {
      write('You approved stage 1', r.id, r.tone);
      r.approved.forEach((t, i) => later(() => write(t, r.id, r.tone), 700 * (i + 1)));
    } else {
      write('You rejected it, so stage 2 never starts', r.id, r.tone);
      later(() => write(`${r.first} told, with the reason`, r.id, r.tone), 700);
    }
    if (!cards.length) later(() => write('Nothing left waiting'), 700 * 3 + 300);
  }

  function voidIt() {
    const k = cards[0];
    if (!k || k.c.classList.contains('is-voided')) return;
    const r = k.r;
    write('Set to Approved by hand in the list', r.id, r.tone);
    k.c.classList.add('is-voided');
    later(() => {
      write('Integrity Guard reversed it · admin alerted', r.id, r.tone);
      // a short shake: the request refuses the shortcut
      if (!reduceMotion) { k.c.classList.add('is-live'); k.stop = spring({ from: 0, to: 0, velocity: 700, response: 0.28, damping: 0.35, onUpdate: (x) => setX(k, x), onDone: () => { k.c.classList.remove('is-live'); k.c.style.transform = ''; } }); }
    }, 650);
    later(() => { write('Back with you for a real decision', r.id, r.tone); k.c.classList.remove('is-voided'); }, 1900);
  }

  // ---- direct manipulation on the top card ----
  let drag = null;
  stack.addEventListener('pointerdown', (e) => {
    const k = cards[0];
    if (!k || e.button !== 0 || !k.c.contains(e.target)) return;
    if (k.stop) { k.stop(); k.stop = null; }
    drag = { k, id: e.pointerId, x0: e.clientX - k.x, start: e.clientX, live: false, hist: [{ x: k.x, t: e.timeStamp }] };
    k.c.setPointerCapture(e.pointerId);
  });
  stack.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.live) {
      if (Math.abs(e.clientX - drag.start) < 8) return; // hysteresis before committing to a drag
      drag.live = true;
      drag.k.c.classList.add('is-live', 'is-dragging');
    }
    const x = e.clientX - drag.x0;
    setX(drag.k, x);
    drag.hist.push({ x, t: e.timeStamp });
    if (drag.hist.length > 6) drag.hist.shift();
  });
  const end = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { k, hist, live } = drag;
    drag = null;
    k.c.classList.remove('is-dragging');
    if (!live) { k.c.classList.remove('is-live'); return; }
    const a = hist[0], b = hist[hist.length - 1];
    const v = b.t > a.t ? ((b.x - a.x) / (b.t - a.t)) * 1000 : 0;
    const rest = k.x + project(v);
    if (rest > 130) decide(k, true, v);
    else if (rest < -130) decide(k, false, v);
    else settle(k, v);
  };
  stack.addEventListener('pointerup', end);
  stack.addEventListener('pointercancel', end);

  approve.addEventListener('click', () => cards[0] && decide(cards[0], true));
  reject.addEventListener('click', () => cards[0] && decide(cards[0], false));
  tamper.addEventListener('click', voidIt);

  function reset() {
    timers.forEach(clearTimeout); timers = [];
    cards.forEach((k) => { if (k.stop) k.stop(); k.c.remove(); });
    cards = DESK.map(buildCard);
    cards.slice().reverse().forEach((k) => stack.appendChild(k.c));
    decided = 0;
    layout();
    write('3 requests waiting for you');
  }
  again.addEventListener('click', () => { reset(); approve.focus(); });
  reset();

  // one quiet nudge the first time it's seen, to show the card can be dragged
  if (!reduceMotion) {
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      setTimeout(() => {
        const k = cards[0];
        if (!k || drag || k.x !== 0 || decided) return;
        k.c.classList.add('is-live');
        k.stop = spring({ from: 0, to: 0, velocity: 420, response: 0.5, damping: 0.7, onUpdate: (x) => setX(k, x),
          onDone: () => { k.c.classList.remove('is-live'); k.c.style.transform = ''; k.stop = null; } });
      }, 1100);
    }, { threshold: 0.6 });
    io.observe(desk);
  }
});

/* ============================================================
   Contact form — validation + submit.php
   ============================================================ */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const success = document.getElementById('contactSuccess');
  const successName = document.getElementById('successName');
  const resetBtn = document.getElementById('contactReset');
  const fields = [
    { input: document.getElementById('pv-name'),  err: document.getElementById('errName'),    test: (v) => v.length > 0, key: 'contact.form.errName' },
    { input: document.getElementById('pv-email'), err: document.getElementById('errEmail'),   test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), key: 'contact.form.errEmail' },
    { input: document.getElementById('pv-msg'),   err: document.getElementById('errMessage'), test: (v) => v.length > 0, key: 'contact.form.errMessage' },
  ];
  const t = (key) => (typeof strings !== 'undefined' && strings[key]) || key;

  function validate(f) {
    const ok = f.test(f.input.value.trim());
    f.err.textContent = ok ? '' : t(f.key);
    f.err.classList.toggle('visible', !ok);
    f.input.setAttribute('aria-invalid', String(!ok));
    return ok;
  }
  fields.forEach((f) => {
    f.input.addEventListener('blur', () => { if (f.input.value) validate(f); });
    f.input.addEventListener('input', () => { if (f.input.getAttribute('aria-invalid') === 'true') validate(f); });
  });

  window.handleSubmit = function (e) {
    e.preventDefault();
    const results = fields.map(validate);
    const firstBad = fields[results.indexOf(false)];
    if (firstBad) { firstBad.input.focus(); return false; }

    const btn = form.querySelector('button[type=submit]');
    const btnText = form.querySelector('.btn-text');
    const original = btnText.textContent;
    btnText.textContent = t('contact.form.sending');
    btn.disabled = true;
    const firstName = fields[0].input.value.trim().split(/\s+/)[0] || 'there';

    fetch('submit.php', { method: 'POST', body: new FormData(form) })
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          successName.textContent = firstName;
          form.hidden = true;
          success.hidden = false;
        } else {
          alert(data.error || t('contact.form.error'));
        }
      })
      .catch(() => alert(t('contact.form.networkError')))
      .finally(() => { btnText.textContent = original; btn.disabled = false; });
    return false;
  };

  if (resetBtn) resetBtn.addEventListener('click', () => {
    form.reset();
    fields.forEach((f) => { f.err.textContent = ''; f.err.classList.remove('visible'); f.input.removeAttribute('aria-invalid'); });
    form.hidden = false;
    success.hidden = true;
  });
})();
