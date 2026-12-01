import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import BookingDialog from "@/components/BookingDialog";
import suaveSts from "@/assets/suave-sts.jpg";

type Category = "Sports" | "Events" | "Lifestyle";

const work: { src: string; title: string; category: Category; wide?: boolean; pos?: string }[] = [
  { src: "/suave/takedown.jpg", title: "Takedown", category: "Sports", wide: true },
  { src: "/54714191642_027527d4fa_b.jpg", title: "Game Night", category: "Sports" },
  { src: "/suave/she-said-yes.jpg", title: "She Said Yes", category: "Lifestyle" },
  { src: "/DSC07881.jpg", title: "Behind the Decks", category: "Events" },
  { src: "/suave/locked-in.jpg", title: "Locked In", category: "Sports" },
  { src: "/suave/parade-day.jpg", title: "Parade Day", category: "Lifestyle" },
  { src: "/suave/gala-night.jpg", title: "Gala Night", category: "Events", wide: true },
  { src: "/DSC06511-Enhanced-NR-2.jpg", title: "In Session", category: "Lifestyle" },
  { src: "/suave/chalk-up.jpg", title: "Chalk Up", category: "Sports" },
  { src: "/suave/run-it-back.jpg", title: "Run It Back", category: "Sports" },
  { src: "/DSC07857.jpg", title: "After Hours", category: "Lifestyle" },
  { src: "/DSC09481.jpg", title: "Fresh Cut", category: "Lifestyle" },
  { src: "/DSC05775.jpg", title: "The Grind", category: "Sports" },
];

const filters: ("All" | Category)[] = ["All", "Sports", "Events", "Lifestyle"];

const services = [
  {
    n: "01",
    title: "Events & Nightlife",
    body: "Parties, club nights, DJ sets and live shows. Photos and video that capture the energy in the room.",
  },
  {
    n: "02",
    title: "Sports & Athletes",
    body: "Game-day coverage, highlight shots and training content for players, teams and leagues.",
  },
  {
    n: "03",
    title: "Portraits & Moments",
    body: "Proposals, galas, portraits and brand content for artists, barbers and small businesses.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6 },
};

const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6 19.79 19.79 0 0 1 1.6 5.08 2 2 0 0 1 3.59 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.6a16 16 0 0 0 5.55 5.55l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
);
const InstaIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const BookButton = ({ className = "" }: { className?: string }) => (
  <BookingDialog defaultMember="suave">
    <Button size="lg" className={`gradient-purple btn-shine text-primary-foreground font-semibold ${className}`}>
      Book Suave
    </Button>
  </BookingDialog>
);

/* ── Lightbox ─────────────────────────────────────────────────────── */
const Lightbox = ({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: typeof work;
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) => {
  const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex]);
  const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [next, prev, onClose]);

  const item = items[index];
  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={item.src}
          src={item.src}
          alt={item.title}
          className="max-h-[86vh] max-w-[92vw] object-contain rounded-sm"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) next();
            if (info.offset.x > 60) prev();
          }}
        />
      </AnimatePresence>

      <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none">
        <p className="text-foreground font-display text-2xl tracking-wider">{item.title}</p>
        <p className="text-muted-foreground text-xs tracking-[0.25em] uppercase">
          {item.category} · {index + 1} / {items.length}
        </p>
      </div>

      <button onClick={onClose} aria-label="Close" className="absolute top-5 right-5 h-11 w-11 rounded-full bg-white/10 hover:bg-white/20 text-foreground text-xl">×</button>
      <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous photo" className="hidden md:flex absolute left-6 h-12 w-12 items-center justify-center rounded-full bg-white/10 hover:bg-primary text-foreground text-xl">←</button>
      <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next photo" className="hidden md:flex absolute right-6 h-12 w-12 items-center justify-center rounded-full bg-white/10 hover:bg-primary text-foreground text-xl">→</button>
    </motion.div>
  );
};

/* ── Page section ─────────────────────────────────────────────────── */
const PhotoSection = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const [showBar, setShowBar] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const shown = filter === "All" ? work : work.filter((w) => w.category === filter);
  // On the 2-column phone grid, drop a dangling last tile so the grid ends on a full row
  const mobileCells = shown.reduce((n, w) => n + (w.wide ? 2 : 1), 0);
  const hideLastOnMobile = shown.length > 2 && mobileCells % 2 === 1 && !shown[shown.length - 1].wide;

  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="relative w-full min-h-[calc(100svh-92px)] md:min-h-[88vh] overflow-hidden flex items-end">
        <img
          src={suaveSts}
          alt="Suave.sts"
          className="absolute inset-0 w-full h-full object-cover object-[40%_0%] md:object-[70%_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background from-[8%] via-background/50 via-[40%] to-transparent md:from-background md:via-background/40 md:to-background/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/30 to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative w-full px-6 md:px-16 lg:px-24 pb-10 md:pb-20"
        >
          <p className="text-primary text-[11px] md:text-sm tracking-[0.25em] md:tracking-[0.3em] uppercase mb-3 font-medium">
            Photographer · Videographer
          </p>
          <h2 className="font-display text-7xl md:text-9xl lg:text-[11rem] tracking-wider leading-[0.85] text-glow">
            Suave<span className="text-primary">.sts</span>
          </h2>
          <p className="mt-4 md:mt-5 max-w-md text-base md:text-lg text-foreground/80">
            The right angle at the right time. Events, athletes and the culture, on photo and video.
          </p>
          <div className="mt-6 md:mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <BookButton className="px-10 py-6 text-base" />
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("suave-work")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-sm tracking-[0.2em] uppercase text-foreground/80 hover:text-primary transition-colors"
            >
              See the work ↓
            </a>
          </div>
        </motion.div>
      </section>

      {/* Category strip — continuous marquee */}
      <div className="border-y border-border overflow-hidden marquee-mask" aria-hidden="true">
        <div className="marquee-track flex w-max py-4 text-xs tracking-[0.3em] uppercase text-muted-foreground whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {["Events", "Nightlife", "Sports", "Portraits", "Proposals", "Brand Content", "Video"].map((t) => (
                <span key={t} className="flex items-center gap-8 pr-8">
                  {t} <span className="text-primary">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Selected work */}
      <section id="suave-work" className="px-6 md:px-16 lg:px-24 py-16 md:py-24 scroll-mt-16">
        <motion.div {...fadeUp} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-2">Portfolio</p>
            <h3 className="font-display text-5xl md:text-6xl tracking-wider">Selected Work</h3>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter work">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-xs tracking-[0.15em] uppercase border transition-colors ${
                  filter === f
                    ? "bg-primary border-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/40"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 grid-flow-dense">
          <AnimatePresence mode="popLayout">
            {shown.map((w, i) => (
              <motion.button
                layout
                key={w.src}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                onClick={() => setOpen(i)}
                className={`group relative ${w.wide ? "col-span-2 aspect-[3/2]" : "aspect-[3/4]"} ${hideLastOnMobile && i === shown.length - 1 ? "hidden md:block" : ""} overflow-hidden rounded-md bg-muted text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
                aria-label={`Open ${w.title}`}
              >
                <img
                  src={w.src}
                  alt={w.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 p-3 md:p-4 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-300">
                  <p className="font-display text-lg md:text-2xl tracking-wider leading-tight">{w.title}</p>
                  <p className="text-[10px] tracking-[0.25em] uppercase text-primary">{w.category}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

      </section>

      {/* Services */}
      <section className="px-6 md:px-16 lg:px-24 py-16 md:py-24 bg-card border-y border-border">
        <motion.div {...fadeUp}>
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-2">What I Shoot</p>
          <h3 className="font-display text-5xl md:text-6xl tracking-wider mb-12">Services</h3>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-px bg-border rounded-lg overflow-hidden">
          {services.map((s, i) => (
            <motion.div
              key={s.n}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-card p-8 md:p-10 group hover:bg-secondary/40 transition-colors"
            >
              <p className="font-display text-primary text-3xl tracking-wider mb-6">{s.n}</p>
              <h4 className="font-display text-3xl tracking-wider mb-3">{s.title}</h4>
              <p className="text-muted-foreground leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="px-6 md:px-16 lg:px-24 py-16 md:py-24 grid md:grid-cols-[1fr_1.2fr] gap-10 md:gap-16 items-center">
        <motion.div {...fadeUp} className="relative aspect-[4/5] overflow-hidden rounded-md">
          <img src="/suave/parade-day.jpg" alt="Parade day shot by Suave.sts" loading="lazy" className="w-full h-full object-cover object-[50%_35%]" />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-md" />
        </motion.div>
        <motion.div {...fadeUp}>
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-2">About</p>
          <h3 className="font-display text-5xl md:text-6xl tracking-wider mb-8">Catch the Vibe</h3>
          <p className="text-foreground/80 text-lg leading-relaxed mb-6">
            Suave.sts is a cameraman who catches the vibe in any setting you put him in. He's a great
            time to be around, and he always knows how to get the right angle at the right time.
          </p>
          <p className="text-foreground/80 text-lg leading-relaxed mb-10">
            Shooting both photo and video makes him versatile for any moment that comes his way, from
            a packed gym on game day to a late night behind the decks. He shows up equipped to capture it.
          </p>
          <div className="flex flex-wrap gap-6 items-center">
            <a href="tel:+18458578284" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
              <PhoneIcon /> +1 (845) 857-8284
            </a>
            <a
              href="https://www.instagram.com/suave.sts?igsh=cjZyZ2F0NHJucTZo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <InstaIcon /> @suave.sts
            </a>
          </div>
        </motion.div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden px-6 md:px-16 lg:px-24 py-20 md:py-28 text-center border-t border-border">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary))_0%,transparent_65%)]" />
        <motion.div {...fadeUp} className="relative">
          <h3 className="font-display text-5xl md:text-7xl tracking-wider mb-4">Got an event coming up?</h3>
          <p className="text-muted-foreground text-lg mb-8">Tell Suave the date and the vibe. He'll take it from there.</p>
          <BookButton className="px-12 py-6 text-lg" />
        </motion.div>
      </section>

      {/* Mobile sticky book bar */}
      <div
        className={`md:hidden fixed bottom-0 inset-x-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-background/90 backdrop-blur border-t border-border transition-transform duration-300 ${
          showBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <BookButton className="w-full py-6 text-base" />
      </div>
      <div className="md:hidden h-20" />

      <AnimatePresence>
        {open !== null && (
          <Lightbox items={shown} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default PhotoSection;
