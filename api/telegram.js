import { createReport, formatBirthDate } from "../src/numerology.js";

function isValidDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  return !Number.isNaN(date.getTime()) && dateString === date.toISOString().slice(0, 10) && date <= new Date();
}
function parseDate(text) {
  const normalized = text.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(normalized) && isValidDate(normalized)) return normalized;
  const slashDate = normalized.match(/^(\d{1,2})[/. -](\d{1,2})[/. -](\d{4})$/);
  if (!slashDate) return null;
  const [, day, month, year] = slashDate;
  const value = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  return isValidDate(value) ? value : null;
}
function responseFor(text) {
  const input = text.trim();
  if (/^\/(start|help)(@\w+)?\b/i.test(input)) return "Welcome to Orbit ✳\n\nI can calculate a birth-date numerology reading. Send /report and then your date as YYYY-MM-DD or DD/MM/YYYY.\n\nCommands:\n/report — get your reading\n/help — show this guide\n/about — how Orbit works\n\nYour date is used only to calculate a reply; Orbit does not store it in a database.";
  if (/^\/about(@\w+)?\b/i.test(input)) return "Orbit uses a common digit-reduction approach to calculate a life path, birthday, and personal year number. Interpretations are prompts for reflection, not predictions. Numerology is a symbolic practice, not a scientific assessment.";
  if (/^\/report(@\w+)?\b/i.test(input)) return "Send your birth date in YYYY-MM-DD or DD/MM/YYYY format. Example: 1992-08-17";

  const date = parseDate(input);
  if (date) {
    const report = createReport(date);
    const dateText = formatBirthDate(date);
    return `Your Orbit reading for ${dateText}\n\nLife path ${report.lifePath} — ${report.descriptions[report.lifePath].title}\n${report.descriptions[report.lifePath].text}\n\nBirthday ${report.birthday} — ${report.descriptions[report.birthday].title}\n${report.descriptions[report.birthday].text}\n\nPersonal year ${report.personalYear} — ${report.descriptions[report.personalYear].title}\n${report.descriptions[report.personalYear].text}\n\nA symbolic reading for reflection, not a prediction.`;
  }

  if (/life path/i.test(input)) return "Your life path is calculated by adding the digits in your full birth date and reducing them. Send /report to calculate yours.";
  if (/personal year/i.test(input)) return "A personal year is calculated from your birth month and day plus the current calendar year. It is a reflection theme, not a forecast. Send /report to calculate yours.";
  if (/master number/i.test(input)) return "Some numerology traditions keep 11, 22, and 33 as master numbers instead of reducing them to 2, 4, and 6. Interpretations vary.";
  if (/^(thanks|thank you|thx)\b/i.test(input)) return "You’re welcome. Take what feels useful and leave the rest.";
  return "I can help you explore life path, birthday, and personal year numbers. Send /report for a reading or /help for the commands.";
}

async function sendMessage(chatId, text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const result = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text: text.slice(0, 4096), disable_web_page_preview: true }),
  });
  if (!result.ok) throw new Error(`Telegram sendMessage failed with status ${result.status}`);
}

export default async function handler(req, res) {
  if (req.method === "GET") return res.status(200).json({ status: "ready", service: "Orbit Telegram webhook" });
  if (req.method !== "POST") return res.status(405).setHeader("Allow", "GET, POST").end();
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (!token || !secret) return res.status(503).json({ error: "Telegram bot configuration is incomplete." });
  if (req.headers["x-telegram-bot-api-secret-token"] !== secret) return res.status(401).json({ error: "Unauthorized" });

  const update = req.body;
  const message = update?.message;
  const chatId = message?.chat?.id;
  const text = typeof message?.text === "string" ? message.text : "";
  if (!chatId || !text) return res.status(200).json({ ok: true });
  try {
    await sendMessage(chatId, responseFor(text));
    return res.status(200).json({ ok: true });
  } catch {
    // Avoid returning user or bot data to logs. A non-2xx lets Telegram retry later.
    return res.status(502).json({ error: "Could not deliver the reply." });
  }
}
