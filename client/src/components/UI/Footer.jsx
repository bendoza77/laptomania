import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();
  const copy = t("footer");

  return (
    <footer className="relative z-10" style={{ borderTop: "1px solid var(--border-color)" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-2xl font-black tracking-tight" style={{ color: "var(--text-primary)" }}>
              {copy.brand}
            </h3>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "var(--text-secondary)" }}>
              {copy.tagline}
            </p>
            <div className="flex gap-2">
              {["TW", "GH", "IG"].map((s) => (
                <div
                  key={s}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-[10px] font-bold tracking-wider"
                  style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", color: "var(--text-muted)" }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.5em]" style={{ color: "var(--text-muted)" }}>
              {copy.navigation}
            </h4>
            <nav className="flex flex-col gap-2.5 text-sm" style={{ color: "var(--text-secondary)" }}>
              <Link to="/" className="transition hover:opacity-70 w-fit">{copy.home}</Link>
              <Link to="/products" className="transition hover:opacity-70 w-fit">{copy.products}</Link>
              <Link to="/login" className="transition hover:opacity-70 w-fit">{copy.login}</Link>
              <Link to="/signup" className="transition hover:opacity-70 w-fit">{copy.signup}</Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.5em]" style={{ color: "var(--text-muted)" }}>
              {copy.contact}
            </h4>
            <div className="space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
              <p>{copy.email}</p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>Mon – Fri · 9:00 – 18:00 UTC</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{ borderTop: "1px solid var(--border-color)", color: "var(--text-muted)" }}
        >
          <p>&copy; {new Date().getFullYear()} Laptomania. {copy.rights}</p>
          <div className="flex gap-6">
            <span className="hover:opacity-70 cursor-default transition">Privacy Policy</span>
            <span className="hover:opacity-70 cursor-default transition">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
