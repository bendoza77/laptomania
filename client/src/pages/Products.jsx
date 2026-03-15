import { useEffect, useState } from "react";
import { useLaptop } from "../context/LaptopContext";
import Laptop from "../components/Laptop";
import { useLanguage } from "../context/LanguageContext";
import usePageTitle from "../hooks/usePageTitle";

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
  </svg>
);

const Products = () => {
  usePageTitle("Products");
  const { getLaptops, laptops } = useLaptop();
  const { t } = useLanguage();
  const copy = t("products");

  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("all");

  useEffect(() => {
    getLaptops();
  }, []);

  const uniqueBrands = ["all", ...new Set(laptops.map((l) => l.brand).filter(Boolean))];

  const filtered = laptops.filter((l) => {
    const q = search.toLowerCase();
    const matchSearch = !q || `${l.brand} ${l.model} ${l.processor}`.toLowerCase().includes(q);
    const matchBrand = brandFilter === "all" || l.brand === brandFilter;
    return matchSearch && matchBrand;
  });

  return (
    <section className="space-y-10 animate-fade-up">
      {/* Header */}
      <div className="space-y-3 text-center max-w-2xl mx-auto pt-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.55em]" style={{ color: "var(--accent-tag)" }}>{copy.tag}</p>
        <h1 className="text-4xl font-black" style={{ color: "var(--text-primary)" }}>{copy.title}</h1>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{copy.description}</p>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="relative w-full sm:max-w-xs">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }}>
            <SearchIcon />
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Brand, model, processor…"
            className="w-full rounded-xl pl-10 pr-4 py-2.5 text-sm transition"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", color: "var(--text-primary)" }}
          />
        </div>

        {laptops.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {uniqueBrands.map((brand) => (
              <button
                key={brand}
                onClick={() => setBrandFilter(brand)}
                className="rounded-xl px-3.5 py-2 text-xs font-semibold capitalize transition hover:-translate-y-0.5"
                style={{
                  background: brandFilter === brand ? "linear-gradient(135deg, #6366f1, #3b82f6)" : "var(--bg-card)",
                  color: brandFilter === brand ? "#fff" : "var(--text-secondary)",
                  border: `1px solid ${brandFilter === brand ? "transparent" : "var(--border-color)"}`,
                }}
              >
                {brand}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results label */}
      {laptops.length > 0 && (
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
          Showing <strong style={{ color: "var(--text-secondary)" }}>{filtered.length}</strong> of {laptops.length} machines
        </p>
      )}

      {/* Grid / empty state */}
      {filtered.length === 0 ? (
        <div
          className="flex flex-col h-72 items-center justify-center rounded-2xl text-center gap-3 animate-blur-in"
          style={{ border: "2px dashed var(--border-color)", background: "var(--bg-card)" }}
        >
          <span className="text-5xl">💻</span>
          <div>
            <p className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>{copy.emptyTitle}</p>
            <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>{copy.emptySubtitle}</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {filtered.map((el, index) => (
            <div key={el._id} className="animate-fade-up" style={{ animationDelay: `${index * 50}ms` }}>
              <Laptop el={el} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Products;
