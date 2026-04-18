import { useTradingStore, type TradingState } from '../../store/tradingStore';
import { usePositionPnl } from '../../hooks/useMarketTick';
import PositionsTable from './PositionsTable';
import ClosedPositionsTable from './ClosedPositionsTable';
import OrderHistoryTable from './OrderHistoryTable';
import { Briefcase } from 'lucide-react';

export default function AccountTabs() {
  const tab = useTradingStore(s => s.tab);
  const setTab = useTradingStore(s => s.setTab);
  const orders = useTradingStore(s => s.orders);
  const closedPositions = useTradingStore(s => s.closedPositions);
  const livePnlPositions = usePositionPnl();

  const tabs: Array<{ id: TradingState['tab']; label: string; count?: number }> = [
    { id: 'positions', label: 'Positions', count: livePnlPositions.length },
    { id: 'closed-positions', label: 'Closed', count: closedPositions.length },
    { id: 'active-orders', label: 'Pending', count: orders.filter((o) => o.status === 'pending').length },
    { id: 'order-history', label: 'History', count: orders.length },
  ];

  return (
    <div className="h-full apple-widget flex flex-col overflow-hidden">
      {/* Tab Navigation — Apple style */}
      <div className="flex items-center px-3 pt-2.5 pb-0 overflow-x-auto shrink-0 gap-0.5">
        <Briefcase size={11} className="text-indigo mr-1.5" />
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-3 py-1.5 text-[9px] font-semibold whitespace-nowrap transition-all rounded-t-card ${
              tab === t.id
                ? 'text-tx bg-hover'
                : 'text-tx-3 hover:text-tx-2'
            }`}
          >
            {t.label}
            {t.count !== undefined && t.count > 0 && (
              <span className="ml-1.5 text-[8px] bg-panel-2 px-1.5 py-[1px] rounded-pill font-mono text-tx-2">
                {t.count}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="apple-divider mx-3" />

      {/* Tab Content */}
      <div className="flex-1 overflow-auto scrollbar-thin">
        {tab === 'positions' && <PositionsTable positions={livePnlPositions} />}
        {tab === 'closed-positions' && <ClosedPositionsTable positions={closedPositions} />}
        {tab === 'active-orders' && (
          <OrderHistoryTable orders={orders.filter((o) => o.status === 'pending')} />
        )}
        {tab === 'order-history' && <OrderHistoryTable orders={orders} />}
      </div>
    </div>
  );
}
