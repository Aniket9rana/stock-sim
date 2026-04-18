import { Position } from '../../utils/pnlCalculator';
import { format } from 'date-fns';

interface ClosedPositionsTableProps {
  positions: Position[];
}

export default function ClosedPositionsTable({ positions }: ClosedPositionsTableProps) {
  if (positions.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-tx-3">
        <div className="text-center">
          <div className="text-[11px] font-medium">No Closed Positions</div>
          <div className="text-[9px] mt-1 text-tx-4">Your closed trades will appear here</div>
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
            <th className="text-right px-2">Exit</th>
            <th className="text-right px-2">Size</th>
            <th className="text-right px-2">Lev</th>
            <th className="text-right px-2">Realized PnL</th>
            <th className="text-right px-2">Closed</th>
          </tr>
        </thead>
        <tbody>
          {positions.map((pos) => (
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
                ${pos.closingPrice?.toFixed(2)}
              </td>
              <td className="text-right px-2 py-1.5 font-mono text-tx-2">
                {pos.size.toFixed(4)}
              </td>
              <td className="text-right px-2 py-1.5">
                <span className="text-[8px] font-bold text-indigo bg-indigo-dim px-1.5 py-[2px] rounded-pill font-mono">
                  {pos.leverage}×
                </span>
              </td>
              <td
                className={`text-right px-2 py-1.5 font-mono font-bold ${
                  (pos.realizedPnl || 0) >= 0 ? 'text-cyan' : 'text-crimson'
                }`}
              >
                {(pos.realizedPnl || 0) >= 0 ? '+' : ''}${(pos.realizedPnl || 0).toFixed(2)}
              </td>
              <td className="text-right px-2 py-1.5 text-tx-3 font-mono">
                {pos.closedAt ? format(pos.closedAt, 'MMM dd, HH:mm') : '-'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
