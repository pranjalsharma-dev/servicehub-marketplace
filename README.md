# ServiceHub Marketplace

A responsive home services marketplace built with React, featuring service discovery, customer authentication, cart management, booking workflows, location-based address management and REST API integration.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![Axios](https://img.shields.io/badge/Axios-REST_API-5A29E4)
![ESLint](https://img.shields.io/badge/ESLint-Passing-brightgreen)
![Build](https://img.shields.io/badge/Build-Passing-brightgreen)

## About the Project

ServiceHub is a frontend application designed to simplify the discovery and booking of professional home services. It provides an integrated customer experience covering service selection, authentication, checkout, booking management and customer support.

The application includes a standalone demo mode that simulates backend responses, allowing users to explore the platform without connecting to the original backend.

## Key Features

- Responsive service marketplace with category-based navigation and filtering.
- Customer registration, login and protected routes.
- Shopping cart, wishlist and checkout workflows.
- Booking confirmation, history, tracking and cancellation interfaces.
- Customer profile and saved address management.
- Interactive maps, GPS location selection and reverse geocoding.
- Customer support chatbot with quick replies and FAQ functionality.
- Multiple color themes and animated page transitions.
- REST API integration with a configurable backend.
- Standalone demo mode using simulated API responses.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based frontend |
| Vite 8 | Development and production builds |
| JavaScript | Application logic |
| CSS | Responsive layouts and styling |
| React Router | Navigation and protected routes |
| Axios | REST API communication |
| React Context | Shared application state |
| Framer Motion | Animations and transitions |
| Leaflet & React Leaflet | Interactive maps |
| OpenStreetMap & Nominatim | Map tiles and reverse geocoding |
| ESLint | Static code analysis |

## Application Architecture

```mermaid
flowchart TD
    A[Customer Interface] --> B[React Components]
    B --> C[React Router]
    B --> D[Context Providers]
    B --> E[Axios API Layer]
    E --> F{Demo Mode}
    F -->|Enabled| G[Demo Adapter]
    F -->|Disabled| H[REST API Backend]
    B --> I[Leaflet and OpenStreetMap]
```

## Project Structure

```text
servicehub-marketplace/
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── experience/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── tests/
│   └── demoAdapter.js
├── .env.demo
├── .env.example
├── .gitignore
├── eslint.config.js
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 22.12 or later
- npm

### Installation

```bash
git clone https://github.com/pranjalsharma-dev/servicehub-marketplace.git
cd servicehub-marketplace
npm ci
```

### Run Demo Mode

```bash
npm run dev:demo
```

Open the local URL displayed in the terminal.

### Environment Configuration

The application runs in demo mode by default. To connect a compatible backend, create a `.env.local` file:

```env
VITE_DEMO_MODE=false
VITE_API_URL=https://your-backend.example.com/api
```

The original backend is not included in this repository. Vite environment variables are client-visible and should not contain private credentials.

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run dev:demo` | Start standalone demo |
| `npm run build` | Create production build |
| `npm run build:demo` | Create production demo build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run full project linting |
| `npm audit` | Check dependency vulnerabilities |

## Code Quality & Verification

The application underwent dependency remediation, legacy component cleanup, React hook refactoring and production build verification.

| Check | Result |
|---|---|
| ESLint errors | 0 |
| ESLint warnings | 0 |
| npm audit vulnerabilities | 0 |
| Production demo build | Passed |

Last verified: December 28, 2026.

## Deployment

The frontend can be deployed on Vercel using the following configuration:

- Framework: Vite
- Install command: `npm ci`
- Build command: `npm run build:demo`
- Output directory: `dist`
- Environment variable: `VITE_DEMO_MODE=true`

Client-side routes require an SPA fallback configuration.

## Demo Limitations

- Bookings, authentication and checkout use simulated responses in demo mode.
- No real payments or service bookings are processed.
- Demo data may reset when the application reloads.
- Maps and reverse geocoding require an internet connection.
- Live backend and production authentication require separate infrastructure.

## Future Improvements

- Automated end-to-end testing.
- Persistent demo data storage.
- Real-time booking notifications.
- Service provider and administration dashboards.
- Payment gateway integration.
- Improved accessibility and performance monitoring.

## Author

**Pranjal Sharma**

Technical Operations Analyst | Computer Science Graduate

[GitHub](https://github.com/pranjalsharma-dev) · [LinkedIn](https://www.linkedin.com/in/pranjal-sharma-6ba4a8242) · [Email](mailto:pranjal323sharma@gmail.com)