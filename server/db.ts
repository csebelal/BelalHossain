import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { createPublicSeedDataset } from '../src/shared/portfolioSeed.ts';
import type { PortfolioDatabase } from '../src/types/portfolio.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'portfolio-db.json');

export const UPLOADS_DIR = path.resolve(process.cwd(), 'uploads');

function ensureDirectories(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const expectedBuffer = Buffer.from(keyHex, 'hex');
  const actualBuffer = crypto.scryptSync(password, salt, 64);
  if (expectedBuffer.length !== actualBuffer.length) return false;
  return crypto.timingSafeEqual(expectedBuffer, actualBuffer);
}

function createSeedDatabase(): PortfolioDatabase {
  const now = new Date().toISOString();
  const publicSeed = createPublicSeedDataset();
  return {
    users: [
      {
        id: 'usr-admin-1',
        email: process.env.ADMIN_EMAIL?.trim() || 'csebelal9@gmail.com',
        name: 'Md Belal Hossain',
        role: 'admin',
        passwordHash: null,
        resetTokenHash: null,
        resetTokenExpiresAt: null,
        createdAt: now,
      },
    ],
    ...publicSeed,
    contactMessages: [],
  };
}

let cachedDb: PortfolioDatabase | null = null;

export function readDb(): PortfolioDatabase {
  ensureDirectories();
  if (cachedDb) return cachedDb;

  if (!fs.existsSync(DB_PATH)) {
    const seed = createSeedDatabase();
    writeDb(seed);
    cachedDb = seed;
    return seed;
  }

  try {
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as PortfolioDatabase;

    // One-time seamless migration if database still holds the initial sample persona
    if (parsed.siteSettings?.brandName === 'Julian Vance') {
      const freshSeed = createSeedDatabase();
      const existingAdmin = parsed.users?.[0];
      if (existingAdmin?.passwordHash) {
        freshSeed.users[0].passwordHash = existingAdmin.passwordHash;
      }
      if (Array.isArray(parsed.contactMessages) && parsed.contactMessages.length > 0) {
        freshSeed.contactMessages = parsed.contactMessages.filter(
          (m) => m.id !== 'msg-seed-1'
        );
      }
      writeDb(freshSeed);
      cachedDb = freshSeed;
      return freshSeed;
    }

    // Backfill newly added SiteSettings fields and migrate default brand assets
    const defaults = createSeedDatabase().siteSettings;
    let needsSave = false;
    const nextSettings = {
      ...defaults,
      ...parsed.siteSettings,
      education: parsed.siteSettings.education ?? defaults.education,
      certifications: parsed.siteSettings.certifications ?? defaults.certifications,
      reference: parsed.siteSettings.reference ?? defaults.reference,
    };

    if (nextSettings.profileImage === '/src/assets/images/hero_executive_portrait_1796899035400.jpg') {
      nextSettings.profileImage = defaults.profileImage;
      needsSave = true;
    }
    if (nextSettings.accentColor === '#E84A27') {
      nextSettings.accentColor = defaults.accentColor;
      needsSave = true;
    }
    if (!parsed.siteSettings.logoUrl) {
      nextSettings.logoUrl = defaults.logoUrl;
      nextSettings.fullLogoUrl = defaults.fullLogoUrl;
      needsSave = true;
    }

    parsed.siteSettings = nextSettings;
    if (needsSave) {
      writeDb(parsed);
    }

    cachedDb = parsed;
    return parsed;
  } catch {
    const seed = createSeedDatabase();
    writeDb(seed);
    cachedDb = seed;
    return seed;
  }
}

export function writeDb(data: PortfolioDatabase): void {
  ensureDirectories();
  const tempPath = `${DB_PATH}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tempPath, DB_PATH);
  cachedDb = data;
}

export function mutateDb<T>(updater: (db: PortfolioDatabase) => T): T {
  const db = readDb();
  const result = updater(db);
  writeDb(db);
  return result;
}
