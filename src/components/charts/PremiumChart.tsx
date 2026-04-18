import { useEffect, useRef, useState } from 'react';
import {
  createChart,
  ColorType,
  IChartApi,
  ISeriesApi,
  UTCTimestamp,
} from 'lightweight-charts';
import { useTradingStore } from '../../store/tradingStore';
import { useMarketTick } from '../../hooks/useMarketTick';
import { formatPrice, formatVolume } from '../../utils/mockData';
import { BarChart3, Clock, Crosshair } from 'lucide-react';

interface CandleData {
  time: UTCTimestamp;
  open: number;
  high: number;
  low: number;
  close: number;
}

interface VolumeData {
  time: UTCTimestamp;
  value: number;
  color?: string;
}

const TIMEFRAMES = ['1m', '5m', '15m', '1h', '4h', '1d', '1w'] as const;
type Timeframe = (typeof TIMEFRAMES)[number];

const intervalMap: Record<Timeframe, number> = {
  '1m': 1, '5m': 5, '15m': 15, '1h': 60, '4h': 240, '1d': 1440, '1w': 10080,
};

function generateCandleData(
  basePrice: number,
  timeframe: Timeframe,
  candles: number = 120
): { candles: CandleData[]; volumes: VolumeData[] } {
  const data: CandleData[] = [];
  const volumes: VolumeData[] = [];
  let currentPrice = basePrice;

  const interval = intervalMap[timeframe];
  const now = Math.floor(Date.now() / 1000);

  for (let i = candles - 1; i >= 0; i--) {
    const time = (now - i * interval * 60) as UTCTimestamp;
    const volatility = 0.015;
    const open = currentPrice;
    const change = (Math.random() - 0.5) * volatility * currentPrice;
    const close = Math.max(open + change, currentPrice * 0.5);
    const high = Math.max(open, close) * (1 + Math.random() * 0.008);
    const low = Math.min(open, close) * (1 - Math.random() * 0.008);
    const volume = 1000000 + Math.random() * 5000000;

    data.push({ time, open, high, low, close });
    volumes.push({
      time,
      value: volume,
      color: close >= open ? 'rgba(0, 240, 255, 0.12)' : 'rgba(255, 42, 85, 0.12)',
    });

    currentPrice = close;
  }

  return { candles: data, volumes };
}

export default function PremiumChart() {
  const selectedAsset = useTradingStore(s => s.selectedAsset);
  const storePrice = useTradingStore(s => s.currentPrice);
  const activeCategory = useTradingStore(s => s.activeCategory);
  const [timeframe, setTimeframe] = useState<Timeframe>('1h');
  const [showVolume, setShowVolume] = useState(true);
  const [showCrosshair, setShowCrosshair] = useState(true);

  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<'Histogram'> | null>(null);
  const currentCandleRef = useRef<CandleData | null>(null);
  const currentCandleStartRef = useRef<number>(0);
  const initializedRef = useRef(false);

  useMarketTick(selectedAsset?.currentPrice, 500);

  const ohlc = currentCandleRef.current;

  // Initialize chart
  useEffect(() => {
    if (!chartContainerRef.current || !selectedAsset) return;

    if (chartRef.current) {
      chartRef.current.remove();
      chartRef.current = null;
      candleSeriesRef.current = null;
      volumeSeriesRef.current = null;
      initializedRef.current = false;
    }

    const container = chartContainerRef.current;

    const buildChart = (w: number, h: number) => {
      if (initializedRef.current) return;
      if (w === 0 || h === 0) return;
      initializedRef.current = true;

      const chart = createChart(container, {
        layout: {
          background: { type: ColorType.Solid, color: 'transparent' },
          textColor: '#52525A',
          fontSize: 9,
          fontFamily: '"Inter", -apple-system, sans-serif',
        },
        timeScale: {
          timeVisible: true,
          secondsVisible: false,
          borderColor: 'rgba(255,255,255,0.05)',
          barSpacing: 8,
        },
        rightPriceScale: {
          borderColor: 'rgba(255,255,255,0.05)',
          scaleMargins: { top: 0.05, bottom: 0.2 },
        },
        crosshair: {
          mode: showCrosshair ? 1 : 0,
          vertLine: { color: 'rgba(0, 240, 255, 0.15)', width: 1, style: 2 },
          horzLine: { color: 'rgba(0, 240, 255, 0.15)', width: 1, style: 2 },
        },
        width: w,
        height: h,
        grid: {
          horzLines: { color: 'rgba(255, 255, 255, 0.02)', visible: true },
          vertLines: { color: 'rgba(255, 255, 255, 0.015)', visible: true },
        },
      });

      const candleSeries = chart.addCandlestickSeries({
        upColor: '#00F0FF',
        downColor: '#FF2A55',
        borderUpColor: '#00F0FF',
        borderDownColor: '#FF2A55',
        wickUpColor: 'rgba(0, 240, 255, 0.5)',
        wickDownColor: 'rgba(255, 42, 85, 0.5)',
      });

      const volumeSeries = chart.addHistogramSeries({
        color: 'rgba(0, 240, 255, 0.12)',
        priceFormat: { type: 'volume' },
        priceScaleId: 'volume_scale',
      });
      chart.priceScale('volume_scale').applyOptions({
        scaleMargins: { top: 0.85, bottom: 0 },
      });

      const { candles: candleData, volumes: volumeData } = generateCandleData(
        selectedAsset.currentPrice,
        timeframe,
        120
      );

      candleSeries.setData(candleData);
      volumeSeries.setData(volumeData);

      const interval = intervalMap[timeframe] * 60;
      const now = Math.floor(Date.now() / 1000);
      const candleStart = Math.floor(now / interval) * interval;
      currentCandleStartRef.current = candleStart;
      currentCandleRef.current = {
        time: candleStart as UTCTimestamp,
        open: selectedAsset.currentPrice,
        high: selectedAsset.currentPrice,
        low: selectedAsset.currentPrice,
        close: selectedAsset.currentPrice,
      };

      chart.timeScale().fitContent();

      chartRef.current = chart;
      candleSeriesRef.current = candleSeries;
      volumeSeriesRef.current = volumeSeries;
    };

    buildChart(container.clientWidth, container.clientHeight);

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (!initializedRef.current) {
          buildChart(Math.floor(width), Math.floor(height));
        } else if (chartRef.current) {
          chartRef.current.applyOptions({
            width: Math.floor(width),
            height: Math.floor(height),
          });
        }
      }
    });

    observer.observe(container);

    return () => {
      observer.disconnect();
      if (chartRef.current) {
        chartRef.current.remove();
        chartRef.current = null;
        candleSeriesRef.current = null;
        volumeSeriesRef.current = null;
        initializedRef.current = false;
      }
    };
  }, [selectedAsset, timeframe]); // eslint-disable-line react-hooks/exhaustive-deps

  // Update live candle
  useEffect(() => {
    if (!candleSeriesRef.current || !storePrice || storePrice === 0) return;

    const interval = intervalMap[timeframe] * 60;
    const now = Math.floor(Date.now() / 1000);
    const candleStart = Math.floor(now / interval) * interval;

    if (candleStart !== currentCandleStartRef.current) {
      currentCandleStartRef.current = candleStart;
      currentCandleRef.current = {
        time: candleStart as UTCTimestamp,
        open: storePrice,
        high: storePrice,
        low: storePrice,
        close: storePrice,
      };
    } else if (currentCandleRef.current) {
      currentCandleRef.current = {
        ...currentCandleRef.current,
        high: Math.max(currentCandleRef.current.high, storePrice),
        low: Math.min(currentCandleRef.current.low, storePrice),
        close: storePrice,
      };
    }

    if (currentCandleRef.current) {
      try {
        candleSeriesRef.current.update(currentCandleRef.current);
      } catch {
        // Ignore
      }
    }
  }, [storePrice, timeframe]);

  useEffect(() => {
    if (!volumeSeriesRef.current) return;
    volumeSeriesRef.current.applyOptions({ visible: showVolume });
  }, [showVolume]);

  const priceChangeClass = (selectedAsset?.change24h || 0) >= 0 ? 'text-cyan' : 'text-crimson';
  const prefix = activeCategory === 'fx' ? '' : '$';

  return (
    <div className="h-full apple-widget flex flex-col overflow-hidden">
      {/* Header — Premium info bar */}
      <div className="flex items-center justify-between px-4 py-2.5 shrink-0">
        <div className="flex items-center gap-5">
          <div>
            <div className="flex items-center gap-2 mb-[2px]">
              <span className="text-[12px] text-tx font-display font-bold">
                {selectedAsset?.symbol || '—'}
              </span>
              <span className="text-[9px] text-tx-3 font-medium">
                {selectedAsset?.name || '—'}
              </span>
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-xl font-bold font-mono text-tx tracking-tight">
                {prefix}{storePrice ? formatPrice(storePrice) : (selectedAsset ? formatPrice(selectedAsset.currentPrice) : '—')}
              </span>
              <span className={`text-[10px] font-mono font-bold ${priceChangeClass}`}>
                {(selectedAsset?.change24h || 0) >= 0 ? '▲' : '▼'}{' '}
                {Math.abs(selectedAsset?.change24h || 0).toFixed(2)}%
              </span>
            </div>
          </div>

          {/* OHLC Data */}
          {ohlc && (
            <div className="flex items-center gap-3.5 text-[9px] text-tx-3 ml-1">
              <span className="font-medium">O <span className="text-tx-2 font-mono">{prefix}{formatPrice(ohlc.open)}</span></span>
              <span className="font-medium">H <span className="text-cyan font-mono">{prefix}{formatPrice(ohlc.high)}</span></span>
              <span className="font-medium">L <span className="text-crimson font-mono">{prefix}{formatPrice(ohlc.low)}</span></span>
              <span className="font-medium">C <span className="text-tx font-mono">{prefix}{formatPrice(ohlc.close)}</span></span>
            </div>
          )}
        </div>

        {/* Timeframe Selector — Apple Segment */}
        <div className="apple-segment">
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`apple-segment-item !text-[9px] !py-[3px] !px-2.5 font-mono ${
                timeframe === tf ? 'active' : ''
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Indicator Toggles */}
      <div className="flex items-center gap-3 px-4 py-[5px] border-t border-b border-hairline text-[9px] shrink-0">
        <label className="flex items-center gap-1.5 cursor-pointer text-tx-3 hover:text-tx-2 transition select-none font-medium">
          <input
            type="checkbox"
            checked={showVolume}
            onChange={(e) => setShowVolume(e.target.checked)}
            className="w-3 h-3 accent-cyan rounded"
          />
          <BarChart3 size={10} />
          Volume
        </label>
        <label className="flex items-center gap-1.5 cursor-pointer text-tx-3 hover:text-tx-2 transition select-none font-medium">
          <input
            type="checkbox"
            checked={showCrosshair}
            onChange={(e) => setShowCrosshair(e.target.checked)}
            className="w-3 h-3 accent-cyan rounded"
          />
          <Crosshair size={10} />
          Crosshair
        </label>
        <div className="flex-1" />
        <div className="flex items-center gap-3.5 text-tx-3 font-mono text-[9px]">
          <span>24H H: <span className="text-cyan">{prefix}{formatPrice(selectedAsset?.high24h || 0)}</span></span>
          <span>24H L: <span className="text-crimson">{prefix}{formatPrice(selectedAsset?.low24h || 0)}</span></span>
          <span>Vol: <span className="text-tx-2">{formatVolume(selectedAsset?.volume24h || 0)}</span></span>
        </div>
        <div className="flex items-center gap-1 text-tx-3">
          <Clock size={9} />
          <span className="font-mono">{new Date().toLocaleTimeString('en-US', { hour12: false })}</span>
        </div>
      </div>

      {/* Chart Container */}
      <div ref={chartContainerRef} className="flex-1 min-h-0 w-full" />

      {/* Footer Stats */}
      <div className="flex items-center gap-5 px-4 py-[5px] border-t border-hairline text-[9px] shrink-0 text-tx-3">
        <span className="font-medium">Spread: <span className="text-amber font-mono">{selectedAsset ? (selectedAsset.currentPrice * 0.0002).toFixed(2) : '—'}</span></span>
        <span className="font-medium">Mkt Cap: <span className="text-tx-2 font-mono">{selectedAsset?.marketCap ? `$${(selectedAsset.marketCap / 1e9).toFixed(0)}B` : '—'}</span></span>
        <div className="flex-1" />
        <span className="text-tx-4 text-[8px]">Lightweight Charts v4</span>
      </div>
    </div>
  );
}
