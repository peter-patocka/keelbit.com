# keelbit.com

Keelbit Software s. r. o. is a software development company focused on cloud-native solutions, open-source customization, and digital transformation. We specialize in designing, developing, and managing scalable applications and infrastructure tailored to each client’s unique goals. With deep expertise in AWS and modern frameworks, our engineers build systems that perform reliably while minimizing long-term costs.

Site: https://keelbit.com

## Requirements

- Node.js 16+ and NPM 9+

## Getting started

Run the following command on your local environment:

```shell
npm install
```

Then, you can run locally in development mode with live reload:

```shell
npm start
```

Open http://localhost:3000 with your favorite browser to see your project.

## Design system & motion

- Tokens (colors, fonts) live in `tailwind.config.js` and as CSS variables at the top of `src/index.css`, together with the shared primitives: buttons (`.btn-*`), spotlight cards (`.spot`), the conic border (`.conic-ring`), the reveal system (`[data-reveal]`) and ambient keyframes.
- Motion hooks are in `src/hooks/motion.js` (`useRevealObserver`, `useScrollProgress`, `useInView`, `useMagnetic`, `usePrefersReducedMotion`). Add `data-reveal` (optionally `="fade" | "scale" | "left"` and `style={{ '--d': ms }}`) to any element to animate it in.
- The hero hull is a dependency-free canvas renderer in `src/components/hero/KeelCanvas.js`; it pauses off-screen and renders a single static frame under `prefers-reduced-motion`.
- Service illustrations are inline SVG (`src/components/services/Illustrations.js`); the scroll-assembled architecture stack is `src/components/Keel.js`.
