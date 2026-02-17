# UI Coding Standards - Shadcn/UI Components

> **Branch**: `experiment/shadcn-ui`
> **Last Updated**: 2026-02-16
> **Status**: Active

## Core Principle

**This branch uses ONLY shadcn/ui components for all user interface elements.**

No custom UI components should be created from scratch. All UI needs must be met using the shadcn/ui component library. This ensures:
- Consistent design language across the application
- Accessibility standards built-in
- Reduced maintenance burden
- Battle-tested component implementations

## Component Library

### Official Documentation
- **Website**: https://ui.shadcn.com
- **Components**: https://ui.shadcn.com/docs/components
- **Themes**: https://ui.shadcn.com/themes

### Installation Command
```bash
npx shadcn@latest add [component-name]
```

Example:
```bash
npx shadcn@latest add button card dialog
```

## Component Usage Rules

### 1. Component-First Approach

**✅ DO**: Use shadcn/ui components for all UI elements
```typescript
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Dashboard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Workouts</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Log Workout</Button>
      </CardContent>
    </Card>
  )
}
```

**❌ DON'T**: Create custom buttons, cards, or other UI primitives
```typescript
// NEVER do this in this branch
export function Dashboard() {
  return (
    <div className="rounded-lg border p-6">
      <h2 className="text-xl font-bold">Workouts</h2>
      <button className="px-4 py-2 bg-blue-500">Log Workout</button>
    </div>
  )
}
```

### 2. Component Composition

Build complex UIs by composing shadcn/ui components, not by creating new base components.

**✅ DO**: Compose existing components
```typescript
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function WorkoutCard({ workout }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          {workout.name}
          <Badge>{workout.status}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Button variant="outline">View Details</Button>
      </CardContent>
    </Card>
  )
}
```

**❌ DON'T**: Create new primitive components
```typescript
// NEVER create custom Badge-like components
export function StatusBadge({ status }) {
  return (
    <span className="px-2 py-1 rounded-full bg-green-500">
      {status}
    </span>
  )
}
```

### 3. Component Variants

Use built-in variants instead of custom styling.

**Available component variants** (check docs for each component):
- Button: `default`, `destructive`, `outline`, `secondary`, `ghost`, `link`
- Card: Default styling with flexible composition
- Alert: `default`, `destructive`
- Badge: `default`, `secondary`, `destructive`, `outline`

**✅ DO**: Use variants
```typescript
<Button variant="destructive">Delete</Button>
<Button variant="outline">Cancel</Button>
<Button variant="ghost">Close</Button>
```

**❌ DON'T**: Override with custom classes
```typescript
<Button className="bg-red-500 hover:bg-red-600">Delete</Button>
```

### 4. Styling Extensions

When variants aren't enough, extend with Tailwind classes via `className`.

**✅ DO**: Extend existing components
```typescript
import { Button } from "@/components/ui/button"

<Button variant="outline" className="w-full">
  Full Width Button
</Button>
```

**✅ DO**: Use cn() utility for conditional classes
```typescript
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

<Button
  variant="outline"
  className={cn(
    "w-full",
    isActive && "bg-accent",
    isDisabled && "opacity-50"
  )}
>
  Conditional Styling
</Button>
```

### 5. Theme Customization

Customize the design system through CSS variables, not by modifying components.

**File**: `src/app/globals.css`

**✅ DO**: Customize theme variables
```css
:root {
  --primary: 220 90% 50%;
  --secondary: 220 20% 60%;
  --accent: 120 60% 50%;
  --radius: 0.5rem;
}
```

**❌ DON'T**: Modify component source files in `src/components/ui/`

### 6. Component Modifications

If a shadcn/ui component needs project-specific behavior, create a wrapper.

**✅ DO**: Create composed wrappers
```typescript
// src/components/dashboard/stat-card.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface StatCardProps {
  title: string
  value: number
  unit: string
  trend?: 'up' | 'down'
}

export function StatCard({ title, value, unit, trend }: StatCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{unit}</p>
        {trend && <Badge variant="secondary">{trend}</Badge>}
      </CardContent>
    </Card>
  )
}
```

**❌ DON'T**: Modify shadcn/ui components directly
```typescript
// NEVER edit files in src/components/ui/card.tsx
```

## File Organization

### Component Structure

```
src/
├── components/
│   ├── ui/                          # shadcn/ui components (DO NOT MODIFY)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   └── ...
│   ├── dashboard/                   # Feature-specific compositions
│   │   ├── stat-card.tsx           # Composed from ui/ components
│   │   ├── workout-list.tsx        # Composed from ui/ components
│   │   └── exercise-card.tsx       # Composed from ui/ components
│   ├── workouts/                    # Feature-specific compositions
│   │   ├── workout-form.tsx
│   │   └── exercise-selector.tsx
│   └── shared/                      # Shared composed components
│       ├── page-header.tsx
│       └── empty-state.tsx
├── app/                             # Pages (composition only)
│   ├── dashboard/
│   │   └── page.tsx
│   └── workouts/
│       └── page.tsx
└── lib/
    ├── utils.ts                     # cn() utility
    └── design-tokens.ts             # Optional design constants
```

### Component Naming

- **shadcn/ui components**: Keep original names (e.g., `Button`, `Card`)
- **Composed components**: Descriptive names (e.g., `StatCard`, `WorkoutList`)
- **Feature components**: Feature-prefixed (e.g., `DashboardHeader`, `WorkoutForm`)

## Required Components

### Essential Components to Install

For the lifting diary dashboard, install these components:

```bash
# Layout & Structure
npx shadcn@latest add card
npx shadcn@latest add separator

# Navigation
npx shadcn@latest add button
npx shadcn@latest add dropdown-menu

# Forms
npx shadcn@latest add form
npx shadcn@latest add input
npx shadcn@latest add label
npx shadcn@latest add textarea
npx shadcn@latest add select
npx shadcn@latest add checkbox
npx shadcn@latest add radio-group

# Feedback
npx shadcn@latest add badge
npx shadcn@latest add alert
npx shadcn@latest add toast
npx shadcn@latest add progress

# Overlays
npx shadcn@latest add dialog
npx shadcn@latest add sheet
npx shadcn@latest add popover

# Data Display
npx shadcn@latest add table
npx shadcn@latest add avatar
npx shadcn@latest add tooltip

# Navigation
npx shadcn@latest add tabs
npx shadcn@latest add accordion
```

## Design Patterns

### Pattern 1: Data Display Cards

**Use**: `Card` + `CardHeader` + `CardContent` + `CardFooter`

```typescript
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

<Card>
  <CardHeader>
    <CardTitle>Bench Press</CardTitle>
  </CardHeader>
  <CardContent>
    <p>3 sets × 8 reps @ 185 lbs</p>
  </CardContent>
  <CardFooter>
    <Button variant="ghost">Edit</Button>
  </CardFooter>
</Card>
```

### Pattern 2: Action Buttons

**Use**: `Button` with appropriate variants

```typescript
import { Button } from "@/components/ui/button"

{/* Primary action */}
<Button>Log Workout</Button>

{/* Secondary action */}
<Button variant="outline">Cancel</Button>

{/* Destructive action */}
<Button variant="destructive">Delete</Button>

{/* Subtle action */}
<Button variant="ghost">View All</Button>
```

### Pattern 3: Forms

**Use**: `Form` + `FormField` + `Input`/`Select`/etc.

```typescript
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

<Form {...form}>
  <form onSubmit={form.handleSubmit(onSubmit)}>
    <FormField
      control={form.control}
      name="exerciseName"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Exercise Name</FormLabel>
          <FormControl>
            <Input placeholder="Bench Press" {...field} />
          </FormControl>
        </FormItem>
      )}
    />
    <Button type="submit">Save</Button>
  </form>
</Form>
```

### Pattern 4: Modals/Dialogs

**Use**: `Dialog` + `DialogTrigger` + `DialogContent`

```typescript
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

<Dialog>
  <DialogTrigger asChild>
    <Button>Log Workout</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>New Workout</DialogTitle>
    </DialogHeader>
    {/* Form content here */}
  </DialogContent>
</Dialog>
```

### Pattern 5: Lists with Actions

**Use**: `Card` + `Button` + `DropdownMenu`

```typescript
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

<Card>
  <CardContent className="flex items-center justify-between">
    <div>
      <h3>Leg Day Workout</h3>
      <p className="text-sm text-muted-foreground">5 exercises</p>
    </div>
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost">...</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Edit</DropdownMenuItem>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </CardContent>
</Card>
```

## Accessibility Standards

All shadcn/ui components are built with accessibility in mind. Follow these guidelines:

### ✅ DO:
- Use semantic HTML (components provide this automatically)
- Provide `aria-label` for icon-only buttons
- Use `asChild` prop when composing with other elements
- Test keyboard navigation
- Ensure color contrast meets WCAG standards

### ❌ DON'T:
- Remove focus indicators
- Use `div` with onClick instead of `Button`
- Skip form labels
- Rely solely on color to convey information

## Performance Considerations

### Code Splitting

Shadcn components are tree-shakeable. Only import what you use:

**✅ DO**: Named imports
```typescript
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
```

**❌ DON'T**: Barrel imports
```typescript
import * as UI from "@/components/ui"
```

### Client vs Server Components

Most shadcn/ui components are Client Components. Use them strategically:

**✅ DO**: Fetch data in Server Components, render with Client Components
```typescript
// app/dashboard/page.tsx (Server Component)
import { getWorkouts } from "@/lib/api/workouts"
import { WorkoutList } from "@/components/dashboard/workout-list"

export default async function DashboardPage() {
  const workouts = await getWorkouts()
  return <WorkoutList workouts={workouts} />
}

// components/dashboard/workout-list.tsx (Client Component)
"use client"
import { Card } from "@/components/ui/card"

export function WorkoutList({ workouts }) {
  return (
    <div>
      {workouts.map(w => <Card key={w.id}>...</Card>)}
    </div>
  )
}
```

## Theme Configuration

### Current Theme

The project uses shadcn/ui's default theme with customization via CSS variables.

**File**: `src/app/globals.css`

### Customizing Colors

Modify CSS variables in `:root` and `.dark` blocks:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  /* ... more variables */
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* ... more variables */
}
```

### Typography

Use Tailwind's typography classes with shadcn/ui components:

```typescript
<CardTitle className="text-2xl font-bold">Title</CardTitle>
<CardDescription className="text-sm text-muted-foreground">Description</CardDescription>
```

## Testing Guidelines

### Component Testing

Test composed components, not shadcn/ui primitives (they're already tested).

**✅ DO**: Test your composed components
```typescript
// __tests__/components/stat-card.test.tsx
import { render, screen } from '@testing-library/react'
import { StatCard } from '@/components/dashboard/stat-card'

test('displays stat value and unit', () => {
  render(<StatCard title="Workouts" value={47} unit="sessions" />)
  expect(screen.getByText('47')).toBeInTheDocument()
  expect(screen.getByText('sessions')).toBeInTheDocument()
})
```

**❌ DON'T**: Test shadcn/ui components
```typescript
// Don't test Button, Card, etc. - they're already tested
```

## Migration from Other Branches

When comparing this branch with `experiment/frontend-design-plugin`:

### What Stays the Same
- Data layer (API routes, database queries)
- Business logic (utilities, hooks)
- Page structure (routing, layouts)

### What Changes
- All UI components (from custom to shadcn/ui)
- Styling approach (from custom Tailwind to shadcn/ui variants)
- Component composition patterns

## Common Pitfalls

### ❌ Pitfall 1: Creating Custom Buttons

```typescript
// WRONG - custom button
<button className="px-4 py-2 bg-primary text-primary-foreground">Click</button>

// RIGHT - shadcn Button
<Button>Click</Button>
```

### ❌ Pitfall 2: Modifying UI Components

```typescript
// WRONG - editing src/components/ui/button.tsx
export function Button() {
  // custom changes
}

// RIGHT - create a composed component
export function DashboardButton({ children }) {
  return <Button variant="outline" className="w-full">{children}</Button>
}
```

### ❌ Pitfall 3: Inconsistent Variants

```typescript
// WRONG - mixing custom styling with variants
<Button variant="outline" className="bg-red-500">Delete</Button>

// RIGHT - use appropriate variant
<Button variant="destructive">Delete</Button>
```

### ❌ Pitfall 4: Skipping Built-in Components

```typescript
// WRONG - custom modal
<div className="fixed inset-0 bg-black/50">
  <div className="bg-white p-6 rounded">Modal content</div>
</div>

// RIGHT - use Dialog component
<Dialog>
  <DialogContent>Modal content</DialogContent>
</Dialog>
```

## Resources

### Official Documentation
- shadcn/ui Docs: https://ui.shadcn.com/docs
- Radix UI (underlying): https://www.radix-ui.com
- Tailwind CSS: https://tailwindcss.com/docs

### Component Examples
- shadcn/ui Examples: https://ui.shadcn.com/examples
- Blocks: https://ui.shadcn.com/blocks

### Design Inspiration
- shadcn/ui Themes: https://ui.shadcn.com/themes
- Component Variants: Check each component's docs for available variants

## Version Control

### Branch Protection

This `docs/ui.md` file should be updated whenever:
- New shadcn/ui components are added
- New component patterns are established
- Design decisions are made that affect UI standards

### Code Review Checklist

When reviewing UI code in this branch, verify:
- [ ] All UI elements use shadcn/ui components
- [ ] No custom primitive components are created
- [ ] Variants are used appropriately
- [ ] Theme customization is done via CSS variables only
- [ ] Components are properly composed, not modified
- [ ] Accessibility standards are maintained
- [ ] Performance best practices are followed

## Questions?

If you're unsure whether something violates these standards:

1. Check if shadcn/ui has a component for it: https://ui.shadcn.com/docs/components
2. Check if composition of existing components can solve it
3. Check if theme customization can solve it
4. Only then consider if a new pattern is needed

**Remember**: The goal is consistency, accessibility, and maintainability through the shadcn/ui component library.

---

*This document is specific to the `experiment/shadcn-ui` branch and represents the coding standards for UI development in this branch only.*
