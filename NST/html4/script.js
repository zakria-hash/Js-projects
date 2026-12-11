/* NexStoneTech website: shared behaviour.
   Every feature checks that its markup exists, so the same file works in all five designs. */
(() => {
  'use strict';
  const $ = (s, e = document) => e.querySelector(s);
  const $$ = (s, e = document) => Array.from(e.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Mobile menu */
  const toggle = $('.nav-toggle');
  const nav = $('#nav');
  if (toggle && nav) {
    const set = (open) => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => set(!nav.classList.contains('open')));
    $$('a', nav).forEach((a) => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  }

  /* Reveal on scroll (one gentle entrance, skipped for reduced motion) */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* "What do you need?" chips: pre-fill the contact form and jump to it */
  const prefill = {
    replace: "I'd like to replace spreadsheets and manual work with a proper system.",
    advice: "I'd like IT advice on what to fix or buy first.",
    portal: "I'd like a portal for my customers or staff.",
    unsure: "I'm not sure what I need yet. Here is what is slowing my business down: "
  };
  const message = $('#message');
  $$('.chip[data-need]').forEach((chip) => {
    chip.addEventListener('click', () => {
      $$('.chip[data-need]').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      if (message) message.value = prefill[chip.dataset.need] || '';
      const contact = $('#contact');
      if (contact) contact.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      const name = $('#name');
      if (name) setTimeout(() => name.focus({ preventScroll: true }), reduce ? 0 : 500);
    });
  });

  /* Cost-of-workarounds calculator: uses only the visitor's own numbers */
  const calc = $('#calc');
  if (calc) {
    const people = $('#c-people');
    const hours = $('#c-hours');
    const rate = $('#c-rate');
    const out = $('#c-result');
    const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });
    const val = (el) => Math.max(0, parseFloat(el.value) || 0);
    const run = () => { out.textContent = money.format(val(people) * val(hours) * val(rate) * 52); };
    [people, hours, rate].forEach((el) => el.addEventListener('input', run));
    run();
  }

  /* Tabs (used by designs that have a tablist) */
  $$('[role="tablist"]').forEach((list) => {
    const tabs = $$('[role="tab"]', list);
    const activate = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => activate(t));
      t.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (next) { e.preventDefault(); activate(next, true); }
      });
    });
  });

  /* Scroll spy: marks the link of the section currently on screen */
  const spyLinks = $$('.spy a[href^="#"]');
  if (spyLinks.length && 'IntersectionObserver' in window) {
    const map = new Map();
    spyLinks.forEach((a) => {
      const sec = document.getElementById(a.getAttribute('href').slice(1));
      if (sec) map.set(sec, a);
    });
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          spyLinks.forEach((a) => a.removeAttribute('aria-current'));
          map.get(en.target).setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    map.forEach((_, sec) => spy.observe(sec));
  }

  /* Sticky call-to-action: appears after the first screen, hides near the form */
  const sticky = $('.sticky-cta');
  const contactEl = $('#contact');
  if (sticky) {
    let nearContact = false;
    const update = () => sticky.classList.toggle('show', window.scrollY > 500 && !nearContact);
    if (contactEl && 'IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => { nearContact = en.isIntersecting; update(); }).observe(contactEl);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* Contact form: front-end checks only. It is NOT connected to email yet. */
  const form = $('#contact-form');
  if (form) {
    const status = $('#form-status');
    const fields = { name: $('#name'), email: $('#email'), message: $('#message') };
    const say = (text, ok) => {
      status.textContent = text;
      status.classList.toggle('ok', Boolean(ok));
      status.classList.toggle('err', !ok);
    };
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const errors = [];
      const mark = (el, bad) => el.setAttribute('aria-invalid', String(bad));
      const nameBad = fields.name.value.trim().length < 2;
      const emailBad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim());
      const msgBad = fields.message.value.trim().length < 10;
      mark(fields.name, nameBad); mark(fields.email, emailBad); mark(fields.message, msgBad);
      if (nameBad) errors.push('your name');
      if (emailBad) errors.push('a valid email address');
      if (msgBad) errors.push('a short message (at least 10 characters)');
      if (errors.length) {
        say('Please add ' + errors.join(', ') + '.', false);
        const firstBad = [fields.name, fields.email, fields.message].find((el) => el.getAttribute('aria-invalid') === 'true');
        if (firstBad) firstBad.focus();
        return;
      }
      say('Thanks, ' + fields.name.value.trim() + '. Demo only: this form is not connected to email yet. Connect it to a form service or your email address before launch.', true);
      form.reset();
      $$('.chip[data-need]').forEach((c) => c.setAttribute('aria-pressed', 'false'));
    });
  }
})();
