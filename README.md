# AgriCare – Smart Agriculture for a Sustainable Future

> **Healthy Crops. Higher Yield. A Greener Tomorrow.**

AgriCare is a modern, responsive, beginner-friendly smart agriculture web platform designed especially for small and marginal farmers.

## Features

- **Home Page**: Clean agriculture-themed landing page with AgriCare branding, overview, and quick navigation.
- **Farmer Dashboard**: Farm overview, crop selector, synced soil moisture percentage & status (`Dry`, `Moderate`, `Wet`), watering recommendations, 7-day interactive charts, recent crop scans, and alerts.
- **Crop Disease Detection (Prototype Demo)**: Leaf image upload, preview, and sample demonstration scan results with symptoms, prevention guidance, and local KVK expert consultation recommendations. Clearly labeled as a demonstration mode ready for future AI model integration.
- **Soil Moisture Monitoring**: Live moisture progress bar, automatic status & recommendation updates, interactive prototype slider + presets (`15% Dry`, `45% Moderate`, `85% Wet`), threshold notice, and Arduino/ESP32 JSON sensor readiness.
- **Smart Irrigation System**: JavaScript-simulated watering controls (`Start Watering` / `Stop Watering`), clear demo notifications, watering history log, and water-saving tips.
- **Farming Tips & Guidance**: Searchable, categorized guidance covering Crop Care, Water Management, Disease Prevention, Soil Health, Sustainable Agriculture, and Seasonal Farming.
- **Multilingual Support**: Full **English** and **Hindi (`हिन्दी`)** support with architecture structured for regional expansion (including **Marathi (`मराठी`)**).
- **Notifications, About Us, Contact & Demo Auth**: Interactive alerts center, project mission & roadmap, farmer helpdesk contact form, and demo Login / Sign Up modal.

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4**
- **Lucide React** icons

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Prototype Notice

This initial version runs as an interactive frontend prototype:
- Crop disease detection displays sample demonstration outputs (no live AI model connected yet).
- Soil moisture thresholds are demonstration values prepared for future Arduino/ESP32 sensor integration.
- Smart irrigation simulates watering behavior in JavaScript without operating a physical pump.
