/**
 * RSVP receiver for the wedding website.
 *
 * Setup (about 5 minutes, done by the couple in their own Google account):
 * 1. Create a Google Sheet named "Wedding RSVPs".
 * 2. Extensions > Apps Script. Paste this file in, replacing what's there. Save.
 * 3. Set NOTIFY_EMAIL below (or leave blank for no emails).
 * 4. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Deploy and approve.
 * 5. Copy the web app URL into index.html: <form ... data-endpoint="PASTE URL HERE">
 */
var NOTIFY_EMAIL = '';
var FIELDS = ['name', 'email', 'attending', 'guests', 'guest_names', 'meal', 'dietary', 'song', 'note'];

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Received'].concat(FIELDS));
    sheet.setFrozenRows(1);
  }
  var p = e.parameter || {};
  var row = [new Date()].concat(FIELDS.map(function (f) { return p[f] || ''; }));
  sheet.appendRow(row);

  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(NOTIFY_EMAIL, 'New RSVP: ' + (p.name || 'Guest') + ' (' + (p.attending || '?') + ')',
      FIELDS.map(function (f) { return f + ': ' + (p[f] || ''); }).join('\n'));
  }
  return ContentService.createTextOutput('ok');
}
