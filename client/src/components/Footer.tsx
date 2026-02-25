import { Link } from "wouter";
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <div className="font-serif text-3xl tracking-widest font-light text-background">
                MERIDIAN
              </div>
              <div className="text-[10px] tracking-[0.3em] uppercase font-medium text-background/50 mt-1">
                Architects
              </div>
            </div>
            <p className="text-background/60 text-sm leading-relaxed max-w-sm font-sans">
              Creating architecture that endures. We design spaces that inspire, 
              function with precision, and stand as testament to thoughtful 
              craftsmanship for generations.
            </p>
            <div className="flex gap-4 mt-8">
              <a
                href="#"
                data-testid="link-social-instagram"
                className="w-9 h-9 border border-background/20 flex items-center justify-center transition-colors hover-elevate"
                aria-label="Instagram"
              >
                <Instagram size={15} className="text-background/60" />
              </a>
              <a
                href="#"
                data-testid="link-social-linkedin"
                className="w-9 h-9 border border-background/20 flex items-center justify-center transition-colors hover-elevate"
                aria-label="LinkedIn"
              >
                <Linkedin size={15} className="text-background/60" />
              </a>
              <a
                href="#"
                data-testid="link-social-twitter"
                className="w-9 h-9 border border-background/20 flex items-center justify-center transition-colors hover-elevate"
                aria-label="Twitter"
              >
                <Twitter size={15} className="text-background/60" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase font-medium text-background/50 mb-6 font-sans">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Projects", href: "/projects" },
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} data-testid={`link-footer-${link.label.toLowerCase()}`}>
                    <span className="text-sm text-background/60 cursor-pointer transition-colors font-sans">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase font-medium text-background/50 mb-6 font-sans">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <MapPin size={14} className="text-accent mt-0.5 shrink-0" />
                <span className="text-sm text-background/60 font-sans leading-relaxed">
                  12 Bree Street, Cape Town<br />8001, South Africa
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone size={14} className="text-accent shrink-0" />
                <a href="tel:+27214020000" className="text-sm text-background/60 font-sans" data-testid="link-footer-phone">
                  +27 21 402 0000
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail size={14} className="text-accent shrink-0" />
                <a href="mailto:studio@meridianarch.co.za" className="text-sm text-background/60 font-sans" data-testid="link-footer-email">
                  studio@meridianarch.co.za
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/35 font-sans tracking-wide">
            &copy; {new Date().getFullYear()} Meridian Architects. All rights reserved.
          </p>
          <p className="text-xs text-background/35 font-sans tracking-wide">
            Registered with SACAP &middot; Practice No. 2005/001
          </p>
        </div>
      </div>
    </footer>
  );
}
