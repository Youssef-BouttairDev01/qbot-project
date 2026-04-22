import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CategoryCards } from "@/components/CategoryCard";
import { ProductSlider } from "@/components/ProductSlider";
import { ProductGrid } from "@/components/ProductGrid";
import { ArticlesSection } from "@/components/ArticlesSection";
import { EducationSection } from "@/components/EducationSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CompareSection } from "@/components/CompareSection";
import { SpecsSection } from "@/components/SpecsSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16 sm:pt-20">
        <HeroSection />
        <CategoryCards />
        <ProductSlider />
        <ProductGrid />
        <ArticlesSection />
        <EducationSection />
        <CompareSection />
        <TestimonialsSection />
        <SpecsSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
