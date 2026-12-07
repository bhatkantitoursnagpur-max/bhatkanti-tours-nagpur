import nodemailer from 'nodemailer';

const BUSINESS_EMAIL = process.env.BUSINESS_EMAIL || 'bhatkantitoursnagpur@gmail.com';
const EMAIL_SUBJECT = 'New Tour Enquiry – Bhatkanti Tours Nagpur';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildEmailHtml(enquiry, referenceNumber) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #0A192F 0%, #0EA5E9 100%); color: #ffffff; padding: 24px;">
        <h2 style="margin: 0; font-size: 20px;">BHATKANTI TOURS NAGPUR</h2>
        <p style="margin: 6px 0 0; opacity: 0.9; font-size: 14px;">New Customer Tour Enquiry • Ref: <strong>${escapeHtml(referenceNumber)}</strong></p>
      </div>
      <div style="padding: 24px; background: #ffffff; color: #0f172a;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #64748b; width: 170px;">Reference Number</td><td style="padding: 8px 0; font-weight: bold;">${escapeHtml(referenceNumber)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Customer Name</td><td style="padding: 8px 0;">${escapeHtml(enquiry.fullName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Mobile / WhatsApp</td><td style="padding: 8px 0;">${escapeHtml(enquiry.mobile)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Email Address</td><td style="padding: 8px 0;">${escapeHtml(enquiry.email)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Destination</td><td style="padding: 8px 0;"><strong>${escapeHtml(enquiry.destination)}</strong></td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Tour Package</td><td style="padding: 8px 0;">${escapeHtml(enquiry.tourPackage || 'Not Specified')}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Travel Dates</td><td style="padding: 8px 0;">${escapeHtml(enquiry.startDate || 'Flexible')} to ${escapeHtml(enquiry.endDate || 'Flexible')}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Travellers</td><td style="padding: 8px 0;">Adults: ${escapeHtml(enquiry.adults)} | Children: ${escapeHtml(enquiry.children)} | Rooms: ${escapeHtml(enquiry.rooms)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Travel Type</td><td style="padding: 8px 0;">${escapeHtml(enquiry.travelType || 'Customized Tour')}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Approx. Budget</td><td style="padding: 8px 0;">${escapeHtml(enquiry.budget || 'Not Specified')}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b;">Enquiry Source</td><td style="padding: 8px 0;">${escapeHtml(enquiry.source === 'chatbot' ? 'AI Travel Chatbot' : 'Website Enquiry Form')}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b; vertical-align: top;">Requirements / Message</td><td style="padding: 8px 0;">${escapeHtml(enquiry.message || 'None provided')}</td></tr>
        </table>
      </div>
      <div style="background: #f8fafc; padding: 14px 24px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0;">
        Bhatkanti Tours Nagpur • Nagpur, Maharashtra, India • +91 9021463880
      </div>
    </div>
  `;
}

function buildEmailText(enquiry, referenceNumber) {
  return [
    `BHATKANTI TOURS NAGPUR - NEW TOUR ENQUIRY`,
    `Reference Number: ${referenceNumber}`,
    `Source: ${enquiry.source === 'chatbot' ? 'AI Travel Chatbot' : 'Website Enquiry Form'}`,
    `----------------------------------------`,
    `Name: ${enquiry.fullName}`,
    `Mobile: ${enquiry.mobile}`,
    `Email: ${enquiry.email}`,
    `Destination: ${enquiry.destination}`,
    `Tour Package: ${enquiry.tourPackage || 'Not Specified'}`,
    `Travel Dates: ${enquiry.startDate || 'Flexible'} to ${enquiry.endDate || 'Flexible'}`,
    `Passengers: ${enquiry.adults} Adults, ${enquiry.children} Children, ${enquiry.rooms} Rooms`,
    `Travel Type: ${enquiry.travelType || 'Customized Tour'}`,
    `Approximate Budget: ${enquiry.budget || 'Not Specified'}`,
    `Message: ${enquiry.message || 'None provided'}`,
  ].join('\n');
}

export async function sendEnquiryEmail(enquiry, referenceNumber) {
  const html = buildEmailHtml(enquiry, referenceNumber);
  const text = buildEmailText(enquiry, referenceNumber);

  // Option 1: Resend API
  if (process.env.RESEND_API_KEY) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM || 'Bhatkanti Tours Nagpur <onboarding@resend.dev>',
          to: [BUSINESS_EMAIL],
          reply_to: enquiry.email && enquiry.email !== 'Not Provided' ? enquiry.email : undefined,
          subject: `${EMAIL_SUBJECT} (${referenceNumber})`,
          html,
          text,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { delivered: false, status: 'failed', detail: data?.message || `Resend HTTP ${res.status}` };
      }
      return { delivered: true, status: 'sent_resend', detail: `Resend ID: ${data.id}` };
    } catch (err) {
      return { delivered: false, status: 'failed', detail: err.message };
    }
  }

  // Option 2: SMTP via Nodemailer
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: String(process.env.SMTP_SECURE || 'false') === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const info = await transporter.sendMail({
        from: process.env.EMAIL_FROM || `"Bhatkanti Tours Nagpur" <${process.env.SMTP_USER}>`,
        to: BUSINESS_EMAIL,
        replyTo: enquiry.email && enquiry.email !== 'Not Provided' ? enquiry.email : undefined,
        subject: `${EMAIL_SUBJECT} (${referenceNumber})`,
        text,
        html,
      });

      return { delivered: true, status: 'sent_smtp', detail: `Message ID: ${info.messageId}` };
    } catch (err) {
      return { delivered: false, status: 'failed', detail: err.message };
    }
  }

  // Graceful unconfigured mode (saved in SQLite; operator needs to configure .env for live mail delivery)
  console.log(`[Enquiry Email Pending Configuration] Ref: ${referenceNumber} -> Target: ${BUSINESS_EMAIL}`);
  return {
    delivered: false,
    status: 'saved_email_pending_config',
    detail: 'Email provider not configured in .env yet (RESEND_API_KEY or SMTP_* required for live inbox delivery).',
  };
}
