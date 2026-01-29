# Agentic Support Hub

A Next.js web experience that guides teams through defining their needs, exploring curated support options, and activating a focused plan. The interface blends animated storytelling, resource highlights, and a lightweight intake flow to make it easy to ask for the right help.

Live site → https://agentic-c5682147.vercel.app

## Features
- Tailwind-powered hero with subtle motion states that previews the guided journey
- Journey timeline explaining the four-step collaboration model
- Resource library cards linking to external canvases and playbooks
- Expandable FAQ accordion with smooth motion transitions
- Zod-backed contact form that validates input before simulating submission feedback

## Getting Started
```bash
npm install      # install dependencies
npm run dev      # start the dev server on http://localhost:3000
```

### Quality Checks
```bash
npm run lint     # lint the source with Next.js configuration
npm run test     # run Jest in jsdom mode (passes when no tests exist)
npm run build    # create a production build
```

## Deployment
The project is configured for Vercel. Deploy from the repository root with:
```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-c5682147
```

## Tech Stack
- Next.js 14 (App Router, TypeScript)
- React 18 with client components for interactivity
- Tailwind CSS + Framer Motion for styling/animation
- Jest + Testing Library setup (ready for future tests)
- Zod schema validation for the intake form

## Project Structure
```
app/
  layout.tsx      # root layout and metadata
  page.tsx        # primary landing experience
  globals.css     # Tailwind layers and base theming
components/
  *.tsx           # UI building blocks (hero, timeline, resources, faq, contact)
lib/
  content.ts      # structured copy for steps, resources, and FAQ
```
