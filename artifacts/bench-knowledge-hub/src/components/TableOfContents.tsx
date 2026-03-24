import { Search } from "lucide-react";
import type { Topic } from "@/data/topics";

interface Props {
  topics: Topic[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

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
    <div id="toc" className="bg-card border border-border rounded-2xl p-6 sm:p-8 mb-16 scroll-mt-28">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-border pb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Table of Contents</h2>
          <p className="text-white/60 text-sm">Quickly jump to any of the 25 topics</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-white/40" />
          </div>
          <input
            type="text"
            className="w-full bg-background border-2 border-border text-white placeholder:text-white/40 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            placeholder="Search topics..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
        {topics.map((topic) => (
          <button
            key={topic.id}
            onClick={() => scrollTo(topic.id)}
            className="text-left text-sm text-white/70 hover:text-primary truncate transition-colors py-1 flex items-center gap-3 group"
          >
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-white group-hover:bg-primary/20 group-hover:border-primary/30 group-hover:text-primary transition-colors">
              {topic.number}
            </span>
            <span className="truncate">
              {topic.title.replace(`${topic.number}. `, "")}
            </span>
          </button>
        ))}
      </div>
      
      {topics.length === 0 && (
        <div className="text-center py-8 text-white/50">
          No topics found matching "{searchQuery}"
        </div>
      )}
    </div>
  );
}
