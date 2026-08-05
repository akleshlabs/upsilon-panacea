# Upsilon Panacea

## Table of Contents
- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Installation & Setup](#installation--setup)
- [Usage Examples](#usage-examples)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Testing](#testing)
- [Contributing Guidelines](#contributing-guidelines)
- [License](#license)
- [Contact / Support](#contact--support)

## Project Overview
Upsilon Panacea is a marketing‑style website built with **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**. It showcases services, sectors, and financial solutions using rich animations (GSAP, Motion, Lenis) and a reusable component library.

## Key Features
- Server‑side rendered React pages with Next.js App Router
- Type‑safe development using TypeScript
- Utility‑first styling with Tailwind CSS
- Animated scrolling and element transitions using GSAP, Motion, and Lenis
- Reusable UI component library for consistent design
- SEO‑friendly meta tags and Open Graph image support

## Technology Stack
- **Language**: TypeScript
- **Framework**: Next.js (React) – `next` version as defined in `package.json`
- **Styling**: Tailwind CSS
- **Animations**: GSAP, Motion, Lenis
- **Package Manager**: PNPM (fallback to npm or Yarn)
- **Build Tool**: Vite (via Next.js) and ESLint for linting

## Installation & Setup
```bash
# Clone the repository
git clone <repository-url>
cd upsilon-panacea

# Install dependencies (PNPM recommended)
pnpm install   # or `npm install` / `yarn install`

# Run the development server
pnpm dev       # or `npm run dev`
```
Open `http://localhost:3000` in your browser to view the site.

### Production Build
```bash
pnpm build && pnpm start   # or `npm run build && npm start`
```

## Usage Examples
```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Serve the built app
pnpm start
```
You can edit any page under the `src/app` directory; the site hot‑reloads automatically.

## Project Structure
```
src/
├─ app/                # Next.js App Router pages and layout files
├─ components/         # Reusable UI components (header, footer, cards, etc.)
├─ lib/                # Utility functions and animation helpers
├─ styles/             # Global Tailwind CSS configuration
├─ public/             # Static assets (images, favicons, etc.)
└─ …
```
The `next.config.ts` file contains custom Next.js configuration, and `eslint.config.mjs` defines linting rules.

## Configuration
- **Environment Variables**: Create a `.env.local` file at the project root for any secret keys (e.g., API endpoints). The project currently does not require mandatory env vars for local development.
- **Tailwind**: Configuration lives in `tailwind.config.js`.
- **ESLint**: Configured via `eslint.config.mjs`.

## Testing
The repository does not include a test suite at this time. If tests are added in the future, typical commands will be:
```bash
pnpm test   # or `npm test`
```

## Contributing Guidelines
Contributions are welcome! Please follow these steps:
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/your-feature`).
3. Ensure code follows existing style (ESLint + Prettier).
4. Submit a Pull Request describing your changes.

See `CONTRIBUTING.md` for detailed guidelines if the file exists.

## License
This project is licensed under the MIT License – see the [LICENSE](./LICENSE) file for details.

## Contact / Support
- Open an issue on the repository's **Issues** page for bugs or feature requests.
- For general questions, reach out to the maintainers via the repository's discussion board or contact email listed in `package.json`.

