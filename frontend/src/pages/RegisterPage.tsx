import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Eye, EyeOff, Mail, User, Building2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { AxiosError } from "axios";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    accountType: "individual" as "individual" | "institution",
    organization: "",
    agreeTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Password strength
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    feedback: "",
  });

  const validatePassword = (password: string) => {
    let score = 0;
    let feedback = "";
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score === 5) feedback = "Strong";
    else if (score >= 3) feedback = "Good";
    else if (score >= 1) feedback = "Weak";
    else feedback = "Very weak";

    return { score, feedback };
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPass = e.target.value;
    update("password", newPass);
    setPasswordStrength(validatePassword(newPass));
  };

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.agreeTerms) {
      setError("You must agree to the terms and privacy policy.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    try {
      await register(formData);
      navigate("/");
    } catch (err) {
      const axiosError = err as AxiosError<{ message?: string; errors?: Record<string, string[]> }>;
      const data = axiosError.response?.data;
      if (data?.errors) {
        const firstError = Object.values(data.errors)[0]?.[0];
        setError(firstError || "Registration failed");
      } else if (data?.message) {
        setError(data.message);
      } else {
        setError("Registration failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const update = (field: string, value: string | boolean) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-20">
        <div className="container max-w-md">
          <div className="bg-card rounded-2xl border border-border p-8 shadow-soft">
            <div className="text-center mb-8">
              <Link to="/" className="font-heading text-2xl font-extrabold text-foreground">
                QBOT<span className="text-primary">.</span>
              </Link>
              <h1 className="font-heading text-xl font-bold text-foreground mt-4">
                Create your account
              </h1>
              <p className="text-sm text-muted-foreground mt-2">
                Join 50,000+ builders and educators
              </p>
            </div>

            <div className="flex border border-border rounded-xl overflow-hidden mb-6">
              <button
                type="button"
                onClick={() => update("accountType", "individual")}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium transition-colors ${
                  formData.accountType === "individual"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                <User className="h-4 w-4" /> Individual
              </button>
              <button
                type="button"
                onClick={() => update("accountType", "institution")}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium border-l border-border transition-colors ${
                  formData.accountType === "institution"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                <Building2 className="h-4 w-4" /> Institution
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
                  {error}
                </div>
              )}
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Full Name</label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => update("fullName", e.target.value)}
                  placeholder="Jane Smith"
                  className="w-full border border-border bg-background text-sm text-foreground px-4 py-3 rounded-xl placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  required
                />
              </div>
              {formData.accountType === "institution" && (
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Organization</label>
                  <input
                    type="text"
                    value={formData.organization}
                    onChange={(e) => update("organization", e.target.value)}
                    placeholder="School or company"
                    className="w-full border border-border bg-background text-sm text-foreground px-4 py-3 rounded-xl placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
              )}
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-border bg-background text-sm text-foreground pl-10 pr-4 py-3 rounded-xl placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handlePasswordChange}
                    placeholder="Min. 8 characters"
                    className="w-full border border-border bg-background text-sm text-foreground px-4 py-3 pr-10 rounded-xl placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <div className="mt-1">
                  <div className="h-1 w-full bg-muted rounded overflow-hidden">
                    <div
                      className={`h-1 rounded transition-all ${
                        passwordStrength.score >= 4 ? "bg-success w-full" :
                        passwordStrength.score === 3 ? "bg-primary w-3/4" :
                        passwordStrength.score === 2 ? "bg-warning w-1/2" :
                        passwordStrength.score === 1 ? "bg-destructive w-1/4" : "bg-destructive w-0"
                      }`}
                    />
                  </div>
                  <p className="text-xs mt-1 text-muted-foreground">
                    {passwordStrength.feedback && `Strength: ${passwordStrength.feedback}`}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    Must contain at least 8 chars, one uppercase, one number, one symbol.
                  </p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Confirm Password</label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => update("confirmPassword", e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-border bg-background text-sm text-foreground px-4 py-3 rounded-xl placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  required
                />
              </div>
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.agreeTerms}
                  onChange={(e) => update("agreeTerms", e.target.checked)}
                  className="h-4 w-4 rounded border-border accent-primary mt-0.5"
                />
                <span className="text-xs text-muted-foreground">
                  I agree to the <a href="#" className="text-primary font-medium">Terms</a> and{" "}
                  <a href="#" className="text-primary font-medium">Privacy Policy</a>
                </span>
              </label>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-xl hover:bg-primary/90 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>

            <p className="text-center text-sm text-muted-foreground mt-6">
              Already have an account?{" "}
              <Link to="/login" className="font-semibold text-primary hover:text-primary/80">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}