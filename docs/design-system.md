# Design System Guidelines

## Colors
- **Background**: Pure white (`hsl(0 0% 100%)`) in light mode to maintain a clean, airy feel.
- **Foreground**: Near black (`hsl(222.2 84% 4.9%)`) for maximum legibility.
- **Primary**: A crisp, saturated blue (`hsl(221.2 83.2% 53.3%)`) used sparingly for primary actions (buttons, active states).
- **Secondary / Muted**: Subtle greys for borders, inactive tabs, and secondary buttons to ensure they do not compete with primary content.
- **Strict Rule**: No gradients are permitted in the core UI.

## Typography
- **Font Family**: The `Inter` font is used exclusively across all headings and body text.
- **Scale**: Follows Tailwind's default proportional scale (`text-xs` through `text-4xl`).
- **Weight**: Body text defaults to `font-normal`. Headings use `font-semibold` or `font-bold` for clear hierarchical distinction.

## Spacing
- Excellent use of whitespace is mandated.
- Follow Tailwind's default spacing scale.
- Padding inside cards and containers should default to `p-6` or `p-8` to prevent feeling cramped.

## Radius
- **Base Radius**: `0.5rem` (`--radius` token).
- All cards, buttons, and inputs share a consistent, slightly rounded but professional edge.

## Shadows
- **Strict Rule**: No glowing or heavily offset drop shadows (glassmorphism is banned).
- Shadows are used strictly for elevation (e.g., dropdowns, modals, or hovering a card) using highly transparent black values (e.g., `rgb(0 0 0 / 0.05)`).
- Default card borders are preferred over shadows for standard data display.

## Components
- Components are built using unstyled radix primitives via `shadcn/ui`.
- All base components live in `src/components/ui`.
- Reusable domain components (CourseCards, MemberCards) are located in `src/components/shared`.

## Accessibility Rules
- **Focus States**: Every interactive element must have a clear `:focus-visible` ring using the primary brand color.
- **Contrast**: Text contrast ratios must meet WCAG AA standards.
- **Keyboard Navigation**: Radix primitives guarantee keyboard navigation (arrows, space, enter) out of the box.

## Dark Mode
- Dark mode is fully supported via `next-themes`.
- Backgrounds transition to deep greys (`hsl(222.2 84% 4.9%)`) instead of pure black to reduce eye strain.
- Borders and inputs subtly shift to lighter greys for depth.
