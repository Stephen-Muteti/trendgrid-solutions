import nodemailer from "nodemailer";

export const handler = async (event) => {
  // Only allow POST
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      company,
      website,
      service,
      budget,
      timeline,
      subject,
      message,
      howHeard,
    } = JSON.parse(event.body);

    // Validate required fields
    if (!firstName || !lastName || !email || !subject || !message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Missing required fields" }),
      };
    }

    // SMTP transporter for Zoho Mail
    const transporter = nodemailer.createTransport({
      host: "smtppro.zoho.com",
      port: 465,
      secure: true,
      auth: {
        user: "info@trendgrid.net",
        pass: process.env.ZOHO_APP_PASSWORD,
      },
    });

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; background-color: #f5f7fa; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #03045e 0%, #0077b6 100%); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
              <h1 style="color: #caf0f8; margin: 0; font-size: 24px; font-weight: 700;">
                New Quote Request
              </h1>
              <p style="color: #90e0ef; margin: 10px 0 0 0; font-size: 14px;">
                TrendGrid IT Consultancy
              </p>
            </div>
            
            <!-- Content -->
            <div style="background: #ffffff; padding: 30px; border-radius: 0 0 12px 12px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
              <!-- Client Info -->
              <div style="margin-bottom: 25px;">
                <h2 style="color: #03045e; font-size: 18px; margin: 0 0 15px 0; padding-bottom: 10px; border-bottom: 2px solid #00b4d8;">
                  Client Information
                </h2>
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 8px 0; color: #666; width: 140px; font-size: 14px;">Name:</td>
                    <td style="padding: 8px 0; color: #03045e; font-weight: 600; font-size: 14px;">${firstName} ${lastName}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #666; font-size: 14px;">Email:</td>
                    <td style="padding: 8px 0; font-size: 14px;">
                      <a href="mailto:${email}" style="color: #0077b6; text-decoration: none;">${email}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #666; font-size: 14px;">Phone:</td>
                    <td style="padding: 8px 0; color: #03045e; font-size: 14px;">${phone || "Not provided"}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #666; font-size: 14px;">Company:</td>
                    <td style="padding: 8px 0; color: #03045e; font-size: 14px;">${company || "Not provided"}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #666; font-size: 14px;">Website:</td>
                    <td style="padding: 8px 0; font-size: 14px;">
                      ${website ? `<a href="${website}" style="color: #0077b6; text-decoration: none;">${website}</a>` : "Not provided"}
                    </td>
                  </tr>
                </table>
              </div>
              
              <!-- Project Details -->
              <div style="margin-bottom: 25px;">
                <h2 style="color: #03045e; font-size: 18px; margin: 0 0 15px 0; padding-bottom: 10px; border-bottom: 2px solid #00b4d8;">
                  Project Details
                </h2>
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 8px 0; color: #666; width: 140px; font-size: 14px;">Service:</td>
                    <td style="padding: 8px 0; font-size: 14px;">
                      <span style="background: #00b4d8; color: #ffffff; padding: 4px 12px; border-radius: 20px; font-size: 13px;">
                        ${service || "Not specified"}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #666; font-size: 14px;">Budget:</td>
                    <td style="padding: 8px 0; color: #03045e; font-weight: 600; font-size: 14px;">${budget || "Not specified"}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #666; font-size: 14px;">Timeline:</td>
                    <td style="padding: 8px 0; color: #03045e; font-size: 14px;">${timeline || "Not specified"}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #666; font-size: 14px;">Referral Source:</td>
                    <td style="padding: 8px 0; color: #03045e; font-size: 14px;">${howHeard || "Not specified"}</td>
                  </tr>
                </table>
              </div>
              
              <!-- Subject -->
              <div style="margin-bottom: 20px;">
                <h2 style="color: #03045e; font-size: 18px; margin: 0 0 15px 0; padding-bottom: 10px; border-bottom: 2px solid #00b4d8;">
                  Subject
                </h2>
                <p style="color: #03045e; font-size: 16px; font-weight: 600; margin: 0;">
                  ${subject}
                </p>
              </div>
              
              <!-- Message -->
              <div style="margin-bottom: 20px;">
                <h2 style="color: #03045e; font-size: 18px; margin: 0 0 15px 0; padding-bottom: 10px; border-bottom: 2px solid #00b4d8;">
                  Project Details / Message
                </h2>
                <div style="background: #f8fafc; padding: 20px; border-radius: 8px; border-left: 4px solid #0077b6;">
                  <p style="color: #333; line-height: 1.7; margin: 0; white-space: pre-wrap; font-size: 14px;">
                    ${message}
                  </p>
                </div>
              </div>
              
              <!-- Action Button -->
              <div style="text-align: center; margin-top: 30px;">
                <a href="mailto:${email}" 
                   style="display: inline-block; background: linear-gradient(135deg, #0077b6 0%, #00b4d8 100%); color: #ffffff; padding: 14px 30px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px;">
                  Reply to ${firstName}
                </a>
              </div>
            </div>
            
            <!-- Footer -->
            <div style="text-align: center; padding: 20px; color: #666; font-size: 12px;">
              <p style="margin: 0;">
                This email was sent from the TrendGrid website contact form.
              </p>
              <p style="margin: 5px 0 0 0;">
                © ${new Date().getFullYear()} TrendGrid IT Consultancy | Nairobi, Kenya
              </p>
            </div>
          </div>
        </body>
      </html>
    `;

    await transporter.sendMail({
      from: `"TrendGrid Website" <info@trendgrid.net>`,
      to: "info@trendgrid.net",
      replyTo: email,
      subject: `New Quote Request: ${subject}`,
      html: htmlContent,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true }),
    };
  } catch (error) {
    console.error("Error sending email:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
