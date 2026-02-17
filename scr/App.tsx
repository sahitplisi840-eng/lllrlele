import { Switch, Route, Link, useLocation } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import Home from "@/pages/Home";
import Sponsors from "@/pages/Sponsors";
import AboutMe from "@/pages/AboutMe";
import SupportContact from "@/pages/SupportContact";
import Planets from "@/pages/Planets";
import NotFoundPage from "@/pages/NotFoundPage";
import Login from "@/pages/Login";
import AdminDashboard from "@/pages/AdminDashboard";
import { Menu, X, Lock } from "lucide-react";
import { useState } from "react";
import { MusicPlayer } from "@/components/MusicPlayer";
import profileImage from "@/assets/profile.png";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About Me" },
  { path: "/support", label: "Support & Contact" },
  { path: "/planets", label: "Planets" },
  { path: "/login", label: "Admin", icon: Lock },
];

function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 backdrop-blur-lg bg-background/80">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer" data-testid="link-home-logo">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-chart-2 p-0.5">
                <img 
                  src={profileImage} 
                  alt="TrimoO Profile" 
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <span className="text-xl font-bold font-heading bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                TrimoO
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <nav className="hidden md:flex items-center gap-2">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path}>
                  <span
                    className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring hover-elevate active-elevate-2 min-h-9 px-4 py-2 cursor-pointer ${
                      location === item.path 
                        ? 'bg-primary text-primary-foreground border border-primary-border' 
                        : 'border border-transparent'
                    }`}
                    data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {item.label}
                  </span>
                </Link>
              ))}
            </nav>

            <MusicPlayer />

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 flex flex-col gap-2 pb-4">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <span
                  className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring hover-elevate active-elevate-2 min-h-9 px-4 py-2 w-full justify-start cursor-pointer ${
                    location === item.path 
                      ? 'bg-primary text-primary-foreground border border-primary-border' 
                      : 'border border-transparent'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`nav-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/sponsors" component={Sponsors} />
      <Route path="/about" component={AboutMe} />
      <Route path="/support" component={SupportContact} />
      <Route path="/planets" component={Planets} />
      <Route path="/login" component={Login} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route component={NotFoundPage} />
    </Switch>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <main>
          <Router />
        </main>
      </div>
      <Toaster />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
