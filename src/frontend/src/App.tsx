import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import {
  Car,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Copy,
  Globe,
  Menu,
  Settings,
  Sparkles,
  Target,
  Twitter,
  Users,
  X,
  Youtube,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SiDiscord } from "react-icons/si";
import { toast } from "sonner";
import type { SiteConfig } from "./backend.d";
import { useActor } from "./hooks/useActor";

// ─── Default site config ───────────────────────────────────────────────────
const DEFAULT_CONFIG: SiteConfig = {
  gameTitle: "CYBERSTRIKE",
  tagline: "THE FUTURE OF BATTLE ROYALE",
  twitterUrl: "https://x.com",
  discordUrl: "https://discord.gg",
  youtubeUrl: "https://youtube.com",
  copyrightName: "CyberStrike",
};

function mergeConfig(cfg: SiteConfig): SiteConfig {
  return {
    gameTitle: cfg.gameTitle || DEFAULT_CONFIG.gameTitle,
    tagline: cfg.tagline || DEFAULT_CONFIG.tagline,
    twitterUrl: cfg.twitterUrl || DEFAULT_CONFIG.twitterUrl,
    discordUrl: cfg.discordUrl || DEFAULT_CONFIG.discordUrl,
    youtubeUrl: cfg.youtubeUrl || DEFAULT_CONFIG.youtubeUrl,
    copyrightName: cfg.copyrightName || DEFAULT_CONFIG.copyrightName,
  };
}

// ─── Scroll-reveal wrapper ─────────────────────────────────────────────────
function FadeInUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Section heading ───────────────────────────────────────────────────────
function SectionTitle({
  children,
  accent = "cyan",
}: { children: React.ReactNode; accent?: "cyan" | "pink" | "gold" }) {
  const colorMap = {
    cyan: "text-cyber-cyan text-glow-cyan",
    pink: "text-cyber-pink text-glow-pink",
    gold: "text-cyber-gold text-glow-gold",
  };
  return (
    <div className="text-center mb-16">
      <h2
        className={`font-heading text-3xl md:text-5xl font-black tracking-widest uppercase ${colorMap[accent]}`}
      >
        {children}
      </h2>
      <div className="mt-4 mx-auto w-32 h-0.5 bg-gradient-to-r from-transparent via-current to-transparent opacity-70" />
    </div>
  );
}

// ─── Feature card ──────────────────────────────────────────────────────────
const features = [
  {
    icon: Globe,
    title: "Destructible Open World",
    desc: "5×5km fully destructible environment with 20+ distinct zones.",
  },
  {
    icon: Car,
    title: "Vehicle Combat",
    desc: "Cars, bikes, boats — full physics with ramming & drive-by mechanics.",
  },
  {
    icon: Target,
    title: "Advanced Ballistics",
    desc: "Per-weapon recoil patterns, bullet drop, and suppression mechanics.",
  },
  {
    icon: Cloud,
    title: "Real-time Weather",
    desc: "Dynamic storms, fog, and acid rain that shift combat meta instantly.",
  },
  {
    icon: Sparkles,
    title: "200K+ Particle Effects",
    desc: "Next-gen visual fidelity — explosions, neon dust, and holographic debris.",
  },
  {
    icon: Users,
    title: "Skill-based Matchmaking",
    desc: "MMR-driven brackets ensure fair, competitive matches every time.",
  },
];

function FeatureCard({
  icon: Icon,
  title,
  desc,
  delay,
}: { icon: React.ElementType; title: string; desc: string; delay: number }) {
  return (
    <FadeInUp delay={delay}>
      <div className="glass-card rounded-lg p-6 h-full group hover:border-cyber-cyan hover:glow-cyan transition-all duration-300 cursor-default">
        <div
          className="mb-4 w-12 h-12 rounded-sm flex items-center justify-center bg-cyber-card group-hover:glow-cyan transition-all duration-300"
          style={{
            background: "rgba(0,212,255,0.1)",
            border: "1px solid rgba(0,212,255,0.3)",
          }}
        >
          <Icon className="w-6 h-6 text-cyber-cyan" />
        </div>
        <h3 className="font-heading text-sm font-bold tracking-wider text-white mb-2 uppercase">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
      </div>
    </FadeInUp>
  );
}

// ─── Roadmap phase ─────────────────────────────────────────────────────────
const phases = [
  {
    num: "01",
    title: "Foundation",
    months: "MONTHS 1–2",
    status: "COMPLETE",
    color: "#00FF88",
    items: [
      "Core engine setup",
      "Stylish UI prototype",
      "Basic movement & shooting",
      "Map prototype (1km²)",
      "Weapon framework",
    ],
  },
  {
    num: "02",
    title: "Core Loop",
    months: "MONTHS 3–5",
    status: "IN PROGRESS",
    color: "#00D4FF",
    items: [
      "Full 5×5km map",
      "50-player server testing",
      "Vehicle system complete",
      "Character customization",
      "Battle pass prototype",
    ],
  },
  {
    num: "03",
    title: "Launch",
    months: "MONTHS 6–9",
    status: "UPCOMING",
    color: "#8892b0",
    items: [
      "100-player optimization",
      "Anti-cheat system",
      "Full monetization suite",
      "Soft launch testing",
      "App Store optimization",
    ],
  },
];

// ─── Admin Panel ──────────────────────────────────────────────────────────
function AdminPanel({
  config,
  onChange,
  onSave,
  saving,
}: {
  config: SiteConfig;
  onChange: (c: SiteConfig) => void;
  onSave: () => void;
  saving: boolean;
}) {
  const [open, setOpen] = useState(false);

  const playerUrl = window.location.href
    .replace(/[?&]admin=1(&|$)/, "$1")
    .replace(/[?&]$/, "");
  const adminUrl = window.location.href.includes("admin=1")
    ? window.location.href
    : `${window.location.href}${window.location.search ? "&" : "?"}admin=1`;

  const copy = (text: string, label: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => toast.success(`${label} copied!`));
  };

  const field = (id: keyof SiteConfig, label: string, placeholder: string) => (
    <div className="space-y-1.5">
      <Label
        htmlFor={id}
        className="font-mono text-xs tracking-widest uppercase"
        style={{ color: "#00D4FF" }}
      >
        {label}
      </Label>
      <Input
        id={id}
        value={config[id]}
        onChange={(e) => onChange({ ...config, [id]: e.target.value })}
        placeholder={placeholder}
        className="font-mono text-sm rounded-sm"
        style={{
          background: "rgba(0,0,0,0.5)",
          border: "1px solid rgba(0,212,255,0.3)",
          color: "white",
        }}
        data-ocid="admin.input"
      />
    </div>
  );

  return (
    <>
      {/* Toggle button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Admin settings"
        className="fixed bottom-6 right-6 z-[100] w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
        style={{
          background: "linear-gradient(135deg, #00D4FF, #0080FF)",
          boxShadow: "0 0 20px rgba(0,212,255,0.5)",
        }}
        data-ocid="admin.open_modal_button"
      >
        <Settings className="w-5 h-5 text-black" />
      </button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: 380 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 380 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 bottom-0 z-[99] w-full max-w-sm overflow-y-auto"
            style={{
              background: "#0A0A1A",
              borderLeft: "1px solid rgba(0,212,255,0.3)",
              boxShadow: "-10px 0 40px rgba(0,212,255,0.15)",
            }}
            data-ocid="admin.panel"
          >
            {/* Header */}
            <div
              className="sticky top-0 z-10 flex items-center justify-between px-5 py-4"
              style={{
                background: "#0A0A1A",
                borderBottom: "1px solid rgba(0,212,255,0.2)",
              }}
            >
              <span
                className="font-heading text-sm font-black tracking-widest uppercase"
                style={{ color: "#00D4FF" }}
              >
                ⚙ ADMIN PANEL
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-muted-foreground hover:text-white transition-colors"
                data-ocid="admin.close_button"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-6">
              {/* Links info box */}
              <div
                className="rounded-lg p-4 space-y-3"
                style={{
                  background: "rgba(255,215,0,0.06)",
                  border: "1px solid rgba(255,215,0,0.4)",
                }}
              >
                <p
                  className="font-heading text-xs font-bold tracking-widest uppercase"
                  style={{ color: "#FFD700" }}
                >
                  🔗 Share Links
                </p>
                <p className="font-mono text-xs text-muted-foreground leading-relaxed">
                  Players use the public link. You (the admin/buyer) use the
                  admin link to make changes.
                </p>

                {/* Player link */}
                <div
                  className="rounded p-3 space-y-1.5"
                  style={{
                    background: "rgba(0,0,0,0.4)",
                    border: "1px solid rgba(0,212,255,0.2)",
                  }}
                >
                  <p
                    className="font-mono text-xs tracking-widest"
                    style={{ color: "#00D4FF" }}
                  >
                    PLAYER LINK
                  </p>
                  <div className="flex items-center gap-2">
                    <p className="font-mono text-xs text-white break-all flex-1 leading-relaxed">
                      {playerUrl}
                    </p>
                    <button
                      type="button"
                      onClick={() => copy(playerUrl, "Player link")}
                      className="flex-shrink-0 text-muted-foreground hover:text-cyber-cyan transition-colors"
                      data-ocid="admin.secondary_button"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Admin link */}
                <div
                  className="rounded p-3 space-y-1.5"
                  style={{
                    background: "rgba(0,0,0,0.4)",
                    border: "1px solid rgba(255,215,0,0.3)",
                  }}
                >
                  <p
                    className="font-mono text-xs tracking-widest"
                    style={{ color: "#FFD700" }}
                  >
                    BUYER / ADMIN LINK
                  </p>
                  <div className="flex items-center gap-2">
                    <p className="font-mono text-xs text-white break-all flex-1 leading-relaxed">
                      {adminUrl}
                    </p>
                    <button
                      type="button"
                      onClick={() => copy(adminUrl, "Admin link")}
                      className="flex-shrink-0 text-muted-foreground hover:text-cyber-gold transition-colors"
                      data-ocid="admin.secondary_button"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Editable fields */}
              <div className="space-y-4">
                <p
                  className="font-heading text-xs font-bold tracking-widest uppercase"
                  style={{ color: "#00D4FF" }}
                >
                  Site Settings
                </p>
                {field("gameTitle", "Game Title", "CYBERSTRIKE")}
                {field(
                  "tagline",
                  "Hero Tagline",
                  "THE FUTURE OF BATTLE ROYALE",
                )}
                {field(
                  "twitterUrl",
                  "Twitter / X URL",
                  "https://x.com/yourgame",
                )}
                {field(
                  "discordUrl",
                  "Discord URL",
                  "https://discord.gg/yourserver",
                )}
                {field(
                  "youtubeUrl",
                  "YouTube URL",
                  "https://youtube.com/@yourgame",
                )}
                {field("copyrightName", "Copyright Name", "CyberStrike")}
              </div>

              <Button
                onClick={onSave}
                disabled={saving}
                className="w-full font-heading text-sm font-black tracking-widest uppercase py-5 rounded-sm"
                style={{
                  background: saving
                    ? "rgba(0,212,255,0.3)"
                    : "linear-gradient(135deg, #00D4FF, #0080FF)",
                  color: "#0A0A1A",
                  boxShadow: saving ? "none" : "0 0 20px rgba(0,212,255,0.4)",
                }}
                data-ocid="admin.save_button"
              >
                {saving ? "SAVING..." : "SAVE CHANGES"}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[98] bg-black/50"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────
export default function App() {
  const { actor, isFetching } = useActor();
  const [menuOpen, setMenuOpen] = useState(false);
  const [playerName, setPlayerName] = useState("");
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [scrolled, setScrolled] = useState(false);

  // Admin mode
  const isAdmin =
    new URLSearchParams(window.location.search).get("admin") === "1";
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_CONFIG);
  const [adminSaving, setAdminSaving] = useState(false);

  // Load siteConfig on mount
  useEffect(() => {
    if (!actor || isFetching) return;
    actor
      .getSiteConfig()
      .then((cfg) => setSiteConfig(mergeConfig(cfg)))
      .catch(() => {});
  }, [actor, isFetching]);

  // Save siteConfig
  const handleAdminSave = async () => {
    if (!actor) {
      toast.error("Connection error. Please try again.");
      return;
    }
    setAdminSaving(true);
    try {
      await actor.setSiteConfig(siteConfig);
      toast.success("Changes saved! Players will see the updated site.");
    } catch {
      toast.error("Failed to save. Please try again.");
    } finally {
      setAdminSaving(false);
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (!playerName.trim()) {
      setFormError("Player name is required.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setFormError("Valid email is required.");
      return;
    }
    if (!platform) {
      setFormError("Please select a platform.");
      return;
    }
    if (!actor) {
      toast.error("Connection error. Please try again.");
      return;
    }
    setSubmitting(true);
    try {
      await actor.submit({
        firstName: playerName.trim(),
        lastName: "",
        phone: platform,
        address: email.trim(),
        language: "",
      });
      setSubmitted(true);
      toast.success("You're in the queue!");
    } catch {
      toast.error("Failed to register. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const navLinks = [
    { label: "FEATURES", id: "features" },
    { label: "CHARACTERS", id: "characters" },
    { label: "MAP", id: "map" },
    { label: "ROADMAP", id: "roadmap" },
    { label: "PRE-REGISTER", id: "pre-register" },
  ];

  // Derive display title parts
  const rawTitle = siteConfig.gameTitle.toUpperCase();
  const midpoint = Math.ceil(rawTitle.length / 2);
  const titlePart1 = rawTitle.slice(0, midpoint);
  const titlePart2 = rawTitle.slice(midpoint);

  return (
    <div className="min-h-screen bg-cyber-dark text-foreground overflow-x-hidden">
      <Toaster theme="dark" />

      {/* Admin panel (only in admin mode) */}
      {isAdmin && (
        <AdminPanel
          config={siteConfig}
          onChange={setSiteConfig}
          onSave={handleAdminSave}
          saving={adminSaving}
        />
      )}

      {/* ── Sticky Nav ─────────────────────────────────────────────── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-nav" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="font-heading text-xl font-black tracking-widest text-cyber-cyan text-glow-cyan"
            data-ocid="nav.link"
          >
            {titlePart1}
            <Zap
              className="inline w-5 h-5 text-cyber-gold"
              style={{ verticalAlign: "-3px" }}
            />
            {titlePart2}
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <button
                type="button"
                key={l.id}
                onClick={() => scrollTo(l.id)}
                className={`font-mono text-xs font-bold tracking-widest transition-colors duration-200 hover:text-cyber-cyan ${
                  l.id === "pre-register"
                    ? "text-cyber-cyan border border-cyber-cyan px-3 py-1.5 rounded hover:glow-cyan"
                    : "text-muted-foreground"
                }`}
                data-ocid="nav.link"
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden text-cyber-cyan"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass-nav border-t border-cyber-cyan/20"
            >
              <div className="px-4 py-4 flex flex-col gap-4">
                {navLinks.map((l) => (
                  <button
                    type="button"
                    key={l.id}
                    onClick={() => scrollTo(l.id)}
                    className="font-mono text-sm text-left text-muted-foreground hover:text-cyber-cyan transition-colors"
                    data-ocid="nav.link"
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden scanline-overlay"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/cyberstrike-hero.dim_1400x800.jpg')",
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A2E]/70 via-[#1A1A2E]/50 to-[#1A1A2E]" />

        {/* Animated scan line */}
        <div
          className="absolute left-0 right-0 h-px opacity-30 z-10"
          style={{
            background:
              "linear-gradient(90deg, transparent, #00D4FF, transparent)",
            animation: "scanMove 4s linear infinite",
          }}
        />

        {/* Hero content */}
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          {/* Glitch title */}
          <div className="relative inline-block mb-6">
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-heading text-6xl sm:text-8xl lg:text-9xl font-black tracking-widest text-cyber-cyan text-glow-cyan uppercase leading-none"
            >
              {titlePart1}
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
              className="font-heading text-6xl sm:text-8xl lg:text-9xl font-black tracking-widest text-white uppercase leading-none"
            >
              {titlePart2}
            </motion.h1>
            {/* Glitch overlays */}
            <span
              aria-hidden
              className="absolute inset-0 font-heading text-6xl sm:text-8xl lg:text-9xl font-black tracking-widest text-cyber-pink uppercase leading-none flex flex-col"
              style={{ animation: "glitch 6s steps(1) infinite", opacity: 0.7 }}
            >
              <span>{titlePart1}</span>
              <span>{titlePart2}</span>
            </span>
            <span
              aria-hidden
              className="absolute inset-0 font-heading text-6xl sm:text-8xl lg:text-9xl font-black tracking-widest text-cyber-gold uppercase leading-none flex flex-col"
              style={{
                animation: "glitch2 7s steps(1) infinite",
                opacity: 0.5,
              }}
            >
              <span>{titlePart1}</span>
              <span>{titlePart2}</span>
            </span>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="font-mono text-lg sm:text-2xl tracking-[0.3em] text-cyber-pink text-glow-pink mb-8"
          >
            {siteConfig.tagline}
          </motion.p>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-6 mb-12"
          >
            {[
              { value: "100", label: "PLAYERS" },
              { value: "5×5 KM", label: "MAP" },
              { value: "150+", label: "SKINS" },
              { value: "60 FPS", label: "TARGET" },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col items-center">
                <span className="font-heading text-2xl font-black text-cyber-cyan text-glow-cyan">
                  {value}
                </span>
                <span className="font-mono text-xs text-muted-foreground tracking-widest">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <Button
              onClick={() => scrollTo("pre-register")}
              className="font-heading text-sm font-black tracking-widest uppercase px-10 py-6 text-base rounded-sm"
              style={{
                background: "linear-gradient(135deg, #00D4FF, #0080FF)",
                color: "#0A0A1A",
                animation: "pulseGlow 2.5s ease-in-out infinite",
              }}
              data-ocid="hero.primary_button"
            >
              PRE-REGISTER NOW
            </Button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cyber-cyan opacity-60"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────── */}
      <section
        id="features"
        className="py-24 bg-cyber-mid"
        style={{ background: "#16213E" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeInUp>
            <SectionTitle accent="cyan">CORE MECHANICS</SectionTitle>
          </FadeInUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <FeatureCard key={f.title} {...f} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Characters ───────────────────────────────────────────────── */}
      <section
        id="characters"
        className="py-24"
        style={{ background: "#1A1A2E" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeInUp>
            <SectionTitle accent="pink">150+ UNIQUE SKINS</SectionTitle>
          </FadeInUp>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeInUp delay={0.1}>
              <div className="animated-border rounded-lg overflow-hidden">
                <img
                  src="/assets/generated/cyberstrike-characters.dim_900x600.jpg"
                  alt="CyberStrike character skins showcase"
                  className="w-full h-auto block"
                />
              </div>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <div className="space-y-6">
                <p className="font-mono text-muted-foreground leading-relaxed">
                  Express your identity with a modular skin system spanning 150+
                  unique designs. From elite cybernetic soldiers to rogue street
                  fighters — every cosmetic is purely visual.
                </p>
                <div className="space-y-4">
                  {[
                    {
                      tier: "LEGENDARY",
                      count: "25 skins",
                      color: "#FFD700",
                      glow: "text-glow-gold text-cyber-gold",
                    },
                    {
                      tier: "EPIC",
                      count: "55 skins",
                      color: "#FF0080",
                      glow: "text-glow-pink text-cyber-pink",
                    },
                    {
                      tier: "RARE",
                      count: "70+ skins",
                      color: "#00D4FF",
                      glow: "text-glow-cyan text-cyber-cyan",
                    },
                  ].map(({ tier, count, color, glow }) => (
                    <div
                      key={tier}
                      className="flex items-center gap-4 glass-card rounded-sm px-4 py-3"
                      style={{ borderColor: `${color}30` }}
                    >
                      <div
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{
                          background: color,
                          boxShadow: `0 0 10px ${color}`,
                        }}
                      />
                      <span
                        className={`font-heading text-sm font-bold tracking-widest ${glow}`}
                      >
                        {tier}
                      </span>
                      <Badge
                        className="ml-auto font-mono text-xs"
                        style={{
                          background: `${color}20`,
                          color,
                          border: `1px solid ${color}40`,
                        }}
                      >
                        {count}
                      </Badge>
                    </div>
                  ))}
                </div>
                <p className="font-mono text-xs text-muted-foreground">
                  All skins unlockable through Battle Pass or Cosmetic Shop —
                  zero pay-to-win.
                </p>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* ── Map ──────────────────────────────────────────────────────── */}
      <section id="map" className="py-24" style={{ background: "#16213E" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeInUp>
            <SectionTitle accent="gold">5×5 KM OPEN WORLD</SectionTitle>
          </FadeInUp>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeInUp delay={0.2} className="order-2 md:order-1">
              <div className="space-y-6">
                {[
                  {
                    label: "DESTRUCTIBLE ENVIRONMENTS",
                    desc: "Every structure can be demolished. Walls, rooftops, bridges — reshape the battlefield.",
                  },
                  {
                    label: "VEHICLE SPAWN ZONES",
                    desc: "12 vehicle garages scattered across the map with cars, motorbikes, jet skis, and speedboats.",
                  },
                  {
                    label: "DYNAMIC WEATHER",
                    desc: "Acid rain cuts visibility. Sandstorms reroute rotations. Every match plays differently.",
                  },
                  {
                    label: "DAY/NIGHT CYCLE",
                    desc: "72-minute real-time cycle shifts combat to close-quarters as neon lights flicker on.",
                  },
                ].map(({ label, desc }) => (
                  <div
                    key={label}
                    className="border-l-2 border-cyber-gold pl-4"
                  >
                    <span className="font-heading text-xs font-bold tracking-widest text-cyber-gold text-glow-gold">
                      {label}
                    </span>
                    <p className="font-mono text-sm text-muted-foreground mt-1">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </FadeInUp>
            <FadeInUp delay={0.1} className="order-1 md:order-2">
              <div className="relative">
                <div
                  className="rounded-lg overflow-hidden"
                  style={{
                    border: "1px solid rgba(255,215,0,0.3)",
                    boxShadow: "0 0 30px rgba(255,215,0,0.15)",
                  }}
                >
                  <img
                    src="/assets/generated/cyberstrike-map.dim_900x600.jpg"
                    alt="CyberStrike 5x5km battle royale map"
                    className="w-full h-auto block"
                  />
                </div>
                <div
                  className="absolute top-3 right-3 font-mono text-xs text-cyber-gold bg-black/60 px-2 py-1 rounded"
                  style={{ border: "1px solid rgba(255,215,0,0.3)" }}
                >
                  v0.9 PRE-ALPHA
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* ── Roadmap ──────────────────────────────────────────────────── */}
      <section id="roadmap" className="py-24" style={{ background: "#1A1A2E" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeInUp>
            <SectionTitle accent="cyan">DEVELOPMENT ROADMAP</SectionTitle>
          </FadeInUp>
          <div className="grid md:grid-cols-3 gap-8">
            {phases.map((phase, i) => (
              <FadeInUp key={phase.num} delay={i * 0.15}>
                <div
                  className="glass-card rounded-lg p-6 h-full relative overflow-hidden"
                  style={{ borderColor: `${phase.color}30` }}
                >
                  {/* Phase number watermark */}
                  <span
                    className="absolute top-2 right-4 font-heading text-6xl font-black opacity-10 pointer-events-none"
                    style={{ color: phase.color }}
                  >
                    {phase.num}
                  </span>

                  <div className="mb-4">
                    <span
                      className="font-mono text-xs tracking-widest"
                      style={{ color: phase.color }}
                    >
                      {phase.months}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-black tracking-wide text-white mb-3 uppercase">
                    {phase.title}
                  </h3>

                  <Badge
                    className="mb-5 font-mono text-xs tracking-widest"
                    style={{
                      background: `${phase.color}20`,
                      color: phase.color,
                      border: `1px solid ${phase.color}50`,
                      animation:
                        phase.status === "IN PROGRESS"
                          ? "pulseGlow 2s ease-in-out infinite"
                          : undefined,
                    }}
                    data-ocid={`roadmap.item.${i + 1}`}
                  >
                    {phase.status}
                  </Badge>

                  <ul className="space-y-2">
                    {phase.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 font-mono text-sm text-muted-foreground"
                      >
                        <CheckCircle2
                          className="w-4 h-4 mt-0.5 flex-shrink-0"
                          style={{
                            color: phase.color,
                            opacity: phase.status === "UPCOMING" ? 0.4 : 1,
                          }}
                        />
                        <span
                          className={
                            phase.status === "UPCOMING" ? "opacity-50" : ""
                          }
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Battle Pass / Monetization ───────────────────────────────── */}
      <section className="py-24" style={{ background: "#0F3460" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeInUp>
            <SectionTitle accent="gold">PROGRESSION & REWARDS</SectionTitle>
          </FadeInUp>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Battle Pass */}
            <FadeInUp delay={0.1}>
              <div
                className="rounded-lg p-8 h-full"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,215,0,0.08) 0%, rgba(15,52,96,0.9) 100%)",
                  border: "1px solid rgba(255,215,0,0.3)",
                  boxShadow: "0 0 30px rgba(255,215,0,0.1)",
                }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-10 h-10 rounded-sm flex items-center justify-center"
                    style={{ background: "rgba(255,215,0,0.2)" }}
                  >
                    <Zap className="w-5 h-5 text-cyber-gold" />
                  </div>
                  <h3 className="font-heading text-xl font-black tracking-widest text-cyber-gold text-glow-gold uppercase">
                    Battle Pass
                  </h3>
                </div>
                <p className="font-mono text-sm text-muted-foreground mb-6 leading-relaxed">
                  Seasonal battle pass with 100 reward tiers. Earn XP through
                  matches, missions, and daily challenges. Free track included
                  for all players.
                </p>
                <ul className="space-y-3">
                  {[
                    "100 reward tiers per season",
                    "Exclusive seasonal skins & emotes",
                    "Gun wraps & animated sprays",
                    "In-game currency rewards",
                    "Free track + Premium track",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 font-mono text-sm text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-cyber-gold flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div
                  className="mt-8 pt-6 border-t"
                  style={{ borderColor: "rgba(255,215,0,0.2)" }}
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-3xl font-black text-cyber-gold text-glow-gold">
                      950
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      C-CREDITS / SEASON
                    </span>
                  </div>
                </div>
              </div>
            </FadeInUp>

            {/* Cosmetic Shop */}
            <FadeInUp delay={0.2}>
              <div
                className="rounded-lg p-8 h-full"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,0,128,0.08) 0%, rgba(15,52,96,0.9) 100%)",
                  border: "1px solid rgba(255,0,128,0.3)",
                  boxShadow: "0 0 30px rgba(255,0,128,0.1)",
                }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-10 h-10 rounded-sm flex items-center justify-center"
                    style={{ background: "rgba(255,0,128,0.2)" }}
                  >
                    <Sparkles className="w-5 h-5 text-cyber-pink" />
                  </div>
                  <h3 className="font-heading text-xl font-black tracking-widest text-cyber-pink text-glow-pink uppercase">
                    Cosmetic Shop
                  </h3>
                </div>
                <p className="font-mono text-sm text-muted-foreground mb-6 leading-relaxed">
                  Daily rotating cosmetic shop with limited-time offers. All
                  items are purely cosmetic — no pay-to-win mechanics
                  whatsoever.
                </p>
                <ul className="space-y-3">
                  {[
                    "Character skins & outfit sets",
                    "Weapon wraps & charms",
                    "Victory emotes & dances",
                    "Parachute trails & effects",
                    "Limited-time event bundles",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 font-mono text-sm text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-cyber-pink flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div
                  className="mt-8 pt-6 border-t"
                  style={{ borderColor: "rgba(255,0,128,0.2)" }}
                >
                  <span className="font-heading text-sm font-bold tracking-widest text-cyber-pink">
                    NEW ITEMS DAILY
                  </span>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* ── Pre-Registration Form ────────────────────────────────────── */}
      <section
        id="pre-register"
        className="py-24"
        style={{ background: "#1A1A2E" }}
      >
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          <FadeInUp>
            <SectionTitle accent="cyan">JOIN THE BETA</SectionTitle>
          </FadeInUp>
          <FadeInUp delay={0.1}>
            <div
              className="rounded-lg p-8"
              style={{
                background: "rgba(15,52,96,0.6)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(0,212,255,0.3)",
                boxShadow: "0 0 40px rgba(0,212,255,0.1)",
              }}
              data-ocid="register.panel"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                    data-ocid="register.success_state"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ duration: 0.6, repeat: 2 }}
                      className="mx-auto mb-6 w-16 h-16 rounded-full flex items-center justify-center"
                      style={{
                        background: "rgba(0,212,255,0.15)",
                        boxShadow: "0 0 30px rgba(0,212,255,0.4)",
                      }}
                    >
                      <CheckCircle2 className="w-8 h-8 text-cyber-cyan" />
                    </motion.div>
                    <h3 className="font-heading text-2xl font-black tracking-widest text-cyber-cyan text-glow-cyan mb-3">
                      YOU'RE IN THE QUEUE!
                    </h3>
                    <p className="font-mono text-sm text-muted-foreground">
                      We'll contact you at launch with early access details.
                      <br />
                      Stay locked.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <Label
                        htmlFor="playerName"
                        className="font-mono text-xs tracking-widest text-cyber-cyan uppercase"
                      >
                        Player Name
                      </Label>
                      <Input
                        id="playerName"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                        placeholder="Enter your callsign..."
                        className="bg-black/40 border-cyber-cyan/30 focus:border-cyber-cyan font-mono text-sm text-white placeholder:text-muted-foreground/50 rounded-sm"
                        autoComplete="nickname"
                        data-ocid="register.input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="font-mono text-xs tracking-widest text-cyber-cyan uppercase"
                      >
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="commander@cyberstrike.gg"
                        className="bg-black/40 border-cyber-cyan/30 focus:border-cyber-cyan font-mono text-sm text-white placeholder:text-muted-foreground/50 rounded-sm"
                        autoComplete="email"
                        data-ocid="register.input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="font-mono text-xs tracking-widest text-cyber-cyan uppercase">
                        Platform
                      </Label>
                      <Select value={platform} onValueChange={setPlatform}>
                        <SelectTrigger
                          className="bg-black/40 border-cyber-cyan/30 focus:border-cyber-cyan font-mono text-sm text-white rounded-sm"
                          data-ocid="register.select"
                        >
                          <SelectValue placeholder="Select your platform..." />
                        </SelectTrigger>
                        <SelectContent
                          className="font-mono text-sm"
                          style={{
                            background: "#0F3460",
                            border: "1px solid rgba(0,212,255,0.3)",
                          }}
                        >
                          <SelectItem value="Android">Android</SelectItem>
                          <SelectItem value="iOS">iOS</SelectItem>
                          <SelectItem value="Both">
                            Both (Android + iOS)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {formError && (
                      <p
                        className="font-mono text-xs text-red-400"
                        data-ocid="register.error_state"
                      >
                        {formError}
                      </p>
                    )}

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="w-full font-heading text-sm font-black tracking-widest uppercase py-6 rounded-sm"
                      style={{
                        background: submitting
                          ? "rgba(0,212,255,0.3)"
                          : "linear-gradient(135deg, #00D4FF, #0080FF)",
                        color: "#0A0A1A",
                        boxShadow: submitting
                          ? "none"
                          : "0 0 20px rgba(0,212,255,0.4)",
                      }}
                      data-ocid="register.submit_button"
                    >
                      {submitting ? "CONNECTING..." : "LOCK IN YOUR SPOT"}
                    </Button>

                    <p className="font-mono text-xs text-center text-muted-foreground">
                      No spam. Early access notifications only.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer
        className="py-12 border-t"
        style={{ background: "#0F3460", borderColor: "rgba(0,212,255,0.15)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col items-center md:items-start gap-2">
              <span className="font-heading text-xl font-black tracking-widest text-cyber-cyan text-glow-cyan">
                {titlePart1}
                <Zap
                  className="inline w-4 h-4 text-cyber-gold"
                  style={{ verticalAlign: "-2px" }}
                />
                {titlePart2}
              </span>
              <p className="font-mono text-xs text-muted-foreground">
                © {new Date().getFullYear()} {siteConfig.copyrightName}. All
                rights reserved.
              </p>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-5">
              <a
                href={siteConfig.twitterUrl}
                aria-label="Twitter"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-sm flex items-center justify-center text-muted-foreground hover:text-cyber-cyan transition-colors"
                style={{
                  background: "rgba(0,212,255,0.08)",
                  border: "1px solid rgba(0,212,255,0.2)",
                }}
                data-ocid="footer.link"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.discordUrl}
                aria-label="Discord"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-sm flex items-center justify-center text-muted-foreground hover:text-cyber-cyan transition-colors"
                style={{
                  background: "rgba(0,212,255,0.08)",
                  border: "1px solid rgba(0,212,255,0.2)",
                }}
                data-ocid="footer.link"
              >
                <SiDiscord className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.youtubeUrl}
                aria-label="YouTube"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-sm flex items-center justify-center text-muted-foreground hover:text-cyber-cyan transition-colors"
                style={{
                  background: "rgba(0,212,255,0.08)",
                  border: "1px solid rgba(0,212,255,0.2)",
                }}
                data-ocid="footer.link"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>

            <p className="font-mono text-xs text-muted-foreground text-center">
              Built with ❤ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyber-cyan hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
