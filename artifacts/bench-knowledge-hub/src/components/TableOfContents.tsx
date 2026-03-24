import { Search } from "lucide-react";
import type { Topic } from "@/data/topics";

interface Props {
  topics: Topic[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const QUICK_SECTIONS = [
  { id: "tax-deadlines", label: "2026 Tax Deadlines" },
  { id: "tools-resources", label: "Free Tools & Resources" },
  { id: "tax-faq", label: "Tax FAQs" },
  { id: "customer-stories", label: "Customer Stories" },
];

export function TableOfContents({ topics, searchQuery, onSearchChange }: Props) {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: "smooth"
      });
    }
  };

  return (
    <div id="toc" className="bg-card border border-border rounded-2xl p-6 sm:p-8 mb-16 scroll-mt-28 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6 border-b border-border pb-6">
        <div>
          <h2 className="text-2xl font-bold text-secondary mb-2">Table of Contents</h2>
          <p className="text-muted-foreground text-sm">Quickly jump to any of the 25 topics or key sections</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-muted-foreground" />
          </div>
          <input
            type="text"
            className="w-full bg-white border border-border text-foreground placeholder:text-muted-foreground rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
            placeholder="Search topics..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      {!searchQuery && (
        <div className="mb-6 pb-6 border-b border-border/50">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">Key Sections</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className="px-3 py-1.5 rounded-lg bg-secondary/5 border border-secondary/20 text-secondary text-xs font-semibold hover:bg-secondary/10 transition-colors"
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
        {topics.map((topic) => (
          <button
            key={topic.id}
            onClick={() => scrollTo(topic.id)}
            className="text-left text-sm text-foreground/80 hover:text-secondary truncate transition-colors py-1 flex items-center gap-3 group"
          >
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white border border-secondary flex items-center justify-center text-xs font-bold text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
              {topic.number}
            </span>
            <span className="truncate group-hover:underline decoration-secondary/30 underline-offset-4">
              {topic.title.replace(`${topic.number}. `, "")}
            </span>
          </button>
        ))}
      </div>
      
      {topics.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          No topics found matching "{searchQuery}"
        </div>
      )}
    </div>
  );
}
