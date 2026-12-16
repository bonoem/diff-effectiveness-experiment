/**
 * Google Apps Script — Free Automatic Data Collector for GitHub Pages
 *
 * Setup (takes ~60 seconds):
 * 1. Create a new Google Sheet (https://sheets.new).
 * 2. Open Extensions -> Apps Script, delete any placeholder code, and paste this file.
 * 3. Click Deploy -> New deployment -> Select type: "Web app".
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 4. Authorize and copy the Web App URL (https://script.google.com/macros/s/.../exec).
 * 5. Paste that URL into `docs/config.js` as `submitEndpoint` and push to GitHub.
 */

const HEADERS = [
  "participant_id",
  "track",
  "form_id",
  "scenario_id",
  "half",
  "task_order",
  "diff_layout",
  "expected_answer",
  "participant_answer",
  "is_correct",
  "response_time_ms",
  "submitted_at",
  "can_read_code",
  "programming_experience",
  "diff_familiarity",
  "age_group",
  "gender",
  "background_field",
  "language",
  "is_pilot",
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const payload = JSON.parse(e.postData.contents);
    const rows = Array.isArray(payload.trials) ? payload.trials : [];
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
    }

    const values = rows.map((row) => HEADERS.map((h) => row[h] ?? ""));
    if (values.length > 0) {
      sheet
        .getRange(sheet.getLastRow() + 1, 1, values.length, HEADERS.length)
        .setValues(values);
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, saved: values.length })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
