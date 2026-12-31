import cors from 'cors';
import express, { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BRAND_INFO, PROJECTS_SUMMARY } from './data/projects.js';

type InquiryStatus = 'new' | 'contacted' | 'closed';

interface InquiryPayload {
  name?: string;
  phone?: string;
  project?: string;
  message?: string;
  status?: InquiryStatus;
}

interface StoredInquiry {
  id: string;
  name: string;
  phone: string;
  project: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
  updatedAt?: string;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SERVER_ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(SERVER_ROOT, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const FRONTEND_DIST_DIR = path.resolve(SERVER_ROOT, '..', 'frontend', 'dist');

const VALID_STATUSES: ReadonlySet<string> = new Set(['new', 'contacted', 'closed']);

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

function writeInquiries(items: StoredInquiry[]): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(items, null, 2), 'utf8');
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

// READ all inquiries
app.get('/api/inquiries', (_req: Request, res: Response) => {
  const inquiries = readInquiries();
  res.json({ ok: true, count: inquiries.length, inquiries });
});

// READ single inquiry by ID
app.get('/api/inquiries/:id', (req: Request, res: Response) => {
  const inquiry = readInquiries().find((item) => item.id === req.params.id);
  if (!inquiry) {
    res.status(404).json({ ok: false, error: 'Inquiry not found' });
    return;
  }
  res.json({ ok: true, inquiry });
});

// CREATE inquiry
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
    id: `inq_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    name,
    phone,
    project,
    message,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  const existing = readInquiries();
  existing.push(entry);
  writeInquiries(existing);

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
    inquiry: entry,
    whatsappUrl,
  });
});

// UPDATE inquiry by ID
app.patch('/api/inquiries/:id', (req: Request, res: Response) => {
  const body = (req.body ?? {}) as InquiryPayload;
  const items = readInquiries();
  const idx = items.findIndex((item) => item.id === req.params.id);

  if (idx === -1) {
    res.status(404).json({ ok: false, error: 'Inquiry not found' });
    return;
  }

  const current = items[idx];
  const updated: StoredInquiry = {
    ...current,
    name: typeof body.name === 'string' && body.name.trim() ? body.name.trim() : current.name,
    phone: typeof body.phone === 'string' && body.phone.trim() ? body.phone.trim() : current.phone,
    project: typeof body.project === 'string' && body.project.trim() ? body.project.trim() : current.project,
    message: typeof body.message === 'string' ? body.message.trim() : current.message,
    status:
      typeof body.status === 'string' && VALID_STATUSES.has(body.status)
        ? (body.status as InquiryStatus)
        : current.status,
    updatedAt: new Date().toISOString(),
  };

  items[idx] = updated;
  writeInquiries(items);

  res.json({ ok: true, inquiry: updated });
});

// DELETE inquiry by ID
app.delete('/api/inquiries/:id', (req: Request, res: Response) => {
  const items = readInquiries();
  const idx = items.findIndex((item) => item.id === req.params.id);

  if (idx === -1) {
    res.status(404).json({ ok: false, error: 'Inquiry not found' });
    return;
  }

  const [removed] = items.splice(idx, 1);
  writeInquiries(items);

  res.json({ ok: true, deletedId: removed.id });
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
