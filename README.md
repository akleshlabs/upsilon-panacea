# Upsilon Panacea

**The Interface of Choice and Remedy.**

Upsilon Panacea is an animated, single-page digital infrastructure showcase for Nepal. It presents a connected suite of products and professional services spanning finance, agriculture, telecom, mobility, and API development.

Built as a modern Next.js application, the site pairs a content-led narrative with interactive solution mapping, smooth scrolling, and motion designed to respect users' reduced-motion preferences.

## Highlights

- Product ecosystems for financial services, agriculture and lifestyle, telecom and mobility, and APIs
- Interactive **Solution Atlas** that maps systemic challenges to technical responses
- Case-study storytelling and professional-services overview
- Project-intake page that prepares a structured email to the Upsilon Panacea team
- Responsive UI with keyboard-friendly controls, skip navigation, and reduced-motion fallbacks
- Session-aware splash experience, smooth scrolling, scroll-triggered animation, and magnetic calls to action

## Technology

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 with React 19 and the App Router |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Animation | GSAP, Motion, Lenis, and SplitType |
| Icons | Lucide React |
| Package manager | pnpm |
| Code quality | ESLint with Next.js core-web-vitals and TypeScript rules |

## Getting started

### Prerequisites

- Node.js 20.9 or later
- pnpm 9 or later

### Install and run

```bash
git clone <repository-url>
cd upsilon-panacea
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The application has no required environment variables for local development.

## Available commands

| Command | Description |
| --- | --- |
| `pnpm dev` | Starts the local development server. |
| `pnpm build` | Creates an optimized production build. |
| `pnpm start` | Serves the production build. Run `pnpm build` first. |
| `pnpm lint` | Runs ESLint across the project. |

## Project structure

```text
src/
├── app/
│   ├── (landing)/          # Landing page, contact route, and route layout
│   └── globals.css         # Global design tokens and base styles
├── components/             # Shared presentational components
├── features/               # Page sections and domain-specific UI
│   ├── atlas/              # Interactive solution map
│   ├── contact/            # Project-intake form and mailto workflow
│   ├── ecosystems/         # Product ecosystem presentation
│   ├── hero/               # Hero experience and entry animation
│   └── ...
├── hooks/                  # Reusable browser and interaction hooks
├── lib/
│   ├── data/               # Product, expertise, case-study, and contact data
│   └── utils/              # Shared utilities and icon mapping
├── providers/              # Theme and smooth-scroll providers
└── types/                  # Shared TypeScript types

public/                     # Static assets, including the Open Graph image
```

## Content and customization

Most site copy and product information lives in `src/lib/data/`:

- `ecosystems.ts` — product ecosystems and product descriptions
- `expertise.ts` — professional-service offerings
- `caseStudies.ts` — field-evidence stories and metrics
- `contact.ts` — project-intake contact destination

Landing-page sections are assembled in `src/app/(landing)/page.tsx`. Add, remove, or reorder sections there when changing the narrative flow.

## Accessibility and motion

The app detects `prefers-reduced-motion` and avoids animated smooth scrolling and section transitions for visitors who request reduced motion. Interactive controls use semantic elements and include accessible labels where visual-only elements are present.

## Production deployment

Create a production build and run it locally with:

```bash
pnpm build
pnpm start
```

This is a standard Next.js application and can be deployed to any platform that supports Node.js and Next.js. Configure the hosting platform's build command as `pnpm build` and start command as `pnpm start` when required.

## License

This repository is private. No license has been specified.

## Contact

For product and project enquiries, contact [hello@upsilonpanacea.com](mailto:hello@upsilonpanacea.com).
