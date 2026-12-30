# Änderungen / Changelog

## 63 – 30.12.2026

**Neu**
- Bank: Kontoauszug als PDF einlesen (Volksbank/Atruvia und ähnliche Text-PDFs), nicht nur CSV. Mit Summenprüfung (alter Stand + Umsätze = neuer Stand) und Anzeige des Kontoinhabers.
- Automatische Zuordnung: Überweisungen ans eigene Konto (Privatentnahme/-einlage), Bareinzahlung und Abhebung am Automaten (Umbuchung Kasse ↔ Bank), Steuerzahlungen mit Steuerjahr aus dem Verwendungszweck, Bankgebühren und Kontoabschluss, Umsatzsteuer auf Bankgebühren als Vorsteuer, Porto, Rückzahlung Soforthilfe, Online-Einkäufe (Klarna, Temu …) zum Prüfen.
- Zurückgegebene Lastschriften: Abbuchung und Rückgabe heben sich auf und werden nicht gebucht.
- Schutz vor Doppelungen auch zwischen PDF und CSV desselben Zeitraums.

## 62 – 27.12.2026

**Sicherheit**
- PDF-Bibliotheken jsPDF 4.2.1 und PDF.js 6.5.438 sowie ZIP-Baustein fflate 0.8.4: bekannte Sicherheitslücken geschlossen.
- Namen von Bereichen und Kategorien werden überall als reiner Text ausgegeben (vorher konnte darin Programmcode stecken).
- Präparierte ZIP-Dateien mit falschen Größenangaben werden abgewiesen.

**Neu**
- Quittungen sind bei neuen Betrieben ausgeschaltet und lassen sich nach einem Hinweis zur Kassenpflicht einschalten. Bestehende Betriebe behalten sie.
- Google-Abgleich ohne eigene Client-ID möglich, sobald der Anbieter seine in `anbieter.js` einträgt.
- Bauanleitung für Apple App Store und Google Play (`build-app.yml`).
- Nutzungsbedingungen ergänzt: keine elektronische Kasse, Updates.

## 61 – 27.12.2026

**Neu**
- DATEV-Export: Buchungsstapel mit Konto, Steuerschlüssel und Belegnummer, einzeln oder im Paket für das Steuerbüro.
- DATEV-Daten vom Steuerbüro einlesen, mit Vorschau und Schutz vor Doppelungen.
- Rechnungen und Unterlagen per E-Mail mit Anhang senden, mit Versandvermerk.
- Rechnungen mit mehreren Seiten: Übertrag, Fußzeile und Seitenzahl auf jeder Seite.
- Darstellung wählbar: Auto, Hell, Dunkel.

**Behoben**
- Die Fußzeile mit Steuernummer und Bankverbindung stand bei mehrseitigen Rechnungen nur auf der letzten Seite.
- Stornierte Rechnungen ließen sich in einem Sonderfall noch bearbeiten.
- Schlecht lesbare Knöpfe im Dunkelmodus.

**Verbessert**
- Bekannte Händler bekommen die passende Kategorie von selbst, Unsicheres wird nachgefragt.
- Rechnungsliste aufgeräumt: wichtige Knöpfe vorn, der Rest unter „Weitere“.

## 60 – 26.12.2026
- Automatische verschlüsselte Sicherung, Wiederherstellungspunkte, Passwortabfrage bei heiklen Schritten.

## 59 und früher
- „Heute zu tun“, Preisrechner, Bank-Import, Kassenbuch, E-Rechnung, Google-Drive-Abgleich, Gesamtarchiv.
