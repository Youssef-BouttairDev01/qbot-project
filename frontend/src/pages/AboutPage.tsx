import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Target, Heart, Lightbulb, Users } from "lucide-react";

const values = [
  { icon: Target, title: "Mission-Driven", description: "Making robotics education accessible to every student, everywhere." },
  { icon: Heart, title: "Quality First", description: "Professional-grade materials and engineering in every kit we ship." },
  { icon: Lightbulb, title: "Innovation", description: "Constantly pushing the boundaries of what educational robotics can be." },
  { icon: Users, title: "Community", description: "Building a global community of educators, builders, and researchers." },
];

const team = [
  { name: "Elena Rodriguez", role: "CEO & Co-Founder", bio: "Former SpaceX engineer with a passion for STEM education." },
  { name: "David Park", role: "CTO & Co-Founder", bio: "15 years in embedded systems and robotics research at MIT." },
  { name: "Sarah Chen", role: "VP of Education", bio: "Former K-12 STEM coordinator with curriculum design expertise." },
  { name: "Marcus Johnson", role: "Head of Engineering", bio: "Led hardware teams at Boston Dynamics and Anki." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20 sm:pt-24 pb-16 sm:pb-20">
        <div className="container px-4 sm:px-6 lg:px-8">
          {/* Hero */}
          <div className="text-center mb-12 sm:mb-20">
            <span className="text-sm font-semibold text-primary">About QBOT</span>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground mt-2">
              Empowering the Next Generation of Engineers
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed">
              Founded in 2022, QBOT is on a mission to make robotics education accessible,
              engaging, and professionally relevant for learners of all ages.
            </p>
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-20">
            {values.map((v) => (
              <div key={v.title} className="bg-card rounded-2xl border border-border p-5 sm:p-6 shadow-card">
                <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <v.icon className="h-5 sm:h-6 w-5 sm:w-6" />
                </div>
                <h3 className="font-heading text-base sm:text-lg font-bold text-foreground">{v.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="bg-primary rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 mb-12 sm:mb-20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
              {[
                { value: "5,200+", label: "Schools" },
                { value: "42", label: "Countries" },
                { value: "50,000+", label: "Students" },
                { value: "127", label: "Courses" },
              ].map((s) => (
                <div key={s.label}>
                  <span className="text-2xl sm:text-3xl font-extrabold text-primary-foreground font-heading block">{s.value}</span>
                  <span className="text-xs sm:text-sm text-primary-foreground/70 mt-1 block">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-sm font-semibold text-primary">Our Team</span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-foreground mt-2">Meet the Founders</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {team.map((t) => (
              <div key={t.name} className="bg-card rounded-2xl border border-border p-5 sm:p-6 text-center shadow-card">
                <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-base sm:text-lg font-bold text-primary">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <h3 className="font-heading text-sm sm:text-base font-bold text-foreground">{t.name}</h3>
                <p className="text-xs font-semibold text-primary mt-1">{t.role}</p>
                <p className="text-sm text-muted-foreground mt-2">{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
