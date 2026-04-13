/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║  BAUMPFLEGE CONRAD – ZENTRALE KONFIGURATION              ║
 * ║                                                          ║
 * ║  Alle Angaben hier eintragen — gilt für alle Seiten.     ║
 * ║  Datei speichern → auf Netlify hochladen → fertig.       ║
 * ╚══════════════════════════════════════════════════════════╝
 */

var SITE_CONFIG = {

  // ── 1. IHRE DOMAIN ──────────────────────────────────────────
  // Ohne trailing slash. Wichtig für SEO (Canonical URLs).
  // Beispiel: "https://www.baumpflege-muster.de"
  domain: "https://www.IHRE-DOMAIN.de",

  // ── 2. KONTAKTDATEN ─────────────────────────────────────────
  company:  "Baumpflege Conrad GmbH",
  phone:    "+49 (0) XX XXXXXXXX",     // ← Ihre echte Telefonnummer
  email:    "info@baumpflege-conrad.de",
  address:  "Musterstraße 1",          // ← Ihre echte Adresse
  zip:      "81234",                   // ← Ihre echte PLZ
  city:     "München",
  region:   "Bayern",
  country:  "Deutschland",

  // ── 3. RECHTLICHE ANGABEN ───────────────────────────────────
  legal: {
    managing_director: "Benjamin Conrad",
    register_court:    "Amtsgericht München",
    register_number:   "HRB XXXXXX",       // ← Ihre HRB-Nummer
    vat_id:            "DE XXXXXXXXX",     // ← Ihre USt-ID
    chamber:           "Handwerkskammer für München und Oberbayern",
    insurance:         "Name der Berufshaftpflichtversicherung" // ← optional
  }

  // ── HINWEIS KONTAKTFORMULAR ─────────────────────────────────
  // Das Formular läuft über Netlify Forms — kein externer Dienst,
  // kein API-Key nötig. Eingaben erscheinen im Netlify-Dashboard:
  // Site → Forms → "kontakt"
  // E-Mail-Benachrichtigung: Site → Forms → Notifications

};

// ═══════════════════════════════════════════════════════════════
// AB HIER NICHTS ÄNDERN — automatische Initialisierung
// ═══════════════════════════════════════════════════════════════
(function(){
  if(typeof document === 'undefined') return;

  var cfg = SITE_CONFIG;
  var page = window.location.pathname.split('/').pop() || 'index.html';
  var isPlaceholder = cfg.domain.indexOf('IHRE-DOMAIN') !== -1;

  // 1. Canonical URL absolut setzen
  var can = document.getElementById('canonical-url')
         || document.querySelector('link[rel="canonical"]');
  if(can && !isPlaceholder){
    can.href = cfg.domain + '/' + page;
  }

  // 2. JSON-LD: __DOMAIN__ und DOMAIN_PLACEHOLDER ersetzen
  if(!isPlaceholder){
    document.querySelectorAll('script[type="application/ld+json"]').forEach(function(s){
      s.textContent = s.textContent
        .replace(/__DOMAIN__/g, cfg.domain)
        .replace(/DOMAIN_PLACEHOLDER/g, cfg.domain)
        .replace(/https:\/\/www\.IHRE-DOMAIN\.de/g, cfg.domain);
    });
  }

  // 3. data-config Attribute befüllen
  document.querySelectorAll('[data-config]').forEach(function(el){
    var keys = el.getAttribute('data-config').split('.');
    var val = cfg;
    keys.forEach(function(k){ val = val && val[k]; });
    if(val && typeof val === 'string'){
      el.textContent = val;
    }
  });

  // 4. Telefon-Links aktualisieren
  var phone = cfg.phone.replace(/[^+\d]/g, '');
  document.querySelectorAll('a[href^="tel:"]').forEach(function(a){
    a.href = 'tel:' + phone;
  });

  // 5. E-Mail-Links aktualisieren
  document.querySelectorAll('a[href^="mailto:"]').forEach(function(a){
    if(a.href.indexOf('?') === -1){ // nicht das Formular-Fallback
      a.href = 'mailto:' + cfg.email;
    }
  });

})();
