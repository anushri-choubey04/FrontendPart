import { Routes, Route } from "react-router-dom";
import { Suspense, lazy, useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppFAB from "./components/WhatsAppFAB";
import LocationModal from "./components/LocationModal";
import Loader from "./components/Loader";
import { LocationProvider } from "./context/LocationContext";

const Home = lazy(() => import("./pages/Home"));

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3200); // premium reveal timing

    return () => clearTimeout(timer);
  }, []);

  return (
    <LocationProvider>
      {/* 🔥 GATE LOADER */}
      <AnimatePresence mode="wait">
        {loading && <Loader />}
      </AnimatePresence>

      {/* 🔥 MAIN APP */}
      {!loading && (
        <Suspense fallback={null}>
          <div className="min-h-screen flex flex-col bg-primary">
            <Navbar />

            <div className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
              </Routes>
            </div>

            <Footer />
            <WhatsAppFAB />
            <LocationModal />
          </div>
        </Suspense>
      )}
    </LocationProvider>
  );
}