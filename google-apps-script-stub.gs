/**
 * Paste into a Google Apps Script project, deploy as Web app:
 * Deploy → New deployment → Web app
 * Execute as: Me
 * Who has access: Anyone (or your org)
 *
 * The site POSTs application/x-www-form-urlencoded fields (no Cloud Function).
 * Field names: name, email, role, company, pain, volume, message, locale, submittedAt
 *
 * First submission will prompt you to authorize Gmail send access.
 * Change CONTACT_TO below if the inbox should differ.
 */
var CONTACT_TO = "contact@corintel.ca";

function doPost(e) {
  var name = e.parameter.name || "";
  var email = e.parameter.email || "";
  var role = e.parameter.role || "";
  var company = e.parameter.company || "";
  var pain = e.parameter.pain || "";
  var volume = e.parameter.volume || "";
  var message = e.parameter.message || "";
  var locale = e.parameter.locale || "";
  var submittedAt = e.parameter.submittedAt || "";

  if (!name && e.postData && e.postData.contents) {
    try {
      var data = JSON.parse(e.postData.contents);
      name = data.name || name;
      email = data.email || email;
      role = data.role || role;
      company = data.company || company;
      pain = data.pain || pain;
      volume = data.volume != null ? String(data.volume) : volume;
      message = data.message || message;
      locale = data.locale || locale;
      submittedAt = data.submittedAt || submittedAt;
    } catch (err) {
      /* ignore */
    }
  }

  if (!email) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: "Missing email" })
    ).setMimeType(ContentService.MimeType.JSON);
  }

  var bodyLines = [
    "Name: " + name,
    "Email: " + email,
    "Role: " + role,
    "Company: " + company,
    "Pain: " + pain,
    "Volume: " + volume,
    "Locale: " + locale,
    "Submitted at: " + submittedAt,
    "",
    "Message:",
    message,
  ];
  var bodyText = bodyLines.join("\n");

  try {
    GmailApp.sendEmail(CONTACT_TO, "ZeroDragNet Contact from " + name, bodyText, {
      replyTo: email,
    });
  } catch (err) {
    Logger.log("GmailApp.sendEmail failed: " + err);
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }

  return ContentService.createTextOutput(JSON.stringify({ ok: true, success: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({
      ok: true,
      message: "UK–Paris Express form endpoint (POST urlencoded or JSON)",
    })
  ).setMimeType(ContentService.MimeType.JSON);
}
