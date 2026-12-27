/**
 * @OnlyCurrentDoc  (this script may only touch the sheet it lives in)
 * Kerikko waitlist: saves website sign-ups to this Google Sheet.
 * Setup: in the sheet, Extensions > Apps Script, paste this. 1) run "setup" once  2) Deploy > New deployment > Web app (Execute as: Me, Access: Anyone).
 * Keep the web app link private: it goes only in the website's SHEET_URL setting, never in the code.
 */
var TAB = 'Waitlist';
var HEAD = ['Joined (IST)', 'Contact', 'Wants to', 'From', 'To', 'Language', 'Last updated (IST)'];
var ROLES = {ride: 'Find a ride', offer: 'Offer seats', both: 'Both'};

function setup() {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var tab = book.getSheetByName(TAB) || book.insertSheet(TAB, 0);
  tab.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#1f2a44').setFontColor('#ffffff');
  tab.getRange('A2:G').setNumberFormat('@');
  tab.setFrozenRows(1);
  [150, 220, 110, 260, 260, 90, 150].forEach(function (w, i) { tab.setColumnWidth(i + 1, w); });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var d = JSON.parse(e.postData.contents);
    var contact = text(d.contact, 254);
    if (!/^(\+91[6-9]\d{9}|[\p{L}\p{N}_][^\s@]*@[^\s@]+\.[^\s@]+)$/u.test(contact) || !ROLES[d.role]) return reply({ok: false, error: 'data'});
    lock.waitLock(10000);
    var tab = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB), last = tab.getLastRow();
    var now = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');
    var seen = last < 2 ? -1 : tab.getRange(2, 2, last - 1, 1).getDisplayValues().map(function (r) { return r[0]; }).indexOf(contact);
    var row = seen < 0 ? last + 1 : seen + 2, joined = seen < 0 ? now : tab.getRange(row, 1).getDisplayValue();
    // Google runs any text starting with = as a formula, even in plain-text cells, so place() removes it.
    tab.getRange(row, 1, 1, HEAD.length).setNumberFormat('@').setValues([[joined, contact, ROLES[d.role], place(d.from), place(d.to), d.lang === 'ml' ? 'Malayalam' : 'English', now]]);
    SpreadsheetApp.flush();
    return reply({ok: true});
  } catch (err) {
    console.error(err);
    return reply({ok: false, error: 'save'});
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

/** Totals for the website's graph: how many people, and which routes. Contacts are never read here, and anything that looks like one is left out. */
function doGet() {
  try {
    var tab = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB), last = tab.getLastRow();
    var rows = last < 2 ? [] : tab.getRange(2, 3, last - 1, 3).getDisplayValues(); // Wants to, From, To
    var out = {ok: true, total: 0, riders: 0, drivers: 0, trips: []}, seen = {};
    rows.forEach(function (r) {
      if (!r[0]) return;
      out.total++;
      if (r[0] !== ROLES.offer) out.riders++;
      if (r[0] !== ROLES.ride) out.drivers++;
      var from = safe(r[1]), to = safe(r[2]), key = JSON.stringify([from, to]);
      if (!from && !to) return;
      if (!seen[key]) out.trips.push(seen[key] = {from: from, to: to, count: 0});
      seen[key].count++;
    });
    return reply(out);
  } catch (err) {
    console.error(err);
    return reply({ok: false, error: 'count'});
  }
}

function safe(v) { v = text(v, 120); return /@|\d[\d\s-]{4,}\d/.test(v) ? '' : v; }
function text(v, max) { return String(v == null ? '' : v).trim().slice(0, max); }
function place(v) { return text(v, 200).replace(/^[\s\u200b-\u200f\u2060\ufeff'=+\-@＝＋－＠]+/, '').slice(0, 120); }
function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
