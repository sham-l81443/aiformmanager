import { z } from 'zod';

const metadataSchema = z.object({
  transcript_original: z.string().optional(),
  transcript_en: z.string().min(1),
  detected_language: z.string().min(2),
  confidence: z.enum(['high', 'medium', 'low'])
});

export const salarySchema = z.object({
  name: z.string().min(1),
  amount: z.coerce.number().positive(),
  date: z.string().min(1),
  month: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
  metadata: metadataSchema
});

export const expenseSchema = z.object({
  category: z.string().min(1),
  amount: z.coerce.number().positive(),
  date: z.string().min(1),
  description: z.string().optional().nullable(),
  metadata: metadataSchema
});

export const advanceSchema = z.object({
  name: z.string().min(1),
  amount: z.coerce.number().positive(),
  date: z.string().min(1),
  notes: z.string().optional().nullable(),
  metadata: metadataSchema
});

export const salesSchema = z.object({
  customerName: z.string().optional().nullable(),
  amount: z.coerce.number().positive(),
  date: z.string().min(1),
  notes: z.string().optional().nullable(),
  metadata: metadataSchema
});

export const bankSchema = z.object({
  type: z.enum(['credit', 'debit']),
  amount: z.coerce.number().positive(),
  date: z.string().min(1),
  description: z.string().optional().nullable(),
  metadata: metadataSchema
});

export type SalaryInput = z.infer<typeof salarySchema>;
export type ExpenseInput = z.infer<typeof expenseSchema>;
export type AdvanceInput = z.infer<typeof advanceSchema>;
export type SalesInput = z.infer<typeof salesSchema>;
export type BankInput = z.infer<typeof bankSchema>;
