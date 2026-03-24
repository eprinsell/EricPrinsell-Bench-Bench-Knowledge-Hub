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
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0E100D]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-br from-[#1A1A1A] to-[#111111] border border-primary/20 rounded-3xl p-8 md:p-12 lg:p-16 text-center shadow-2xl shadow-black/50"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Clean Up Your Books?
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Bench combines dedicated human bookkeepers with powerful software to deliver accurate monthly financials — so you can focus on growing your business, not tracking receipts.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button 
              onClick={() => window.open('https://bench.co', '_blank')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-lg bg-primary text-primary-foreground hover:bg-yellow-400 transition-all shadow-[0_0_20px_rgba(245,197,24,0.4)] hover:shadow-[0_0_30px_rgba(245,197,24,0.6)] hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2"
            >
              Get Started with Bench
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {benefits.map((benefit, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-white/80 font-medium">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                {benefit}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
