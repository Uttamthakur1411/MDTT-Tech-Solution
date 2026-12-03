# MDTT Tech Solutions

Next.js website for MDTT Tech Solutions.

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying on Render

This project includes a `render.yaml` Blueprint configuration. Push this project
directory to a GitHub repository, then create a Blueprint in Render and connect
that repository. Render will install the locked dependencies, build the
production app, and start it with Next.js.

When prompted, set `RESEND_API_KEY` and `RESEND_FROM_EMAIL`. Use a sender address
on a domain verified in Resend; without these values, the site deploys but form
emails will not be sent. Keep the API key private.

## Email delivery for forms

Project enquiries and internship applications are sent server-side through
[Resend](https://resend.com/) to `uttamsingh700178@gmail.com`. The sender address
must belong to a domain verified in Resend.

1. Copy `.env.example` to `.env.local`.
2. Set `RESEND_API_KEY` to a Resend API key and `RESEND_FROM_EMAIL` to a sender
   address on your verified domain.
3. Locally, restart the development server after changing `.env.local`. On
   Render, add these variables under the web service's **Environment** settings
   if they were not set during Blueprint creation, then redeploy.

Keep the API key private. Do not add a `NEXT_PUBLIC_` prefix or commit `.env.local`.
The forms show an error and do not display a success page when email delivery
cannot be configured or accepted.
