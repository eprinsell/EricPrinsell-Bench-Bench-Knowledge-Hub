import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function CallToAction() {
  const benefits = [
    "Dedicated human bookkeepers",
    "Tax-ready monthly financials",
    "Intuitive proprietary software",
    "Year-round tax support"
  ];

  return (
    <section className="py-24 relative bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-secondary rounded-3xl p-8 md:p-12 lg:p-16 text-center shadow-xl"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Clean Up Your Books?
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            Bench combines dedicated human bookkeepers with powerful software to deliver accurate monthly financials — so you can focus on growing your business, not tracking receipts.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button 
              onClick={() => window.open('https://bench.co', '_blank')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-lg bg-[#1AA06D] text-white hover:bg-[#15885c] transition-all shadow-lg hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2"
            >
              Get Started with Bench
              <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => window.open('https://bench.co', '_blank')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-lg bg-transparent border-2 border-white text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              Book a Demo
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {benefits.map((benefit, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-white/90 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#FCD269]" />
                {benefit}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
