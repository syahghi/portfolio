<!-- antislop:start -->
## antislop
For UI, copy, people, mobile layout, or code comments work, read these installed skill files directly (use these paths even if a same-named global skill exists):
- Core filter, always on: `antislop`: `.agents/skills/antislop/SKILL.md`
- UI / visual: `antislop-ui`: `.agents/skills/antislop-ui/SKILL.md`
- Copy & text: `antislop-copywriting`: `.agents/skills/antislop-copywriting/SKILL.md`
- People: `antislop-human`: `.agents/skills/antislop-human/SKILL.md`
- Mobile / responsive: `antislop-layoutmobile`: `.agents/skills/antislop-layoutmobile/SKILL.md`
- Code comments: `antislop-code`: `.agents/skills/antislop-code/SKILL.md`

Before starting, follow the core's "Two Usage Modes" section in strict order: explicit session instruction first, then global preference, then ask. A session instruction always wins. For a resolved mode, say `antislop active: <mode> (session override).` or `antislop active: <mode> (global preference).` once before presenting findings or making edits, using the actual mode and source. Acknowledging the user's request without naming the source does not replace this notice.
Only an explicit choice of antislop during or after selects a session mode. A request to review, audit, or avoid file edits does not select a mode; read the global preference in that case. Another skill's mode does not select antislop's mode.
If the mode is unresolved, ask during/after and end the response; wait for the answer before any UI review, planning, or concept. For read-only tasks, put the active-mode notice only at the start of the final answer, never in progress messages. For editing tasks, announce before the first edit and omit it from the final answer.
To update antislop later: `npx antislop-ai --update`, or run `npx antislop-ai` and pick Overwrite them.
<!-- antislop:end -->

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## High-Velocity Engineering Skills (Addy Osmani Collection)

For rapid and production-grade execution, consult these installed skills in `.agents/skills/`:
- **UI & Architecture**: `frontend-ui-engineering/SKILL.md` (Modular component structure, responsive design, WCAG accessibility)
- **Fast Delivery**: `incremental-implementation/SKILL.md` (Atomic, verified implementations that eliminate debugging churn)
- **Web Vitals & Performance**: `performance-optimization/SKILL.md` (Asset loading, bundle size, Core Web Vitals)
- **Root-Cause Triage**: `debugging-and-error-recovery/SKILL.md` (Immediate systematic diagnosis without guessing)
- **Lean Codebase**: `code-simplification/SKILL.md` (Zero boilerplate waste)

## Vercel Labs Agent Skills

Available skills installed in `.agents/skills/`:
- **Web Interface Guidelines**: `web-design-guidelines/SKILL.md` (Review UI code for accessibility, design patterns, and UX best practices)
- **Writing Guidelines**: `writing-guidelines/SKILL.md` (Review prose, documentation, tone, voice, and clarity)
- **Vercel Deployments**: `deploy-to-vercel/SKILL.md` & `vercel-cli-with-tokens/SKILL.md` (Deploy applications and websites to Vercel)
- **Cost & Performance Optimization**: `vercel-optimize/SKILL.md` (Core Web Vitals, function invocations, bandwidth, caching)
- **React & Next Best Practices**: `vercel-react-best-practices/SKILL.md` (Performance optimization guidelines from Vercel Engineering)
- **Composition Patterns**: `vercel-composition-patterns/SKILL.md` (Compound components, flexible component architecture)
- **View Transitions**: `vercel-react-view-transitions/SKILL.md` (Smooth, native-feeling view transition animations)
- **React Native**: `vercel-react-native-skills/SKILL.md` (Mobile performance and Expo patterns)

## Design Engineering & Motion (Emil Kowalski Collection)

Available skills installed in `.agents/skills/`:
- **Design Engineering**: `emil-design-eng/SKILL.md` (Micro-interactions, UI polish, component feedback)
- **Animation Craft**: `animate/SKILL.md` & `review-animations/SKILL.md` (Build and review fluid, purposeful animations)
- **Choreography**: `choreograph/SKILL.md` (Coordinate multi-element motion sequences)
- **Gestures & Physics**: `gestures/SKILL.md` (1:1 finger tracking, interruptible drag/swipe/sheets)
- **Apple Design Feel**: `apple-design/SKILL.md` (Momentum, translucent depth, spatial consistency)
- **Mobile Native Feel**: `mobile-native/SKILL.md` (Eliminate 100vh bugs, tap delay, sticky hover on touch)
- **Performance Budget**: `animation-performance/SKILL.md` (Composite-only properties, 60fps frame budget)
- **UI Stress-Testing**: `break-ui/SKILL.md` (Edge-case testing with worst-case data)

## Documentation

Full documentation: https://docs.astro.build
