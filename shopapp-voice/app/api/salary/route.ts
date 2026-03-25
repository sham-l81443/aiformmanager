import { ZodError } from 'zod';
import { saveSalary } from '@/lib/persistence';
import { salarySchema } from '@/lib/validation';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const payload = salarySchema.parse(await request.json());
    const entry = await saveSalary(payload);
    return Response.json({ ok: true, entry });
  } catch (caught) {
    if (caught instanceof ZodError) {
      return Response.json({ error: caught.issues[0]?.message ?? 'Validation failed' }, { status: 400 });
    }
    const message = caught instanceof Error ? caught.message : 'Save failed';
    return Response.json({ error: message }, { status: 500 });
  }
}
