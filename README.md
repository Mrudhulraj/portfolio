# Mrudhulraj Natarajan — Portfolio

<<<<<<< HEAD
Personal portfolio website built on Next.js 16 + Tailwind CSS v4 template, tailored for **Systems Engineering** and **AI Infrastructure**.
=======
Personal portfolio website built on the [heemmanshuu/portfolio](https://github.com/heemmanshuu/portfolio) Next.js 16 + Tailwind CSS v4 template, tailored for **Systems Engineering** and **AI Infrastructure**.
>>>>>>> a0734f1 (Updating portfolio major)

## Features

- Exact dark-mode template aesthetic with Biotif, Neuzeit Grotesk Bold, and Fira Code fonts
- Global `Cmd+K` / `Ctrl+K` command bar with Lottie icons & keyboard shortcuts
- **About**: Headshot portrait, Systems/AI bio, copy-to-clipboard bio, technical skills, career & education timeline
- **Experience**: Apache Texera, Cohesity, Ericsson, plus direct links to both AI/ML and Systems Engineer resume PDFs
- **Projects**: Interactive filter (`All`, `Ongoing`, `Systems Engineer`, `AI Engineer`) featuring ongoing work on **CPUInfer** and **AI Coding Agent** alongside 9 resume projects
- **Publications**: ICT4SD 2022, I2CT 2024, and IWPC Workshop 2025
- **Contact**: Email form with graceful `mailto:mrudhuln@uci.edu` fallback when Resend is not configured

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm start
```

## Optional: Email API (Resend)

To enable server-side form submission on `/contact`, set `RESEND_API_KEY` in `.env.local` and update the sender/recipient inside `app/api/email/route.js`. Without it, the contact form opens the visitor's email client pre-filled to `mrudhuln@uci.edu`.
