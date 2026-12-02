import "dotenv/config";

const token = process.env.TELEGRAM_BOT_TOKEN;
const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
const baseUrl = (process.env.TELEGRAM_WEBHOOK_BASE_URL || process.env.VERCEL_URL || "").replace(/\/$/, "");
const webhookUrl = baseUrl ? `${baseUrl.startsWith("http") ? baseUrl : `https://${baseUrl}`}/api/telegram` : "";

if (!token || !secret || !webhookUrl) {
  console.error("Set TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET, and TELEGRAM_WEBHOOK_BASE_URL (or VERCEL_URL) first.");
  process.exit(1);
}
if (!/^[A-Za-z0-9_-]{1,256}$/.test(secret)) {
  console.error("TELEGRAM_WEBHOOK_SECRET must contain only A-Z, a-z, 0-9, underscore, or hyphen.");
  process.exit(1);
}

const response = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ url: webhookUrl, secret_token: secret, allowed_updates: ["message"], drop_pending_updates: false }),
});
const result = await response.json();
if (!response.ok || !result.ok) {
  console.error(`Telegram rejected the webhook setup (HTTP ${response.status}).`);
  process.exit(1);
}
console.log(`Webhook set to ${webhookUrl}`);
