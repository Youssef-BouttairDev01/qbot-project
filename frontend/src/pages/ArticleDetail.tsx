import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getArticleBySlug, type Article } from "@/lib/articles";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Calendar, Clock, User } from "lucide-react";

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();

  const { data: article, isLoading, error } = useQuery<Article>({
    queryKey: ["article", slug],
    queryFn: () => getArticleBySlug(slug!),
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center pt-32">
          <div className="text-muted-foreground">Loading article...</div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-32 pb-20 text-center">
          <h1 className="text-2xl font-bold">Article not found</h1>
          <Link to="/articles" className="text-primary mt-4 inline-block">
            ← Back to articles
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-20">
        <div className="container max-w-3xl">
          <Link to="/articles" className="text-sm text-muted-foreground hover:text-foreground">
            ← Back to articles
          </Link>

          <div className="mt-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                {article.category}
              </span>
              {article.emoji && (
                <span className="text-xl">{article.emoji}</span>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mt-4">{article.title}</h1>
            <p className="text-xl text-muted-foreground mt-2">{article.excerpt}</p>

            <div className="flex flex-wrap gap-4 mt-6 text-sm text-muted-foreground border-t border-b py-4">
              <div className="flex items-center gap-1">
                <User className="h-4 w-4" />
                <span>{article.author}</span>
                {article.authorRole && (
                  <span className="text-xs text-muted-foreground ml-1">({article.authorRole})</span>
                )}
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{new Date(article.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{article.readTime} min read</span>
              </div>
            </div>

            {article.image && (
              <img
                src={article.image}
                alt={article.title}
                className="w-full rounded-xl mt-6 object-cover"
              />
            )}

            <div className="mt-8 prose prose-lg max-w-none">
              {article.content.split("\n").map((paragraph, i) => (
                <p key={i} className="mb-4 text-muted-foreground leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {article.tags && article.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-muted px-3 py-1 rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}