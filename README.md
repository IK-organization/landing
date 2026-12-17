This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/pages/api-reference/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment variables

The site is deployed on Netlify. Set these in Netlify (Site configuration → Environment variables).

### Public (build time)

| Variable                    | Example             | Notes                                                                                     |
| --------------------------- | ------------------- | ----------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | `support@theik.org` | Shown on `/support`, `/delete-account` and the legal documents; receives form submissions |

Next.js inlines `NEXT_PUBLIC_*` values into the bundle at build time, so this variable must be set (with a scope that
includes Builds) before the site is built; changing it requires a new deploy. It is read only in
`src/shared/constants/env.ts`. If it is missing, `/support` and `/delete-account` hide the support email/mailto links and
the endpoints below respond with 500 and log it.

### Server-only (runtime)

Scope must include Functions. Never prefix these with `NEXT_PUBLIC_`.

They are used by `POST /api/support-requests` (the form on `/support`) and `POST /api/account-deletion-requests` (the
form on `/delete-account`). Each submission is emailed to `NEXT_PUBLIC_SUPPORT_EMAIL` over SMTP with nodemailer, with
`Reply-To` set to the user's address, so you can answer straight from the support mailbox. The shared mail and request
helpers live in `src/shared/server/`. The names match the backend worker, so the same values can be reused.

| Variable             | Example          | Notes                                   |
| -------------------- | ---------------- | --------------------------------------- |
| `SMTP_HOST`          | `smtp.gmail.com` |                                         |
| `SMTP_PORT`          | `465`            |                                         |
| `SMTP_SECURE`        | `true`           | `true` for port 465, `false` otherwise  |
| `SMTP_USER`          | `user@theik.org` |                                         |
| `SMTP_PASSWORD`      |                  | Secret (Google Workspace app password)  |
| `EMAIL_FROM_ADDRESS` | `user@theik.org` | Must be allowed to send via `SMTP_USER` |
| `EMAIL_FROM_NAME`    | `IK`             | Optional                                |

Both endpoints respond with 202 when the email is sent, 400 for invalid input (email address; for support requests also
a topic that is not one of `SUPPORT_TOPICS` or an empty message or one longer than 5000 characters) and 500 if a required
variable is missing (they log which ones) or sending fails.

## Legal documents

`/privacy-policy`, `/terms-of-use` and `/medical-disclaimer` show the same documents as the mobile app. Their text is
English only and lives in `src/sections/legal-document/content/`, copied from `mobile/src/screens/*/content/*.md`. When a
document changes, update it in both repositories and bump its `lastUpdated` date in `src/sections/legal-document/config.ts`.
The `{{supportEmail}}` placeholder is replaced with `NEXT_PUBLIC_SUPPORT_EMAIL` (or a link to `/support` if it is not set).

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.ts`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) instead of React pages.

This project uses [`next/font`](https://nextjs.org/docs/pages/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn-pages-router) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/pages/building-your-application/deploying) for more details.
