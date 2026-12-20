// Entscheidungslogik des Rechnungseingangs-Checks. Reine Funktion ohne DOM, damit sie testbar ist.
// Aufruf: bewerte(eingaben) -> { ok: false, fehler } | { ok: true, ... }

/** @typedef {'keins' | 'programm' | 'datev' | 'erp'} System */
/** @typedef {'kaum' | 'haelfte' | 'meiste'} Bestellbezug */
/** @typedef {'ueber' | 'bis' | 'klein' | 'unbekannt'} Umsatz */
/** @typedef {'ohne-programm' | 'programm' | 'kanzlei' | 'erp-sprachmodell' | 'erp-dokumenten-ki'} WegKuerzel */

/**
 * @typedef {Object} Eingaben
 * @property {number} e Rechnungen pro Woche als E-Rechnung (mit XML)
 * @property {number} p Rechnungen pro Woche als PDF ohne XML
 * @property {number} s Rechnungen pro Woche auf Papier, als Scan oder Foto
 * @property {number} anteil Anteil der PDF- und Papierrechnungen von Inlandsfirmen über 250 € brutto (0 bis 1)
 * @property {System} system Womit der Betrieb heute arbeitet
 * @property {Bestellbezug} bestellbezug Wie viele Rechnungen eine Bestellung oder einen Lieferschein haben
 * @property {boolean} freigabe Müssen mehrere Personen freigeben?
 * @property {Umsatz | '' | null} [umsatz] Gesamtumsatz 2026 (optional)
 */

/**
 * @typedef {Object} Ergebnis
 * @property {true} ok
 * @property {WegKuerzel} wegKuerzel
 * @property {string} hauptweg
 * @property {string} begruendung
 * @property {string | null} erklaerung Halbsatz zu Dokumenten-KI und Sprachmodell, nur beim ERP-Weg
 * @property {string | null} hinweis
 * @property {string[]} zusaetze
 * @property {string[]} schritte höchstens drei
 * @property {string[]} ausgang
 * @property {number} wocheGesamt
 * @property {number} monat
 * @property {number} nonXmlMon
 * @property {number} xmlHeute Prozent
 * @property {number} xml2028 Prozent, Schätzung
 * @property {boolean} klein
 */

export const WOCHEN_PRO_MONAT = 4.33;
export const KLEIN_GRENZE = 100;
export const DOKUMENTEN_KI_GRENZE = 2000;

const SYSTEME = ['keins', 'programm', 'datev', 'erp'];
const BESTELLBEZUG = ['kaum', 'haelfte', 'meiste'];
const UMSAETZE = ['ueber', 'bis', 'klein', 'unbekannt'];

const AUSNAHME_250 = 'Kleinbeträge bis 250 € brutto sind ausgenommen.';

/** @param {unknown} v */
function istGanzeZahl(v) {
  return typeof v === 'number' && Number.isFinite(v) && Number.isInteger(v) && v >= 0 && v <= 1_000_000;
}

/**
 * @param {Partial<Eingaben>} eingaben
 * @returns {{ ok: false, fehler: string } | Ergebnis}
 */
export function bewerte(eingaben) {
  const { e, p, s, anteil, system, bestellbezug, freigabe, umsatz } = eingaben ?? {};

  if (![e, p, s].every(istGanzeZahl)) {
    return { ok: false, fehler: 'Gib ganze Zahlen ab 0 ein, ohne Komma und ohne Minus.' };
  }
  const ee = /** @type {number} */ (e);
  const pp = /** @type {number} */ (p);
  const ss = /** @type {number} */ (s);
  const T = ee + pp + ss;
  if (T <= 0) {
    return { ok: false, fehler: 'Gib mindestens eine Zahl größer 0 ein.' };
  }
  if (typeof anteil !== 'number' || !Number.isFinite(anteil) || anteil < 0 || anteil > 1) {
    return { ok: false, fehler: 'Wähle bei Frage 4 eine Antwort.' };
  }
  if (!SYSTEME.includes(/** @type {string} */ (system))) {
    return { ok: false, fehler: 'Wähle bei Frage 5 eine Antwort.' };
  }
  if (!BESTELLBEZUG.includes(/** @type {string} */ (bestellbezug))) {
    return { ok: false, fehler: 'Wähle bei Frage 6 eine Antwort.' };
  }
  if (typeof freigabe !== 'boolean') {
    return { ok: false, fehler: 'Wähle bei Frage 7 Ja oder Nein.' };
  }
  if (umsatz && !UMSAETZE.includes(umsatz)) {
    return { ok: false, fehler: 'Wähle bei Frage 8 eine der Antworten oder lass sie leer.' };
  }

  const nonXml = pp + ss;
  const monat = Math.round(T * WOCHEN_PRO_MONAT);
  const nonXmlMon = Math.round(nonXml * WOCHEN_PRO_MONAT);
  const xmlHeute = Math.round((100 * ee) / T);
  const xml2028 = Math.round((100 * (ee + nonXml * anteil)) / T);
  const klein = monat < KLEIN_GRENZE;

  /** @type {WegKuerzel} */
  let wegKuerzel;
  let hauptweg;
  let begruendung;
  let erklaerung = null;
  let hinweis = null;
  let wegSchritt;

  if (system === 'keins') {
    wegKuerzel = 'ohne-programm';
    hauptweg = 'Buchhaltungsprogramm oder DATEV Unternehmen online mit deiner Kanzlei';
    begruendung =
      'E-Rechnungen musst du seit 2025 empfangen können. Ein Ordner reicht dafür nicht. ' +
      'Ein Programm liest XML direkt und bringt eine Belegerkennung für PDFs mit. Ein eigenes KI-Projekt brauchst du nicht.';
    wegSchritt = 'Such dir mit deiner Kanzlei ein Buchhaltungsprogramm oder DATEV Unternehmen online aus.';
  } else if (system === 'programm' || system === 'datev') {
    wegKuerzel = system === 'datev' ? 'kanzlei' : 'programm';
    hauptweg = 'Dein Programm reicht';
    begruendung =
      'Es empfängt E-Rechnungen und bringt eine Belegerkennung für PDFs mit. Kläre mit deiner Kanzlei, wie die Belege dorthin kommen.';
    wegSchritt = 'Kläre mit deiner Kanzlei, wie die Belege zu ihr kommen.';
  } else {
    const mitDokumentenKi = nonXmlMon >= DOKUMENTEN_KI_GRENZE;
    wegKuerzel = mitDokumentenKi ? 'erp-dokumenten-ki' : 'erp-sprachmodell';
    hauptweg = mitDokumentenKi
      ? 'Parser zuerst, Dokumenten-KI für Standard-PDFs, Sprachmodell für Sonderfälle'
      : 'Parser zuerst, Sprachmodell für den Rest';
    begruendung =
      'Erst prüfen, ob eine E-Rechnung vorliegt, und die mit einem Parser lesen. ' +
      (mitDokumentenKi
        ? 'Bei diesem Volumen lohnt sich für Standard-PDFs eine Dokumenten-KI, ein Sprachmodell fängt die Sonderfälle auf.'
        : 'Alles andere liest ein Sprachmodell, bei diesem Volumen reicht das.');
    erklaerung =
      'Dokumenten-KI heißt: ein Dienst mit vortrainierten Rechnungsmodellen, der Standardlayouts liest. ' +
      'Ein Sprachmodell versteht auch Sonderfälle und Fotos, kostet pro Seite aber mehr.';
    wegSchritt = mitDokumentenKi
      ? 'Setz einen Parser für E-Rechnungen auf, dazu Dokumenten-KI für Standard-PDFs.'
      : 'Setz einen Parser für E-Rechnungen auf und lass den Rest ein Sprachmodell lesen.';
    hinweis =
      'Nutzt du Business Central: Microsoft bietet einen Agenten für Eingangsrechnungen. ' +
      'Ob er Deutsch voll unterstützt, war im Dezember 2026 offen.';
  }

  /** @type {string[]} */
  const zusaetze = [];
  if (bestellbezug === 'meiste') {
    zusaetze.push(
      'Dein größter Hebel ist der Abgleich mit Bestellung und Lieferschein: falsche Preise, Mengen, doppelte Rechnungen. ' +
        'Prüf, ob dein Programm das kann. Das bringt mehr als bessere Erkennung.'
    );
  } else if (bestellbezug === 'haelfte') {
    zusaetze.push(
      'Bei etwa der Hälfte deiner Rechnungen gibt es eine Bestellung oder einen Lieferschein. ' +
        'Prüf, ob dein Programm den Abgleich dafür kann, er fängt falsche Preise, Mengen und doppelte Rechnungen ab.'
    );
  }
  if (freigabe && system !== 'erp') {
    zusaetze.push(
      'Für Freigaben durch mehrere Personen brauchst du einen Freigabe-Ablauf, etwa in DATEV oder einer Suite wie Candis.'
    );
  }
  if (klein) {
    zusaetze.push(`Bei rund ${monat} Rechnungen im Monat lohnt sich kein eigenes Automatisierungsprojekt.`);
  }
  if (xml2028 >= 80 && system === 'erp') {
    zusaetze.push('Plan das Sprachmodell als Übergang. Investier in Parser und Abgleich.');
  }

  /** @type {string[]} */
  const ausgang = [];
  if (umsatz === 'ueber') {
    ausgang.push('Ab 1.1.2027 musst du Firmen im Inland E-Rechnungen schicken.');
  } else if (umsatz === 'bis') {
    ausgang.push('2027 darfst du noch PDF oder Papier schicken, ab 2028 nicht mehr.');
  } else if (umsatz === 'klein') {
    ausgang.push('Du musst keine E-Rechnungen ausstellen. Empfangen musst du sie trotzdem können.');
  } else if (umsatz === 'unbekannt') {
    ausgang.push(
      'Ab 1.1.2027 musst du Firmen im Inland E-Rechnungen schicken, wenn dein Gesamtumsatz 2026 über 800.000 € lag.',
      '2027 darfst du noch PDF oder Papier schicken, wenn er bis 800.000 € lag, ab 2028 nicht mehr.',
      'Maßgeblich ist der Gesamtumsatz 2026.'
    );
  }
  if (ausgang.length) ausgang.push(AUSNAHME_250);

  const schritte = [wegSchritt, ...zusaetze].slice(0, 3);

  return {
    ok: true,
    wegKuerzel,
    hauptweg,
    begruendung,
    erklaerung,
    hinweis,
    zusaetze,
    schritte,
    ausgang,
    wocheGesamt: T,
    monat,
    nonXmlMon,
    xmlHeute,
    xml2028,
    klein,
  };
}
