import { NextResponse } from 'next/server';
import { z } from 'zod';

const ContactSubmissionSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().max(40).optional().nullable(),
  message: z.string().min(5).max(4000),
  _honey: z.string().optional().nullable(),
});

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = ContactSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: 'Campos inválidos no formulário.' },
        { status: 400 }
      );
    }

    // Honeypot anti-spam trap
    if (parsed.data._honey && parsed.data._honey.trim().length > 0) {
      return NextResponse.json({ ok: true, status: 'filtered' });
    }

    return NextResponse.json({
      ok: true,
      recipient: 'danilo@portfoliodanilo.com',
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Erro ao processar solicitação.' },
      { status: 500 }
    );
  }
}
