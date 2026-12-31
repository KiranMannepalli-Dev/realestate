import cors from 'cors';
import express, { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BRAND_INFO, PROJECTS_SUMMARY } from './data/projects.js';

interface InquiryPayload {
  name?: string;
  phone?: string;
  project?: string;
  message?: string;
}

interface StoredInquiry {
  id: string;
  name: string;
  phone: string;
  project: string;
  message: string;
  createdAt: string;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SERVER_ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(SERVER_ROOT, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const FRONTEND_DIST_DIR = path.resolve(SERVER_ROOT, '..', 'frontend', 'dist');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());

function readInquiries(): StoredInquiry[] {
  try {
    if (!fs.existsSync(INQUIRIES_FILE)) return [];
    const raw = fs.readFileSync(INQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as StoredInquiry[]) : [];
  } catch {
    return [];
  }
}

function saveInquiry(entry: StoredInquiry): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const existing = readInquiries();
  existing.push(entry);
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf8');
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    service: 'novera-backend',
    brand: BRAND_INFO.name,
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/projects', (_req: Request, res: Response) => {
  res.json({ ok: true, projects: PROJECTS_SUMMARY });
});

app.get('/api/projects/:slug', (req: Request, res: Response) => {
  const project = PROJECTS_SUMMARY.find((p) => p.slug === req.params.slug);
  if (!project) {
    res.status(404).json({ ok: false, error: 'Project not found' });
    return;
  }
  res.json({ ok: true, project });
});

app.post('/api/inquiries', (req: Request, res: Response) => {
  const body = (req.body ?? {}) as InquiryPayload;
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const project = typeof body.project === 'string' && body.project.trim() ? body.project.trim() : 'General Inquiry';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || !phone) {
    res.status(400).json({ ok: false, error: 'Name and phone are required' });
    return;
  }

  const entry: StoredInquiry = {
    id: `inq_${Date.now()}`,
    name,
    phone,
    project,
    message,
    createdAt: new Date().toISOString(),
  };

  saveInquiry(entry);

  const text =
    `Hello ${BRAND_INFO.director} (NOVERA - TRUE REALITY),%0A` +
    `Name: ${encodeURIComponent(name)}%0A` +
    `Phone: ${encodeURIComponent(phone)}%0A` +
    `Project: ${encodeURIComponent(project)}` +
    (message ? `%0AMessage: ${encodeURIComponent(message)}` : '');

  const whatsappUrl = `${BRAND_INFO.whatsappBase}?text=${text}`;

  res.status(201).json({
    ok: true,
    id: entry.id,
    whatsappUrl,
  });
});

if (fs.existsSync(FRONTEND_DIST_DIR)) {
  app.use(express.static(FRONTEND_DIST_DIR));
  app.get('/{*splat}', (_req: Request, res: Response) => {
    res.sendFile(path.join(FRONTEND_DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`NOVERA server listening on http://localhost:${PORT}`);
});
