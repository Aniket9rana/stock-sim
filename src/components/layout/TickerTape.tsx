import { useMemo } from 'react';
import { INITIAL_ASSETS } from '../../utils/mockData';

export default function TickerTape() {
  // Only show top 25 assets + 1 duplicate set for seamless scrolling
  const items = useMemo(() => {
    const top = INITIAL_ASSETS.slice(0, 25);
    return [...top, ...top];
  }, []);

  return (
    <div className="w-full overflow-hidden bg-panel/50 border-b border-hairline select-none shrink-0">
      <div className="ticker-scroll flex items-center whitespace-nowrap py-[4px]">
        {items.map((asset, i) => {
          const isPositive = asset.change24h >= 0;
          return (
            <div
              key={`${asset.symbol}-${i}`}
              className="inline-flex items-center gap-1.5 px-3.5 text-[9px] border-r border-hairline"
            >
              <span className="text-tx-2 font-semibold">{asset.symbol}</span>
              <span className="text-tx font-mono">
                {asset.category === 'fx' ? '' : '$'}{asset.currentPrice >= 1000 
                  ? asset.currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) 
                  : asset.currentPrice.toFixed(asset.currentPrice < 1 ? 4 : 2)}
              </span>
              <span className={`font-bold ${isPositive ? 'text-cyan' : 'text-crimson'}`}>
                {isPositive ? '▲' : '▼'}
                {isPositive ? '+' : ''}{asset.change24h.toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
