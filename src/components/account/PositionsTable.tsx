import { Position, calculateLiquidationPrice } from '../../utils/pnlCalculator';
import { useTradingStore } from '../../store/tradingStore';
import { X } from 'lucide-react';

interface PositionsTableProps {
  positions: Position[];
}

export default function PositionsTable({ positions }: PositionsTableProps) {
  const currentPrice = useTradingStore(s => s.currentPrice);
  const closePosition = useTradingStore(s => s.closePosition);

  if (positions.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-tx-3">
        <div className="text-center">
          <div className="text-[11px] font-medium">No Open Positions</div>
          <div className="text-[9px] mt-1 text-tx-4">Execute a trade to open a position</div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-1.5">
      <table className="w-full text-[9px]">
        <thead>
          <tr>
            <th className="text-left px-2">Asset</th>
            <th className="text-left px-2">Side</th>
            <th className="text-right px-2">Entry</th>
            <th className="text-right px-2">Mark</th>
            <th className="text-right px-2">Size</th>
            <th className="text-right px-2">Lev</th>
            <th className="text-right px-2">Margin</th>
            <th className="text-right px-2">Liq Price</th>
            <th className="text-right px-2">P&L</th>
            <th className="text-right px-2">ROE%</th>
            <th className="text-center px-2"></th>
          </tr>
        </thead>
        <tbody>
          {positions.map((pos) => {
            const margin = (pos.entryPrice * pos.size) / pos.leverage;
            const liqPrice = calculateLiquidationPrice(pos.side, pos.entryPrice, pos.leverage);
            const roe = margin > 0 ? (pos.unrealizedPnl / margin) * 100 : 0;

            return (
              <tr key={pos.id} className="hover:bg-hover transition">
                <td className="px-2 py-1.5 font-bold text-tx">{pos.symbol}</td>
                <td className="px-2 py-1.5">
                  <span className={`text-[8px] font-bold px-1.5 py-[2px] rounded-pill ${pos.side === 'long' ? 'bg-cyan-dim text-cyan' : 'bg-crimson-dim text-crimson'}`}>
                    {pos.side === 'long' ? 'LONG' : 'SHORT'}
                  </span>
                </td>
                <td className="text-right px-2 py-1.5 font-mono text-tx-2">
                  ${pos.entryPrice.toFixed(2)}
                </td>
                <td className="text-right px-2 py-1.5 font-mono text-tx-2">
                  ${(pos.currentPrice || currentPrice).toFixed(2)}
                </td>
                <td className="text-right px-2 py-1.5 font-mono text-tx-2">
                  {pos.size.toFixed(4)}
                </td>
                <td className="text-right px-2 py-1.5">
                  <span className="text-[8px] font-bold text-indigo bg-indigo-dim px-1.5 py-[2px] rounded-pill font-mono">
                    {pos.leverage}×
                  </span>
                </td>
                <td className="text-right px-2 py-1.5 font-mono text-tx-3">
                  ${margin.toFixed(2)}
                </td>
                <td className="text-right px-2 py-1.5 font-mono text-crimson">
                  ${liqPrice.toFixed(2)}
                </td>
                <td
                  className={`text-right px-2 py-1.5 font-mono font-bold ${
                    pos.unrealizedPnl >= 0 ? 'text-cyan' : 'text-crimson'
                  }`}
                >
                  {pos.unrealizedPnl >= 0 ? '+' : ''}${pos.unrealizedPnl.toFixed(2)}
                </td>
                <td
                  className={`text-right px-2 py-1.5 font-mono font-bold ${
                    roe >= 0 ? 'text-cyan' : 'text-crimson'
                  }`}
                >
                  {roe >= 0 ? '+' : ''}{roe.toFixed(1)}%
                </td>
                <td className="text-center px-2 py-1.5">
                  <button
                    onClick={() => closePosition(pos.id, currentPrice)}
                    className="p-1 text-tx-3 hover:text-crimson hover:bg-crimson-dim rounded-sm transition-all"
                    title="Close position"
                  >
                    <X size={10} />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
