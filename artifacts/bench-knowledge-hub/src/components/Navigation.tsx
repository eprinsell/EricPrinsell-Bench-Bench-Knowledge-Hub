import { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import { Link } from "wouter";

export function Navigation() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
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
      <header
        className={`fixed top-1 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? "glass-header py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="text-3xl font-bold tracking-tighter text-primary">BENCH</div>
            <div className="h-6 w-px bg-white/20 mx-2 hidden sm:block"></div>
            <div className="text-sm font-medium text-white/80 hidden sm:block">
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
                className="text-sm font-medium text-white/70 hover:text-primary transition-colors duration-200"
              >
                {item.name}
              </button>
            ))}
          </nav>

          <button
            onClick={() => window.open('https://bench.co', '_blank')}
            className="px-5 py-2 rounded-full font-semibold text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-[0_0_15px_rgba(245,197,24,0.3)] hover:shadow-[0_0_25px_rgba(245,197,24,0.5)] active:scale-95"
          >
            Get Bench
          </button>
        </div>
      </header>
    </>
  );
}
