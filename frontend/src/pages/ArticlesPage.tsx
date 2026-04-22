import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getArticles, type Article } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";

export default function ArticlesPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const { data: articles = [], isLoading } = useQuery<Article[]>({
    queryKey: ["articles"],
    queryFn: () => getArticles(),
  });

  const allCategories = [
    "All",
    ...Array.from(new Set(articles.map((a) => a.category))).filter(Boolean),
  ];

  const filtered =
    activeCategory === "All"
      ? articles
      : articles.filter((a) => a.category === activeCategory);

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-24 pb-20 text-center text-muted-foreground">
          Loading articles...
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-20">
        <div className="container">
          <div className="flex items-center gap-2 mb-8 text-sm text-muted-foreground">
            <Link to="/">Home</Link>
            <span>/</span>
            <span className="text-foreground font-medium">Articles</span>
          </div>

          <div className="mb-10">
            <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-foreground">
              Engineering Journal
            </h1>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-sm px-4 py-2 rounded-full border ${
                  activeCategory === cat
                    ? "bg-primary text-white border-primary"
                    : "bg-card text-muted-foreground hover:bg-muted"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center text-muted-foreground py-20">
              No articles found in this category.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}