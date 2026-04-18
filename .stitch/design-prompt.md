# Premium Trading Dashboard - Enhanced Design Prompt

## Platform & Context
**Web Desktop Application** - Professional financial trading simulator with advanced charting and real-time analytics.

## Page Structure

### 1. Top Navigation Bar
- Sticky header with glass morphism effect (frosted glass, 95% opacity)
- Left: Logo + "Stock Sim Pro"
- Center: Search bar with asset/symbol quick-lookup
- Right: Portfolio summary (total balance, today's P&L with ↑↓ indicators, profile icon)
- Background: Gradient backdrop blur with subtle border
- Height: Compact (60px)

### 2. Main Dashboard Grid (4-Panel Layout)

#### Panel A: Advanced Chart Area (Top-Left, 60% width)
- **Primary candlestick chart** using professional trading style
- Features:
  - Multiple timeframe selector (1m, 5m, 15m, 1h, 4h, 1d, 1w) with glassmorphic pill buttons
  - **Volume bars** beneath candlesticks (color-coded: green for bullish, red for bearish)
  - **Technical indicator overlays** with toggle controls:
    - Bollinger Bands (light blue shaded area)
    - MACD (histogram + signal line below chart)
    - RSI (0-100 oscillator below chart)
  - **Chart toolbar**: Add indicator, draw tools, settings
  - **Hover tooltip** showing OHLC + Volume + Indicator values
  - **Price alert zones** shown as horizontal dashed lines
  - Professional dark grid background

#### Panel B: Order Flow & Volume Profile (Top-Right, 40% width)
- **Volume Profile Heatmap**: Vertical bar chart showing price levels with trading intensity
  - Warmer colors (red/orange) = higher volume zones
  - Cooler colors (blue) = lower volume zones
  - Point of control (PoC) marked with orange line
  - Value area highlighted with semi-transparent color
- **Order Flow Section**: Recent buy/sell orders in small cards
  - Large buy orders (green) highlighted at top
  - Large sell orders (red) highlighted at bottom
  - Color intensity correlates with order size

#### Panel C: Advanced Metrics Dashboard (Bottom-Left, 40% width)
- Glass morphic cards grid (2x3 layout) with metric displays:
  - **Greeks Panel**: Delta, Gamma, Theta, Vega (if applicable)
  - **Volatility Metrics**: IV Rank, IV Percentile, Historical Vol
  - **Market Correlation**: Current asset correlation with SPY/QQQ
  - **Sector Performance**: Small mini-chart showing sector relative strength
  - **P&L Analytics**: Daily/Weekly/Monthly performance bars
  - **Risk Metrics**: Current exposure %, max drawdown, Sharpe ratio
- Each card has subtle gradient background, small icon, value (large text), change indicator
- Color coding: Green (positive), Red (negative), Orange (neutral/attention)

#### Panel D: Right Sidebar (20% width)
- **Active Positions Panel**: 
  - List of open positions with live P&L (color-coded)
  - Quick close button (X icon)
  - Position size + avg entry price
- **Order Entry Form**:
  - Market/Limit/Stop-Limit tabs (glassmorphic)
  - Input fields with premium styling
  - Size slider with visual representation
  - Leverage selector (1x-10x) with warning colors for high leverage
  - Order button prominent (gradient background)
- **Recent Fills**: Small compact list of filled orders

### 3. Market Heatmap View (Toggle Option)
- Beneath main 4-panel: Hidden by default, toggle via button
- 4x4 grid of sectors/asset categories
- Each cell is a colored square (intensity = performance)
- Text overlay: Sector name + % change
- Interactive: Click to expand full heatmap or sector details

## Visual Style & Design System

### Color Palette
- **Primary Background**: #0A0E27 (deep dark navy)
- **Secondary Panels**: #1A1F3A (lighter navy, for cards/panels)
- **Glass Morphic Elements**: HSL(200, 30%, 15%) + 15% opacity with backdrop blur
- **Accent Colors**:
  - Bullish: #00D26A (vibrant green)
  - Bearish: #FF3746 (vibrant red)
  - Neutral/Highlight: #FF9500 (warm orange)
  - Info: #00B4FF (cyan-blue)
- **Text**: #E8EAED (light gray) for main text, #A3A9B8 for secondary
- **Borders**: 1px solid HSL(0, 0%, 100%, 0.1) (subtle white with transparency)

### Typography
- **Headers**: Bold, modern sans-serif (20-24px), #E8EAED
- **Body Text**: Regular sans-serif (13-14px), #A3A9B8
- **Data Values**: Monospace (bold, 16px), #E8EAED

### Effects & Animations
- **Glass Morphism**: Frosted glass panels with 15px backdrop blur, 0.2px border
- **Hover State**: Background color brightens 5%, slight scale (1.02x)
- **Transitions**: All state changes smooth 200ms ease
- **Gradients**: Subtle gradients on buttons (left: 10% brighter, right: 10% darker)
- **Glow Effect**: Subtle shadow under interactive elements (0 0 12px rgba(255, 149, 0, 0.2))

### Spacing & Layout
- **Padding**: 16px inside panels, 12px between elements
- **Gap Between Panels**: 12px
- **Responsive Breakpoints**: 
  - Desktop (1920px+): Full 4-panel layout
  - Large (1440px): Slightly condensed
  - Medium (1024px): Sidebar collapses, charts expand

## Interactive Elements

### Buttons
- **Primary CTA**: Gradient background (bullish green → lighter green), white text, 8px border radius
- **Secondary**: Glass morphism button with border, 8px border radius
- **Icon Buttons**: Circular, 36px, hover expands slightly

### Input Fields
- **Search/Text Inputs**: Dark background, light border, 8px radius
- **Placeholder Text**: Subtle gray, "#E8EAED" text on focus
- **Sliders**: Custom styled with gradient track, circular thumb

### Cards & Panels
- **Base Style**: Glass morphism card with subtle border
- **Shadow**: 0px 4px 20px rgba(0, 0, 0, 0.5)
- **Hover**: Slightly raised (2px shadow increase) + background brightens
- **Selected State**: Orange left border (3px), background brightens to 1.05x

## Key UX Features
1. **Real-time Updates**: Chart updates smoothly, metrics animate when values change
2. **Tooltips**: Appear on hover over data points, showing detailed information
3. **Keyboard Shortcuts**: Hint text on buttons (e.g., "⌘K" for search)
4. **Notification System**: Non-blocking toast alerts for fills, errors (top-right corner)
5. **Customizable Layout**: Users can toggle panel visibility (heatmap, metrics, etc.)

## Grid Layout Details
- **Main container**: CSS Grid with 12 columns
- **Chart area**: columns 1-7
- **Volume profile**: columns 8-12
- **Metrics**: columns 1-5
- **Sidebar**: columns 10-12

---

## Design System Note
This is a premium professional trading interface. Prioritize:
- **Visual clarity** and **data density**
- **Real-time responsiveness** without sacrificing aesthetics  
- **Glass morphism consistency** across all interactive elements
- **Color coding** for intuitive data interpretation (green=good, red=caution, orange=action)
