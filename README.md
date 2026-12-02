# Orbit numerology

Orbit is a responsive birth-date numerology site built with React and Vite. It calculates a life path number, birthday number, and current personal-year number in the visitor’s browser. A separate Telegram webhook offers the same calculation and a few guided explanations.

The app does not need OpenAI or Supabase to calculate these values. It does not save readings. Numerology interpretations are presented as reflective prompts, not predictions or scientific conclusions.

## Run locally

```sh
npm install
npm run dev
```

`npm run build` creates the production bundle in `dist/`. The Telegram function needs a public HTTPS deployment to receive Telegram updates; the browser preview works locally without it.

## Deploy to Vercel

1. Create a GitHub repository for this folder and push the app.
2. Import the repository into Vercel. Vercel detects Vite and the `/api/telegram.js` serverless function.
3. Deploy once to get a public HTTPS URL.
4. Create a Telegram bot with [@BotFather](https://t.me/BotFather). Keep the bot token private.
5. In Vercel Project Settings → Environment Variables, set:
   - `TELEGRAM_BOT_TOKEN`: the token from BotFather.
   - `TELEGRAM_WEBHOOK_SECRET`: a random value containing only letters, digits, `_` or `-` (up to 256 characters).
   - `VITE_TELEGRAM_BOT_USERNAME`: the bot username, without `@`.
6. Redeploy after adding those variables.
7. On a trusted local machine, copy `.env.example` to `.env` and fill in `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, and `TELEGRAM_WEBHOOK_BASE_URL` with the same secret and your deployed URL. Keep `.env` private; it is ignored by Git.
8. Run `npm run telegram:webhook` once to register the HTTPS endpoint with Telegram.
9. Open `https://your-domain/api/telegram` and confirm it returns a `ready` status. Then message the bot in Telegram.

Changing the webhook secret requires setting the new value in Vercel, redeploying, and running the webhook command again. The `/start`, `/help`, `/about`, and `/report` commands are supported. `/report` asks for `YYYY-MM-DD` or `DD/MM/YYYY`, then returns the three-number reading. Other questions about life path, personal year, and master numbers receive short explanations.

## Calculation and privacy notes

- Life path: sum all digits in the ISO birth date, then repeatedly reduce; 11, 22, and 33 are retained.
- Birthday: reduce the day of the month to 1–9.
- Personal year: add the birth month, birth day, and current calendar year digits; reduce to 1–9.
- The browser reading runs locally and does not send the date to a server.
- Telegram users send their date to Telegram and the webhook host. The webhook does not write it to a database or log it, but the message is still subject to Telegram’s and the hosting provider’s policies.

The method reflects one common digit-reduction convention. Numerology schools vary in their treatment of compound numbers, so readings should be treated as prompts for reflection.
