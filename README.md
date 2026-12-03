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
[Resend](https://resend.com/) to `uttamthakur1411@gmail.com`. The sender address
must belong to a domain verified in Resend.

1. In Resend, add a domain you control and publish its required DNS records.
   Wait until the domain is marked verified.
2. Create a Resend API key with permission to send emails.
3. Locally, copy `.env.example` to `.env.local`, then set:

   ```env
   RESEND_API_KEY=re_your_api_key
   RESEND_FROM_EMAIL=MDTT Tech Solution <forms@your-verified-domain.com>
   ```

   Restart the development server after changing `.env.local`.
4. On Render, set the same two variables under the web service's
   **Environment** settings. Use a sender address on the verified domain, save
   the changes, and redeploy. The `render.yaml` Blueprint asks for these values
   when creating a service; existing services may need them added manually.

Keep the API key private. Do not add a `NEXT_PUBLIC_` prefix or commit `.env.local`.
The forms show an error and do not display a success page when email delivery
cannot be configured or accepted.
