# Workflow — Onboarding App

A guided multi-step onboarding UI built with **Vite + React**.  
Editorial magazine aesthetic · Live floating UI mockup panel · Profile modal on completion.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

---

## File Structure

```
onboarding-app/
├── index.html
├── vite.config.js
├── package.json
│
└── src/
    ├── main.jsx                          # React entry point
    ├── index.css                         # CSS variables & base reset
    ├── App.jsx                           # Root — all state, routing, layout
    ├── App.module.css                    # Main column layout & animations
    │
    ├── data/
    │   ├── constants.js                  # STEPS, AVATARS, ROLES, INTEGRATIONS…
    │   └── validation.js                 # Profile form validation
    │
    └── components/
        ├── ui.module.css                 # Shared form & button primitives
        ├── CheckCard.jsx                 # Reusable toggle checkbox card
        │
        ├── Sidebar.jsx                   # Left step navigator
        ├── Sidebar.module.css
        │
        ├── WelcomeStep.jsx               # Step 1 — Introduction
        ├── ProfileStep.jsx               # Step 2 — Identity form
        ├── PreferencesStep.jsx           # Step 3 — Theme & notifications
        ├── IntegrationsStep.jsx          # Step 4 — Tool connections
        │
        ├── CompleteStep.jsx              # Step 5 — Summary + Launch button
        ├── CompleteStep.module.css
        │
        ├── ProfileModal.jsx              # ★ Modal card shown after Launch
        ├── ProfileModal.module.css
        │
        ├── MockupPanel.jsx               # Right live preview panel (all 5 scenes)
        └── MockupPanel.module.css
```

---

## Features

| Feature | Detail |
|---|---|
| 5-step guided workflow | Welcome → Profile → Preferences → Integrations → Complete |
| Form validation | Name & email required on Profile step |
| Async save simulation | 1.3s loading overlay between steps |
| Live mockup panel | Floating UI cards update in real time as you type |
| Profile modal | Full card shown on "Launch Workspace" click |
| Editorial aesthetic | Playfair Display serif, ink/cream/terracotta palette |
| CSS Modules | Scoped styles, zero class collisions |
| Accessible | aria-live, aria-current, aria-pressed, aria-modal throughout |
| Performance | memo on all step components, useCallback on all handlers |

---

## Modal Behaviour

After completing all steps and clicking **Launch Workspace →**, a modal appears showing:

- Avatar, full name, work email, role badge
- Theme choice and selected notifications
- Short bio (if filled in)
- All connected integrations as pills
- **OK, Let's Go →** button to dismiss

The modal closes on: OK button · ✕ button · Escape key · backdrop click
