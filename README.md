# Baumpflege Conrad – Website Setup

## Schnellstart (5 Schritte)

### 1. Domain & Kontaktdaten eintragen
Öffne `site.config.js` und ersetze alle Werte:
```js
domain:   "https://www.IHRE-DOMAIN.de",
phone:    "+49 89 XXXXXXX",
address:  "Musterstraße 1",
zip:      "81234",
...
```

### 2. Formspree einrichten (echtes Kontaktformular)
1. Gehe zu https://formspree.io → kostenlos anmelden
2. "New Form" → Ihre E-Mail eingeben → Form-ID kopieren (z.B. `xpznqkab`)
3. In `site.config.js` eintragen: `formspree_id: "xpznqkab"`
4. Fertig – Nachrichten kommen direkt per E-Mail an

### 3. Bilder ersetzen
Lege eigene Fotos in den Ordner `bilder/` und benenne sie:
```
bilder/
  baumpflege-seilklettertec05s.jpg   ← Hero-Hintergrund
  baumpflege-seilklettertec02s.jpg   ← Über-uns: Hauptbild
  baumpflege-seilklettertec06s.jpg   ← Über-uns: oben rechts
  baumpflege-seilklettertec04s.jpg   ← Über-uns: unten rechts
  baumpflege-seilklettertec27s.jpg   ← Galerie: groß links
  baumpflege-seilklettertec03s.jpg   ← Galerie: oben mitte
  baumpflege-seilklettertec21s.jpg   ← Galerie: unten mitte
```
Oder Dateinamen in `index.html` anpassen.

**Empfohlene Bildgröße:** min. 1200×800px, JPG, <300KB je Bild

### 4. Impressum ausfüllen
In `impressum.html` alle gelb markierten Felder ersetzen:
- Straße & Hausnummer
- PLZ
- HRB-Nummer (Handelsregister)
- USt-ID
- Versicherung

### 5. Auf Webspace hochladen
Den gesamten Ordnerinhalt (inkl. `bilder/`) in das
Webroot-Verzeichnis Ihres Hostings hochladen (`public_html` / `httpdocs`).

---

## Dateistruktur

```
/
├── index.html          Startseite
├── baumpflege.html     Leistungsseite Baumpflege
├── baumkontrolle.html  Leistungsseite Baumkontrolle
├── baumfaellung.html   Leistungsseite Baumfällung
├── garten.html         Leistungsseite Garten & Forst
├── team.html           Teamseite
├── kontakt.html        Kontaktseite mit Formular
├── impressum.html      Impressum (⚠️ ausfüllen!)
├── datenschutz.html    Datenschutzerklärung
├── style.css           Gemeinsames Stylesheet
├── main.js             Gemeinsames JavaScript
├── site.config.js      ← Zentrale Konfiguration
└── bilder/             ← Eigene Fotos hierher
    ├── baumpflege-seilklettertec05s.jpg
    └── ...
```

---

## Technische Hinweise

- **Kein PHP, kein Server nötig** – rein statisch
- **Kontaktformular** läuft über Formspree (gratis bis 50 Nachrichten/Monat)
- **Cookie-Einwilligung** wird im localStorage gespeichert
- **SEO**: Canonical URLs und strukturierte Daten werden automatisch
  aus `site.config.js` gesetzt
- **Google Fonts**: werden von externem Server geladen. Für maximalen
  Datenschutz: Schriften herunterladen und lokal in `style.css` einbinden

---

## Bei Fragen

Diese Website wurde mit Claude (claude.ai) erstellt.
