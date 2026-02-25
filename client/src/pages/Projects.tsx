import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const categories = ["All", "Residential", "Commercial", "Public & Civic", "Heritage", "Mixed-Use"];

const projects = [
  {
    id: 1,
    title: "Langa Cultural Centre",
    category: "Public & Civic",
    year: "2024",
    location: "Cape Town, South Africa",
    size: "8,400 m²",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=900&q=80",
    featured: true,
    description: "A landmark community facility anchoring the historic Langa township, designed to celebrate heritage while embracing contemporary civic life.",
  },
  {
    id: 2,
    title: "Waterfront Residence",
    category: "Residential",
    year: "2024",
    location: "Camps Bay, South Africa",
    size: "620 m²",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80",
    featured: true,
    description: "A cliffside private home that dissolves the boundary between interior living and the Atlantic horizon through carefully framed apertures.",
  },
  {
    id: 3,
    title: "Sandton Corporate Tower",
    category: "Commercial",
    year: "2023",
    location: "Johannesburg, South Africa",
    size: "22,000 m²",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=80",
    featured: false,
    description: "A 28-storey office tower bringing passive cooling principles and biophilic design to Johannesburg's central business district.",
  },
  {
    id: 4,
    title: "Stellenbosch Wine Estate",
    category: "Heritage",
    year: "2023",
    location: "Stellenbosch, South Africa",
    size: "3,200 m²",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80",
    featured: false,
    description: "Sensitive restoration and contemporary extension of an 18th-century Cape Dutch homestead, now housing a boutique wine hotel.",
  },
  {
    id: 5,
    title: "Sea Point Mixed-Use",
    category: "Mixed-Use",
    year: "2023",
    location: "Cape Town, South Africa",
    size: "11,500 m²",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=80",
    featured: false,
    description: "Activating a corner site in Sea Point with ground-floor retail, professional studios, and 48 apartments above.",
  },
  {
    id: 6,
    title: "Nairobi Arts Pavilion",
    category: "Public & Civic",
    year: "2022",
    location: "Nairobi, Kenya",
    size: "1,800 m²",
    image: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=900&q=80",
    featured: false,
    description: "An open-air pavilion for performance and exhibition in Uhuru Park, crafted from locally sourced timber and recycled steel.",
  },
  {
    id: 7,
    title: "Constantia Family Home",
    category: "Residential",
    year: "2022",
    location: "Cape Town, South Africa",
    size: "480 m²",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=900&q=80",
    featured: false,
    description: "A sprawling single-storey home nestled into a wooded Constantia valley plot, oriented to maximise mountain and vineyard views.",
  },
  {
    id: 8,
    title: "V&A Hotel Extension",
    category: "Commercial",
    year: "2022",
    location: "Cape Town, South Africa",
    size: "9,000 m²",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&q=80",
    featured: false,
    description: "A 120-room luxury hotel extension at the V&A Waterfront, blending maritime industrial heritage with refined contemporary interiors.",
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = projects.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  const featured = filtered.find((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured || activeCategory !== "All");
  const gridProjects = activeCategory === "All" ? filtered.filter((p) => !p.featured) : filtered;

  return (
    <div className="min-h-screen pt-20">
      <div className="bg-foreground py-24 lg:py-36" data-testid="section-projects-hero">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="text-[10px] tracking-[0.35em] uppercase text-background/40 font-sans mb-6">
            Our Work
          </p>
          <h1 className="font-serif text-5xl lg:text-7xl font-light text-background leading-tight max-w-2xl">
            Projects &<br />
            <span className="italic">Portfolio</span>
          </h1>
          <p className="text-background/55 mt-8 max-w-md font-sans leading-relaxed">
            Over two decades of design across residential, commercial, civic, 
            and heritage contexts throughout Southern Africa.
          </p>
        </div>
      </div>

      <div className="sticky top-20 z-40 bg-background/95 backdrop-blur-md border-b border-border" data-testid="filter-bar">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex gap-6 overflow-x-auto py-5 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-testid={`filter-${cat.toLowerCase().replace(/\s+/g, '-').replace(/&/g, '')}`}
                className={`whitespace-nowrap text-[10px] tracking-[0.25em] uppercase font-medium transition-colors pb-1 border-b-2 ${
                  activeCategory === cat
                    ? "text-foreground border-accent"
                    : "text-muted-foreground border-transparent"
                } font-sans`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        {activeCategory === "All" && featured && (
          <div className="mb-16 group cursor-pointer" data-testid={`card-featured-${featured.id}`}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                />
              </div>
              <div className="lg:pl-8">
                <span className="text-[9px] tracking-[0.35em] uppercase text-accent font-sans font-medium">
                  Featured
                </span>
                <p className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground font-sans mt-3 mb-3">
                  {featured.category} &nbsp;&middot;&nbsp; {featured.year}
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl font-light text-foreground mb-4">
                  {featured.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed font-sans mb-6">
                  {featured.description}
                </p>
                <div className="flex gap-8 mb-8">
                  <div>
                    <p className="text-[9px] tracking-[0.2em] uppercase text-muted-foreground font-sans mb-1">Location</p>
                    <p className="text-sm text-foreground font-sans">{featured.location}</p>
                  </div>
                  <div>
                    <p className="text-[9px] tracking-[0.2em] uppercase text-muted-foreground font-sans mb-1">Size</p>
                    <p className="text-sm text-foreground font-sans">{featured.size}</p>
                  </div>
                </div>
                <button className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-foreground group-hover:text-accent transition-colors font-sans font-medium">
                  View Project <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
            <div className="border-b border-border mt-16" />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {gridProjects.map((project) => (
            <div key={project.id} className="group cursor-pointer" data-testid={`card-project-${project.id}`}>
              <div className="aspect-[4/3] overflow-hidden mb-5">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div>
                <p className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground font-sans mb-2">
                  {project.category} &nbsp;&middot;&nbsp; {project.year}
                </p>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl font-light text-foreground group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-muted-foreground font-sans mt-1">{project.location}</p>
                  </div>
                  <ArrowRight
                    size={15}
                    className="text-muted-foreground group-hover:text-accent transition-all duration-300 group-hover:translate-x-1 mt-1 shrink-0"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-24" data-testid="empty-projects">
            <p className="text-muted-foreground font-sans">No projects in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
