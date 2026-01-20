import { Resend } from "resend";
import Twilio from "twilio";

const resend = new Resend(process.env.RESEND_API_KEY);

const twilioClient =
  process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN
    ? Twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
    : null;

interface LeadNotification {
  leadName: string;
  leadEmail: string;
  leadPhone?: string;
  message?: string;
  propertyTitle?: string;
  propertyAddress?: string;
  propertyPrice?: string;
  timestamp: Date;
}

export async function sendLeadEmailNotification(lead: LeadNotification) {
  const notificationEmail = process.env.NOTIFICATION_EMAIL;

  if (!notificationEmail || !process.env.RESEND_API_KEY) {
    console.log("Email notification skipped: Missing configuration");
    return { success: false, error: "Email not configured" };
  }

  const propertyInfo = lead.propertyTitle
    ? `
    <h3 style="color: #0284c7; margin-top: 20px;">Property of Interest</h3>
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;"><strong>Title:</strong></td>
        <td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;">${lead.propertyTitle}</td>
      </tr>
      ${
        lead.propertyAddress
          ? `<tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;"><strong>Address:</strong></td>
        <td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;">${lead.propertyAddress}</td>
      </tr>`
          : ""
      }
      ${
        lead.propertyPrice
          ? `<tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;"><strong>Price:</strong></td>
        <td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;">${lead.propertyPrice}</td>
      </tr>`
          : ""
      }
    </table>`
    : "";

  try {
    const { data, error } = await resend.emails.send({
      from: "Bear Brothers Holdings <notifications@bearbrothersholdings.com>",
      to: notificationEmail,
      subject: `🏠 New Lead: ${lead.leadName} - ${lead.propertyTitle || "General Inquiry"}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">🐻 New Lead Received!</h1>
          </div>

          <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #e5e7eb; border-top: none;">
            <h2 style="color: #111827; margin-top: 0;">Lead Information</h2>

            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;"><strong>Name:</strong></td>
                <td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;">${lead.leadName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;"><strong>Email:</strong></td>
                <td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;">
                  <a href="mailto:${lead.leadEmail}" style="color: #0284c7;">${lead.leadEmail}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;"><strong>Phone:</strong></td>
                <td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;">
                  ${lead.leadPhone ? `<a href="tel:${lead.leadPhone.replace(/\D/g, "")}" style="color: #0284c7;">${lead.leadPhone}</a>` : "Not provided"}
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;"><strong>Received:</strong></td>
                <td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;">${lead.timestamp.toLocaleString()}</td>
              </tr>
            </table>

            ${propertyInfo}

            ${
              lead.message
                ? `
            <h3 style="color: #0284c7; margin-top: 20px;">Message</h3>
            <div style="background: white; padding: 15px; border-radius: 8px; border: 1px solid #e5e7eb;">
              ${lead.message}
            </div>
            `
                : ""
            }

            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
              <p style="margin: 0; color: #6b7280; font-size: 14px;">
                This lead was captured from your website.
                <a href="${process.env.NEXT_PUBLIC_APP_URL}/admin/leads" style="color: #0284c7;">View in Admin Portal</a>
              </p>
            </div>
          </div>

          <div style="text-align: center; margin-top: 20px; color: #9ca3af; font-size: 12px;">
            <p>Bear Brothers Holdings LLC</p>
          </div>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error("Email notification error:", error);
      return { success: false, error: error.message };
    }

    console.log("Email notification sent:", data);
    return { success: true, data };
  } catch (error) {
    console.error("Email notification failed:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export async function sendLeadSMSNotification(lead: LeadNotification) {
  const notificationPhone = process.env.NOTIFICATION_PHONE_NUMBER;
  const twilioPhone = process.env.TWILIO_PHONE_NUMBER;

  if (!twilioClient || !notificationPhone || !twilioPhone) {
    console.log("SMS notification skipped: Missing configuration");
    return { success: false, error: "SMS not configured" };
  }

  const propertyInfo = lead.propertyTitle
    ? `Property: ${lead.propertyTitle}${lead.propertyPrice ? ` (${lead.propertyPrice})` : ""}`
    : "General Inquiry";

  const message = `🏠 NEW LEAD - Bear Brothers Holdings

${lead.leadName}
📧 ${lead.leadEmail}
${lead.leadPhone ? `📞 ${lead.leadPhone}` : ""}

${propertyInfo}

${lead.message ? `Message: "${lead.message.substring(0, 100)}${lead.message.length > 100 ? "..." : ""}"` : ""}

Received: ${lead.timestamp.toLocaleString()}`;

  try {
    const result = await twilioClient.messages.create({
      body: message,
      from: twilioPhone,
      to: notificationPhone,
    });

    console.log("SMS notification sent:", result.sid);
    return { success: true, sid: result.sid };
  } catch (error) {
    console.error("SMS notification failed:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export async function notifyNewLead(lead: LeadNotification) {
  const results = await Promise.allSettled([
    sendLeadEmailNotification(lead),
    sendLeadSMSNotification(lead),
  ]);

  return {
    email:
      results[0].status === "fulfilled" ? results[0].value : { success: false },
    sms:
      results[1].status === "fulfilled" ? results[1].value : { success: false },
  };
}
