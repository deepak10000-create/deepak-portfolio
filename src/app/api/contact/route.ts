import { NextResponse } from 'next/server';

const webhookUrl =
  'https://discord.com/api/webhooks/1494956921869041847/UlbC5mXACbCRM93fP49yIAVfi7GH3MMYcxmwQml9W27xBnoZXNeQVMrmVlo7JREfyAql';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const name = String(body?.name ?? '').trim().slice(0, 80);
  const email = String(body?.email ?? '').trim().slice(0, 120);
  const message = String(body?.message ?? '').trim().slice(0, 2000);

  if (!name || !emailPattern.test(email) || message.length < 2) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const content = [
    '**New Contact Form Submission**',
    '',
    `**Name:** ${name}`,
    `**Email:** ${email}`,
    `**Message:** ${message}`,
  ].join('\n');

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      content: content.slice(0, 1900),
      username: 'Portfolio Contact Bot',
    }),
  });

  if (!response.ok) {
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
