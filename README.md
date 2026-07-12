# WebFixDesk site

The single-page sales site for **WebFixDesk — Next.js Repair Sprint**, a focused repair service for one reproducible Next.js form or API issue.

## Requirements

- Node.js 20.9 or later
- npm 10 or later

## Installation

```bash
npm install
```

Copy the environment example if you want to test a configured contact channel:

```bash
cp .env.example .env.local
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run build
```

No separate automated test suite is included because this version contains static, server-rendered marketing content with no custom application logic.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Enables the contact CTA and builds the prefilled repair-request email. Leave empty to show the pre-launch fallback. |
| `NEXT_PUBLIC_SITE_URL` | Sets the canonical URL and metadata base. Use `http://localhost:3000` locally and `https://webfixdesk.com` after the domain is connected. |

Do not commit real customer data, credentials, API keys or secrets.

## Vercel deployment

1. Import `webfixdesk/webfixdesk-site` in Vercel.
2. Keep the detected Next.js build settings.
3. Add `NEXT_PUBLIC_CONTACT_EMAIL` and `NEXT_PUBLIC_SITE_URL` for the intended environment.
4. Create and verify a preview deployment.
5. Connect the custom domain `webfixdesk.com` later, then update `NEXT_PUBLIC_SITE_URL` to the final HTTPS URL.

Production deployment is intentionally not part of the initial repository setup.

## Demo evidence

The before/after images come from [`webfixdesk/contact-form-rescue-demo`](https://github.com/webfixdesk/contact-form-rescue-demo). The case study is a transparent demonstration project, not a claim about a live customer engagement.
