# Orbit Numerology

Orbit is an organized, responsive guide to birth-date numerology. It includes a local birth-date calculator, a plain-language guide to common number themes and methods, and a source-based chat on the supplied scanned book. The website and Telegram webhook share the same retrieval path.

## Knowledge pipeline

- The supplied PDF was scanned with OCR into a complete page-marked text file.
- Text was split into 203 chunks of 220 words with a 50-word overlap.
- Each chunk was embedded with `Supabase/gte-small` (384 dimensions) and stored with its page range in Supabase `public.numerology_knowledge_chunks`.
- Supabase Edge Function `numerology-search` embeds each incoming question with the matching `gte-small` model and retrieves the closest chunks by cosine similarity.
- Chat answers show retrieved passages and page citations. The OCR can contain errors, which the chat and source notes disclose.

The full OCR text and embedded JSONL are private working files; `knowledge/*.txt` and `knowledge/*.jsonl` are Git-ignored. Do not put the source PDF or extracted text in the public repository.

## Run locally

```sh
npm install
npm run dev
```

For local API routes, run through Vercel's development server (`vercel dev`) after adding the Telegram values below to a private `.env` file. A plain Vite preview only serves the frontend; it does not run Vercel serverless routes.

## Supabase

The web app uses the public Supabase URL and anon key in `src/supabase-config.js`. Those are public project values. Row-level security blocks direct access to the knowledge table; the search Edge Function accesses the table with the service role only inside Supabase. Never put the service-role key in this repository or Vercel.

The schema migration is named `create_numerology_knowledge_rag`. The Edge Function is `numerology-search` and requires JWT verification.

## Vercel and Telegram

1. Connect the GitHub `Numerology` repository to the Vercel project `numerology` and deploy the current main branch.
2. In Vercel project settings, configure `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, and `VITE_TELEGRAM_BOT_USERNAME` (without `@`). The webhook secret is a random string containing letters, digits, `_`, or `-`.
3. For local webhook setup, copy `.env.example` to `.env`, enter a **current, rotated** BotFather token and the same webhook secret, and set the public deployment URL as `TELEGRAM_WEBHOOK_BASE_URL`.
4. Run `npm run telegram:webhook` from a trusted machine to register the webhook. A public HTTPS deployment is required.

Do not reuse the Telegram token that was exposed in an earlier setup. Rotate it with BotFather before putting it in Vercel or local `.env`.

## Reading method and limits

- Life path: add all digits in the ISO birth date and reduce; keep 11, 22, and 33.
- Birthday: reduce the day of the month to 1–9.
- Personal year: add the birth month, day, and current calendar year digits; reduce to 1–9.
- The browser computes readings locally and does not send the date to a server.
- Telegram users send their date to Telegram and the webhook host. The webhook does not save the date in a database.
- Numerology is presented as a symbolic practice for reflection, not a scientific assessment or prediction. Methods and meanings vary.
