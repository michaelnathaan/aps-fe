# Polytron EV Admin Panel

Template NextJS Admin Panel dengan teknologi terbaru untuk Polytron EV brand.

## Tech Stack

- **Framework:** Next.js 16 (App Router, React 19, Turbopack)
- **Language:** TypeScript 5 (Strict Mode)
- **Styling:** Tailwind CSS v4 (OKLCH colors) + shadcn/ui
- **State/Data:** TanStack Query v5 + React Hook Form + Zod
- **Auth:** Keycloak JS 26.2.1 (PKCE)
- **Linting:** Biome

## Features

- 🎨 RED primary color theme (Polytron EV Brand)
- 🌓 Light/Dark mode support
- 🔐 Keycloak SSO authentication
- 📱 Responsive sidebar layout
- ♿ WCAG AA accessibility compliant
- 🚀 Optimized with React Compiler

## Getting Started

### Prerequisites

- Node.js 24 LTS
- npm/yarn/pnpm
- Keycloak server (for authentication)

### Installation

```bash
# Clone the repository
git clone https://github.com/axcel0/template-nextjs-admin-panel-polytron-ev.git

# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Configure your Keycloak settings in .env.local
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                  # Next.js App Router
│   ├── dashboard/        # Protected dashboard pages
│   ├── globals.css       # Global styles with OKLCH colors
│   ├── layout.tsx        # Root layout with providers
│   └── page.tsx          # Login page
├── components/
│   ├── layout/           # Sidebar, Header, Footer
│   ├── providers/        # React Query, Theme providers
│   └── ui/               # shadcn/ui components
├── lib/
│   ├── api/              # API client
│   ├── auth/             # Keycloak configuration
│   ├── hooks/            # Custom React hooks
│   └── utils.ts          # Utility functions
└── types/                # TypeScript type definitions
```

## Documentation

See [docs/PROJECT.md](./docs/PROJECT.md) for detailed project documentation.

## Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run Biome linter
- `npm run format` - Format code with Biome

## License

MIT
