import { useMemo } from 'react';
import { useTradingStore } from '../../store/tradingStore';
import { calculatePortfolioMetrics } from '../../utils/pnlCalculator';

interface MetricCard {
  label: string;
  value: string | number;
  trend?: 'up' | 'down' | 'neutral';
  unit?: string;
  icon?: string;
}

export default function AdvancedMetrics() {
  const selectedAsset = useTradingStore(s => s.selectedAsset);
  const positions = useTradingStore(s => s.positions);
  const cashBalance = useTradingStore(s => s.cashBalance);

  const portfolioMetrics = useMemo(() => {
    if (!selectedAsset) return { totalUnrealizedPnl: 0, pnlPercent: 0, exposure: 0, cash: 0 };
    const { totalUnrealizedPnl, totalPortfolioValue, totalPortfolioReturn } =
      calculatePortfolioMetrics(positions, cashBalance);
    const exposure = totalPortfolioValue > 0 ? ((totalPortfolioValue - cashBalance) / totalPortfolioValue) * 100 : 0;
    return { totalUnrealizedPnl, pnlPercent: totalPortfolioReturn, exposure, cash: cashBalance };
  }, [positions, cashBalance, selectedAsset]);

  const assetMetrics = useMemo(() => {
    if (!selectedAsset) return null;
    return {
      historicalVol: (Math.random() * 50 + 20).toFixed(2),
      ivRank: (Math.random() * 100).toFixed(0),
      ivPercentile: (Math.random() * 100).toFixed(0),
      delta: (Math.random() * 2 - 1).toFixed(3),
      gamma: (Math.random() * 0.1).toFixed(4),
      theta: (Math.random() * 0.5 - 0.25).toFixed(3),
      vega: (Math.random() * 50).toFixed(2),
      spyCorr: (Math.random() * 2 - 1).toFixed(3),
      nasdaqCorr: (Math.random() * 2 - 1).toFixed(3),
      sectorPerf: (Math.random() * 20 - 10).toFixed(2),
      sharpeRatio: (Math.random() * 3 - 0.5).toFixed(2),
      maxDrawdown: (Math.random() * 30 + 5).toFixed(1),
      riskScore: (Math.random() * 100).toFixed(0),
    };
  }, [selectedAsset?.symbol]); // eslint-disable-line react-hooks/exhaustive-deps

  const metrics = useMemo(() => {
    if (!selectedAsset || !assetMetrics) return [];
    return [
      {
        category: 'Portfolio',
        cards: [
          { label: 'Total P&L', value: (portfolioMetrics.totalUnrealizedPnl >= 0 ? '+' : '') + portfolioMetrics.totalUnrealizedPnl.toFixed(2), unit: 'USD', trend: portfolioMetrics.totalUnrealizedPnl >= 0 ? 'up' : 'down', icon: '◈' },
          { label: 'P&L %', value: (portfolioMetrics.pnlPercent >= 0 ? '+' : '') + portfolioMetrics.pnlPercent.toFixed(2), unit: '%', trend: portfolioMetrics.pnlPercent >= 0 ? 'up' : 'down', icon: '◆' },
          { label: 'Exposure', value: portfolioMetrics.exposure.toFixed(1), unit: '%', trend: 'neutral', icon: '◐' },
          { label: 'Cash', value: ((portfolioMetrics.cash ?? 0) / 1000).toFixed(1), unit: 'K', trend: 'neutral', icon: '$' },
        ],
      },
      {
        category: 'Volatility',
        cards: [
          { label: 'Hist Vol', value: assetMetrics.historicalVol, unit: '%', trend: 'neutral', icon: '~' },
          { label: 'IV Rank', value: assetMetrics.ivRank, unit: '%', trend: 'neutral', icon: '▎' },
          { label: 'IV Pctl', value: assetMetrics.ivPercentile, unit: '%', trend: 'neutral', icon: '▌' },
        ],
      },
      {
        category: 'Greeks',
        cards: [
          { label: 'Delta', value: assetMetrics.delta, trend: parseFloat(assetMetrics.delta) > 0 ? 'up' : 'down', icon: 'Δ' },
          { label: 'Gamma', value: assetMetrics.gamma, trend: 'neutral', icon: 'Γ' },
          { label: 'Theta', value: assetMetrics.theta, trend: parseFloat(assetMetrics.theta) > 0 ? 'up' : 'down', icon: 'Θ' },
          { label: 'Vega', value: assetMetrics.vega, trend: 'neutral', icon: 'ν' },
        ],
      },
      {
        category: 'Risk',
        cards: [
          { label: 'Sharpe', value: assetMetrics.sharpeRatio, trend: parseFloat(assetMetrics.sharpeRatio) > 1 ? 'up' : parseFloat(assetMetrics.sharpeRatio) < 0 ? 'down' : 'neutral', icon: 'S' },
          { label: 'Max DD', value: assetMetrics.maxDrawdown, unit: '%', trend: 'down', icon: '↓' },
          { label: 'Risk', value: assetMetrics.riskScore, unit: '/100', trend: parseInt(assetMetrics.riskScore) > 70 ? 'down' : 'up', icon: '⚠' },
        ],
      },
      {
        category: 'Correlation',
        cards: [
          { label: 'SPY', value: assetMetrics.spyCorr, trend: parseFloat(assetMetrics.spyCorr) > 0.5 ? 'up' : parseFloat(assetMetrics.spyCorr) < -0.5 ? 'down' : 'neutral', icon: '⊕' },
          { label: 'NASDAQ', value: assetMetrics.nasdaqCorr, trend: parseFloat(assetMetrics.nasdaqCorr) > 0.5 ? 'up' : parseFloat(assetMetrics.nasdaqCorr) < -0.5 ? 'down' : 'neutral', icon: '⊗' },
          { label: 'Sector', value: assetMetrics.sectorPerf, unit: '%', trend: parseFloat(assetMetrics.sectorPerf) > 0 ? 'up' : 'down', icon: '◉' },
        ],
      },
    ] as Array<{ category: string; cards: Array<{ label: string; value: string; unit?: string; trend: 'up' | 'down' | 'neutral'; icon: string }> }>;
  }, [selectedAsset, portfolioMetrics, assetMetrics]);

  if (!selectedAsset) {
    return <div className="text-center text-tx-3 py-3 text-[10px] font-medium">Select an asset to view metrics</div>;
  }

  return (
    <div className="flex gap-4 overflow-x-auto scrollbar-thin pb-1">
      {metrics.map((group) => (
        <div key={group.category} className="shrink-0">
          <h3 className="text-[9px] font-display font-bold text-tx-3 mb-1.5">{group.category}</h3>
          <div className="flex gap-1.5">
            {group.cards.map((card, idx) => (
              <MetricCardComponent key={idx} card={card} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function MetricCardComponent({ card }: { card: MetricCard }) {
  const getTrendColor = (trend?: string) => {
    switch (trend) {
      case 'up': return 'text-cyan';
      case 'down': return 'text-crimson';
      default: return 'text-indigo';
    }
  };

  return (
    <div className="apple-metric min-w-[80px]">
      <div className="flex items-start justify-between mb-1.5">
        <label className="text-[8px] text-tx-3 font-medium">{card.label}</label>
        <span className="text-[10px] opacity-40">{card.icon}</span>
      </div>
      <div className="flex items-baseline gap-0.5">
        <span className={`text-[11px] font-bold font-mono ${getTrendColor(card.trend)}`}>{card.value}</span>
        {card.unit && <span className="text-[8px] text-tx-3">{card.unit}</span>}
      </div>
    </div>
  );
}
