import { create } from 'zustand';
import { Asset } from '../utils/mockData';
import { Position } from '../utils/pnlCalculator';

export type AssetCategory = 'crypto' | 'stock' | 'fx';

export interface OrderBookEntry {
  price: number;
  size: number;
  total: number;
}

export interface RecentTrade {
  id: string;
  price: number;
  size: number;
  timestamp: Date;
  side: 'buy' | 'sell';
}

export interface Order {
  id: string;
  symbol: string;
  type: 'limit' | 'market' | 'stop-limit';
  side: 'buy' | 'sell';
  size: number;
  limitPrice?: number;
  stopPrice?: number;
  leverage: number;
  timestamp: Date;
  status: 'pending' | 'executed' | 'cancelled';
}

export interface TradingState {
  // Market Data
  assets: Asset[];
  selectedAsset: Asset | null;
  currentPrice: number;
  bid: number;
  ask: number;
  orderBook: { bids: OrderBookEntry[]; asks: OrderBookEntry[] };
  recentTrades: RecentTrade[];

  // Navigation
  activeCategory: AssetCategory;

  // Account Data
  cashBalance: number;
  positions: Position[];
  orders: Order[];
  closedPositions: Position[];

  // UI State
  orderType: 'limit' | 'stop-limit' | 'market';
  limitPrice: number;
  stopPrice: number;
  orderSize: number;
  leverage: number;
  selectedTimeframe: string;
  tab: 'positions' | 'closed-positions' | 'active-orders' | 'order-history';

  // Actions
  setActiveCategory: (category: AssetCategory) => void;
  setSelectedAsset: (asset: Asset | null) => void;
  updateMarketData: (data: {
    currentPrice?: number;
    bid?: number;
    ask?: number;
    orderBook?: { bids: OrderBookEntry[]; asks: OrderBookEntry[] };
    recentTrades?: RecentTrade[];
  }) => void;
  setOrderParams: (params: {
    orderType?: 'limit' | 'stop-limit' | 'market';
    limitPrice?: number;
    stopPrice?: number;
    orderSize?: number;
    leverage?: number;
  }) => void;
  executeOrder: (
    side: 'buy' | 'sell'
  ) => { success: boolean; message: string };
  closePosition: (positionId: string, exitPrice: number) => void;
  setTab: (tab: TradingState['tab']) => void;
  setTimeframe: (timeframe: string) => void;
  addRecentTrade: (trade: RecentTrade) => void;
}

export const useTradingStore = create<TradingState>((set, get) => ({
  // Initial State
  assets: [],
  selectedAsset: null,
  currentPrice: 0,
  bid: 0,
  ask: 0,
  orderBook: { bids: [], asks: [] },
  recentTrades: [],
  activeCategory: 'crypto',
  cashBalance: 100000,
  positions: [],
  orders: [],
  closedPositions: [],
  orderType: 'market',
  limitPrice: 0,
  stopPrice: 0,
  orderSize: 0.1,
  leverage: 1,
  selectedTimeframe: '1h',
  tab: 'positions',

  // Actions
  setActiveCategory: (category) => set({ activeCategory: category }),

  setSelectedAsset: (asset) =>
    set({
      selectedAsset: asset,
      currentPrice: asset?.currentPrice || 0,
      limitPrice: asset?.currentPrice || 0,
      stopPrice: asset?.currentPrice || 0,
    }),

  updateMarketData: (data) =>
    set((state) => ({
      currentPrice: data.currentPrice ?? state.currentPrice,
      bid: data.bid ?? state.bid,
      ask: data.ask ?? state.ask,
      orderBook: data.orderBook ?? state.orderBook,
      recentTrades: data.recentTrades
        ? [...data.recentTrades, ...state.recentTrades].slice(0, 20)
        : state.recentTrades,
    })),

  setOrderParams: (params) =>
    set({
      orderType: params.orderType ?? get().orderType,
      limitPrice: params.limitPrice ?? get().limitPrice,
      stopPrice: params.stopPrice ?? get().stopPrice,
      orderSize: params.orderSize ?? get().orderSize,
      leverage: params.leverage ?? get().leverage,
    }),

  executeOrder: (side) => {
    const state = get();
    const {
      selectedAsset,
      currentPrice,
      orderSize,
      leverage,
      cashBalance,
      orderType,
      limitPrice,
    } = state;

    if (!selectedAsset) {
      return { success: false, message: 'No asset selected' };
    }

    if (orderSize <= 0) {
      return { success: false, message: 'Invalid order size' };
    }

    const executionPrice =
      orderType === 'limit' ? limitPrice : currentPrice;
    const orderCost = executionPrice * orderSize;
    const marginRequired = orderCost / leverage;

    if (marginRequired > cashBalance) {
      return {
        success: false,
        message: `Insufficient balance. Required: $${marginRequired.toFixed(2)}, Available: $${cashBalance.toFixed(2)}`,
      };
    }

    const positionId = `pos-${Date.now()}`;
    const newPosition: Position = {
      id: positionId,
      symbol: selectedAsset.symbol,
      side: side === 'buy' ? 'long' : 'short',
      entryPrice: executionPrice,
      currentPrice: executionPrice,
      size: orderSize,
      leverage,
      unrealizedPnl: 0,
      pnlPercent: 0,
      openedAt: new Date(),
    };

    set((s) => ({
      positions: [...s.positions, newPosition],
      cashBalance: s.cashBalance - marginRequired,
      orders: [
        ...s.orders,
        {
          id: `order-${Date.now()}`,
          symbol: selectedAsset.symbol,
          type: orderType,
          side,
          size: orderSize,
          limitPrice,
          leverage,
          timestamp: new Date(),
          status: 'executed' as const,
        },
      ],
    }));

    return {
      success: true,
      message: `${side.toUpperCase()} ${orderSize} ${selectedAsset.symbol} @ $${executionPrice.toFixed(2)} ${leverage}x`,
    };
  },

  closePosition: (positionId, exitPrice) => {
    set((state) => {
      const position = state.positions.find((p) => p.id === positionId);
      if (!position) return state;

      let priceDifference: number;
      if (position.side === 'long') {
        priceDifference = exitPrice - position.entryPrice;
      } else {
        priceDifference = position.entryPrice - exitPrice;
      }

      const realizedPnl = priceDifference * position.size * position.leverage;
      const marginReturned = (position.entryPrice * position.size) / position.leverage;

      const closedPosition: Position = {
        ...position,
        closedAt: new Date(),
        closingPrice: exitPrice,
        realizedPnl,
      };

      return {
        positions: state.positions.filter((p) => p.id !== positionId),
        closedPositions: [closedPosition, ...state.closedPositions],
        cashBalance: state.cashBalance + marginReturned + realizedPnl,
      };
    });
  },

  setTab: (tab) => set({ tab }),

  setTimeframe: (timeframe) => set({ selectedTimeframe: timeframe }),

  addRecentTrade: (trade) =>
    set((state) => ({
      recentTrades: [trade, ...state.recentTrades].slice(0, 20),
    })),
}));
