import { Order } from '../../store/tradingStore';
import { format } from 'date-fns';

interface OrderHistoryTableProps {
  orders: Order[];
}

export default function OrderHistoryTable({ orders }: OrderHistoryTableProps) {
  if (orders.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-tx-3">
        <div className="text-center">
          <div className="text-[11px] font-medium">No Orders</div>
          <div className="text-[9px] mt-1 text-tx-4">Your orders will appear here</div>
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
            <th className="text-left px-2">Type</th>
            <th className="text-right px-2">Size</th>
            <th className="text-right px-2">Price</th>
            <th className="text-right px-2">Lev</th>
            <th className="text-left px-2">Status</th>
            <th className="text-right px-2">Time</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-hover transition">
              <td className="px-2 py-1.5 font-bold text-tx">{order.symbol}</td>
              <td className="px-2 py-1.5">
                <span className={`text-[8px] font-bold px-1.5 py-[2px] rounded-pill ${order.side === 'buy' ? 'bg-cyan-dim text-cyan' : 'bg-crimson-dim text-crimson'}`}>
                  {order.side === 'buy' ? 'BUY' : 'SELL'}
                </span>
              </td>
              <td className="px-2 py-1.5 text-tx-2 font-medium text-[9px]">
                {order.type.charAt(0).toUpperCase() + order.type.slice(1)}
              </td>
              <td className="text-right px-2 py-1.5 font-mono text-tx-2">
                {order.size.toFixed(4)}
              </td>
              <td className="text-right px-2 py-1.5 font-mono text-tx-2">
                {order.limitPrice ? `$${order.limitPrice.toFixed(2)}` : 'Market'}
              </td>
              <td className="text-right px-2 py-1.5">
                <span className="text-[8px] font-bold text-indigo bg-indigo-dim px-1.5 py-[2px] rounded-pill font-mono">
                  {order.leverage}×
                </span>
              </td>
              <td className="px-2 py-1.5">
                <span
                  className={`px-2 py-[2px] text-[8px] font-bold rounded-pill ${
                    order.status === 'executed'
                      ? 'bg-cyan-dim text-cyan'
                      : order.status === 'pending'
                      ? 'bg-amber-dim text-amber'
                      : 'bg-crimson-dim text-crimson'
                  }`}
                >
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </td>
              <td className="text-right px-2 py-1.5 text-tx-3 font-mono">
                {format(order.timestamp, 'MMM dd, HH:mm')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
