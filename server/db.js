import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DB_PATH = process.env.DB_PATH || './data/bhatkanti.sqlite';
const resolvedPath = path.resolve(process.cwd(), DB_PATH);
fs.mkdirSync(path.dirname(resolvedPath), { recursive: true });

const db = new DatabaseSync(resolvedPath);

db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_number TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    mobile TEXT NOT NULL,
    email TEXT NOT NULL,
    destination TEXT NOT NULL,
    tour_package TEXT NOT NULL,
    start_date TEXT,
    end_date TEXT,
    adults INTEGER DEFAULT 2,
    children INTEGER DEFAULT 0,
    rooms INTEGER DEFAULT 1,
    budget TEXT,
    travel_type TEXT,
    message TEXT,
    source TEXT DEFAULT 'web_form',
    email_status TEXT DEFAULT 'pending',
    email_detail TEXT,
    client_ip TEXT,
    created_at TEXT NOT NULL
  );
`);

export function generateReferenceNumber() {
  const now = new Date();
  const datePart = now.toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `BTN-${datePart}-${randomPart}`;
}

export function insertEnquiry(enquiry) {
  const referenceNumber = generateReferenceNumber();
  const createdAt = new Date().toISOString();

  const stmt = db.prepare(`
    INSERT INTO enquiries (
      reference_number, full_name, mobile, email, destination, tour_package,
      start_date, end_date, adults, children, rooms, budget, travel_type,
      message, source, email_status, email_detail, client_ip, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    referenceNumber,
    enquiry.fullName,
    enquiry.mobile,
    enquiry.email,
    enquiry.destination,
    enquiry.tourPackage || 'Not Specified',
    enquiry.startDate || '',
    enquiry.endDate || '',
    Number(enquiry.adults ?? 2),
    Number(enquiry.children ?? 0),
    Number(enquiry.rooms ?? 1),
    enquiry.budget || 'Not Specified',
    enquiry.travelType || 'Customized Tour',
    enquiry.message || '',
    enquiry.source || 'web_form',
    enquiry.emailStatus || 'pending',
    enquiry.emailDetail || '',
    enquiry.clientIp || '',
    createdAt
  );

  return {
    referenceNumber,
    createdAt,
  };
}

export function updateEnquiryEmailStatus(referenceNumber, emailStatus, emailDetail) {
  const stmt = db.prepare(`
    UPDATE enquiries
    SET email_status = ?, email_detail = ?
    WHERE reference_number = ?
  `);
  stmt.run(emailStatus, emailDetail || '', referenceNumber);
}

export function getEnquiryCount() {
  const row = db.prepare('SELECT COUNT(*) AS count FROM enquiries').get();
  return row?.count ?? 0;
}
