/**
 * Brownian Motion Price Simulator
 * Generates realistic price movements for market simulation
 */

export interface PriceTick {
  price: number;
  bid: number;
  ask: number;
  timestamp: number;
  volume: number;
}

export class PriceEngine {
  private lastPrice: number;
  private lastTimestamp: number;
  private volatility: number = 0.02; // 2% volatility per tick
  private drift: number = 0.0001; // Slight upward drift

  constructor(initialPrice: number) {
    this.lastPrice = initialPrice;
    this.lastTimestamp = Date.now();
  }

  /**
   * Generate next price tick using Brownian motion
   * Returns a realistic price movement
   */
  generateTick(): PriceTick {
    const now = Date.now();
    const dt = (now - this.lastTimestamp) / 1000; // Delta time in seconds

    // Brownian motion formula: dP = drift * P * dt + volatility * P * sqrt(dt) * Z
    // where Z is a standard normal random variable
    const Z = this.boxMullerRandom();
    const drifted = this.drift * this.lastPrice * dt;
    const shock = this.volatility * this.lastPrice * Math.sqrt(dt) * Z;
    const newPrice = this.lastPrice + drifted + shock;

    // Ensure price doesn't go to zero or negative
    const safePrice = Math.max(newPrice, this.lastPrice * 0.95);

    this.lastPrice = safePrice;
    this.lastTimestamp = now;

    // Bid-Ask spread (0.01% typical for cryptos)
    const bidAskSpread = safePrice * 0.0001;
    const bid = safePrice - bidAskSpread / 2;
    const ask = safePrice + bidAskSpread / 2;

    // Realistic volume (0.1 to 5.0 units typically traded per tick)
    const volume = 0.1 + Math.random() * 4.9;

    return {
      price: safePrice,
      bid,
      ask,
      timestamp: now,
      volume,
    };
  }

  /**
   * Box-Muller transformation to generate standard normal random variable
   */
  private boxMullerRandom(): number {
    const u1 = Math.random();
    const u2 = Math.random();
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    return z;
  }

  setVolatility(vol: number): void {
    this.volatility = Math.max(0.001, Math.min(vol, 0.1));
  }

  getCurrentPrice(): number {
    return this.lastPrice;
  }

  reset(price: number): void {
    this.lastPrice = price;
    this.lastTimestamp = Date.now();
  }
}

/**
 * Generate candlestick data for chart display
 */
export interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export class CandleGenerator {
  private engine: PriceEngine;
  private accumulator: number[] = [];

  constructor(initialPrice: number) {
    this.engine = new PriceEngine(initialPrice);
  }

  /**
   * Generate candles from price ticks
   */
  generateCandle(tickCount: number = 12): Candle | null {
    if (this.accumulator.length === 0) {
      this.accumulator.push(this.engine.getCurrentPrice());
    }

    for (let i = 0; i < tickCount; i++) {
      const tick = this.engine.generateTick();
      this.accumulator.push(tick.price);
    }

    if (this.accumulator.length < 2) return null;

    const open = this.accumulator[0];
    const close = this.accumulator[this.accumulator.length - 1];
    const high = Math.max(...this.accumulator);
    const low = Math.min(...this.accumulator);
    const volume = Math.random() * 100 + 10; // Mock volume

    // Reset accumulator for next candle
    this.accumulator = [close];

    return {
      time: Date.now(),
      open,
      high,
      low,
      close,
      volume,
    };
  }
}
