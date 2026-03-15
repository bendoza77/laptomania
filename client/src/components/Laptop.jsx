import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLaptop } from "../context/LaptopContext";
import { useCart } from "../context/Cart.content";
import { useLanguage } from "../context/LanguageContext";

const Laptop = ({ el: pro }) => {
  const { user } = useAuth();
  const { laptopDelete, pacthLaptop } = useLaptop();
  const { addCart } = useCart();
  const { t } = useLanguage();
  const copy = t("laptop");
  const detailCopy = t("laptopDetail");
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    pacthLaptop(pro._id, {
      brand: e.target.brand.value,
      model: e.target.model.value,
      processor: e.target.processor.value,
      ram: e.target.ram.value,
      storage: e.target.storage.value,
      graphicCard: e.target.graphicCard.value,
      screenSize: e.target.screenSize.value,
      price: e.target.price.value,
    });
    setIsOpen(false);
  };

  const specs = [
    pro.ram && `${pro.ram}GB RAM`,
    pro.storage && `${pro.storage}GB SSD`,
    pro.graphicCard,
    pro.screenSize && `${pro.screenSize}"`,
  ].filter(Boolean);

  return (
    <>
      <article
        className="group flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5"
        style={{
          background: "var(--card-bg-solid)",
          border: "1px solid var(--border-color)",
          boxShadow: "0 4px 20px var(--card-shadow)",
        }}
      >
        {/* Image */}
        <div className="relative overflow-hidden" style={{ aspectRatio: "16/9", background: "var(--bg-secondary)" }}>
          {pro.images?.length > 0 ? (
            <img
              src={pro.images[0].url}
              alt={`${pro.brand} ${pro.model}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">💻</div>
          )}

          {/* Price badge */}
          <div
            className="absolute top-3 right-3 rounded-lg px-3 py-1.5 text-sm font-black"
            style={{ background: "rgba(0,0,0,0.72)", color: "var(--accent-lime-text)", backdropFilter: "blur(10px)" }}
          >
            ${pro.price?.toLocaleString()}
          </div>

          {/* Brand label */}
          <div
            className="absolute bottom-3 left-3 rounded-lg px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-white"
            style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)" }}
          >
            {pro.brand}
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-col flex-1 p-5 gap-4">
          {/* Title */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.45em] mb-1" style={{ color: "var(--text-muted)" }}>
              {copy.signature}
            </p>
            <h2 className="text-lg font-black leading-snug" style={{ color: "var(--text-primary)" }}>
              {pro.brand} {pro.model}
            </h2>
            <p className="text-sm mt-1 truncate" style={{ color: "var(--text-secondary)" }}>{pro.processor}</p>
          </div>

          {/* Spec chips */}
          <div className="flex flex-wrap gap-1.5">
            {specs.map((spec) => (
              <span
                key={spec}
                className="rounded-lg px-2.5 py-1 text-xs font-medium"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", color: "var(--text-secondary)" }}
              >
                {spec}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div
            className="flex flex-wrap gap-2 mt-auto pt-4"
            style={{ borderTop: "1px solid var(--border-color)" }}
          >
            <button
              onClick={() => addCart(pro)}
              className="flex-1 rounded-xl py-2.5 text-sm font-semibold text-white transition hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.97]"
              style={{ background: "linear-gradient(135deg, #6366f1, #3b82f6)" }}
            >
              {copy.addToCart}
            </button>
            <Link
              to={`/laptops/${pro._id}`}
              className="rounded-xl border px-4 py-2.5 text-sm font-medium transition hover:opacity-80"
              style={{ borderColor: "var(--border-color-strong)", color: "var(--text-primary)" }}
            >
              {detailCopy.view}
            </Link>
            {["admin", "moderator"].includes(user?.role) && (
              <>
                <button
                  onClick={() => setIsOpen(true)}
                  className="rounded-xl border px-3 py-2.5 text-xs font-semibold transition hover:opacity-80"
                  style={{ borderColor: "var(--amber-border)", color: "var(--amber-text)" }}
                >
                  {copy.update}
                </button>
                <button
                  onClick={() => laptopDelete(pro._id)}
                  className="rounded-xl border px-3 py-2.5 text-xs font-semibold transition hover:opacity-80"
                  style={{ borderColor: "var(--rose-border)", color: "var(--rose-text)" }}
                >
                  {copy.delete}
                </button>
              </>
            )}
          </div>
        </div>
      </article>

      {/* Edit Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-blur-in"
          style={{ background: "var(--overlay-bg)", backdropFilter: "blur(8px)" }}
        >
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-xl space-y-4 rounded-2xl p-8 animate-scale-in"
            style={{ background: "var(--modal-bg)", border: "1px solid var(--border-color)", boxShadow: "0 40px 80px rgba(0,0,0,0.55)" }}
          >
            <div className="mb-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.5em] mb-1" style={{ color: "var(--text-muted)" }}>{copy.modalTitle}</p>
              <h3 className="text-xl font-black" style={{ color: "var(--text-primary)" }}>{pro.brand} {pro.model}</h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { name: "brand", label: copy.fields.brand },
                { name: "model", label: copy.fields.model },
                { name: "processor", label: copy.fields.processor },
                { name: "ram", label: copy.fields.ram },
                { name: "storage", label: copy.fields.storage },
                { name: "graphicCard", label: copy.fields.graphicCard },
                { name: "screenSize", label: copy.fields.screenSize },
                { name: "price", label: copy.fields.price, type: "number" },
              ].map((field) => (
                <label key={field.name} className="block">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.45em] mb-1.5" style={{ color: "var(--text-muted)" }}>
                    {field.label}
                  </span>
                  <input
                    type={field.type || "text"}
                    name={field.name}
                    defaultValue={pro[field.name]}
                    className="w-full rounded-xl px-4 py-2.5 text-sm transition"
                    style={{ border: "1px solid var(--input-border)", background: "var(--input-bg)", color: "var(--text-primary)" }}
                  />
                </label>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2 pt-1">
              <button
                type="submit"
                className="rounded-xl py-3 text-sm font-semibold text-white transition hover:brightness-110"
                style={{ background: "linear-gradient(135deg, #6366f1, #3b82f6)" }}
              >
                {copy.save}
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-xl border py-3 text-sm font-semibold transition hover:opacity-70"
                style={{ borderColor: "var(--border-color-strong)", color: "var(--text-primary)" }}
              >
                {copy.cancel}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default Laptop;
