import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { insertEnquiry, updateEnquiryEmailStatus, getEnquiryCount } from './db.js';
import { sendEnquiryEmail } from './email.js';
import { handleChatTurn, getSubmittedMessage } from './chatbot.js';

const app = express();
const PORT = Number(process.env.PORT || 3001);

// Trust Render / reverse-proxy headers for accurate IP rate limiting
app.set('trust proxy', 1);

const packagesJsonPath = path.resolve(process.cwd(), 'shared', 'packages.json');
const catalog = JSON.parse(fs.readFileSync(packagesJsonPath, 'utf-8'));

app.use(
  helmet({
    contentSecurityPolicy: false,
    // Allow embedding inside Google Sites (sites.google.com) if user embeds the Render URL
    frameguard: false,
  })
);
app.use(express.json({ limit: '100kb' }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests from this IP. Please try again after a few minutes.' },
});

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 12,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many enquiries submitted. Please contact us directly on WhatsApp +91 9021463880.' },
});

app.use('/api/', apiLimiter);

function validateEnquiryPayload(body) {
  const errors = {};
  const fullName = String(body.fullName || '').trim();
  const mobileRaw = String(body.mobile || '').replace(/\s+/g, '');
  const email = String(body.email || '').trim();
  const destination = String(body.destination || '').trim();
  const startDate = String(body.startDate || '').trim();
  const endDate = String(body.endDate || '').trim();

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  const normalizedPhone = mobileRaw.replace(/^\+91/, '').replace(/^0/, '');
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!destination) {
    errors.destination = 'Please select a destination.';
  }
  if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
    errors.endDate = 'Travel end date cannot be earlier than the start date.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    cleaned: {
      fullName,
      mobile: `+91 ${normalizedPhone}`,
      email,
      destination,
      tourPackage: String(body.tourPackage || 'Custom / Not Specified').trim(),
      startDate,
      endDate,
      adults: Math.max(1, Math.min(100, Number(body.adults ?? 2))),
      children: Math.max(0, Math.min(100, Number(body.children ?? 0))),
      rooms: Math.max(1, Math.min(50, Number(body.rooms ?? 1))),
      budget: String(body.budget || 'Contact for Custom Quote').trim(),
      travelType: String(body.travelType || 'Customized Tour').trim(),
      message: String(body.message || '').trim().slice(0, 2000),
      source: body.source === 'chatbot' ? 'chatbot' : 'web_form',
    },
  };
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    brand: 'BHATKANTI TOURS NAGPUR',
    totalEnquiriesStored: getEnquiryCount(),
    emailConfigured: Boolean(process.env.RESEND_API_KEY || (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS)),
    llmConfigured: Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY),
  });
});

app.get('/api/packages', (req, res) => {
  const { destination } = req.query;
  let packages = catalog.packages;
  if (destination && destination !== 'All') {
    packages = packages.filter(
      (p) => p.destination.toLowerCase() === String(destination).toLowerCase() || p.destinationId === destination
    );
  }
  res.json({
    business: catalog.business,
    destinations: catalog.destinations,
    packages,
  });
});

app.post('/api/enquiries', enquiryLimiter, async (req, res) => {
  // Honeypot spam protection
  if (req.body?.websiteUrl || req.body?.companyFax) {
    return res.status(400).json({ error: 'Spam detected.' });
  }

  const { isValid, errors, cleaned } = validateEnquiryPayload(req.body || {});
  if (!isValid) {
    return res.status(400).json({ error: 'Validation failed.', fields: errors });
  }

  try {
    const clientIp = req.headers['x-forwarded-for']?.toString().split(',')[0] || req.socket.remoteAddress || '';
    const { referenceNumber, createdAt } = insertEnquiry({ ...cleaned, clientIp });

    const emailResult = await sendEnquiryEmail(cleaned, referenceNumber);
    updateEnquiryEmailStatus(referenceNumber, emailResult.status, emailResult.detail);

    const whatsappText = encodeURIComponent(
      `Hello Bhatkanti Tours Nagpur! I just submitted an enquiry (Ref: ${referenceNumber}) for ${cleaned.destination}${
        cleaned.tourPackage && cleaned.tourPackage !== 'Custom / Not Specified' ? ` - ${cleaned.tourPackage}` : ''
      }. Name: ${cleaned.fullName}, Travellers: ${cleaned.adults} Adults, ${cleaned.children} Children.`
    );

    return res.status(201).json({
      success: true,
      referenceNumber,
      createdAt,
      emailDelivered: emailResult.delivered,
      emailStatus: emailResult.status,
      whatsappUrl: `https://wa.me/${catalog.business.whatsappDigits}?text=${whatsappText}`,
      message: 'Thank you! Your enquiry has been received by Bhatkanti Tours Nagpur.',
    });
  } catch (err) {
    console.error('Enquiry error:', err);
    return res.status(500).json({ error: 'Could not process your enquiry. Please try WhatsApp +91 9021463880.' });
  }
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message, history, state, language } = req.body || {};
    if (!message || String(message).trim().length === 0) {
      return res.status(400).json({ error: 'Message is required.' });
    }

    const result = await handleChatTurn({ message, history, state, language });

    if (result.action === 'submit_enquiry') {
      const s = result.state;
      const clientIp = req.headers['x-forwarded-for']?.toString().split(',')[0] || req.socket.remoteAddress || '';
      const enquiryData = {
        fullName: s.fullName || 'Chatbot Guest',
        mobile: s.mobile || '',
        email: s.email || 'Not Provided',
        destination: s.destination || 'Customized Tour',
        tourPackage: s.tourPackage || 'Recommended via Chatbot',
        startDate: s.dates || '',
        endDate: '',
        adults: Number(s.adults ?? 2),
        children: Number(s.children ?? 0),
        rooms: 1,
        budget: s.budget || 'Custom Quote',
        travelType: 'Customized Tour',
        message: `Submitted via Bhatkanti Travel Assistant (${result.language.toUpperCase()}). Preferred dates: ${s.dates || 'Flexible'}`,
        source: 'chatbot',
      };

      const { referenceNumber } = insertEnquiry({ ...enquiryData, clientIp });
      const emailResult = await sendEnquiryEmail(enquiryData, referenceNumber);
      updateEnquiryEmailStatus(referenceNumber, emailResult.status, emailResult.detail);

      const whatsappText = encodeURIComponent(
        `Hello Bhatkanti Tours Nagpur! I submitted an enquiry via Bhatkanti Travel Assistant (Ref: ${referenceNumber}) for ${enquiryData.destination}${
          enquiryData.tourPackage ? ` (${enquiryData.tourPackage})` : ''
        }. Name: ${enquiryData.fullName}, Mobile: ${enquiryData.mobile}.`
      );

      return res.json({
        reply: getSubmittedMessage(result.language, referenceNumber, emailResult),
        language: result.language,
        submitted: true,
        referenceNumber,
        whatsappUrl: `https://wa.me/${catalog.business.whatsappDigits}?text=${whatsappText}`,
        state: { step: 'start', awaitingConfirmation: false },
        quickReplies: ['Plan another trip', 'Explore Packages'],
      });
    }

    return res.json({
      reply: result.reply,
      language: result.language,
      state: result.state,
      quickReplies: result.quickReplies || [],
      submitted: false,
    });
  } catch (err) {
    console.error('Chatbot error:', err);
    return res.status(500).json({
      reply: 'Sorry, I encountered a brief issue. Please reach us directly on WhatsApp +91 9021463880.',
    });
  }
});

// Serve built React app in production
const distDir = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`BHATKANTI TOURS NAGPUR server running at http://localhost:${PORT}`);
});
