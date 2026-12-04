/* ------------------------------------------------------------------
   mathe-themen.js
   9 kindgerechte Mathe-Themen für die 3. Klasse Volksschule (Raum 1000):
     1. groessen     – Längen & Gewichte (m/cm, km/m, kg/g)
     2. geld         – Geld: Euro & Cent (Kommaschreibweise, Verdoppeln, Halbieren, Alltag)
     3. hunderter    – Über den Hunderter: Einer & Zehner, Ergänzen, Rechenschlangen, Päckchen
     4. stellenwert  – Zahlen zerlegen, H/Z/E, Nachbarn & Ordnen
     5. runden       – Runden auf Z/H & Überschlagen
     6. uhr          – Analoge Uhr (SVG) ablesen & weiterrechnen
     7. geometrie    – Formen, Körper, Spiegelachsen & Würfelgebäude (SVG)
     8. mauern       – Rechenmauern & Rechendreiecke
     9. schriftlich  – Schriftliches Addieren & Subtrahieren Schritt für Schritt
   ------------------------------------------------------------------ */
(function (umgebung, factory) {
  "use strict";
  var modul = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = modul;
  } else {
    umgebung.MATHE_THEMEN = modul;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var THEMEN = [
    {
      id: "groessen",
      symbol: "📏",
      titel: "Längen & Gewichte",
      kurz: "Meter, Zentimeter, Kilometer, Kilogramm und Gramm umrechnen",
      anzahl: 8
    },
    {
      id: "geld",
      symbol: "💶",
      titel: "Geld: Euro & Cent",
      kurz: "Cent & Euro mit Komma umwandeln, verdoppeln, halbieren und im Alltag rechnen",
      anzahl: 8,
      unterthemen: [
        { id: "gemischt", titel: "Gemischt", merksatz: "1 Euro = 100 Cent · Lies jede Aufgabe in Ruhe und achte auf die Nullen nach dem Komma!" },
        { id: "cent_zu_euro", titel: "Cent → Euro", merksatz: "100 Cent = 1 Euro. Bei Cent → Euro steht das Komma zwei Stellen von rechts (z. B. 8 c = 0,08 €)." },
        { id: "euro_zu_cent", titel: "Euro → Cent & Zerlegen", merksatz: "1 Euro = 100 Cent. Bei Euro → Cent multiplizieren wir mit 100 (z. B. 5,02 € = 502 c)." },
        { id: "verdoppeln", titel: "Verdoppeln", merksatz: "Das Doppelte bedeutet mal 2. Du kannst den Betrag auch zweimal zusammenzählen." },
        { id: "halbieren", titel: "Halbieren", merksatz: "Die Hälfte bedeutet durch 2. Prüfe dein Ergebnis, indem du es wieder verdoppelst!" }
      ]
    },
    {
      id: "hunderter",
      symbol: "💯",
      titel: "Über den Hunderter",
      kurz: "Einer und Zehner über und unter den Hunderter rechnen, ergänzen und Rechenschlangen lösen",
      anzahl: 8,
      unterthemen: [
        { id: "gemischt", titel: "Gemischt", merksatz: "Rechne zuerst bis zum Hunderter und dann weiter: 395 + 8 = 395 + 5 + 3 = 403." },
        { id: "einer", titel: "Einer über den Hunderter", merksatz: "Zuerst zum Hunderter: 395 + 8 → 395 + 5 = 400, dann + 3 = 403. Rückwärts genauso: 504 − 7 → 504 − 4 = 500, dann − 3 = 497." },
        { id: "zehner", titel: "Zehnerzahlen", merksatz: "Denk an die kleine Aufgabe: 4 + 3 = 7, also 40 + 30 = 70 und 240 + 30 = 270." },
        { id: "zehner_ueber", titel: "Zehner über den Hunderter", merksatz: "Zurück zum Hunderter und dann weiter: 180 + 50 = 180 + 20 + 30 = 230 · 240 − 60 = 240 − 40 − 20 = 180." },
        { id: "schlangen", titel: "Schlangen & Päckchen", merksatz: "Rechne Schritt für Schritt: Das Ergebnis ist immer der Anfang der nächsten Aufgabe. Bei Päckchen: Was ändert sich von Zeile zu Zeile?" }
      ]
    },
    {
      id: "stellenwert",
      symbol: "🔢",
      titel: "Stellenwert & Nachbarn",
      kurz: "Hunderter, Zehner, Einer zerlegen, Nachbarzahlen & Ordnen",
      anzahl: 8
    },
    {
      id: "runden",
      symbol: "🎯",
      titel: "Runden & Überschlagen",
      kurz: "Auf Zehner und Hunderter runden und geschickt schätzen",
      anzahl: 8
    },
    {
      id: "uhr",
      symbol: "🕐",
      titel: "Analoge Uhr",
      kurz: "Uhrzeiten am Zifferblatt ablesen und Minuten weiterrechnen",
      anzahl: 8
    },
    {
      id: "geometrie",
      symbol: "📐",
      titel: "Geometrie & Spiegelbilder",
      kurz: "Formen, Körper, Spiegelachsen und Würfelgebäude zählen",
      anzahl: 8
    },
    {
      id: "mauern",
      symbol: "🧱",
      titel: "Rechenmauern & Dreiecke",
      kurz: "Zahlenmauern und Rechendreiecke nach oben und rückwärts lösen",
      anzahl: 6
    },
    {
      id: "schriftlich",
      symbol: "✏️",
      titel: "Schriftlich rechnen",
      kurz: "Untereinander plus und minus rechnen – mit kleinem Merkfeld",
      anzahl: 6
    }
  ];

  function zufall(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function waehle(liste) {
    return liste[zufall(0, liste.length - 1)];
  }

  function mische(liste) {
    var kopie = liste.slice();
    for (var i = kopie.length - 1; i > 0; i--) {
      var j = zufall(0, i);
      var tmp = kopie[i];
      kopie[i] = kopie[j];
      kopie[j] = tmp;
    }
    return kopie;
  }

  function rundeAuf(zahl, schritt) {
    return Math.floor((zahl + schritt / 2) / schritt) * schritt;
  }

  var zaehler = 0;
  function neueId(praefix) {
    zaehler += 1;
    return praefix + "-" + zaehler;
  }

  function sammleEinzigartig(generatoren, anzahl) {
    var liste = [];
    var gesehen = new Set();
    var runde = 0;
    var stelle = 0;
    var gemischt = mische(generatoren);
    while (liste.length < anzahl && runde < 20) {
      var gen = gemischt[stelle % gemischt.length];
      stelle += 1;
      if (stelle % gemischt.length === 0) { runde += 1; }
      var aufgabe = null;
      for (var v = 0; v < 40 && !aufgabe; v++) {
        aufgabe = gen();
      }
      if (aufgabe && !gesehen.has(aufgabe.schluessel)) {
        gesehen.add(aufgabe.schluessel);
        liste.push(aufgabe);
      }
    }
    return liste;
  }

  /* =====================================================================
     1. GRÖSSEN (Längen & Gewichte)
     ===================================================================== */

  var SCHAETZ_FRAGEN = [
    { frage: "Wie lang ist ein neuer Bleistift ungefähr?", optionen: ["18 cm", "18 m", "18 km"], richtig: 0, erklaerung: "Ein Bleistift passt in das Federpennal – etwa 18 cm." },
    { frage: "Wie hoch ist eine Zimmertür ungefähr?", optionen: ["20 cm", "2 m", "2 km"], richtig: 1, erklaerung: "Eine Zimmertür ist ungefähr 2 m hoch." },
    { frage: "Wie schwer ist eine ganze Packung Milch (1 Liter)?", optionen: ["10 g", "100 g", "1 kg"], richtig: 2, erklaerung: "1 Liter Milch wiegt ungefähr 1 kg (1000 g)." },
    { frage: "Wie schwer ist ein großer Apfel ungefähr?", optionen: ["150 g", "15 kg", "5 g"], richtig: 0, erklaerung: "Ein Apfel wiegt ungefähr 150 g." },
    { frage: "Wie lang ist ein Schulweg mit dem Bus in die nächste Stadt?", optionen: ["5 cm", "5 m", "5 km"], richtig: 2, erklaerung: "Weite Wege zwischen Orten misst man in Kilometern (km)." },
    { frage: "Wie schwer ist eine Tafel Schokolade meistens?", optionen: ["100 g", "10 kg", "1 g"], richtig: 0, erklaerung: "Eine normale Tafel Schokolade wiegt 100 g." },
    { frage: "Wie breit ist ein Schulheft (A4) ungefähr?", optionen: ["21 cm", "21 m", "2 cm"], richtig: 0, erklaerung: "Ein A4-Heft ist 21 cm breit." },
    { frage: "Wie schwer ist ein kleiner Welpe ungefähr?", optionen: ["3 g", "3 kg", "300 kg"], richtig: 1, erklaerung: "Ein kleiner Welpe wiegt einige Kilogramm (z. B. 3 kg)." }
  ];

  function baueGroessen(anzahl, welt) {
    var figuren = welt === "gabby" ? ["Gabby", "Pandy", "Kuchi", "Carlita"]
      : welt === "doozie" ? ["Doozie", "Puggie", "Paillette", "Swenny"]
      : ["Bluey", "Bingo", "Rusty", "Bandit"];

    var gens = [
      function () {
        var m = zufall(1, 8);
        var cm = waehle([5, 10, 15, 20, 25, 30, 40, 45, 50, 60, 75, 80, 90]);
        var gesamt = m * 100 + cm;
        return {
          id: neueId("gr"), typ: "felder", schluessel: "m2cm|" + gesamt,
          frage: "Rechne in Zentimeter um:",
          ausdruck: m + " m " + cm + " cm =",
          felder: [{ korrekt: gesamt, einheit: "cm", max: 4 }],
          erklaerung: "1 m = 100 cm, also " + m + " m " + cm + " cm = " + gesamt + " cm."
        };
      },
      function () {
        var m = zufall(1, 9);
        var cm = waehle([5, 10, 20, 25, 30, 40, 50, 60, 70, 80, 90]);
        var gesamt = m * 100 + cm;
        return {
          id: neueId("gr"), typ: "felder", schluessel: "cm2m|" + gesamt,
          frage: "Rechne in Meter und Zentimeter um:",
          ausdruck: gesamt + " cm =",
          felder: [
            { korrekt: m, einheit: "m", max: 2 },
            { korrekt: cm, einheit: "cm", max: 2 }
          ],
          erklaerung: gesamt + " cm = " + m + " m " + cm + " cm (100 cm = 1 m)."
        };
      },
      function () {
        var km = zufall(1, 5);
        var m = waehle([0, 100, 200, 250, 300, 500, 750, 800]);
        var gesamt = km * 1000 + m;
        return {
          id: neueId("gr"), typ: "felder", schluessel: "km2m|" + gesamt,
          frage: "Rechne in Meter um:",
          ausdruck: m === 0 ? km + " km =" : km + " km " + m + " m =",
          felder: [{ korrekt: gesamt, einheit: "m", max: 4 }],
          erklaerung: "1 km = 1000 m, also sind es " + gesamt + " m."
        };
      },
      function () {
        var kg = zufall(1, 5);
        var g = waehle([50, 100, 200, 250, 300, 400, 500, 600, 750, 800]);
        var gesamt = kg * 1000 + g;
        return {
          id: neueId("gr"), typ: "felder", schluessel: "kg2g|" + gesamt,
          frage: "Rechne in Gramm um:",
          ausdruck: kg + " kg " + g + " g =",
          felder: [{ korrekt: gesamt, einheit: "g", max: 4 }],
          erklaerung: "1 kg = 1000 g, also " + kg + " kg " + g + " g = " + gesamt + " g."
        };
      },
      function () {
        var kg = zufall(1, 5);
        var g = waehle([100, 200, 250, 300, 500, 600, 750, 900]);
        var gesamt = kg * 1000 + g;
        return {
          id: neueId("gr"), typ: "felder", schluessel: "g2kg|" + gesamt,
          frage: "Rechne in Kilogramm und Gramm um:",
          ausdruck: gesamt + " g =",
          felder: [
            { korrekt: kg, einheit: "kg", max: 2 },
            { korrekt: g, einheit: "g", max: 3 }
          ],
          erklaerung: gesamt + " g = " + kg + " kg " + g + " g (1000 g = 1 kg)."
        };
      },
      function () {
        var p = mische(figuren);
        var langM = 1;
        var langCm = waehle([10, 20, 30, 40, 50]);
        var kurzCm = waehle([55, 65, 75, 80, 85, 90]);
        var diff = (langM * 100 + langCm) - kurzCm;
        return {
          id: neueId("gr"), typ: "felder", schluessel: "diff|" + langCm + "|" + kurzCm,
          frage: p[0] + " hat ein Band mit " + langM + " m " + langCm + " cm. " +
            p[1] + " hat ein Band mit " + kurzCm + " cm. Wie viele Zentimeter ist das Band von " + p[0] + " länger?",
          ausdruck: "",
          felder: [{ korrekt: diff, einheit: "cm", max: 3 }],
          erklaerung: langM + " m " + langCm + " cm = " + (100 + langCm) + " cm. " +
            (100 + langCm) + " − " + kurzCm + " = " + diff + " cm."
        };
      },
      function () {
        var f = waehle(SCHAETZ_FRAGEN);
        return {
          id: neueId("gr"), typ: "auswahl", schluessel: "schaetz|" + f.frage,
          frage: f.frage,
          optionen: f.optionen.slice(),
          richtig: f.richtig,
          erklaerung: f.erklaerung
        };
      }
    ];
    return sammleEinzigartig(gens, anzahl || 8);
  }

  /* =====================================================================
     2. STELLENWERT & NACHBARN
     ===================================================================== */

  function baueStellenwert(anzahl) {
    var gens = [
      function () {
        var h = zufall(1, 9), z = zufall(0, 9), e = zufall(1, 9);
        var zahl = h * 100 + z * 10 + e;
        var teile = [h + " H", z + " Z", e + " E"];
        if (Math.random() < 0.35) { teile = [z + " Z", h + " H", e + " E"]; }
        return {
          id: neueId("st"), typ: "felder", schluessel: "hze-zu|" + zahl,
          frage: "Welche Zahl ergibt sich?",
          ausdruck: teile.join(" + ") + " =",
          felder: [{ korrekt: zahl, einheit: "", max: 4 }],
          erklaerung: h + " Hunderter, " + z + " Zehner und " + e + " Einer ergeben " + zahl + "."
        };
      },
      function () {
        var h = zufall(1, 9), z = zufall(0, 9), e = zufall(0, 9);
        if (z === 0 && e === 0) { e = zufall(1, 9); }
        var zahl = h * 100 + z * 10 + e;
        return {
          id: neueId("st"), typ: "felder", schluessel: "hze-zerleg|" + zahl,
          frage: "Zerlege die Zahl in Hunderter (H), Zehner (Z) und Einer (E):",
          ausdruck: zahl + " =",
          felder: [
            { korrekt: h, einheit: "H", max: 1 },
            { korrekt: z, einheit: "Z", max: 1 },
            { korrekt: e, einheit: "E", max: 1 }
          ],
          erklaerung: zahl + " = " + h + " H + " + z + " Z + " + e + " E."
        };
      },
      function () {
        var zehner = zufall(12, 97) * 10;
        var zahl = zehner + zufall(1, 9);
        return {
          id: neueId("st"), typ: "felder", schluessel: "nz|" + zahl,
          frage: "Trage beide Nachbarzehner ein:",
          ausdruck: "Nachbarzehner von " + zahl + ":",
          felder: [
            { korrekt: zehner, einheit: "und", max: 4 },
            { korrekt: zehner + 10, einheit: "", max: 4 }
          ],
          erklaerung: zahl + " liegt zwischen " + zehner + " und " + (zehner + 10) + "."
        };
      },
      function () {
        var hunderter = zufall(1, 8) * 100;
        var zahl = hunderter + zufall(5, 95);
        return {
          id: neueId("st"), typ: "felder", schluessel: "nh|" + zahl,
          frage: "Trage beide Nachbarhunderter ein:",
          ausdruck: "Nachbarhunderter von " + zahl + ":",
          felder: [
            { korrekt: hunderter, einheit: "und", max: 4 },
            { korrekt: hunderter + 100, einheit: "", max: 4 }
          ],
          erklaerung: zahl + " liegt zwischen " + hunderter + " und " + (hunderter + 100) + "."
        };
      },
      function () {
        var basis = zufall(12, 85) * 10;
        var halb = waehle([10, 20, 50]);
        if (basis + 2 * halb > 1000) { return null; }
        var mitte = basis + halb;
        return {
          id: neueId("st"), typ: "felder", schluessel: "mitte|" + basis + "|" + halb,
          frage: "Welche Zahl liegt genau in der Mitte zwischen " + basis + " und " + (basis + 2 * halb) + "?",
          ausdruck: "",
          felder: [{ korrekt: mitte, einheit: "", max: 4 }],
          erklaerung: "Genau zwischen " + basis + " und " + (basis + 2 * halb) + " liegt " + mitte + "."
        };
      },
      function () {
        var ziffern = mische([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
        var a = ziffern[0] * 100 + ziffern[1] * 10 + ziffern[2];
        var b = ziffern[0] * 100 + ziffern[2] * 10 + ziffern[1];
        var c = ziffern[1] * 100 + ziffern[0] * 10 + ziffern[2];
        var d = ziffern[2] * 100 + ziffern[0] * 10 + ziffern[1];
        var sortiert = Array.from(new Set([a, b, c, d])).sort(function (x, y) { return x - y; });
        if (sortiert.length < 4) { return null; }
        var anzeige = mische(sortiert);
        if (anzeige.every(function (v, i) { return v === sortiert[i]; })) {
          anzeige.reverse();
        }
        return {
          id: neueId("st"), typ: "ordnen", schluessel: "ordnen|" + sortiert.join(","),
          frage: "Klicke die vier Zahlen der Größe nach an – von der kleinsten zur größten:",
          bausteine: anzeige.map(String),
          loesung: sortiert.map(String),
          erklaerung: "Richtige Reihenfolge: " + sortiert.join(" < ") + "."
        };
      }
    ];
    return sammleEinzigartig(gens, anzahl || 8);
  }

  /* =====================================================================
     3. RUNDEN & ÜBERSCHLAGEN
     ===================================================================== */

  function baueRunden(anzahl) {
    var gens = [
      function () {
        var zahl = zufall(111, 989);
        if (zahl % 10 === 0) { return null; }
        var gerundet = rundeAuf(zahl, 10);
        return {
          id: neueId("ru"), typ: "felder", schluessel: "rz|" + zahl,
          frage: "Runde auf den nächsten Zehner (Z):",
          ausdruck: zahl + " \u2248",
          felder: [{ korrekt: gerundet, einheit: "", max: 4 }],
          erklaerung: "Einerstelle ist " + (zahl % 10) +
            (zahl % 10 >= 5 ? " (ab 5 wird aufgerundet)" : " (unter 5 wird abgerundet)") +
            " → " + gerundet + "."
        };
      },
      function () {
        var zahl = zufall(105, 949);
        if (zahl % 100 === 0) { return null; }
        var gerundet = rundeAuf(zahl, 100);
        return {
          id: neueId("ru"), typ: "felder", schluessel: "rh|" + zahl,
          frage: "Runde auf den nächsten Hunderter (H):",
          ausdruck: zahl + " \u2248",
          felder: [{ korrekt: gerundet, einheit: "", max: 4 }],
          erklaerung: "Zehnerstelle ist " + Math.floor((zahl % 100) / 10) +
            (zahl % 100 >= 50 ? " (ab 50 wird aufgerundet)" : " (unter 50 wird abgerundet)") +
            " → " + gerundet + "."
        };
      },
      function () {
        var h1 = zufall(2, 6) * 100;
        var h2 = zufall(1, 3) * 100;
        if (h1 + h2 > 900) { return null; }
        var a = h1 + waehle([-12, -8, -5, 4, 7, 11]);
        var b = h2 + waehle([-11, -7, -4, 5, 8, 12]);
        var ziel = h1 + h2;
        var optionen = [ziel - 100, ziel, ziel + 100].map(String);
        var gemischt = mische(optionen);
        return {
          id: neueId("ru"), typ: "auswahl", schluessel: "ueb-add|" + a + "|" + b,
          frage: "Überschlage im Kopf: Ungefähr wie viel ist " + a + " + " + b + "?",
          optionen: gemischt,
          richtig: gemischt.indexOf(String(ziel)),
          erklaerung: a + " \u2248 " + h1 + " und " + b + " \u2248 " + h2 + " → " + h1 + " + " + h2 + " = " + ziel + "."
        };
      },
      function () {
        var h1 = zufall(5, 9) * 100;
        var h2 = zufall(2, 4) * 100;
        var a = h1 + waehle([-9, -6, -3, 4, 7, 11]);
        var b = h2 + waehle([-8, -5, 3, 6, 9]);
        var ziel = h1 - h2;
        var optionen = [ziel - 100, ziel, ziel + 100].map(String);
        var gemischt = mische(optionen);
        return {
          id: neueId("ru"), typ: "auswahl", schluessel: "ueb-sub|" + a + "|" + b,
          frage: "Überschlage im Kopf: Ungefähr wie viel ist " + a + " \u2212 " + b + "?",
          optionen: gemischt,
          richtig: gemischt.indexOf(String(ziel)),
          erklaerung: a + " \u2248 " + h1 + " und " + b + " \u2248 " + h2 + " → " + h1 + " \u2212 " + h2 + " = " + ziel + "."
        };
      }
    ];
    return sammleEinzigartig(gens, anzahl || 8);
  }

  /* =====================================================================
     4. ANALOGE UHR (SVG-Zifferblatt)
     ===================================================================== */

  function uhrFormat(stunde, minute) {
    return stunde + ":" + (minute < 10 ? "0" + minute : String(minute));
  }

  function uhrSpruch(stunde, minute) {
    var naechste = (stunde % 12) + 1;
    if (minute === 0) { return "Punkt " + stunde + " Uhr"; }
    if (minute === 15) { return "Viertel nach " + stunde; }
    if (minute === 30) { return "Halb " + naechste; }
    if (minute === 45) { return "Viertel vor " + naechste; }
    return uhrFormat(stunde, minute) + " Uhr";
  }

  function baueUhr(anzahl) {
    var gens = [
      function () {
        var stunde = zufall(1, 12);
        var minute = waehle([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
        return {
          id: neueId("uhr"), typ: "uhr-eingabe", schluessel: "uhr-les|" + stunde + "|" + minute,
          frage: "Wie spät ist es auf dieser Uhr? (z. B. 3:25)",
          uhr: { stunde: stunde, minute: minute },
          ziel: { stunde: stunde, minute: minute },
          erklaerung: "Der kleine Zeiger steht bei " + stunde + ", der große bei " + minute + " Minuten → " +
            uhrFormat(stunde, minute) + " Uhr (" + uhrSpruch(stunde, minute) + ")."
        };
      },
      function () {
        var stunde = zufall(1, 12);
        var minute = waehle([0, 10, 15, 20, 25, 30, 40, 45]);
        var dazu = waehle([15, 20, 30, 45]);
        var gesamt = ((stunde % 12) * 60 + minute + dazu) % 720;
        var zielStunde = Math.floor(gesamt / 60) || 12;
        var zielMinute = gesamt % 60;
        return {
          id: neueId("uhr"), typ: "uhr-eingabe", schluessel: "uhr-plus|" + stunde + "|" + minute + "|" + dazu,
          frage: "Wie spät ist es in " + dazu + " Minuten?",
          uhr: { stunde: stunde, minute: minute },
          ziel: { stunde: zielStunde, minute: zielMinute },
          erklaerung: "Jetzt ist es " + uhrFormat(stunde, minute) + " Uhr. Plus " + dazu + " Minuten ergibt " +
            uhrFormat(zielStunde, zielMinute) + " Uhr."
        };
      },
      function () {
        var stunde = zufall(1, 12);
        var minute = waehle([0, 15, 30, 45]);
        var richtigText = uhrSpruch(stunde, minute);
        var falschKandidaten = [
          uhrSpruch((stunde % 12) + 1, minute),
          uhrSpruch(stunde, (minute + 15) % 60),
          uhrSpruch(stunde, (minute + 30) % 60)
        ].filter(function (t) { return t !== richtigText; });
        var optionen = mische([richtigText, falschKandidaten[0], falschKandidaten[1]]);
        return {
          id: neueId("uhr"), typ: "auswahl", schluessel: "uhr-spruch|" + stunde + "|" + minute,
          frage: "Welche Zeit zeigt die Uhr?",
          uhr: { stunde: stunde, minute: minute },
          optionen: optionen,
          richtig: optionen.indexOf(richtigText),
          erklaerung: "Die Uhr zeigt " + uhrFormat(stunde, minute) + " Uhr – das ist „" + richtigText + "“."
        };
      }
    ];
    return sammleEinzigartig(gens, anzahl || 8);
  }

  /* =====================================================================
     5. GEOMETRIE, SPIEGELBILDER & WÜRFELGEBÄUDE (SVG)
     ===================================================================== */

  var FORMEN_FRAGEN = [
    {
      schluessel: "form-quadrat", bild: { art: "quadrat" },
      frage: "Wie heißt diese Figur?",
      optionen: ["Quadrat", "Dreieck", "Kreis"], richtig: 0,
      erklaerung: "Alle 4 Seiten sind gleich lang und alle Ecken sind rechtwinklig → Quadrat."
    },
    {
      schluessel: "form-rechteck", bild: { art: "rechteck" },
      frage: "Wie heißt diese Figur?",
      optionen: ["Quadrat", "Rechteck", "Fünfeck"], richtig: 1,
      erklaerung: "Gegenüberliegende Seiten sind gleich lang, aber es ist länger als hoch → Rechteck."
    },
    {
      schluessel: "form-dreieck", bild: { art: "dreieck" },
      frage: "Wie viele Ecken hat dieses Dreieck?",
      optionen: ["3", "4", "5"], richtig: 0,
      erklaerung: "Ein Dreieck hat immer 3 Ecken und 3 Seiten."
    },
    {
      schluessel: "form-fuenfeck", bild: { art: "fuenfeck" },
      frage: "Wie heißt diese Figur?",
      optionen: ["Viereck", "Fünfeck", "Sechseck"], richtig: 1,
      erklaerung: "Die Figur hat genau 5 Ecken und 5 Seiten → Fünfeck."
    },
    {
      schluessel: "form-sechseck", bild: { art: "sechseck" },
      frage: "Wie viele Ecken hat diese Figur?",
      optionen: ["5", "6", "8"], richtig: 1,
      erklaerung: "Es ist ein Sechseck mit genau 6 Ecken."
    },
    {
      schluessel: "koerper-wuerfel-ecken", bild: { art: "wuerfel" },
      frage: "Wie viele Ecken hat ein Würfel insgesamt?",
      optionen: ["6", "8", "12"], richtig: 1,
      erklaerung: "Ein Würfel hat 4 Ecken oben und 4 Ecken unten – zusammen 8 Ecken."
    },
    {
      schluessel: "koerper-wuerfel-flaechen", bild: { art: "wuerfel" },
      frage: "Wie viele Flächen (Seiten) hat ein Würfel?",
      optionen: ["4", "6", "8"], richtig: 1,
      erklaerung: "Wie ein Spielwürfel mit den Zahlen 1 bis 6: ein Würfel hat 6 Flächen."
    },
    {
      schluessel: "koerper-quader-kanten", bild: { art: "quader" },
      frage: "Wie viele Kanten hat ein Quader insgesamt?",
      optionen: ["8", "10", "12"], richtig: 2,
      erklaerung: "4 Kanten oben, 4 unten und 4 senkrecht – zusammen 12 Kanten."
    },
    {
      schluessel: "spiegel-herz-ja", bild: { art: "spiegel-herz-ja" },
      frage: "Ist die rote gestrichelte Linie eine echte Spiegelachse?",
      optionen: ["Ja, genau gespiegelt", "Nein, das passt nicht"], richtig: 0,
      erklaerung: "Linke und rechte Hälfte des Herzens sind genau spiegelgleich."
    },
    {
      schluessel: "spiegel-rechteck-diag", bild: { art: "spiegel-rechteck-nein" },
      frage: "Ist die rote gestrichelte Linie beim Rechteck eine echte Spiegelachse?",
      optionen: ["Ja, genau gespiegelt", "Nein, beim Falten passt es nicht"], richtig: 1,
      erklaerung: "Faltet man ein längliches Rechteck schräg, liegen die Ecken nicht genau aufeinander."
    },
    {
      schluessel: "spiegel-pfeil-nein", bild: { art: "spiegel-pfeil-nein" },
      frage: "Ist die rote Linie eine echte Spiegelachse?",
      optionen: ["Ja, genau gespiegelt", "Nein, links und rechts sind verschieden"], richtig: 1,
      erklaerung: "Links ist der Schaft, rechts die Spitze – nicht spiegelgleich."
    },
    {
      schluessel: "spiegel-haus-ja", bild: { art: "spiegel-haus-ja" },
      frage: "Ist die rote gestrichelte Linie eine echte Spiegelachse?",
      optionen: ["Ja, genau gespiegelt", "Nein, das passt nicht"], richtig: 0,
      erklaerung: "Dach, Wände und Tür liegen links und rechts genau spiegelbildlich."
    }
  ];

  /* Würfelgebäude als 2D-Höhenmatrix [reiheHintenNachVorne][spalteLinksNachRechts].
     Regel: Hintere Reihen sind immer >= vordere Reihen, damit kein Würfel verdeckt ist. */
  var WUERFEL_BAUTEN = [
    { name: "treppe", gitter: [[2, 1, 1], [1, 1, 0]] },
    { name: "turm-l", gitter: [[3, 1], [1, 1]] },
    { name: "stufe", gitter: [[2, 2], [1, 1]] },
    { name: "ecke", gitter: [[3, 2, 1], [1, 1, 1]] },
    { name: "mauer", gitter: [[2, 3, 2], [1, 1, 1]] },
    { name: "klotz", gitter: [[2, 2, 1], [2, 1, 0]] },
    { name: "klein", gitter: [[2, 1], [2, 1]] },
    { name: "bruecke", gitter: [[3, 1, 3], [1, 0, 1]] }
  ];

  function wuerfelSumme(gitter) {
    var summe = 0;
    for (var r = 0; r < gitter.length; r++) {
      for (var c = 0; c < gitter[r].length; c++) {
        summe += gitter[r][c];
      }
    }
    return summe;
  }

  function baueGeometrie(anzahl) {
    var gens = FORMEN_FRAGEN.map(function (f) {
      return function () {
        return {
          id: neueId("geo"), typ: "auswahl", schluessel: f.schluessel,
          frage: f.frage,
          bild: f.bild,
          optionen: f.optionen.slice(),
          richtig: f.richtig,
          erklaerung: f.erklaerung
        };
      };
    });
    // 3 Würfelgebäude-Generatoren dazumischen, damit in jeder Runde 2–3 vorkommen.
    for (var w = 0; w < 3; w++) {
      gens.push(function () {
        var bau = waehle(WUERFEL_BAUTEN);
        var gesamt = wuerfelSumme(bau.gitter);
        return {
          id: neueId("geo"), typ: "felder", schluessel: "wuerfel|" + bau.name,
          frage: "Wie viele kleine Würfel stecken in diesem Würfelgebäude insgesamt?",
          bild: { art: "wuerfelbau", gitter: bau.gitter },
          ausdruck: "",
          felder: [{ korrekt: gesamt, einheit: "Würfel", max: 2 }],
          erklaerung: "Zähle Turm für Turm: zusammen sind es genau " + gesamt + " Würfel."
        };
      });
    }
    return sammleEinzigartig(gens, anzahl || 8);
  }

  /* =====================================================================
     6. RECHENMAUERN & RECHENDREIECKE
     ===================================================================== */

  function baueMauerAufgabe(rueckwaerts) {
    var a = zufall(18, 160);
    var b = zufall(18, 160);
    var c = zufall(18, 160);
    var m1 = a + b;
    var m2 = b + c;
    var spitze = m1 + m2;
    if (spitze > 900) { return null; }
    // Steine: [spitze] / [m1, m2] / [a, b, c]
    var steine = [
      { id: "sp", wert: spitze, offen: !rueckwaerts },
      { id: "m1", wert: m1, offen: true },
      { id: "m2", wert: m2, offen: !rueckwaerts },
      { id: "a", wert: a, offen: rueckwaerts },
      { id: "b", wert: b, offen: false },
      { id: "c", wert: c, offen: rueckwaerts }
    ];
    return {
      id: neueId("mauer"), typ: "mauer",
      schluessel: "mauer|" + (rueckwaerts ? "r|" : "v|") + a + "|" + b + "|" + c,
      frage: rueckwaerts
        ? "Rechenmauer (Knobel-Version): Zwei Steine unten ergeben zusammen den Stein darüber. Finde die Lücken!"
        : "Rechenmauer: Rechne immer zwei Nachbarsteine zusammen für den Stein darüber.",
      steine: steine,
      erklaerung: "Unten: " + a + ", " + b + ", " + c + " → Mitte: " + m1 + " und " + m2 + " → Spitze: " + spitze + "."
    };
  }

  function baueDreieckAufgabe(rueckwaerts) {
    var i1 = zufall(20, 180);
    var i2 = zufall(20, 180);
    var i3 = zufall(20, 180);
    var a12 = i1 + i2;
    var a23 = i2 + i3;
    var a13 = i1 + i3;
    if (a12 > 500 || a23 > 500 || a13 > 500) { return null; }
    return {
      id: neueId("drei"), typ: "dreieck",
      schluessel: "drei|" + (rueckwaerts ? "r|" : "v|") + i1 + "|" + i2 + "|" + i3,
      frage: rueckwaerts
        ? "Rechendreieck: Jede Außenzahl ist die Summe der beiden Nachbar-Innenzahlen. Ergänze die Lücken!"
        : "Rechendreieck: Addiere jeweils zwei Innenzahlen für die Zahl auf der Außenkante.",
      innen: [
        { id: "i1", wert: i1, offen: false },
        { id: "i2", wert: i2, offen: rueckwaerts },
        { id: "i3", wert: i3, offen: rueckwaerts }
      ],
      aussen: [
        { id: "a12", wert: a12, offen: !rueckwaerts },
        { id: "a23", wert: a23, offen: true },
        { id: "a13", wert: a13, offen: !rueckwaerts }
      ],
      erklaerung: "Innen: " + i1 + ", " + i2 + ", " + i3 + " → Außen: " + a12 + ", " + a23 + " und " + a13 + "."
    };
  }

  function baueMauern(anzahl) {
    var gens = [
      function () { return baueMauerAufgabe(false); },
      function () { return baueMauerAufgabe(true); },
      function () { return baueDreieckAufgabe(false); },
      function () { return baueDreieckAufgabe(true); }
    ];
    return sammleEinzigartig(gens, anzahl || 6);
  }

  /* =====================================================================
     7. SCHRIFTLICHES RECHNEN SCHRITT FÜR SCHRITT
     ===================================================================== */

  function baueSchriftlichAdd() {
    var a = zufall(125, 689);
    var b = zufall(116, 489);
    var summe = a + b;
    if (summe > 999) { return null; }
    if (a % 10 + b % 10 < 10) { return null; } // mind. ein Übertrag zum Üben
    return {
      id: neueId("schr"), typ: "schriftlich", schluessel: "s-add|" + a + "|" + b,
      op: "+", a: a, b: b, ergebnis: summe,
      frage: "Rechne schriftlich untereinander (beginne rechts bei den Einern!). Das kleine Feld ist dein Merkfeld für den Übertrag:",
      erklaerung: a + " + " + b + " = " + summe + "."
    };
  }

  function baueSchriftlichSub() {
    var a = zufall(321, 987);
    var b = zufall(114, 589);
    if (a - b < 110) { return null; }
    if (a % 10 >= b % 10 && Math.floor((a % 100) / 10) >= Math.floor((b % 100) / 10)) {
      return null; // mind. einmal Borgen/Entbündeln
    }
    var diff = a - b;
    return {
      id: neueId("schr"), typ: "schriftlich", schluessel: "s-sub|" + a + "|" + b,
      op: "\u2212", a: a, b: b, ergebnis: diff,
      frage: "Rechne schriftlich untereinander (beginne rechts bei den Einern!). Das kleine Feld hilft beim Merken:",
      erklaerung: a + " \u2212 " + b + " = " + diff + "."
    };
  }

  function baueSchriftlich(anzahl) {
    var gens = [baueSchriftlichAdd, baueSchriftlichSub];
    return sammleEinzigartig(gens, anzahl || 6);
  }

  /* =====================================================================
     8. GELD: EURO & CENT (Umwandeln mit Komma, Verdoppeln, Halbieren, Alltag)
     ===================================================================== */

  function euroFormat(cent) {
    var euro = Math.floor(cent / 100);
    var rest = cent % 100;
    var euroText = euro >= 1000 ? String(euro).replace(/\B(?=(\d{3})+(?!\d))/g, ".") : String(euro);
    return euroText + "," + (rest < 10 ? "0" : "") + rest + " €";
  }

  function euroGlattFormat(euro) {
    return (euro >= 1000 ? String(euro).replace(/\B(?=(\d{3})+(?!\d))/g, ".") : String(euro)) + " €";
  }

  function centFormat(cent) {
    return (cent >= 1000 ? String(cent).replace(/\B(?=(\d{3})+(?!\d))/g, ".") : String(cent)) + " c";
  }

  /* Parst einen Euro-Geldbetrag (z. B. "0,08", "4,06 €", "1.600", "5") in ganze Cent.
     Bei zweiNachkommastellen=true müssen exakt 2 Nachkommastellen angegeben sein (z. B. 0,50 statt 0,5). */
  function parseEuroCent(text, zweiNachkommastellen) {
    var roh = String(text || "").trim().replace(/\s*€\s*$/i, "").replace(/\s+/g, "");
    if (!roh) { return null; }
    // Tausenderpunkt (z. B. "1.600" oder "1.000,00") nur entfernen, wenn 3 Ziffern folgen
    var ohneTausender = roh.replace(/\.(\d{3})(?=(?:[.,]|$))/g, "$1");
    var norm = ohneTausender.replace(".", ",");
    if (!/^\d+(?:,\d{1,2})?$/.test(norm)) { return null; }
    var teile = norm.split(",");
    if (zweiNachkommastellen && (!teile[1] || teile[1].length !== 2)) { return null; }
    var euro = Number(teile[0]);
    var centTeil = teile[1] ? Number(teile[1].length === 1 ? teile[1] + "0" : teile[1]) : 0;
    if (!Number.isFinite(euro) || !Number.isFinite(centTeil)) { return null; }
    return euro * 100 + centTeil;
  }

  function euroAntwortStimmt(eingabeText, zielCent, zweiNachkommastellen) {
    var wert = parseEuroCent(eingabeText, !!zweiNachkommastellen);
    return wert !== null && wert === zielCent;
  }

  /* Tag 1: Cent -> Euro mit Komma */
  function baueCentZuEuroKlein() {
    var c = waehle([2, 3, 4, 5, 6, 7, 8, 9]);
    return {
      id: neueId("geld"), typ: "euro-eingabe", schluessel: "c2e-kl|" + c,
      badge: "Cent → Euro",
      frage: "Schreibe in Euro (achte auf die Null nach dem Komma!):",
      ausdruck: c + " c =",
      zielCent: c,
      zweiNachkommastellen: true,
      erklaerung: c + " c = " + euroFormat(c) + " (bei einstelligen Cent steht eine 0 direkt nach dem Komma)."
    };
  }

  function baueCentZuEuroZehner() {
    var c = waehle([15, 20, 25, 30, 35, 40, 48, 50, 60, 75, 80, 90, 95]);
    return {
      id: neueId("geld"), typ: "euro-eingabe", schluessel: "c2e-zh|" + c,
      badge: "Cent → Euro",
      frage: "Schreibe in Euro mit zwei Nachkommastellen:",
      ausdruck: c + " c =",
      zielCent: c,
      zweiNachkommastellen: true,
      erklaerung: c + " c = " + euroFormat(c) + "."
    };
  }

  function baueCentZuEuroNull() {
    var euro = zufall(1, 9);
    var c = zufall(1, 9);
    var gesamt = euro * 100 + c;
    return {
      id: neueId("geld"), typ: "euro-eingabe", schluessel: "c2e-null|" + gesamt,
      badge: "Cent → Euro",
      frage: "Schreibe in Euro (achte auf die Null!):",
      ausdruck: gesamt + " c =",
      zielCent: gesamt,
      zweiNachkommastellen: true,
      erklaerung: gesamt + " c = " + euro + " € und " + c + " c = " + euroFormat(gesamt) + "."
    };
  }

  function baueCentZuEuroGross() {
    var pool = [125, 145, 235, 350, 480, 565, 720, 845, 999, 1000];
    var gesamt = waehle(pool);
    return {
      id: neueId("geld"), typ: "euro-eingabe", schluessel: "c2e-gr|" + gesamt,
      badge: "Cent → Euro",
      frage: "Schreibe in Euro mit zwei Nachkommastellen:",
      ausdruck: centFormat(gesamt) + " =",
      zielCent: gesamt,
      zweiNachkommastellen: true,
      erklaerung: centFormat(gesamt) + " = " + euroFormat(gesamt) + "."
    };
  }

  function baueCentZerlegenDenkaufgabe() {
    var euro = zufall(1, 8);
    var c = waehle([5, 8, 15, 25, 35, 45, 60, 75, 90]);
    var gesamt = euro * 100 + c;
    return {
      id: neueId("geld"), typ: "felder", schluessel: "c-zerl|" + gesamt,
      badge: "Denkaufgabe",
      frage: "Du hast " + gesamt + " Cent. Wie viele Euro und Cent sind das?",
      felder: [
        { korrekt: euro, einheit: "€ und", max: 3 },
        { korrekt: c, einheit: "c", max: 2 }
      ],
      erklaerung: gesamt + " c = " + euro + " € und " + c + " c (" + euroFormat(gesamt) + ")."
    };
  }

  /* Tag 2: Euro -> Cent & Zerlegen */
  function baueEuroZuCentNull() {
    var euro = waehle([0, 1, 2, 3, 4, 5, 6, 8]);
    var c = zufall(1, 9);
    var gesamt = euro * 100 + c;
    return {
      id: neueId("geld"), typ: "felder", schluessel: "e2c-null|" + gesamt,
      badge: "Euro → Cent",
      frage: "Schreibe in Cent (1 € = 100 c):",
      ausdruck: euroFormat(gesamt) + " =",
      felder: [{ korrekt: gesamt, einheit: "c", max: 4 }],
      erklaerung: euroFormat(gesamt) + " = " + gesamt + " c" +
        (euro > 0 ? " (" + euro + " € = " + (euro * 100) + " c, plus " + c + " c)." : ".")
    };
  }

  function baueEuroZuCentNormal() {
    var pool = [120, 145, 235, 360, 475, 650, 825, 1000, 1250];
    var gesamt = waehle(pool);
    return {
      id: neueId("geld"), typ: "felder", schluessel: "e2c-norm|" + gesamt,
      badge: "Euro → Cent",
      frage: "Schreibe in Cent:",
      ausdruck: euroFormat(gesamt) + " =",
      felder: [{ korrekt: gesamt, einheit: "c", max: 4 }],
      erklaerung: euroFormat(gesamt) + " = " + centFormat(gesamt) + " (mal 100)."
    };
  }

  function baueEuroZerlegen() {
    var euro = waehle([0, 1, 2, 3, 5, 7, 9, 12]);
    var c = waehle([4, 7, 9, 15, 25, 45, 60, 80, 95]);
    var gesamt = euro * 100 + c;
    return {
      id: neueId("geld"), typ: "felder", schluessel: "e-zerl|" + gesamt,
      badge: "Zerlegen",
      frage: "Zerlege den Geldbetrag in Euro und Cent:",
      ausdruck: euroFormat(gesamt) + " =",
      felder: [
        { korrekt: euro, einheit: "€ und", max: 3 },
        { korrekt: c, einheit: "c", max: 2 }
      ],
      erklaerung: euroFormat(gesamt) + " sind " + euro + " € und " + c + " c."
    };
  }

  function baueEuroVerstaendnis() {
    var vorlagen = [
      {
        schluessel: "e-verst|502",
        frage: "Warum sind 5,02 € genau 502 Cent?",
        optionen: [
          "Weil 5 € = 500 c sind und 2 c dazukommen",
          "Weil 5 € = 50 c sind und 2 c dazukommen",
          "Weil 5,02 € genau 520 Cent sind"
        ],
        richtig: 0,
        erklaerung: "1 € = 100 c, also 5 € = 500 c und 2 c dazu = 502 c."
      },
      {
        schluessel: "e-verst|008",
        frage: "Welcher Betrag passt zu 8 Cent?",
        optionen: ["0,80 €", "0,08 €", "8,00 €"],
        richtig: 1,
        erklaerung: "8 Cent sind 0,08 € (0,80 € wären 80 Cent!)."
      },
      {
        schluessel: "e-verst|406",
        frage: "Welcher Betrag passt zu 406 Cent?",
        optionen: ["4,60 €", "40,60 €", "4,06 €"],
        richtig: 2,
        erklaerung: "406 Cent = 4 € und 6 c = 4,06 €."
      },
      {
        schluessel: "e-verst|090",
        frage: "Was ist der Unterschied zwischen 0,09 € und 0,90 €?",
        optionen: [
          "Es gibt keinen Unterschied",
          "0,09 € sind 9 Cent und 0,90 € sind 90 Cent",
          "0,09 € sind 90 Cent und 0,90 € sind 9 Cent"
        ],
        richtig: 1,
        erklaerung: "Die Stelle nach dem Komma zählt: 0,09 € = 9 c, 0,90 € = 90 c."
      }
    ];
    var v = waehle(vorlagen);
    return {
      id: neueId("geld"), typ: "auswahl", schluessel: v.schluessel,
      badge: "Verstehen",
      frage: v.frage,
      optionen: v.optionen,
      richtig: v.richtig,
      erklaerung: v.erklaerung
    };
  }

  /* Tag 3: Verdoppeln */
  function baueGeldVerdoppelnEuro() {
    var euro = waehle([15, 20, 35, 45, 65, 75, 120, 145, 220, 250, 350, 400, 450, 600, 800]);
    var erg = euro * 2;
    return {
      id: neueId("geld"), typ: "felder", schluessel: "verd-e|" + euro,
      badge: "Verdoppeln",
      frage: "Verdopple den Geldbetrag:",
      ausdruck: "Das Doppelte von " + euroGlattFormat(euro) + " =",
      felder: [{ korrekt: erg, einheit: "€", max: 5 }],
      erklaerung: euroGlattFormat(euro) + " × 2 = " + euroGlattFormat(erg) + "."
    };
  }

  function baueGeldVerdoppelnCent() {
    var cent = waehle([30, 40, 45, 60, 75, 125, 140, 150, 175, 225, 240, 250, 320, 350, 425]);
    var erg = cent * 2;
    return {
      id: neueId("geld"), typ: "euro-eingabe", schluessel: "verd-c|" + cent,
      badge: "Verdoppeln (mit Cent)",
      frage: "Verdopple den Geldbetrag:",
      ausdruck: "Das Doppelte von " + euroFormat(cent) + " =",
      zielCent: erg,
      zweiNachkommastellen: false,
      erklaerung: euroFormat(cent) + " × 2 = " + euroFormat(erg) + "."
    };
  }

  function baueGeldVerdoppelnAlltag() {
    var vorlagen = [
      { preis: 1800, text: "Ein Spiel kostet 18 €. Wie viel kosten zwei gleiche Spiele?", euroNur: true },
      { preis: 14500, text: "Julian hat 145 €. Georg hat doppelt so viel. Wie viel hat Georg?", euroNur: true },
      { preis: 2400, text: "Ein Rucksack kostet 24 €. Wie viel kosten zwei gleiche Rucksäcke?", euroNur: true },
      { preis: 1250, text: "Ein Buch kostet 12,50 €. Wie viel kosten zwei gleiche Bücher?", euroNur: false },
      { preis: 340, text: "Ein Eisbecher kostet 3,40 €. Wie viel kosten zwei gleiche Eisbecher?", euroNur: false },
      { preis: 175, text: "Ein Stickerheft kostet 1,75 €. Wie viel kosten zwei gleiche Stickerhefte?", euroNur: false }
    ];
    var v = waehle(vorlagen);
    var erg = v.preis * 2;
    if (v.euroNur) {
      return {
        id: neueId("geld"), typ: "felder", schluessel: "verd-all|" + v.preis,
        badge: "Geld im Alltag",
        frage: v.text,
        felder: [{ korrekt: erg / 100, einheit: "€", max: 4 }],
        erklaerung: euroGlattFormat(v.preis / 100) + " × 2 = " + euroGlattFormat(erg / 100) + "."
      };
    }
    return {
      id: neueId("geld"), typ: "euro-eingabe", schluessel: "verd-all|" + v.preis,
      badge: "Geld im Alltag",
      frage: v.text,
      zielCent: erg,
      zweiNachkommastellen: false,
      erklaerung: euroFormat(v.preis) + " × 2 = " + euroFormat(erg) + "."
    };
  }

  /* Tag 4: Halbieren (+ Gegenprobe) */
  function baueGeldHalbierenEuro() {
    var euro = waehle([40, 60, 70, 90, 120, 150, 180, 240, 300, 500, 700, 800, 900, 1000]);
    var erg = euro / 2;
    return {
      id: neueId("geld"), typ: "felder", schluessel: "halb-e|" + euro,
      badge: "Halbieren",
      frage: "Halbiere den Geldbetrag:",
      ausdruck: "Die Hälfte von " + euroGlattFormat(euro) + " =",
      felder: [{ korrekt: erg, einheit: "€", max: 4 }],
      erklaerung: euroGlattFormat(euro) + " : 2 = " + euroGlattFormat(erg) + " (Probe: " + erg + " × 2 = " + euro + ")."
    };
  }

  function baueGeldHalbierenCent() {
    var cent = waehle([60, 80, 120, 140, 160, 240, 250, 300, 350, 420, 450, 500, 640, 700, 860, 900]);
    var erg = cent / 2;
    return {
      id: neueId("geld"), typ: "euro-eingabe", schluessel: "halb-c|" + cent,
      badge: "Halbieren (mit Cent)",
      frage: "Halbiere den Geldbetrag:",
      ausdruck: "Die Hälfte von " + euroFormat(cent) + " =",
      zielCent: erg,
      zweiNachkommastellen: false,
      erklaerung: euroFormat(cent) + " : 2 = " + euroFormat(erg) + "."
    };
  }

  function baueGeldHalbierenProbe() {
    var euro = waehle([300, 500, 700, 900, 400, 600, 800, 1000]);
    var haelfte = euro / 2;
    return {
      id: neueId("geld"), typ: "felder", schluessel: "halb-pr|" + euro,
      badge: "Prüfe mit Probe",
      frage: "Halbiere " + euroGlattFormat(euro) + " und mache die Probe durch Verdoppeln:",
      felder: [
        { vor: "Hälfte:", korrekt: haelfte, einheit: "€", max: 4 },
        { vor: "Doppeltes davon:", korrekt: euro, einheit: "€", max: 4 }
      ],
      erklaerung: "Die Hälfte von " + euroGlattFormat(euro) + " ist " + euroGlattFormat(haelfte) +
        ". Das Doppelte davon ist wieder " + euroGlattFormat(euro) + "."
    };
  }

  function baueGeldHalbierenAlltag() {
    var vorlagen = [
      { gesamt: 700, text: "Zwei gleiche Hefte kosten zusammen 7 €. Wie viel kostet ein Heft?" },
      { gesamt: 500, text: "Zwei gleiche Stifte kosten zusammen 5 €. Wie viel kostet ein Stift?" },
      { gesamt: 900, text: "Zwei gleiche Bälle kosten zusammen 9 €. Wie viel kostet ein Ball?" },
      { gesamt: 640, text: "Zwei gleiche Getränke kosten zusammen 6,40 €. Wie viel kostet eines?" },
      { gesamt: 350, text: "Zwei gleiche Brezeln kosten zusammen 3,50 €. Wie viel kostet eine Brezel?" }
    ];
    var v = waehle(vorlagen);
    var erg = v.gesamt / 2;
    return {
      id: neueId("geld"), typ: "euro-eingabe", schluessel: "halb-all|" + v.gesamt,
      badge: "Geld im Alltag",
      frage: v.text,
      zielCent: erg,
      zweiNachkommastellen: false,
      erklaerung: euroFormat(v.gesamt) + " : 2 = " + euroFormat(erg) + "."
    };
  }

  /* Tag 5: Rückgeld im Alltag */
  function baueGeldRueckgeld() {
    var vorlagen = [
      { schein: 20, preis: 12, text: "Emma kauft ein Buch um 12 €. Sie bezahlt mit 20 €. Wie viel bekommt sie zurück?" },
      { schein: 20, preis: 14, text: "Emma kauft ein Puzzle um 14 €. Sie bezahlt mit 20 €. Wie viel bekommt sie zurück?" },
      { schein: 50, preis: 32, text: "Papa kauft ein Spiel um 32 € und bezahlt mit einem 50-€-Schein. Wie viel Geld bekommt er zurück?" },
      { schein: 10, preis: 6, text: "Emma kauft Buntstifte um 6 € und bezahlt mit 10 €. Wie viel Rückgeld bekommt sie?" },
      { schein: 50, preis: 27, text: "Oma kauft einen Blumenstrauß um 27 € und bezahlt mit 50 €. Wie viel bekommt sie zurück?" }
    ];
    var v = waehle(vorlagen);
    var erg = v.schein - v.preis;
    return {
      id: neueId("geld"), typ: "felder", schluessel: "rueck|" + v.schein + "|" + v.preis,
      badge: "Geld im Alltag",
      frage: v.text,
      felder: [{ korrekt: erg, einheit: "€", max: 3 }],
      erklaerung: v.schein + " € − " + v.preis + " € = " + erg + " €."
    };
  }

  function baueGeld(anzahl, unterthemaId) {
    var modus = unterthemaId || "gemischt";
    var gens;
    if (modus === "cent_zu_euro") {
      gens = [baueCentZuEuroKlein, baueCentZuEuroZehner, baueCentZuEuroNull, baueCentZuEuroGross, baueCentZerlegenDenkaufgabe];
    } else if (modus === "euro_zu_cent") {
      gens = [baueEuroZuCentNull, baueEuroZuCentNormal, baueEuroZerlegen, baueEuroVerstaendnis];
    } else if (modus === "verdoppeln") {
      gens = [baueGeldVerdoppelnEuro, baueGeldVerdoppelnCent, baueGeldVerdoppelnAlltag];
    } else if (modus === "halbieren") {
      gens = [baueGeldHalbierenEuro, baueGeldHalbierenCent, baueGeldHalbierenProbe, baueGeldHalbierenAlltag];
    } else {
      gens = [
        baueCentZuEuroKlein, baueCentZuEuroNull, baueEuroZuCentNull, baueEuroZerlegen,
        baueGeldVerdoppelnEuro, baueGeldVerdoppelnCent, baueGeldHalbierenEuro, baueGeldHalbierenCent,
        baueGeldRueckgeld, baueGeldHalbierenAlltag, baueGeldVerdoppelnAlltag
      ];
    }
    return sammleEinzigartig(gens, anzahl || 8);
  }

  /* =====================================================================
     9. ÜBER DEN HUNDERTER (Einer & Zehner, Ergänzen, Schlangen, Päckchen)
     Jede Aufgabe trägt „kontrollen“ = [[a, op, b, c], …] zur Selbstprüfung.
     ===================================================================== */

  function rechne(a, op, b) { return op === "+" ? a + b : a - b; }
  function zeichen(op) { return op === "+" ? "+" : "\u2212"; }
  function zufallsOp() { return Math.random() < 0.5 ? "+" : "-"; }

  function hAufgabe(praefix, schluessel, badge, frage, ausdruck, felder, kontrollen, erklaerung) {
    return {
      id: neueId(praefix), typ: "felder", schluessel: schluessel, badge: badge,
      frage: frage, ausdruck: ausdruck, felder: felder, kontrollen: kontrollen, erklaerung: erklaerung
    };
  }

  /* 395 + 8 = ? · 504 − 7 = ? */
  function baueHEiner() {
    var op = zufallsOp();
    var h = zufall(2, 9) * 100;
    var d = zufall(1, 6);
    var a = op === "+" ? h - d : h + d;
    var b = zufall(d + 1, 9);
    var c = rechne(a, op, b);
    return hAufgabe("hun", "he|" + a + op + b, "Einer über den Hunderter",
      "Rechne zuerst bis zum Hunderter:", a + " " + zeichen(op) + " " + b + " =",
      [{ korrekt: c, max: 4 }], [[a, op, b, c]],
      a + " " + zeichen(op) + " " + d + " = " + h + ", dann " + zeichen(op) + " " + (b - d) + " = " + c + ".");
  }

  /* 396 + _ = 403 · 702 − _ = 695 */
  function baueHEinerLuecke() {
    var op = zufallsOp();
    var h = zufall(2, 9) * 100;
    var d = zufall(1, 5);
    var a = op === "+" ? h - d : h + d;
    var b = d + zufall(1, 9 - d);
    var c = rechne(a, op, b);
    return hAufgabe("hun", "hel|" + a + op + b, "Welche Zahl fehlt?",
      "Welche Zahl fehlt?", a + " " + zeichen(op),
      [{ korrekt: b, max: 1, einheit: "= " + c }], [[a, op, b, c]],
      a + " " + zeichen(op) + " " + b + " = " + c + ".");
  }

  /* Rechentabelle: 498 + 5 / 8 / 6 */
  function baueHTabelle() {
    var op = zufallsOp();
    var h = zufall(2, 9) * 100;
    var d = zufall(1, 4);
    var a = op === "+" ? h - d : h + d;
    var zahlen = mische([5, 6, 7, 8, 9]).slice(0, 3);
    var felder = [];
    var kontrollen = [];
    zahlen.forEach(function (b) {
      var c = rechne(a, op, b);
      felder.push({ vor: zeichen(op) + " " + b + " =", korrekt: c, max: 4 });
      kontrollen.push([a, op, b, c]);
    });
    return hAufgabe("hun", "ht|" + a + op + zahlen.join(","), "Rechentabelle",
      "Rechentabelle: Rechne mit " + a + ":", String(a), felder, kontrollen,
      kontrollen.map(function (k) { return k[0] + " " + zeichen(k[1]) + " " + k[2] + " = " + k[3]; }).join(" · ") + ".");
  }

  /* Päckchen fortsetzen (Einer: 298+3, 298+4, 298+5 → 298+6 · Zehner: 290+30, 380+40, 470+50 → 560+60) */
  function bauePaeckchen(einheit) {
    var op = zufallsOp();
    var H = zufall(2, 7) * 100;
    var d = zufall(1, einheit === 1 ? 5 : 8) * einheit;
    var a0 = op === "+" ? H - d : H + d;
    var b0 = zufall(1, 9) * einheit;
    var aSchritt = waehle(einheit === 1 ? [0, 0, 100, 200] : [0, 100, 90, 110, -90]);
    var bSchritt = waehle(einheit === 1 ? [1, 2, -1, 0] : [10, -10, 0]);
    if (aSchritt === 0 && bSchritt === 0) { return null; }
    var zeilen = [];
    for (var i = 0; i < 4; i++) {
      var a = a0 + aSchritt * i;
      var b = b0 + bSchritt * i;
      if (b < einheit || b > 9 * einheit || a < 100 || a > 990) { return null; }
      var c = rechne(a, op, b);
      if (c < 10 || c > 1000) { return null; }
      var kreuzt = op === "+" ? Math.floor(c / 100) > Math.floor(a / 100) : Math.floor(c / 100) < Math.floor(a / 100);
      if (!kreuzt) { return null; }
      zeilen.push([a, op, b, c]);
    }
    var gezeigt = zeilen.slice(0, 3).map(function (k) {
      return k[0] + " " + zeichen(op) + " " + k[2] + " = " + k[3];
    }).join(" · ");
    var letzte = zeilen[3];
    return hAufgabe("hun", "hp" + einheit + "|" + zeilen.map(function (k) { return k.join(""); }).join(";"),
      "Päckchen fortsetzen",
      "Setze das Päckchen fort: " + gezeigt + ". Wie heißt die nächste Aufgabe?", null,
      [
        { korrekt: letzte[0], max: 4, einheit: zeichen(op) },
        { korrekt: letzte[2], max: 2, einheit: "=" },
        { korrekt: letzte[3], max: 4 }
      ],
      zeilen,
      "Nächste Aufgabe: " + letzte[0] + " " + zeichen(op) + " " + letzte[2] + " = " + letzte[3] + ".");
  }
  function bauePaeckchenEiner() { return bauePaeckchen(1); }
  function bauePaeckchenZehner() { return bauePaeckchen(10); }

  /* Von kleinen zu großen Aufgaben: 5+2, 50+20, 150+20, 750+20 */
  function baueHAnalogie() {
    var op = zufallsOp();
    var k1, k2;
    if (op === "+") { k1 = zufall(1, 7); k2 = zufall(1, 9 - k1); }
    else { k1 = zufall(2, 9); k2 = zufall(1, k1 - 1); }
    var h1 = zufall(1, 4) * 100;
    var h2 = zufall(h1 / 100 + 1, 9) * 100;
    var zeilen = [
      [k1, op, k2, rechne(k1, op, k2)],
      [k1 * 10, op, k2 * 10, rechne(k1 * 10, op, k2 * 10)],
      [h1 + k1 * 10, op, k2 * 10, rechne(h1 + k1 * 10, op, k2 * 10)],
      [h2 + k1 * 10, op, k2 * 10, rechne(h2 + k1 * 10, op, k2 * 10)]
    ];
    return hAufgabe("hun", "ha|" + zeilen.map(function (k) { return k.join(""); }).join(";"),
      "Kleine Aufgabe hilft",
      "Von kleinen zu großen Aufgaben:", null,
      zeilen.map(function (k) {
        return { vor: k[0] + " " + zeichen(op) + " " + k[2] + " =", korrekt: k[3], max: 4 };
      }),
      zeilen,
      "Die kleine Aufgabe " + k1 + " " + zeichen(op) + " " + k2 + " = " + zeilen[0][3] + " hilft bei allen großen Aufgaben.");
  }

  /* Zehner ohne Hunderterübergang: 240 + 30 · 670 − 30 (optional mit Lücke) */
  function baueHZehnerOhne(luecke) {
    var op = zufallsOp();
    var h = zufall(1, 9) * 100;
    var t1, t2;
    if (op === "+") { t1 = zufall(0, 8); t2 = zufall(1, 9 - t1); }
    else { t1 = zufall(1, 9); t2 = zufall(1, t1); }
    var a = h + t1 * 10;
    var b = t2 * 10;
    var c = rechne(a, op, b);
    var kl = rechne(t1, op, t2);
    var erkl = "Kleine Aufgabe: " + t1 + " " + zeichen(op) + " " + t2 + " = " + kl + ", also " + a + " " + zeichen(op) + " " + b + " = " + c + ".";
    if (luecke) {
      return hAufgabe("hun", "hzl|" + a + op + b, "Welche Zahl fehlt?", "Welche Zehnerzahl fehlt?",
        a + " " + zeichen(op), [{ korrekt: b, max: 3, einheit: "= " + c }], [[a, op, b, c]], erkl);
    }
    return hAufgabe("hun", "hz|" + a + op + b, "Zehnerzahlen", "Denk an die kleine Aufgabe:",
      a + " " + zeichen(op) + " " + b + " =", [{ korrekt: c, max: 4 }], [[a, op, b, c]], erkl);
  }
  function baueHZehnerOhneDirekt() { return baueHZehnerOhne(false); }
  function baueHZehnerOhneLuecke() { return baueHZehnerOhne(true); }

  /* Ergänze zum nächsten Hunderter: 410 + _ = 500 · Subtrahiere vom Hunderter: 300 − 70 */
  function baueHErgaenzen() {
    var h = zufall(0, 9) * 100;
    var t = zufall(1, 9);
    var a = h + t * 10;
    var ziel = h + 100;
    var b = ziel - a;
    return hAufgabe("hun", "her|" + a, "Ergänze zum Hunderter", "Ergänze zum nächsten Hunderter:",
      a + " +", [{ korrekt: b, max: 3, einheit: "= " + ziel }], [[a, "+", b, ziel]],
      a + " + " + b + " = " + ziel + ".");
  }
  function baueHVomHunderter() {
    var a = zufall(2, 9) * 100;
    var b = zufall(1, 9) * 10;
    var c = a - b;
    return hAufgabe("hun", "hvh|" + a + "-" + b, "Vom Hunderter", "Subtrahiere vom Hunderter:",
      a + " \u2212 " + b + " =", [{ korrekt: c, max: 3 }], [[a, "-", b, c]],
      a + " \u2212 " + b + " = " + c + " (zurück über den Hunderter).");
  }

  /* Rechne immer + 40: 520 → 560, 740 → 780, ? → 290 */
  function baueHOperator() {
    var op = zufallsOp();
    var dt = zufall(2, 8);
    var delta = dt * 10;
    var starts = [];
    var gesehen = new Set();
    while (starts.length < 3) {
      var h = zufall(1, 9) * 100;
      var t = op === "+" ? zufall(0, 9 - dt) : zufall(dt, 9);
      var s = h + t * 10;
      if (!gesehen.has(s)) { gesehen.add(s); starts.push(s); }
    }
    var kontrollen = starts.map(function (s) { return [s, op, delta, rechne(s, op, delta)]; });
    var felder = [
      { vor: kontrollen[0][0] + " →", korrekt: kontrollen[0][3], max: 4 },
      { vor: kontrollen[1][0] + " →", korrekt: kontrollen[1][3], max: 4 },
      { korrekt: kontrollen[2][0], max: 4, einheit: "→ " + kontrollen[2][3] }
    ];
    return hAufgabe("hun", "ho|" + op + delta + "|" + starts.join(","), "Rechenpfeil",
      "Rechne immer " + zeichen(op) + " " + delta + " (beim letzten fehlt die Startzahl):", null,
      felder, kontrollen,
      kontrollen.map(function (k) { return k[0] + " " + zeichen(op) + " " + delta + " = " + k[3]; }).join(" · ") + ".");
  }

  /* Zehner MIT Hunderterübergang: 180 + 50 · 240 − 60 (optional mit Lücke) */
  function zehnerUeberZahlen() {
    var op = zufallsOp();
    var h, t1, t2;
    if (op === "+") { h = zufall(1, 8) * 100; t1 = zufall(2, 9); t2 = zufall(11 - t1, 9); }
    else { h = zufall(2, 9) * 100; t1 = zufall(1, 8); t2 = zufall(t1 + 1, 9); }
    var a = h + t1 * 10;
    var b = t2 * 10;
    return { op: op, h: h, a: a, b: b, c: rechne(a, op, b), t1: t1 };
  }
  function baueHZehnerUeber(luecke) {
    var z = zehnerUeberZahlen();
    var hundert = z.op === "+" ? z.h + 100 : z.h;
    var teil1 = z.op === "+" ? hundert - z.a : z.a - hundert;
    var erkl = z.a + " " + zeichen(z.op) + " " + teil1 + " = " + hundert + ", dann " + zeichen(z.op) + " " + (z.b - teil1) + " = " + z.c + ".";
    if (luecke) {
      return hAufgabe("hun", "hul|" + z.a + z.op + z.b, "Welche Zahl fehlt?", "Welche Zehnerzahl fehlt?",
        z.a + " " + zeichen(z.op), [{ korrekt: z.b, max: 3, einheit: "= " + z.c }], [[z.a, z.op, z.b, z.c]], erkl);
    }
    return hAufgabe("hun", "hu|" + z.a + z.op + z.b, "Zehner über den Hunderter", "Gib acht auf den Stellenwert:",
      z.a + " " + zeichen(z.op) + " " + z.b + " =", [{ korrekt: z.c, max: 4 }], [[z.a, z.op, z.b, z.c]], erkl);
  }
  function baueHZehnerUeberDirekt() { return baueHZehnerUeber(false); }
  function baueHZehnerUeberLuecke() { return baueHZehnerUeber(true); }

  /* Zerlegen über den Hunderter: 180 + 50 = 180 + 20 + 30 = 230 */
  function baueHZerlegen() {
    var z = zehnerUeberZahlen();
    var hundert = z.op === "+" ? z.h + 100 : z.h;
    var teil1 = z.op === "+" ? hundert - z.a : z.a - hundert;
    var teil2 = z.b - teil1;
    var zz = zeichen(z.op);
    return hAufgabe("hun", "hzr|" + z.a + z.op + z.b, "Zurück zum Hunderter",
      "Zerlege die Zehnerzahl: zuerst zum Hunderter, dann weiter!", null,
      [
        { vor: z.a + " " + zz + " " + z.b + " = " + z.a + " " + zz, korrekt: teil1, max: 2, einheit: zz },
        { korrekt: teil2, max: 2, einheit: "=" },
        { korrekt: z.c, max: 4 }
      ],
      [[z.a, z.op, z.b, z.c], [z.a, z.op, teil1, hundert], [hundert, z.op, teil2, z.c]],
      z.a + " " + zz + " " + teil1 + " = " + hundert + ", " + hundert + " " + zz + " " + teil2 + " = " + z.c + ".");
  }

  /* Rechenschlange: 190 + 70 = 260 + 40 = 300 + 80 = … */
  function baueHSchlange() {
    var cur = zufall(1, 8) * 100 + zufall(1, 9) * 10;
    var start = cur;
    var felder = [];
    var kontrollen = [];
    var uebergaenge = 0;
    for (var i = 0; i < 5; i++) {
      var delta = zufall(2, 9) * 10;
      var op = zufallsOp();
      var next = rechne(cur, op, delta);
      if (next < 100 || next > 990) { op = op === "+" ? "-" : "+"; next = rechne(cur, op, delta); }
      if (next < 100 || next > 990) { return null; }
      if (Math.floor(next / 100) !== Math.floor(cur / 100) && next % 100 !== 0) { uebergaenge += 1; }
      felder.push({ vor: zeichen(op) + " " + delta + " =", korrekt: next, max: 4 });
      kontrollen.push([cur, op, delta, next]);
      cur = next;
    }
    if (uebergaenge < 3) { return null; }
    return hAufgabe("hun", "hs|" + start + "|" + kontrollen.map(function (k) { return k[1] + k[2]; }).join(""),
      "Rechenschlange", "Rechenschlange: Das Ergebnis ist immer der Anfang der nächsten Aufgabe!", String(start),
      felder, kontrollen,
      kontrollen.map(function (k) { return k[0] + " " + zeichen(k[1]) + " " + k[2] + " = " + k[3]; }).join(" → ") + ".");
  }

  function baueHunderter(anzahl, unterthemaId) {
    var gens;
    if (unterthemaId === "einer") {
      gens = [baueHEiner, baueHEiner, baueHEinerLuecke, baueHTabelle, bauePaeckchenEiner];
    } else if (unterthemaId === "zehner") {
      gens = [baueHAnalogie, baueHZehnerOhneDirekt, baueHZehnerOhneLuecke, baueHErgaenzen, baueHVomHunderter, baueHOperator];
    } else if (unterthemaId === "zehner_ueber") {
      gens = [baueHZehnerUeberDirekt, baueHZehnerUeberDirekt, baueHZehnerUeberLuecke, baueHZerlegen, bauePaeckchenZehner];
    } else if (unterthemaId === "schlangen") {
      gens = [baueHSchlange, baueHSchlange, bauePaeckchenEiner, bauePaeckchenZehner, baueHTabelle];
    } else {
      gens = [
        baueHEiner, baueHEinerLuecke, baueHTabelle, baueHAnalogie, baueHErgaenzen, baueHVomHunderter,
        baueHZehnerUeberDirekt, baueHZehnerUeberLuecke, baueHZerlegen, baueHSchlange, bauePaeckchenEiner, bauePaeckchenZehner
      ];
    }
    return sammleEinzigartig(gens, anzahl || 8);
  }

  /* =====================================================================
     Öffentliche Schnittstelle
     ===================================================================== */

  function erzeuge(themaId, welt, unterthemaId) {
    var info = THEMEN.find(function (t) { return t.id === themaId; });
    if (!info) { throw new Error("Unbekanntes Mathe-Thema: " + themaId); }
    var aktivUnter = null;
    if (Array.isArray(info.unterthemen) && info.unterthemen.length > 0) {
      aktivUnter = info.unterthemen.find(function (u) { return u.id === unterthemaId; }) || info.unterthemen[0];
    }
    var aufgaben;
    if (themaId === "groessen") { aufgaben = baueGroessen(info.anzahl, welt); }
    else if (themaId === "geld") { aufgaben = baueGeld(info.anzahl, aktivUnter ? aktivUnter.id : "gemischt"); }
    else if (themaId === "hunderter") { aufgaben = baueHunderter(info.anzahl, aktivUnter ? aktivUnter.id : "gemischt"); }
    else if (themaId === "stellenwert") { aufgaben = baueStellenwert(info.anzahl); }
    else if (themaId === "runden") { aufgaben = baueRunden(info.anzahl); }
    else if (themaId === "uhr") { aufgaben = baueUhr(info.anzahl); }
    else if (themaId === "geometrie") { aufgaben = baueGeometrie(info.anzahl); }
    else if (themaId === "mauern") { aufgaben = baueMauern(info.anzahl); }
    else { aufgaben = baueSchriftlich(info.anzahl); }
    return {
      thema: info,
      unterthema: aktivUnter,
      merksatz: aktivUnter ? aktivUnter.merksatz : null,
      aufgaben: aufgaben
    };
  }

  /* Prüft eine Uhrzeit-Eingabe gegen eine analoge 12h-Uhr (akzeptiert 3:25 und 15:25). */
  function uhrAntwortStimmt(eingabe, ziel) {
    if (!eingabe || !ziel) { return false; }
    return (eingabe.stunde % 12) === (ziel.stunde % 12) && eingabe.minute === ziel.minute;
  }

  return {
    THEMEN: THEMEN,
    erzeuge: erzeuge,
    uhrFormat: uhrFormat,
    uhrSpruch: uhrSpruch,
    uhrAntwortStimmt: uhrAntwortStimmt,
    euroFormat: euroFormat,
    parseEuroCent: parseEuroCent,
    euroAntwortStimmt: euroAntwortStimmt,
    wuerfelSumme: wuerfelSumme
  };
});
