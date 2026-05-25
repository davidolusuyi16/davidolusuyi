import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { Header } from "./components/Header.jsx";
import { Footer } from "./components/Footer.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { MenuPage } from "./pages/MenuPage.jsx";

function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = (href) => {
    if (href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
      window.location.href = href;
      return;
    }

    window.history.pushState({}, "", href);
    setPath(window.location.pathname);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isMenuPage = path === "/menu";

  return (
    <div className="min-h-screen bg-charcoal text-cream">
      <Header onNavigate={navigate} isMenuPage={isMenuPage} />
      {isMenuPage ? <MenuPage /> : <HomePage onNavigate={navigate} />}
      <Footer />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
