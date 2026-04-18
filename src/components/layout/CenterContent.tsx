import { useState } from 'react';
import PremiumChart from '../charts/PremiumChart';
import VolumeProfile from '../advanced/VolumeProfile';
import OrderFlow from '../advanced/OrderFlow';
import TradeHistory from '../charts/TradeHistory';
import AccountTabs from '../account/AccountTabs';
import AdvancedMetrics from '../advanced/AdvancedMetrics';
import { ChevronDown, ChevronUp, Activity, BarChart3 } from 'lucide-react';

export default function CenterContent() {
  const [showMetrics, setShowMetrics] = useState(true);

  return (
    <div className="flex-1 flex flex-col gap-2 overflow-hidden min-h-0">
      {/* Top: Chart + Side Panels */}
      <div className="flex gap-2 flex-1 min-h-0">
        {/* Main Chart Area (65%) */}
        <div className="flex-[0.65] min-w-0 h-full">
          <PremiumChart />
        </div>

        {/* Right Panel: Volume Profile & Order Flow (35%) */}
        <div className="flex flex-col gap-2 flex-[0.35] min-w-0 h-full">
          <div className="flex-1 min-h-0">
            <VolumeProfile />
          </div>
          <div className="flex-1 min-h-0">
            <OrderFlow />
          </div>
        </div>
      </div>

      {/* Toggle Bar */}
      <div className="flex gap-2 items-center px-1 shrink-0">
        <button
          onClick={() => setShowMetrics(!showMetrics)}
          className={`apple-btn text-[9px] ${showMetrics ? 'active' : ''}`}
        >
          <Activity size={10} />
          Metrics
          {showMetrics ? <ChevronUp size={10} /> : <ChevronDown size={10} />}
        </button>
        <div className="flex-1" />
        <div className="flex items-center gap-1.5 text-[9px] text-tx-3">
          <BarChart3 size={9} />
          <span className="font-medium">Multi-Panel Workspace</span>
        </div>
      </div>

      {/* Collapsible Metrics */}
      {showMetrics && (
        <div className="apple-widget-compact p-3 shrink-0 animate-scale-in">
          <AdvancedMetrics />
        </div>
      )}

      {/* Bottom: Trade History + Account Tabs */}
      <div className="flex gap-2 h-44 shrink-0">
        <div className="flex-[0.38] min-w-0 h-full">
          <TradeHistory />
        </div>
        <div className="flex-[0.62] min-w-0 h-full">
          <AccountTabs />
        </div>
      </div>
    </div>
  );
}
