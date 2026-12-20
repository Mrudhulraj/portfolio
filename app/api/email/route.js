import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function POST(request) {
  try {
    if (!resend) {
      return Response.json(
        { error: 'Email service not configured. Set RESEND_API_KEY in .env.local.' },
        { status: 503 }
      );
    }

    const data = await request.json();
    await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to: ['mrudhuln@uci.edu'],
      replyTo: data.email,
      subject: `${data.name} — Portfolio Inquiry`,
      text: `From: ${data.name} (${data.email})\n\n${data.message}`
    });

    return Response.json({ message: 'Email sent' }, { status: 200 });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
