import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLaptop } from "../context/LaptopContext";
import Catalog from "../components/utils/Catalog";
import { useLanguage } from "../context/LanguageContext";
import usePageTitle from "../hooks/usePageTitle";

const Profile = () => {
  usePageTitle("Profile");
  const [open, useOpen] = useState(false);
  const { user } = useAuth();
  const { createLaptop } = useLaptop();
  const { t } = useLanguage();
  const copy = t("profile");

  const handleCreate = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("brand", e.target.brand.value);
    formData.append("model", e.target.model.value);
    formData.append("processor", e.target.processor.value);
    formData.append("ram", e.target.ram.value);
    formData.append("storage", e.target.storage.value);
    formData.append("graphicsCard", e.target.graphicsCard.value);
    formData.append("screenSize", e.target.screenSize.value);
    formData.append("price", e.target.price.value);
    for (let i = 0; i < e.target.images.files.length; i++) {
      formData.append("images", e.target.images.files[i]);
    }
    createLaptop(formData);
    useOpen(false);
  };

  const roleStyle = {
    admin: { bg: "rgba(99,102,241,0.15)", color: "#a5b4fc", border: "rgba(99,102,241,0.3)" },
    moderator: { bg: "rgba(59,130,246,0.15)", color: "#93c5fd", border: "rgba(59,130,246,0.3)" },
    user: { bg: "rgba(100,116,139,0.12)", color: "#94a3b8", border: "rgba(100,116,139,0.25)" },
  }[user?.role] ?? { bg: "rgba(100,116,139,0.12)", color: "#94a3b8", border: "rgba(100,116,139,0.25)" };

  return (
    <section className="space-y-8 animate-fade-up">
      {/* Page header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.55em] mb-1" style={{ color: "var(--accent-tag)" }}>
            {copy.tag}
          </p>
          <h1 className="text-3xl font-black" style={{ color: "var(--text-primary)" }}>{copy.title}</h1>
        </div>
        {user?.role === "admin" && (
          <button
            onClick={() => useOpen(true)}
            className="rounded-xl px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-110 hover:-translate-y-0.5"
            style={{ background: "linear-gradient(135deg, #6366f1, #3b82f6)" }}
          >
            + {copy.createLaptop}
          </button>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-[0.85fr_1fr]">
        {/* User card */}
        <div
          className="space-y-4 rounded-2xl p-6 animate-blur-in"
          style={{ border: "1px solid var(--border-color)", background: "var(--card-bg-form)" }}
        >
          {/* Avatar + name */}
          <div
            className="flex items-center gap-4 pb-5"
            style={{ borderBottom: "1px solid var(--border-color)" }}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black text-white flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #6366f1, #3b82f6)" }}
            >
              {user?.fullname?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div>
              <p className="text-lg font-black" style={{ color: "var(--text-primary)" }}>{user?.fullname}</p>
              <span
                className="inline-flex mt-1 rounded-lg px-2.5 py-0.5 text-xs font-bold capitalize"
                style={{ background: roleStyle.bg, color: roleStyle.color, border: `1px solid ${roleStyle.border}` }}
              >
                {user?.role}
              </span>
            </div>
          </div>

          {/* Info fields */}
          <div className="space-y-2.5">
            {Object.entries(copy.labels).map(([key, label]) => (
              <div
                key={key}
                className="rounded-xl px-4 py-3"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}
              >
                <p className="text-[10px] uppercase tracking-[0.45em] mb-0.5" style={{ color: "var(--text-muted)" }}>{label}</p>
                <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{user?.[key] || "—"}</p>
              </div>
            ))}

            {/* Verification */}
            <div
              className="flex items-center justify-between rounded-xl px-4 py-3"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.45em] mb-0.5" style={{ color: "var(--text-muted)" }}>{copy.verification}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: user?.isVerified ? "var(--accent-lime-text)" : "var(--rose-text)" }}
                  />
                  <span
                    className="text-sm font-semibold"
                    style={{ color: user?.isVerified ? "var(--accent-lime-text)" : "var(--rose-text)" }}
                  >
                    {user?.isVerified ? copy.verified : copy.notVerified}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Admin catalog or upgrade nudge */}
        {["admin", "moderator"].includes(user?.role) ? (
          <div
            className="rounded-2xl p-6 animate-fade-up overflow-y-auto"
            style={{ border: "1px solid var(--border-color)", background: "var(--card-bg-solid)", animationDelay: "100ms", maxHeight: "80vh" }}
          >
            <Catalog />
          </div>
        ) : (
          <div
            className="flex flex-col items-center justify-center rounded-2xl p-10 text-center animate-fade-up"
            style={{ border: "2px dashed var(--border-color)", background: "var(--bg-card)", animationDelay: "100ms" }}
          >
            <div className="text-5xl mb-4">🔒</div>
            <p className="text-[11px] uppercase tracking-[0.45em] mb-2" style={{ color: "var(--text-muted)" }}>{copy.noAdmin}</p>
            <p className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>{copy.upgradeMessage}</p>
          </div>
        )}
      </div>

      {/* Create laptop modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-blur-in"
          style={{ background: "var(--overlay-bg)", backdropFilter: "blur(8px)" }}
        >
          <form
            onSubmit={handleCreate}
            encType="multipart/form-data"
            className="w-full max-w-2xl space-y-4 rounded-2xl p-8 animate-scale-in overflow-y-auto"
            style={{
              background: "var(--modal-bg)",
              border: "1px solid var(--border-color)",
              boxShadow: "0 40px 80px rgba(0,0,0,0.55)",
              maxHeight: "90vh",
            }}
          >
            <div className="mb-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.5em] mb-1" style={{ color: "var(--text-muted)" }}>{copy.modal.tag}</p>
              <h3 className="text-xl font-black" style={{ color: "var(--text-primary)" }}>{copy.modal.title}</h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {Object.entries(copy.modal.fields).map(([name, label]) => (
                <label key={name} className="block">
                  <span
                    className="block text-[11px] font-bold uppercase tracking-[0.45em] mb-1.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {label}
                  </span>
                  <input
                    type={name === "price" ? "number" : "text"}
                    name={name}
                    required
                    className="w-full rounded-xl px-4 py-2.5 text-sm transition"
                    style={{ border: "1px solid var(--input-border)", background: "var(--input-bg)", color: "var(--text-primary)" }}
                  />
                </label>
              ))}
            </div>

            <label className="block">
              <span
                className="block text-[11px] font-bold uppercase tracking-[0.45em] mb-1.5"
                style={{ color: "var(--text-muted)" }}
              >
                {copy.modal.images}
              </span>
              <input
                type="file"
                name="images"
                multiple
                required
                className="w-full rounded-xl px-4 py-3 text-sm"
                style={{ border: "2px dashed var(--border-color-strong)", background: "var(--input-bg)", color: "var(--text-secondary)" }}
              />
            </label>

            <div className="grid gap-3 sm:grid-cols-2 pt-1">
              <button
                type="submit"
                className="rounded-xl py-3 text-sm font-bold text-white transition hover:brightness-110"
                style={{ background: "linear-gradient(135deg, #6366f1, #3b82f6)" }}
              >
                {copy.modal.create}
              </button>
              <button
                type="button"
                onClick={() => useOpen(false)}
                className="rounded-xl border py-3 text-sm font-semibold transition hover:opacity-70"
                style={{ borderColor: "var(--border-color-strong)", color: "var(--text-primary)" }}
              >
                {copy.modal.cancel}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};

export default Profile;
