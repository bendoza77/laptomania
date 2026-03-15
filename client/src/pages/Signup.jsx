import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import usePageTitle from "../hooks/usePageTitle";

const Signup = () => {
  usePageTitle("Sign Up");
  const { signup } = useAuth();
  const { t } = useLanguage();
  const copy = t("signup");

  const handleSubmit = (e) => {
    e.preventDefault();
    signup({
      fullname: e.target.userName.value,
      email: e.target.userEmail.value,
      password: e.target.userPassword.value,
      phoneNumber: e.target.userNumber.value,
    });
    e.target.reset();
  };

  const fields = [
    { name: "userName", label: copy.fields.name.label, type: "text", placeholder: copy.fields.name.placeholder },
    { name: "userEmail", label: copy.fields.email.label, type: "email", placeholder: copy.fields.email.placeholder },
    { name: "userPassword", label: copy.fields.password.label, type: "password", placeholder: copy.fields.password.placeholder },
    { name: "userNumber", label: copy.fields.phone.label, type: "text", placeholder: copy.fields.phone.placeholder },
  ];

  const perks = [
    "Exclusive laptop drops",
    "Priority support access",
    "Custom build requests",
    "Benchmark lab access",
  ];

  return (
    <section className="flex min-h-[82vh] items-center justify-center py-10">
      <div
        className="w-full max-w-4xl grid lg:grid-cols-2 rounded-3xl overflow-hidden animate-fade-up"
        style={{ border: "1px solid var(--border-color)", boxShadow: "0 40px 100px var(--card-shadow)" }}
      >
        {/* Left – Brand panel */}
        <div
          className="hidden lg:flex flex-col items-center justify-center p-10 text-center space-y-8 relative overflow-hidden"
          style={{ background: "linear-gradient(145deg, #1e1b4b, #0d2540)" }}
        >
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage: "radial-gradient(circle at 40% 35%, #6366f1 0%, transparent 55%), radial-gradient(circle at 65% 65%, #06b6d4 0%, transparent 55%)",
            }}
          />
          <div className="relative space-y-3">
            <div className="text-6xl animate-float">🚀</div>
            <h3 className="text-2xl font-black text-white">Join Laptomania</h3>
            <p className="text-sm text-blue-200 max-w-[220px] leading-relaxed">
              Unlock curated drops, fast track support, and custom build slots.
            </p>
          </div>
          <div className="relative space-y-3 w-full max-w-[240px] text-left">
            {perks.map((perk) => (
              <div key={perk} className="flex items-center gap-3 text-sm text-blue-100">
                <span
                  className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black"
                  style={{ background: "rgba(99,102,241,0.45)" }}
                >
                  ✓
                </span>
                {perk}
              </div>
            ))}
          </div>
        </div>

        {/* Right – Form */}
        <div className="p-10 flex flex-col justify-center" style={{ background: "var(--card-bg-form)" }}>
          <div className="mb-7 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.55em]" style={{ color: "var(--accent-tag)" }}>
              {copy.tag}
            </p>
            <h2 className="text-2xl font-black" style={{ color: "var(--text-primary)" }}>{copy.title}</h2>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{copy.description}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map((field) => (
              <div key={field.name}>
                <label
                  className="block text-[11px] font-bold uppercase tracking-[0.45em] mb-2"
                  style={{ color: "var(--text-muted)" }}
                >
                  {field.label}
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  required
                  className="w-full rounded-xl px-4 py-3 text-sm transition"
                  style={{ border: "1px solid var(--input-border)", background: "var(--input-bg)", color: "var(--text-primary)" }}
                />
              </div>
            ))}

            <button
              type="submit"
              className="w-full rounded-xl py-3.5 text-sm font-bold text-white transition hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.98] mt-1"
              style={{ background: "linear-gradient(135deg, #6366f1, #3b82f6)", boxShadow: "0 8px 24px rgba(99,102,241,0.3)" }}
            >
              {copy.submit} →
            </button>
          </form>

          <p className="mt-7 text-center text-sm" style={{ color: "var(--text-secondary)" }}>
            Already have an account?{" "}
            <Link to="/login" className="font-semibold transition hover:opacity-70" style={{ color: "var(--accent-tag)" }}>
              Log in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Signup;
