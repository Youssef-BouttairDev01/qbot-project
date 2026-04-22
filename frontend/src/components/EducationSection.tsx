import { BookOpen, Code, Users, Award, Cpu, Globe } from "lucide-react";

const features = [
  { icon: BookOpen, title: "127 Curriculum Modules", description: "Standards-aligned lesson plans covering robotics, coding, physics, and engineering design.", stat: "K-12 → University" },
  { icon: Code, title: "Block & Text Coding", description: "Start with visual block programming, transition seamlessly to Python and C++.", stat: "Block → Python → C++" },
  { icon: Users, title: "Classroom Management", description: "Bulk ordering, fleet management, centralized firmware updates, and student progress tracking.", stat: "Up to 200 devices" },
  { icon: Award, title: "Competition Ready", description: "Kits are regulation-compliant for major robotics competitions including VEX, FIRST, and WRO.", stat: "VEX / FIRST / WRO" },
  { icon: Cpu, title: "Open-Source Firmware", description: "Full source code available on GitHub. Custom modules and sensor integrations documented.", stat: "MIT Licensed" },
  { icon: Globe, title: "Multi-Language Support", description: "Curriculum and software available in 12 languages with local educator training programs.", stat: "12 Languages" },
];

export function EducationSection() {
  return (
    <section id="education" className="border-b border-border py-12 sm:py-20 bg-card">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8 sm:gap-12 mb-12 sm:mb-16">
          <div className="lg:col-span-1">
            <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
              For Educators
            </span>
            <h2 className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-2 tracking-tight">
              Built for the Classroom
            </h2>
            <p className="font-sans text-sm sm:text-base text-muted-foreground mt-3 leading-relaxed">
              Not just a toy with a lesson plan attached. Every QBOT kit is designed
              from the ground up as an educational instrument.
            </p>
            <div className="mt-5 sm:mt-6 space-y-3">
              {["NGSS & CSTA aligned", "Teacher training certifications", "24/7 educator support line"].map((item) => (
                <div key={item} className="flex items-center gap-3 font-sans text-sm text-foreground">
                  <span className="h-1.5 w-1.5 bg-primary flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border">
              {features.map((feature) => (
                <div key={feature.title} className="bg-card p-4 sm:p-6 space-y-2 group hover:bg-muted/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <feature.icon className="h-5 w-5 text-primary" />
                    <span className="font-mono text-[9px] sm:text-[10px] text-muted-foreground tracking-wider">
                      {feature.stat}
                    </span>
                  </div>
                  <h3 className="font-mono text-sm font-semibold text-foreground">{feature.title}</h3>
                  <p className="font-sans text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="border border-border p-5 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6 bg-muted/30">
          <div>
            <h3 className="font-mono text-sm font-semibold text-foreground">Institutional Pricing Available</h3>
            <p className="font-sans text-sm text-muted-foreground mt-1">
              Volume discounts for 10+ units. Dedicated support and training included.
            </p>
          </div>
          <div className="flex flex-col xs:flex-row gap-3 w-full sm:w-auto">
            <a href="mailto:edu@qbot.dev" className="bg-primary text-primary-foreground font-mono text-sm font-semibold px-5 sm:px-6 py-3 hover:opacity-90 transition-opacity whitespace-nowrap text-center">
              Request Quote
            </a>
            <a href="#" className="border border-border text-foreground font-mono text-sm px-5 sm:px-6 py-3 hover:bg-muted transition-colors whitespace-nowrap text-center">
              Download Brochure
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
