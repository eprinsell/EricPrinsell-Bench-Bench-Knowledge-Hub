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
      className="relative bg-white border border-border rounded-2xl p-6 sm:p-8 overflow-hidden hover:shadow-md transition-shadow duration-300 group scroll-mt-28"
    >
      {/* Left Accent Border */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary/40 group-hover:bg-primary transition-colors"></div>

      <div className="flex flex-col gap-6">
        <header className="flex flex-col sm:flex-row sm:items-start gap-4 justify-between">
          <h3 className="text-xl sm:text-2xl font-bold text-secondary leading-tight flex items-start gap-3">
            <span className="inline-flex items-center justify-center bg-secondary text-white w-8 h-8 rounded-md text-sm shrink-0 mt-1">
              {topic.number}
            </span>
            <span>{topic.title.replace(`${topic.number}. `, "")}</span>
          </h3>
        </header>

        <div className="space-y-4 text-foreground/80 leading-relaxed">
          {topic.content.map((paragraph, i) => {
            // Handle subheadings in paragraphs for nicer formatting
            const isSubheading = paragraph.includes(":") && paragraph.length < 150;
            if (isSubheading) {
              const [strong, ...rest] = paragraph.split(":");
              return (
                <p key={i}>
                  <strong className="text-secondary font-semibold">{strong}:</strong>
                  {rest.join(":")}
                </p>
              );
            }
            return <p key={i}>{paragraph}</p>;
          })}
        </div>

        {topic.callout && (
          <div className="mt-2 bg-[#FFF8DC] border border-[#E0B152] rounded-xl p-5 flex gap-4 shadow-sm">
            <div className="flex-shrink-0 mt-1">
              {topic.callout.toLowerCase().includes("tip") || topic.callout.toLowerCase().includes("opportunity") ? (
                <Lightbulb className="w-5 h-5 text-[#E0B152]" />
              ) : (
                <Info className="w-5 h-5 text-[#E0B152]" />
              )}
            </div>
            <div className="text-secondary font-medium leading-relaxed">
              {topic.callout}
            </div>
          </div>
        )}

        <footer className="mt-4 pt-4 border-t border-border flex flex-wrap gap-2">
          {topic.sources.map((source, i) => (
            <span 
              key={i} 
              className="inline-flex items-center px-2.5 py-1 rounded-md bg-muted text-muted-foreground text-xs font-medium border border-border"
            >
              Source: {source}
            </span>
          ))}
        </footer>
      </div>
    </motion.article>
  );
}
