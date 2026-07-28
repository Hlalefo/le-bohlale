# Le Bohlale Automation — Workflow Demo

An interactive sales demonstration built for Le Bohlale Automation. It is
**not** accounting software, an ERP, or an invoicing application — it is a
guided experience that shows a business owner how manual invoice chasing
becomes an automated workflow, ending in a call to book a Workflow Review.

## Stack

- Next.js 15 (App Router) + TypeScript
- TailwindCSS
- Framer Motion
- shadcn/ui-style components (Button, Card)
- Fully mocked data and service layers — no external API keys, no auth, runs
  entirely locally

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Structure

```
app/                  Next.js App Router entry (layout, globals, page)
components/
  sections/           Each landing-page section (hero, stats, demo, dashboard...)
  ui/                 shadcn-style primitives (button, card)
  reveal.tsx          Scroll-reveal animation wrapper
  email-preview.tsx   Mocked email preview card
  whatsapp-preview.tsx Mocked WhatsApp preview card
  confetti.tsx         Lightweight CSS confetti burst for the "paid" moment
lib/
  mock-data.ts        All mock invoices, dashboard metrics, stat highlights
  integrations/       Mocked service layers: resend, twilio, n8n, quickbooks,
                       xero, supabase, stripe — each simulates latency and
                       returns realistic response shapes
```

## Notes

- The interactive demo in `components/sections/interactive-demo.tsx` is the
  centerpiece: it walks a single mock invoice through create → sent →
  reminder → WhatsApp escalation → paid, calling the mocked integration
  layer at each step so the code reads like a production workflow engine.
- Every integration under `lib/integrations/` is a drop-in mock. Swapping in
  real Resend/Twilio/Stripe/etc. credentials means only touching these
  files — the UI layer never talks to a vendor directly.
