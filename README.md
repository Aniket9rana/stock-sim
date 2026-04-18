# NexusPRO Trading Simulator 📈

![NexusPRO](https://img.shields.io/badge/Status-Active-brightgreen)
![React](https://img.shields.io/badge/React-18.x-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC)
![Zustand](https://img.shields.io/badge/Zustand-State-orange)

NexusPRO is a highly-advanced, real-time margin trading simulator built with React and TypeScript. It bridges the gap between institutional-grade financial platforms and premium, modern UI design. It features a custom internal Brownian-motion price engine that streams synthetic high-frequency ticks across an expansive universe of assets (Crypto, Equities, and Forex pairs).

## ✨ Features

- **Apple-Grade Aesthetic:** Deep void-black UI (#09090B) with layered frosted glassmorphism, precise drop shadows, and high-contrast styling for maximum readability during intense data streams.
- **Advanced Order Flow:** Professional two-sided deep heatmap visualizations, buy/sell pressure gradients, and delta analytics.
- **Massive Asset Universe:** Trade over 75+ assets including major Crypto tokens, Forex pairs, and top-tier global Equities (Tech, Finance, Energy, Healthcare, Consumer).
- **Pro-Tier Charting:** Implements `lightweight-charts` (v4/v5 API) for seamless, ultra-high-performance rendering of live ticks and candles.
- **Real-Time PnL & Leverage:** Full isolated/cross margin system with dynamic unrealized PnL, leverage sliders, and liquidation price tracking.
- **Hyper-Optimized Rendering:** State updates managed through granular Zustand selectors, pre-allocated object pooling for the orderbook, and GPU-optimized CSS to maintain a smooth 60fps under the heaviest simulated ticks.

## 🚀 Tech Stack

- **Frontend Core:** React, HTML5, Vanilla CSS
- **Typing:** TypeScript 
- **Styling:** Tailwind CSS (Custom extended design system without generic classes)
- **State Management:** Zustand (Optimized for high-frequency sub-pub patterns)
- **Charting Engine:** Lightweight Charts by TradingView
- **Icons:** Lucide React
- **Build Tool:** Vite

## 🛠️ Performance Engineering

This platform was built from the ground up to render thousands of state changes per minute. Key engineering wins include:
- Refactored full-store destructuring boundaries to strict atomic Zustand selectors to stop render cascades.
- Pre-allocated buffer arrays to eliminate garbage collection delays during real-time order-book generation.
- Re-architected rendering boundaries for `backdrop-filter` effects offloading GPU compositing costs without losing the visual glassmorphism effect.

## 📦 Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/Aniket9rana/stock-sim.git
   cd stock-sim
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## 📸 Screenshots
*(Coming soon — the platform features dynamic dark themes, a top-nav ticker tape, deep order flows, and responsive layouts)*

---

*Disclaimer: This is a simulation environment and does not connect to real financial exchanges or manage real money.*
