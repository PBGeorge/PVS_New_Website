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
  approvals: [
    {
      tab: 'Leave', tone: 'blue', stamp: 'Approved', stampAt: -1,
      source: 'Request form · leave request', text: 'Annual leave, Monday 11 to Friday 22 January. Andrei Dobre covers for me.',
      org: 'Halden Logistics · Leave', stateStart: 'In review', state: 'Approved', tile: 'IM', title: 'Leave request 1047',
      sub: 'Ioana Marin · annual leave', meta: [['Working days', '10.0'], ['Dates', '11–22 Jan']],
      tasks: [
        ['Dates and working days checked', 'Power Automate'],
        ['Line manager found: Radu Stan', 'Entra ID'],
        ['Approved by Radu Stan', 'Teams'],
        ['Over 5 days, so HR approved too', 'Teams'],
        ['Ioana and Andrei told', 'Outlook'],
      ],
    },
    {
      tab: 'Expense', tone: 'teal', stamp: 'Approved', stampAt: -1,
      source: 'Request form · expense claim', text: 'Two nights in Cluj for the client visit. Hotel receipt attached.',
      org: 'Halden Logistics · Expenses', stateStart: 'In review', state: 'Approved', tile: '€', title: 'Claim EXP-0388',
      sub: 'Matei Vlad · accommodation', meta: [['Amount', '€412.60'], ['Receipt', 'Attached']],
      tasks: [
        ['Receipt and date checked', 'Power Automate'],
        ['Rule matched: accommodation over €250', 'Routing rules'],
        ['Approved by line manager', 'Teams'],
        ['Approved by Finance', 'Teams'],
        ['Finance told it is ready to pay', 'Outlook'],
      ],
    },
    {
      tab: 'Purchase', tone: 'gold', stamp: 'Approved', stampAt: -1,
      source: 'Request form · purchase request', text: 'Three laptops for the new Finance hires. Supplier quote attached.',
      org: 'Halden Logistics · Purchasing', stateStart: 'In review', state: 'Approved', tile: 'PR', title: 'Request PR-0215',
      sub: 'IT hardware · 3 laptops', meta: [['Amount', '€3,870.00'], ['Needed by', '02 Feb 2027']],
      tasks: [
        ['Supplier, date and quote checked', 'Power Automate'],
        ['Approved by the budget owner', 'Teams'],
        ['Over €2,500, so Procurement approved too', 'Teams'],
        ['Procurement asked to raise the PO', 'Outlook'],
        ['Decision written to the log', 'Audit log'],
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
  foot.innerHTML = '<span><span class="live-dot" aria-hidden="true"></span></span><span>Simulated example</span>';
  foot.firstChild.append(run.dataset.label || 'Agent at work');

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

  // a stamp lands as the last task finishes (stampAt -1) or as a given task does (revoke: 0)
  const stampKind = (st) => (st.stamp === 'Access revoked' ? 'is-revoked' : 'is-approved');
  const stampIndex = (st) => (st.stampAt == null ? 0 : st.stampAt < 0 ? st.tasks.length + st.stampAt : st.stampAt);
  function land(st) {
    run.classList.add(stampKind(st));
    state.textContent = st.state;
  }

  function apply(st, { final = false } = {}) {
    source.textContent = st.source;
    text.textContent = st.text;
    org.textContent = st.org;
    state.textContent = final ? st.state : (st.stateStart || st.state);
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
    run.classList.remove('is-revoked', 'is-approved');
    tabBtns.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));

    if (!animate || reduceMotion) {
      apply(st, { final: true });
      renderTasks(st, true);
      if (st.stamp) land(st);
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
          if (st.stamp && k === stampIndex(st)) land(st);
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
    if (!entry.isIntersecting) {
      clear();
      renderTasks(steps[current], true);
      if (steps[current].stamp) land(steps[current]);
    }
    else if (!timers.length) show(current);
  }, { threshold: 0.2 }).observe(run);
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
