// Mobile menu, footer year, buyer-form prefill, and form submit without leaving the site.
(function () {
  var t = document.querySelector('.nav-toggle'), n = document.querySelector('.nav');
  if (t && n) t.addEventListener('click', function () {
    var open = n.classList.toggle('open'); t.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });

  // Home page quick search lands on /buy.html?area=..&max_price=..&beds=..: copy into the buyer form.
  var bf = document.getElementById('buyer-form');
  if (bf && location.search) {
    var q = new URLSearchParams(location.search);
    ['area', 'max_price', 'beds'].forEach(function (k) {
      var v = q.get(k), f = bf.querySelector('[name="' + k + '"]');
      if (v && f) f.value = v;
    });
    if (q.get('area')) document.getElementById('tell-me').scrollIntoView();
  }

  // Send forms to the form service in the background, then show our own thank-you page.
  document.querySelectorAll('form[action*="formspree"]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type=submit]'), label = btn.textContent;
      btn.disabled = true; btn.textContent = 'Sending…';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw 0; location.href = '/thanks.html'; })
        .catch(function () {
          btn.disabled = false; btn.textContent = label;
          alert('Sorry, that didn\'t send. Please call or text instead.');
        });
    });
  });
})();
