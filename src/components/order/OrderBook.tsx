import { useState } from 'react';
import { useTradingStore } from '../../store/tradingStore';
import { formatPrice } from '../../utils/mockData';
import { BookOpen } from 'lucide-react';

const AGGREGATION_LEVELS = ['0.01', '0.10', '1.00', '10.00'] as const;

export default function OrderBook() {
  const orderBook = useTradingStore(s => s.orderBook);
  const currentPrice = useTradingStore(s => s.currentPrice);
  const bid = useTradingStore(s => s.bid);
  const ask = useTradingStore(s => s.ask);
  const activeCategory = useTradingStore(s => s.activeCategory);
  const [aggregation, setAggregation] = useState('0.01');

  const spread = ask - bid;
  const spreadPct = bid > 0 ? ((spread / bid) * 100).toFixed(4) : '0.0000';
  const prefix = activeCategory === 'fx' ? '' : '$';

  const asks = [...orderBook.asks].reverse();
  const bids = orderBook.bids;

  const totalBidSize = bids.reduce((s, b) => s + b.size, 0);
  const totalAskSize = asks.reduce((s, a) => s + a.size, 0);
  const imbalance = totalBidSize + totalAskSize > 0
    ? ((totalBidSize - totalAskSize) / (totalBidSize + totalAskSize) * 100).toFixed(1)
    : '0.0';

  return (
    <div className="flex-1 px-3 pt-3 pb-2 overflow-y-auto flex flex-col min-h-0">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <BookOpen size={11} className="text-indigo" />
          <span className="text-[10px] font-display font-bold text-tx">Order Book</span>
        </div>
        <div className="text-[8px] text-tx-3 font-medium">
          Imbalance: <span className={parseFloat(imbalance) > 0 ? 'text-cyan' : 'text-crimson'}>{imbalance}%</span>
        </div>
      </div>

      {/* Aggregation — Apple segment */}
      <div className="apple-segment mb-2">
        {AGGREGATION_LEVELS.map(level => (
          <button
            key={level}
            onClick={() => setAggregation(level)}
            className={`apple-segment-item !text-[8px] !py-[2px] font-mono ${
              aggregation === level ? 'active' : ''
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      {/* Column Headers */}
      <div className="grid grid-cols-3 text-[8px] text-tx-3 font-medium px-1.5 mb-1">
        <span>Price</span>
        <span className="text-right">Size</span>
        <span className="text-right">Total</span>
      </div>

      {/* Asks */}
      <div className="space-y-[1px]">
        {asks.map((ask, i) => {
          const maxTotal = Math.max(...orderBook.asks.map((a) => a.total), 1);
          const depth = (ask.total / maxTotal) * 100;
          return (
            <div
              key={`ask-${i}`}
              className="grid grid-cols-3 text-[9px] px-1.5 py-[3px] cursor-pointer relative overflow-hidden hover:bg-crimson-dim/40 transition rounded-sm group"
            >
              <div
                className="absolute inset-y-0 right-0 bg-crimson/4 rounded-sm transition-all group-hover:bg-crimson/8"
                style={{ width: `${depth}%` }}
              />
              <span className="text-crimson font-mono relative z-10 font-medium">{prefix}{ask.price.toFixed(2)}</span>
              <span className="text-right font-mono relative z-10 text-tx-2">{ask.size.toFixed(3)}</span>
              <span className="text-right text-tx-3 font-mono relative z-10">{ask.total.toFixed(0)}</span>
            </div>
          );
        })}
      </div>

      {/* Spread / Current Price — Apple pill */}
      <div className="flex items-center justify-center my-2 gap-2">
        <div className="h-px flex-1 bg-hairline" />
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-pill bg-cyan-dim/50 border border-cyan/10 shadow-sm">
          <div className="live-dot" />
          <span className="text-[11px] font-bold text-tx font-mono">
            {prefix}{currentPrice > 0 ? formatPrice(currentPrice) : '—'}
          </span>
        </div>
        <div className="h-px flex-1 bg-hairline" />
      </div>

      {/* Spread info */}
      <div className="flex items-center justify-center gap-2 mb-1.5 text-[8px] font-medium text-tx-3">
        <span>Spread: <span className="text-amber font-mono">{spread > 0 ? spread.toFixed(2) : '—'}</span></span>
        {spread > 0 && <span className="text-tx-4 font-mono">({spreadPct}%)</span>}
      </div>

      {/* Bids */}
      <div className="space-y-[1px]">
        {bids.map((bid, i) => {
          const maxTotal = Math.max(...orderBook.bids.map((b) => b.total), 1);
          const depth = (bid.total / maxTotal) * 100;
          return (
            <div
              key={`bid-${i}`}
              className="grid grid-cols-3 text-[9px] px-1.5 py-[3px] cursor-pointer relative overflow-hidden hover:bg-cyan-dim/40 transition rounded-sm group"
            >
              <div
                className="absolute inset-y-0 right-0 bg-cyan/4 rounded-sm transition-all group-hover:bg-cyan/8"
                style={{ width: `${depth}%` }}
              />
              <span className="text-cyan font-mono relative z-10 font-medium">{prefix}{bid.price.toFixed(2)}</span>
              <span className="text-right font-mono relative z-10 text-tx-2">{bid.size.toFixed(3)}</span>
              <span className="text-right text-tx-3 font-mono relative z-10">{bid.total.toFixed(0)}</span>
            </div>
          );
        })}
      </div>

      {/* Depth summary */}
      <div className="flex items-center justify-between mt-2 pt-2 border-t border-hairline text-[8px] font-mono font-medium">
        <span className="text-cyan">Bids: {totalBidSize.toFixed(2)}</span>
        <span className="text-crimson">Asks: {totalAskSize.toFixed(2)}</span>
      </div>
    </div>
  );
}
