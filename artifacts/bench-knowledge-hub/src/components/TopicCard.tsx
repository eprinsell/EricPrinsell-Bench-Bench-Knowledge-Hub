import { motion } from "framer-motion";
import { Lightbulb, Info } from "lucide-react";
import type { Topic } from "@/data/topics";

export function TopicCard({ topic, index }: { topic: Topic; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      id={topic.id}
      className="relative bg-card border border-border rounded-2xl p-6 sm:p-8 overflow-hidden hover:border-primary/30 transition-colors duration-300 group scroll-mt-28"
    >
      {/* Left Accent Border */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary/40 group-hover:bg-primary transition-colors"></div>

      <div className="flex flex-col gap-6">
        <header className="flex flex-col sm:flex-row sm:items-start gap-4 justify-between">
          <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
            <span className="text-primary mr-2">{topic.number}.</span>
            {topic.title.replace(`${topic.number}. `, "")}
          </h3>
        </header>

        <div className="space-y-4 text-white/80 leading-relaxed">
          {topic.content.map((paragraph, i) => {
            // Handle subheadings in paragraphs for nicer formatting
            const isSubheading = paragraph.includes(":") && paragraph.length < 150;
            if (isSubheading) {
              const [strong, ...rest] = paragraph.split(":");
              return (
                <p key={i}>
                  <strong className="text-white font-semibold">{strong}:</strong>
                  {rest.join(":")}
                </p>
              );
            }
            return <p key={i}>{paragraph}</p>;
          })}
        </div>

        {topic.callout && (
          <div className="mt-2 bg-[#1A1810] border border-primary/20 rounded-xl p-5 flex gap-4">
            <div className="flex-shrink-0 mt-1">
              {topic.callout.toLowerCase().includes("tip") || topic.callout.toLowerCase().includes("opportunity") ? (
                <Lightbulb className="w-5 h-5 text-primary" />
              ) : (
                <Info className="w-5 h-5 text-primary" />
              )}
            </div>
            <div className="text-primary/90 font-medium leading-relaxed">
              {topic.callout}
            </div>
          </div>
        )}

        <footer className="mt-4 pt-4 border-t border-white/5 flex flex-wrap gap-2">
          {topic.sources.map((source, i) => (
            <span 
              key={i} 
              className="inline-flex items-center px-2.5 py-1 rounded-md bg-white/5 text-white/60 text-xs font-medium border border-white/5"
            >
              Source: {source}
            </span>
          ))}
        </footer>
      </div>
    </motion.article>
  );
}
