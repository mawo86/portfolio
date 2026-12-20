# DESIGN.md

Design-Vorgaben für busche.cloud. Gilt für alle neuen Seiten, Komponenten und Bilder. Technische Details zum Build stehen in `../CLAUDE.md`.

## Leitprinzip

**Sehr minimalistisch, sehr schlicht, dabei elegant.**

- Weniger Elemente, mehr Weißraum. Im Zweifel weglassen.
- Eine klare Hierarchie pro Seite: eine Hauptaussage, ein Signal (Primärfarbe), der Rest ruhig.
- Keine Deko ohne Funktion: keine Verläufe als Selbstzweck, keine Schatten-Stapel, keine Icon-Teppiche, keine überladenen Badges.
- Eleganz kommt aus Typografie, Abständen und Proportionen, nicht aus Effekten.
- Bewegung ist sparsam und ruhig (siehe Scroll-Effekte).

## Visuelles System "Material Light"

- **Farben:** Grund Weiß (`ink-900`), Tonfläche `ink-800` #F0F4F9, Text Anthrazit (`bone-50` #1F1F1F), Primärfarbe Google-Blau (`brand-600` #0B57D0). Nur heller Modus.
- **Tonflächen** (`tonal.blue/green/yellow/red/purple/teal` plus `-900`-Textfarben in `tailwind.config.mjs`) tragen Bedeutung, sie sind keine Dekoration. Pro Ansicht nur wenige einsetzen.
- **Rollen:** ink = Fläche, bone = Text, brand = Signal.
- **Fonts** (selbst gehostet): Manrope (Display), Roboto (Body), JetBrains Mono (Code).
- **Formen:** Pill-Buttons, Karten mit feiner Kontur statt Schatten, Hero als Tonfläche `rounded-[28px] bg-ink-800`.
- **Logo:** Wortmarke in `src/components/Logo.astro`.

## Tech Stack (Design-relevant)

- Astro, Tailwind, MDX, Pagefind. Details und Befehle in `../CLAUDE.md`.
- **Scroll-Effekte:** Sollen eingesetzt werden, aber dezent und im Sinn des Leitprinzips (sanftes Einblenden, ruhiges Parallax, kein Effekt-Overload). Respektiert `prefers-reduced-motion`. Kein schweres JS: das Größen-Budget (`npm run check:budget`) bleibt eingehalten.
- **Bilder:** Kommen über den **Higgsfield MCP**. Genutzte Modelle: **Nano Banana 3** und **Happy Wan**. Den exakten Modellnamen vor der Generierung mit `models_explore` im MCP prüfen. Generierte Bilder landen in `public/media/` (vgl. `src/lib/media.ts`), mit Alt-Text und im Budget (Bilder max. 400 KB, WebP/AVIF bevorzugt).
- **Bildstil:** ruhig, aufgeräumt, viel Weißraum, passend zu Material Light (kühle, helle Töne). Keine erfundenen Personen, Kunden oder Projekte als Belege.

## Offen

- Abstände und Typo-Skala als feste Werte festhalten.
- Konkrete Scroll-Effekte festlegen (welche Elemente, welche Dauer).
- Prompt-Vorlagen für die Bildgenerierung ergänzen.
