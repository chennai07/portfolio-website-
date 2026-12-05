import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Box,
  Check,
  CheckCircle2,
  Eye,
  Layers,
  Minus,
  Plus,
  RotateCcw,
  RotateCw,
  ShoppingBag,
  Sparkles,
  SunMedium,
  Trash2,
  X,
} from 'lucide-react';
import Veloce3DCanvas, { CAMERA_PRESETS } from '../components/demos/Veloce3DCanvas';

const FINISH_OPTIONS = [
  {
    id: 'obsidian-carbon',
    name: 'Obsidian Carbon',
    subtitle: 'Matte Forged Carbon + Electric Blue Halo',
    shellHex: '#151923',
    trimHex: '#64748b',
    ledHex: '#3b82f6',
    metalness: 0.72,
    roughness: 0.34,
    clearcoat: 0.4,
    priceDelta: 0,
    swatch: 'from-slate-800 to-slate-950',
  },
  {
    id: 'brushed-titanium',
    name: 'Brushed Titanium',
    subtitle: 'Aerospace Grade 5 + Cyan Halo',
    shellHex: '#94a3b8',
    trimHex: '#e2e8f0',
    ledHex: '#22d3ee',
    metalness: 0.92,
    roughness: 0.24,
    clearcoat: 0.65,
    priceDelta: 40,
    swatch: 'from-slate-300 to-slate-500',
  },
  {
    id: 'cobalt-anodized',
    name: 'Cobalt Anodized',
    subtitle: 'Bead-Blasted Blue Alloy + Violet Halo',
    shellHex: '#1d4ed8',
    trimHex: '#93c5fd',
    ledHex: '#8b5cf6',
    metalness: 0.85,
    roughness: 0.26,
    clearcoat: 0.75,
    priceDelta: 30,
    swatch: 'from-blue-500 to-indigo-800',
  },
  {
    id: 'solar-champagne',
    name: 'Solar Champagne',
    subtitle: 'PVD Warm Gold + Amber Halo',
    shellHex: '#c29b61',
    trimHex: '#fde68a',
    ledHex: '#f59e0b',
    metalness: 0.9,
    roughness: 0.22,
    clearcoat: 0.8,
    priceDelta: 50,
    swatch: 'from-amber-300 to-amber-700',
  },
];

const CUSHION_OPTIONS = [
  {
    id: 'protein-leather',
    name: 'Memory Protein Leather',
    hex: '#111318',
    roughness: 0.68,
    priceDelta: 0,
  },
  {
    id: 'alcantara',
    name: 'Slate Alcantara',
    hex: '#272c38',
    roughness: 0.92,
    priceDelta: 25,
  },
  {
    id: 'lambskin',
    name: 'Espresso Lambskin',
    hex: '#3b261d',
    roughness: 0.55,
    priceDelta: 45,
  },
];

const LIGHTING_OPTIONS = [
  { id: 'obsidian', name: 'Obsidian Rim' },
  { id: 'neon', name: 'Cyber Neon' },
  { id: 'gallery', name: 'Warm Gallery' },
];

const BASE_PRICE = 349;

export default function Veloce3DDemoPage() {
  const [selectedFinish, setSelectedFinish] = useState(FINISH_OPTIONS[0]);
  const [selectedCushion, setSelectedCushion] = useState(CUSHION_OPTIONS[0]);
  const [lighting, setLighting] = useState('obsidian');
  const [engraving, setEngraving] = useState('AERO-01');
  const [autoRotate, setAutoRotate] = useState(true);
  const [exploded, setExploded] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [cameraPreset, setCameraPreset] = useState('hero');
  const [resetTrigger, setResetTrigger] = useState(0);

  const [bagOpen, setBagOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [cart, setCart] = useState([
    {
      id: 'initial-item',
      name: 'Veloce AERO-1 Spatial ANC',
      finish: FINISH_OPTIONS[0].name,
      cushion: CUSHION_OPTIONS[0].name,
      engraving: 'AERO-01',
      unitPrice: BASE_PRICE,
      qty: 1,
      accentHex: FINISH_OPTIONS[0].ledHex,
    },
  ]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const totalPrice = BASE_PRICE + selectedFinish.priceDelta + selectedCushion.priceDelta;
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

  const handleAddToBag = (openDrawerAfter = false) => {
    const cleanEngraving = engraving.trim().toUpperCase();
    const configKey = `${selectedFinish.id}-${selectedCushion.id}-${cleanEngraving}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === configKey);
      if (existing) {
        return prev.map((item) =>
          item.id === configKey ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: configKey,
          name: 'Veloce AERO-1 Spatial ANC',
          finish: selectedFinish.name,
          cushion: selectedCushion.name,
          engraving: cleanEngraving || 'None',
          unitPrice: totalPrice,
          qty: 1,
          accentHex: selectedFinish.ledHex,
        },
      ];
    });

    setCheckoutDone(false);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
    if (openDrawerAfter) {
      setBagOpen(true);
    }
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetView = () => {
    setCameraPreset('hero');
    setExploded(false);
    setWireframe(false);
    setAutoRotate(true);
    setResetTrigger((n) => n + 1);
  };

  return (
    <div className="min-h-screen bg-[#06070B] text-slate-100 pt-20 pb-12">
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
                <Box className="h-4 w-4" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-bold tracking-wide text-white">
                    VELOCE 3D STUDIO
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE WEBGL
                  </span>
                </div>
                <p className="hidden sm:block font-mono text-[10px] text-slate-400">
                  Real-Time Spatial Product Configurator
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/projects/veloce-3d-commerce"
              className="hidden md:inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white transition-colors"
            >
              Case Study
            </Link>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="relative inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-obsidian-950 shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Bag</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-accent-blue px-1.5 font-mono text-[11px] font-bold text-white">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Split Studio Layout */}
      <div className="mx-auto mt-6 grid max-w-[1440px] gap-6 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left: Interactive 3D WebGL Stage */}
        <div className="lg:col-span-7 xl:col-span-8">
          <div className="relative h-[460px] sm:h-[580px] lg:h-[680px] overflow-hidden rounded-3xl border border-white/10 bg-[#07080C] shadow-2xl">
            <Veloce3DCanvas
              finish={selectedFinish}
              cushion={selectedCushion}
              lighting={lighting}
              autoRotate={autoRotate}
              exploded={exploded}
              wireframe={wireframe}
              cameraPreset={cameraPreset}
              resetTrigger={resetTrigger}
            />

            {/* Top-Left Product Telemetry HUD */}
            <div className="pointer-events-none absolute left-4 top-4 flex flex-col gap-2 sm:left-6 sm:top-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/55 px-3.5 py-1.5 backdrop-blur-md">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: selectedFinish.ledHex }}
                />
                <span className="font-mono text-[11px] font-medium text-slate-200">
                  {selectedFinish.name} &bull; {selectedCushion.name}
                </span>
              </div>
              {engraving.trim() && (
                <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-black/55 px-3 py-1 font-mono text-[10px] tracking-widest text-sky-300 backdrop-blur-md">
                  <Sparkles className="h-3 w-3" />
                  ENGRAVED: {engraving.trim().toUpperCase()}
                </div>
              )}
            </div>

            {/* Top-Right Drag Hint */}
            <div className="pointer-events-none absolute right-4 top-4 hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-black/55 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400 backdrop-blur-md">
              Drag to Orbit &bull; Scroll to Zoom
            </div>

            {/* Bottom Floating Control Dock */}
            <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-black/65 p-2.5 backdrop-blur-xl sm:inset-x-5 sm:bottom-5">
              {/* Camera Angle Presets */}
              <div className="flex flex-wrap items-center gap-1">
                {Object.entries(CAMERA_PRESETS).map(([key, preset]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCameraPreset(key)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
                      cameraPreset === key
                        ? 'bg-accent-gradient text-white shadow-glow-sm'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Studio Inspection Toggles */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setExploded((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all ${
                    exploded
                      ? 'border-accent-blue bg-accent-blue/20 text-sky-300'
                      : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  Explode
                </button>

                <button
                  type="button"
                  onClick={() => setWireframe((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all ${
                    wireframe
                      ? 'border-accent-violet bg-accent-violet/20 text-violet-300'
                      : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  Mesh
                </button>

                <button
                  type="button"
                  onClick={() => setAutoRotate((v) => !v)}
                  aria-label="Toggle auto-rotate"
                  title="Toggle Auto-Rotate"
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all ${
                    autoRotate
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                      : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  Spin
                </button>

                <button
                  type="button"
                  onClick={handleResetView}
                  aria-label="Reset camera and view"
                  title="Reset Camera"
                  className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Luxury Product Configurator Panel */}
        <div className="lg:col-span-5 xl:col-span-4">
          <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#0D1017] p-6 sm:p-7 shadow-2xl">
            <div className="space-y-6">
              {/* Product Title & Price */}
              <div className="border-b border-white/[0.08] pb-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-blue">
                    Flagship Series &bull; 2026
                  </span>
                  <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                    In Stock
                  </span>
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-3">
                  <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    Veloce AERO-1
                  </h1>
                  <span className="font-display text-2xl font-bold text-gradient">
                    ${totalPrice}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  40mm Beryllium spatial audio drivers, adaptive hybrid ANC, and CNC-machined
                  acoustic chambers. Customize every surface in real time.
                </p>
              </div>

              {/* 1. Chassis Finish */}
              <div>
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-wider text-slate-300">
                    1. Chassis Finish
                  </span>
                  <span className="font-mono text-slate-400">{selectedFinish.name}</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {FINISH_OPTIONS.map((opt) => {
                    const active = selectedFinish.id === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedFinish(opt)}
                        className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition-all ${
                          active
                            ? 'border-accent-blue bg-accent-blue/10 shadow-glow-sm'
                            : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                        }`}
                      >
                        <span
                          className={`h-7 w-7 shrink-0 rounded-full bg-gradient-to-br ${opt.swatch} ring-2 ring-white/20`}
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-white">{opt.name}</p>
                          <p className="font-mono text-[10px] text-slate-400">
                            {opt.priceDelta === 0 ? 'Included' : `+$${opt.priceDelta}`}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Ear Cushion Material */}
              <div>
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-wider text-slate-300">
                    2. Ear Cushions
                  </span>
                  <span className="font-mono text-slate-400">{selectedCushion.name}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {CUSHION_OPTIONS.map((opt) => {
                    const active = selectedCushion.id === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedCushion(opt)}
                        className={`rounded-xl border p-2.5 text-left transition-all ${
                          active
                            ? 'border-accent-violet bg-accent-violet/15'
                            : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                        }`}
                      >
                        <span
                          className="mb-2 block h-4 w-4 rounded-full border border-white/20"
                          style={{ backgroundColor: opt.hex }}
                        />
                        <p className="text-[11px] font-semibold leading-tight text-white">
                          {opt.name}
                        </p>
                        <p className="mt-1 font-mono text-[10px] text-slate-400">
                          {opt.priceDelta === 0 ? 'Std' : `+$${opt.priceDelta}`}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Studio Lighting Environment */}
              <div>
                <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300">
                  <SunMedium className="h-3.5 w-3.5 text-amber-400" />
                  3. Studio Lighting
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {LIGHTING_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLighting(opt.id)}
                      className={`rounded-xl border px-3 py-2 text-xs font-medium transition-all ${
                        lighting === opt.id
                          ? 'border-accent-blue bg-accent-blue/15 text-white'
                          : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                      }`}
                    >
                      {opt.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* 4. Laser Engraving */}
              <div>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <label
                    htmlFor="engraving-input"
                    className="font-semibold uppercase tracking-wider text-slate-300"
                  >
                    4. Laser Engraving (Free)
                  </label>
                  <span className="font-mono text-[10px] text-slate-500">
                    {engraving.length}/12
                  </span>
                </div>
                <input
                  id="engraving-input"
                  type="text"
                  maxLength={12}
                  value={engraving}
                  onChange={(e) => setEngraving(e.target.value)}
                  placeholder="Custom yoke tag..."
                  className="w-full rounded-xl border border-white/10 bg-[#07080C] px-3.5 py-2.5 font-mono text-xs uppercase tracking-widest text-white placeholder:text-slate-600 focus:border-accent-blue focus:outline-none"
                />
              </div>
            </div>

            {/* Purchase CTAs */}
            <div className="mt-7 space-y-2.5 border-t border-white/[0.08] pt-5">
              <button
                type="button"
                onClick={() => handleAddToBag(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent-gradient px-5 py-3.5 text-sm font-semibold text-white shadow-glow-sm transition-all hover:-translate-y-0.5 hover:shadow-glow-md"
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added to Bag (${totalPrice})
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Add Configuration to Bag &mdash; ${totalPrice}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleAddToBag(true)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10"
              >
                Express Checkout &amp; View Bag
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Slide-Over Shopping Bag Drawer */}
      <AnimatePresence>
        {bagOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
            onClick={() => setBagOpen(false)}
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Shopping Bag"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0B0D14] p-6 text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="h-5 w-5 text-accent-blue" />
                  <h2 className="font-display text-lg font-bold">
                    Your Bag ({totalItems})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setBagOpen(false)}
                  aria-label="Close shopping bag"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-5 space-y-4">
                {checkoutDone ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="font-display text-xl font-bold">
                      Demo Order Confirmed
                    </h3>
                    <p className="mt-2 max-w-xs text-xs leading-relaxed text-slate-400">
                      Your custom Veloce AERO-1 spatial configuration was processed in the demo
                      checkout pipeline.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCheckoutDone(false);
                        setBagOpen(false);
                      }}
                      className="mt-6 rounded-xl bg-accent-gradient px-5 py-2.5 text-xs font-semibold text-white"
                    >
                      Continue Exploring 3D Studio
                    </button>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center text-slate-400">
                    <ShoppingBag className="mb-3 h-10 w-10 opacity-30" />
                    <p className="text-sm font-medium text-slate-300">Your bag is empty</p>
                    <p className="mt-1 text-xs">
                      Customize a finish in the 3D studio and add it to your bag.
                    </p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span
                            className="mt-1 h-4 w-4 shrink-0 rounded-full ring-2 ring-white/20"
                            style={{ backgroundColor: item.accentHex }}
                          />
                          <div>
                            <p className="font-display text-sm font-bold text-white">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-400">
                              {item.finish} &bull; {item.cushion}
                            </p>
                            <p className="mt-1 font-mono text-[10px] text-sky-400">
                              Engraving: {item.engraving}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label="Remove item"
                          className="text-slate-500 hover:text-rose-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-2 py-1">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            aria-label="Decrease quantity"
                            className="p-0.5 text-slate-400 hover:text-white"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[18px] text-center font-mono text-xs">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            aria-label="Increase quantity"
                            className="p-0.5 text-slate-400 hover:text-white"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="font-display text-sm font-bold">
                          ${item.unitPrice * item.qty}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && !checkoutDone && (
                <div className="space-y-4 border-t border-white/10 pt-5">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-slate-400">
                      <span>Express Shipping</span>
                      <span className="text-emerald-400">FREE</span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-white">
                      <span>Subtotal</span>
                      <span>${subtotal}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutDone(true);
                      setCart([]);
                    }}
                    className="w-full rounded-xl bg-accent-gradient py-3.5 text-sm font-semibold text-white shadow-glow-sm transition-opacity hover:opacity-95"
                  >
                    Complete Demo Checkout &mdash; ${subtotal}
                  </button>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
