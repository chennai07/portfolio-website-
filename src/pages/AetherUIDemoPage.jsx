import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Bell,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Layers,
  Palette,
  Sliders,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';

const ACCENT_THEMES = [
  { id: 'blue', name: 'Electric Blue', hex: '#3B82F6', secondary: '#22D3EE' },
  { id: 'violet', name: 'Cyber Violet', hex: '#8B5CF6', secondary: '#EC4899' },
  { id: 'emerald', name: 'Emerald Pulse', hex: '#10B981', secondary: '#22D3EE' },
  { id: 'amber', name: 'Solar Amber', hex: '#F59E0B', secondary: '#F97316' },
];

const RADIUS_OPTIONS = [
  { id: 'sharp', label: 'Sharp', px: 6 },
  { id: 'balanced', label: 'Balanced', px: 14 },
  { id: 'pill', label: 'Soft Pill', px: 22 },
];

const SPRING_PRESETS = [
  { id: 'snappy', label: 'Snappy', stiffness: 480, damping: 30, mass: 0.7 },
  { id: 'bouncy', label: 'Bouncy', stiffness: 360, damping: 16, mass: 0.8 },
  { id: 'silky', label: 'Silky', stiffness: 220, damping: 28, mass: 1.0 },
];

const PRIMITIVE_TABS = [
  { id: 'buttons', label: 'Buttons & States' },
  { id: 'controls', label: 'Switches & Sliders' },
  { id: 'tabs', label: 'Spring Tabs' },
  { id: 'overlay', label: 'Modal & Toasts' },
];

export default function AetherUIDemoPage() {
  const [accent, setAccent] = useState(ACCENT_THEMES[0]);
  const [radius, setRadius] = useState(RADIUS_OPTIONS[1]);
  const [spring, setSpring] = useState(SPRING_PRESETS[0]);
  const [glassMode, setGlassMode] = useState(true);
  const [activePrimitive, setActivePrimitive] = useState('buttons');

  // Interactive Component Playground States
  const [btnLoading, setBtnLoading] = useState(false);
  const [switchStates, setSwitchStates] = useState({
    motion: true,
    a11y: true,
    tokens: false,
  });
  const [sliderVal, setSliderVal] = useState(72);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState('Design Engineer');
  const [demoTab, setDemoTab] = useState('Overview');
  const [modalOpen, setModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const [codeMode, setCodeMode] = useState('react');
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const springTransition = useMemo(
    () => ({
      type: 'spring',
      stiffness: spring.stiffness,
      damping: spring.damping,
      mass: spring.mass,
    }),
    [spring]
  );

  const triggerLoadingBtn = () => {
    setBtnLoading(true);
    setTimeout(() => setBtnLoading(false), 1200);
  };

  const pushToast = (title) => {
    const id = Date.now();
    setToasts((prev) => [...prev.slice(-2), { id, title }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const generatedReactCode = `<AetherProvider
  theme={{ accent: "${accent.hex}", radius: ${radius.px}, glass: ${glassMode} }}
  motion={{ stiffness: ${spring.stiffness}, damping: ${spring.damping}, mass: ${spring.mass} }}
>
  ${
    activePrimitive === 'buttons'
      ? `<Button variant="gradient" radius={${radius.px}} loading={${btnLoading}}>\n    Deploy Tokens\n  </Button>`
      : activePrimitive === 'controls'
      ? `<Switch checked={${switchStates.motion}} label="Reduced Motion Guard" />\n  <Slider value={${sliderVal}} max={100} accent="${accent.hex}" />`
      : activePrimitive === 'tabs'
      ? `<SegmentedTabs\n    items={["Overview", "Tokens", "Accessibility"]}\n    value="${demoTab}"\n    spring="${spring.id}"\n  />`
      : `<Dialog open={${modalOpen}} onClose={close}>\n    <ToastTrigger message="Tokens synced to Figma" />\n  </Dialog>`
  }
</AetherProvider>`;

  const generatedCssCode = `:root {
  --aether-accent: ${accent.hex};
  --aether-accent-secondary: ${accent.secondary};
  --aether-radius: ${radius.px}px;
  --aether-surface: ${glassMode ? 'rgba(13, 16, 23, 0.72)' : '#0D1017'};
  --aether-spring: ${spring.stiffness} / ${spring.damping} / ${spring.mass};
}`;

  const activeCode = codeMode === 'react' ? generatedReactCode : generatedCssCode;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="min-h-screen bg-[#07080C] text-slate-100 pt-20 pb-16">
      {/* Top Studio Header */}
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
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg text-white shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${accent.hex}, ${accent.secondary})`,
                }}
              >
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-bold tracking-wide text-white">
                    AETHER UI STUDIO
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-400">
                    100% A11Y &bull; 14 kB
                  </span>
                </div>
                <p className="hidden sm:block font-mono text-[10px] text-slate-400">
                  Motion-First Design System &amp; Token Playground
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/projects/aether-design-system"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white"
            >
              Case Study
            </Link>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-obsidian-950 shadow-lg"
            >
              {copiedCode ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedCode ? 'Copied!' : 'Copy Tokens'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="mx-auto mt-6 grid max-w-[1440px] gap-6 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left: Token Controls */}
        <div className="lg:col-span-4 xl:col-span-3 space-y-5">
          <div className="rounded-3xl border border-white/10 bg-[#0D1017] p-5 space-y-6">
            <div className="flex items-center gap-2 border-b border-white/[0.08] pb-3.5">
              <Palette className="h-4 w-4" style={{ color: accent.hex }} />
              <h2 className="font-display text-base font-bold text-white">Design Tokens</h2>
            </div>

            {/* Accent Color */}
            <div>
              <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Accent Palette
              </p>
              <div className="grid grid-cols-2 gap-2">
                {ACCENT_THEMES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAccent(item)}
                    className={`flex items-center gap-2 rounded-xl border p-2.5 text-left text-xs transition-all ${
                      accent.id === item.id
                        ? 'border-white/40 bg-white/10 text-white'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                    }`}
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full"
                      style={{ backgroundColor: item.hex }}
                    />
                    <span className="truncate font-medium">{item.name.split(' ')[1]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Radius Scale */}
            <div>
              <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Corner Radius ({radius.px}px)
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {RADIUS_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setRadius(opt)}
                    className={`rounded-xl border py-2 text-xs font-medium transition-all ${
                      radius.id === opt.id
                        ? 'border-white/40 bg-white/10 text-white'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Spring Physics */}
            <div>
              <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <Wand2 className="h-3 w-3" />
                  Spring Curve
                </span>
                <span>{spring.stiffness}/{spring.damping}</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {SPRING_PRESETS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSpring(opt)}
                    className={`rounded-xl border py-2 text-xs font-medium transition-all ${
                      spring.id === opt.id
                        ? 'border-white/40 bg-white/10 text-white'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Surface Glass Toggle */}
            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-3">
              <div>
                <p className="text-xs font-semibold text-white">Glassmorphic Surface</p>
                <p className="text-[11px] text-slate-400">Backdrop blur + hairline border</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={glassMode}
                onClick={() => setGlassMode((g) => !g)}
                className="relative flex h-6 w-11 items-center rounded-full p-0.5 transition-colors"
                style={{ backgroundColor: glassMode ? accent.hex : '#334155' }}
              >
                <motion.span
                  layout
                  transition={springTransition}
                  className={`h-5 w-5 rounded-full bg-white shadow ${
                    glassMode ? 'ml-auto' : ''
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Center & Right: Interactive Component Canvas + Live Code Split */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-6">
          {/* Primitive Selector Tabs */}
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-[#0D1017] p-2">
            {PRIMITIVE_TABS.map((tab) => {
              const active = activePrimitive === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActivePrimitive(tab.id)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                    active ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="aetherPrimitiveTab"
                      transition={springTransition}
                      className="absolute inset-0 -z-0 rounded-xl"
                      style={{
                        background: `linear-gradient(135deg, ${accent.hex}, ${accent.secondary})`,
                      }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Preview Canvas */}
          <div
            className={`relative min-h-[340px] flex flex-col items-center justify-center overflow-hidden border border-white/10 p-8 sm:p-12 transition-all ${
              glassMode
                ? 'bg-gradient-to-br from-[#0F131D]/90 to-[#090B11]/95 backdrop-blur-xl'
                : 'bg-[#0D1017]'
            }`}
            style={{ borderRadius: `${radius.px + 8}px` }}
          >
            {/* Ambient Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 h-64 w-64 rounded-full blur-[110px] opacity-25"
              style={{ backgroundColor: accent.hex }}
            />

            <AnimatePresence mode="wait">
              {activePrimitive === 'buttons' && (
                <motion.div
                  key="buttons"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={springTransition}
                  className="relative z-10 flex flex-wrap items-center justify-center gap-4"
                >
                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    transition={springTransition}
                    onClick={triggerLoadingBtn}
                    style={{
                      borderRadius: `${radius.px}px`,
                      background: `linear-gradient(135deg, ${accent.hex}, ${accent.secondary})`,
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white shadow-xl"
                  >
                    {btnLoading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Syncing Tokens...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Click for Loading State
                      </>
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    transition={springTransition}
                    onClick={() => pushToast('Secondary action triggered!')}
                    style={{ borderRadius: `${radius.px}px` }}
                    className="border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    Secondary Outline
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.94 }}
                    transition={springTransition}
                    onClick={() => pushToast('Notification preview sent')}
                    style={{ borderRadius: `${radius.px}px`, color: accent.hex }}
                    className="inline-flex items-center gap-2 bg-white/[0.04] px-5 py-3 text-sm font-semibold hover:bg-white/[0.08]"
                  >
                    <Bell className="h-4 w-4" />
                    Ghost Trigger
                  </motion.button>
                </motion.div>
              )}

              {activePrimitive === 'controls' && (
                <motion.div
                  key="controls"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={springTransition}
                  className="relative z-10 w-full max-w-md space-y-5"
                >
                  {/* Switches */}
                  <div
                    className="space-y-3 border border-white/10 bg-black/35 p-5"
                    style={{ borderRadius: `${radius.px}px` }}
                  >
                    {[
                      { key: 'motion', label: 'Spring Physics Choreography' },
                      { key: 'a11y', label: 'WCAG Focus Ring Guards' },
                      { key: 'tokens', label: 'Auto-Sync Figma Variables' },
                    ].map((item) => {
                      const checked = switchStates[item.key];
                      return (
                        <div key={item.key} className="flex items-center justify-between gap-4">
                          <span className="text-xs font-medium text-slate-200">{item.label}</span>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={checked}
                            onClick={() =>
                              setSwitchStates((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                            }
                            className="flex h-6 w-11 items-center rounded-full p-0.5 transition-colors"
                            style={{ backgroundColor: checked ? accent.hex : '#334155' }}
                          >
                            <motion.span
                              layout
                              transition={springTransition}
                              className={`h-5 w-5 rounded-full bg-white shadow ${
                                checked ? 'ml-auto' : ''
                              }`}
                            />
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Range Slider */}
                  <div
                    className="border border-white/10 bg-black/35 p-5"
                    style={{ borderRadius: `${radius.px}px` }}
                  >
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 font-medium text-slate-200">
                        <Sliders className="h-3.5 w-3.5" style={{ color: accent.hex }} />
                        Elevation Intensity
                      </span>
                      <span className="font-mono text-slate-300">{sliderVal}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={sliderVal}
                      onChange={(e) => setSliderVal(Number(e.target.value))}
                      className="w-full accent-blue-500"
                      style={{ accentColor: accent.hex }}
                    />
                  </div>

                  {/* Animated Select */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((o) => !o)}
                      style={{ borderRadius: `${radius.px}px` }}
                      className="flex w-full items-center justify-between border border-white/15 bg-black/45 px-4 py-3 text-xs font-medium text-white"
                    >
                      <span>Role Preset: {selectedRole}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 4 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={springTransition}
                          style={{ borderRadius: `${radius.px}px` }}
                          className="absolute inset-x-0 z-20 border border-white/15 bg-[#121622] p-1.5 shadow-2xl"
                        >
                          {['Design Engineer', 'Frontend Architect', 'Product Designer'].map((role) => (
                            <button
                              key={role}
                              type="button"
                              onClick={() => {
                                setSelectedRole(role);
                                setDropdownOpen(false);
                              }}
                              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs text-slate-200 hover:bg-white/10"
                            >
                              <span>{role}</span>
                              {selectedRole === role && (
                                <Check className="h-3.5 w-3.5" style={{ color: accent.hex }} />
                              )}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}

              {activePrimitive === 'tabs' && (
                <motion.div
                  key="tabs"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={springTransition}
                  className="relative z-10 w-full max-w-lg space-y-5 text-center"
                >
                  <div
                    className="inline-flex border border-white/10 bg-black/45 p-1.5"
                    style={{ borderRadius: `${radius.px}px` }}
                  >
                    {['Overview', 'Tokens', 'Accessibility'].map((tab) => {
                      const active = demoTab === tab;
                      return (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setDemoTab(tab)}
                          className={`relative px-5 py-2 text-xs font-semibold transition-colors ${
                            active ? 'text-white' : 'text-slate-400 hover:text-white'
                          }`}
                          style={{ borderRadius: `${Math.max(4, radius.px - 4)}px` }}
                        >
                          {active && (
                            <motion.span
                              layoutId="aetherDemoInnerTab"
                              transition={springTransition}
                              className="absolute inset-0 -z-0"
                              style={{
                                borderRadius: `${Math.max(4, radius.px - 4)}px`,
                                backgroundColor: accent.hex,
                              }}
                            />
                          )}
                          <span className="relative z-10">{tab}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div
                    className="border border-white/10 bg-black/35 p-6 text-sm text-slate-300"
                    style={{ borderRadius: `${radius.px}px` }}
                  >
                    {demoTab === 'Overview' &&
                      'Shared-element layoutId springs glide cleanly across tabs at 60fps without layout thrashing.'}
                    {demoTab === 'Tokens' &&
                      `Active CSS Variables synced: Accent ${accent.hex}, Radius ${radius.px}px, Stiffness ${spring.stiffness}.`}
                    {demoTab === 'Accessibility' &&
                      'Full keyboard navigation, ARIA tablist roles, and automatic prefers-reduced-motion fallbacks.'}
                  </div>
                </motion.div>
              )}

              {activePrimitive === 'overlay' && (
                <motion.div
                  key="overlay"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={springTransition}
                  className="relative z-10 flex flex-wrap items-center justify-center gap-4"
                >
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    style={{
                      borderRadius: `${radius.px}px`,
                      background: `linear-gradient(135deg, ${accent.hex}, ${accent.secondary})`,
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white shadow-xl"
                  >
                    <Layers className="h-4 w-4" />
                    Open Accessible Dialog
                  </button>

                  <button
                    type="button"
                    onClick={() => pushToast(`Synced ${accent.name} tokens to bundle`)}
                    style={{ borderRadius: `${radius.px}px` }}
                    className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    <Bell className="h-4 w-4" />
                    Trigger Spring Toast
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Live Code & CSS Output Pane */}
          <div className="rounded-3xl border border-white/10 bg-[#0D1017] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4" style={{ color: accent.hex }} />
                <span className="font-display text-sm font-bold text-white">
                  Live Output Code
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex rounded-xl border border-white/10 bg-black/40 p-1">
                  {[
                    { id: 'react', label: 'React JSX' },
                    { id: 'css', label: 'CSS Variables' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setCodeMode(m.id)}
                      className={`rounded-lg px-3 py-1 font-mono text-[11px] transition-colors ${
                        codeMode === m.id
                          ? 'bg-white/15 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-white/25"
                >
                  {copiedCode ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedCode ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <pre className="mt-4 overflow-x-auto rounded-2xl border border-white/[0.06] bg-[#07080C] p-4 font-mono text-xs leading-relaxed text-sky-300">
              <code>{activeCode}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* Live Dialog Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Aether UI Sample Dialog"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={springTransition}
              onClick={(e) => e.stopPropagation()}
              style={{ borderRadius: `${radius.px + 6}px` }}
              className="w-full max-w-md border border-white/15 bg-[#0D1017] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white"
                    style={{ backgroundColor: accent.hex }}
                  >
                    AETHER PRIMITIVE
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    Accessible Spring Dialog
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close dialog"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                This dialog inherits your live radius ({radius.px}px), accent palette (
                {accent.name}), and spring stiffness ({spring.stiffness}) tokens in real time.
              </p>
              <div className="mt-6 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  style={{ borderRadius: `${radius.px}px` }}
                  className="border border-white/15 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    pushToast('Dialog action confirmed!');
                  }}
                  style={{ borderRadius: `${radius.px}px`, backgroundColor: accent.hex }}
                  className="px-4 py-2 text-xs font-semibold text-white"
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live Toast Stack */}
      <div className="pointer-events-none fixed bottom-6 right-6 z-50 flex flex-col gap-2">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 40, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.94 }}
              transition={springTransition}
              style={{ borderRadius: `${radius.px}px` }}
              className="pointer-events-auto flex items-center gap-2.5 border border-white/15 bg-[#0D1017]/95 px-4 py-3 text-xs font-medium text-white shadow-2xl backdrop-blur-xl"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: accent.hex }}
              />
              <span>{toast.title}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
