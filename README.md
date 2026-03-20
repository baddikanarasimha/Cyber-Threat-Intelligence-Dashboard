# Cyber Threat Intelligence Dashboard

A React-based dashboard for visualizing and monitoring cybersecurity threat data in real time.

## Features

- **Real-time threat table** with search, multi-filter (type, severity, status), sortable columns, and pagination
- **3 interactive charts** — severity donut, threat-type bar chart, 12-hour detection activity line chart
- **Stateful / stateless component architecture** — container components own data logic, presentational components handle rendering
- **Fully responsive** — Bootstrap 5 grid, mobile-friendly layout
- **Dark theme** — cybersecurity-focused UI with severity-coded color system

## Tech Stack

- React 18 + Vite
- Chart.js + react-chartjs-2
- Bootstrap 5
- CSS custom properties (dark theme)
- React Hooks: useState, useEffect, useMemo

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Deploy on Vercel

```bash
npm run build
# Push to GitHub, then import repo on vercel.com
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Stateless — top navigation bar
│   ├── StatCard.jsx     # Stateless — single metric card
│   ├── ThreatTable.jsx  # Stateful  — search/filter/sort/pagination logic
│   ├── ThreatRow.jsx    # Stateless — single table row renderer
│   └── Charts.jsx       # Stateless — Chart.js wrappers
├── data/
│   └── threats.js       # Mock threat data (20 events)
├── styles/
│   └── index.css        # Global dark-theme styles
└── App.jsx              # Root — layout and stat aggregation
```
