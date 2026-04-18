import { useState, useMemo } from 'react';
import { useTradingStore } from '../../store/tradingStore';
import { Asset, ASSET_ICONS, formatPrice, formatVolume } from '../../utils/mockData';
import { Search, Star, TrendingUp, TrendingDown } from 'lucide-react';

interface LeftSidebarProps {
  assets: Asset[];
}

type SortField = 'symbol' | 'price' | 'change' | 'volume';

export default function LeftSidebar({ assets }: LeftSidebarProps) {
  const selectedAsset = useTradingStore(s => s.selectedAsset);
  const setSelectedAsset = useTradingStore(s => s.setSelectedAsset);
  const activeCategory = useTradingStore(s => s.activeCategory);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>('volume');
  const [sortAsc, setSortAsc] = useState(false);

  const categoryLabels: Record<string, string> = {
    crypto: 'Cryptocurrency',
    stock: 'Equities',
    fx: 'Forex Pairs',
  };

  const filtered = useMemo(() => {
    let list = assets.filter(
      (a) =>
        a.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    list.sort((a, b) => {
      let diff = 0;
      switch (sortField) {
        case 'symbol': diff = a.symbol.localeCompare(b.symbol); break;
        case 'price': diff = a.currentPrice - b.currentPrice; break;
        case 'change': diff = a.change24h - b.change24h; break;
        case 'volume': diff = a.volume24h - b.volume24h; break;
      }
      return sortAsc ? diff : -diff;
    });

    return list;
  }, [assets, searchTerm, sortField, sortAsc]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) setSortAsc(!sortAsc);
    else { setSortField(field); setSortAsc(false); }
  };

  const gainers = assets.filter(a => a.change24h > 0).length;
  const losers = assets.filter(a => a.change24h < 0).length;
  const avgChange = assets.length > 0 ? assets.reduce((sum, a) => sum + a.change24h, 0) / assets.length : 0;

  return (
    <div className="w-[230px] shrink-0 apple-widget flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-3.5 pt-3 pb-2">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-[11px] font-display font-bold text-tx">
            {categoryLabels[activeCategory]}
          </h2>
          <span className="text-[9px] text-tx-3 font-medium">{filtered.length} assets</span>
        </div>

        {/* Mini market summary — Apple-style pills */}
        <div className="flex items-center gap-1.5 mb-2.5">
          <span className="text-[9px] font-medium px-2 py-0.5 rounded-pill bg-cyan-dim text-cyan">{gainers}↑</span>
          <span className="text-[9px] font-medium px-2 py-0.5 rounded-pill bg-crimson-dim text-crimson">{losers}↓</span>
          <span className={`text-[9px] font-medium px-2 py-0.5 rounded-pill ${avgChange >= 0 ? 'bg-cyan-dim text-cyan' : 'bg-crimson-dim text-crimson'}`}>
            Avg {avgChange >= 0 ? '+' : ''}{avgChange.toFixed(2)}%
          </span>
        </div>

        {/* Search — Apple-rounded */}
        <div className="relative">
          <Search size={12} className="absolute left-3 top-[7px] text-tx-3" />
          <input
            type="text"
            placeholder="Search assets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-terminal pl-8 pr-3 py-[6px] text-[10px]"
          />
        </div>

        {/* Sort controls — Apple segment style */}
        <div className="apple-segment mt-2">
          {([
            { field: 'symbol' as SortField, label: 'Name' },
            { field: 'price' as SortField, label: 'Price' },
            { field: 'change' as SortField, label: 'Chg%' },
            { field: 'volume' as SortField, label: 'Vol' },
          ]).map(s => (
            <button
              key={s.field}
              onClick={() => toggleSort(s.field)}
              className={`apple-segment-item !text-[8px] !py-[3px] ${
                sortField === s.field ? 'active' : ''
              }`}
            >
              {s.label}{sortField === s.field ? (sortAsc ? '↑' : '↓') : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Apple divider */}
      <div className="apple-divider mx-3" />

      {/* Watchlist */}
      <div className="flex-1 overflow-y-auto scrollbar-thin py-1">
        {filtered.map((asset) => {
          const isSelected = selectedAsset?.symbol === asset.symbol;
          const isPositive = asset.change24h >= 0;
          const icon = ASSET_ICONS[asset.symbol] || asset.symbol.charAt(0);
          const spread = ((asset.high24h - asset.low24h) / asset.currentPrice * 100).toFixed(2);

          return (
            <div
              key={asset.symbol}
              onClick={() => setSelectedAsset(asset)}
              className={`group mx-2 mb-0.5 px-2.5 py-2 cursor-pointer transition-all rounded-card ${
                isSelected
                  ? 'bg-cyan-dim/60 shadow-sm'
                  : 'hover:bg-hover'
              }`}
            >
              <div className="flex items-center justify-between mb-[3px]">
                <div className="flex items-center gap-2 min-w-0">
                  {icon.length <= 2 ? (
                    <span className="text-[12px] w-6 h-6 flex items-center justify-center rounded-sm bg-glass border border-hairline shrink-0 opacity-80">{icon}</span>
                  ) : (
                    <span className="text-[8px] font-mono font-bold px-1 h-6 flex items-center justify-center rounded-sm bg-glass border border-hairline shrink-0 text-tx-2 whitespace-nowrap">{icon}</span>
                  )}
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold text-tx leading-none">{asset.symbol}</div>
                    <div className="text-[8px] text-tx-3 truncate leading-tight mt-[1px]">{asset.name}</div>
                  </div>
                </div>
                <Star size={10} className="text-tx-4 opacity-0 group-hover:opacity-40 transition-opacity shrink-0" />
              </div>

              <div className="flex items-end justify-between">
                <span className="text-[10px] font-mono font-bold text-tx">
                  {activeCategory === 'fx' ? '' : '$'}{formatPrice(asset.currentPrice)}
                </span>
                <div className={`flex items-center gap-0.5 text-[9px] font-mono font-bold ${
                  isPositive ? 'text-cyan' : 'text-crimson'
                }`}>
                  {isPositive ? <TrendingUp size={9} /> : <TrendingDown size={9} />}
                  {isPositive ? '+' : ''}{asset.change24h.toFixed(2)}%
                </div>
              </div>

              {/* Dense data row */}
              <div className="flex items-center justify-between mt-[3px] text-[8px] text-tx-3">
                <span>Vol: {formatVolume(asset.volume24h)}</span>
                <span>Range: {spread}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
