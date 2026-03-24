import { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import { X } from "lucide-react";

export function Navigation() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />
      {showBanner && (
        <div className="bg-primary text-primary-foreground text-center py-2 px-4 text-sm font-medium relative z-50 flex justify-center items-center">
          <span>Free 2026 Tax Season Resources — Catch Up Bookkeeping Available | <a href="https://bench.co" target="_blank" rel="noreferrer" className="underline font-bold">Learn More →</a></span>
          <button onClick={() => setShowBanner(false)} className="absolute right-4 hover:opacity-70">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      <header
        className={`fixed left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md py-3" : "bg-white border-b border-gray-100 py-4"
        }`}
        style={{ top: showBanner ? '36px' : '0' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <img
              src={`${import.meta.env.BASE_URL}images/bench-logo.png`}
              alt="Bench"
              className="h-8 w-auto object-contain"
            />
            <div className="h-5 w-px bg-gray-300 hidden sm:block"></div>
            <div className="text-sm font-medium text-muted-foreground hidden sm:block">
              Bookkeeping & Tax
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-6">
            {[
              { name: "Legislative", id: "section-Legislative & Regulatory Changes" },
              { name: "Technology", id: "section-AI, Automation & Technology" },
              { name: "Outsourcing", id: "section-Why Outsource Your Bookkeeping" },
              { name: "Tax Tips", id: "section-Practical Bookkeeping & Tax Tips" }
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => scrollTo(item.id)}
                className="text-sm font-medium text-secondary/80 hover:text-secondary transition-colors duration-200"
              >
                {item.name}
              </button>
            ))}
          </nav>

          <div className="w-[100px]" />
        </div>
      </header>
    </>
  );
}
