export interface Asset {
  symbol: string;
  name: string;
  currentPrice: number;
  change24h: number;
  volume24h: number;
  high24h: number;
  low24h: number;
  marketCap?: number;
  category: 'crypto' | 'stock' | 'fx';
}

export const ASSET_ICONS: Record<string, string> = {
  // Crypto
  BTC: '₿', ETH: 'Ξ', SOL: '◎', ADA: '₳', XRP: '✕', DOT: '●',
  LTC: 'Ł', BNB: '◆', AVAX: '▲', LINK: '⬡', UNI: '🦄', AAVE: '👻',
  MATIC: '◇', ATOM: '⚛', NEAR: '◈', FTM: '👻', ARB: '🔵', OP: '🔴',
  DOGE: '🐕', SHIB: '🐶',
  // Stocks — Tech
  AAPL: '🍎', MSFT: '🪟', GOOGL: '🔍', TSLA: '⚡', META: '👤', AMZN: '📦',
  NVDA: '🟢', AMD: '🔴', NFLX: '🎬', INTC: '💠', CRM: '☁', ORCL: '🔶',
  ADBE: '🎨', QCOM: '📡', AVGO: '🔗', UBER: '🚗', SHOP: '🛒', SQ: '◼',
  SNOW: '❄', PLTR: '🛡', COIN: '🪙', SPOT: '🎵', PYPL: '💰', IBM: '🔷',
  // Stocks — Finance
  JPM: '🏦', V: '💳', MA: '💎', GS: '🏛', MS: '📊', BAC: '🏦',
  WFC: '🏦', AXP: '💳', BLK: '⬛', SCHW: '📈',
  // Stocks — Healthcare
  JNJ: '🩺', UNH: '🏥', PFE: '💊', ABBV: '🧬', MRK: '💉', LLY: '⚕',
  // Stocks — Energy & Industrial
  XOM: '🛢', CVX: '⛽', BA: '✈', CAT: '🚜', GE: '⚙', HON: '🏭',
  // Stocks — Consumer
  DIS: '🏰', NKE: '👟', SBUX: '☕', MCD: '🍟', KO: '🥤', PG: '🧴',
  WMT: '🛒', COST: '📦', HD: '🔨', TGT: '🎯',
  // Forex
  EURUSD: '€/$', GBPUSD: '£/$', USDJPY: '$/¥', AUDUSD: 'A$/$',
  USDCAD: '$/C$', USDCHF: '$/₣', NZDUSD: 'NZ$/$', EURGBP: '€/£',
  EURJPY: '€/¥', GBPJPY: '£/¥', EURCHF: '€/₣', AUDNZD: 'A$/NZ$',
  USDMXN: '$/MX', USDZAR: '$/ZA',
};

export const INITIAL_ASSETS: Asset[] = [
  // ═══════════════ CRYPTO (20) ═══════════════
  { symbol: 'BTC',   name: 'Bitcoin',       currentPrice: 45230.50, change24h: 2.45,  volume24h: 28500000000, high24h: 46120,  low24h: 44500,  category: 'crypto' },
  { symbol: 'ETH',   name: 'Ethereum',      currentPrice: 2580.75,  change24h: 3.12,  volume24h: 15200000000, high24h: 2650,   low24h: 2490,   category: 'crypto' },
  { symbol: 'SOL',   name: 'Solana',        currentPrice: 98.45,    change24h: -1.85, volume24h: 2100000000,  high24h: 102,    low24h: 95,     category: 'crypto' },
  { symbol: 'ADA',   name: 'Cardano',       currentPrice: 0.98,     change24h: 0.55,  volume24h: 450000000,   high24h: 1.02,   low24h: 0.95,   category: 'crypto' },
  { symbol: 'XRP',   name: 'Ripple',        currentPrice: 2.35,     change24h: 5.23,  volume24h: 1800000000,  high24h: 2.42,   low24h: 2.15,   category: 'crypto' },
  { symbol: 'DOT',   name: 'Polkadot',      currentPrice: 6.85,     change24h: -2.14, volume24h: 580000000,   high24h: 7.15,   low24h: 6.70,   category: 'crypto' },
  { symbol: 'LTC',   name: 'Litecoin',      currentPrice: 185.42,   change24h: 1.78,  volume24h: 890000000,   high24h: 192,    low24h: 180,    category: 'crypto' },
  { symbol: 'BNB',   name: 'Binance Coin',  currentPrice: 612.30,   change24h: 2.01,  volume24h: 1200000000,  high24h: 630,    low24h: 595,    category: 'crypto' },
  { symbol: 'AVAX',  name: 'Avalanche',     currentPrice: 34.56,    change24h: -0.89, volume24h: 380000000,   high24h: 36.2,   low24h: 33.5,   category: 'crypto' },
  { symbol: 'LINK',  name: 'Chainlink',     currentPrice: 27.84,    change24h: 3.42,  volume24h: 520000000,   high24h: 29,     low24h: 26.5,   category: 'crypto' },
  { symbol: 'UNI',   name: 'Uniswap',       currentPrice: 5.82,     change24h: -0.34, volume24h: 310000000,   high24h: 6.1,    low24h: 5.7,    category: 'crypto' },
  { symbol: 'AAVE',  name: 'Aave',          currentPrice: 287.50,   change24h: 2.15,  volume24h: 180000000,   high24h: 295,    low24h: 280,    category: 'crypto' },
  { symbol: 'MATIC', name: 'Polygon',       currentPrice: 0.72,     change24h: -1.23, volume24h: 420000000,   high24h: 0.75,   low24h: 0.70,   category: 'crypto' },
  { symbol: 'ATOM',  name: 'Cosmos',        currentPrice: 9.45,     change24h: 1.87,  volume24h: 290000000,   high24h: 9.80,   low24h: 9.10,   category: 'crypto' },
  { symbol: 'NEAR',  name: 'NEAR Protocol', currentPrice: 5.12,     change24h: 4.56,  volume24h: 350000000,   high24h: 5.35,   low24h: 4.85,   category: 'crypto' },
  { symbol: 'FTM',   name: 'Fantom',        currentPrice: 0.68,     change24h: -3.21, volume24h: 180000000,   high24h: 0.72,   low24h: 0.65,   category: 'crypto' },
  { symbol: 'ARB',   name: 'Arbitrum',      currentPrice: 1.15,     change24h: 2.34,  volume24h: 510000000,   high24h: 1.20,   low24h: 1.10,   category: 'crypto' },
  { symbol: 'OP',    name: 'Optimism',      currentPrice: 2.85,     change24h: -0.67, volume24h: 280000000,   high24h: 2.95,   low24h: 2.75,   category: 'crypto' },
  { symbol: 'DOGE',  name: 'Dogecoin',      currentPrice: 0.082,    change24h: 1.45,  volume24h: 620000000,   high24h: 0.085,  low24h: 0.079,  category: 'crypto' },
  { symbol: 'SHIB',  name: 'Shiba Inu',     currentPrice: 0.0000089, change24h: -2.78, volume24h: 340000000,  high24h: 0.0000095, low24h: 0.0000085, category: 'crypto' },

  // ═══════════════ STOCKS — TECH (24) ═══════════════
  { symbol: 'AAPL',  name: 'Apple Inc.',          currentPrice: 178.45, change24h: 1.23,  volume24h: 52300000,  high24h: 181.20, low24h: 176.80, marketCap: 2800000000000, category: 'stock' },
  { symbol: 'MSFT',  name: 'Microsoft Corp.',     currentPrice: 380.25, change24h: 2.45,  volume24h: 23400000,  high24h: 385,    low24h: 375,    marketCap: 2830000000000, category: 'stock' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.',       currentPrice: 139.80, change24h: 0.92,  volume24h: 18900000,  high24h: 142,    low24h: 138,    marketCap: 1450000000000, category: 'stock' },
  { symbol: 'TSLA',  name: 'Tesla Inc.',          currentPrice: 242.30, change24h: -3.15, volume24h: 98500000,  high24h: 255,    low24h: 238,    marketCap: 768000000000,  category: 'stock' },
  { symbol: 'META',  name: 'Meta Platforms',      currentPrice: 323.50, change24h: 4.32,  volume24h: 14200000,  high24h: 328,    low24h: 310,    marketCap: 820000000000,  category: 'stock' },
  { symbol: 'AMZN',  name: 'Amazon.com',          currentPrice: 181.75, change24h: 1.87,  volume24h: 42300000,  high24h: 185,    low24h: 178,    marketCap: 1890000000000, category: 'stock' },
  { symbol: 'NVDA',  name: 'NVIDIA Corp.',        currentPrice: 875.42, change24h: 3.67,  volume24h: 28500000,  high24h: 895,    low24h: 842,    marketCap: 2150000000000, category: 'stock' },
  { symbol: 'AMD',   name: 'Adv. Micro Devices',  currentPrice: 162.35, change24h: -1.42, volume24h: 41200000,  high24h: 168,    low24h: 158,    marketCap: 262000000000,  category: 'stock' },
  { symbol: 'NFLX',  name: 'Netflix Inc.',        currentPrice: 628.90, change24h: 2.89,  volume24h: 8100000,   high24h: 640,    low24h: 610,    marketCap: 275000000000,  category: 'stock' },
  { symbol: 'INTC',  name: 'Intel Corp.',         currentPrice: 31.20,  change24h: -2.34, volume24h: 35600000,  high24h: 32.50,  low24h: 30.80,  marketCap: 132000000000,  category: 'stock' },
  { symbol: 'CRM',   name: 'Salesforce Inc.',     currentPrice: 268.90, change24h: 1.56,  volume24h: 5800000,   high24h: 272,    low24h: 265,    marketCap: 260000000000,  category: 'stock' },
  { symbol: 'ORCL',  name: 'Oracle Corp.',        currentPrice: 125.40, change24h: 0.78,  volume24h: 7200000,   high24h: 127,    low24h: 124,    marketCap: 345000000000,  category: 'stock' },
  { symbol: 'ADBE',  name: 'Adobe Inc.',          currentPrice: 542.80, change24h: 1.93,  volume24h: 3100000,   high24h: 550,    low24h: 535,    marketCap: 242000000000,  category: 'stock' },
  { symbol: 'QCOM',  name: 'Qualcomm Inc.',       currentPrice: 168.75, change24h: -0.89, volume24h: 6500000,   high24h: 172,    low24h: 166,    marketCap: 188000000000,  category: 'stock' },
  { symbol: 'AVGO',  name: 'Broadcom Inc.',       currentPrice: 1325.60, change24h: 2.18, volume24h: 2400000,   high24h: 1350,   low24h: 1300,   marketCap: 615000000000,  category: 'stock' },
  { symbol: 'UBER',  name: 'Uber Technologies',   currentPrice: 72.45,  change24h: 3.21,  volume24h: 18900000,  high24h: 74,     low24h: 70,     marketCap: 150000000000,  category: 'stock' },
  { symbol: 'SHOP',  name: 'Shopify Inc.',        currentPrice: 78.30,  change24h: -1.67, volume24h: 8900000,   high24h: 81,     low24h: 77,     marketCap: 98000000000,   category: 'stock' },
  { symbol: 'SQ',    name: 'Block Inc.',          currentPrice: 68.90,  change24h: 2.45,  volume24h: 7600000,   high24h: 71,     low24h: 67,     marketCap: 42000000000,   category: 'stock' },
  { symbol: 'SNOW',  name: 'Snowflake Inc.',      currentPrice: 162.40, change24h: -2.56, volume24h: 4200000,   high24h: 168,    low24h: 160,    marketCap: 53000000000,   category: 'stock' },
  { symbol: 'PLTR',  name: 'Palantir Tech.',      currentPrice: 22.85,  change24h: 5.67,  volume24h: 42000000,  high24h: 23.50,  low24h: 21.50,  marketCap: 48000000000,   category: 'stock' },
  { symbol: 'COIN',  name: 'Coinbase Global',     currentPrice: 178.90, change24h: 4.12,  volume24h: 9800000,   high24h: 185,    low24h: 172,    marketCap: 38000000000,   category: 'stock' },
  { symbol: 'SPOT',  name: 'Spotify Tech.',       currentPrice: 285.60, change24h: 1.34,  volume24h: 2100000,   high24h: 290,    low24h: 280,    marketCap: 56000000000,   category: 'stock' },
  { symbol: 'PYPL',  name: 'PayPal Holdings',     currentPrice: 63.25,  change24h: -0.45, volume24h: 11200000,  high24h: 65,     low24h: 62,     marketCap: 68000000000,   category: 'stock' },
  { symbol: 'IBM',   name: 'IBM Corp.',           currentPrice: 185.30, change24h: 0.67,  volume24h: 3400000,   high24h: 188,    low24h: 183,    marketCap: 170000000000,  category: 'stock' },

  // ═══════════════ STOCKS — FINANCE (6) ═══════════════
  { symbol: 'JPM',   name: 'JPMorgan Chase',      currentPrice: 198.65, change24h: 0.78,  volume24h: 9800000,   high24h: 201,    low24h: 196,    marketCap: 572000000000,  category: 'stock' },
  { symbol: 'V',     name: 'Visa Inc.',           currentPrice: 276.30, change24h: 1.15,  volume24h: 6200000,   high24h: 279,    low24h: 273,    marketCap: 565000000000,  category: 'stock' },
  { symbol: 'MA',    name: 'Mastercard Inc.',     currentPrice: 458.70, change24h: 1.89,  volume24h: 3200000,   high24h: 465,    low24h: 452,    marketCap: 428000000000,  category: 'stock' },
  { symbol: 'GS',    name: 'Goldman Sachs',       currentPrice: 382.15, change24h: -0.34, volume24h: 2500000,   high24h: 388,    low24h: 378,    marketCap: 127000000000,  category: 'stock' },
  { symbol: 'MS',    name: 'Morgan Stanley',      currentPrice: 92.40,  change24h: 0.56,  volume24h: 8100000,   high24h: 94,     low24h: 91,     marketCap: 150000000000,  category: 'stock' },
  { symbol: 'BAC',   name: 'Bank of America',     currentPrice: 34.85,  change24h: -0.92, volume24h: 38500000,  high24h: 35.50,  low24h: 34.20,  marketCap: 275000000000,  category: 'stock' },

  // ═══════════════ STOCKS — HEALTHCARE (4) ═══════════════
  { symbol: 'JNJ',   name: 'Johnson & Johnson',   currentPrice: 158.90, change24h: 0.34,  volume24h: 6800000,   high24h: 161,    low24h: 157,    marketCap: 383000000000,  category: 'stock' },
  { symbol: 'UNH',   name: 'UnitedHealth Group',  currentPrice: 528.40, change24h: 1.12,  volume24h: 3200000,   high24h: 535,    low24h: 522,    marketCap: 488000000000,  category: 'stock' },
  { symbol: 'PFE',   name: 'Pfizer Inc.',         currentPrice: 28.65,  change24h: -1.78, volume24h: 25600000,  high24h: 29.50,  low24h: 28.20,  marketCap: 161000000000,  category: 'stock' },
  { symbol: 'LLY',   name: 'Eli Lilly & Co.',     currentPrice: 752.30, change24h: 2.67,  volume24h: 2800000,   high24h: 765,    low24h: 740,    marketCap: 715000000000,  category: 'stock' },

  // ═══════════════ STOCKS — ENERGY & INDUSTRIAL (4) ═══════════════
  { symbol: 'XOM',   name: 'Exxon Mobil',         currentPrice: 104.20, change24h: -0.56, volume24h: 15800000,  high24h: 106,    low24h: 103,    marketCap: 430000000000,  category: 'stock' },
  { symbol: 'CVX',   name: 'Chevron Corp.',       currentPrice: 152.80, change24h: 0.23,  volume24h: 6900000,   high24h: 155,    low24h: 151,    marketCap: 286000000000,  category: 'stock' },
  { symbol: 'BA',    name: 'Boeing Co.',          currentPrice: 198.45, change24h: -2.34, volume24h: 5200000,   high24h: 205,    low24h: 195,    marketCap: 120000000000,  category: 'stock' },
  { symbol: 'CAT',   name: 'Caterpillar Inc.',    currentPrice: 298.60, change24h: 1.45,  volume24h: 3100000,   high24h: 305,    low24h: 294,    marketCap: 148000000000,  category: 'stock' },

  // ═══════════════ STOCKS — CONSUMER (6) ═══════════════
  { symbol: 'DIS',   name: 'Walt Disney Co.',     currentPrice: 112.45, change24h: -0.68, volume24h: 11500000,  high24h: 115,    low24h: 110,    marketCap: 206000000000,  category: 'stock' },
  { symbol: 'NKE',   name: 'Nike Inc.',           currentPrice: 98.30,  change24h: 0.89,  volume24h: 7200000,   high24h: 100,    low24h: 97,     marketCap: 150000000000,  category: 'stock' },
  { symbol: 'SBUX',  name: 'Starbucks Corp.',     currentPrice: 92.15,  change24h: -1.23, volume24h: 6500000,   high24h: 94,     low24h: 91,     marketCap: 105000000000,  category: 'stock' },
  { symbol: 'MCD',   name: "McDonald's Corp.",    currentPrice: 295.80, change24h: 0.45,  volume24h: 3800000,   high24h: 299,    low24h: 293,    marketCap: 214000000000,  category: 'stock' },
  { symbol: 'KO',    name: 'Coca-Cola Co.',       currentPrice: 59.75,  change24h: 0.12,  volume24h: 12400000,  high24h: 60.20,  low24h: 59.30,  marketCap: 258000000000,  category: 'stock' },
  { symbol: 'WMT',   name: 'Walmart Inc.',        currentPrice: 168.90, change24h: 0.78,  volume24h: 5600000,   high24h: 171,    low24h: 167,    marketCap: 456000000000,  category: 'stock' },

  // ═══════════════ FOREX PAIRS (14) ═══════════════
  { symbol: 'EURUSD', name: 'Euro / US Dollar',        currentPrice: 1.0862,  change24h: 0.15,  volume24h: 6800000000000, high24h: 1.0890,  low24h: 1.0830,  category: 'fx' },
  { symbol: 'GBPUSD', name: 'British Pound / USD',     currentPrice: 1.2645,  change24h: -0.23, volume24h: 3200000000000, high24h: 1.2680,  low24h: 1.2610,  category: 'fx' },
  { symbol: 'USDJPY', name: 'US Dollar / Yen',         currentPrice: 154.32,  change24h: 0.42,  volume24h: 4500000000000, high24h: 154.80,  low24h: 153.90,  category: 'fx' },
  { symbol: 'AUDUSD', name: 'Aus Dollar / USD',        currentPrice: 0.6535,  change24h: -0.18, volume24h: 1900000000000, high24h: 0.6560,  low24h: 0.6510,  category: 'fx' },
  { symbol: 'USDCAD', name: 'US Dollar / CAD',         currentPrice: 1.3642,  change24h: 0.08,  volume24h: 1400000000000, high24h: 1.3670,  low24h: 1.3620,  category: 'fx' },
  { symbol: 'USDCHF', name: 'US Dollar / CHF',         currentPrice: 0.9015,  change24h: -0.12, volume24h: 1100000000000, high24h: 0.9040,  low24h: 0.8990,  category: 'fx' },
  { symbol: 'NZDUSD', name: 'NZ Dollar / USD',         currentPrice: 0.5945,  change24h: 0.28,  volume24h: 800000000000,  high24h: 0.5970,  low24h: 0.5920,  category: 'fx' },
  { symbol: 'EURGBP', name: 'Euro / British Pound',    currentPrice: 0.8590,  change24h: 0.35,  volume24h: 1600000000000, high24h: 0.8610,  low24h: 0.8570,  category: 'fx' },
  { symbol: 'EURJPY', name: 'Euro / Yen',              currentPrice: 167.58,  change24h: 0.52,  volume24h: 1200000000000, high24h: 168.20,  low24h: 166.90,  category: 'fx' },
  { symbol: 'GBPJPY', name: 'Pound / Yen',             currentPrice: 195.12,  change24h: 0.67,  volume24h: 980000000000,  high24h: 196.00,  low24h: 194.30,  category: 'fx' },
  { symbol: 'EURCHF', name: 'Euro / Swiss Franc',      currentPrice: 0.9792,  change24h: -0.08, volume24h: 720000000000,  high24h: 0.9810,  low24h: 0.9775,  category: 'fx' },
  { symbol: 'AUDNZD', name: 'Aus Dollar / NZ Dollar',  currentPrice: 1.0992,  change24h: -0.15, volume24h: 450000000000,  high24h: 1.1020,  low24h: 1.0965,  category: 'fx' },
  { symbol: 'USDMXN', name: 'US Dollar / Peso',        currentPrice: 17.1250, change24h: -0.34, volume24h: 380000000000,  high24h: 17.2000, low24h: 17.0500, category: 'fx' },
  { symbol: 'USDZAR', name: 'US Dollar / Rand',        currentPrice: 18.6540, change24h: 0.89,  volume24h: 290000000000,  high24h: 18.7500, low24h: 18.5200, category: 'fx' },
];

export interface OrderBookEntry {
  price: number;
  size: number;
  total: number;
}

export const INITIAL_ORDER_BOOK = {
  bids: [
    { price: 45210, size: 0.45, total: 20344.5 },
    { price: 45200, size: 0.82, total: 37064 },
    { price: 45190, size: 1.23, total: 55583.7 },
    { price: 45180, size: 0.91, total: 41113.8 },
    { price: 45170, size: 0.56, total: 25295.2 },
  ],
  asks: [
    { price: 45240, size: 0.52, total: 23524.8 },
    { price: 45250, size: 0.78, total: 35295 },
    { price: 45260, size: 1.15, total: 52049 },
    { price: 45270, size: 0.68, total: 30783.6 },
    { price: 45280, size: 0.91, total: 41204.8 },
  ],
};

export interface RecentTrade {
  id: string;
  price: number;
  size: number;
  timestamp: Date;
  side: 'buy' | 'sell';
}

export const INITIAL_TRADES: RecentTrade[] = [
  { id: '1', price: 45225, size: 0.34, timestamp: new Date(Date.now() - 2 * 60000), side: 'buy' },
  { id: '2', price: 45220, size: 0.67, timestamp: new Date(Date.now() - 5 * 60000), side: 'sell' },
  { id: '3', price: 45230, size: 0.23, timestamp: new Date(Date.now() - 8 * 60000), side: 'buy' },
  { id: '4', price: 45215, size: 0.91, timestamp: new Date(Date.now() - 12 * 60000), side: 'sell' },
  { id: '5', price: 45240, size: 0.45, timestamp: new Date(Date.now() - 15 * 60000), side: 'buy' },
];

export const INITIAL_POSITIONS = [
  {
    id: '1',
    symbol: 'BTC',
    side: 'long' as const,
    entryPrice: 44200,
    currentPrice: 45230.5,
    size: 0.5,
    leverage: 5,
    unrealizedPnl: 5147.5,
    pnlPercent: 2.33,
    openedAt: new Date(Date.now() - 48 * 3600000),
  },
];

export function formatVolume(vol: number): string {
  if (vol >= 1e12) return `${(vol / 1e12).toFixed(1)}T`;
  if (vol >= 1e9) return `${(vol / 1e9).toFixed(1)}B`;
  if (vol >= 1e6) return `${(vol / 1e6).toFixed(1)}M`;
  if (vol >= 1e3) return `${(vol / 1e3).toFixed(1)}K`;
  return vol.toString();
}

export function formatPrice(price: number): string {
  if (price >= 1000) return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (price >= 1) return price.toFixed(2);
  return price.toFixed(4);
}
