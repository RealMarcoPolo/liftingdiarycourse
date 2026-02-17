# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16 application for a lifting diary course, built with TypeScript, React 19, and Tailwind CSS 4. The project uses the Next.js App Router architecture with the `src/app` directory structure.

## Development Commands

- **Start development server**: `npm run dev` (runs on http://localhost:3000)
- **Build for production**: `npm run build`
- **Start production server**: `npm start`
- **Lint code**: `npm run lint` (runs ESLint)

**Note**: Node.js and npm are installed via Homebrew at `/opt/homebrew/bin/`. If npm commands fail, use the full path: `/opt/homebrew/bin/npm`

## Tech Stack

- **Framework**: Next.js 16.1.6 (App Router)
- **React**: 19.2.3
- **TypeScript**: 5.x with strict mode enabled
- **Authentication**: Clerk (`@clerk/nextjs`)
- **Styling**: Tailwind CSS 4 with PostCSS
- **UI Components**: shadcn/ui (Radix UI primitives + Tailwind)
- **Fonts**: Geist Sans and Geist Mono (from `next/font/google`)

## Branch-Specific Guidelines

### experiment/shadcn-ui Branch

**CRITICAL**: This branch uses ONLY shadcn/ui components for all UI elements. NO OTHER BRANCHES USE shadcn/ui components. ONLY experiment/shadcn-ui Branch uses shadcn/ui.

- **UI Standards**: See `docs/ui.md` for comprehensive UI coding standards
- **Component Library**: All UI must use components from `@/components/ui/`
- **No Custom Primitives**: Do not create custom buttons, cards, inputs, or other UI primitives
- **Composition Over Creation**: Build complex UIs by composing shadcn/ui components
- **Theme Customization**: Only customize via CSS variables in `globals.css`, never modify component source files

**Key Rules**:
1. Install components via `npx shadcn@latest add [component-name]`
2. Import from `@/components/ui/[component-name]`
3. Use component variants (e.g., `variant="outline"`, `variant="destructive"`)
4. Extend with Tailwind classes via `className` prop when needed
5. Create composed components in `@/components/dashboard/` or `@/components/[feature]/`

**Before writing any UI code, read**: `docs/ui.md`

## Code Architecture

### App Router Structure

- `src/app/layout.tsx`: Root layout that sets up the HTML structure, fonts (Geist Sans and Geist Mono), Clerk authentication provider, and global CSS. Contains header with sign in/sign up buttons and user button.
- `src/app/page.tsx`: Homepage component
- `src/app/globals.css`: Global CSS with Tailwind directives
- `src/proxy.ts`: Clerk middleware using `clerkMiddleware()` from `@clerk/nextjs/server` (Next.js 16+ uses `proxy.ts` instead of `middleware.ts`)

### TypeScript Configuration

- **Module resolution**: Uses `bundler` mode
- **Path aliases**: `@/*` maps to `./src/*`
- **JSX**: Configured for `react-jsx` (new JSX transform)
- **Target**: ES2017
- **Strict mode**: Enabled

### Styling Approach

The project uses Tailwind CSS 4 with:
- Dark mode support via `dark:` variants
- Custom CSS variables for fonts (`--font-geist-sans`, `--font-geist-mono`)
- Responsive design with breakpoints (sm, md, etc.)

### ESLint Configuration

Uses Next.js recommended configs:
- `eslint-config-next/core-web-vitals`
- `eslint-config-next/typescript`
- Ignores: `.next/`, `out/`, `build/`, `next-env.d.ts`

### Authentication with Clerk

The application uses Clerk for authentication:
- **Middleware**: `src/proxy.ts` uses `clerkMiddleware()` to protect routes (Next.js 16+ convention)
- **Provider**: `<ClerkProvider>` wraps the entire app in `src/app/layout.tsx`
- **Components**: Uses `<SignInButton>`, `<SignUpButton>`, `<UserButton>`, `<SignedIn>`, `<SignedOut>` from `@clerk/nextjs`
- **Environment Variables**: API keys stored in `.env.local`:
  - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
  - `CLERK_SECRET_KEY`
- **Server Functions**: Import `auth()` and other server utilities from `@clerk/nextjs/server` (use async/await)
- **Important**: Never use deprecated `authMiddleware()` - always use `clerkMiddleware()`

## File Editing Guidelines

When editing files:
- Pages auto-update in development mode (hot reload enabled)
- Use the `@/` path alias for imports from `src/` directory
- Follow Next.js App Router conventions for file naming (`page.tsx`, `layout.tsx`, etc.)
- For Clerk server functions, always import from `@clerk/nextjs/server` and use async/await
