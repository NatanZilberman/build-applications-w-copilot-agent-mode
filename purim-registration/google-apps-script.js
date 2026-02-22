/**
 * Google Apps Script – Purim Registration Backend
 * ================================================
 * This script receives form submissions and saves them to a Google Spreadsheet.
 *
 * HOW TO SET UP (step-by-step):
 * 1. Go to https://sheets.google.com and create a new spreadsheet.
 *    Name the first sheet "Registrations".
 * 2. Go to Extensions → Apps Script.
 * 3. Delete the existing code and paste the entire contents of this file.
 * 4. Click Save (💾), then click Deploy → New deployment.
 *    - Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Click Deploy, authorise when prompted.
 * 6. Copy the Web App URL shown.
 * 7. In index.html replace 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE' with that URL.
 * 8. Done! Every registration will appear as a new row in your spreadsheet.
 */

// ── Column headers (written on first run) ────────────────────────────────────
const HEADERS = [
  'Timestamp',        // חותמת זמן
  'Family Name',      // שם משפחה
  'Adults',           // מבוגרים
  'Children',         // ילדים
  'Total People',     // סה״כ משתתפים
  'Bringing',         // מה מביאים
];

// ── Initialise headers if the sheet is empty ─────────────────────────────────
function ensureHeaders(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);

    // Style the header row
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setBackground('#6a1b9a');
    headerRange.setFontColor('#ffffff');
    headerRange.setFontWeight('bold');
    headerRange.setHorizontalAlignment('center');

    // Freeze the header row so it stays visible when scrolling
    sheet.setFrozenRows(1);

    // Set column widths for readability
    sheet.setColumnWidth(1, 180); // Timestamp
    sheet.setColumnWidth(2, 160); // Family Name
    sheet.setColumnWidth(3, 80);  // Adults
    sheet.setColumnWidth(4, 80);  // Children
    sheet.setColumnWidth(5, 100); // Total
    sheet.setColumnWidth(6, 280); // Bringing
  }
}

// ── Handle GET (health-check / test) ─────────────────────────────────────────
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'Purim registration endpoint is live 🎭' }))
    .setMimeType(ContentService.MimeType.JSON);
}

// ── Handle POST (form submission) ────────────────────────────────────────────
function doPost(e) {
  try {
    const ss    = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('Registrations') || ss.getActiveSheet();

    ensureHeaders(sheet);

    // Parse the JSON body sent by the form
    const data = JSON.parse(e.postData.contents);

    const family   = (data.family   || '').toString().trim();
    const adults   = parseInt(data.adults,   10) || 0;
    const children = parseInt(data.children, 10) || 0;
    const bringing = (data.bringing || '').toString().trim();
    const ts       = data.timestamp || new Date().toLocaleString('he-IL');

    // Append the new row
    sheet.appendRow([ts, family, adults, children, adults + children, bringing]);

    // Alternate row colours for readability
    const lastRow  = sheet.getLastRow();
    const rowRange = sheet.getRange(lastRow, 1, 1, HEADERS.length);
    rowRange.setBackground(lastRow % 2 === 0 ? '#f3e5f5' : '#ffffff');

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
