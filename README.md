# Persönliche Portfolio-Webseite (Bewerbungsprojekt) 

Willkommen in meinem ersten Webentwicklungs-Projekt! Diese Webseite habe ich im Rahmen meiner **Umschulung 
zur Fachinformatiker/in für Anwendungsentwicklung (FIAE)** entwickelt, um meinen Werdegang, meine technischen
Grundlagen sowie meine bisherigen Praxisprojekte für ein Praktikum vorzustellen.

## 🚀 Live-Demo
**[Hier geht es zur Live-Webseite](https://zoranatv.github.io/MeinBewerbung/)**

## ✨ Funktionen & Inhalte der Webseite

- **Strukturierte Sektionen:** Übersichtlicher Aufbau mit *Hero-Bereich, Über mich, Einblick in meine Umschulung, Meine Skills & Stärken* (Tech-Stack & Soft Skills), einer interaktiven *Lernweg-Timeline, Projketkarten* und *Kontaktbereich*.
- **Dark/Light Mode:** Umschaltbares Farbschema über CSS Custom Properties (Variablen) und JavaScript.
- **Interaktive Projektkarten:** Ein- und Ausblenen technischer Projektdetails per Button-Klick sowie direkte Verlinkung zu den GitHub-Repositories (inkl. meines Python-Konsolenprojekts NewYearShop).
- **Komfort-Funktionen:** One-Click-Kopierfunktion für den Kontakthinweis über die Clipboard-API mit Statusmeldung, aktive Menüpunkt-Hervorhebung (active-link) und dynamische Jahreszahl im Footer.
- **Responsive Design:** Optimierte Darstellung für Desktop, Tablet und Smartphone mittels CSS Grid, Flexbox und Media Queries (768px & 480px).
- **Datenschutz & Rechtssicherheit:** Umsetzung nach dem Prinzip der *Datensparsamkeit* (keine Cookies oder Tracking-Tools) sowie transparenter Hinweis im Footer zu Hosting (*GitHub Pages*) und privater Nutzung (*DDG / DSGVO*).

## 🛠️ Verwendete Technologien & Architektur 

- **HTML5:** Semantische Strukturierung der Inhalte (`<header>`, `<nav>`, `<section>`, `<footer>`) mit deutscher Sprachauszeichnung (`lang="de"`).
- **CSS3 (Modularer Aufbau)**
   - Aufteilung in fünf übersichtliche Komponenten (componenten) (navbar.css, hero.css, sections.css, projects.css, footer.css), zentral eingebunden über style.css.
   - Einsatz von **CSS Custom Properties** für konsistente Farben, Schatten und Theme-Wechsel.
- **JavaScript (Vanilla JS - main.js):** 
   - Event-Listener und DOM-Manipulation für Theme-Switch, Projekt-Details, Navigation und Clipboard-Funktion.

## 📂 Projektstruktur
```
MeinBewerbung/
├──index.html                    # Hauptseite mit allen Portfolio-Sektionen
├──style.css                     # Globale Styles, CSS-Variablen & Media Queries
├──main.js                       # Interaktive Funktionen (Dark Mode, Details, Copy)
├──README.md                     # Projektdokumentation
├──componenten/
│    ├──navbar.css               # Navigation & Theme-Button
│    ├──hero.css                 # Kopfbereich & Profilbild
│    ├──section.css              # Über mich, Skills-Boxen & Lernweg-Timeline
│    ├──projects.css             # Projekt-Grid, Karten & aufklappbare Details
│    └──footer.css               # Kontaktbereich & Copy-Button
└──Public/
    └──img
        └──profilAska.png        # Profilbild
```

## 🚀 Weiterführende Projekte auf GitHub

* **[NewYearShop] (https://github.com/ZoranaTV/NewYearShop):** Modulare Python-Konsolenanwendung mit Warenkorb-, Rabatt- und Steuerlogik.
* **[Patientenverwaltung] (https://github.com/ZoranaTV/Patientenverwaltung):** Grafische Desktop-Anwendung in Python mit Tkinter (GUI) und relationaler SQLite-Datenbank.