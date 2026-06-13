# Dr. Omnia ElGhmaz — Dermatology Portfolio

A premium, privacy-first professional portfolio website for **Dr. Omnia Mohamed Kamel ElGhmaz**, Dermatologist at Ahmed Maher Teaching Hospital, Cairo.

Built with Next.js (App Router), TypeScript, Tailwind CSS, and ShadCN-style UI components.

## Features

- Elegant, responsive single-page portfolio
- All content editable from one data file
- Privacy-first case portfolio (text-only, no public patient images)
- WhatsApp integration for professional inquiries and case image requests
- SEO metadata, Open Graph, sitemap, and robots.txt
- Vercel-ready static deployment

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [pnpm](https://pnpm.io/)

### Install & Run Locally

```bash
pnpm install
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
pnpm run build
pnpm run start
```

## Updating Profile Data

All website content lives in **`src/data/profile.ts`**. Edit this file to update:

- Name, title, bio, and workplace
- Experience and education
- Clinical interests and case studies
- Skills and career vision
- Contact placeholders (email, phone, LinkedIn, CV URL)
- SEO title, description, keywords, and site URL

After saving, the site updates automatically in development mode.

## Updating WhatsApp Number

Edit **`src/constants/whatsapp.ts`**:

```typescript
export const WHATSAPP_NUMBER = "20XXXXXXXXXX";
```

Use the country code + number with **no** `+`, spaces, or dashes.

Example for Egypt: `201234567890`

WhatsApp links are generated in `src/lib/whatsapp.ts` and used across hero, case portfolio, contact, and the floating button.

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no extra configuration needed.
4. After deployment, update `profile.seo.url` in `src/data/profile.ts` with your live domain.
5. Redeploy (or push a commit) so sitemap and Open Graph URLs are correct.

### Optional: Custom Domain

In the Vercel project dashboard → **Settings → Domains**, add your custom domain and follow DNS instructions.

## Project Structure

```
src/
├── app/                  # Next.js App Router (layout, page, SEO)
├── components/           # UI sections and ShadCN-style components
│   └── ui/               # Button, Badge, Card
├── constants/            # WhatsApp number
├── data/profile.ts       # ⭐ Main editable content file
└── lib/                  # Utilities and WhatsApp helpers
```

## Privacy Notes — Patient Images

This portfolio follows a **privacy-first** approach:

- **No real patient photos** are displayed on the public website.
- Case studies are presented as **text-only summaries** without identifying information.
- Blurred placeholder visuals indicate that clinical images exist but are not public.
- Case images may be shared **only upon professional request** via WhatsApp, where appropriate and in a confidentiality-conscious manner.
- Do not upload patient images to the public repository or deploy them to the live site without proper consent and ethical approval.

## Tech Stack

- [Next.js 16](https://nextjs.org/) — App Router
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [ShadCN UI](https://ui.shadcn.com/) patterns (Button, Badge, Card)
- [Framer Motion](https://www.framer.com/motion/) — subtle animations
- [Lucide React](https://lucide.dev/) — icons

## License

Private portfolio project. All rights reserved.
