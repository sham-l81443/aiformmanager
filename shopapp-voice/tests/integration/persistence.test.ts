import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { PrismaClient } from '@prisma/client';
import { saveSalary } from '@/lib/persistence';

const dbPath = path.resolve(process.cwd(), 'tmp-test.db');
const url = `file:${dbPath}`;

let db: PrismaClient;

describe('persistence', () => {
  beforeAll(async () => {
    if (fs.existsSync(dbPath)) {
      fs.unlinkSync(dbPath);
    }
    db = new PrismaClient({ datasources: { db: { url } } });
    await db.$executeRawUnsafe(
      'CREATE TABLE IF NOT EXISTS SalaryEntry (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, amount REAL NOT NULL, date TEXT NOT NULL, month TEXT, notes TEXT, transcriptOriginal TEXT, transcriptEn TEXT NOT NULL, detectedLanguage TEXT NOT NULL, confidence TEXT NOT NULL, createdAt DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL)'
    );
  });

  afterAll(async () => {
    await db.$disconnect();
    if (fs.existsSync(dbPath)) {
      fs.unlinkSync(dbPath);
    }
  });

  it('saves salary rows with metadata', async () => {
    const row = await saveSalary(
      {
        name: 'Rajan',
        amount: 5000,
        date: '2026-03-25',
        month: 'March',
        notes: 'voice',
        metadata: {
          transcript_original: 'rajan salary',
          transcript_en: 'pay salary to rajan',
          detected_language: 'ml',
          confidence: 'high'
        }
      },
      db
    );

    expect(row.name).toBe('Rajan');
    expect(row.detectedLanguage).toBe('ml');
  });
});
