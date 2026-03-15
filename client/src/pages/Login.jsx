import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import usePageTitle from "../hooks/usePageTitle";

const Login = () => {
  usePageTitle("Login");
  const { login } = useAuth();
  const { t } = useLanguage();
  const copy = t("login");

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ email: e.target.userEmail.value, password: e.target.userPassword.value });
  };

  return (
    <section className="flex min-h-[82vh] items-center justify-center py-10">
      <div
        className="w-full max-w-4xl grid lg:grid-cols-2 rounded-3xl overflow-hidden animate-fade-up"
        style={{ border: "1px solid var(--border-color)", boxShadow: "0 40px 100px var(--card-shadow)" }}
      >
        {/* Left – Form */}
        <div className="p-10 flex flex-col justify-center" style={{ background: "var(--card-bg-form)" }}>
          <div className="mb-8 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.55em]" style={{ color: "var(--accent-tag)" }}>
              {copy.tag}
            </p>
            <h2 className="text-3xl font-black" style={{ color: "var(--text-primary)" }}>{copy.title}</h2>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{copy.description}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                className="block text-[11px] font-bold uppercase tracking-[0.45em] mb-2"
                style={{ color: "var(--text-muted)" }}
              >
                {copy.email}
              </label>
              <input
                type="email"
                name="userEmail"
                placeholder={copy.emailPlaceholder}
                required
                className="w-full rounded-xl px-4 py-3 text-sm transition"
                style={{ border: "1px solid var(--input-border)", background: "var(--input-bg)", color: "var(--text-primary)" }}
              />
            </div>

            <div>
              <label
                className="block text-[11px] font-bold uppercase tracking-[0.45em] mb-2"
                style={{ color: "var(--text-muted)" }}
              >
                {copy.password}
              </label>
              <input
                type="password"
                name="userPassword"
                placeholder={copy.passwordPlaceholder}
                required
                className="w-full rounded-xl px-4 py-3 text-sm transition"
                style={{ border: "1px solid var(--input-border)", background: "var(--input-bg)", color: "var(--text-primary)" }}
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl py-3.5 text-sm font-bold text-white transition hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.98]"
              style={{ background: "linear-gradient(135deg, #6366f1, #3b82f6)", boxShadow: "0 8px 24px rgba(99,102,241,0.3)" }}
            >
              {copy.submit} →
            </button>
          </form>

          <p className="mt-8 text-center text-sm" style={{ color: "var(--text-secondary)" }}>
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="font-semibold transition hover:opacity-70" style={{ color: "var(--accent-tag)" }}>
              Sign up free
            </Link>
          </p>
        </div>

        {/* Right – Brand panel */}
        <div
          className="hidden lg:flex flex-col items-center justify-center p-10 text-center space-y-8 relative overflow-hidden"
          style={{ background: "linear-gradient(145deg, #1e1b4b, #0f2a50)" }}
        >
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage: "radial-gradient(circle at 30% 40%, #6366f1 0%, transparent 55%), radial-gradient(circle at 70% 65%, #3b82f6 0%, transparent 55%)",
            }}
          />
          <div className="relative space-y-4">
            <div className="text-6xl">💻</div>
            <h3 className="text-2xl font-black text-white">Laptomania</h3>
            <p className="text-sm text-blue-200 max-w-[220px] leading-relaxed">
              Precision crafted machines for modern creators.
            </p>
          </div>
          <div className="relative grid grid-cols-2 gap-3 w-full max-w-[240px]">
            {["48h Delivery", "0.8% Returns", "+120 Builds", "24/7 Support"].map((feat) => (
              <div
                key={feat}
                className="rounded-xl py-3 px-4 text-xs font-semibold text-white text-center"
                style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}
              >
                {feat}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
