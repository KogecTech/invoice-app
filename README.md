# Invoice App

A responsive invoice management app built with React, TypeScript, Vite, and Tailwind CSS.

## Setup

### Prerequisites
- Node.js 20+ (recommended)
- npm 10+

### Install
```bash
npm install
```

### Run locally
```bash
npm run dev
```

### Build and preview
```bash
npm run build
npm run preview
```

### Lint
```bash
npm run lint
```

## Architecture

- `src/main.tsx`: app entry point; wraps providers (`BrowserRouter`, `ThemeProvider`, `InvoiceProvider`).
- `src/App.tsx`: route and layout shell, plus global overlay state for create/edit invoice form.
- `src/context/InvoiceContext.tsx`: reducer-based invoice state, CRUD actions, filtering, and `localStorage` persistence.
- `src/context/ThemeContext.tsx`: dark mode state and persistence.
- `src/pages/*`: screen-level views (`InvoiceListPage`, `InvoiceDetailPage`).
- `src/components/*`: reusable UI and feature components (`InvoiceCard`, `FilterDropdown`, `InvoiceFormOverlay`, etc.).
- `src/types/invoice.ts`: shared invoice domain model.

## Trade-offs

- **Local storage vs backend:** fast and simple, but no cross-device sync or server-side validation.
- **Context + reducer vs state library:** lightweight and clear at this size, but may need refactoring as async complexity grows.
- **Manual form state/validation:** no extra dependency cost, but more boilerplate and less standardized behavior than form libraries.
- **Overlay form UX:** smooth flow from list/detail pages, but requires careful focus and keyboard handling.

## Accessibility Notes

### Implemented
- Semantic labels and grouped form sections (`fieldset`/`legend`).
- Dialog semantics on delete modal (`role="dialog"`, `aria-modal`).
- Theme toggle includes accessible label.
- Mobile and desktop layouts preserve readable hierarchy and contrast intent.

### Gaps to improve
- Keyboard interaction for fully clickable cards/containers.
- Focus trapping and focus return behavior for overlays/modals.
- Expanded keyboard support for dropdown interactions (Escape and key navigation).
- Additional focus-visible styling checks across custom controls.

## Improvements Beyond Requirements

- Persistent invoices in `localStorage`.
- Persistent dark mode preference.
- Status filtering on list view.
- Full invoice flow: create, edit, delete, mark as paid.
- Typed invoice model and utility-driven formatting.
- Responsive layouts tuned for mobile, tablet, and desktop.
