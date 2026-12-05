import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Cloud,
  Command,
  DollarSign,
  Download,
  Pause,
  Play,
  Search,
  Server,
  ShieldCheck,
  Zap,
  X,
} from 'lucide-react';

const TIMEFRAMES = {
  '15m': { label: '15m', multiplier: 1, baseThroughput: 52400, baseLatency: 14.2, baseBurn: 48920 },
  '1h': { label: '1h', multiplier: 1.06, baseThroughput: 55100, baseLatency: 15.8, baseBurn: 49310 },
  '24h': { label: '24h', multiplier: 0.94, baseThroughput: 49200, baseLatency: 13.4, baseBurn: 47650 },
  '7d': { label: '7d', multiplier: 1.12, baseThroughput: 58300, baseLatency: 16.1, baseBurn: 51240 },
};

const INITIAL_SERIES = Array.from({ length: 24 }, (_, idx) => {
  const hour = String((idx + 1) % 24).padStart(2, '0');
  return {
    id: idx,
    time: `13:${hour}`,
    throughput: Math.round(48000 + Math.sin(idx * 0.45) * 4800 + (idx % 3) * 900),
    latency: Number((12.4 + Math.cos(idx * 0.5) * 2.1 + (idx % 4) * 0.45).toFixed(1)),
    spend: Number((66 + Math.sin(idx * 0.35) * 7 + (idx % 2) * 2.3).toFixed(2)),
  };
});

const INITIAL_ALERTS = [
  {
    id: 'alt-1',
    severity: 'warning',
    title: 'Redis Cluster p95 Cache Miss Elevated',
    region: 'ap-south-1',
    detail: 'Cache hit ratio dipped to 91.4% during burst settlement window.',
    time: '2m ago',
    resolved: false,
  },
  {
    id: 'alt-2',
    severity: 'critical',
    title: 'Rate-Limit Burst on /v2/ledger/reconcile',
    region: 'us-east-1',
    detail: 'Tenant FinCore-EU exceeded 4,200 req/s threshold; auto-throttled cleanly.',
    time: '7m ago',
    resolved: false,
  },
  {
    id: 'alt-3',
    severity: 'resolved',
    title: 'PostgreSQL Read Replica Lag Recovered',
    region: 'eu-central-1',
    detail: 'Replication delay normalized below 12ms after index compaction.',
    time: '19m ago',
    resolved: true,
  },
];

const INITIAL_EVENTS = [
  { id: 'evt-9041', service: 'ledger-core', region: 'ap-south-1', status: '200 OK', latency: 11.4, amount: '$14,820.00', time: '13:35:40' },
  { id: 'evt-9040', service: 'fx-settlement', region: 'us-east-1', status: '200 OK', latency: 14.8, amount: '$8,410.50', time: '13:35:38' },
  { id: 'evt-9039', service: 'risk-engine', region: 'eu-central-1', status: '200 OK', latency: 16.2, amount: '$2,190.00', time: '13:35:36' },
  { id: 'evt-9038', service: 'gateway-edge', region: 'us-east-1', status: '429 Limit', latency: 8.9, amount: '$0.00', time: '13:35:34' },
  { id: 'evt-9037', service: 'billing-sync', region: 'ap-south-1', status: '200 OK', latency: 13.1, amount: '$41,200.00', time: '13:35:32' },
  { id: 'evt-9036', service: 'kyc-verifier', region: 'eu-west-1', status: '200 OK', latency: 18.7, amount: '$650.00', time: '13:35:30' },
];

const CLOUD_COSTS = [
  { name: 'AWS EKS & Compute', region: 'us-east-1', cost: 21400, share: 44, color: 'from-blue-500 to-cyan-400' },
  { name: 'Managed PostgreSQL', region: 'ap-south-1', cost: 13200, share: 27, color: 'from-violet-500 to-purple-400' },
  { name: 'Redis Telemetry Cache', region: 'global', cost: 8120, share: 17, color: 'from-emerald-500 to-teal-400' },
  { name: 'Edge CDN & Streaming', region: 'multi', cost: 6200, share: 12, color: 'from-amber-500 to-orange-400' },
];

function buildSmoothPath(points) {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midX = (p0.x + p1.x) / 2;
    d += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export default function NexusPulseDemoPage() {
  const [streaming, setStreaming] = useState(true);
  const [timeframe, setTimeframe] = useState('15m');
  const [activeMetric, setActiveMetric] = useState('throughput');
  const [series, setSeries] = useState(INITIAL_SERIES);
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Live WebSocket-simulated telemetry ticker
  useEffect(() => {
    if (!streaming) return undefined;
    const services = ['ledger-core', 'fx-settlement', 'risk-engine', 'billing-sync', 'payout-api'];
    const regions = ['ap-south-1', 'us-east-1', 'eu-central-1'];

    const interval = setInterval(() => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(now.getSeconds()).padStart(2, '0');

      const nextThroughput = Math.round(49500 + Math.random() * 6800);
      const nextLatency = Number((11.8 + Math.random() * 5.2).toFixed(1));
      const nextSpend = Number((64 + Math.random() * 11).toFixed(2));

      setSeries((prev) => [
        ...prev.slice(1),
        {
          id: Date.now(),
          time: `${mm}:${ss}`,
          throughput: nextThroughput,
          latency: nextLatency,
          spend: nextSpend,
        },
      ]);

      const isRateLimited = Math.random() < 0.08;
      const newEvt = {
        id: `evt-${Math.floor(9050 + Math.random() * 900)}`,
        service: services[Math.floor(Math.random() * services.length)],
        region: regions[Math.floor(Math.random() * regions.length)],
        status: isRateLimited ? '429 Limit' : '200 OK',
        latency: nextLatency,
        amount: isRateLimited ? '$0.00' : `$${(420 + Math.random() * 24000).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        time: `${hh}:${mm}:${ss}`,
      };

      setEvents((prev) => [newEvt, ...prev.slice(0, 11)]);
    }, 1500);

    return () => clearInterval(interval);
  }, [streaming]);

  const simulateSpike = () => {
    const now = new Date();
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');

    setSeries((prev) => [
      ...prev.slice(1),
      {
        id: Date.now(),
        time: `${mm}:${ss}`,
        throughput: 64800,
        latency: 42.6,
        spend: 94.5,
      },
    ]);

    setAlerts((prev) => [
      {
        id: `alt-${Date.now()}`,
        severity: 'critical',
        title: 'Simulated Spike: p95 Latency 42.6ms',
        region: 'us-east-1',
        detail: 'Manual chaos probe injected 64.8k ev/min burst onto fx-settlement.',
        time: 'Just now',
        resolved: false,
      },
      ...prev,
    ]);

    setEvents((prev) => [
      {
        id: `evt-${Math.floor(9900 + Math.random() * 99)}`,
        service: 'fx-settlement',
        region: 'us-east-1',
        status: '503 Spike',
        latency: 42.6,
        amount: '$0.00',
        time: `${String(now.getHours()).padStart(2, '0')}:${mm}:${ss}`,
      },
      ...prev.slice(0, 11),
    ]);
    setActiveMetric('latency');
  };

  const resolveAlert = (id) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, resolved: true, severity: 'resolved' } : a))
    );
  };

  const filteredEvents = useMemo(() => {
    return events.filter((evt) => {
      const matchesSearch =
        evt.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
        evt.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
        evt.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || evt.status.startsWith(statusFilter);
      return matchesSearch && matchesStatus;
    });
  }, [events, searchQuery, statusFilter]);

  const exportCsv = () => {
    const header = 'EventID,Service,Region,Status,Latency_ms,Amount,Timestamp\n';
    const rows = filteredEvents
      .map((e) => `${e.id},${e.service},${e.region},${e.status},${e.latency},"${e.amount}",${e.time}`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nexuspulse-telemetry-${timeframe}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Chart Coordinate Mapping
  const latestPoint = series[series.length - 1];
  const tfConfig = TIMEFRAMES[timeframe];
  const chartWidth = 760;
  const chartHeight = 230;
  const padX = 16;
  const padY = 20;

  const metricValues = series.map((d) => d[activeMetric] * tfConfig.multiplier);
  const minVal = Math.min(...metricValues) * 0.92;
  const maxVal = Math.max(...metricValues) * 1.06 || 1;

  const chartPoints = series.map((d, idx) => {
    const val = d[activeMetric] * tfConfig.multiplier;
    const x = padX + (idx / Math.max(1, series.length - 1)) * (chartWidth - padX * 2);
    const y =
      chartHeight - padY - ((val - minVal) / (maxVal - minVal || 1)) * (chartHeight - padY * 2);
    return { x, y, val, raw: d };
  });

  const linePath = buildSmoothPath(chartPoints);
  const areaPath = `${linePath} L ${chartPoints[chartPoints.length - 1].x} ${chartHeight} L ${chartPoints[0].x} ${chartHeight} Z`;

  const activePoint = hoveredIdx !== null ? chartPoints[hoveredIdx] : chartPoints[chartPoints.length - 1];

  const cmdActions = [
    { label: streaming ? 'Pause Live Stream' : 'Resume Live Stream', action: () => setStreaming((s) => !s) },
    { label: 'Simulate Latency Spike', action: simulateSpike },
    { label: 'View Throughput Spline', action: () => setActiveMetric('throughput') },
    { label: 'View p95 Latency Spline', action: () => setActiveMetric('latency') },
    { label: 'View Cloud Spend Spline', action: () => setActiveMetric('spend') },
    { label: 'Export Telemetry CSV', action: exportCsv },
  ].filter((c) => c.label.toLowerCase().includes(cmdQuery.toLowerCase()));

  return (
    <div className="min-h-screen bg-[#07080C] text-slate-100 pt-20 pb-16">
      {/* Studio Sub-Header */}
      <div className="border-b border-white/[0.08] bg-[#0B0D14]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-accent-blue/50 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Portfolio
            </Link>

            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-gradient text-white shadow-glow-sm">
                <Activity className="h-4 w-4" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-bold tracking-wide text-white">
                    NEXUS_PULSE
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${
                      streaming
                        ? 'bg-emerald-500/15 text-emerald-400'
                        : 'bg-amber-500/15 text-amber-400'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        streaming ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                      }`}
                    />
                    {streaming ? 'LIVE STREAM' : 'PAUSED'}
                  </span>
                </div>
                <p className="hidden sm:block font-mono text-[10px] text-slate-400">
                  FinTech Telemetry &amp; Cloud Intelligence
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Timeframe Pills */}
            <div className="flex items-center rounded-xl border border-white/10 bg-white/[0.03] p-1">
              {Object.keys(TIMEFRAMES).map((tf) => (
                <button
                  key={tf}
                  type="button"
                  onClick={() => setTimeframe(tf)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-xs transition-colors ${
                    timeframe === tf
                      ? 'bg-accent-gradient text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setStreaming((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 hover:border-white/25"
            >
              {streaming ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {streaming ? 'Pause' : 'Resume'}
            </button>

            <button
              type="button"
              onClick={simulateSpike}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/20"
            >
              <Zap className="h-3.5 w-3.5" />
              Simulate Spike
            </button>

            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-xs text-slate-300 hover:border-accent-blue/50 hover:text-white"
            >
              <Command className="h-3.5 w-3.5 text-accent-blue" />
              <span>Cmd+K</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Telemetry Workspace */}
      <div className="mx-auto mt-6 max-w-[1440px] space-y-6 px-5 sm:px-8">
        {/* Top KPI Bento Cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-[#0D1017] p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono uppercase tracking-wider">Event Throughput</span>
              <Activity className="h-4 w-4 text-accent-blue" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold text-white">
              {Math.round(latestPoint.throughput * tfConfig.multiplier).toLocaleString()}
              <span className="ml-1 text-sm font-normal text-slate-400">/min</span>
            </p>
            <p className="mt-1 font-mono text-xs text-emerald-400">+6.4% vs baseline</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D1017] p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono uppercase tracking-wider">p95 API Latency</span>
              <Zap className="h-4 w-4 text-accent-violet" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold text-white">
              {latestPoint.latency} <span className="text-sm font-normal text-slate-400">ms</span>
            </p>
            <p
              className={`mt-1 font-mono text-xs ${
                latestPoint.latency > 25 ? 'text-rose-400' : 'text-emerald-400'
              }`}
            >
              {latestPoint.latency > 25 ? 'Anomaly threshold breached' : 'Within <20ms SLA target'}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D1017] p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono uppercase tracking-wider">Cloud Burn (MTD)</span>
              <DollarSign className="h-4 w-4 text-amber-400" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold text-white">
              ${tfConfig.baseBurn.toLocaleString()}
            </p>
            <p className="mt-1 font-mono text-xs text-sky-400">84% of $58k monthly cap</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D1017] p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono uppercase tracking-wider">Active Tenants</span>
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold text-white">128</p>
            <p className="mt-1 font-mono text-xs text-emerald-400">99.98% uptime &bull; Zero drift</p>
          </div>
        </div>

        {/* Middle Row: Spline Chart + Anomaly Feed */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive Spline Chart */}
          <div className="lg:col-span-8 rounded-3xl border border-white/10 bg-[#0D1017] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  Real-Time Telemetry Spline
                </h2>
                <p className="font-mono text-xs text-slate-400">
                  Hover points to inspect window metrics &bull; {activePoint.raw.time} ={' '}
                  <span className="text-sky-400">
                    {activeMetric === 'throughput'
                      ? `${Math.round(activePoint.val).toLocaleString()} ev/min`
                      : activeMetric === 'latency'
                      ? `${activePoint.val.toFixed(1)} ms`
                      : `$${activePoint.val.toFixed(2)}/hr`}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/40 p-1">
                {[
                  { id: 'throughput', label: 'Throughput' },
                  { id: 'latency', label: 'Latency' },
                  { id: 'spend', label: 'Burn Rate' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveMetric(tab.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      activeMetric === tab.id
                        ? 'bg-accent-gradient text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 relative">
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                className="w-full h-56 sm:h-64 overflow-visible"
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <defs>
                  <linearGradient id="nexusAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.38" />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.0" />
                  </linearGradient>
                  <linearGradient id="nexusStrokeGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="50%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid Lines */}
                {[0.2, 0.45, 0.7, 0.92].map((ratio) => (
                  <line
                    key={ratio}
                    x1={padX}
                    y1={chartHeight * ratio}
                    x2={chartWidth - padX}
                    y2={chartHeight * ratio}
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="4 4"
                  />
                ))}

                <path d={areaPath} fill="url(#nexusAreaGrad)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke="url(#nexusStrokeGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Active Crosshair */}
                <line
                  x1={activePoint.x}
                  y1={padY}
                  x2={activePoint.x}
                  y2={chartHeight}
                  stroke="rgba(59,130,246,0.4)"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={activePoint.x}
                  cy={activePoint.y}
                  r="6"
                  fill="#07080C"
                  stroke="#22D3EE"
                  strokeWidth="3"
                />

                {/* Interactive Hover Hit Zones */}
                {chartPoints.map((pt, idx) => (
                  <rect
                    key={pt.raw.id}
                    x={pt.x - chartWidth / chartPoints.length / 2}
                    y={0}
                    width={chartWidth / chartPoints.length}
                    height={chartHeight}
                    fill="transparent"
                    onMouseEnter={() => setHoveredIdx(idx)}
                  />
                ))}
              </svg>
            </div>
          </div>

          {/* Anomaly Alerts Panel */}
          <div className="lg:col-span-4 rounded-3xl border border-white/10 bg-[#0D1017] p-6 flex flex-col">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-400" />
                <h2 className="font-display text-lg font-bold text-white">Anomaly Alerts</h2>
              </div>
              <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                {alerts.filter((a) => !a.resolved).length} Active
              </span>
            </div>

            <div className="mt-4 flex-1 space-y-3 overflow-y-auto max-h-72 pr-1">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                        alert.severity === 'critical'
                          ? 'bg-rose-500/20 text-rose-400'
                          : alert.severity === 'warning'
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-emerald-500/20 text-emerald-400'
                      }`}
                    >
                      {alert.severity}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">
                      {alert.region} &bull; {alert.time}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-semibold text-white">{alert.title}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                    {alert.detail}
                  </p>
                  {!alert.resolved && (
                    <button
                      type="button"
                      onClick={() => resolveAlert(alert.id)}
                      className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-sky-400 hover:underline"
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      Acknowledge &amp; Resolve
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Cloud Spend Breakdown + Live Event Stream */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Cloud Spend */}
          <div className="lg:col-span-4 rounded-3xl border border-white/10 bg-[#0D1017] p-6">
            <div className="flex items-center gap-2 border-b border-white/[0.08] pb-4">
              <Cloud className="h-4 w-4 text-accent-blue" />
              <h2 className="font-display text-lg font-bold text-white">Cloud Spend Allocation</h2>
            </div>

            <div className="mt-5 space-y-4">
              {CLOUD_COSTS.map((item) => (
                <div key={item.name}>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-200">{item.name}</span>
                    <span className="font-mono text-slate-400">
                      ${item.cost.toLocaleString()} ({item.share}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                      style={{ width: `${item.share}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Event Stream Table */}
          <div className="lg:col-span-8 rounded-3xl border border-white/10 bg-[#0D1017] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2">
                <Server className="h-4 w-4 text-accent-violet" />
                <h2 className="font-display text-lg font-bold text-white">Live Ledger Stream</h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter service or region..."
                    className="rounded-xl border border-white/10 bg-[#07080C] pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-accent-blue focus:outline-none"
                  />
                </div>

                {['All', '200', '429', '503'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-lg px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                      statusFilter === st
                        ? 'bg-accent-gradient text-white'
                        : 'border border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    {st}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={exportCsv}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-accent-blue/50"
                >
                  <Download className="h-3.5 w-3.5" />
                  CSV
                </button>
              </div>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/[0.06] font-mono text-[11px] uppercase text-slate-500">
                    <th className="py-2.5 pr-4">Event ID</th>
                    <th className="py-2.5 pr-4">Service</th>
                    <th className="py-2.5 pr-4">Region</th>
                    <th className="py-2.5 pr-4">Status</th>
                    <th className="py-2.5 pr-4">Latency</th>
                    <th className="py-2.5 pr-4">Payload</th>
                    <th className="py-2.5 text-right">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05] font-mono">
                  {filteredEvents.map((evt) => (
                    <tr key={evt.id} className="hover:bg-white/[0.02]">
                      <td className="py-2.5 pr-4 text-slate-400">{evt.id}</td>
                      <td className="py-2.5 pr-4 font-semibold text-white">{evt.service}</td>
                      <td className="py-2.5 pr-4 text-slate-400">{evt.region}</td>
                      <td className="py-2.5 pr-4">
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                            evt.status.startsWith('200')
                              ? 'bg-emerald-500/15 text-emerald-400'
                              : evt.status.startsWith('429')
                              ? 'bg-amber-500/15 text-amber-300'
                              : 'bg-rose-500/15 text-rose-400'
                          }`}
                        >
                          {evt.status}
                        </span>
                      </td>
                      <td className="py-2.5 pr-4 text-slate-300">{evt.latency}ms</td>
                      <td className="py-2.5 pr-4 text-sky-300">{evt.amount}</td>
                      <td className="py-2.5 text-right text-slate-500">{evt.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Cmd+K Command Palette */}
      <AnimatePresence>
        {cmdOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 pt-24 p-4 backdrop-blur-sm"
            onClick={() => setCmdOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="NexusPulse Command Palette"
              initial={{ opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#0D1017] shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  autoFocus
                  value={cmdQuery}
                  onChange={(e) => setCmdQuery(e.target.value)}
                  placeholder="Type a telemetry command..."
                  className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setCmdOpen(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-2 space-y-1">
                {cmdActions.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      item.action();
                      setCmdOpen(false);
                      setCmdQuery('');
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-medium text-slate-200 hover:bg-accent-blue/15 hover:text-white"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[10px] text-slate-500">Enter</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
