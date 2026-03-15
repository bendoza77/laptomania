import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import usePageTitle from "../hooks/usePageTitle";

const Home = () => {
  usePageTitle("Home");
  const { t } = useLanguage();
  const homeCopy = t("home");

  return (
    <div className="space-y-28">
      {/* ── Hero ── */}
      <section className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] min-h-[78vh] py-10">
        {/* Left */}
        <div className="space-y-8 animate-fade-up">
          <div
            className="inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.5em]"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", color: "var(--accent-tag)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current" style={{ animation: "star-twinkle 2s ease-in-out infinite" }} />
            {homeCopy.hero.tag}
          </div>

          <div className="space-y-5">
            <h1
              className="text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
              style={{ color: "var(--text-primary)", animationDelay: "80ms" }}
            >
              {homeCopy.hero.title}
            </h1>
            <p
              className="text-base leading-relaxed max-w-lg animate-fade-up"
              style={{ color: "var(--text-secondary)", animationDelay: "120ms" }}
            >
              {homeCopy.hero.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 animate-slide-in" style={{ animationDelay: "180ms" }}>
            <Link
              to="/products"
              className="rounded-xl px-7 py-3.5 text-sm font-semibold text-white transition hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.98]"
              style={{ background: "linear-gradient(135deg, #6366f1, #3b82f6)", boxShadow: "0 8px 28px rgba(99,102,241,0.35)" }}
            >
              {homeCopy.hero.buttons.primary}
            </Link>
            <button
              className="rounded-xl border px-7 py-3.5 text-sm font-semibold transition hover:opacity-80"
              style={{ borderColor: "var(--border-color-strong)", color: "var(--text-primary)" }}
            >
              {homeCopy.hero.buttons.secondary}
            </button>
          </div>

          {/* Audience badges */}
          <div className="flex flex-wrap gap-2 animate-fade-up" style={{ animationDelay: "240ms" }}>
            {homeCopy.hero.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-lg border px-3 py-1.5 text-xs font-medium"
                style={{ borderColor: "var(--border-color)", color: "var(--text-secondary)", background: "var(--bg-card)" }}
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Right – feature card */}
        <div className="relative animate-scale-in" style={{ animationDelay: "200ms" }}>
          <div
            className="absolute inset-0 rounded-3xl blur-[90px]"
            style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.45), rgba(59,130,246,0.25))" }}
          />
          <div
            className="relative rounded-3xl p-5 animate-float"
            style={{
              background: "var(--card-bg-solid)",
              border: "1px solid var(--border-color)",
              boxShadow: "0 40px 120px var(--card-shadow)",
            }}
          >
            <div className="flex items-center justify-between mb-5 text-[11px] uppercase tracking-[0.5em]" style={{ color: "var(--text-muted)" }}>
              <span>Prototype 08</span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent-lime-text)" }} />
                Studio tuned
              </span>
            </div>

            <div className="mb-5">
              <h3 className="text-2xl font-black" style={{ color: "var(--text-primary)" }}>Nebula X1</h3>
              <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>3.2K OLED · 14" · RTX 4070 Ada · 64GB LPDDR5X</p>
              <p className="text-3xl font-black mt-3" style={{ color: "var(--accent-lime-text)" }}>$2,499</p>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4">
              {homeCopy.highlightStats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="text-center rounded-xl p-3 animate-fade-up"
                  style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", animationDelay: `${(i + 4) * 80}ms` }}
                >
                  <p className="text-xl font-black" style={{ color: "var(--text-primary)" }}>{stat.value}</p>
                  <p className="text-[9px] uppercase tracking-wider mt-1" style={{ color: "var(--text-muted)" }}>{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl p-4" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
              <p className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: "var(--accent-tag)" }}>Finely tuned thermals</p>
              <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                Stress tested 12 hrs under Blender + Unreal workloads before shipping.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Feature Cards ── */}
      <section className="space-y-8 animate-fade-up" style={{ animationDelay: "100ms" }}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.55em]" style={{ color: "var(--accent-tag)" }}>
              {homeCopy.featureSection.tag}
            </p>
            <h2 className="text-3xl font-black" style={{ color: "var(--text-primary)" }}>
              {homeCopy.featureSection.title}
            </h2>
          </div>
          <Link
            to="/products"
            className="rounded-xl border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.4em] transition hover:opacity-80"
            style={{ borderColor: "var(--border-color-strong)", color: "var(--text-secondary)" }}
          >
            {homeCopy.featureSection.cta} →
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {homeCopy.featureCards.map((card, index) => (
            <article
              key={card.title}
              className="group flex flex-col rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-2 animate-fade-up"
              style={{
                border: "1px solid var(--border-color)",
                background: `linear-gradient(145deg, var(--card-gradient-from), var(--bg-card), transparent)`,
                boxShadow: "0 4px 24px var(--card-shadow)",
                animationDelay: `${(index + 1) * 90}ms`,
              }}
            >
              <div className="flex items-center justify-between mb-5">
                <span
                  className="rounded-lg px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider"
                  style={{ background: "var(--bg-card)", color: "var(--accent-tag)", border: "1px solid var(--border-color)" }}
                >
                  {card.badge}
                </span>
                <span className="text-[11px] font-medium" style={{ color: "var(--text-muted)" }}>{homeCopy.cardStatus}</span>
              </div>
              <h3 className="text-xl font-black mb-3" style={{ color: "var(--text-primary)" }}>{card.title}</h3>
              <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--text-secondary)" }}>{card.description}</p>
              <div
                className="mt-6 flex items-center gap-2 text-sm font-semibold transition-transform group-hover:translate-x-1"
                style={{ color: "var(--accent-tag)" }}
              >
                {homeCopy.cardCta} <span>→</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Studio / QA ── */}
      <section
        className="grid gap-12 rounded-3xl p-8 lg:p-14 lg:grid-cols-2 animate-fade-up"
        style={{ border: "1px solid var(--border-color)", background: "var(--card-bg-solid)" }}
      >
        <div className="space-y-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.55em] mb-2" style={{ color: "var(--accent-tag)" }}>
              {homeCopy.studio.tag}
            </p>
            <h2 className="text-3xl font-black leading-tight" style={{ color: "var(--text-primary)" }}>
              {homeCopy.studio.title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {homeCopy.studio.text}
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl p-4" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
              <p className="text-[11px] uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>{homeCopy.studio.experimentLabel}</p>
              <p className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>{homeCopy.studio.experimentValue}</p>
            </div>
            <div className="rounded-xl p-4" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
              <p className="text-[11px] uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>{homeCopy.studio.surfaceLabel}</p>
              <p className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>{homeCopy.studio.surfaceValue}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.55em] mb-5" style={{ color: "var(--text-muted)" }}>
            QA Benchmarks
          </p>
          {homeCopy.studio.qaItems.map((item, idx) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-4 rounded-xl px-5 py-4 animate-fade-up"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", animationDelay: `${(idx + 1) * 100}ms` }}
            >
              <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{item.name}</span>
              <div className="flex items-center gap-4">
                <div className="w-28 h-1.5 rounded-full overflow-hidden" style={{ background: "var(--border-color)" }}>
                  <div
                    className="h-full rounded-full"
                    style={{ width: item.score, background: "linear-gradient(90deg, #6366f1, #3b82f6)" }}
                  />
                </div>
                <span className="text-sm font-black w-10 text-right" style={{ color: "var(--text-primary)" }}>{item.score}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
