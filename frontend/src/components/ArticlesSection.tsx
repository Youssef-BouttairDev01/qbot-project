import { useQuery } from "@tanstack/react-query";
import { getArticles, type Article } from "@/lib/articles";
import { ArticleCard } from "./ArticleCard";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function ArticlesSection() {
  const { data: articles = [], isLoading } = useQuery<Article[]>({
    queryKey: ["articles", "featured"],
    queryFn: () => getArticles({ per_page: 3 }),
  });

  const displayArticles = articles.slice(0, 3);

  if (isLoading) {
    return (
      <section id="articles" className="py-12 sm:py-20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
            <div>
              <span className="text-sm font-semibold text-primary">Knowledge Base</span>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mt-2">
                Engineering Journal
              </h2>
              <p className="text-muted-foreground mt-2 sm:mt-3 max-w-lg text-sm sm:text-base">
                Technical deep dives, tutorials, and educational resources from our engineering team.
              </p>
            </div>
            <Link
              to="/articles"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              View All Articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="text-center text-muted-foreground py-12">
            Loading articles...
          </div>
        </div>
      </section>
    );
  }

  if (displayArticles.length === 0) {
    return null;
  }

  return (
    <section id="articles" className="py-12 sm:py-20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
          <div>
            <span className="text-sm font-semibold text-primary">Knowledge Base</span>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mt-2">
              Engineering Journal
            </h2>
            <p className="text-muted-foreground mt-2 sm:mt-3 max-w-lg text-sm sm:text-base">
              Technical deep dives, tutorials, and educational resources from our engineering team.
            </p>
          </div>
          <Link
            to="/articles"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            View All Articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {displayArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}