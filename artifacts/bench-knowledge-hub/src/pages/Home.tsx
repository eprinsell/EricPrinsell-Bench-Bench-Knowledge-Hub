import { useState, useMemo } from "react";
import { TOPICS, CATEGORIES } from "@/data/topics";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { TableOfContents } from "@/components/TableOfContents";
import { TopicCard } from "@/components/TopicCard";
import { TaxDeadlines } from "@/components/TaxDeadlines";
import { TaxFAQ } from "@/components/TaxFAQ";
import { TaxToolsAndStories } from "@/components/TaxToolsAndStories";
import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

export function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTopics = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return TOPICS;
    
    return TOPICS.filter((topic) => 
      topic.title.toLowerCase().includes(query) || 
      topic.content.some(c => c.toLowerCase().includes(query)) ||
      topic.callout?.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navigation />
      <main className="flex-grow">
        <Hero />

        <TaxDeadlines />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <TableOfContents 
            topics={filteredTopics} 
            searchQuery={searchQuery} 
            onSearchChange={setSearchQuery} 
          />

          <div className="space-y-16">
            {CATEGORIES.map((category) => {
              const categoryTopics = filteredTopics.filter(t => t.category === category);
              
              if (categoryTopics.length === 0) return null;

              return (
                <section key={category} id={`section-${category}`} className="scroll-mt-36">
                  <div className="sticky top-28 z-30 bg-background/95 backdrop-blur-md py-4 mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 border-b border-border/50">
                    <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-muted border border-border text-secondary text-sm font-bold tracking-wide uppercase">
                      {category}
                    </span>
                  </div>
                  
                  <div className="space-y-8">
                    {categoryTopics.map((topic, index) => (
                      <TopicCard key={topic.id} topic={topic} index={index} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>

        <TaxToolsAndStories />
        <TaxFAQ />
      </main>
      <CallToAction />
      <Footer />
      <BackToTop />
    </div>
  );
}
