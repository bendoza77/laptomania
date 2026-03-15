import { useEffect } from "react";
import { useLaptop } from "../../context/LaptopContext";
import Laptop from "../Laptop";
import { useLanguage } from "../../context/LanguageContext";

const Catalog = () => {
  const { getLaptops, laptops } = useLaptop();
  const { t } = useLanguage();
  const copy = t("catalog");

  useEffect(() => {
    getLaptops();
  }, []);

  return (
    <div className="space-y-5 animate-fade-up">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.55em] mb-1" style={{ color: "var(--accent-tag)" }}>
          {copy.tag}
        </p>
        <h2 className="text-2xl font-black" style={{ color: "var(--text-primary)" }}>{copy.title}</h2>
      </div>

      {laptops.length === 0 ? (
        <div
          className="flex h-36 items-center justify-center rounded-xl text-sm"
          style={{ border: "2px dashed var(--border-color)", color: "var(--text-muted)" }}
        >
          No laptops in catalog yet.
        </div>
      ) : (
        <div className="space-y-4">
          {laptops.map((el, index) => (
            <div key={el._id} className="animate-fade-up" style={{ animationDelay: `${index * 60}ms` }}>
              <Laptop el={el} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Catalog;
