import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  Download,
  GitBranch,
  Globe,
  HardDrive,
  Link2,
  MousePointer2,
  Plus,
  Redo2,
  Sparkles,
  Trash2,
  Undo2,
  Users,
  Wand2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

const NODE_TEMPLATES = {
  gateway: {
    type: 'gateway',
    label: 'Edge Gateway',
    runtime: 'CloudFront / Envoy',
    region: 'global',
    replicas: 4,
    accent: '#3B82F6',
  },
  service: {
    type: 'service',
    label: 'API Microservice',
    runtime: 'Node.js 22 / TS',
    region: 'ap-south-1',
    replicas: 3,
    accent: '#8B5CF6',
  },
  database: {
    type: 'database',
    label: 'PostgreSQL DB',
    runtime: 'PostgreSQL 16',
    region: 'ap-south-1',
    replicas: 2,
    accent: '#10B981',
  },
  cache: {
    type: 'cache',
    label: 'Redis Cluster',
    runtime: 'Redis 7.2',
    region: 'ap-south-1',
    replicas: 3,
    accent: '#F59E0B',
  },
};

const INITIAL_NODES = [
  { id: 'n1', ...NODE_TEMPLATES.gateway, label: 'Edge API Gateway', x: 80, y: 180 },
  { id: 'n2', ...NODE_TEMPLATES.service, label: 'Auth & RBAC Service', x: 340, y: 80 },
  { id: 'n3', ...NODE_TEMPLATES.service, label: 'Checkout Engine', x: 340, y: 280 },
  { id: 'n4', ...NODE_TEMPLATES.cache, label: 'Redis Session Cache', x: 620, y: 90 },
  { id: 'n5', ...NODE_TEMPLATES.database, label: 'Primary Ledger DB', x: 620, y: 280 },
];

const INITIAL_EDGES = [
  { id: 'e1', from: 'n1', to: 'n2' },
  { id: 'e2', from: 'n1', to: 'n3' },
  { id: 'e3', from: 'n2', to: 'n4' },
  { id: 'e4', from: 'n3', to: 'n4' },
  { id: 'e5', from: 'n3', to: 'n5' },
];

const NODE_WIDTH = 196;
const NODE_HEIGHT = 84;

function NodeIcon({ type, color }) {
  const props = { className: 'h-4 w-4', style: { color } };
  if (type === 'gateway') return <Globe {...props} />;
  if (type === 'database') return <Database {...props} />;
  if (type === 'cache') return <HardDrive {...props} />;
  return <Cpu {...props} />;
}

export default function KinetixFlowDemoPage() {
  const [nodes, setNodes] = useState(INITIAL_NODES);
  const [edges, setEdges] = useState(INITIAL_EDGES);
  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);

  const [selectedId, setSelectedId] = useState('n3');
  const [connectFrom, setConnectFrom] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 30, y: 30 });
  const [showCursors, setShowCursors] = useState(true);
  const [terraformOpen, setTerraformOpen] = useState(false);
  const [copiedTf, setCopiedTf] = useState(false);

  const [cursors, setCursors] = useState([
    { id: 'c1', name: 'Maya (Architect)', color: '#22D3EE', x: 420, y: 150 },
    { id: 'c2', name: 'Arjun (DevOps)', color: '#A78BFA', x: 660, y: 240 },
  ]);

  const canvasRef = useRef(null);
  const dragRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Subtle multiplayer cursor movement simulation
  useEffect(() => {
    if (!showCursors) return undefined;
    const timer = setInterval(() => {
      setCursors((prev) =>
        prev.map((c, idx) => ({
          ...c,
          x: Math.max(80, Math.min(760, c.x + (Math.random() - 0.48) * (idx === 0 ? 70 : 55))),
          y: Math.max(60, Math.min(400, c.y + (Math.random() - 0.48) * 55)),
        }))
      );
    }, 1800);
    return () => clearInterval(timer);
  }, [showCursors]);

  const commitHistory = (nextNodes, nextEdges) => {
    setHistory((prev) => [...prev.slice(-19), { nodes, edges }]);
    setFuture([]);
    setNodes(nextNodes);
    setEdges(nextEdges);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setFuture((prev) => [{ nodes, edges }, ...prev]);
    setHistory((prev) => prev.slice(0, -1));
    setNodes(previous.nodes);
    setEdges(previous.edges);
  };

  const handleRedo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setHistory((prev) => [...prev, { nodes, edges }]);
    setFuture((prev) => prev.slice(1));
    setNodes(next.nodes);
    setEdges(next.edges);
  };

  const handleNodePointerDown = (e, node) => {
    e.stopPropagation();

    if (connectFrom) {
      if (connectFrom !== node.id) {
        const exists = edges.some(
          (edge) =>
            (edge.from === connectFrom && edge.to === node.id) ||
            (edge.from === node.id && edge.to === connectFrom)
        );
        if (!exists) {
          commitHistory(nodes, [
            ...edges,
            { id: `e-${Date.now()}`, from: connectFrom, to: node.id },
          ]);
        }
      }
      setConnectFrom(null);
      setSelectedId(node.id);
      return;
    }

    setSelectedId(node.id);
    dragRef.current = {
      kind: 'node',
      id: node.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: node.x,
      origY: node.y,
      snapshot: nodes,
    };
  };

  const handleCanvasPointerDown = (e) => {
    if (e.target !== canvasRef.current) return;
    setConnectFrom(null);
    dragRef.current = {
      kind: 'pan',
      startX: e.clientX,
      startY: e.clientY,
      origPanX: pan.x,
      origPanY: pan.y,
    };
  };

  const handlePointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag) return;

    if (drag.kind === 'pan') {
      setPan({
        x: drag.origPanX + (e.clientX - drag.startX),
        y: drag.origPanY + (e.clientY - drag.startY),
      });
      return;
    }

    if (drag.kind === 'node') {
      const dx = (e.clientX - drag.startX) / zoom;
      const dy = (e.clientY - drag.startY) / zoom;
      // Magnetic 20px grid snap
      const snappedX = Math.round((drag.origX + dx) / 20) * 20;
      const snappedY = Math.round((drag.origY + dy) / 20) * 20;

      setNodes((prev) =>
        prev.map((n) => (n.id === drag.id ? { ...n, x: snappedX, y: snappedY } : n))
      );
    }
  };

  const handlePointerUp = () => {
    const drag = dragRef.current;
    if (drag?.kind === 'node') {
      const moved = drag.snapshot.some((oldNode) => {
        const cur = nodes.find((n) => n.id === oldNode.id);
        return cur && (cur.x !== oldNode.x || cur.y !== oldNode.y);
      });
      if (moved) {
        setHistory((prev) => [...prev.slice(-19), { nodes: drag.snapshot, edges }]);
        setFuture([]);
      }
    }
    dragRef.current = null;
  };

  const addNode = (templateKey) => {
    const tpl = NODE_TEMPLATES[templateKey];
    const id = `n-${Date.now()}`;
    const offset = (nodes.length % 5) * 20;
    const nextNode = {
      id,
      ...tpl,
      x: 240 + offset,
      y: 160 + offset,
    };
    commitHistory([...nodes, nextNode], edges);
    setSelectedId(id);
  };

  const deleteSelectedNode = () => {
    if (!selectedId) return;
    const nextNodes = nodes.filter((n) => n.id !== selectedId);
    const nextEdges = edges.filter((e) => e.from !== selectedId && e.to !== selectedId);
    commitHistory(nextNodes, nextEdges);
    setSelectedId(nextNodes[0]?.id || null);
  };

  const autoLayout = () => {
    const cols = { gateway: 0, service: 1, cache: 2, database: 2 };
    const buckets = { 0: [], 1: [], 2: [] };
    nodes.forEach((n) => {
      const col = cols[n.type] ?? 1;
      buckets[col].push(n);
    });

    const nextNodes = nodes.map((n) => {
      const col = cols[n.type] ?? 1;
      const idx = buckets[col].findIndex((item) => item.id === n.id);
      return {
        ...n,
        x: 80 + col * 270,
        y: 80 + idx * 140,
      };
    });

    commitHistory(nextNodes, edges);
    setPan({ x: 30, y: 30 });
    setZoom(1);
  };

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedId) || null,
    [nodes, selectedId]
  );

  const updateSelectedNode = (patch) => {
    if (!selectedNode) return;
    setNodes((prev) => prev.map((n) => (n.id === selectedNode.id ? { ...n, ...patch } : n)));
  };

  const terraformCode = useMemo(() => {
    const resources = nodes
      .map((n) => {
        const slug = n.label.toLowerCase().replace(/[^a-z0-9]+/g, '_');
        if (n.type === 'database') {
          return `resource "aws_db_instance" "${slug}" {\n  identifier     = "${slug}"\n  engine         = "postgres"\n  engine_version = "16.2"\n  instance_class = "db.t4g.medium"\n  multi_az       = ${n.replicas > 1}\n}`;
        }
        if (n.type === 'cache') {
          return `resource "aws_elasticache_cluster" "${slug}" {\n  cluster_id           = "${slug}"\n  engine               = "redis"\n  num_cache_nodes      = ${n.replicas}\n  node_type            = "cache.t4g.small"\n}`;
        }
        return `resource "aws_ecs_service" "${slug}" {\n  name          = "${slug}"\n  desired_count = ${n.replicas}\n  launch_type   = "FARGATE"\n  # runtime: ${n.runtime} (${n.region})\n}`;
      })
      .join('\n\n');

    return `# Generated by Kinetix Flow (${nodes.length} nodes, ${edges.length} edges)\nterraform {\n  required_version = ">= 1.7.0"\n}\n\n${resources}`;
  }, [nodes, edges]);

  const exportSvg = () => {
    const edgeSvg = edges
      .map((edge) => {
        const from = nodes.find((n) => n.id === edge.from);
        const to = nodes.find((n) => n.id === edge.to);
        if (!from || !to) return '';
        const x1 = from.x + NODE_WIDTH;
        const y1 = from.y + NODE_HEIGHT / 2;
        const x2 = to.x;
        const y2 = to.y + NODE_HEIGHT / 2;
        const cx = (x1 + x2) / 2;
        return `<path d="M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}" fill="none" stroke="#3B82F6" stroke-width="2.5" />`;
      })
      .join('');

    const nodeSvg = nodes
      .map(
        (n) =>
          `<g transform="translate(${n.x}, ${n.y})">
            <rect width="${NODE_WIDTH}" height="${NODE_HEIGHT}" rx="14" fill="#10131C" stroke="${n.accent}" stroke-width="1.5" />
            <text x="16" y="34" fill="#FFFFFF" font-family="sans-serif" font-size="13" font-weight="bold">${n.label}</text>
            <text x="16" y="56" fill="#94A3B8" font-family="monospace" font-size="11">${n.runtime} • x${n.replicas}</text>
          </g>`
      )
      .join('');

    const svgDoc = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="560" viewBox="0 0 1000 560"><rect width="100%" height="100%" fill="#07080C"/>${edgeSvg}${nodeSvg}</svg>`;
    const blob = new Blob([svgDoc], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kinetix-architecture.svg';
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyTerraform = async () => {
    try {
      await navigator.clipboard.writeText(terraformCode);
      setCopiedTf(true);
      setTimeout(() => setCopiedTf(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="min-h-screen bg-[#07080C] text-slate-100 pt-20 pb-14">
      {/* Studio Top Bar */}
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
                <GitBranch className="h-4 w-4" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-bold tracking-wide text-white">
                    KINETIX FLOW
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    28ms CRDT SYNC
                  </span>
                </div>
                <p className="hidden sm:block font-mono text-[10px] text-slate-400">
                  Multiplayer Cloud Architecture Canvas
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Presence Toggle */}
            <button
              type="button"
              onClick={() => setShowCursors((s) => !s)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                showCursors
                  ? 'border-cyan-400/40 bg-cyan-500/10 text-cyan-300'
                  : 'border-white/10 bg-white/[0.04] text-slate-400'
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">3 Collaborators</span>
            </button>

            <button
              type="button"
              onClick={handleUndo}
              disabled={history.length === 0}
              aria-label="Undo"
              title="Undo"
              className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-300 hover:text-white disabled:opacity-35"
            >
              <Undo2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={future.length === 0}
              aria-label="Redo"
              title="Redo"
              className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-300 hover:text-white disabled:opacity-35"
            >
              <Redo2 className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={autoLayout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 hover:border-white/25"
            >
              <Wand2 className="h-3.5 w-3.5 text-accent-violet" />
              Auto-Layout
            </button>

            <button
              type="button"
              onClick={exportSvg}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 hover:border-white/25"
            >
              <Download className="h-3.5 w-3.5" />
              SVG
            </button>

            <button
              type="button"
              onClick={() => setTerraformOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-accent-gradient px-3.5 py-2 text-xs font-semibold text-white shadow-glow-sm"
            >
              <Code2 className="h-3.5 w-3.5" />
              Terraform HCL
            </button>
          </div>
        </div>
      </div>

      {/* Main Canvas + Inspector Layout */}
      <div className="mx-auto mt-6 grid max-w-[1440px] gap-6 px-5 sm:px-8 lg:grid-cols-12">
        {/* Infinite Interactive Canvas */}
        <div className="lg:col-span-8 xl:col-span-9">
          <div
            ref={canvasRef}
            onPointerDown={handleCanvasPointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="relative h-[520px] sm:h-[620px] overflow-hidden rounded-3xl border border-white/10 bg-[#080A10] bg-grid-pattern select-none cursor-grab active:cursor-grabbing shadow-2xl"
          >
            {/* Transformed Graph Layer */}
            <div
              className="absolute inset-0 origin-top-left pointer-events-none"
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              }}
            >
              {/* Bezier Edge Connections SVG */}
              <svg className="overflow-visible absolute inset-0 h-full w-full">
                <defs>
                  <linearGradient id="kinetixEdgeGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>

                {edges.map((edge) => {
                  const fromNode = nodes.find((n) => n.id === edge.from);
                  const toNode = nodes.find((n) => n.id === edge.to);
                  if (!fromNode || !toNode) return null;

                  const x1 = fromNode.x + NODE_WIDTH;
                  const y1 = fromNode.y + NODE_HEIGHT / 2;
                  const x2 = toNode.x;
                  const y2 = toNode.y + NODE_HEIGHT / 2;
                  const cx = (x1 + x2) / 2;
                  const d = `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`;

                  return (
                    <g key={edge.id}>
                      <path
                        d={d}
                        fill="none"
                        stroke="url(#kinetixEdgeGrad)"
                        strokeWidth="2.5"
                        strokeOpacity="0.65"
                      />
                      <circle r="3.5" fill="#22D3EE">
                        <animateMotion dur="2.4s" repeatCount="indefinite" path={d} />
                      </circle>
                    </g>
                  );
                })}
              </svg>

              {/* Draggable Architecture Nodes */}
              {nodes.map((node) => {
                const isSelected = selectedId === node.id;
                const isConnectSource = connectFrom === node.id;
                return (
                  <div
                    key={node.id}
                    onPointerDown={(e) => handleNodePointerDown(e, node)}
                    style={{
                      transform: `translate(${node.x}px, ${node.y}px)`,
                      width: NODE_WIDTH,
                      height: NODE_HEIGHT,
                    }}
                    className={`pointer-events-auto absolute rounded-2xl border bg-[#0E121B]/95 p-3.5 shadow-xl backdrop-blur-md transition-shadow cursor-move ${
                      isConnectSource
                        ? 'border-cyan-400 ring-2 ring-cyan-400/40'
                        : isSelected
                        ? 'border-accent-blue ring-2 ring-accent-blue/35'
                        : 'border-white/15 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.06]"
                        >
                          <NodeIcon type={node.type} color={node.accent} />
                        </span>
                        <p className="truncate font-display text-xs font-bold text-white">
                          {node.label}
                        </p>
                      </div>
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: node.accent }}
                      />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-slate-400">
                      <span className="truncate">{node.runtime}</span>
                      <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-slate-200">
                        x{node.replicas}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Animated Multiplayer Cursors */}
              {showCursors &&
                cursors.map((c) => (
                  <motion.div
                    key={c.id}
                    animate={{ x: c.x, y: c.y }}
                    transition={{ duration: 1.5, ease: 'easeInOut' }}
                    className="pointer-events-none absolute left-0 top-0 z-30 flex items-start gap-1"
                  >
                    <MousePointer2
                      className="h-4 w-4 -rotate-12 fill-current"
                      style={{ color: c.color }}
                    />
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold text-obsidian-950 shadow-lg"
                      style={{ backgroundColor: c.color }}
                    >
                      {c.name}
                    </span>
                  </motion.div>
                ))}
            </div>

            {/* Top-Left Connect Status Hint */}
            <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 font-mono text-[10px] text-slate-300 backdrop-blur-md">
              {connectFrom
                ? 'Click a target node to connect edge...'
                : 'Drag nodes (20px grid snap) • Drag background to pan'}
            </div>

            {/* Bottom Floating Toolbar */}
            <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#0B0D14]/90 p-2.5 backdrop-blur-xl sm:inset-x-5 sm:bottom-5">
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { key: 'gateway', label: '+ Gateway' },
                  { key: 'service', label: '+ Service' },
                  { key: 'cache', label: '+ Cache' },
                  { key: 'database', label: '+ Database' },
                ].map((btn) => (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => addNode(btn.key)}
                    className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-accent-blue/50 hover:text-white"
                  >
                    <Plus className="h-3 w-3 text-accent-blue" />
                    {btn.label.replace('+ ', '')}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={!selectedNode}
                  onClick={() => setConnectFrom(selectedNode?.id || null)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-40 ${
                    connectFrom
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300'
                      : 'border-white/10 bg-white/[0.04] text-slate-200 hover:border-white/25'
                  }`}
                >
                  <Link2 className="h-3.5 w-3.5" />
                  Connect
                </button>

                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.1).toFixed(2))))}
                  aria-label="Zoom out"
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-1.5 text-slate-300 hover:text-white"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="min-w-[44px] text-center font-mono text-xs text-slate-300">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.1).toFixed(2))))}
                  aria-label="Zoom in"
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-1.5 text-slate-300 hover:text-white"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Node Inspector & Live Summary */}
        <div className="lg:col-span-4 xl:col-span-3 space-y-5">
          <div className="rounded-3xl border border-white/10 bg-[#0D1017] p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent-blue" />
                <h2 className="font-display text-base font-bold text-white">Node Inspector</h2>
              </div>
              {selectedNode && (
                <button
                  type="button"
                  onClick={deleteSelectedNode}
                  aria-label="Delete selected node"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>

            {selectedNode ? (
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Node Label
                  </label>
                  <input
                    type="text"
                    value={selectedNode.label}
                    onChange={(e) => updateSelectedNode({ label: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#07080C] px-3 py-2 text-xs text-white focus:border-accent-blue focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Runtime / Engine
                  </label>
                  <input
                    type="text"
                    value={selectedNode.runtime}
                    onChange={(e) => updateSelectedNode({ runtime: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#07080C] px-3 py-2 font-mono text-xs text-white focus:border-accent-blue focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Region
                    </label>
                    <input
                      type="text"
                      value={selectedNode.region}
                      onChange={(e) => updateSelectedNode({ region: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-[#07080C] px-3 py-2 font-mono text-xs text-white focus:border-accent-blue focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Replicas
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={16}
                      value={selectedNode.replicas}
                      onChange={(e) =>
                        updateSelectedNode({ replicas: Math.max(1, Number(e.target.value) || 1) })
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#07080C] px-3 py-2 font-mono text-xs text-white focus:border-accent-blue focus:outline-none"
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3.5 font-mono text-[11px] text-slate-400 space-y-1">
                  <div className="flex justify-between">
                    <span>Position</span>
                    <span className="text-slate-200">
                      ({selectedNode.x}, {selectedNode.y})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Nodes</span>
                    <span className="text-slate-200">{nodes.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Active Edges</span>
                    <span className="text-slate-200">{edges.length}</span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                Select any node on the canvas to inspect or modify its cloud configuration.
              </p>
            )}

            <button
              type="button"
              onClick={() => setTerraformOpen(true)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] py-3 text-xs font-semibold text-white hover:border-accent-blue/50"
            >
              <Code2 className="h-4 w-4 text-accent-blue" />
              Preview Generated Terraform
            </button>
          </div>
        </div>
      </div>

      {/* Terraform Export Modal */}
      <AnimatePresence>
        {terraformOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setTerraformOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Export Terraform HCL"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl border border-white/15 bg-[#0D1017] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Generated Terraform Infrastructure
                  </h3>
                  <p className="font-mono text-xs text-slate-400">
                    Compiled live from {nodes.length} canvas nodes
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setTerraformOpen(false)}
                  aria-label="Close Terraform modal"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <pre className="mt-4 max-h-96 overflow-auto rounded-xl border border-white/10 bg-[#07080C] p-4 font-mono text-xs leading-relaxed text-emerald-300">
                <code>{terraformCode}</code>
              </pre>

              <div className="mt-5 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={copyTerraform}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent-gradient px-5 py-2.5 text-xs font-semibold text-white shadow-glow-sm"
                >
                  {copiedTf ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copiedTf ? 'Copied HCL!' : 'Copy Terraform HCL'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
