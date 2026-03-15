import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/Cart.content";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";

const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-theme-icon">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-theme-icon">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const Nav = () => {
  const { user, logout } = useAuth();
  const { cart, deleteCart, handleMinus, handlePlus, handleClearCart, side, setSide } = useCart();
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navCopy = t("nav");
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <>
      {/* Cart backdrop */}
      {side && (
        <div
          className="fixed inset-0 z-40 backdrop-blur-sm"
          style={{ background: "var(--overlay-bg)" }}
          onClick={() => setSide(false)}
        />
      )}

      {/* Cart Sidebar */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-sm flex flex-col transition-transform duration-500 ease-out ${side ? "translate-x-0" : "translate-x-full"}`}
        style={{ background: "var(--modal-bg)", borderLeft: "1px solid var(--border-color)", boxShadow: "-20px 0 60px rgba(0,0,0,0.4)" }}
      >
        {/* Sidebar header */}
        <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid var(--border-color)" }}>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.45em]" style={{ color: "var(--text-muted)" }}>{navCopy.bagLabel}</p>
            <h2 className="text-xl font-bold mt-0.5">{navCopy.bagTitle}</h2>
          </div>
          <button
            onClick={() => setSide(false)}
            className="flex items-center justify-center w-8 h-8 rounded-xl transition hover:opacity-70"
            style={{ background: "var(--btn-ghost-bg)", color: "var(--text-secondary)" }}
          >
            <XIcon />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-60 gap-4 text-center">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl" style={{ background: "var(--bg-card)" }}>🛒</div>
              <p className="text-sm max-w-[200px]" style={{ color: "var(--text-secondary)" }}>{navCopy.emptyCart}</p>
            </div>
          ) : (
            cart.map((item, index) => (
              <div
                key={item._id}
                className="flex gap-3 rounded-2xl p-3 animate-fade-up"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", animationDelay: `${index * 50}ms` }}
              >
                <img src={item.images[0].url} alt={item.model} className="h-18 w-18 min-w-[72px] h-[72px] rounded-xl object-cover" />
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--accent-tag)" }}>{item.brand}</p>
                    <p className="text-sm font-semibold truncate">{item.model}</p>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 rounded-lg px-2 py-1" style={{ background: "var(--bg-primary)" }}>
                      <button onClick={() => handleMinus(item)} disabled={item.quantity <= 1} className="w-5 h-5 flex items-center justify-center text-sm font-bold disabled:opacity-30">−</button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button onClick={() => handlePlus(item)} className="w-5 h-5 flex items-center justify-center text-sm font-bold">+</button>
                    </div>
                    <p className="text-sm font-bold" style={{ color: "var(--accent-lime-text)" }}>${item.price * item.quantity}</p>
                  </div>
                  <button onClick={() => deleteCart(item._id)} className="text-xs transition hover:opacity-60" style={{ color: "var(--rose-text)" }}>
                    {navCopy.remove}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Sidebar footer */}
        {cart.length > 0 && (
          <div className="px-5 py-5 space-y-4" style={{ borderTop: "1px solid var(--border-color)", background: "var(--bg-secondary)" }}>
            <div className="flex items-center justify-between">
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{navCopy.total}</p>
              <p className="text-2xl font-black">${totalPrice.toLocaleString()}</p>
            </div>
            <button
              onClick={handleClearCart}
              className="w-full rounded-xl py-3.5 text-sm font-semibold text-white transition hover:brightness-110 active:scale-[0.98]"
              style={{ background: "linear-gradient(135deg, #6366f1, #3b82f6)", boxShadow: "0 8px 24px rgba(99,102,241,0.3)" }}
            >
              {navCopy.clearCart}
            </button>
          </div>
        )}
      </div>

      {/* Mobile menu backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 md:hidden backdrop-blur-sm"
          style={{ background: "var(--overlay-bg)" }}
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Top navbar */}
      <header className="sticky top-0 z-20 px-4 py-3 sm:px-6 lg:px-8 animate-fade-up">
        <div
          className="mx-auto max-w-7xl flex items-center justify-between gap-4 rounded-2xl px-4 py-2.5 backdrop-blur-xl"
          style={{ background: "var(--nav-bg)", border: "1px solid var(--border-color)", boxShadow: "0 4px 30px rgba(0,0,0,0.15)" }}
        >
          {/* Logo */}
          <Link
            to="/"
            className="text-lg font-black tracking-tight flex-shrink-0"
            style={{ color: "var(--text-primary)" }}
          >
            {navCopy.brand}
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { path: "/", label: navCopy.navLinks.home },
              { path: "/products", label: navCopy.navLinks.products },
            ].map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2 text-sm font-medium transition ${isActive ? "" : "hover:opacity-80"}`
                }
                style={({ isActive }) => ({
                  background: isActive ? "var(--nav-active-bg)" : "transparent",
                  color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                })}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-2">
            {/* Language */}
            <div className="flex items-center rounded-xl overflow-hidden" style={{ border: "1px solid var(--border-color)" }}>
              {["en", "ka"].map((lng) => (
                <button
                  key={lng}
                  onClick={() => setLanguage(lng)}
                  className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition"
                  style={{
                    background: language === lng ? "var(--lang-active-bg)" : "transparent",
                    color: language === lng ? "var(--lang-active-text)" : "var(--text-muted)",
                  }}
                >
                  {lng}
                </button>
              ))}
            </div>

            {/* Theme */}
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center w-8 h-8 rounded-xl transition hover:opacity-80"
              style={{ border: "1px solid var(--border-color)", color: "var(--text-primary)" }}
              title={theme === "dark" ? navCopy.lightMode : navCopy.darkMode}
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>

            {/* Auth */}
            {user ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSide(true)}
                  className="relative flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition hover:opacity-80"
                  style={{ background: "var(--btn-ghost-bg)", color: "var(--text-primary)" }}
                >
                  <CartIcon />
                  {cart.length > 0 && (
                    <span
                      className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold animate-scale-in"
                      style={{ background: "var(--cart-count-bg)", color: "var(--cart-count-text)" }}
                    >
                      {cart.length}
                    </span>
                  )}
                </button>
                <NavLink
                  to="/profile"
                  className="rounded-xl px-3 py-2 text-sm font-medium transition hover:opacity-80"
                  style={{ background: "var(--btn-ghost-bg)", color: "var(--text-primary)" }}
                >
                  {user.fullname?.split(" ")[0] || navCopy.profile}
                </NavLink>
                <button
                  onClick={logout}
                  className="rounded-xl px-3 py-2 text-sm font-medium transition hover:opacity-70"
                  style={{ border: "1px solid var(--border-color)", color: "var(--text-secondary)" }}
                >
                  {navCopy.logout}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <NavLink
                  to="/login"
                  className="rounded-xl px-4 py-2 text-sm font-medium transition hover:opacity-80"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {navCopy.login}
                </NavLink>
                <NavLink
                  to="/signup"
                  className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
                  style={{ background: "linear-gradient(135deg, #6366f1, #3b82f6)" }}
                >
                  {navCopy.signup}
                </NavLink>
              </div>
            )}
          </div>

          {/* Mobile: cart + hamburger */}
          <div className="flex md:hidden items-center gap-2">
            {user && (
              <button
                onClick={() => setSide(true)}
                className="relative flex items-center justify-center w-8 h-8 rounded-xl transition"
                style={{ background: "var(--btn-ghost-bg)", color: "var(--text-primary)" }}
              >
                <CartIcon />
                {cart.length > 0 && (
                  <span
                    className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold"
                    style={{ background: "var(--cart-count-bg)", color: "var(--cart-count-text)" }}
                  >
                    {cart.length}
                  </span>
                )}
              </button>
            )}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex items-center justify-center w-8 h-8 rounded-xl transition"
              style={{ background: "var(--btn-ghost-bg)", color: "var(--text-primary)" }}
            >
              {mobileOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div
            className="relative z-30 mx-auto max-w-7xl mt-2 rounded-2xl p-4 space-y-1 animate-fade-up md:hidden"
            style={{ background: "var(--modal-bg)", border: "1px solid var(--border-color)" }}
          >
            <NavLink to="/" end onClick={() => setMobileOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-medium transition hover:opacity-80" style={{ color: "var(--text-primary)" }}>
              {navCopy.navLinks.home}
            </NavLink>
            <NavLink to="/products" onClick={() => setMobileOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-medium transition hover:opacity-80" style={{ color: "var(--text-primary)" }}>
              {navCopy.navLinks.products}
            </NavLink>
            <div className="h-px mx-2 my-2" style={{ background: "var(--border-color)" }} />
            {user ? (
              <>
                <NavLink to="/profile" onClick={() => setMobileOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-medium transition hover:opacity-80" style={{ color: "var(--text-primary)" }}>
                  {user.fullname?.split(" ")[0] || navCopy.profile}
                </NavLink>
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="block w-full text-left rounded-xl px-4 py-3 text-sm font-medium transition hover:opacity-80"
                  style={{ color: "var(--rose-text)" }}
                >
                  {navCopy.logout}
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" onClick={() => setMobileOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                  {navCopy.login}
                </NavLink>
                <NavLink
                  to="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-semibold text-white text-center transition hover:brightness-110"
                  style={{ background: "linear-gradient(135deg, #6366f1, #3b82f6)" }}
                >
                  {navCopy.signup}
                </NavLink>
              </>
            )}
            <div className="h-px mx-2 my-2" style={{ background: "var(--border-color)" }} />
            <div className="flex items-center gap-3 px-2 py-1">
              <div className="flex items-center rounded-xl overflow-hidden" style={{ border: "1px solid var(--border-color)" }}>
                {["en", "ka"].map((lng) => (
                  <button
                    key={lng}
                    onClick={() => setLanguage(lng)}
                    className="px-3 py-1.5 text-[11px] font-bold uppercase transition"
                    style={{ background: language === lng ? "var(--lang-active-bg)" : "transparent", color: language === lng ? "var(--lang-active-text)" : "var(--text-muted)" }}
                  >
                    {lng}
                  </button>
                ))}
              </div>
              <button
                onClick={toggleTheme}
                className="flex items-center justify-center w-8 h-8 rounded-xl transition"
                style={{ border: "1px solid var(--border-color)", color: "var(--text-primary)" }}
              >
                {theme === "dark" ? <SunIcon /> : <MoonIcon />}
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Nav;
