// src/app/page.tsx
// This file will effectively be replaced by src/app/(main)/page.tsx due to routing.
// We can keep it minimal or export the HomePage from (main) group.
// For now, let's assume Next.js App Router handles `(main)/page.tsx` as the root.
// If not, this file would typically import and re-export the component from `(main)/page.tsx`
// or a simple redirect component.

// To ensure (main)/page.tsx is the effective root, we can just export it.
export { default } from './(main)/page';
