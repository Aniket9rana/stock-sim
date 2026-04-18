import { useMemo } from 'react';
import { useTradingStore } from '../../store/tradingStore';
import { Layers, Target } from 'lucide-react';

interface PriceLevelData {
  price: number;
  volume: number;
  intensity: number;
}

export default function VolumeProfile() {
  const selectedAsset = useTradingStore(s => s.selectedAsset);

  const profileData = useMemo(() => {
    if (!selectedAsset) return { levels: [], poc: 0, valueArea: { high: 0, low: 0 }, maxVolume: 0, totalVolume: 0 };

    const basePrice = selectedAsset.currentPrice;
    const numLevels = 24;
    const priceRange = (selectedAsset.high24h - selectedAsset.low24h) * 0.5;
    const startPrice = basePrice - priceRange / 2;

    const levels: PriceLevelData[] = [];
    let maxVolume = 0;

    for (let i = 0; i < numLevels; i++) {
      const price = startPrice + (i / numLevels) * priceRange;
      const distanceFromCurrent = Math.abs(price - basePrice) / (priceRange / 2);
      const volume = Math.max(
        1,
        (1 - distanceFromCurrent * 0.7) * (Math.random() * 0.5 + 0.75) * 1000000
      );
      levels.push({ price, volume, intensity: 0 });
      maxVolume = Math.max(maxVolume, volume);
    }

    levels.forEach((level) => { level.intensity = level.volume / maxVolume; });

    const pocLevel = levels.reduce((max, level) => level.volume > max.volume ? level : max);

    const totalVolume = levels.reduce((sum, level) => sum + level.volume, 0);
    let cumulativeVolume = 0;
    const valueAreaVolume = totalVolume * 0.7;
    const sortedByVolume = [...levels].sort((a, b) => b.volume - a.volume);

    let valueAreaLow = basePrice;
    let valueAreaHigh = basePrice;

    for (const level of sortedByVolume) {
      if (cumulativeVolume >= valueAreaVolume) break;
      cumulativeVolume += level.volume;
      valueAreaLow = Math.min(valueAreaLow, level.price);
      valueAreaHigh = Math.max(valueAreaHigh, level.price);
    }

    return {
      levels: levels.sort((a, b) => b.price - a.price),
      poc: pocLevel.price,
      valueArea: { high: valueAreaHigh, low: valueAreaLow },
      maxVolume,
      totalVolume,
    };
  }, [selectedAsset]);

  if (!selectedAsset) {
    return (
      <div className="h-full apple-widget flex items-center justify-center text-tx-3 text-[10px] font-medium">
        Select an asset
      </div>
    );
  }

  const getBarColor = (intensity: number): string => {
    if (intensity > 0.8) return 'rgba(255, 42, 85, 0.5)';
    if (intensity > 0.6) return 'rgba(245, 158, 11, 0.4)';
    if (intensity > 0.4) return 'rgba(245, 158, 11, 0.3)';
    if (intensity > 0.2) return 'rgba(74, 58, 255, 0.35)';
    return 'rgba(74, 58, 255, 0.18)';
  };

  return (
    <div className="flex flex-col h-full apple-widget p-3">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <Layers size={11} className="text-indigo" />
          <h3 className="text-[10px] font-display font-bold text-tx">Volume Profile</h3>
        </div>
        <span className="text-[8px] text-tx-3 font-medium">
          {profileData.levels.length} levels
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-between gap-0 min-h-0 overflow-hidden">
        {profileData.levels.map((level, idx) => {
          const isValueArea =
            level.price >= profileData.valueArea.low &&
            level.price <= profileData.valueArea.high;
          const isPOC = Math.abs(level.price - profileData.poc) < 50;

          return (
            <div
              key={idx}
              className="flex items-center gap-1 flex-1 min-h-0 group"
              title={`$${level.price.toFixed(2)}: ${(level.volume / 1e6).toFixed(1)}M`}
            >
              <span className={`text-[7px] font-mono w-10 shrink-0 text-right ${isPOC ? 'text-amber font-bold' : 'text-tx-3'}`}>
                {level.price >= 1000
                  ? `$${(level.price / 1000).toFixed(1)}k`
                  : `$${level.price.toFixed(0)}`}
              </span>
              <div className="flex-1 h-full flex items-center">
                <div
                  className="transition-all group-hover:opacity-100 rounded-sm"
                  style={{
                    width: `${Math.max(level.intensity * 100, 2)}%`,
                    height: '60%',
                    minHeight: '2px',
                    backgroundColor: getBarColor(level.intensity),
                    opacity: isValueArea ? 1 : 0.4,
                    outline: isPOC ? '1px solid #F59E0B' : 'none',
                    borderRadius: '2px',
                  }}
                />
              </div>
              <span className="text-[7px] font-mono w-8 text-right text-tx-4 opacity-0 group-hover:opacity-100 transition-opacity">
                {(level.volume / 1e6).toFixed(1)}M
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-2 pt-2 border-t border-hairline flex flex-wrap gap-x-2.5 gap-y-1 text-[8px] font-medium">
        <span className="text-amber font-bold flex items-center gap-0.5">
          <Target size={8} /> POC: ${profileData.poc.toFixed(2)}
        </span>
        <span className="text-cyan">VAH: ${profileData.valueArea.high.toFixed(0)}</span>
        <span className="text-crimson">VAL: ${profileData.valueArea.low.toFixed(0)}</span>
        <span className="text-tx-3 font-mono">{((profileData.totalVolume || 0) / 1e6).toFixed(1)}M vol</span>
      </div>
    </div>
  );
}
