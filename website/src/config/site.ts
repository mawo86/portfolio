// Zentrale Konfiguration für externe URLs und Site-Metadaten.
// Hier ändern, statt einzelne Astro-Dateien anzufassen.

export const links = {
  linkedin: 'https://linkedin.com/in/marlon-b-26203116a',
  newsletter: 'https://buttondown.com/api/emails/embed-subscribe/buschecloud',
};

// Eigenes Produkt (Seite /heiraten-sich). `ref` ist die Kampagnen-Kennung, die heiraten-sich.de
// bis zum Konfigurator mitnimmt (dort in der Datenschutzerklärung beschrieben).
export const heiratenSich = {
  name: 'Heiraten sich',
  domain: 'heiraten-sich.de',
  home: 'https://heiraten-sich.de/?ref=busche-cloud',
  base: 'https://heiraten-sich.de',
};

export const site = {
  url: 'https://busche.cloud',
  title: 'Busche Cloud',
  author: 'Marlon Busche',
  locale: 'de_DE',
};
