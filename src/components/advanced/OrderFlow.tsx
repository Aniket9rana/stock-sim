import { useMemo, useState } from 'react';
import { useTradingStore } from '../../store/tradingStore';
import { ArrowLeftRight, Flame, TrendingUp, TrendingDown, Zap } from 'lucide-react';

interface FlowLevel {
  price: number;
  bidSize: number;
  askSize: number;
  totalSize: number;
  delta: number;          // bid - ask
  intensity: number;      // 0-1 normalized
  cumulativeDelta: number;
}

export default function OrderFlow() {
  const selectedAsset = useTradingStore(s => s.selectedAsset);
  const currentPrice = useTradingStore(s => s.currentPrice);
  const activeCategory = useTradingStore(s => s.activeCategory);
  const [viewMode, setViewMode] = useState<'delta' | 'heatmap'>('heatmap');

  const prefix = activeCategory === 'fx' ? '' : '$';

  const { levels, stats } = useMemo(() => {
    if (!selectedAsset) return { levels: [], stats: { totalBid: 0, totalAsk: 0, netDelta: 0, maxSize: 0, pressure: 50 } };

    const base = selectedAsset.currentPrice;
    const step = base * 0.003; // 0.3% price steps
    const numLevels = 16;
    const data: FlowLevel[] = [];
    let maxSize = 0;
    let cumulativeDelta = 0;
    let totalBid = 0;
    let totalAsk = 0;

    // Generate bid levels (below current price)
    for (let i = numLevels / 2 - 1; i >= 0; i--) {
      const price = base - (i + 1) * step;
      const distanceFactor = 1 - (i / (numLevels / 2)) * 0.6;
      const bidSize = (Math.random() * 80 + 20) * distanceFactor;
      const askSize = (Math.random() * 30 + 5) * distanceFactor * 0.4;
      const delta = bidSize - askSize;
      cumulativeDelta += delta;
      totalBid += bidSize;
      totalAsk += askSize;
      maxSize = Math.max(maxSize, bidSize, askSize);
      data.push({ price, bidSize, askSize, totalSize: bidSize + askSize, delta, intensity: 0, cumulativeDelta });
    }

    // Generate ask levels (above current price)
    for (let i = 0; i < numLevels / 2; i++) {
      const price = base + (i + 1) * step;
      const distanceFactor = 1 - (i / (numLevels / 2)) * 0.6;
      const bidSize = (Math.random() * 30 + 5) * distanceFactor * 0.4;
      const askSize = (Math.random() * 80 + 20) * distanceFactor;
      const delta = bidSize - askSize;
      cumulativeDelta += delta;
      totalBid += bidSize;
      totalAsk += askSize;
      maxSize = Math.max(maxSize, bidSize, askSize);
      data.push({ price, bidSize, askSize, totalSize: bidSize + askSize, delta, intensity: 0, cumulativeDelta });
    }

    // Normalize intensity
    data.forEach(d => {
      d.intensity = d.totalSize / (maxSize * 2);
    });

    const pressure = totalBid + totalAsk > 0 ? (totalBid / (totalBid + totalAsk)) * 100 : 50;

    return {
      levels: data,
      stats: { totalBid, totalAsk, netDelta: cumulativeDelta, maxSize, pressure }
    };
  }, [selectedAsset]);

  if (!selectedAsset) {
    return (
      <div className="h-full apple-widget flex items-center justify-center text-tx-3 text-[10px] font-medium">
        Select an asset
      </div>
    );
  }

  const getHeatColor = (size: number, isBid: boolean): string => {
    const norm = stats.maxSize > 0 ? size / stats.maxSize : 0;
    if (isBid) {
      if (norm > 0.8) return 'rgba(0, 240, 255, 0.45)';
      if (norm > 0.6) return 'rgba(0, 240, 255, 0.32)';
      if (norm > 0.4) return 'rgba(0, 240, 255, 0.22)';
      if (norm > 0.2) return 'rgba(0, 240, 255, 0.14)';
      return 'rgba(0, 240, 255, 0.07)';
    } else {
      if (norm > 0.8) return 'rgba(255, 42, 85, 0.45)';
      if (norm > 0.6) return 'rgba(255, 42, 85, 0.32)';
      if (norm > 0.4) return 'rgba(255, 42, 85, 0.22)';
      if (norm > 0.2) return 'rgba(255, 42, 85, 0.14)';
      return 'rgba(255, 42, 85, 0.07)';
    }
  };

  const getDeltaColor = (delta: number): string => {
    if (delta > 20) return 'text-cyan';
    if (delta > 0) return 'text-cyan/70';
    if (delta < -20) return 'text-crimson';
    if (delta < 0) return 'text-crimson/70';
    return 'text-tx-3';
  };

  const formatFlowPrice = (price: number): string => {
    if (price >= 10000) return price.toFixed(0);
    if (price >= 1000) return price.toFixed(1);
    if (price >= 1) return price.toFixed(2);
    return price.toFixed(4);
  };

  return (
    <div className="flex flex-col h-full apple-widget overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3.5 py-2.5 shrink-0">
        <div className="flex items-center gap-1.5">
          <ArrowLeftRight size={11} className="text-indigo" />
          <h3 className="text-[10px] font-display font-bold text-tx">Order Flow</h3>
        </div>

        <div className="flex items-center gap-2">
          {/* View mode toggle */}
          <div className="apple-segment !p-[2px]">
            <button
              onClick={() => setViewMode('heatmap')}
              className={`apple-segment-item !text-[8px] !py-[2px] !px-2 ${viewMode === 'heatmap' ? 'active' : ''}`}
            >
              <Flame size={8} className="inline mr-0.5" />
              Heat
            </button>
            <button
              onClick={() => setViewMode('delta')}
              className={`apple-segment-item !text-[8px] !py-[2px] !px-2 ${viewMode === 'delta' ? 'active' : ''}`}
            >
              <Zap size={8} className="inline mr-0.5" />
              Delta
            </button>
          </div>
        </div>
      </div>

      {/* Pressure Bar */}
      <div className="px-3.5 pb-2 shrink-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[9px] font-medium text-cyan flex items-center gap-1">
            <TrendingUp size={9} />
            Buyers {stats.pressure.toFixed(0)}%
          </span>
          <span className="text-[9px] font-medium text-crimson flex items-center gap-1">
            Sellers {(100 - stats.pressure).toFixed(0)}%
            <TrendingDown size={9} />
          </span>
        </div>
        <div className="w-full h-[6px] rounded-pill overflow-hidden bg-panel-2 flex">
          <div
            className="h-full bg-gradient-to-r from-cyan/40 to-cyan/70 rounded-l-pill transition-all duration-500"
            style={{ width: `${stats.pressure}%` }}
          />
          <div
            className="h-full bg-gradient-to-r from-crimson/70 to-crimson/40 rounded-r-pill transition-all duration-500"
            style={{ width: `${100 - stats.pressure}%` }}
          />
        </div>
      </div>

      {/* Column Headers */}
      <div className="grid grid-cols-[1fr_52px_auto_52px_1fr] gap-0 px-3.5 py-1 text-[8px] font-medium text-tx-3 border-t border-b border-hairline shrink-0">
        <span>Bid Vol</span>
        <span className="text-right">Size</span>
        <span className="text-center px-2">Price</span>
        <span className="text-left">Size</span>
        <span className="text-right">Ask Vol</span>
      </div>

      {/* Flow Levels */}
      <div className="flex-1 overflow-y-auto scrollbar-thin min-h-0">
        {levels.map((level, idx) => {
          const bidBarWidth = stats.maxSize > 0 ? (level.bidSize / stats.maxSize) * 100 : 0;
          const askBarWidth = stats.maxSize > 0 ? (level.askSize / stats.maxSize) * 100 : 0;

          return (
            <div
              key={idx}
              className={`grid grid-cols-[1fr_52px_auto_52px_1fr] gap-0 items-center px-3.5 py-[4px] group transition-all hover:bg-hover`}
            >
              {/* Bid bar (right-aligned, grows left) */}
              <div className="flex justify-end h-[18px] items-center">
                <div className="relative w-full h-full flex items-center justify-end">
                  <div
                    className="absolute right-0 top-0 bottom-0 rounded-l-sm transition-all duration-300 group-hover:brightness-125"
                    style={{
                      width: `${Math.max(bidBarWidth, 2)}%`,
                      background: viewMode === 'heatmap'
                        ? getHeatColor(level.bidSize, true)
                        : `linear-gradient(to left, rgba(0,240,255,0.25), rgba(0,240,255,${0.05 + bidBarWidth * 0.004}))`,
                    }}
                  />
                  <span className="relative z-10 text-[9px] font-mono text-cyan/80 pr-1 font-medium">
                    {level.bidSize > 1 ? level.bidSize.toFixed(0) : ''}
                  </span>
                </div>
              </div>

              {/* Bid size label */}
              <div className="text-right pr-1.5">
                <span className="text-[8px] font-mono text-tx-3">
                  {level.bidSize.toFixed(1)}
                </span>
              </div>

              {/* Price */}
              <div className="text-center px-1.5 min-w-[68px]">
                <span className={`text-[9px] font-mono font-bold ${
                  level.price < currentPrice ? 'text-cyan' : 'text-crimson'
                }`}>
                  {prefix}{formatFlowPrice(level.price)}
                </span>
                {viewMode === 'delta' && (
                  <div className={`text-[7px] font-mono ${getDeltaColor(level.delta)}`}>
                    {level.delta >= 0 ? '+' : ''}{level.delta.toFixed(0)}
                  </div>
                )}
              </div>

              {/* Ask size label */}
              <div className="text-left pl-1.5">
                <span className="text-[8px] font-mono text-tx-3">
                  {level.askSize.toFixed(1)}
                </span>
              </div>

              {/* Ask bar (left-aligned, grows right) */}
              <div className="flex justify-start h-[18px] items-center">
                <div className="relative w-full h-full flex items-center">
                  <div
                    className="absolute left-0 top-0 bottom-0 rounded-r-sm transition-all duration-300 group-hover:brightness-125"
                    style={{
                      width: `${Math.max(askBarWidth, 2)}%`,
                      background: viewMode === 'heatmap'
                        ? getHeatColor(level.askSize, false)
                        : `linear-gradient(to right, rgba(255,42,85,0.25), rgba(255,42,85,${0.05 + askBarWidth * 0.004}))`,
                    }}
                  />
                  <span className="relative z-10 text-[9px] font-mono text-crimson/80 pl-1 font-medium">
                    {level.askSize > 1 ? level.askSize.toFixed(0) : ''}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Stats */}
      <div className="px-3.5 py-2 border-t border-hairline shrink-0">
        <div className="grid grid-cols-3 text-[8px] font-medium">
          <div>
            <div className="text-tx-4 mb-[2px]">Total Bids</div>
            <div className="text-cyan font-mono font-bold text-[10px]">{stats.totalBid.toFixed(0)}</div>
          </div>
          <div className="text-center">
            <div className="text-tx-4 mb-[2px]">Net Delta</div>
            <div className={`font-mono font-bold text-[10px] ${stats.netDelta >= 0 ? 'text-cyan' : 'text-crimson'}`}>
              {stats.netDelta >= 0 ? '+' : ''}{stats.netDelta.toFixed(0)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-tx-4 mb-[2px]">Total Asks</div>
            <div className="text-crimson font-mono font-bold text-[10px]">{stats.totalAsk.toFixed(0)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
