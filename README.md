# Finance Dashboard UI

A frontend-only finance dashboard built with plain HTML, CSS, and JavaScript. The project focuses on information hierarchy, responsive layout, mock-data handling, and lightweight client-side state management without any backend dependency.

## What it includes

- Summary cards for total balance, income, expenses, and savings rate
- A custom SVG trend chart for monthly net balance movement
- A custom donut-style spending breakdown chart by category
- A transaction explorer with search, filters, sorting, and responsive table/card behavior
- Simulated role switching between `Viewer` and `Admin`
- Admin-only add/edit transaction modal
- Insight cards for top spending category, month-over-month comparison, and spending efficiency
- `localStorage` persistence for transactions, filters, selected role, and theme
- Optional enhancements: CSV export, dark mode toggle, and demo data reset

## Run locally

No build step is required.

### Option 1

Open [`index.html`](/Users/tanveeralam/Desktop/assignment/index.html) directly in a browser.

### Option 2

Serve the folder with a simple static server:

```bash
cd /Users/tanveeralam/Desktop/assignment
python3 -m http.server 4173
```

Then visit [http://localhost:4173](http://localhost:4173).

## Approach

This submission uses a small centralized state object in [`app.js`](/Users/tanveeralam/Desktop/assignment/app.js) to manage:

- transaction data
- filters and sorting
- selected role
- theme preference

The UI is rendered from derived state so that summary cards, charts, insights, and the transaction list stay synchronized when filters change or when an admin edits data.

## Role behavior

- `Viewer`: can inspect all dashboard information but cannot add or edit transactions
- `Admin`: can add new transactions and edit existing ones through the modal form

## Assumptions

- Mock finance activity is enough for the assignment since backend integration is optional
- Currency is shown in INR for a finance-focused demo dataset
- Editing and adding transactions is sufficient to demonstrate role-based UI behavior without full RBAC

## Files

- [`index.html`](/Users/tanveeralam/Desktop/assignment/index.html): page structure and modal markup
- [`styles.css`](/Users/tanveeralam/Desktop/assignment/styles.css): responsive layout, theme tokens, and visual styling
- [`app.js`](/Users/tanveeralam/Desktop/assignment/app.js): mock data, state, rendering, charts, filters, modal actions, and persistence
