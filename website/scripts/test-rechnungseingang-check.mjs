// Test der Entscheidungslogik ohne Abhängigkeit: node scripts/test-rechnungseingang-check.mjs
import assert from 'node:assert/strict';
import { bewerte } from '../src/lib/rechnungseingang-check.mjs';

let fehler = 0;
function fall(name, fn) {
  try {
    fn();
    console.log(`ok   ${name}`);
  } catch (err) {
    fehler++;
    console.error(`FAIL ${name}\n     ${err.message.split('\n').join('\n     ')}`);
  }
}

const basis = { e: 0, p: 0, s: 0, anteil: 0.75, system: 'programm', bestellbezug: 'kaum', freigabe: false };
const hat = (r, teil) => r.zusaetze.some(z => z.includes(teil));

fall('1 kein Programm, klein', () => {
  const r = bewerte({ ...basis, e: 2, p: 10, s: 3, system: 'keins' });
  assert.equal(r.ok, true);
  assert.match(r.hauptweg, /^Buchhaltungsprogramm oder DATEV/);
  assert.equal(r.wegKuerzel, 'ohne-programm');
  assert.equal(r.monat, 65);
  assert.equal(r.xmlHeute, 13);
  assert.equal(r.xml2028, 78);
  assert.equal(r.klein, true);
  assert.ok(hat(r, 'kein eigenes Automatisierungsprojekt'));
  assert.ok(!hat(r, 'Abgleich'));
});

fall('2 Programm, Abgleich, nicht klein', () => {
  const r = bewerte({ ...basis, e: 5, p: 25, s: 2, anteil: 0.9, bestellbezug: 'meiste' });
  assert.equal(r.hauptweg, 'Dein Programm reicht');
  assert.equal(r.wegKuerzel, 'programm');
  assert.ok(hat(r, 'größter Hebel'));
  assert.equal(r.xmlHeute, 16);
  assert.equal(r.xml2028, 92);
  assert.equal(r.monat, 139);
  assert.equal(r.klein, false);
});

fall('3 ERP, Sprachmodell, kein Freigabe-Zusatz', () => {
  const r = bewerte({ ...basis, e: 40, p: 300, s: 60, system: 'erp', bestellbezug: 'meiste', freigabe: true });
  assert.equal(r.hauptweg, 'Parser zuerst, Sprachmodell für den Rest');
  assert.equal(r.wegKuerzel, 'erp-sprachmodell');
  assert.equal(r.nonXmlMon, 1559);
  assert.ok(hat(r, 'größter Hebel'));
  assert.ok(!hat(r, 'Freigabe'));
  assert.equal(r.xmlHeute, 10);
  assert.equal(r.xml2028, 78);
  assert.ok(r.erklaerung && r.hinweis);
});

fall('4 ERP, Dokumenten-KI', () => {
  const r = bewerte({ ...basis, e: 100, p: 500, s: 100, anteil: 0.5, system: 'erp', bestellbezug: 'haelfte' });
  assert.match(r.hauptweg, /^Parser zuerst, Dokumenten-KI/);
  assert.equal(r.wegKuerzel, 'erp-dokumenten-ki');
  assert.equal(r.nonXmlMon, 2598);
  assert.equal(r.xmlHeute, 14);
  assert.equal(r.xml2028, 57);
});

fall('5 nur Nullen: Validierungsfehler', () => {
  const r = bewerte({ ...basis });
  assert.equal(r.ok, false);
  assert.equal(r.fehler, 'Gib mindestens eine Zahl größer 0 ein.');
});

fall('6 Programm, Freigabe, klein', () => {
  const r = bewerte({ ...basis, e: 8, p: 4, s: 0, anteil: 0.5, freigabe: true });
  assert.equal(r.hauptweg, 'Dein Programm reicht');
  assert.ok(hat(r, 'Freigabe-Ablauf'));
  assert.equal(r.monat, 52);
  assert.equal(r.klein, true);
  assert.equal(r.xmlHeute, 67);
  assert.equal(r.xml2028, 83);
});

fall('7 DATEV, abgeschwächter Abgleich', () => {
  const r = bewerte({ ...basis, e: 3, p: 12, s: 5, system: 'datev', bestellbezug: 'haelfte' });
  assert.equal(r.hauptweg, 'Dein Programm reicht');
  assert.equal(r.wegKuerzel, 'kanzlei');
  assert.ok(hat(r, 'etwa der Hälfte'));
  assert.ok(!hat(r, 'größter Hebel'));
  assert.equal(r.monat, 87);
  assert.equal(r.xmlHeute, 15);
  assert.equal(r.xml2028, 79);
});

fall('Validierung: negativ, Komma, NaN, Text', () => {
  for (const wert of [-1, 1.5, NaN, Infinity, '3', null, undefined]) {
    assert.equal(bewerte({ ...basis, e: wert, p: 5 }).ok, false, `e=${String(wert)}`);
  }
});

fall('Validierung: Auswahlfelder', () => {
  assert.equal(bewerte({ ...basis, e: 1, system: 'x' }).ok, false);
  assert.equal(bewerte({ ...basis, e: 1, bestellbezug: 'x' }).ok, false);
  assert.equal(bewerte({ ...basis, e: 1, anteil: 2 }).ok, false);
  assert.equal(bewerte({ ...basis, e: 1, freigabe: 'ja' }).ok, false);
  assert.equal(bewerte({ ...basis, e: 1, umsatz: 'x' }).ok, false);
});

fall('Eigene Ausgangsrechnung', () => {
  const o = u => bewerte({ ...basis, e: 1, umsatz: u }).ausgang;
  assert.deepEqual(o(undefined), []);
  assert.deepEqual(o(''), []);
  assert.match(o('ueber')[0], /Ab 1\.1\.2027/);
  assert.match(o('bis')[0], /ab 2028 nicht mehr/);
  assert.match(o('klein')[0], /keine E-Rechnungen ausstellen/);
  assert.equal(o('unbekannt').length, 4);
  for (const u of ['ueber', 'bis', 'klein', 'unbekannt']) assert.match(o(u).at(-1), /250 €/);
});

fall('Schritte höchstens drei, Reihenfolge der Zusätze', () => {
  const r = bewerte({ ...basis, e: 1, p: 1, s: 0, anteil: 0.9, freigabe: true, bestellbezug: 'meiste' });
  assert.ok(r.schritte.length <= 3);
  assert.equal(r.schritte.length, 4 > 3 ? 3 : 0);
  assert.ok(r.zusaetze[0].includes('größter Hebel'));
  assert.ok(r.zusaetze[1].includes('Freigabe'));
  assert.ok(r.zusaetze[2].includes('Automatisierungsprojekt'));
});

fall('Randfall: nur Papier, Grenze klein bei 100', () => {
  assert.equal(bewerte({ ...basis, s: 23 }).klein, false); // 23 * 4.33 = 99,59 -> 100
  assert.equal(bewerte({ ...basis, s: 22 }).klein, true); // 95,26 -> 95
  const r = bewerte({ ...basis, s: 10 });
  assert.equal(r.xmlHeute, 0);
});

if (fehler) {
  console.error(`\n${fehler} Test(s) fehlgeschlagen.`);
  process.exit(1);
}
console.log('\nAlle Tests grün.');
