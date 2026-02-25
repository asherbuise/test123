import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowDown, ChevronRight } from "lucide-react";

const heroImages = [
  "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1920&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80",
  "https://images.unsplash.com/photo-1509822929464-92b5ddb25296?w=1920&q=80",
];

const featuredProjects = [
  {
    id: 1,
    title: "Langa Cultural Centre",
    category: "Public & Civic",
    year: "2024",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&q=80",
    location: "Cape Town, ZA",
  },
  {
    id: 2,
    title: "Waterfront Residence",
    category: "Residential",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    location: "Camps Bay, ZA",
  },
  {
    id: 3,
    title: "Sandton Corporate Tower",
    category: "Commercial",
    year: "2023",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    location: "Johannesburg, ZA",
  },
];

const stats = [
  { value: "28+", label: "Years of Practice" },
  { value: "340+", label: "Projects Completed" },
  { value: "12", label: "Industry Awards" },
  { value: "3", label: "African Countries" },
];

const services = [
  {
    number: "01",
    title: "Architectural Design",
    description: "Comprehensive design services from concept through construction documentation, tailored to your vision and site.",
  },
  {
    number: "02",
    title: "Urban Planning",
    description: "Contextual master planning and urban design that weaves buildings into the fabric of their surroundings.",
  },
  {
    number: "03",
    title: "Interior Architecture",
    description: "Seamless integration of interior environments that extend the architectural narrative from outside to in.",
  },
  {
    number: "04",
    title: "Heritage Conservation",
    description: "Thoughtful restoration and adaptive reuse preserving the character of historically significant structures.",
  },
];

export default function Home() {
  const [activeHero, setActiveHero] = useState(0);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    setHasLoaded(true);
    const interval = setInterval(() => {
      setActiveHero((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      <section className="relative h-screen overflow-hidden" data-testid="section-hero">
        {heroImages.map((img, i) => (
          <div
            key={img}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: i === activeHero ? 1 : 0 }}
          >
            <img
              src={img}
              alt="Architectural project"
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/70" />

        <div className="absolute inset-0 flex flex-col justify-end pb-24 px-8 lg:px-16 max-w-7xl mx-auto left-0 right-0">
          <div
            className="transition-all duration-700"
            style={{
              opacity: hasLoaded ? 1 : 0,
              transform: hasLoaded ? "translateY(0)" : "translateY(20px)",
            }}
          >
            <p className="text-white/60 text-xs tracking-[0.35em] uppercase font-sans mb-6">
              Est. 1996 &nbsp;&mdash;&nbsp; Cape Town, South Africa
            </p>
            <h1 className="font-serif text-white text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] max-w-4xl mb-8">
              Architecture<br />
              <span className="italic">with</span> Purpose
            </h1>
            <p className="text-white/70 text-base max-w-md font-sans leading-relaxed mb-10">
              We design buildings that belong — to their landscape, 
              their community, and their time.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/projects">
                <Button
                  size="lg"
                  className="text-xs tracking-[0.2em] uppercase gap-2"
                  data-testid="button-hero-projects"
                >
                  View Projects <ArrowRight size={14} />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-xs tracking-[0.2em] uppercase bg-white/10 border-white/30 text-white gap-2 backdrop-blur-sm"
                  data-testid="button-hero-contact"
                >
                  Start a Conversation
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveHero(i)}
              data-testid={`button-hero-dot-${i}`}
              className={`transition-all duration-300 rounded-full ${
                i === activeHero ? "w-6 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/40"
              }`}
            />
          ))}
        </div>

        <div className="absolute bottom-8 right-8 lg:right-16 hidden lg:flex flex-col items-center gap-2">
          <span className="text-white/40 text-[9px] tracking-[0.3em] uppercase font-sans" style={{ writingMode: "vertical-rl" }}>
            Scroll
          </span>
          <ArrowDown size={12} className="text-white/40" />
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-foreground" data-testid="section-stats">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-background/10">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center lg:px-8" data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="font-serif text-5xl lg:text-6xl font-light text-background/90 mb-2">
                  {stat.value}
                </div>
                <div className="text-[10px] tracking-[0.25em] uppercase text-background/40 font-sans">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-36" data-testid="section-about-intro">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-sans mb-6">
                About the Practice
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl font-light leading-tight text-foreground mb-8">
                Designing the spaces<br />
                where life <span className="italic">unfolds</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 font-sans">
                Founded in 1996, Meridian Architects has grown into one of Southern Africa's 
                most respected architectural practices. We work across scales — from intimate 
                private residences to landmark civic buildings — always guided by the belief 
                that exceptional architecture improves life.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-10 font-sans">
                Our team of 24 architects, urban designers, and technologists brings together 
                diverse expertise unified by a rigorous design approach and commitment to 
                contextual, sustainable solutions.
              </p>
              <Link href="/about">
                <Button variant="outline" className="text-xs tracking-[0.2em] uppercase gap-2" data-testid="button-about-more">
                  Our Story <ChevronRight size={14} />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"
                  alt="Architects at work"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground p-6 hidden lg:block">
                <div className="font-serif text-2xl font-light">SACAP</div>
                <div className="text-[9px] tracking-[0.25em] uppercase opacity-80 font-sans mt-1">Registered Practice</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-36 bg-card" data-testid="section-projects">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-sans mb-4">
                Selected Work
              </p>
              <h2 className="font-serif text-4xl lg:text-5xl font-light text-foreground">
                Featured Projects
              </h2>
            </div>
            <Link href="/projects">
              <Button variant="ghost" className="text-xs tracking-[0.2em] uppercase gap-2 text-muted-foreground" data-testid="button-all-projects">
                All Projects <ArrowRight size={14} />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {featuredProjects.map((project, i) => (
              <Link href="/projects" key={project.id} data-testid={`card-project-${project.id}`}>
                <div className="group cursor-pointer">
                  <div className="aspect-[3/4] overflow-hidden mb-5">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground font-sans mb-1.5">
                        {project.category} &middot; {project.year}
                      </p>
                      <h3 className="font-serif text-xl font-light text-foreground group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-muted-foreground font-sans mt-1">{project.location}</p>
                    </div>
                    <ArrowRight
                      size={16}
                      className="text-muted-foreground group-hover:text-accent transition-all duration-300 group-hover:translate-x-1 mt-1 shrink-0"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-36" data-testid="section-services">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <p className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-sans mb-4">
              What We Do
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl font-light text-foreground max-w-xl">
              A full spectrum of architectural services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {services.map((service) => (
              <div
                key={service.number}
                className="bg-background p-8 lg:p-12 group"
                data-testid={`service-${service.number}`}
              >
                <div className="font-serif text-5xl font-light text-muted-foreground/30 mb-6 transition-colors group-hover:text-accent/50">
                  {service.number}
                </div>
                <h3 className="font-serif text-2xl font-light text-foreground mb-4">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/services">
              <Button variant="outline" className="text-xs tracking-[0.2em] uppercase gap-2" data-testid="button-all-services">
                All Services <ArrowRight size={14} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section
        className="relative py-32 lg:py-48 overflow-hidden"
        data-testid="section-cta"
      >
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1920&q=80"
            alt="Modern architecture"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <p className="text-[10px] tracking-[0.35em] uppercase text-background/50 font-sans mb-6">
            Let's Build Together
          </p>
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light text-background leading-tight mb-8 max-w-3xl mx-auto">
            Your vision deserves<br />
            <span className="italic text-accent">exceptional</span> design
          </h2>
          <p className="text-background/60 max-w-md mx-auto font-sans leading-relaxed mb-12">
            Whether you have a detailed brief or just a feeling — 
            we'd love to hear from you and explore what's possible together.
          </p>
          <Link href="/contact">
            <Button size="lg" className="text-xs tracking-[0.2em] uppercase gap-2" data-testid="button-cta-contact">
              Begin Your Project <ArrowRight size={14} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
