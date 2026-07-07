import { useState, useMemo } from "react";
import {
  ShoppingCart, Menu, X, ChevronDown, ChevronRight, Check,
  Truck, ShieldCheck, RotateCcw, Star, ArrowRight, Lock,
  Package, Plus, Minus, CreditCard, MapPin, Leaf
} from "lucide-react";

/* ---------------------------------------------------------------
   DESIGN TOKENS
   ink: charcoal/graphite base · paper: warm-neutral white
   volt: the one accent, reserved for CTAs + key highlights
--------------------------------------------------------------- */
const TOKENS = {
  ink: "var(--ink)",
  inkSoft: "var(--inkSoft)",
  paper: "var(--paper)",
  panel: "var(--panel)",
  line: "var(--line)",
  textMute: "var(--textMute)",
  volt: "var(--volt)",
  voltDeep: "var(--voltDeep)",
  danger: "var(--danger)",
  imgBg: "var(--imgBg)",
  imgBlend: "var(--imgBlend)",
};

/* ---------------------------------------------------------------
   CATALOG
--------------------------------------------------------------- */
function sizeRun(withHalf) {
  const out = [];
  for (let s = 6; s <= 13; s += withHalf ? 0.5 : 1) out.push(s);
  return out;
}

const PRODUCTS = [
  {
    id: "surge3",
    name: "Velaro Surge 3",
    image: "/img/surge_3.png",
    line: "Running",
    tag: "Daily Trainer",
    price: 129,
    sizes: sizeRun(true),
    colorways: [
      { name: "Black/Volt", upper: "#202225", sole: TOKENS.volt },
      { name: "White/Grey", upper: "#EDEDEA", sole: "#9A9A95" },
      { name: "Navy/Orange", upper: "#1F2A44", sole: "#FF7A29" },
    ],
    proof: "240g · 32mm stack · 500+ mi lab-tested durability",
    useCase: "Best for: daily runs",
    specs: [["Weight", "240g"], ["Stack height", "32mm"], ["Durability", "500+ mi tested"]],
    family: ["black", "white", "bright"],
  },
  {
    id: "pulse-racer",
    name: "Velaro Pulse Racer",
    image: "/img/pulse_racer.png",
    line: "Running",
    tag: "Race Day",
    price: 220,
    sizes: sizeRun(true),
    colorways: [
      { name: "Volt/Black", upper: TOKENS.volt, sole: "#202225" },
      { name: "White/Red", upper: "#EDEDEA", sole: TOKENS.danger },
    ],
    proof: "Carbon plate + PEBA foam — 4.3% avg. energy return in independent lab test",
    useCase: "Best for: race day",
    specs: [["Plate", "Full-length carbon"], ["Foam", "PEBA"], ["Energy return", "4.3% avg, lab-tested"]],
    family: ["bright"],
  },
  {
    id: "forge-trainer",
    name: "Velaro Forge Trainer",
    image: "/img/forge_trainer.png",
    line: "Training",
    tag: "Gym & HIIT",
    price: 109,
    sizes: sizeRun(false),
    colorways: [
      { name: "Black/Grey", upper: "#202225", sole: "#8A8D90" },
      { name: "Grey/Volt", upper: "#6E7075", sole: TOKENS.volt },
    ],
    proof: "Flat, wide base for lateral stability — rated for lifting + HIIT",
    useCase: "Best for: gym & training",
    specs: [["Base", "Flat, wide platform"], ["Rated for", "Lifting + HIIT"]],
    family: ["black"],
  },
  {
    id: "ridge-gtx",
    name: "Velaro Ridge GTX",
    image: "/img/ridge_gtx.png",
    line: "Trail",
    tag: "Trail",
    price: 159,
    sizes: sizeRun(false),
    colorways: [
      { name: "Moss/Black", upper: "#4A5A3A", sole: "#202225" },
      { name: "Slate/Orange", upper: "#4B5560", sole: "#FF7A29" },
    ],
    proof: "GORE-TEX waterproofing + 4mm lugs — grip-tested on wet rock",
    useCase: "Best for: trail & wet weather",
    specs: [["Waterproofing", "GORE-TEX"], ["Lugs", "4mm"], ["Grip", "Wet-rock tested"]],
    family: ["earth"],
  },
  {
    id: "cruise-knit",
    name: "Velaro Cruise Knit",
    image: "/img/cruise_knit.png",
    line: "Lifestyle",
    tag: "Everyday",
    price: 89,
    sizes: sizeRun(false),
    colorways: [
      { name: "Sand", upper: "#D8CDB8", sole: "#EFE9DE" },
      { name: "Black", upper: "#202225", sole: "#3A3D40" },
      { name: "White", upper: "#EDEDEA", sole: "#D8D8D4" },
    ],
    proof: "Knit upper, machine-washable",
    useCase: "Best for: everyday & recovery",
    specs: [["Upper", "Knit"], ["Care", "Machine washable"]],
    family: ["earth", "black", "white"],
  },
  {
    id: "cruise-leather",
    name: "Velaro Cruise Leather",
    image: "/img/cruise_leather.png",
    line: "Lifestyle",
    tag: "Premium Everyday",
    price: 119,
    sizes: sizeRun(false),
    colorways: [
      { name: "Cognac", upper: "#8A4A2B", sole: "#3A2A1F" },
      { name: "Black", upper: "#202225", sole: "#2A2C2E" },
    ],
    proof: "Full-grain leather, re-soleable construction",
    useCase: "Best for: everyday, dress-casual",
    specs: [["Upper", "Full-grain leather"], ["Construction", "Re-soleable"]],
    family: ["earth", "black"],
  },
];

const LINES = ["Running", "Training", "Trail", "Lifestyle"];
const FAMILIES = [
  { id: "black", label: "Black" },
  { id: "white", label: "White/Grey" },
  { id: "bright", label: "Volt/Bright" },
  { id: "earth", label: "Earth tones" },
];

function inStock(product, size, colorIdx) {
  const maxSize = product.sizes[product.sizes.length - 1];
  return !(size === maxSize && colorIdx === 1);
}

function fmt(n) {
  return `$${n.toFixed(2)}`;
}

/* ---------------------------------------------------------------
   SHOE GRAPHIC — generic silhouette placeholder, recolorable
--------------------------------------------------------------- */
function ShoeGraphic({ upper, sole, size = 100, image }) {
  if (image) {
    return (
      <div className="w-full h-full flex items-center justify-center overflow-hidden rounded-xl" style={{ background: TOKENS.imgBg }}>
        <img src={image} alt="Shoe" className="w-full h-full object-contain" style={{ mixBlendMode: TOKENS.imgBlend }} />
      </div>
    );
  }
  return (
    <svg viewBox="0 0 200 120" width="100%" height="100%" style={{ maxWidth: size === 100 ? "none" : size }}>
      <path
        d="M10 95 C10 70, 35 68, 55 60 C75 52, 95 30, 120 25 C140 21, 158 28, 168 40 C176 50, 178 62, 190 66 C196 68, 196 78, 190 82 L20 100 C13 101, 10 99, 10 95 Z"
        fill={upper}
        stroke={TOKENS.ink}
        strokeOpacity="0.08"
        strokeWidth="2"
      />
      <path
        d="M12 96 L190 82 L192 92 C193 98, 188 104, 180 105 L25 112 C16 113, 10 106, 12 96 Z"
        fill={sole}
      />
      <path d="M60 58 C80 50, 98 32, 118 27" stroke={TOKENS.ink} strokeOpacity="0.15" strokeWidth="2" fill="none" />
    </svg>
  );
}

/* ---------------------------------------------------------------
   SHARED UI PIECES
--------------------------------------------------------------- */
function Logo({ dark }) {
  return (
    <div className="flex items-center gap-2 select-none">
      <div
        className="flex items-center justify-center rounded-md font-bold"
        style={{ width: 30, height: 30, background: TOKENS.volt, color: TOKENS.ink, fontFamily: "'Oswald', sans-serif" }}
      >
        V
      </div>
      <span
        className="text-lg tracking-wide font-bold"
        style={{ fontFamily: "'Oswald', sans-serif", color: dark ? TOKENS.paper : TOKENS.ink, letterSpacing: "0.03em" }}
      >
        VELARO
      </span>
    </div>
  );
}

function Pill({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-3 py-1.5 rounded-full text-sm font-medium border transition"
      style={{
        borderColor: active ? TOKENS.ink : TOKENS.line,
        background: active ? TOKENS.ink : "transparent",
        color: active ? TOKENS.paper : TOKENS.inkSoft,
      }}
    >
      {children}
    </button>
  );
}

function PrimaryButton({ children, onClick, full, style, disabled }) {
  return (
    <button
      onClick={disabled ? undefined : onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-bold px-8 py-4 transition-all duration-200 ${full ? "w-full" : ""}`}
      style={{
        background: TOKENS.volt,
        color: TOKENS.ink,
        fontFamily: "'Oswald', sans-serif",
        letterSpacing: "0.02em",
        fontSize: "1.05rem",
        boxShadow: "0 6px 24px rgba(198,255,61,0.35)",
        ...style,
      }}
    >
      {children}
    </button>
  );
}

function SectionLabel({ children }) {
  return (
    <div
      className="text-xs font-bold uppercase mb-3"
      style={{ letterSpacing: "0.14em", color: TOKENS.voltDeep }}
    >
      {children}
    </div>
  );
}

function ProofStrip() {
  const items = ["500+ mile durability tested", "Free returns, 30 days", "2-year sole warranty", "Carbon-neutral shipping"];
  return (
    <div className="w-full border-y animate-section animate-section-1" style={{ borderColor: TOKENS.line, background: TOKENS.panel }}>
      <div className="max-w-6xl mx-auto px-6 py-3 flex flex-wrap gap-x-8 gap-y-2 justify-center md:justify-between">
        {items.map((it) => (
          <div key={it} className="flex items-center gap-2 text-sm" style={{ color: TOKENS.inkSoft }}>
            <Check size={14} style={{ color: TOKENS.voltDeep }} />
            {it}
          </div>
        ))}
      </div>
    </div>
  );
}

function NavBar({ screen, goTo, cartCount, menuOpen, setMenuOpen }) {
  const links = [
    { id: "landing", label: "Home" },
    { id: "plp", label: "Shop" },
  ];

  return (
    <div className="sticky top-0 z-30 transition-colors" style={{ background: TOKENS.paper, borderBottom: `1px solid ${TOKENS.line}` }}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => goTo("landing")}><Logo /></button>
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => goTo(l.id)}
              className="text-sm font-medium"
              style={{ color: screen === l.id ? TOKENS.ink : TOKENS.textMute }}
            >
              {l.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => goTo("cart")} className="relative p-2" aria-label="Cart">
            <ShoppingCart size={22} color={TOKENS.ink} />
            {cartCount > 0 && (
              <span
                className="absolute -top-1 -right-1 text-[10px] font-bold rounded-full flex items-center justify-center"
                style={{ width: 17, height: 17, background: TOKENS.ink, color: TOKENS.volt }}
              >
                {cartCount}
              </span>
            )}
          </button>
          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-3" style={{ borderTop: `1px solid ${TOKENS.line}` }}>
          {links.map((l) => (
            <button key={l.id} onClick={() => { goTo(l.id); setMenuOpen(false); }} className="text-left text-sm font-medium py-2">
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-16" style={{ background: TOKENS.ink, color: TOKENS.paper }}>
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <Logo dark />
        <div className="flex gap-6 text-sm" style={{ color: "#B7BABD" }}>
          <span>Shipping & Returns</span>
          <span>Size Guide</span>
          <span>Contact</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------------
   LANDING PAGE
--------------------------------------------------------------- */
function LandingPage({ goTo }) {
  const props = [
    { title: "Fit that holds up", body: "Half sizes across our run line, so you buy your actual size — not the nearest one.", icon: Check },
    { title: "Durability we measure", body: "Every model logs 500+ miles in lab testing before it ships to you.", icon: ShieldCheck },
    { title: "One shoe per use case", body: "Running, training, trail, or everyday — built differently for each, not one sole for all.", icon: Leaf },
  ];
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden" style={{ background: TOKENS.ink }}>
        <div
          className="absolute inset-0 opacity-90"
          style={{ background: `linear-gradient(115deg, ${TOKENS.ink} 45%, #262A2E 100%)` }}
        />
        <div
          className="absolute"
          style={{
            right: "-10%", top: "-20%", width: "70%", height: "160%",
            background: TOKENS.volt, opacity: 0.08, transform: "rotate(-12deg)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-14 md:pt-24 md:pb-20 grid md:grid-cols-2 gap-10 items-center">
          <div className="hero-fade-in">
            <div className="text-xs font-bold uppercase mb-4" style={{ color: TOKENS.volt, letterSpacing: "0.16em" }}>
              Velaro Athletic
            </div>
            <h1
              className="text-4xl md:text-6xl font-bold leading-[1.05] mb-5"
              style={{ fontFamily: "'Oswald', sans-serif", color: TOKENS.paper, letterSpacing: "0.01em" }}
            >
              Built for the miles<br />you actually run.
            </h1>
            <p className="text-base md:text-lg mb-7 max-w-md" style={{ color: "#C7CACD" }}>
              Lab-tested cushioning, real durability data, and a fit guarantee —
              so you buy once and run for months.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-8">
              <PrimaryButton onClick={() => goTo("plp")}>
                Shop Velaro Shoes <ArrowRight size={17} />
              </PrimaryButton>
              <button className="text-sm font-medium underline underline-offset-4" style={{ color: "#C7CACD" }}>
                See how we test our shoes
              </button>
            </div>
            <div className="text-sm flex items-center gap-2" style={{ color: "#9AA0A4" }}>
              <Check size={15} style={{ color: TOKENS.volt }} />
              500+ mile durability tested · Free returns · 2-year sole warranty
            </div>
          </div>
          <div className="relative h-64 md:h-80 hero-fade-in" style={{ animationDelay: '0.15s' }}>
            <div className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle at 55% 50%, rgba(198,255,61,0.12) 0%, transparent 65%)` }} />
            <ShoeGraphic upper="#2A2D30" sole={TOKENS.volt} image="/img/hero-shoe.png" />
          </div>
        </div>
      </section>

      <ProofStrip />

      {/* VALUE PROPS */}
      <section className="max-w-6xl mx-auto px-6 py-16 animate-section animate-section-2">
        <SectionLabel>Why Velaro</SectionLabel>
        <div className="grid md:grid-cols-3 gap-8">
          {props.map((p) => (
            <div key={p.title}>
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center mb-4"
                style={{ background: TOKENS.panel }}
              >
                <p.icon size={19} style={{ color: TOKENS.ink }} />
              </div>
              <h3 className="font-bold text-lg mb-2" style={{ fontFamily: "'Oswald', sans-serif", color: TOKENS.ink }}>
                {p.title}
              </h3>
              <p className="text-sm" style={{ color: TOKENS.textMute }}>{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LINE SHOWCASE / SOCIAL PROOF */}
      <section style={{ background: TOKENS.panel }} className="animate-section animate-section-3">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <SectionLabel>Four lines, one standard</SectionLabel>
          <div className="grid md:grid-cols-3 gap-6">
            {[PRODUCTS[0], PRODUCTS[3], PRODUCTS[4]].map((p) => (
              <button
                key={p.id}
                onClick={() => goTo("plp")}
                className="text-left rounded-2xl p-6 card-hover"
                style={{ background: TOKENS.paper, border: `1px solid ${TOKENS.line}` }}
              >
                <div className="h-32 mb-4">
                  <ShoeGraphic upper={p.colorways[0].upper} sole={p.colorways[0].sole} image={p.image} />
                </div>
                <div className="text-xs font-bold uppercase mb-1" style={{ color: TOKENS.voltDeep, letterSpacing: "0.1em" }}>
                  {p.line}
                </div>
                <div className="font-bold mb-1" style={{ fontFamily: "'Oswald', sans-serif", color: TOKENS.ink }}>{p.name}</div>
                <div className="text-sm" style={{ color: TOKENS.textMute }}>{p.proof}</div>
              </button>
            ))}
          </div>
          <p className="text-xs mt-4" style={{ color: TOKENS.textMute }}>
            Sample copy shown for illustration — replace with verified customer proof before launch.
          </p>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center animate-section animate-section-3">
        <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: "'Oswald', sans-serif", color: TOKENS.ink }}>
          Six shoes. Every one lab-tested.
        </h2>
        <p className="mb-7 max-w-md mx-auto" style={{ color: TOKENS.textMute }}>
          Find the one built for how you actually move.
        </p>
        <PrimaryButton onClick={() => goTo("plp")}>
          Shop Velaro Shoes <ArrowRight size={17} />
        </PrimaryButton>
      </section>
    </div>
  );
}

/* ---------------------------------------------------------------
   PLP — PRODUCT LISTING PAGE
--------------------------------------------------------------- */
function PLPPage({ goToProduct }) {
  const [lineFilter, setLineFilter] = useState([]);
  const [priceFilter, setPriceFilter] = useState("all");
  const [familyFilter, setFamilyFilter] = useState([]);
  const [sort, setSort] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  function toggle(list, setList, val) {
    setList(list.includes(val) ? list.filter((v) => v !== val) : [...list, val]);
  }

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (lineFilter.length && !lineFilter.includes(p.line)) return false;
      if (familyFilter.length && !p.family.some((f) => familyFilter.includes(f))) return false;
      if (priceFilter === "under100" && p.price >= 100) return false;
      if (priceFilter === "100to160" && (p.price < 100 || p.price > 160)) return false;
      if (priceFilter === "over160" && p.price <= 160) return false;
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "trail") list = [...list].sort((a, b) => (b.line === "Trail") - (a.line === "Trail"));
    if (sort === "race") list = [...list].sort((a, b) => (b.tag === "Race Day") - (a.tag === "Race Day"));
    return list;
  }, [lineFilter, familyFilter, priceFilter, sort]);

  const FilterPanel = (
    <div className="space-y-7">
      <div>
        <div className="text-xs font-bold uppercase mb-3" style={{ letterSpacing: "0.1em", color: TOKENS.ink }}>Line</div>
        <div className="flex flex-wrap gap-2">
          {LINES.map((l) => (
            <Pill key={l} active={lineFilter.includes(l)} onClick={() => toggle(lineFilter, setLineFilter, l)}>{l}</Pill>
          ))}
        </div>
      </div>
      <div>
        <div className="text-xs font-bold uppercase mb-3" style={{ letterSpacing: "0.1em", color: TOKENS.ink }}>Price</div>
        <div className="flex flex-col gap-2">
          {[
            ["all", "All prices"],
            ["under100", "Under $100"],
            ["100to160", "$100 – $160"],
            ["over160", "$160+"],
          ].map(([val, label]) => (
            <label key={val} className="flex items-center gap-2 text-sm cursor-pointer" style={{ color: TOKENS.inkSoft }}>
              <input type="radio" name="price" checked={priceFilter === val} onChange={() => setPriceFilter(val)} />
              {label}
            </label>
          ))}
        </div>
      </div>
      <div>
        <div className="text-xs font-bold uppercase mb-3" style={{ letterSpacing: "0.1em", color: TOKENS.ink }}>Colorway family</div>
        <div className="flex flex-wrap gap-2">
          {FAMILIES.map((f) => (
            <Pill key={f.id} active={familyFilter.includes(f.id)} onClick={() => toggle(familyFilter, setFamilyFilter, f.id)}>{f.label}</Pill>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
        <div>
          <SectionLabel>Full catalog</SectionLabel>
          <h1 className="text-3xl font-bold" style={{ fontFamily: "'Oswald', sans-serif", color: TOKENS.ink }}>Shop all shoes</h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            className="md:hidden flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border"
            style={{ borderColor: TOKENS.line }}
            onClick={() => setFiltersOpen(true)}
          >
            Filters
          </button>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none pl-4 pr-9 py-2.5 rounded-full text-sm font-medium border cursor-pointer"
              style={{ borderColor: TOKENS.line, color: TOKENS.ink, background: TOKENS.paper }}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="trail">Best for trail</option>
              <option value="race">Best for race day</option>
            </select>
            <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: TOKENS.textMute }} />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-[220px_1fr] gap-10">
        <div className="hidden md:block">{FilterPanel}</div>

        <div>
          <div className="text-sm mb-4" style={{ color: TOKENS.textMute }}>{filtered.length} shoes</div>
          {filtered.length === 0 ? (
            <div className="py-16 text-center rounded-2xl" style={{ background: TOKENS.panel }}>
              <p className="font-medium mb-1" style={{ color: TOKENS.ink }}>No shoes match those filters.</p>
              <p className="text-sm" style={{ color: TOKENS.textMute }}>Try clearing a filter to see more of the catalog.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  onClick={() => goToProduct(p.id)}
                  className="text-left rounded-2xl overflow-hidden card-hover"
                  style={{ border: `1px solid ${TOKENS.line}`, background: TOKENS.paper }}
                >
                  <div className="h-36 p-5 relative" style={{ background: TOKENS.panel }}>
                    <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 50% 60%, rgba(198,255,61,0.06) 0%, transparent 60%)` }} />
                    <ShoeGraphic upper={p.colorways[0].upper} sole={p.colorways[0].sole} image={p.image} />
                  </div>
                  <div className="p-4">
                    <div className="text-[11px] font-bold uppercase mb-1" style={{ color: TOKENS.voltDeep, letterSpacing: "0.1em" }}>
                      {p.line} · {p.tag}
                    </div>
                    <div className="font-bold mb-1" style={{ fontFamily: "'Oswald', sans-serif", color: TOKENS.ink }}>{p.name}</div>
                    <div className="text-sm mb-2" style={{ color: TOKENS.textMute }}>{p.useCase}</div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold" style={{ color: TOKENS.ink }}>{fmt(p.price)}</span>
                      <div className="flex flex-wrap gap-1 shrink-0">
                        {p.colorways.slice(0, 3).map((c) => (
                          <span key={c.name} className="w-4 h-4 rounded-full border shrink-0" style={{ background: c.upper, borderColor: TOKENS.line }} title={c.name} />
                        ))}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-40 md:hidden filter-drawer-backdrop" style={{ background: "rgba(0,0,0,0.45)" }} onClick={() => setFiltersOpen(false)}>
          <div
            className="absolute right-0 top-0 bottom-0 w-[82%] max-w-xs p-6 overflow-y-auto filter-drawer-panel"
            style={{ background: `rgba(252,252,251,0.92)`, backdropFilter: 'blur(20px) saturate(1.4)', WebkitBackdropFilter: 'blur(20px) saturate(1.4)', borderLeft: `1px solid rgba(226,225,221,0.5)` }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <span className="font-bold" style={{ fontFamily: "'Oswald', sans-serif" }}>Filters</span>
              <button onClick={() => setFiltersOpen(false)}><X size={20} /></button>
            </div>
            {FilterPanel}
            <PrimaryButton full onClick={() => setFiltersOpen(false)} style={{ marginTop: 28 }}>Show {filtered.length} results</PrimaryButton>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------
   PDP — PRODUCT DETAIL PAGE
--------------------------------------------------------------- */
function PDPPage({ product, goToProduct, addToCart, goTo }) {
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState(null);
  const [added, setAdded] = useState(false);
  const color = product.colorways[colorIdx];

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  function handleAdd() {
    if (!size) return;
    addToCart({ productId: product.id, size, colorway: color.name });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="text-sm mb-6 flex items-center gap-1" style={{ color: TOKENS.textMute }}>
        <button onClick={() => goTo("plp")} className="hover:underline">Shop</button>
        <ChevronRight size={13} />
        <span style={{ color: TOKENS.ink }}>{product.name}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Gallery */}
        <div>
          <div className="h-72 md:h-96 rounded-2xl p-8 mb-3 relative" style={{ background: TOKENS.panel }}>
            <div className="absolute inset-0 rounded-2xl" style={{ background: `radial-gradient(circle at 55% 50%, rgba(198,255,61,0.08) 0%, transparent 55%)` }} />
            <ShoeGraphic upper={color.upper} sole={color.sole} image={product.image} />
          </div>
          <div className="flex gap-3">
            {product.colorways.map((c, i) => (
              <button
                key={c.name}
                onClick={() => { setColorIdx(i); setSize(null); }}
                className="h-16 w-16 rounded-xl p-2 border-2"
                style={{ background: TOKENS.panel, borderColor: i === colorIdx ? TOKENS.ink : "transparent" }}
              >
                <ShoeGraphic upper={c.upper} sole={c.sole} image={product.image} />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="text-xs font-bold uppercase mb-2" style={{ color: TOKENS.voltDeep, letterSpacing: "0.1em" }}>
            {product.line} · {product.tag}
          </div>
          <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: "'Oswald', sans-serif", color: TOKENS.ink }}>{product.name}</h1>
          <div className="text-2xl font-bold mb-4" style={{ color: TOKENS.ink }}>{fmt(product.price)}</div>
          <p className="text-sm mb-6" style={{ color: TOKENS.textMute }}>{product.proof}</p>

          {/* Colorway */}
          <div className="mb-6">
            <div className="text-sm font-bold mb-2" style={{ color: TOKENS.ink }}>Colorway: <span className="font-normal" style={{ color: TOKENS.textMute }}>{color.name}</span></div>
          </div>

          {/* Size */}
          <div className="mb-6">
            <div className="text-sm font-bold mb-2" style={{ color: TOKENS.ink }}>Size {size && <span className="font-normal" style={{ color: TOKENS.textMute }}>— US {size}</span>}</div>
            <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
              {product.sizes.map((s) => {
                const ok = inStock(product, s, colorIdx);
                const selected = size === s;
                return (
                  <button
                    key={s}
                    disabled={!ok}
                    onClick={() => setSize(s)}
                    className="py-2 rounded-lg text-sm font-medium border relative"
                    style={{
                      borderColor: selected ? TOKENS.ink : TOKENS.line,
                      background: selected ? TOKENS.ink : "transparent",
                      color: !ok ? "#C7C7C3" : selected ? TOKENS.paper : TOKENS.inkSoft,
                      textDecoration: !ok ? "line-through" : "none",
                      cursor: ok ? "pointer" : "not-allowed",
                    }}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
            {!size && <div className="text-xs mt-2" style={{ color: TOKENS.textMute }}>Select a size to add to cart.</div>}
          </div>

          <PrimaryButton full onClick={handleAdd} style={{ opacity: size ? 1 : 0.45, cursor: size ? "pointer" : "not-allowed" }}>
            <span className={added ? "atc-pulse" : ""}>
              {added ? <><Check size={17} /> Added to cart</> : <>Add to Cart — {fmt(product.price)}</>}
            </span>
          </PrimaryButton>

          <div className="flex items-center gap-5 mt-5 text-xs" style={{ color: TOKENS.textMute }}>
            <span className="flex items-center gap-1"><Truck size={13} /> Free shipping</span>
            <span className="flex items-center gap-1"><RotateCcw size={13} /> 30-day returns</span>
            <span className="flex items-center gap-1"><ShieldCheck size={13} /> 2-yr warranty</span>
          </div>

          {/* Specs / proof — placed after ATC so button stays above the fold */}
          <div className="rounded-xl p-4 mt-6" style={{ background: TOKENS.panel }}>
            <div className="text-xs font-bold uppercase mb-3" style={{ letterSpacing: "0.08em", color: TOKENS.ink }}>Spec sheet</div>
            <div className="space-y-1.5">
              {product.specs.map(([k, v]) => (
                <div key={k} className="flex justify-between text-sm">
                  <span style={{ color: TOKENS.textMute }}>{k}</span>
                  <span className="font-medium" style={{ color: TOKENS.ink }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-16 max-w-2xl">
        <SectionLabel>Reviews (sample copy — placeholder)</SectionLabel>
        <div className="space-y-5">
          {[
            { name: "J. Alvarez", body: "Ran a half marathon in the Surge 3 and my knees felt better than after my old pair. Sizing ran true for me." },
            { name: "K. Ojo", body: "Good midfoot lockdown. Wish there was a narrow-width option, but the fit works for my normal-width foot." },
          ].map((r) => (
            <div key={r.name} className="pb-5" style={{ borderBottom: `1px solid ${TOKENS.line}` }}>
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={13} fill={TOKENS.voltDeep} color={TOKENS.voltDeep} />)}
              </div>
              <p className="text-sm mb-1" style={{ color: TOKENS.inkSoft }}>{r.body}</p>
              <span className="text-xs font-medium" style={{ color: TOKENS.textMute }}>{r.name}, verified buyer (placeholder)</span>
            </div>
          ))}
        </div>
      </div>

      {/* Cross-sell */}
      <div className="mt-16">
        <SectionLabel>You might also like</SectionLabel>
        <div className="grid sm:grid-cols-3 gap-6">
          {related.map((p) => (
            <button
              key={p.id}
              onClick={() => goToProduct(p.id)}
              className="text-left rounded-2xl overflow-hidden"
              style={{ border: `1px solid ${TOKENS.line}` }}
            >
              <div className="h-32 p-5" style={{ background: TOKENS.panel }}>
                <ShoeGraphic upper={p.colorways[0].upper} sole={p.colorways[0].sole} image={p.image} />
              </div>
              <div className="p-4">
                <div className="font-bold text-sm mb-1" style={{ fontFamily: "'Oswald', sans-serif", color: TOKENS.ink }}>{p.name}</div>
                <div className="text-xs" style={{ color: TOKENS.textMute }}>{p.useCase}</div>
                <div className="font-bold text-sm mt-1" style={{ color: TOKENS.ink }}>{fmt(p.price)}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   CART
--------------------------------------------------------------- */
function CartPage({ cart, updateQty, removeItem, goTo }) {
  const items = cart.map((c) => ({ ...c, product: PRODUCTS.find((p) => p.id === c.productId) }));
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const shipping = subtotal > 0 ? 0 : 0;

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <Package size={40} style={{ color: TOKENS.textMute, margin: "0 auto 16px" }} />
        <h1 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Oswald', sans-serif", color: TOKENS.ink }}>Your cart is empty</h1>
        <p className="mb-6" style={{ color: TOKENS.textMute }}>Find a shoe built for how you move.</p>
        <PrimaryButton onClick={() => goTo("plp")}>Shop Velaro Shoes</PrimaryButton>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8" style={{ fontFamily: "'Oswald', sans-serif", color: TOKENS.ink }}>Your cart</h1>
      <div className="grid md:grid-cols-[1fr_320px] gap-10">
        <div className="space-y-5">
          {items.map((i) => (
            <div key={i.key} className="flex gap-4 pb-5" style={{ borderBottom: `1px solid ${TOKENS.line}` }}>
              <div className="w-24 h-20 rounded-xl p-2 shrink-0" style={{ background: TOKENS.panel }}>
                <ShoeGraphic
                  upper={i.product.colorways.find((c) => c.name === i.colorway)?.upper || i.product.colorways[0].upper}
                  sole={i.product.colorways.find((c) => c.name === i.colorway)?.sole || i.product.colorways[0].sole}
                  image={i.product.image}
                />
              </div>
              <div className="flex-1">
                <div className="font-bold" style={{ fontFamily: "'Oswald', sans-serif", color: TOKENS.ink }}>{i.product.name}</div>
                <div className="text-sm mb-2" style={{ color: TOKENS.textMute }}>{i.colorway} · Size {i.size}</div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center border rounded-full" style={{ borderColor: TOKENS.line }}>
                    <button className="p-1.5" onClick={() => updateQty(i.key, Math.max(1, i.qty - 1))}><Minus size={13} /></button>
                    <span className="w-6 text-center text-sm">{i.qty}</span>
                    <button className="p-1.5" onClick={() => updateQty(i.key, i.qty + 1)}><Plus size={13} /></button>
                  </div>
                  <button onClick={() => removeItem(i.key)} className="text-xs font-medium underline" style={{ color: TOKENS.textMute }}>Remove</button>
                </div>
              </div>
              <div className="font-bold text-sm" style={{ color: TOKENS.ink }}>{fmt(i.product.price * i.qty)}</div>
            </div>
          ))}
          <button onClick={() => goTo("plp")} className="text-sm font-medium underline" style={{ color: TOKENS.ink }}>
            ← Continue shopping
          </button>
        </div>

        <div className="rounded-2xl p-6 h-fit" style={{ background: TOKENS.panel }}>
          <div className="flex justify-between text-sm mb-2">
            <span style={{ color: TOKENS.textMute }}>Subtotal</span>
            <span style={{ color: TOKENS.ink }}>{fmt(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm mb-4">
            <span style={{ color: TOKENS.textMute }}>Shipping</span>
            <span style={{ color: TOKENS.voltDeep }}>Free</span>
          </div>
          <div className="flex justify-between font-bold text-lg mb-5 pt-4" style={{ borderTop: `1px solid ${TOKENS.line}`, color: TOKENS.ink }}>
            <span>Total</span>
            <span>{fmt(subtotal + shipping)}</span>
          </div>
          <PrimaryButton full onClick={() => goTo("checkout")}>Checkout <ArrowRight size={16} /></PrimaryButton>
          <div className="mt-5 space-y-2 text-xs" style={{ color: TOKENS.textMute }}>
            <div className="flex items-center gap-2"><RotateCcw size={13} /> Free returns within 30 days</div>
            <div className="flex items-center gap-2"><ShieldCheck size={13} /> 2-year sole warranty on every pair</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   CHECKOUT
--------------------------------------------------------------- */
function CheckoutPage({ cart, onPlaceOrder }) {
  const items = cart.map((c) => ({ ...c, product: PRODUCTS.find((p) => p.id === c.productId) }));
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8" style={{ fontFamily: "'Oswald', sans-serif", color: TOKENS.ink }}>Checkout</h1>
      <div className="grid md:grid-cols-[1fr_320px] gap-10">
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MapPin size={16} style={{ color: TOKENS.ink }} />
              <span className="font-bold text-sm" style={{ color: TOKENS.ink }}>Shipping address</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <input placeholder="Full name" className="col-span-2 border rounded-lg px-3 py-2.5 text-sm" style={{ borderColor: TOKENS.line }} />
              <input placeholder="Address" className="col-span-2 border rounded-lg px-3 py-2.5 text-sm" style={{ borderColor: TOKENS.line }} />
              <input placeholder="City" className="border rounded-lg px-3 py-2.5 text-sm" style={{ borderColor: TOKENS.line }} />
              <input placeholder="ZIP code" className="border rounded-lg px-3 py-2.5 text-sm" style={{ borderColor: TOKENS.line }} />
            </div>
          </div>

          <div>
            <div className="font-bold text-sm mb-4" style={{ color: TOKENS.ink }}>Shipping method</div>
            <label className="flex items-center justify-between border rounded-xl px-4 py-3 cursor-pointer" style={{ borderColor: TOKENS.ink }}>
              <span className="flex items-center gap-2 text-sm"><input type="radio" name="ship" defaultChecked /> Standard (3–5 days)</span>
              <span className="text-sm font-medium" style={{ color: TOKENS.voltDeep }}>Free</span>
            </label>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4">
              <CreditCard size={16} style={{ color: TOKENS.ink }} />
              <span className="font-bold text-sm" style={{ color: TOKENS.ink }}>Payment</span>
              <Lock size={13} style={{ color: TOKENS.textMute }} />
            </div>
            <div className="grid gap-3">
              <input placeholder="Card number" className="border rounded-lg px-3 py-2.5 text-sm" style={{ borderColor: TOKENS.line }} />
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="MM / YY" className="border rounded-lg px-3 py-2.5 text-sm" style={{ borderColor: TOKENS.line }} />
                <input placeholder="CVC" className="border rounded-lg px-3 py-2.5 text-sm" style={{ borderColor: TOKENS.line }} />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-3 text-xs" style={{ color: TOKENS.textMute }}>
              <ShieldCheck size={13} /> Secure, encrypted checkout · Visa · Mastercard · PayPal
            </div>
          </div>
        </div>

        <div className="rounded-2xl p-6 h-fit" style={{ background: TOKENS.panel }}>
          <div className="text-sm font-bold mb-3" style={{ color: TOKENS.ink }}>Order summary</div>
          {items.map((i) => (
            <div key={i.key} className="flex justify-between text-sm mb-2">
              <span style={{ color: TOKENS.textMute }}>{i.product.name} × {i.qty}</span>
              <span style={{ color: TOKENS.ink }}>{fmt(i.product.price * i.qty)}</span>
            </div>
          ))}
          <div className="flex justify-between font-bold text-lg mt-3 pt-3" style={{ borderTop: `1px solid ${TOKENS.line}`, color: TOKENS.ink }}>
            <span>Total</span><span>{fmt(subtotal)}</span>
          </div>
          <PrimaryButton full onClick={onPlaceOrder} style={{ marginTop: 20 }}>Place order</PrimaryButton>
          <div className="flex items-center gap-2 mt-4 text-xs" style={{ color: TOKENS.textMute }}>
            <RotateCcw size={13} /> Free returns within 30 days
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   ORDER CONFIRMATION
--------------------------------------------------------------- */
function ConfirmationPage({ orderNumber, cart, goTo }) {
  const items = cart.map((c) => ({ ...c, product: PRODUCTS.find((p) => p.id === c.productId) }));
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  return (
    <div className="max-w-2xl mx-auto px-6 py-16 text-center">
      <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: TOKENS.volt }}>
        <Check size={26} color={TOKENS.ink} />
      </div>
      <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: "'Oswald', sans-serif", color: TOKENS.ink }}>Order confirmed</h1>
      <p className="mb-1" style={{ color: TOKENS.textMute }}>Order #{orderNumber}</p>
      <p className="mb-8 text-sm" style={{ color: TOKENS.textMute }}>A confirmation email is on its way to you.</p>

      <div className="rounded-2xl p-6 text-left mb-8" style={{ background: TOKENS.panel }}>
        {items.map((i) => (
          <div key={i.key} className="flex justify-between text-sm mb-2">
            <span style={{ color: TOKENS.textMute }}>{i.product.name} · {i.colorway} · Sz {i.size} × {i.qty}</span>
            <span style={{ color: TOKENS.ink }}>{fmt(i.product.price * i.qty)}</span>
          </div>
        ))}
        <div className="flex justify-between font-bold pt-3 mt-2" style={{ borderTop: `1px solid ${TOKENS.line}`, color: TOKENS.ink }}>
          <span>Total</span><span>{fmt(subtotal)}</span>
        </div>
      </div>

      <div className="text-left mb-10">
        <div className="text-xs font-bold uppercase mb-4" style={{ letterSpacing: "0.1em", color: TOKENS.ink }}>What happens next</div>
        <div className="space-y-4">
          {[
            ["Processing", "We're preparing your order now — usually within 24 hours."],
            ["Shipping", "Standard shipping, arriving in 3–5 business days."],
            ["Delivery", "You'll get a tracking link by email once it ships."],
          ].map(([title, body], idx) => (
            <div key={title} className="flex gap-3">
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{ background: TOKENS.ink, color: TOKENS.volt }}>{idx + 1}</div>
              <div>
                <div className="font-bold text-sm" style={{ color: TOKENS.ink }}>{title}</div>
                <div className="text-sm" style={{ color: TOKENS.textMute }}>{body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl p-5 mb-6" style={{ border: `1px solid ${TOKENS.line}` }}>
        <p className="text-sm mb-3" style={{ color: TOKENS.inkSoft }}>
          Create an account to track this order and save your size for next time.
        </p>
        <button className="text-sm font-bold underline" style={{ color: TOKENS.ink }}>Create account</button>
      </div>

      <button onClick={() => goTo("landing")} className="text-sm font-medium underline" style={{ color: TOKENS.textMute }}>
        Back to home
      </button>
    </div>
  );
}

/* ---------------------------------------------------------------
   APP ROOT
--------------------------------------------------------------- */
export default function App() {
  const [screen, setScreen] = useState("landing");
  const [productId, setProductId] = useState(PRODUCTS[0].id);
  const [cart, setCart] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [orderNumber] = useState(() => `VLR-${Math.floor(100000 + Math.random() * 900000)}`);

  function goTo(s) {
    setScreen(s);
    setMenuOpen(false);
    window.scrollTo?.(0, 0);
  }
  function goToProduct(id) {
    setProductId(id);
    goTo("pdp");
  }
  function addToCart({ productId, size, colorway }) {
    const key = `${productId}-${size}-${colorway}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { key, productId, size, colorway, qty: 1 }];
    });
  }
  function updateQty(key, qty) {
    setCart((prev) => prev.map((i) => (i.key === key ? { ...i, qty } : i)));
  }
  function removeItem(key) {
    setCart((prev) => prev.filter((i) => i.key !== key));
  }
  function placeOrder() {
    goTo("confirmation");
  }

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const activeProduct = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

  return (
    <div className="overflow-x-hidden transition-colors" style={{ fontFamily: "'Inter', sans-serif", background: TOKENS.paper, minHeight: "100vh", color: TOKENS.ink }}>
      <style>{`
        select { font-family: 'Inter', sans-serif; }
        input { outline: none; font-family: 'Inter', sans-serif; }
        input:focus { border-color: ${TOKENS.ink} !important; }
        button:focus-visible, a:focus-visible { outline: 2px solid ${TOKENS.ink}; outline-offset: 2px; }

        /* Hero fade-in animation */
        @keyframes heroFadeIn {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-fade-in {
          animation: heroFadeIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        /* Card hover micro-animation */
        .card-hover {
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;
        }
        .card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(28,31,34,0.10);
        }

        /* CTA hover glow */
        button[class*="rounded-full"][style*="background"] {
          transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
        }
        button[class*="rounded-full"][style*="C6FF3D"]:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 28px rgba(198,255,61,0.45);
        }

        /* ATC added pulse */
        @keyframes atcPulse {
          0%   { transform: scale(1); }
          40%  { transform: scale(1.06); }
          100% { transform: scale(1); }
        }
        .atc-pulse {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          animation: atcPulse 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* Filter drawer slide-in */
        .filter-drawer-backdrop {
          animation: fadeIn 0.2s ease;
        }
        .filter-drawer-panel {
          animation: slideInRight 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to   { transform: translateX(0); }
        }
      `}</style>

      {screen !== "confirmation" && (
        <NavBar screen={screen} goTo={goTo} cartCount={cartCount} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      )}

      {screen === "landing" && <LandingPage goTo={goTo} />}
      {screen === "plp" && <PLPPage goToProduct={goToProduct} />}
      {screen === "pdp" && <PDPPage product={activeProduct} goToProduct={goToProduct} goTo={goTo} addToCart={addToCart} />}
      {screen === "cart" && <CartPage cart={cart} updateQty={updateQty} removeItem={removeItem} goTo={goTo} />}
      {screen === "checkout" && <CheckoutPage cart={cart} onPlaceOrder={placeOrder} />}
      {screen === "confirmation" && <ConfirmationPage orderNumber={orderNumber} cart={cart} goTo={goTo} />}

      {screen !== "confirmation" && <Footer />}
    </div>
  );
}
