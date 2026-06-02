// Instructions:
// 1. Open your Google Apps Script project at https://script.google.com/
// 2. Replace all the code there with the code below.
// 3. Click "Deploy" -> "Manage deployments" -> "Edit" (pencil icon) -> "Deploy" 
//    Make sure "Who has access" is set to "Anyone".

function doPost(e) {
  try {
    // Parse the JSON data sent from the website
    var params = JSON.parse(e.postData.contents);
    
    // Extract the email details
    var toAddress = params.to;           // The subscriber's email address
    var subjectLine = params.subject;    // The news title
    var bodyHtml = params.body;          // The news content formatted in HTML
    
    // Send the email to the specific subscriber, NOT just to yourself!
    MailApp.sendEmail({
      to: toAddress,
      subject: subjectLine,
      htmlBody: bodyHtml
    });
    
    // Return a success message
    return ContentService.createTextOutput(JSON.stringify({ status: "Success", sentTo: toAddress }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error if something goes wrong
    return ContentService.createTextOutput(JSON.stringify({ status: "Error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
