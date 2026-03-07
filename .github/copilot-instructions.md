# Polytron EV Admin Panel - Copilot Instructions

> **Template Scaffold untuk Admin Panel Polytron EV**  
> Panduan ini berlaku untuk semua project admin panel dengan tech stack yang sama.  
> REST API endpoints akan berbeda tiap project, tapi struktur dan flow frontend tetap konsisten.

---

## Core Principles

- **Best Practices First:** Selalu ikuti dokumentasi resmi terbaru (2025)
- **Simplicity Over Complexity:** Solusi sederhana, readable, maintainable
- **Performance First:** Prioritaskan performa di setiap keputusan
- **Type Safety:** Full TypeScript strict mode, hindari `any`
- **Accessibility:** WCAG AA compliance adalah keharusan
- **Zero Warnings:** Code harus bersih dari warning TypeScript dan CSS

---

## Tech Stack

| Category | Technology | Version |
|----------|------------|---------|
| Framework | Next.js (App Router) | 16.x |
| Language | TypeScript (Strict) | 5.x |
| React | React | 19.x |
| Styling | Tailwind CSS (OKLCH) | v4 |
| UI Library | shadcn/ui | Latest |
| Icons | Lucide React | Latest |
| State/Data | TanStack Query | v5 |
| Forms | React Hook Form + Zod | Latest |
| Auth | Keycloak JS (PKCE) | 26.x |
| Linting | Biome | 2.x |

---

## Architecture Rules

1. **Centralized API Client:** Semua API calls melalui `src/lib/api/api-client.ts`
2. **Bearer Token:** Token Keycloak auto-injected di setiap request
3. **Protected Routes:** Cek `authenticated` state sebelum render
4. **CSS Variables:** Gunakan variables untuk colors, bukan hardcoded
5. **Both Modes:** Setiap warna HARUS support light AND dark mode

---

## UI/UX Guidelines (IMK/HCI 2025)

### Layout & Hierarchy
- F-Pattern untuk content-heavy pages
- Z-Pattern untuk dashboards dan landing pages
- Progressive Disclosure - jangan overwhelming user
- Whitespace untuk focus dan breathing room

### Feedback & States
- Loading states untuk semua async operations
- Error messages yang jelas dan actionable
- Success feedback setelah user actions
- Micro-interactions 150-300ms

### Accessibility Checklist
- Icons decorative: `aria-hidden="true"`
- Icon-only buttons: wajib `aria-label`
- Loading spinners: `role="status"`
- Error messages: `role="alert"`
- Form inputs: proper labels + error descriptions
- Contrast ratio minimum 4.5:1 (WCAG AA)
- Keyboard navigation harus logical

---

## File Naming

| Type | Convention | Example |
|------|------------|---------|
| Components | kebab-case | `user-card.tsx` |
| Hooks | camelCase + use | `use-auth.ts` |
| Utils | kebab-case | `format-date.ts` |
| Types | kebab-case | `user.ts` |

---

## Import Order

1. React/Next.js imports
2. Third-party libraries
3. Internal components (`@/components`)
4. Internal utilities (`@/lib`)
5. Types

---

## Quality Checklist

### Before Commit
- [ ] `npx tsc --noEmit` - zero errors
- [ ] `npm run build` - build sukses
- [ ] `npx biome check .` - zero warnings
- [ ] Dark/Light mode working
- [ ] Responsive di mobile, tablet, desktop
- [ ] Keyboard navigation tested

### Code Standards
- [ ] No `any` types
- [ ] No hardcoded colors
- [ ] All icons accessible
- [ ] Forms properly labeled
- [ ] Loading/Error states handled

---

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [TanStack Query](https://tanstack.com/query)
- [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/)

---

**📌 Konsistensi adalah kunci. Ikuti best practices dari dokumentasi resmi masing-masing teknologi.**
