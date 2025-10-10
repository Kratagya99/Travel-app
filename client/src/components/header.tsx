import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Plane, Menu } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isHome = location === "/";

  return (
    <header className={`sticky top-0 z-50 border-b ${isHome ? 'bg-background/80 backdrop-blur-sm' : 'bg-background'}`}>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 font-bold text-xl hover-elevate px-2 py-1 rounded-md" data-testid="link-home">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Plane className="w-5 h-5 text-primary-foreground" />
            </div>
            <span>TripCraft</span>
          </a>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/plan">
            <a className={`text-sm font-medium hover:text-primary transition-colors ${
              location === '/plan' ? 'text-primary' : 'text-muted-foreground'
            }`} data-testid="link-plan">
              Plan Trip
            </a>
          </Link>
          <Link href="/saved">
            <a className={`text-sm font-medium hover:text-primary transition-colors ${
              location === '/saved' ? 'text-primary' : 'text-muted-foreground'
            }`} data-testid="link-saved">
              Saved Trips
            </a>
          </Link>
          <ThemeToggle />
        </nav>

        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="flex flex-col p-4 gap-2">
            <Link href="/plan">
              <a className="px-4 py-2 rounded-md hover:bg-muted font-medium" data-testid="link-mobile-plan">
                Plan Trip
              </a>
            </Link>
            <Link href="/saved">
              <a className="px-4 py-2 rounded-md hover:bg-muted font-medium" data-testid="link-mobile-saved">
                Saved Trips
              </a>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
