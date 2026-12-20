# BILDER.md

Bildmotive für das Tonflächen-Raster (Stand 2026-12-15). Vorgaben stehen in `DESIGN.md`: Higgsfield MCP mit **Nano Banana 3** (Standbild), optional **Happy Wan** (ruhiger Loop). Den exakten Modellnamen vor der Generierung mit `models_explore` prüfen. Ablage in `public/media/`, WebP, höchstens 400 KB, lange Kante 1600 px.

## So kommt ein Bild auf die Seite

- `MediaImage` (`src/components/MediaImage.astro`) prüft beim Build mit `hasMedia()`, ob die Datei in `public/media/` liegt. Wenn ja, wird das Bild angezeigt. Wenn nein, bleibt eine neutrale Tonfläche ohne Text stehen.
- Artikelbilder heißen `public/media/blog/<slug>.webp`. Sie erscheinen im Artikelkopf rechts und, wenn der Artikel der neueste ist, groß auf der Startseite und in der Blog-Übersicht.
- Alt-Text und Bildausschnitt eines Artikelbilds kommen in `articleImages` in `src/lib/media.ts`. Ohne Eintrag gilt das Bild als dekorativ (`alt=""`).
- Bildstil für alle Motive: ruhig, aufgeräumt, viel Weißraum, kühle helle Töne passend zu Material Light. Keine erkennbaren Personen, keine Logos, keine Schrift im Bild, keine erfundenen Kunden oder Projekte.

## Erledigt

| Datei | Slot | Motiv | Alt-Text |
|---|---|---|---|
| `hero.webp` | Startseite, Hero rechts oben (4:3) | Weißes Segelflugzeug über Hügeln mit Talnebel | Weißes Segelflugzeug über bewaldeten Hügeln, im Tal liegt Nebel |
| `blog/angebot-aus-anfrage-mit-ki.webp` | Aufmacher des Artikels „Vom Anfrage-PDF zum Angebotsentwurf“ (3:2) | Werkstatt mit Werkbank und Tablet | Werkbank in einer Werkstatt mit Werkzeug, Werkstücken und einem Tablet, das eine technische Zeichnung zeigt |
| `ueber-mich.webp` | Startseite, Über mich (4:3) | Landschaft im Morgennebel | Landschaft in Ostwestfalen-Lippe im Morgennebel |

## Offen: Artikelbilder

Format 3:2, Motiv im mittleren Drittel, damit es im hohen Kopf-Ausschnitt (Artikel) und im breiten Ausschnitt (Startseite) funktioniert. Die Prompts sind Entwürfe auf Englisch, weil die Modelle damit verlässlicher arbeiten. Jeder Prompt bekommt den Stilzusatz: *calm editorial photograph, soft cool daylight, generous negative space, muted blue and grey palette, no people, no text, no logos*.

| Datei (`public/media/blog/…`) | Artikel | Prompt-Entwurf |
|---|---|---|
| `rechnungseingang-technik-vergleich.webp` | E-Rechnung, OCR oder Sprachmodell | Neat stack of paper invoices next to a laptop on a light desk, a single envelope slightly apart |
| `ki-jobs-mittelstand-zahlen.webp` | KI und Jobs: Was die Zahlen wirklich sagen | Empty modern office row of desks in morning light, one desk lamp on |
| `ki-jobs-zukunft.webp` | KI ersetzt keine Jobs, aber KI-Nutzer ersetzen Nicht-Nutzer | Two identical workbenches, one with a laptop and tidy tools, the other empty, soft light |
| `ki-sap-fico.webp` | KI für SAP FI/CO | Printed controlling report with bar charts on a light desk, pen and calculator beside it |
| `ki-team-aufbauen.webp` | Ein KI-Team aufbauen | Meeting table with five empty chairs and notebooks, large window, calm |
| `microsoft-copilot-bewertung.webp` | Microsoft Copilot im Unternehmenseinsatz | Laptop with a blurred office document on screen, coffee cup, bright minimal desk |
| `ki-im-hr.webp` | KI im HR | Neat row of application folders on a light shelf, one folder pulled out |
| `email-automatisierung-ki.webp` | E-Mail-Automatisierung mit KI | Wooden letter trays sorted into three stacks on a white desk |
| `ki-projekte-scheitern.webp` | Warum KI-Projekte scheitern | Unfinished paper model of a bridge on a table, a few pieces lying beside it |
| `erster-ki-pilot.webp` | Dein erster KI-Pilot in 4 Wochen | Wall calendar with four weeks, a single blue marker line across it |
| `ki-in-der-buchhaltung.webp` | KI in der Buchhaltung | Ring binders and a receipt scanner on a tidy office shelf |
| `ki-im-vertrieb.webp` | KI im Vertrieb | Desk with a phone headset, a printed price list and a laptop, cool light |
| `eu-ai-act-mittelstand.webp` | EU AI Act | Thick printed regulation document with tabs on a light desk, reading glasses beside it |
| `ki-daten-eingeben.webp` | Welche Daten darf ich in KI-Tools eingeben? | Folder with a lock clasp next to a closed laptop, minimal composition |
| `ki-und-dsgvo.webp` | KI und DSGVO | Filing cabinet drawer half open with neatly labelled blank folders |
| `ki-im-kundenservice.webp` | KI im Kundenservice | Service counter with a bell and a small sign holder without text, bright room |
| `zapier-vs-n8n.webp` | Zapier vs n8n | Two different sets of cables neatly coiled side by side on a white surface |
| `ki-angst-im-team.webp` | KI-Angst im Team | Open office door into a bright room, view from a slightly darker corridor |
| `ki-glossar-entscheider.webp` | KI-Glossar für Entscheider | Open dictionary-like book with blank pages and index tabs, soft light |
| `ein-jahr-ki.webp` | Ein Jahr KI im Alltag | Paper notebook with twelve tabs on a desk, the last tab blue |
| `ki-fehler-einfuehrung.webp` | Die 7 häufigsten Fehler bei der KI-Einführung | Seven paper cards on a table, one turned over, calm overhead view |
| `ki-roi-berechnen.webp` | KI-ROI berechnen | Calculator, ruler and a sheet with a simple line chart on a light desk |
| `sprachmodell-erklaert.webp` | Was ein Sprachmodell wirklich kann | Library shelf with rows of identical light grey books, one slightly pulled out |
| `nordvpn-sicher-arbeiten.webp` | Warum ein VPN zum Arbeitsalltag gehört | Laptop on a cafe table by a window, blurred street outside, cool tones |
| `chatgpt-vs-claude-unternehmen.webp` | ChatGPT vs Claude | Two identical notebooks side by side, one open, one closed, overhead view |
| `ki-prozesse-identifizieren.webp` | 5 Zeichen, dass ein Prozess nach KI schreit | Conveyor of identical paper forms on a light table, repetitive pattern |
| `ki-strategie-erste-schritte.webp` | KI-Strategie: Wo du anfangen solltest | Stone steps leading up a gentle hill in morning mist |
| `mein-ki-os.webp` | Mein KI-OS | Tidy home office desk with laptop, notebook and a small plant, morning light |
| `mein-ki-toolkit.webp` | Mein KI-Toolkit | Flat lay of a laptop, notebook, pen and headphones on a light grey surface |
| `n8n-erster-workflow.webp` | n8n: Dein erster Workflow | Simple model railway switch on a white table, two tracks diverging |
| `prompts-die-funktionieren.webp` | Die 5 Prompts, die ich täglich nutze | Five index cards in a row on a desk, the first one slightly raised |
| `sap-ki-integration.webp` | KI trifft SAP | Server room corridor, clean and bright, cool blue light |
| `idee-validieren-mit-ki.webp` | Eine Idee in zwei Stunden prüfen | Hourglass on a light desk next to a blank notepad |
| `app-bauen-ohne-programmierer.webp` | App gebaut ohne Programmierer zu sein | Smartphone lying on a workbench next to a sketchbook with simple screen wireframes |
| `ki-automatisierung-mittelstand.webp` | KI-Automatisierung im Mittelstand | Bright small manufacturing hall, tidy, one machine running, no people |

## Offen: Kategoriebilder (optional, im Layout noch nicht vorgesehen)

Falls später die Themenfilter oder Kategorieseiten ein Bild bekommen: je eine ruhige Fläche pro Kategorie, Format 1:1, Ablage `public/media/kategorie/<name>.webp`. Dafür braucht es zuerst einen Slot im Layout.

| Datei | Kategorie | Prompt-Entwurf |
|---|---|---|
| `kategorie/strategie.webp` | Strategie | Chess board on a light table, only a few pieces left, soft light |
| `kategorie/automatisierung.webp` | Automatisierung | Close-up of interlocking gears in light grey metal, shallow depth of field |
| `kategorie/grundlagen.webp` | Grundlagen | Stack of plain light books with a pencil on top |
| `kategorie/branchen.webp` | Branchen | Aerial view of a small business park in morning mist |
| `kategorie/tools-setup.webp` | Tools & Setup | Pegboard with a few neatly hung hand tools, white wall |
| `kategorie/sap-enterprise.webp` | SAP & Enterprise | Glass office facade reflecting a pale sky |
| `kategorie/datenschutz.webp` | Datenschutz | Closed metal padlock on a light linen surface |
| `kategorie/erfahrungsbericht.webp` | Erfahrungsbericht | Open travel journal with blank pages and a pen, window light |
