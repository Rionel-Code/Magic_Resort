/* Magical Mountain Resorts — site interactions (no dependencies) */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  /* ---- Mobile navigation ---- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    window.matchMedia('(min-width: 1181px)').addEventListener('change', function (mq) { if (mq.matches) setOpen(false); });
  }

  /* ---- Reveal on scroll ---- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---- Lightbox: any button[data-full] inside [data-gallery] ---- */
  var galleries = document.querySelectorAll('[data-gallery]');
  if (galleries.length) {
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Photo viewer');
    box.innerHTML =
      '<button class="lightbox__close" type="button" aria-label="Close">&times;</button>' +
      '<button class="lightbox__prev" type="button" aria-label="Previous photo">&#8249;</button>' +
      '<button class="lightbox__next" type="button" aria-label="Next photo">&#8250;</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>';
    document.body.appendChild(box);
    var img = box.querySelector('img');
    var cap = box.querySelector('figcaption');
    var items = [], index = 0, lastFocus = null;

    var show = function (i) {
      index = (i + items.length) % items.length;
      var it = items[index];
      img.src = it.getAttribute('data-full');
      img.alt = it.querySelector('img') ? it.querySelector('img').alt : '';
      cap.textContent = it.getAttribute('data-caption') || '';
    };
    var open = function (group, i) {
      items = Array.prototype.slice.call(group.querySelectorAll('[data-full]'));
      lastFocus = document.activeElement;
      show(i);
      box.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      box.querySelector('.lightbox__close').focus();
    };
    var close = function () {
      box.classList.remove('is-open');
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    };

    galleries.forEach(function (group) {
      group.querySelectorAll('[data-full]').forEach(function (btn, i) {
        btn.addEventListener('click', function () { open(group, i); });
      });
    });
    box.querySelector('.lightbox__close').addEventListener('click', close);
    box.querySelector('.lightbox__prev').addEventListener('click', function () { show(index - 1); });
    box.querySelector('.lightbox__next').addEventListener('click', function () { show(index + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) {
      if (!box.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
      if (e.key === 'Tab') { // keep focus inside the dialog
        var f = box.querySelectorAll('button');
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
  }

  /* ---- Tour request form ----
     Static build: opens the visitor's email app with the request filled in.
     On WordPress, swap this form for the site's form plugin (see README). */
  var form = document.getElementById('tour-form');
  if (form) {
    var interestFromHash = function () {
      var map = { '#tour-homesite': 'Bring my own home or RV', '#tour-cottage': 'Rent a furnished cottage', '#tour-ownership': 'Tiny home ownership' };
      var v = map[window.location.hash];
      if (v) { form.elements.interest.value = v; }
    };
    interestFromHash();
    window.addEventListener('hashchange', interestFromHash);
    document.querySelectorAll('[data-interest]').forEach(function (a) {
      a.addEventListener('click', function () { form.elements.interest.value = a.getAttribute('data-interest'); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var f = form.elements;
      var lines = [
        'Name: ' + f.name.value,
        'Email: ' + f.email.value,
        'Phone: ' + (f.phone.value || '-'),
        'Interested in: ' + f.interest.value,
        'Home / RV type: ' + (f.hometype.value || '-'),
        'Timeframe: ' + (f.timeframe.value || '-'),
        '',
        f.message.value
      ];
      var subject = 'Tiny Home Living tour request - ' + f.name.value;
      var to = form.getAttribute('data-to');
      window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      var status = form.querySelector('.form__status');
      if (status) status.textContent = 'Thank you! Your email app should open with your request ready to send. You can also call (828) 644-3911.';
    });
  }

  /* ---- Footer year ---- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
