// ── SaveIn — Google Apps Script Backend ──
// Paste this in script.google.com → New project
// Deploy → Web App → Anyone can access
// Copy the deployment URL into App.js → SHEET_URL

const SHEET_NAME = 'Enquiries';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    // Create sheet + headers on first run
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        'Timestamp', 'Name', 'Phone', 'Email',
        'Parent\'s Area', 'Interested Plan', 'Message'
      ]);
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name || '',
      data.phone || '',
      data.email || '',
      data.city || '',
      data.plan || '',
      data.message || '',
    ]);

    // Optional: email notification
    // MailApp.sendEmail('you@email.com', 'New SaveIn Enquiry', `Name: ${data.name}\nPhone: ${data.phone}`);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test it here: run doGet for a quick health check
function doGet() {
  return ContentService
    .createTextOutput('SaveIn backend is live.')
    .setMimeType(ContentService.MimeType.TEXT);
}
