// Google Apps Script pro conejdal.cz – vložený v Google Tabulce (Rozšíření → Apps Script).
// Tahle kopie je jen pro přehled; platí to, co je nasazené v Google.
// Po úpravě nasadit přes Nasadit → Spravovat implementace → upravit → Nová verze
// (adresa /exec tak zůstane stejná).
//
// První list:      odběr  – Datum | E-mail | Stránka
// List „Komentáře“: Datum | Článek (adresa) | Název článku | Jméno | Komentář | Moje odpověď
//   – komentář smažeš smazáním řádku, odpověď napíšeš do sloupce „Moje odpověď“.

var LIST_KOMENTARE = "Komentáře";

function doPost(e) {
  var p = e.parameter;
  if (p.web) return text_("ok"); // vyplněná past = robot
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (p.typ === "komentar") ulozKomentar_(p);
    else ulozOdber_(p);
  } finally {
    lock.releaseLock();
  }
  return text_("ok");
}

// Vrátí komentáře k jednomu článku: ?clanek=/clanky/nazev/
function doGet(e) {
  var clanek = String(e.parameter.clanek || "");
  var list = listKomentaru_();
  var pocet = list.getLastRow() - 1;
  var radky = pocet > 0 ? list.getRange(2, 1, pocet, 6).getValues() : [];
  var vysledek = radky
    .filter(function (r) { return String(r[1]) === clanek && r[3] !== "" && r[4] !== ""; })
    .map(function (r) {
      return {
        datum: r[0] instanceof Date ? r[0].toISOString() : String(r[0]),
        jmeno: String(r[3]),
        text: String(r[4]),
        odpoved: String(r[5] || "")
      };
    });
  return ContentService.createTextOutput(JSON.stringify(vysledek))
    .setMimeType(ContentService.MimeType.JSON);
}

function ulozOdber_(p) {
  var email = String(p.email || "").trim().toLowerCase();
  if (!/^[^\s@=+\-][^\s@]*@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return;
  var list = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var adresy = list.getRange("B:B").getValues().flat();
  if (adresy.indexOf(email) === -1) {
    list.appendRow([new Date(), email, bezpecne_(p.stranka, 200)]);
  }
}

function ulozKomentar_(p) {
  var clanek = String(p.clanek || "");
  var jmeno = bezpecne_(p.jmeno, 60);
  var komentar = bezpecne_(p.text, 3000);
  if (!/^\/clanky\/[a-z0-9\-\/]+$/.test(clanek) || !jmeno || !komentar) return;
  listKomentaru_().appendRow([new Date(), clanek, bezpecne_(p.nazev, 200), jmeno, komentar, ""]);
}

function listKomentaru_() {
  var tabulka = SpreadsheetApp.getActiveSpreadsheet();
  var list = tabulka.getSheetByName(LIST_KOMENTARE);
  if (!list) {
    list = tabulka.insertSheet(LIST_KOMENTARE);
    list.appendRow(["Datum", "Článek", "Název článku", "Jméno", "Komentář", "Moje odpověď"]);
    list.setFrozenRows(1);
  }
  return list;
}

// Ořízne text a zabrání tomu, aby se v tabulce spustil jako vzorec
function bezpecne_(hodnota, max) {
  var s = String(hodnota || "").trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function text_(s) {
  return ContentService.createTextOutput(s);
}
