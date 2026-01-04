# Portfolio Website Feature Specification

To recreate this website with the same behavior and aesthetics, the following features and logic should be implemented:

## 1. Design & Aesthetic
- **Style**: Modern, premium "Apple-inspired" aesthetic.
- **Typography**: Uses `-apple-system` font stack with a semantic hierarchy (SF Pro style).
- **Glassmorphism**: Navigation bar and Skill Cards use `backdrop-filter: blur(20px)` and semi-transparent backgrounds for a premium feel.
- **Colors**: Primarily monochrome (white/black) with a vibrant blue accent (`#0071e3`) and gradients.

## 2. Animation System
- **Global Scroll Reveal**: Elements (headers, cards, text) use a `.reveal` class that triggers a fade-in and 30px slide-up when entering the viewport (implemented via `IntersectionObserver`).
- **Stagger Delays**: CSS classes (`.delay-1`, `.delay-2`, etc.) sequence the reveal of hero text and grid items.
- **Hero Intro**: A staggered entrance where "I am" appears first, followed by the name "Batuhan KUCUKAYDIN." with a gradient effect.

## 3. Interactive iPhone Showcase (Core Feature)
- **Mechanism**: A sticky container holds a CSS-only iPhone mockup on the right side.
- **Scroll Syncing**: 
    - JavaScript tracks which project description is active in the viewport.
    - The iPhone screen cross-fades (`opacity` and `z-index` transition) between different UI mocks ("Visionary Cam", "TaskFlow Pro", "Neural Notes").
- **Robustness**: The logic picks the "best candidate" using `intersectionRatio` and manages timeouts carefully to prevent flickering during fast scrolling.

## 4. Technical Expertise Section
- **Card-based UI**: Redesigned from simple lists to glassmorphic "Skill Cards" with hover lift and glow effects.
- **Staggered Entry**: Skill items within each card pop in one by one when the card enters the view.

## 5. Technical Architecture
- **Tech Stack**: Vanilla HTML5, Vanilla CSS3, and Vanilla JavaScript (No frameworks).
- **Deployment**: Fully static standalone site. No local server or backend required.
- **Mobile First**: Fully responsive layout that stacks the iPhone mockup and descriptions naturally on small screens.
