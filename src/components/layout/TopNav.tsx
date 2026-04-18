import { useTradingStore, type AssetCategory } from '../../store/tradingStore';
import { usePositionPnl } from '../../hooks/useMarketTick';
import { TrendingUp, BarChart3, Globe, CircleDollarSign, Shield, Activity } from 'lucide-react';

const CATEGORIES: { id: AssetCategory; label: string; icon: React.ReactNode }[] = [
  { id: 'crypto', label: 'Crypto', icon: <CircleDollarSign size={13} /> },
  { id: 'stock', label: 'Equities', icon: <BarChart3 size={13} /> },
  { id: 'fx', label: 'Forex', icon: <Globe size={13} /> },
];

export default function TopNav() {
  const cashBalance = useTradingStore(s => s.cashBalance);
  const activeCategory = useTradingStore(s => s.activeCategory);
  const setActiveCategory = useTradingStore(s => s.setActiveCategory);
  const orders = useTradingStore(s => s.orders);
  const livePositions = usePositionPnl();

  const totalMargin = livePositions.reduce(
    (sum, pos) => sum + (pos.entryPrice * pos.size) / pos.leverage,
    0
  );
  const totalUnrealizedPnl = livePositions.reduce(
    (sum, pos) => sum + pos.unrealizedPnl,
    0
  );
  const portfolioValue = cashBalance + totalMargin + totalUnrealizedPnl;
  const marginLevel = totalMargin > 0 ? ((cashBalance + totalUnrealizedPnl) / totalMargin) * 100 : 0;
  const executedOrders = orders.filter(o => o.status === 'executed').length;

  return (
    <div className="bg-panel/80 border-b border-hairline px-4 py-2 shrink-0">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-btn bg-gradient-to-br from-indigo to-[#6B5BFF] flex items-center justify-center shadow-glow-indigo">
            <TrendingUp size={16} className="text-white" />
          </div>
          <div>
            <h1 className="text-[13px] font-display font-bold tracking-tight text-tx leading-none">
              NEXUS<span className="text-cyan">PRO</span>
            </h1>
            <span className="text-[9px] text-tx-3 font-medium tracking-wide">Trading Terminal</span>
          </div>
        </div>

        {/* Asset Class Navigation — Apple Segment Control */}
        <div className="apple-segment">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`apple-segment-item flex items-center justify-center gap-1.5 ${
                activeCategory === cat.id ? 'active' : ''
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dense Portfolio Stats */}
        <div className="flex items-center gap-4">
          <StatBlock label="Equity" value={`$${portfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} />
          <Divider />
          <StatBlock label="Cash" value={`$${cashBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} />
          <Divider />
          <StatBlock
            label="Unrealized P&L"
            value={`${totalUnrealizedPnl >= 0 ? '+' : ''}$${totalUnrealizedPnl.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            color={totalUnrealizedPnl >= 0 ? 'text-cyan' : 'text-crimson'}
          />
          <Divider />
          <StatBlock
            label="Margin Level"
            value={marginLevel > 0 ? `${marginLevel.toFixed(1)}%` : '—'}
            icon={<Shield size={9} className="text-indigo" />}
          />
          <Divider />
          <StatBlock
            label="Trades"
            value={executedOrders.toString()}
            icon={<Activity size={9} className="text-tx-3" />}
          />

          <div className="ml-1 flex items-center gap-1.5 text-[10px] text-tx-3">
            <div className="live-dot" />
            <span className="text-cyan font-semibold">LIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatBlock({ label, value, color, icon }: { label: string; value: string; color?: string; icon?: React.ReactNode }) {
  return (
    <div className="text-right">
      <div className="flex items-center gap-1 justify-end text-[9px] text-tx-3 font-medium mb-[2px]">
        {icon}
        {label}
      </div>
      <div className={`text-[11px] font-mono font-bold tracking-tight ${color || 'text-tx'}`}>{value}</div>
    </div>
  );
}

function Divider() {
  return <div className="w-px h-7 bg-hairline" />;
}
