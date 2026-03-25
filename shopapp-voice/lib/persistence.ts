import type { Prisma, PrismaClient } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import type { AdvanceInput, BankInput, ExpenseInput, SalaryInput, SalesInput } from '@/lib/validation';

export async function saveSalary(input: SalaryInput, db: PrismaClient | Prisma.TransactionClient = prisma) {
  return db.salaryEntry.create({
    data: {
      name: input.name,
      amount: input.amount,
      date: input.date,
      month: input.month ?? null,
      notes: input.notes ?? null,
      transcriptOriginal: input.metadata.transcript_original ?? null,
      transcriptEn: input.metadata.transcript_en,
      detectedLanguage: input.metadata.detected_language,
      confidence: input.metadata.confidence
    }
  });
}

export async function saveExpense(input: ExpenseInput, db: PrismaClient | Prisma.TransactionClient = prisma) {
  return db.expenseEntry.create({
    data: {
      category: input.category,
      amount: input.amount,
      date: input.date,
      description: input.description ?? null,
      transcriptOriginal: input.metadata.transcript_original ?? null,
      transcriptEn: input.metadata.transcript_en,
      detectedLanguage: input.metadata.detected_language,
      confidence: input.metadata.confidence
    }
  });
}

export async function saveAdvance(input: AdvanceInput, db: PrismaClient | Prisma.TransactionClient = prisma) {
  return db.advanceEntry.create({
    data: {
      name: input.name,
      amount: input.amount,
      date: input.date,
      notes: input.notes ?? null,
      transcriptOriginal: input.metadata.transcript_original ?? null,
      transcriptEn: input.metadata.transcript_en,
      detectedLanguage: input.metadata.detected_language,
      confidence: input.metadata.confidence
    }
  });
}

export async function saveSales(input: SalesInput, db: PrismaClient | Prisma.TransactionClient = prisma) {
  return db.salesEntry.create({
    data: {
      customerName: input.customerName ?? null,
      amount: input.amount,
      date: input.date,
      notes: input.notes ?? null,
      transcriptOriginal: input.metadata.transcript_original ?? null,
      transcriptEn: input.metadata.transcript_en,
      detectedLanguage: input.metadata.detected_language,
      confidence: input.metadata.confidence
    }
  });
}

export async function saveBank(input: BankInput, db: PrismaClient | Prisma.TransactionClient = prisma) {
  return db.bankEntry.create({
    data: {
      type: input.type,
      amount: input.amount,
      date: input.date,
      description: input.description ?? null,
      transcriptOriginal: input.metadata.transcript_original ?? null,
      transcriptEn: input.metadata.transcript_en,
      detectedLanguage: input.metadata.detected_language,
      confidence: input.metadata.confidence
    }
  });
}
