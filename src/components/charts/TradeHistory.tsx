import { useTradingStore } from '../../store/tradingStore';
import { format } from 'date-fns';
import { Activity } from 'lucide-react';

export default function TradeHistory() {
  const recentTrades = useTradingStore(s => s.recentTrades);
  const activeCategory = useTradingStore(s => s.activeCategory);

  const prefix = activeCategory === 'fx' ? '' : '$';

  const totalBuyVol = recentTrades.filter(t => t.side === 'buy').reduce((s, t) => s + t.size, 0);
  const totalSellVol = recentTrades.filter(t => t.side === 'sell').reduce((s, t) => s + t.size, 0);
  const buyRatio = totalBuyVol + totalSellVol > 0 ? (totalBuyVol / (totalBuyVol + totalSellVol)) * 100 : 50;

  return (
    <div className="h-full apple-widget flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2.5 shrink-0">
        <div className="flex items-center gap-1.5">
          <Activity size={11} className="text-indigo" />
          <span className="text-[10px] font-display font-bold text-tx">Recent Trades</span>
          <span className="text-[9px] text-tx-3 font-mono">{recentTrades.length}</span>
        </div>
        {/* Buy/Sell pressure bar */}
        <div className="flex items-center gap-1.5">
          <span className="text-[8px] font-mono text-cyan font-bold">{buyRatio.toFixed(0)}%</span>
          <div className="w-16 h-[4px] bg-panel-2 rounded-pill overflow-hidden">
            <div className="h-full bg-gradient-to-r from-cyan to-cyan/60 rounded-pill transition-all" style={{ width: `${buyRatio}%` }} />
          </div>
          <span className="text-[8px] font-mono text-crimson font-bold">{(100 - buyRatio).toFixed(0)}%</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin">
        <table className="w-full text-[9px]">
          <thead>
            <tr>
              <th className="text-left px-3 py-1.5">Price</th>
              <th className="text-right px-3 py-1.5">Size</th>
              <th className="text-right px-3 py-1.5">Value</th>
              <th className="text-right px-3 py-1.5">Time</th>
            </tr>
          </thead>
          <tbody>
            {recentTrades.slice(0, 15).map((trade) => (
              <tr
                key={trade.id}
                className={`hover:bg-hover transition ${
                  trade.side === 'buy' ? 'text-cyan' : 'text-crimson'
                }`}
              >
                <td className="px-3 py-[4px] font-mono font-medium">
                  {prefix}{trade.price.toFixed(2)}
                </td>
                <td className="text-right px-3 py-[4px] font-mono text-tx-2">
                  {trade.size.toFixed(3)}
                </td>
                <td className="text-right px-3 py-[4px] font-mono text-tx-3">
                  {prefix}{(trade.price * trade.size).toFixed(0)}
                </td>
                <td className="text-right px-3 py-[4px] text-tx-3 font-mono">
                  {format(trade.timestamp, 'HH:mm:ss')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
