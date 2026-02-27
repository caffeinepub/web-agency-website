# Specification

## Summary
**Goal:** Rebrand the VTech Software Solutions site with #F52000 as the sole accent color and elevate the overall visual quality with modern typography, polished glassmorphism, and smooth animations.

**Planned changes:**
- Replace all gold/yellow accent color tokens and hardcoded values site-wide with #F52000 and its tints/shades (buttons, CTAs, nav links, hover states, card accents, focus rings, icon highlights)
- Update CSS custom properties and Tailwind config to use #F52000 as the primary accent token
- Improve typography hierarchy: increase font-weight contrast between headings (Syne) and body (Inter), apply tighter letter-spacing on display headings
- Standardize all section headers to an eyebrow label (#F52000 uppercase small-caps) + bold white heading + muted grey subtext pattern
- Polish glassmorphism cards across services, projects, and team sections with consistent backdrop-blur, 1px semi-transparent border, and soft inner glow
- Refine hero section gradient to subtly incorporate #F52000 as a deep accent glow
- Update navbar to a clean glass effect with backdrop-blur and thin bottom border, removing heavy shadows
- Apply consistent generous section padding and whitespace throughout
- Replace all abrupt/linear transitions with smooth cubic-bezier easing curves
- Add staggered scroll-reveal animations (translateY + opacity, 80–120ms delay increment) to stats, service cards, team cards, and project cards
- Ensure hover transitions on cards and buttons complete within 150–200ms
- Polish hero entrance animation with sequenced fade-in + slide-up delays for headline, subheadline, and CTA
- Ensure particle canvas background animates fluidly
- Add smooth scale + opacity transitions for modal open/close
- Add `prefers-reduced-motion` support to disable or minimize all animations

**User-visible outcome:** The site presents a cohesive #F52000-accented dark theme with premium, modern aesthetics — sharp typography, polished glass cards, a subtly glowing hero, and fluid animations throughout.
