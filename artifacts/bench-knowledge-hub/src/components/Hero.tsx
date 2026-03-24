import { motion } from "framer-motion";
import { Calendar, ArrowDown, ArrowRight } from "lucide-react";

export function Hero() {
  const scrollToContent = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="relative pt-40 pb-20 lg:pt-56 lg:pb-32 overflow-hidden bg-background">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted border border-border text-secondary mb-6"
        >
          <Calendar className="w-4 h-4" />
          <span className="text-xs font-semibold uppercase tracking-wider">Last updated: March 2026</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-secondary mb-6 max-w-4xl mx-auto leading-tight"
        >
          Tax Season 2026: Knowledge Hub
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          The top 25 hot topics every small business owner needs to know about bookkeeping, tax filing, outsourcing, and regulatory changes in 2026.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          <button
            onClick={() => scrollToContent("section-Legislative & Regulatory Changes")}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white border border-border text-secondary hover:bg-muted transition-all duration-300 group shadow-sm hover:shadow"
          >
            <span className="font-semibold text-sm">Legislative Changes</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </button>

          <button
            onClick={() => scrollToContent("section-Practical Bookkeeping & Tax Tips")}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white border border-border text-secondary hover:bg-muted transition-all duration-300 group shadow-sm hover:shadow"
          >
            <span className="font-semibold text-sm">Tax Tips</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </button>

          <button
            onClick={() => scrollToContent("section-AI, Automation & Technology")}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white border border-border text-secondary hover:bg-muted transition-all duration-300 group shadow-sm hover:shadow"
          >
            <span className="font-semibold text-sm">Tech & AI Tools</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </button>

          <button
            onClick={() => scrollToContent("toc")}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white border border-border text-secondary hover:bg-muted transition-all duration-300 group shadow-sm hover:shadow"
          >
            <span className="font-semibold text-sm">All Topics ↓</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <button
            onClick={() => window.open('https://bench.co', '_blank')}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-bold text-base bg-secondary text-white hover:bg-secondary/90 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            Get Bench — Free Trial
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
