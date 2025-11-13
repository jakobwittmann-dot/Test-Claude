# Jakob Wittmann - Personal Website

Eine moderne, responsive One-Pager Website für Jakob Wittmann, Doctoral Researcher in AI & Business Process Management an der Universität Bayreuth.

## 🌟 Features

- **Responsive Design** - Optimiert für Desktop, Tablet und Mobile
- **Moderne UI** - Professionelles, akademisches Design mit Animationen
- **Smooth Scrolling** - Flüssige Navigation zwischen Sektionen
- **Performance-optimiert** - Schnelle Ladezeiten ohne externe Dependencies
- **SEO-freundlich** - Meta-Tags und semantisches HTML

## 📋 Inhalte

Die Website präsentiert folgende Bereiche:

1. **Hero Section** - Vorstellung und Kernbotschaft
2. **Über mich** - Akademischer Werdegang, Vision & USPs
3. **Forschungsschwerpunkte** - PIIS Trinity System, Projekte, Methoden
4. **Industrie-Erfahrung** - Kooperationen und technische Expertise
5. **Lehre & Betreuung** - Betreuungsstil und Abschlussarbeiten
6. **Publikationen** - Papers und Konferenzbeiträge
7. **Blog** - Knowledge Sharing Kategorien
8. **Kontakt** - Kontaktdaten und Vernetzung

## 🚀 Installation & Verwendung

### Lokale Ansicht

1. Repository klonen oder Dateien herunterladen
2. `index.html` in einem Browser öffnen

Das war's! Keine Build-Schritte oder Dependencies notwendig.

### Hosting-Optionen

#### Option 1: GitHub Pages
1. Repository auf GitHub erstellen
2. In den Repository-Settings unter "Pages" die `main` Branch als Quelle auswählen
3. Die Website ist verfügbar unter `https://[username].github.io/[repository-name]`

#### Option 2: Netlify
1. Drag & Drop der Dateien auf [Netlify Drop](https://app.netlify.com/drop)
2. Oder: GitHub Repository mit Netlify verbinden

#### Option 3: Vercel
1. GitHub Repository mit [Vercel](https://vercel.com) verbinden
2. Automatisches Deployment bei jedem Push

## 📁 Dateistruktur

```
.
├── index.html          # Hauptdatei mit HTML-Struktur
├── styles.css          # Styling und Responsive Design
├── script.js           # Interaktivität und Animationen
└── README.md           # Diese Datei
```

## 🎨 Anpassungen

### Farben ändern

In `styles.css` die CSS-Variablen am Anfang der Datei anpassen:

```css
:root {
    --primary-color: #1a365d;
    --secondary-color: #2563eb;
    --accent-color: #3b82f6;
    /* ... weitere Farben */
}
```

### Inhalte aktualisieren

Einfach die entsprechenden Bereiche in `index.html` bearbeiten:

- **Kontaktdaten**: Suche nach `kontakt@example.com` und ersetze durch echte Daten
- **Social Links**: Ersetze `#` in den Social Media Links durch echte URLs
- **Publikationen**: Ergänze die Liste unter `#publications`
- **Blog Posts**: Bei Bedarf Blog-Beiträge hinzufügen

### Bilder hinzufügen

Um ein Profilbild hinzuzufügen:

1. Bild im Projektordner speichern (z.B. `profile.jpg`)
2. In `index.html` im Hero-Bereich hinzufügen:

```html
<div class="hero-image">
    <img src="profile.jpg" alt="Jakob Wittmann">
</div>
```

## 🔧 Technische Details

- **Pure HTML/CSS/JavaScript** - Keine Frameworks oder Build-Tools
- **Modern CSS** - Flexbox, Grid, CSS Variables
- **Vanilla JavaScript** - Intersection Observer API, Smooth Scrolling
- **Mobile-First** - Responsive Breakpoints bei 768px und 480px

## 📱 Browser-Kompatibilität

Getestet und funktioniert in:
- Chrome (aktuell)
- Firefox (aktuell)
- Safari (aktuell)
- Edge (aktuell)

## 📝 TODO / Erweiterungen

- [ ] Echte Kontaktdaten einfügen
- [ ] Social Media Links hinzufügen
- [ ] Publikationsliste vervollständigen
- [ ] Profilbild hinzufügen
- [ ] Blog-Funktion implementieren (optional)
- [ ] Kontaktformular hinzufügen (optional)
- [ ] Google Analytics integrieren (optional)

## 📄 Lizenz

© 2025 Jakob Wittmann. Alle Rechte vorbehalten.

## 🤝 Kontakt

Bei Fragen oder Anpassungswünschen:
- E-Mail: [wird noch eingefügt]
- LinkedIn: [wird noch eingefügt]

---

**Hinweis**: Diese Website wurde als professioneller One-Pager für akademische Zwecke entwickelt. Alle Inhalte basieren auf realen Informationen und Projekten.
