/**
 * PNL (Profit & Loss) Calculation Utilities
 */

export interface Position {
  id: string;
  symbol: string;
  side: 'long' | 'short';
  entryPrice: number;
  currentPrice: number;
  size: number;
  leverage: number;
  unrealizedPnl: number;
  pnlPercent: number;
  openedAt: Date;
  closedAt?: Date;
  closingPrice?: number;
  realizedPnl?: number;
}

/**
 * Calculate unrealized PNL for a position
 */
export function calculateUnrealizedPnl(
  side: 'long' | 'short',
  entryPrice: number,
  currentPrice: number,
  size: number,
  leverage: number
): { pnl: number; pnlPercent: number } {
  let priceDifference: number;

  if (side === 'long') {
    priceDifference = currentPrice - entryPrice;
  } else {
    priceDifference = entryPrice - currentPrice;
  }

  const unrealizedPnl = priceDifference * size * leverage;
  const pnlPercent = (priceDifference / entryPrice) * 100 * leverage;

  return {
    pnl: Math.round(unrealizedPnl * 100) / 100,
    pnlPercent: Math.round(pnlPercent * 100) / 100,
  };
}

/**
 * Calculate realized PNL when closing a position
 */
export function calculateRealizedPnl(
  side: 'long' | 'short',
  entryPrice: number,
  closingPrice: number,
  size: number,
  leverage: number,
  entryFee: number = 0.001,
  exitFee: number = 0.001
): { pnl: number; pnlPercent: number; fees: number } {
  let priceDifference: number;

  if (side === 'long') {
    priceDifference = closingPrice - entryPrice;
  } else {
    priceDifference = entryPrice - closingPrice;
  }

  const totalCost = entryPrice * size;
  const fees = totalCost * (entryFee + exitFee);
  const grossPnl = priceDifference * size * leverage;
  const realizedPnl = grossPnl - fees;

  const pnlPercent = (priceDifference / entryPrice) * 100 * leverage;

  return {
    pnl: Math.round(realizedPnl * 100) / 100,
    pnlPercent: Math.round(pnlPercent * 100) / 100,
    fees: Math.round(fees * 100) / 100,
  };
}

/**
 * Calculate portfolio-wide metrics
 */
export function calculatePortfolioMetrics(
  positions: Position[],
  cashBalance: number
) {
  const totalUnrealizedPnl = positions.reduce(
    (sum, pos) => sum + pos.unrealizedPnl,
    0
  );

  const totalPortfolioValue = cashBalance + totalUnrealizedPnl;
  const totalPortfolioReturn =
    ((totalUnrealizedPnl / (totalPortfolioValue - totalUnrealizedPnl)) * 100) || 0;

  return {
    totalUnrealizedPnl: Math.round(totalUnrealizedPnl * 100) / 100,
    totalPortfolioValue: Math.round(totalPortfolioValue * 100) / 100,
    totalPortfolioReturn:
      Math.round(totalPortfolioReturn * 10000) / 10000,
    cashBalance: Math.round(cashBalance * 100) / 100,
  };
}

/**
 * Calculate liquidation price for a leveraged position
 */
export function calculateLiquidationPrice(
  side: 'long' | 'short',
  entryPrice: number,
  leverage: number,
  maintenanceMargin: number = 0.05
): number {
  if (side === 'long') {
    // Long liquidation: entry - (entry / leverage) * (1 - maintenance_margin)
    return (
      entryPrice -
      (entryPrice / leverage) * (1 - maintenanceMargin)
    );
  } else {
    // Short liquidation: entry + (entry / leverage) * (1 - maintenance_margin)
    return (
      entryPrice +
      (entryPrice / leverage) * (1 - maintenanceMargin)
    );
  }
}
