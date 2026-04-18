import OrderBook from '../order/OrderBook';
import OrderEntry from '../order/OrderEntry';

export default function RightSidebar() {
  return (
    <div className="w-64 shrink-0 apple-widget flex flex-col overflow-hidden">
      {/* Order Book */}
      <OrderBook />

      {/* Apple-style Divider */}
      <div className="apple-divider mx-3" />

      {/* Order Entry */}
      <OrderEntry />
    </div>
  );
}
