import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { subscribeNewsletter } from "@/lib/newsletter";
import { toast } from "sonner";
import { AxiosError } from "axios";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await subscribeNewsletter(email);
      setSubmitted(true);
      setEmail("");
      toast.success("Subscribed successfully!");
    } catch (error: unknown) {
      let message = "Subscription failed";
      if (error instanceof AxiosError) {
        message = error.response?.data?.message || message;
      }
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="border-b border-border py-12 sm:py-20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="border border-border p-5 sm:p-8 md:p-12 bg-card">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
                Stay Updated
              </span>
              <h2 className="font-mono text-xl sm:text-2xl md:text-3xl font-bold text-foreground mt-2 tracking-tight">
                Engineering<br />Dispatches
              </h2>
              <p className="font-sans text-sm text-muted-foreground mt-3 leading-relaxed">
                New product launches, curriculum updates, and firmware releases. No spam — pure signal.
              </p>
            </div>
            <div>
              {submitted ? (
                <div className="border border-primary/30 bg-primary/5 p-5 sm:p-6">
                  <span className="font-mono text-sm font-semibold text-foreground">
                    Subscribed successfully.
                  </span>
                  <p className="font-sans text-xs text-muted-foreground mt-1">
                    Check your inbox for the confirmation.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="engineer@example.com"
                      required
                      disabled={loading}
                      className="flex-1 border border-border bg-background font-mono text-sm text-foreground px-4 py-3 placeholder:text-muted-foreground outline-none focus:border-primary transition-colors disabled:opacity-50"
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-primary text-primary-foreground font-mono text-sm font-semibold px-6 py-3 hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Subscribing...
                        </>
                      ) : (
                        <>
                          Subscribe
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                  <p className="font-mono text-[10px] text-muted-foreground">
                    By subscribing you agree to our privacy policy.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}