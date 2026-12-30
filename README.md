# Mein Geldverteiler

**Wissen, was dir wirklich gehört: Einnahmen, Ausgaben, Rechnungen, Kassenbuch und Steuerrücklagen für Kleinunternehmer und Ein-Personen-Betriebe in Deutschland.**

Version 63 · Deutsch · iPhone, iPad, Android, Windows, macOS, Linux · [English](README.en.md)

[**App öffnen**](https://mikimaus85.github.io/Geldverteiler/) · [Werbeseite](https://mikimaus85.github.io/Geldverteiler/werbung.html) · [Hilfe](https://mikimaus85.github.io/Geldverteiler/support.html) · [Datenschutz](https://mikimaus85.github.io/Geldverteiler/datenschutz.html) · [Impressum](https://mikimaus85.github.io/Geldverteiler/impressum.html)

<p><img src="bild-dashboard.jpg" width="230" alt="Dashboard mit privat verfügbarem Betrag"> <img src="bild-rechnungen.jpg" width="230" alt="Rechnungsliste"> <img src="bild-datev.jpg" width="230" alt="Paket und DATEV für das Steuerbüro"></p>

## Was die App kann

| Bereich | Funktionen |
|---|---|
| **Privat verfügbar** | eine Zahl nach Umsatzsteuer, Einkommensteuer, Gewerbesteuer, Fixkosten und Reserve |
| **Einnahmen** | bar, PayPal und Bank, eigene Bereiche je Branche, Gebühren, auf Wunsch Quittungen für verbuchte Bareinnahmen |
| **Ausgaben** | Belege als PDF oder Foto, erkennt Betrag, Datum, Händler und Umsatzsteuer, warnt vor Doppelbuchungen |
| **Rechnungen** | alle Pflichtangaben, fortlaufende Nummer, Übertrag auf jeder Seite, QR-Code, Storno, Mahnung, E-Rechnung (XRechnung) |
| **Konten** | Bank, Kasse, PayPal, Kontoauszug als CSV, Kassenbuch als PDF, Kassensturz |
| **Steuerbüro** | DATEV-Buchungsstapel (EXTF 700), DATEV-Daten einlesen, Monatspaket als ZIP, Monatsabschluss |
| **Versand** | Rechnungen und Unterlagen per E-Mail mit Anhang |
| **Kundschaft** | Kundenliste mit Besuchen, Terminen und Umsatz, Löschung nach DSGVO |
| **Schutz** | Verschlüsselung AES-256, automatische Sperre, automatische Sicherung, Änderungsprotokoll |

Die Daten liegen auf dem eigenen Gerät. Einen Server des Anbieters gibt es nicht. Der Abgleich zwischen Geräten läuft auf Wunsch verschlüsselt über das eigene Google Drive.

## Installieren

- **iPhone und iPad:** Link in Safari öffnen → Teilen → **Zum Home-Bildschirm**.
- **Android:** Link in Chrome öffnen → Menü → **App installieren**.
- **Windows, macOS, Linux:** Link in Chrome oder Edge öffnen → Installieren-Symbol in der Adresszeile.

Nach dem ersten Öffnen funktioniert die App auch ohne Internet.

## Update hochladen

1. ZIP in der Dateien-App antippen. Es entsteht ein Ordner mit allen Dateien.
2. Auf github.com das Repository öffnen: **Add file → Upload files**.
3. Alle Dateien aus dem Ordner auswählen und **Commit changes** tippen. Die alten Dateien werden ersetzt.
4. Nach ein bis zwei Minuten die App öffnen. Sie lädt die neue Fassung selbst. Die Daten bleiben erhalten.

Wer eigene Änderungen an `index.html` macht, muss in `sw.js` die Zeile `VERSION` hochzählen. Sonst behalten die Geräte die alte Fassung.

## Dateien in diesem Repository

| Datei | Zweck |
|---|---|
| `index.html` | die komplette App |
| `sw.js`, `manifest.webmanifest` | Offline-Betrieb und Symbol |
| `anbieter.js` | Anbieter-Angaben für Impressum und Datenschutz |
| `impressum.html`, `datenschutz.html`, `nutzungsbedingungen.html`, `support.html`, `werbung.html` | öffentliche Seiten |
| `jspdf.umd.min.js`, `pdf.min.js`, `pdf.worker.min.js`, `jbig2_nowasm_fallback.js`, `openjpeg_nowasm_fallback.js`, `LICENSE-*.txt` | PDF-Bibliotheken mit Lizenz, lokal eingebunden |
| `icon-*.png`, `favicon-32.png`, `bild-*.jpg` | Symbole und Bilder für diese Seite |
| `build-app.yml`, `package.json`, `capacitor.config.json`, `PrivacyInfo.xcprivacy` | Bau der Android- und iOS-App |
| `README*.md`, `CHANGELOG.md`, `LICENSE.md`, `SECURITY.md`, `sbom.json` | Dokumentation, Stückliste der Bausteine |

## Technik

Eine einzige HTML-Datei ohne Framework. Speicher: IndexedDB, mit Passwortschutz verschlüsselt (AES-256-GCM, PBKDF2 mit 600.000 Runden). PDF mit jsPDF, Lesen mit pdf.js. Es werden keine Dienste Dritter geladen. GitHub Pages: **Settings → Pages → Deploy from a branch → main**.

## Grenzen

Die App rechnet mit Planungswerten. Sie ersetzt weder Steuerberatung noch Finanzbuchhaltung und ist kein elektronisches Kassensystem mit technischer Sicherheitseinrichtung (TSE). DATEV ist eine Marke der DATEV eG; die App ist kein Produkt der DATEV eG und nicht von ihr geprüft.

## Kontakt und Lizenz

Miroslav Bojanic · bojanicm041285@gmail.com · Sicherheitslücken siehe [SECURITY.md](SECURITY.md).
© 2026 Miroslav Bojanic, alle Rechte vorbehalten, siehe [LICENSE.md](LICENSE.md). Änderungen: [CHANGELOG.md](CHANGELOG.md).
