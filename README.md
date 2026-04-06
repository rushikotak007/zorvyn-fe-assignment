# Zorvyn Finance Dashboard

A clean, interactive, and beautifully designed finance dashboard built as part of the frontend assignment for Zorvyn. This project is heavily inspired by modern, glassmorphic design languages (such as HPL platforms), bringing high aesthetics and usability into financial data tracking.

## Features

1. **Dashboard Overview**
   - High-level summary cards (Balance, Income, Expenses, Savings Rate).
   - Monthly Area Chart (trend over time), providing a snapshot of the month-over-month account balance.
   - Categorical Pie Chart where spending categories can be inspected in an exploded view.

2. **Transactions Management**
   - Data grid containing all financial activity, with filtering by type, category, and date ranges.
   - Full search functionality and column-based sorting.
   - Built-in CSV export button to download transaction lists.

3. **Role-Based UI Simulation**
   - Simulated `Admin` and `Viewer` capabilities.
   - As an Admin, you can Add, Edit, or Delete transactions.
   - As a Viewer, the dashboard provides a read-only experience.

4. **Insights Center**
   - Automated insights derivation, calling out top spending areas, largest single costs, changes compared to previous months, and more.

5. **Advanced Aesthetics**
   - Fully fledged Dark and Light modes using modern radial gradient backdrops and deep shadows.
   - Framer Motion integrated for silky smooth page transitions and stagger effects on data loads.
   - Glassmorphic UI with backdrop-filters and subtle semi-transparent borders.

6. **State Management & Data**
   - Managed entirely by Redux Toolkit for clean unidirectional data flow.
   - Uses a mock JSON payload of 50 seeded transactions.
   - Simulated latency fetching and CRUD interactions to mimic realistic API calls.
   - LocalStorage synchronization to persist new transactions across reloads.

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **State**: Redux Toolkit & React-Redux
- **Styling**: Tailwind CSS & Vanilla CSS Variables
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Data Visualization**: Recharts

## Setup Instructions

1. **Install Dependencies**
   \`\`\`bash
   npm install
   \`\`\`

2. **Run the Development Server**
   \`\`\`bash
   npm run dev
   \`\`\`

3. **Open the Application**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Approach

The architecture separates UI state and Data state into distinct slices:
- **`transactionsSlice.ts`**: Handles the fetching, adding, updating, and deleting of records using a pseudo-API. Maintains filters and handles filtering via memoized selectors.
- **`uiSlice.ts`**: Handles toggles and layout preferences (Modals, Role, Dark mode, active navigation tab).
- **`selectors.ts`**: Utilizes `createSelector` heavily to build resilient derived data views from the raw transaction payload efficiently.

The design relies on standard vanilla CSS defined in `globals.css` with a token system relying on `rgba` transparency layers over gradients to achieve true glassmorphism.
