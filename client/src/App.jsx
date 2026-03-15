import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Products from "./pages/Products";
import LaptopDetail from "./pages/LaptopDetail";
import Nav from "./components/UI/Nav";
import Footer from "./components/UI/Footer";
import { useTheme } from "./context/ThemeContext";

const App = () => {
  const { theme } = useTheme();

  return (
    <div className="relative min-h-screen" style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>
      {/* Background layer */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="aurora-gradient animate-aurora absolute inset-0" style={{ opacity: "var(--aurora-opacity)" }} />
        <div className="starfield animate-stars absolute inset-0" style={{ opacity: "var(--starfield-opacity)" }} />
        <div
          className="absolute -top-40 left-10 h-[500px] w-[500px] rounded-full bg-indigo-600/30 blur-[170px] mix-blend-screen animate-blob"
          style={{ opacity: "var(--blob-opacity)" }}
        />
        <div
          className="absolute -bottom-20 right-10 h-[400px] w-[400px] rounded-full bg-blue-500/25 blur-[150px] mix-blend-screen animate-blob"
          style={{ opacity: "var(--blob-opacity)", animationDelay: "3s" }}
        />
        <div
          className="absolute top-1/3 left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-violet-500/20 blur-[130px] mix-blend-screen animate-blob"
          style={{ opacity: "var(--blob-opacity)", animationDuration: "18s" }}
        />
      </div>

      <Nav />

      <main className="relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4 pb-24">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/products" element={<Products />} />
            <Route path="/laptops/:id" element={<LaptopDetail />} />
          </Routes>
        </div>
      </main>

      <Footer />
      <ToastContainer position="bottom-right" theme={theme} />
    </div>
  );
};

export default App;
