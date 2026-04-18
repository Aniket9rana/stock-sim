import { useState, useEffect } from 'react';
import { useTradingStore } from '../../store/tradingStore';
import { Wifi, Clock, Activity, Zap, Terminal } from 'lucide-react';

export default function StatusBar() {
  const selectedAsset = useTradingStore(s => s.selectedAsset);
  const currentPrice = useTradingStore(s => s.currentPrice);
  const positions = useTradingStore(s => s.positions);
  const orders = useTradingStore(s => s.orders);
  const [time, setTime] = useState(new Date());
  const [tickCount, setTickCount] = useState(0);
  const [latency, setLatency] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
      setLatency(Math.floor(Math.random() * 8 + 1));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (currentPrice > 0) setTickCount(c => c + 1);
  }, [currentPrice]);

  const getMarketSession = () => {
    const utcHour = time.getUTCHours();
    if (utcHour >= 0 && utcHour < 7) return { label: 'Asia', color: 'text-amber' };
    if (utcHour >= 7 && utcHour < 13) return { label: 'Europe', color: 'text-cyan' };
    if (utcHour >= 13 && utcHour < 21) return { label: 'US', color: 'text-indigo' };
    return { label: 'Asia', color: 'text-amber' };
  };

  const session = getMarketSession();
  const openPositions = positions.length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;

  return (
    <div className="flex items-center justify-between px-4 py-[5px] bg-panel/90 border-t border-hairline text-[9px] font-medium select-none shrink-0">
      {/* Left cluster */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-tx-3">
          <Terminal size={9} />
          <span>NexusPRO</span>
          <span className="text-tx-4 font-mono text-[8px]">v2.1</span>
        </div>

        <div className="flex items-center gap-1.5 text-tx-3">
          <div className="w-[5px] h-[5px] rounded-full bg-cyan shadow-glow-cyan animate-pulse" />
          <Wifi size={9} className="text-cyan" />
          <span className="text-cyan font-semibold">Connected</span>
          <span className="text-tx-4">·</span>
          <span className="font-mono">{latency}ms</span>
        </div>

        <div className="flex items-center gap-1 text-tx-3 font-mono text-[8px]">
          <Activity size={8} />
          <span>{tickCount.toLocaleString()} ticks</span>
        </div>
      </div>

      {/* Center */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-tx-3">
          <Zap size={9} className={session.color} />
          <span className={session.color + ' font-semibold'}>{session.label} Session</span>
        </div>

        {selectedAsset && (
          <div className="flex items-center gap-1 text-tx-3 font-mono text-[8px]">
            <span className="font-semibold text-tx-2">{selectedAsset.symbol}</span>
            <span className="text-tx-4">@</span>
            <span className="text-tx font-bold">${currentPrice > 0 ? currentPrice.toFixed(2) : '—'}</span>
          </div>
        )}
      </div>

      {/* Right cluster */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 font-mono text-[8px] text-tx-3">
          <span>Pos: <span className="text-cyan font-bold">{openPositions}</span></span>
          <span>Ord: <span className="text-amber font-bold">{pendingOrders}</span></span>
        </div>

        <div className="flex items-center gap-1.5 text-tx-3">
          <Clock size={9} />
          <span className="text-tx-2 font-mono text-[9px]">
            {time.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
}
