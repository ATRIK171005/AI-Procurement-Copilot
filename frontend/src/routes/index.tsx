import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { Mail, Lock, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  component: LoginPage,
});

export function LoginPage() {
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => {
      setIsLoading(false);
      navigate({ to: '/dashboard' });
    }, 1500);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-background overflow-hidden ambient-grid p-4">
      {/* Animated Background Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand/30 rounded-full filter blur-[100px] animate-blob" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-chart-2/20 rounded-full filter blur-[100px] animate-blob animation-delay-2000" />
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-chart-3/20 rounded-full filter blur-[100px] animate-blob animation-delay-4000" />

      {/* Main Container */}
      <div className="z-10 w-full max-w-md fade-rise">
        <div className={cn(
          "flex flex-col gap-8 p-10 rounded-[2rem]",
          "glass-panel bento-card shadow-2xl relative overflow-hidden"
        )}>
          {/* Subtle top glare */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* Header */}
          <div className="flex flex-col items-center gap-4 text-center w-full mt-2">
            <div className="w-24 h-24 rounded-[1.5rem] bg-background/50 border border-brand/30 flex items-center justify-center mb-1 pulse-glow relative overflow-hidden group shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 pointer-events-none" />
              <img 
                src="/maersk-logo.png" 
                alt="Maersk Logo" 
                className="w-full h-full object-cover relative z-10 transition-transform duration-500 group-hover:scale-105" 
                style={{ filter: 'invert(1) hue-rotate(180deg) brightness(1.8) contrast(1.2) saturate(1.2)' }}
              />
            </div>
            <div className="flex flex-col gap-1 mt-1">
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                Welcome Back
              </h1>
              <p className="text-sm text-muted-foreground">
                Enter your credentials to access the dashboard
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="flex flex-col gap-5 w-full">
            <div className="flex flex-col gap-4">
              {/* Email Input */}
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-brand transition-colors">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-background/50 border border-border/50 rounded-xl text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-brand/50 focus:ring-1 focus:ring-brand/50 transition-all shadow-inner"
                />
              </div>

              {/* Password Input */}
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-brand transition-colors">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  required
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-background/50 border border-border/50 rounded-xl text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-brand/50 focus:ring-1 focus:ring-brand/50 transition-all shadow-inner"
                />
              </div>
            </div>

            <div className="flex items-center justify-between mt-1 mb-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative w-5 h-5 rounded border border-border/60 bg-background/50 group-hover:border-brand/50 transition-colors flex items-center justify-center">
                  <input type="checkbox" className="absolute opacity-0 cursor-pointer w-full h-full" />
                  <div className="w-2.5 h-2.5 rounded-sm bg-brand opacity-0 transition-opacity peer-checked:opacity-100" />
                </div>
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">Remember me</span>
              </label>
              <a href="#" className="text-sm text-brand hover:text-brand-glow hover:underline transition-colors">
                Forgot password?
              </a>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className={cn(
                "relative group overflow-hidden w-full",
                "px-6 py-4 rounded-xl border border-brand/30",
                "bg-brand text-brand-foreground font-semibold text-lg",
                "hover:bg-brand/90 hover:border-brand/50 hover:shadow-[0_0_20px_-5px_var(--brand-glow)] transition-all duration-300",
                "active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none"
              )}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isLoading ? (
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-foreground thinking-dot" />
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-foreground thinking-dot" />
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-foreground thinking-dot" />
                  </div>
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
            </button>
          </form>

          {/* Footer Link */}
          <p className="text-center text-sm text-muted-foreground mt-2">
            Don't have an account?{' '}
            <Link to="/signup" className="text-foreground font-medium hover:text-brand transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
