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

| Variable                    | Example             | Notes                                                     |
| --------------------------- | ------------------- | --------------------------------------------------------- |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | `support@theik.org` | Shown on `/delete-account` and receives deletion requests |

Next.js inlines `NEXT_PUBLIC_*` values into the bundle at build time, so this variable must be set (with a scope that
includes Builds) before the site is built; changing it requires a new deploy. It is read only in
`src/shared/constants/env.ts`. If it is missing, `/delete-account` hides the support email/mailto links and the
endpoint below responds with 500 and logs it.

### Server-only (runtime)

Scope must include Functions. Never prefix these with `NEXT_PUBLIC_`.

They are used by `POST /api/account-deletion-requests` (the form on `/delete-account`), which emails
`NEXT_PUBLIC_SUPPORT_EMAIL` about each request over SMTP with nodemailer. The names match the backend worker, so the
same values can be reused.

| Variable             | Example          | Notes                                   |
| -------------------- | ---------------- | --------------------------------------- |
| `SMTP_HOST`          | `smtp.gmail.com` |                                         |
| `SMTP_PORT`          | `465`            |                                         |
| `SMTP_SECURE`        | `true`           | `true` for port 465, `false` otherwise  |
| `SMTP_USER`          | `user@theik.org` |                                         |
| `SMTP_PASSWORD`      |                  | Secret (Google Workspace app password)  |
| `EMAIL_FROM_ADDRESS` | `user@theik.org` | Must be allowed to send via `SMTP_USER` |
| `EMAIL_FROM_NAME`    | `IK`             | Optional                                |

The endpoint responds with 202 when the email is sent, 400 for an invalid email address and 500 if a required variable
is missing (it logs which ones) or sending fails.

The Privacy Policy link on `/delete-account` is hidden until `PRIVACY_POLICY_URL` in `src/shared/constants/links.ts` is set.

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
