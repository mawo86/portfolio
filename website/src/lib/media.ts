// Build-Zeit-Check für Higgsfield-Assets in public/media/.
// Fehlt eine Datei, rendern die Komponenten einen sauberen Fallback,
// statt ein kaputtes <img> oder <video> auszuliefern.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MEDIA_DIR = fileURLToPath(new URL('../../public/media/', import.meta.url));

export function hasMedia(file: string): boolean {
  return fs.existsSync(path.join(MEDIA_DIR, file));
}

export function mediaUrl(file: string): string {
  return `${import.meta.env.BASE_URL}media/${file}`;
}

// Aufmacherbilder der Artikel: public/media/blog/<slug>.webp. Alt-Text und Bildausschnitt
// stehen hier, weil die Artikel-Markdowns unverändert bleiben. Fehlt ein Eintrag, ist das
// Bild dekorativ (alt="") und MediaImage zeigt ohne Datei nur die Tonfläche.
export interface ArticleImage {
  file: string;
  alt: string;
  /** Tailwind-Klasse für object-position, als vollständiger String (Tailwind muss sie finden). */
  position?: string;
}

const articleImages: Partial<Record<string, Omit<ArticleImage, 'file'>>> = {
  'angebot-aus-anfrage-mit-ki': {
    alt: 'Werkbank in einer Werkstatt mit Werkzeug, Werkstücken und einem Tablet, das eine technische Zeichnung zeigt',
    position: 'object-[72%_55%]',
  },
};

export function articleImage(slug: string): ArticleImage {
  const entry = articleImages[slug];
  return { file: `blog/${slug}.webp`, alt: entry?.alt ?? '', position: entry?.position };
}
