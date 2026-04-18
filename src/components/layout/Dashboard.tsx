import { useEffect } from 'react';
import { useTradingStore } from '../../store/tradingStore';
import { INITIAL_ASSETS, INITIAL_ORDER_BOOK, INITIAL_TRADES } from '../../utils/mockData';
import TopNav from './TopNav';
import TickerTape from './TickerTape';
import LeftSidebar from './LeftSidebar';
import RightSidebar from './RightSidebar';
import CenterContent from './CenterContent';
import StatusBar from './StatusBar';

export default function Dashboard() {
  const updateMarketData = useTradingStore(s => s.updateMarketData);
  const setSelectedAsset = useTradingStore(s => s.setSelectedAsset);
  const activeCategory = useTradingStore(s => s.activeCategory);

  useEffect(() => {
    try {
      const firstAssetInCategory = INITIAL_ASSETS.find(a => a.category === activeCategory);
      if (firstAssetInCategory) {
        setSelectedAsset(firstAssetInCategory);
        updateMarketData({
          currentPrice: firstAssetInCategory.currentPrice,
          bid: firstAssetInCategory.currentPrice * 0.9999,
          ask: firstAssetInCategory.currentPrice * 1.0001,
          orderBook: INITIAL_ORDER_BOOK,
          recentTrades: INITIAL_TRADES,
        });
      }
    } catch (error) {
      console.error('Dashboard init error:', error);
    }
  }, [activeCategory]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="w-full h-screen bg-void text-tx overflow-hidden flex flex-col">
      {/* Top Navigation */}
      <TopNav />

      {/* Scrolling Ticker Tape */}
      <TickerTape />

      {/* Main Content Grid — Apple-style spacing */}
      <div className="flex flex-1 gap-2 p-2 overflow-hidden">
        {/* Left Sidebar */}
        <LeftSidebar assets={INITIAL_ASSETS.filter(a => a.category === activeCategory)} />

        {/* Center Content */}
        <CenterContent />

        {/* Right Sidebar */}
        <RightSidebar />
      </div>

      {/* Status Bar */}
      <StatusBar />
    </div>
  );
}
