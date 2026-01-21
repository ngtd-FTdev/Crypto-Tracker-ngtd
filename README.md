# Crypto Tracker Dashboard

## Tech Stack

-   **Frontend Framework**: ReactJS with TypeScript
-   **Build Tool**: Vite
-   **Styling**: Tailwind CSS
-   **State Management**: Zustand
-   **Data Fetching**: React Query (TanStack Query)
-   **Icons**: Lucide React
-   **HTTP Client**: Axios

## Prerequisites

Before you begin, ensure you have the following installed:

-   Node.js (v16 or higher)
-   npm

## Installation

**Install dependencies**

```bash
npm install
```

## Running the Application

### Development Mode

Run the development server with hot module replacement:

```bash
npm run dev
```

### Build for Production

Create an optimized production build:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Usage Guide

### Search for Cryptocurrencies

Type in the search bar to find coins by name or symbol (e.g., "Bitcoin" or "BTC")

### Sort Data

**Desktop**: Click on column headers (Rank, Price, 24h Change)
**Mobile**: Use the sort buttons above the coin list

### Toggle Dark Mode

Click the moon/sun icon in the header to switch themes

### Refresh Data

Click the "Refresh" button to reload cryptocurrency data from the API
