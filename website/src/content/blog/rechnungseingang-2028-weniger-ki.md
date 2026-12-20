---
title: "Warum dein Rechnungseingang ab 2028 weniger KI braucht"
description: "Ab 2028 sind Rechnungen zwischen Firmen im Inland grundsätzlich E-Rechnungen. Das Lesen übernimmt dann ein Parser. KI bleibt für Ausnahmen und wandert vom Lesen zum Prüfen."
date: 2026-12-31
tags: ["E-Rechnung", "Buchhaltung", "KI", "Automatisierung"]
draft: true
category: "Automatisierung"
---

Am 1. Januar 2027 endet für Firmen mit mehr als 800.000 € Umsatz die Übergangszeit beim Ausstellen von E-Rechnungen. Ein Jahr später gilt die Pflicht für alle Unternehmen im Inland.

Meine These: Für diese Rechnungen brauchst du zum Lesen keine KI, sondern einen Parser. KI bleibt für die Ausnahmen und wandert vom Lesen zum Prüfen. Im [Vergleich der vier Wege vom September](/blog/rechnungseingang-technik-vergleich) war der XML-Parser der Weg, der nichts kostet. Ab 2028 trägt er die Hauptlast.

<figure>
  <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80" alt="Stapel Rechnungen neben Laptop und Taschenrechner auf einem Schreibtisch" />
  <figcaption>Wenn das Lesen einfacher wird, rückt das Prüfen nach vorn. (Foto: Unsplash)</figcaption>
</figure>

## Was sich 2027 und 2028 ändert

| Zeitpunkt | Wer | Was |
|---|---|---|
| Seit 1.1.2025 | Alle Unternehmen | E-Rechnungen empfangen können |
| Ab 1.1.2027 | Inländische Unternehmen mit mehr als 800.000 € Umsatz im Vorjahr | E-Rechnungen an andere Firmen im Inland ausstellen |
| Bis 31.12.2027 | Alle anderen | PDF oder Papier bleibt erlaubt, EDI-Verfahren laufen unverändert weiter |
| Ab 1.1.2028 | Alle Unternehmen im Inland | E-Rechnungen ausstellen |

Die Schwelle zählt der Gesetzgeber nach dem Umsatz des Vorjahres, für 2027 also nach 2026. Wer genau bei 800.000 € liegt, gehört noch zur Übergangsregel. Quellen: [ZDH](https://www.zdh.de/ueber-uns/fachbereich-steuern-und-finanzen/elektronische-rechnung/), [IHK Stuttgart](https://www.ihk.de/stuttgart/fuer-unternehmen/recht-und-steuern/steuerrecht/steuermeldungen/e-rechnungen-5864496), [IHK Magdeburg](https://www.ihk.de/magdeburg/recht/allgemeine-rechtsauskuenfte-1/steuerrecht/obligatorische-e-rechnungen-ab-2025-6195316).

Der ZDH erwähnt eine Forderung, die Ausstellungspflicht auf den 1.1.2028 zu verschieben. Beschlossen ist das nicht.

## Was das für das Lesen heißt

Der Anteil an XML steigt. Bei ZUGFeRD steckt das XML im PDF, und nach Auffassung des Bundesfinanzministeriums sind bei Abweichungen die Daten des strukturierten Teils maßgebend. Das lesbare PDF ist dann nur die Darstellung.

Damit trägt Weg 1 aus dem Septemberartikel künftig die Hauptlast. Ein Parser liest das XML in Millisekunden, die Fehlerquote geht gegen null, die Kosten auch. Ein Sprachmodell auf XML loszulassen kostet Geld und bringt nichts.

> Wer heute ein KI-Projekt für die Rechnungserfassung plant, sollte es als Übergang planen und das Budget in den Abgleich stecken.

## Wo KI bleibt

Nicht jede Rechnung wird eine E-Rechnung. Diese Fälle bleiben:

**Kleinbeträge bis 250 € brutto.** Tankquittung, Bewirtung, Büromaterial aus dem Laden. Sie sind dauerhaft ausgenommen (§ 33 UStDV). Dazu kommen Fahrausweise (§ 34 UStDV).

**Kleinunternehmer.** Ihre Leistungen sind dauerhaft ausgenommen (§ 34a UStDV). Auch wer selbst Kleinunternehmer ist, muss E-Rechnungen aber empfangen können.

**Rechnungen aus dem Ausland.** Die Pflicht gilt für Umsätze zwischen inländischen Unternehmen. Rechnungen aus dem Ausland kommen weiter als PDF, Scan oder Foto.

**Privatpersonen und Sonderfälle.** Rechnungen an Endverbraucher sind ebenso ausgenommen wie steuerfreie Umsätze nach § 4 Nr. 8 bis 29 UStG.

**Lieferscheine und Fotos.** Sie sind keine Rechnungen, spielen aber beim Abgleich eine Rolle und kommen nie als XML.

**Fehlerhafte E-Rechnungen.** Das XML fehlt, ist unvollständig oder passt nicht zum PDF. Für solche Fälle braucht der Workflow einen Plan B, und der liest das PDF mit einem Sprachmodell.

Für diese Fälle gilt weiter, was im Septemberartikel steht: Beträge nachrechnen, Bankdaten gegen den Lieferantenstamm prüfen.

## Wohin KI wandert: vom Lesen zum Prüfen

Wenn das Lesen billig wird, entsteht der Wert beim Prüfen. Dabei helfen ein Sprachmodell oder feste Regeln:

**Abgleich mit Bestellung und Lieferschein.** Stimmen Menge und Preis? Wurde überhaupt geliefert?

**Preis- und Mengenabweichungen.** Der Lieferant hat den Preis angehoben, ohne es anzukündigen. Das fällt im Abgleich auf, nicht beim Lesen.

**Dubletten.** Dieselbe Rechnung als PDF per Mail und später als E-Rechnung über das Portal.

**Plausibilität.** Ein Betrag, der weit über dem liegt, was der Lieferant sonst berechnet. Eine neue IBAN bei einem alten Lieferanten.

**Vorschläge für die Kontierung.** Das Modell schlägt vor, ein Mensch bestätigt.

Bei den Bankdaten hilft inzwischen auch die Bank: Seit dem 9. Oktober 2025 gleichen Banken bei Euro-Überweisungen den Namen mit der IBAN ab ([Verbraucherzentrale Hamburg](https://www.vzhh.de/themen/finanzen/konto-karte/banken-pruefen-name-iban-bei-ueberweisungen)). Das hilft gegen ausgetauschte IBANs. Es gilt aber nicht für Überweisungen nach Großbritannien und in die Schweiz ([Deutsche Handwerks Zeitung](https://www.deutsche-handwerks-zeitung.de/neue-iban-pruefung-was-sich-fuer-ihre-rechnungen-aendert-368178/)). Die eigene Prüfung gegen den Lieferantenstamm bleibt sinnvoll.

Ein Beispiel aus der Gastronomie: Ein Tool wie RechnungsWächter gleicht Rechnungen mit Lieferscheinen ab und meldet laut Nutzerbewertungen auf OMR Preisänderungen von Lieferanten. Ich kenne es nicht aus eigener Nutzung.

## Für kleine Betriebe

Ein Buchhaltungsprogramm oder DATEV Unternehmen online über die Kanzlei reicht. Beide empfangen E-Rechnungen und lesen das XML direkt. Für PDFs gibt es eine Belegerkennung, deren Qualität je nach Anbieter schwankt. Ein eigenes KI-Projekt brauchst du nicht.

Bei rund 100 Rechnungen im Monat lohnt sich kein eigener Workflow. Prüf stattdessen, ob dein Programm Rechnungen mit Bestellungen abgleichen kann, falls bei dir viele Rechnungen eine Bestellung haben. Das bringt mehr als bessere Erkennung.

## Für Mittelständler mit ERP

Die Reihenfolge aus dem Septemberartikel bleibt: erst Parser, dann Dokumenten-KI bei Tausenden Standard-PDFs im Monat, dann Sprachmodell für Sonderfälle. Die Gewichte verschieben sich aber. Plan das Sprachmodell als Übergang und steck das Budget in Parser, Toleranzen und Abgleich.

Wer Business Central nutzt: Microsoft bietet einen Agenten für Eingangsrechnungen an. Ob er im Rechnungseingang Deutsch voll unterstützt, ist laut [cloudmagazin](https://www.cloudmagazin.com/2026/12/03/angebote-schneller-schreiben-ki-agent-in-business-central/) offen.

## Dein nächster Schritt

Zähl eine Woche lang, wie viele Rechnungen als E-Rechnung, als PDF und auf Papier ankommen. Trag die drei Zahlen in den [Rechnungseingangs-Check](/rechnungseingang-check) ein. Er sagt dir, welcher Weg bei dir die Hauptlast trägt, und schätzt, wie hoch dein Anteil an E-Rechnungen 2028 sein dürfte. Was KI in der Buchhaltung sonst kann, steht in [KI in der Buchhaltung](/blog/ki-in-der-buchhaltung).

Stand: 20. Dezember 2026. Keine Steuerberatung, für deinen Fall frag deine Kanzlei.
