import { Star } from "lucide-react";

const testimonials = [
  { name: "Dr. Sarah Chen", role: "STEM Director", institution: "Westlake Academy", quote: "QBOT transformed our robotics program. The modular approach means students can work at their own pace.", rating: 5, product: "QBOT Pro" },
  { name: "Marcus Rivera", role: "Robotics Coach", institution: "MIT Lincoln Lab Outreach", quote: "The transition from block coding to Python is seamless. Students don't even realize they're learning.", rating: 5, product: "QBOT Builder" },
  { name: "Prof. Yuki Tanaka", role: "CS Faculty", institution: "University of Tokyo", quote: "We use the Titan platform for our graduate-level autonomous systems course. The ROS2 integration is production-quality.", rating: 5, product: "QBOT Titan" },
  { name: "Elena Kowalski", role: "Parent & Engineer", institution: "Home Educator", quote: "Bought the Scout for my 9-year-old. Six months later she's programming in Python and won her school's science fair.", rating: 5, product: "QBOT Scout" },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="border-b border-border py-12 sm:py-20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12">
          <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">Case Studies</span>
          <h2 className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-2 tracking-tight">From the Field</h2>
          <p className="font-sans text-sm sm:text-base text-muted-foreground mt-2 max-w-lg">
            Educators and builders trust QBOT in classrooms, labs, and competitions worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-card p-5 sm:p-8 space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-3 w-3 fill-primary text-primary" />
                  ))}
                </div>
                <span className="font-mono text-[9px] sm:text-[10px] text-muted-foreground tracking-wider uppercase">{t.product}</span>
              </div>
              <blockquote className="font-sans text-sm text-foreground leading-relaxed">"{t.quote}"</blockquote>
              <div className="pt-2 border-t border-border">
                <span className="font-mono text-xs font-semibold text-foreground block">{t.name}</span>
                <span className="font-sans text-[10px] sm:text-xs text-muted-foreground">{t.role}, {t.institution}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
