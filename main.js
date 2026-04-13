// Header scroll
window.addEventListener('scroll', function(){
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile menu
function toggleMenu(){
  var m = document.getElementById('mobileMenu');
  var open = m.classList.toggle('open');
  m.style.display = open ? 'flex' : '';
  if(!open) setTimeout(function(){ if(!m.classList.contains('open')) m.style.display = 'none'; }, 320);
}

// Active nav link
(function(){
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a, .mobile-menu a').forEach(function(a){
    if(a.getAttribute('href') === path) a.classList.add('active');
  });
})();

// Cookie Banner
(function(){
  if(localStorage.getItem('cookie_consent')) return;
  setTimeout(function(){
    var b = document.getElementById('cookie-banner');
    if(b) b.classList.add('show');
  }, 900);
})();
function acceptCookies(){ localStorage.setItem('cookie_consent','all'); _hideCookie(); }
function declineCookies(){ localStorage.setItem('cookie_consent','necessary'); _hideCookie(); }
function _hideCookie(){
  var b = document.getElementById('cookie-banner');
  if(!b) return;
  b.style.transform = 'translateY(100%)';
  setTimeout(function(){ b.style.display = 'none'; }, 420);
}

// Scroll animations
(function(){
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.anim').forEach(function(el){ obs.observe(el); });
})();

// Accordion
function toggleAccordion(btn){
  var body = btn.nextElementSibling;
  var open = btn.classList.contains('open');
  document.querySelectorAll('.accordion-btn.open').forEach(function(b){
    b.classList.remove('open');
    b.nextElementSibling.classList.remove('open');
  });
  if(!open){ btn.classList.add('open'); body.classList.add('open'); }
}

// ── Kontaktformular via Netlify Forms ──────────────────────
// Netlify erkennt das Formular automatisch beim Deploy.
// Kein Konto, kein API-Key, keine externe Abhängigkeit nötig.
// Ausgefüllte Formulare erscheinen im Netlify-Dashboard unter
// Site → Forms → "kontakt"
//
// Lokal (ohne Netlify): Fallback über mailto

function submitForm(e){
  e.preventDefault();
  var f   = e.target;
  var btn = f.querySelector('button[type=submit]');
  var success = document.getElementById('form-success');
  var error   = document.getElementById('form-error');

  // Felder einlesen
  var get = function(n){ var el = f.querySelector('[name='+n+']'); return el ? el.value.trim() : ''; };

  // Einfache Validierung
  if(!get('name') || !get('email') || !get('message')){
    if(error){
      error.textContent = 'Bitte füllen Sie alle Pflichtfelder aus.';
      error.style.display = 'block';
    }
    return false;
  }

  btn.disabled = true;
  btn.textContent = 'Wird gesendet…';
  if(error)  error.style.display  = 'none';
  if(success) success.style.display = 'none';

  // Netlify Forms erwartet einen normalen fetch POST mit FormData
  var formData = new FormData(f);

  fetch('/', {
    method: 'POST',
    headers: { 'Accept': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(formData).toString()
  })
  .then(function(res){
    if(res.ok){
      // Erfolg
      f.reset();
      btn.textContent = 'Gesendet ✓';
      if(success) success.style.display = 'block';
      // Nach 6 Sekunden Button wieder freigeben
      setTimeout(function(){
        btn.disabled = false;
        btn.textContent = 'Anfrage absenden →';
      }, 6000);
    } else {
      throw new Error('HTTP ' + res.status);
    }
  })
  .catch(function(){
    // Fallback: mailto (z.B. beim lokalen Testen ohne Netlify)
    var body = 'Name: '    + get('name')
      + '\r\nE-Mail: '  + get('email')
      + (get('phone')   ? '\r\nTelefon: '  + get('phone')   : '')
      + (get('service') ? '\r\nLeistung: ' + get('service') : '')
      + '\r\n\r\nNachricht:\r\n' + get('message');

    window.location.href = 'mailto:info@baumpflege-conrad.de'
      + '?subject=' + encodeURIComponent('Anfrage von ' + get('name'))
      + '&body='    + encodeURIComponent(body);

    if(success){
      success.innerHTML = '✓ Mailprogramm geöffnet.'
        + '<br><small style="opacity:.7">Online über Netlify wird das Formular direkt gesendet.</small>';
      success.style.display = 'block';
    }
    btn.disabled = false;
    btn.textContent = 'Anfrage absenden →';
  });

  return false;
}
