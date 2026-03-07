# Polytron EV Admin Panel

> Admin panel dashboard for Polytron EV management system.

## 📋 Project Overview

| Item | Value |
|------|-------|
| **Name** | Polytron EV Admin Panel |
| **Framework** | Next.js 16 (App Router, React 19, Turbopack) |
| **Language** | TypeScript 5 (Strict Mode) |
| **Styling** | Tailwind CSS v4 + shadcn/ui |
| **Theme** | Red primary color (Polytron EV brand) |
| **Auth** | Keycloak SSO (PKCE) |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or pnpm
- Access to Keycloak SSO server

### Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Edit .env.local with your values
# - NEXT_PUBLIC_KEYCLOAK_URL
# - NEXT_PUBLIC_KEYCLOAK_REALM
# - NEXT_PUBLIC_KEYCLOAK_CLIENT_ID
# - NEXT_PUBLIC_API_BASE_URL

# Run development server
npm run dev
```

### Available Scripts

```bash
npm run dev      # Start development server with Turbopack
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run Biome linter
npx tsc --noEmit # Type check without emitting
```

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Tailwind + OKLCH color system
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Login/landing page
│   └── dashboard/
│       ├── layout.tsx       # Dashboard layout (sidebar, header)
│       └── page.tsx         # Dashboard home with stats
│
├── components/
│   ├── layout/
│   │   ├── sidebar.tsx      # Collapsible sidebar navigation
│   │   ├── sidebar-context.tsx # Sidebar state management
│   │   ├── header.tsx       # Header with user menu & theme toggle
│   │   └── footer.tsx       # Footer
│   ├── providers/
│   │   └── query-provider.tsx  # TanStack Query provider
│   ├── ui/                  # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── scroll-area.tsx
│   │   ├── separator.tsx
│   │   └── sheet.tsx
│   ├── protected-route.tsx  # Auth wrapper
│   ├── theme-provider.tsx   # next-themes provider
│   └── theme-toggle.tsx     # Dark/light mode toggle
│
├── lib/
│   ├── utils.ts             # cn() helper function
│   ├── auth/
│   │   ├── keycloak.ts      # Keycloak config & instance
│   │   └── keycloak-provider.tsx # Keycloak React context
│   ├── api/
│   │   └── api-client.ts    # API client with Bearer token
│   ├── hooks/
│   │   └── use-data.ts      # Custom hooks for data fetching
│   └── types/
│       └── index.ts         # TypeScript types
│
├── types/
│   └── global.d.ts          # Global type declarations
│
public/
├── logo.svg                 # Polytron EV logo (RED)
├── favicon.ico              # Favicon
└── silent-check-sso.html    # Keycloak SSO check
```

## 🎨 Color System

This project uses **OKLCH** color space for Tailwind CSS v4 with **RED** as the primary brand color.

### Primary Colors
| Mode | Value | Description |
|------|-------|-------------|
| Light | `oklch(0.50 0.18 25)` | Deep red |
| Dark | `oklch(0.65 0.18 25)` | Brighter red |

### Semantic Colors
- **Success:** Green (`oklch(0.55 0.12 155)`)
- **Warning:** Amber (`oklch(0.68 0.12 75)`)
- **Destructive:** Red (`oklch(0.55 0.15 25)`)
- **Info:** Blue (`oklch(0.58 0.10 220)`)

## 🔐 Authentication

Authentication is handled via **Keycloak SSO** with PKCE flow.

### Configuration
Set these environment variables in `.env.local`:

```env
NEXT_PUBLIC_KEYCLOAK_URL=https://dev-ppsso.polytronev.id
NEXT_PUBLIC_KEYCLOAK_REALM=pmcp
NEXT_PUBLIC_KEYCLOAK_CLIENT_ID=your-client-id
```

### Usage
```tsx
import { useKeycloak } from "@/lib/auth/keycloak-provider";

function MyComponent() {
  const { authenticated, login, logout, token } = useKeycloak();
  
  if (!authenticated) {
    return <button onClick={login}>Login</button>;
  }
  
  return <button onClick={logout}>Logout</button>;
}
```

## 📡 API Client

The API client automatically handles Bearer token authentication.

### Usage
```tsx
import apiClient from "@/lib/api/api-client";

// GET request
const data = await apiClient.get<User[]>("/users");

// POST request
const newUser = await apiClient.post<User>("/users", { name: "John" });

// With query params
const filtered = await apiClient.get<User[]>("/users", {
  params: { role: "admin" }
});
```

### Custom Hooks
```tsx
import { useData, usePaginatedData } from "@/lib/hooks/use-data";

// Fetch single resource
const { data, isLoading } = useData<User>(["user", id], `/users/${id}`);

// Fetch paginated data
const { data } = usePaginatedData<User>(["users"], "/users", {
  page: 1,
  limit: 10
});
```

## ♿ Accessibility

This project follows **WCAG AA** guidelines.

### Icon Usage
```tsx
// Decorative icons - hide from screen readers
<Icon className="h-4 w-4" aria-hidden="true" />

// Icon-only buttons - must have aria-label
<Button size="icon" aria-label="Close">
  <X className="h-4 w-4" aria-hidden="true" />
</Button>
```

### Loading States
```tsx
<div 
  className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" 
  role="status" 
  aria-label="Loading"
/>
```

## 🛠 Development

### Adding New Pages
1. Create page in `src/app/dashboard/[page-name]/page.tsx`
2. Add navigation item in `src/components/layout/sidebar.tsx`
3. Update this documentation

### Adding New Components
1. Create component in `src/components/`
2. Export from appropriate index file
3. Follow naming conventions (PascalCase for components)

### Code Quality
- **Linting:** Biome (`npm run lint`)
- **Type Check:** TypeScript (`npx tsc --noEmit`)
- **Format:** Biome formatter (integrated)

## 📄 License

© 2024 Polytron EV. All rights reserved.
