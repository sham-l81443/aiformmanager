import { ZodError } from 'zod';
import { saveExpense } from '@/lib/persistence';
import { expenseSchema } from '@/lib/validation';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const payload = expenseSchema.parse(await request.json());
    const entry = await saveExpense(payload);
    return Response.json({ ok: true, entry });
  } catch (caught) {
    if (caught instanceof ZodError) {
      return Response.json({ error: caught.issues[0]?.message ?? 'Validation failed' }, { status: 400 });
    }
    const message = caught instanceof Error ? caught.message : 'Save failed';
    return Response.json({ error: message }, { status: 500 });
  }
}
