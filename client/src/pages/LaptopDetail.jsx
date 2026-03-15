import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useLaptop } from "../context/LaptopContext";
import { useCart } from "../context/Cart.content";
import { useLanguage } from "../context/LanguageContext";
import Laptop from "../components/Laptop";
import usePageTitle from "../hooks/usePageTitle";

const STORY_DURATION = 4000;

const LaptopDetail = () => {
  const { id } = useParams();
  const { laptops, getLaptops } = useLaptop();
  const { addCart } = useCart();
  const { t } = useLanguage();
  const copy = t("laptopDetail");

  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  const rafRef = useRef(0);
  const lastTsRef = useRef(0);

  useEffect(() => {
    if (!laptops || laptops.length === 0) getLaptops();
  }, []);

  const laptop = useMemo(() => laptops.find((l) => l._id === id), [laptops, id]);
  usePageTitle(laptop ? laptop.name : "Laptop");
  const images = laptop?.images ?? [];

  const related = useMemo(() => {
    if (!laptop) return [];
    return laptops
      .filter((l) => l._id !== laptop._id && (l.brand === laptop.brand || l.processor === laptop.processor))
      .slice(0, 6);
  }, [laptop, laptops]);

  useEffect(() => {
    if (!images.length) return;
    const loop = (ts) => {
      if (paused) { lastTsRef.current = ts; rafRef.current = requestAnimationFrame(loop); return; }
      if (!lastTsRef.current) lastTsRef.current = ts;
      const delta = ts - lastTsRef.current;
      lastTsRef.current = ts;
      setProgress((p) => {
        const next = p + delta / STORY_DURATION;
        if (next >= 1) { setCurrent((c) => (c + 1) % images.length); return 0; }
        return next;
      });
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [images.length, paused]);

  useEffect(() => { setProgress(0); }, [current]);

  const handlePrev = () => { if (!images.length) return; setCurrent((c) => (c - 1 + images.length) % images.length); setProgress(0); };
  const handleNext = () => { if (!images.length) return; setCurrent((c) => (c + 1) % images.length); setProgress(0); };
  const onMove = (e) => {
    if (!zoomed) return;
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  if (!laptop) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center space-y-4 animate-fade-up">
          <div className="text-6xl">💻</div>
          <p className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>{copy.loading}</p>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{copy.loadingHint}</p>
          <Link
            to="/products"
            className="inline-block mt-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition hover:opacity-80"
            style={{ borderColor: "var(--border-color-strong)", color: "var(--text-primary)" }}
          >
            {copy.backToProducts}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="space-y-16 animate-fade-up">
      {/* Back */}
      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-sm font-medium transition hover:opacity-70"
        style={{ color: "var(--text-secondary)" }}
      >
        ← {copy.back}
      </Link>

      {/* Main grid */}
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Gallery */}
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid var(--border-color)" }}>
          <div
            className="relative select-none"
            style={{ height: "26rem" }}
            onMouseEnter={() => { setPaused(true); setZoomed(true); }}
            onMouseLeave={() => { setPaused(false); setZoomed(false); }}
            onMouseMove={onMove}
          >
            {/* Progress bars */}
            <div className="absolute inset-x-0 top-0 z-20 flex gap-1 p-3">
              {images.length > 0 ? images.map((_, i) => (
                <div key={i} className="h-0.5 flex-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.2)" }}>
                  <div
                    className="h-full rounded-full transition-[width] duration-150"
                    style={{ width: `${i < current ? 100 : i === current ? Math.min(progress * 100, 100) : 0}%`, background: "rgba(255,255,255,0.9)" }}
                  />
                </div>
              )) : <div className="h-0.5 w-full rounded-full" style={{ background: "rgba(255,255,255,0.2)" }} />}
            </div>

            {/* Click zones */}
            <button onClick={handlePrev} aria-label="Previous" className="absolute left-0 top-0 z-20 h-full w-1/3" />
            <button onClick={handleNext} aria-label="Next" className="absolute right-0 top-0 z-20 h-full w-1/3" />

            {/* Images */}
            <div className="absolute inset-0" style={{ background: "var(--bg-secondary)" }}>
              {images.length ? images.map((img, i) => (
                <img
                  key={i}
                  src={img.url}
                  alt={`${laptop.brand} ${laptop.model}`}
                  className={`absolute inset-0 h-full w-full object-cover ${i === current ? "opacity-100" : "opacity-0"}`}
                  style={{
                    transform: `scale(${zoomed ? 1.65 : 1})`,
                    transformOrigin: origin,
                    transition: "transform 0.3s ease, opacity 0.3s ease",
                  }}
                  draggable={false}
                />
              )) : (
                <div className="flex h-full w-full items-center justify-center text-6xl">💻</div>
              )}
            </div>

            {/* Counter */}
            {images.length > 0 && (
              <div
                className="absolute bottom-3 left-3 z-20 rounded-lg px-3 py-1 text-xs font-medium text-white"
                style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(8px)" }}
              >
                {current + 1} / {images.length}
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-2 p-3 overflow-x-auto" style={{ background: "var(--bg-secondary)" }}>
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => { setCurrent(i); setProgress(0); }}
                  className="flex-shrink-0 w-12 h-12 rounded-xl overflow-hidden transition"
                  style={{ border: `2px solid ${i === current ? "var(--accent-primary)" : "transparent"}`, opacity: i === current ? 1 : 0.6 }}
                >
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info panel */}
        <div
          className="space-y-5 rounded-2xl p-6"
          style={{ border: "1px solid var(--border-color)", background: "var(--card-bg-solid)" }}
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.5em] mb-1" style={{ color: "var(--accent-tag)" }}>{copy.label}</p>
            <h1 className="text-2xl font-black" style={{ color: "var(--text-primary)" }}>{laptop.brand} {laptop.model}</h1>
          </div>

          {/* Price */}
          <div className="rounded-xl p-4" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
            <p className="text-[11px] uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>Price</p>
            <p className="text-4xl font-black" style={{ color: "var(--accent-lime-text)" }}>
              ${laptop.price?.toLocaleString()}
            </p>
          </div>

          {/* Specs grid */}
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { label: copy.processor, value: laptop.processor },
              { label: copy.ram, value: laptop.ram ? `${laptop.ram}GB` : null },
              { label: copy.storage, value: laptop.storage ? `${laptop.storage}GB SSD` : null },
              { label: copy.gpu, value: laptop.graphicCard },
              { label: copy.display, value: laptop.screenSize ? `${laptop.screenSize}"` : null },
            ].map(({ label, value }) => (
              <div key={label} className="rounded-xl p-3" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
                <p className="text-[10px] uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>{label}</p>
                <p className="text-sm font-semibold leading-snug" style={{ color: "var(--text-primary)" }}>{value || "—"}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={() => addCart(laptop)}
            className="w-full rounded-xl py-4 text-sm font-bold text-white transition hover:brightness-110 hover:-translate-y-0.5"
            style={{ background: "linear-gradient(135deg, #6366f1, #3b82f6)", boxShadow: "0 8px 28px rgba(99,102,241,0.35)" }}
          >
            {copy.buy}
          </button>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-black" style={{ color: "var(--text-primary)" }}>{copy.similarTitle}</h2>
          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {related.map((el, i) => (
              <div key={el._id} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
                <Laptop el={el} />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default LaptopDetail;
