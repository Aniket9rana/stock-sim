import { useState, useMemo } from 'react';
import { useTradingStore } from '../../store/tradingStore';
import { calculateLiquidationPrice } from '../../utils/pnlCalculator';
import { ShieldCheck, Zap, AlertTriangle, DollarSign, Percent } from 'lucide-react';

export default function OrderEntry() {
  const selectedAsset = useTradingStore(s => s.selectedAsset);
  const currentPrice = useTradingStore(s => s.currentPrice);
  const executeOrder = useTradingStore(s => s.executeOrder);
  const setOrderParams = useTradingStore(s => s.setOrderParams);
  const leverage = useTradingStore(s => s.leverage);
  const orderSize = useTradingStore(s => s.orderSize);
  const limitPrice = useTradingStore(s => s.limitPrice);
  const orderType = useTradingStore(s => s.orderType);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');
  const [tpPrice, setTpPrice] = useState<number>(0);
  const [slPrice, setSlPrice] = useState<number>(0);

  const handleOrderTypeChange = (type: 'market' | 'limit' | 'stop-limit') => {
    setOrderParams({ orderType: type });
  };

  const handleExecuteOrder = (side: 'buy' | 'sell') => {
    const result = executeOrder(side);
    setMessageType(result.success ? 'success' : 'error');
    setMessage(result.message);
    setTimeout(() => setMessage(''), 3000);
  };

  const executionPrice = orderType === 'limit' ? limitPrice : currentPrice;
  const safeSize = isNaN(orderSize) ? 0 : orderSize;
  const safeLeverage = isNaN(leverage) || leverage <= 0 ? 1 : leverage;
  const notionalValue = executionPrice > 0 && safeSize > 0 ? executionPrice * safeSize : 0;
  const marginRequired = notionalValue / safeLeverage;
  const estimatedFee = notionalValue * 0.001;

  const liqLong = useMemo(() =>
    executionPrice > 0 ? calculateLiquidationPrice('long', executionPrice, safeLeverage) : 0,
    [executionPrice, safeLeverage]
  );
  const liqShort = useMemo(() =>
    executionPrice > 0 ? calculateLiquidationPrice('short', executionPrice, safeLeverage) : 0,
    [executionPrice, safeLeverage]
  );

  return (
    <div className="px-3.5 py-3 flex flex-col gap-2.5 overflow-y-auto scrollbar-thin">
      {/* Order Type — Apple Segment */}
      <div className="apple-segment">
        {(['market', 'limit', 'stop-limit'] as const).map((type) => (
          <button
            key={type}
            onClick={() => handleOrderTypeChange(type)}
            className={`apple-segment-item !text-[9px] ${orderType === type ? 'active' : ''}`}
          >
            {type === 'stop-limit' ? 'Stop' : type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Order Parameters */}
      <div className="space-y-2">
        {(orderType === 'limit' || orderType === 'stop-limit') && (
          <div>
            <label className="block text-[9px] text-tx-3 mb-1 font-medium">
              {orderType === 'stop-limit' ? 'Stop Price' : 'Limit Price'}
            </label>
            <input
              type="number"
              value={limitPrice}
              onChange={(e) => setOrderParams({ limitPrice: parseFloat(e.target.value) })}
              className="input-terminal text-[10px]"
              placeholder={`$${currentPrice.toFixed(2)}`}
            />
          </div>
        )}

        <div>
          <label className="block text-[9px] text-tx-3 mb-1 font-medium">Size</label>
          <input
            type="number"
            value={orderSize}
            onChange={(e) => setOrderParams({ orderSize: parseFloat(e.target.value) })}
            step="0.01"
            className="input-terminal text-[10px]"
            placeholder="0.01"
          />
        </div>

        {/* Quick size — Apple pill buttons */}
        <div className="flex gap-1">
          {[10, 25, 50, 75, 100].map(pct => (
            <button
              key={pct}
              className="flex-1 text-[8px] font-semibold py-[4px] text-tx-3 hover:text-tx-2 hover:bg-hover transition-all rounded-sm bg-glass border border-hairline"
            >
              {pct}%
            </button>
          ))}
        </div>

        {/* Leverage — Apple slider */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="text-[9px] text-tx-3 font-medium">Leverage</label>
            <span className="text-[10px] font-bold text-indigo font-mono bg-indigo-dim px-2 py-0.5 rounded-pill">{leverage}×</span>
          </div>
          <input
            type="range"
            min="1"
            max="100"
            value={leverage}
            onChange={(e) => setOrderParams({ leverage: parseInt(e.target.value) })}
            className="w-full"
          />
          <div className="flex justify-between text-[8px] text-tx-4 mt-[3px]">
            <span>1×</span>
            <span>25×</span>
            <span>50×</span>
            <span>100×</span>
          </div>
        </div>

        {/* TP / SL */}
        <div className="grid grid-cols-2 gap-1.5">
          <div>
            <label className="block text-[9px] text-tx-3 mb-1 font-medium">Take Profit</label>
            <input
              type="number"
              value={tpPrice || ''}
              onChange={(e) => setTpPrice(parseFloat(e.target.value) || 0)}
              className="input-terminal text-[10px]"
              placeholder="—"
            />
          </div>
          <div>
            <label className="block text-[9px] text-tx-3 mb-1 font-medium">Stop Loss</label>
            <input
              type="number"
              value={slPrice || ''}
              onChange={(e) => setSlPrice(parseFloat(e.target.value) || 0)}
              className="input-terminal text-[10px]"
              placeholder="—"
            />
          </div>
        </div>

        {/* Cost breakdown — Apple widget compact */}
        {marginRequired > 0 && (
          <div className="space-y-[4px] apple-metric !p-2.5 text-[9px]">
            <div className="flex items-center justify-between text-tx-3">
              <span className="flex items-center gap-1 font-medium"><DollarSign size={9} /> Notional</span>
              <span className="text-tx-2 font-mono">${notionalValue.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-tx-3">
              <span className="flex items-center gap-1 font-medium"><ShieldCheck size={9} className="text-indigo" /> Margin</span>
              <span className="text-tx font-mono font-bold">${marginRequired.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-tx-3">
              <span className="flex items-center gap-1 font-medium"><Percent size={9} /> Est. Fee</span>
              <span className="text-amber font-mono">${estimatedFee.toFixed(2)}</span>
            </div>
            <div className="apple-divider my-[3px]" />
            <div className="flex items-center justify-between text-tx-3">
              <span className="flex items-center gap-1 font-medium"><AlertTriangle size={9} className="text-crimson" /> Liq (Long)</span>
              <span className="text-crimson font-mono">${liqLong.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-tx-3">
              <span className="flex items-center gap-1 font-medium"><AlertTriangle size={9} className="text-crimson" /> Liq (Short)</span>
              <span className="text-crimson font-mono">${liqShort.toFixed(2)}</span>
            </div>
          </div>
        )}
      </div>

      {/* Message */}
      {message && (
        <div
          className={`px-3 py-2 text-[9px] font-medium animate-fade-in rounded-card ${
            messageType === 'success'
              ? 'bg-cyan-dim text-cyan'
              : 'bg-crimson-dim text-crimson'
          }`}
        >
          {message}
        </div>
      )}

      {/* Action Buttons — Apple gradient style */}
      <div className="flex gap-1.5 pt-0.5">
        <button
          onClick={() => handleExecuteOrder('buy')}
          disabled={!selectedAsset}
          className="flex-1 flex items-center justify-center gap-1.5 px-2 py-2 bg-gradient-to-b from-cyan/25 to-cyan/10 text-cyan font-bold text-[10px] font-medium rounded-btn border border-cyan/15 hover:from-cyan/35 hover:to-cyan/15 hover:shadow-glow-cyan active:scale-[0.98] transition-all disabled:opacity-20 disabled:cursor-not-allowed"
        >
          <Zap size={12} /> Buy / Long
        </button>
        <button
          onClick={() => handleExecuteOrder('sell')}
          disabled={!selectedAsset}
          className="flex-1 flex items-center justify-center gap-1.5 px-2 py-2 bg-gradient-to-b from-crimson/25 to-crimson/10 text-crimson font-bold text-[10px] font-medium rounded-btn border border-crimson/15 hover:from-crimson/35 hover:to-crimson/15 hover:shadow-glow-crimson active:scale-[0.98] transition-all disabled:opacity-20 disabled:cursor-not-allowed"
        >
          <Zap size={12} /> Sell / Short
        </button>
      </div>

      {!selectedAsset && (
        <div className="text-[9px] text-tx-3 text-center py-1 font-medium">
          Select an asset to trade
        </div>
      )}
    </div>
  );
}
