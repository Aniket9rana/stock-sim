import { useEffect, useRef, useCallback } from 'react';
import { useTradingStore, OrderBookEntry, RecentTrade } from '../store/tradingStore';
import { PriceEngine } from '../utils/priceEngine';
import { Position } from '../utils/pnlCalculator';

/**
 * Generate a synthetic order book around a given price
 * Reuses arrays to reduce GC pressure
 */
const bidBuffer: OrderBookEntry[] = Array.from({ length: 8 }, () => ({ price: 0, size: 0, total: 0 }));
const askBuffer: OrderBookEntry[] = Array.from({ length: 8 }, () => ({ price: 0, size: 0, total: 0 }));

function generateOrderBook(price: number): { bids: OrderBookEntry[]; asks: OrderBookEntry[] } {
  const tickSize = price * 0.0002;
  let bidTotal = 0;
  let askTotal = 0;

  for (let i = 0; i < 8; i++) {
    const bidPrice = price - tickSize * (i + 1);
    const bidSize = 0.2 + Math.random() * 2;
    bidTotal += bidPrice * bidSize;
    bidBuffer[i].price = bidPrice;
    bidBuffer[i].size = bidSize;
    bidBuffer[i].total = bidTotal;

    const askPrice = price + tickSize * (i + 1);
    const askSize = 0.2 + Math.random() * 2;
    askTotal += askPrice * askSize;
    askBuffer[i].price = askPrice;
    askBuffer[i].size = askSize;
    askBuffer[i].total = askTotal;
  }

  // Return new arrays from buffers (shallow copy) for React diffing
  return {
    bids: bidBuffer.map(b => ({ ...b })),
    asks: askBuffer.map(a => ({ ...a })),
  };
}

/**
 * Hook to simulate live market price updates using Brownian motion
 * Throttled to 1000ms (was 500ms) + order book updates every ~5 ticks
 */
export function useMarketTick(symbolPrice: number | undefined, tickInterval: number = 1000) {
  const engineRef = useRef<PriceEngine | null>(null);
  const tickCountRef = useRef(0);
  const updateMarketData = useTradingStore(s => s.updateMarketData);
  const selectedAsset = useTradingStore(s => s.selectedAsset);
  const addRecentTrade = useTradingStore(s => s.addRecentTrade);

  // Initialize or reset price engine when asset changes
  useEffect(() => {
    if (!symbolPrice) return;

    if (!engineRef.current) {
      engineRef.current = new PriceEngine(symbolPrice);
    } else {
      engineRef.current.reset(symbolPrice);
    }
    tickCountRef.current = 0;
  }, [symbolPrice]);

  // Generate price ticks
  useEffect(() => {
    if (!engineRef.current || !selectedAsset) return;

    const interval = setInterval(() => {
      const tick = engineRef.current!.generateTick();
      tickCountRef.current++;

      // Generate a recent trade less frequently (30% chance vs 40%)
      if (Math.random() > 0.7) {
        const trade: RecentTrade = {
          id: `trade-${Date.now()}`,
          price: tick.price,
          size: tick.volume > 1 ? Math.round(tick.volume * 100) / 100 : 0.1 + Math.random() * 2,
          timestamp: new Date(),
          side: Math.random() > 0.5 ? 'buy' : 'sell',
        };
        addRecentTrade(trade);
      }

      // Update order book every 5 ticks instead of ~3
      const orderBook = tickCountRef.current % 5 === 0 ? generateOrderBook(tick.price) : undefined;

      updateMarketData({
        currentPrice: tick.price,
        bid: tick.bid,
        ask: tick.ask,
        ...(orderBook ? { orderBook } : {}),
      });
    }, tickInterval);

    return () => clearInterval(interval);
  }, [selectedAsset, updateMarketData, tickInterval, addRecentTrade]);
}

/**
 * Hook to update position PNL in real-time
 * Uses individual selectors to minimize re-renders
 */
export function usePositionPnl() {
  const positions = useTradingStore(s => s.positions);
  const currentPrice = useTradingStore(s => s.currentPrice);
  const selectedAsset = useTradingStore(s => s.selectedAsset);

  const calculatePnl = useCallback(
    (position: Position) => {
      if (position.symbol !== selectedAsset?.symbol) {
        return position;
      }

      let priceDifference: number;
      if (position.side === 'long') {
        priceDifference = currentPrice - position.entryPrice;
      } else {
        priceDifference = position.entryPrice - currentPrice;
      }

      const unrealizedPnl = priceDifference * position.size * position.leverage;
      const pnlPercent = (priceDifference / position.entryPrice) * 100 * position.leverage;

      return {
        ...position,
        currentPrice,
        unrealizedPnl: Math.round(unrealizedPnl * 100) / 100,
        pnlPercent: Math.round(pnlPercent * 100) / 100,
      };
    },
    [currentPrice, selectedAsset]
  );

  return positions.map(calculatePnl);
}
