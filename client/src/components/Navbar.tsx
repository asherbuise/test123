import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  const isHome = location === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isTransparent
          ? "bg-transparent"
          : "bg-background/95 backdrop-blur-md border-b border-border"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link href="/" data-testid="link-logo">
            <div className="flex flex-col leading-none cursor-pointer">
              <span
                className={`font-serif text-2xl tracking-widest font-light transition-colors duration-300 ${
                  isTransparent ? "text-white" : "text-foreground"
                }`}
              >
                MERIDIAN
              </span>
              <span
                className={`text-[10px] tracking-[0.3em] uppercase font-sans font-medium transition-colors duration-300 ${
                  isTransparent ? "text-white/70" : "text-muted-foreground"
                }`}
              >
                Architects
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} data-testid={`link-nav-${link.label.toLowerCase()}`}>
                <span
                  className={`text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 cursor-pointer relative group ${
                    isTransparent
                      ? "text-white/80 hover:text-white"
                      : location === link.href
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px transition-all duration-300 ${
                      location === link.href ? "w-full bg-accent" : "w-0 group-hover:w-full bg-accent"
                    }`}
                  />
                </span>
              </Link>
            ))}
            <Link href="/contact">
              <Button
                size="sm"
                className="text-xs tracking-[0.15em] uppercase ml-2"
                data-testid="button-nav-inquiry"
              >
                Start a Project
              </Button>
            </Link>
          </div>

          <button
            className={`lg:hidden p-2 transition-colors ${
              isTransparent ? "text-white" : "text-foreground"
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-background/98 backdrop-blur-md border-t border-border">
          <div className="px-6 py-8 flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} data-testid={`link-mobile-${link.label.toLowerCase()}`}>
                <span
                  className={`text-sm tracking-[0.2em] uppercase font-medium block transition-colors cursor-pointer ${
                    location === link.href ? "text-accent" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <Link href="/contact">
              <Button className="w-full text-xs tracking-[0.15em] uppercase mt-2" data-testid="button-mobile-inquiry">
                Start a Project
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
