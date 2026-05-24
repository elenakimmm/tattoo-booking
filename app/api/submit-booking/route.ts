import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: NextRequest) {
  if (!resend) {
    return NextResponse.json(
      { error: 'Email service not configured. Please set RESEND_API_KEY.' },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();

    // Extract form data
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const phone = formData.get('phone') as string;
    const email = formData.get('email') as string;
    const preferredDate = formData.get('preferredDate') as string;
    const preferredTime = formData.get('preferredTime') as string;
    const alternativeDate = formData.get('alternativeDate') as string;
    const alternativeTime = formData.get('alternativeTime') as string;
    const preferredDays = formData.get('preferredDays') as string;
    const firstTattoo = formData.get('firstTattoo') as string;
    const heardAbout = formData.get('heardAbout') as string;
    const city = formData.get('city') as string;
    const tattooColor = formData.get('tattooColor') as string;
    const size = formData.get('size') as string;
    const placement = formData.get('placement') as string;
    const tattooIdeas = formData.get('tattooIdeas') as string;
    const additionalLinks = formData.get('additionalLinks') as string;
    const medicalInfo = formData.get('medicalInfo') as string;

    // Get files
    const files = formData.getAll('files') as File[];

    // Convert files to attachments
    const attachments = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const buffer = await file.arrayBuffer();
      attachments.push({
        filename: `reference-${i + 1}-${file.name}`,
        content: Buffer.from(buffer).toString('base64'),
      });
    }

    // Create HTML email
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
            .section { background: #f9f9f9; padding: 15px; margin: 10px 0; border-left: 4px solid #ff1493; }
            .field { margin: 10px 0; }
            .label { font-weight: bold; color: #1e3c72; }
            .value { color: #555; margin-left: 10px; }
            .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #999; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2>🎨 New Tattoo Booking Request</h2>
              <p>You have received a new booking inquiry</p>
            </div>

            <div class="section">
              <h3>Client Information</h3>
              <div class="field">
                <span class="label">Name:</span>
                <span class="value">${firstName} ${lastName}</span>
              </div>
              <div class="field">
                <span class="label">Email:</span>
                <span class="value">${email}</span>
              </div>
              <div class="field">
                <span class="label">Phone:</span>
                <span class="value">${phone}</span>
              </div>
              <div class="field">
                <span class="label">City:</span>
                <span class="value">${city}</span>
              </div>
            </div>

            <div class="section">
              <h3>Appointment Preferences</h3>
              <div class="field">
                <span class="label">Preferred Date & Time:</span>
                <span class="value">${preferredDate} at ${preferredTime}</span>
              </div>
              ${alternativeDate ? `
              <div class="field">
                <span class="label">Alternative Date & Time:</span>
                <span class="value">${alternativeDate} at ${alternativeTime || 'N/A'}</span>
              </div>
              ` : ''}
              <div class="field">
                <span class="label">Preferred Days:</span>
                <span class="value">${preferredDays}</span>
              </div>
            </div>

            <div class="section">
              <h3>Tattoo Details</h3>
              <div class="field">
                <span class="label">First Tattoo?</span>
                <span class="value">${firstTattoo === 'yes' ? 'Yes' : 'No'}</span>
              </div>
              <div class="field">
                <span class="label">How They Heard About You:</span>
                <span class="value">${heardAbout}</span>
              </div>
              <div class="field">
                <span class="label">Color Style:</span>
                <span class="value">${tattooColor === 'black-grey' ? 'Black & Grey' : 'Color'}</span>
              </div>
              <div class="field">
                <span class="label">Size:</span>
                <span class="value">${size} inches</span>
              </div>
              <div class="field">
                <span class="label">Placement:</span>
                <span class="value">${placement}</span>
              </div>
            </div>

            <div class="section">
              <h3>Tattoo Ideas Description</h3>
              <p style="white-space: pre-wrap;">${tattooIdeas}</p>
            </div>

            ${additionalLinks ? `
            <div class="section">
              <h3>Additional Reference Links</h3>
              <p style="white-space: pre-wrap;">${additionalLinks}</p>
            </div>
            ` : ''}

            ${medicalInfo ? `
            <div class="section">
              <h3>Medical Information</h3>
              <p style="white-space: pre-wrap;">${medicalInfo}</p>
            </div>
            ` : ''}

            <div class="footer">
              <p>Reference images have been attached to this email.</p>
              <p>Please respond to the client at: <strong>${email}</strong></p>
            </div>
          </div>
        </body>
      </html>
    `;

    // Send email to artist
    const artistEmailResponse = await resend.emails.send({
      from: 'noreply@resend.dev',
      to: 'lanena0194@gmail.com',
      subject: `📅 New Tattoo Booking Request from ${firstName} ${lastName}`,
      html: htmlContent,
      attachments: attachments.length > 0 ? attachments : undefined,
    });

    if (artistEmailResponse.error) {
      console.error('Error sending artist email:', artistEmailResponse.error);
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }

    // Send confirmation email to client
    const clientEmailResponse = await resend.emails.send({
      from: 'noreply@resend.dev',
      to: email,
      subject: '✨ Your Tattoo Booking Request Received',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
              .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
              .highlight { background: #fff3e0; padding: 15px; border-radius: 5px; margin: 15px 0; border-left: 4px solid #ff1493; }
              .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #999; text-align: center; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h2>🎨 Booking Request Received!</h2>
              </div>
              <div class="content">
                <p>Hi ${firstName},</p>
                <p>Thank you for your interest in getting a custom tattoo! Your booking request has been received and is being reviewed.</p>

                <div class="highlight">
                  <strong>⚡ What's Next?</strong>
                  <ul>
                    <li>I'll review your design preferences and availability</li>
                    <li>Within 24-48 hours, I'll email you with a quote and available appointment slots</li>
                    <li><strong>Important:</strong> Check your spam/junk folder to ensure you don't miss my response</li>
                    <li>You'll need to send a deposit via E-transfer within 24 hours to confirm your booking</li>
                  </ul>
                </div>

                <p><strong>Your Booking Details:</strong></p>
                <ul>
                  <li>Preferred Date: ${preferredDate}</li>
                  <li>Email: ${email}</li>
                  <li>Phone: ${phone}</li>
                </ul>

                <p>If you have any questions, feel free to reach out to me directly at lanena0194@gmail.com</p>

                <p>Looking forward to creating your custom tattoo! ✨</p>
              </div>
              <div class="footer">
                <p>© 2026 Custom Tattoo Booking System</p>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    if (clientEmailResponse.error) {
      console.error('Error sending client email:', clientEmailResponse.error);
      // Don't fail if client email fails, as the artist email was sent
    }

    return NextResponse.json(
      { success: true, message: 'Booking submitted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing form:', error);
    return NextResponse.json(
      { error: 'Failed to process booking' },
      { status: 500 }
    );
  }
}
