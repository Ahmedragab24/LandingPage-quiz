// Google Apps Script code to handle POST requests and append to Google Sheet
//
// ==================== HOW TO USE ====================
// 1. Create a Google Sheet in your Google Drive (in the folder you linked).
// 2. Go to Extensions > Apps Script in the Google Sheet menu.
// 3. Delete any code there and paste this code completely.
// 4. Click the "Save" icon (or Ctrl+S).
// 5. Click "Deploy" > "New deployment" from the top right button.
// 6. Select type: "Web App" (Click the gear icon next to "Select type").
// 7. Execute as: "Me" (your email).
// 8. Who has access: "Anyone".
// 9. Click "Deploy" and authorize the script (Accept the security warning if it appears).
// 10. Copy the "Web app URL" provided.
// 11. Open your project file: "assets/Js/main.js".
// 12. Paste the URL inside the quotes for `const GOOGLE_SCRIPT_URL = 'PASTE_URL_HERE';`.
// ====================================================

const SHEET_NAME = "Competition data"; // Change if your sheet has a different name

function doPost(e) {
  try {
    const sheet =
      SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);

    // Parse the incoming JSON payload
    let data;
    if (e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else {
      return ContentService.createTextOutput(
        JSON.stringify({ status: "error", message: "No data received" }),
      ).setMimeType(ContentService.MimeType.JSON);
    }

    // Set up headers if the sheet is empty or if it's the first row
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp",
        "Full Name",
        "Email",
        "Country",
        "Suggestion 1 - Name",
        "Suggestion 1 - Reason",
        "Suggestion 2 - Name",
        "Suggestion 2 - Reason",
        "Suggestion 3 - Name",
        "Suggestion 3 - Reason",
      ]);
      // Optional: Style header row
      sheet
        .getRange(1, 1, 1, 10)
        .setFontWeight("bold")
        .setBackground("#f3f3f3");
    }

    // Append the row with data
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.fullName || "",
      data.email || "",
      data.country || "",
      data.sug1_name || "",
      data.sug1_desc || "",
      data.sug2_name || "",
      data.sug2_desc || "",
      data.sug3_name || "",
      data.sug3_desc || "",
    ]);

    // Return success to the Javascript fetch
    return ContentService.createTextOutput(
      JSON.stringify({ status: "success" }),
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: error.toString() }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

// Add an empty doGet to prevent errors if someone visits the URL directly in a browser
function doGet(e) {
  return ContentService.createTextOutput(
    "Web App is running. Ready to receive POST requests.",
  );
}
