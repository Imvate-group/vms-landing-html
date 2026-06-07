export default async function handler(req) {
  const { name, email, company, message } = await req.json();
  await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: process.env.TELEGRAM_CHAT_ID,
      text: `👤 ${name}\n📧 ${email}\n🏢 ${company}\n💬 ${message}`,
    }),
  });
  return new Response(JSON.stringify({ ok: true }), { status: 200 });
}