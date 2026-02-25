import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const team = [
  {
    id: 1,
    name: "Dr. Thabo Dlamini",
    role: "Founding Principal",
    qualifications: "B.Arch (UCT), M.Arch (AA London), PhD",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    bio: "Thabo co-founded Meridian in 1996 following a distinguished early career at Foster + Partners in London. His practice focuses on the intersection of climate-responsive design and African spatial identity.",
  },
  {
    id: 2,
    name: "Naledi Mokgosi",
    role: "Design Principal",
    qualifications: "B.Arch (WITS), M.Arch (ETH Zürich)",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    bio: "Naledi leads Meridian's design studio with a deep commitment to material honesty and tectonic clarity. Her residential work has won multiple SAIA awards.",
  },
  {
    id: 3,
    name: "James Venter",
    role: "Technical Director",
    qualifications: "B.Arch (Stellenbosch), PrArch",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    bio: "With over 20 years overseeing complex construction projects, James ensures Meridian's designs are executed with precision and craft from tender stage through to handover.",
  },
  {
    id: 4,
    name: "Amara Osei",
    role: "Sustainability Lead",
    qualifications: "B.Arch (University of Ghana), MSc Environmental Design",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    bio: "Amara drives Meridian's sustainability agenda, integrating passive design strategies, renewable energy systems, and green rating consultancy across all project types.",
  },
];

const values = [
  {
    title: "Context",
    description: "Every site has a story. We read the landscape, the climate, the community, and the history before we put pen to paper.",
  },
  {
    title: "Integrity",
    description: "Honest materials, honest structure, honest spaces. We resist decoration that conceals and embrace design that reveals.",
  },
  {
    title: "Longevity",
    description: "We design for fifty years, not five. Buildings that age gracefully and adapt to the lives of those who inhabit them.",
  },
  {
    title: "Collaboration",
    description: "Architecture is never made alone. We build deep relationships with clients, engineers, artisans, and communities.",
  },
];

const timeline = [
  { year: "1996", event: "Founded by Thabo Dlamini and Sipho Ndaba in Cape Town's De Waterkant." },
  { year: "2001", event: "First major public commission — Khayelitsha Community Library wins SAIA Award of Merit." },
  { year: "2007", event: "Naledi Mokgosi joins as Design Director; studio expands to 14 staff." },
  { year: "2012", event: "Nairobi project office opens, beginning our East African practice." },
  { year: "2018", event: "Recipient of the Presidential Award for Architecture from the SAIA." },
  { year: "2024", event: "Studio of 24 professionals, 340 projects across three countries." },
];

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      <div className="relative bg-foreground py-24 lg:py-36 overflow-hidden" data-testid="section-about-hero">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=60"
            alt="Studio"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <p className="text-[10px] tracking-[0.35em] uppercase text-background/40 font-sans mb-6">
            The Practice
          </p>
          <h1 className="font-serif text-5xl lg:text-7xl font-light text-background leading-tight max-w-3xl">
            We believe in the<br />
            <span className="italic">power of place</span>
          </h1>
        </div>
      </div>

      <section className="py-24 lg:py-36" data-testid="section-philosophy">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-sans mb-6">
                Our Philosophy
              </p>
              <h2 className="font-serif text-4xl font-light text-foreground leading-tight mb-8">
                Architecture rooted<br />in the African landscape
              </h2>
              <p className="text-muted-foreground leading-relaxed font-sans mb-6">
                Meridian Architects was founded on a simple conviction: that the best 
                architecture doesn't shout — it belongs. In a continent of extraordinary 
                climatic, cultural, and spatial diversity, we believe design must emerge 
                from place rather than be imposed upon it.
              </p>
              <p className="text-muted-foreground leading-relaxed font-sans">
                This philosophy has guided 28 years of practice across South Africa, 
                Kenya, and Namibia, through projects as intimate as a 200m² family 
                home and as ambitious as a 22,000m² corporate campus. Scale changes. 
                Approach does not.
              </p>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-sans mb-6">
                What Guides Us
              </p>
              <div className="space-y-8">
                {values.map((value, i) => (
                  <div key={value.title} className="flex gap-6" data-testid={`value-${i}`}>
                    <div className="font-serif text-lg text-accent font-light shrink-0 mt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-light text-foreground mb-2">{value.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed font-sans">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-36 bg-foreground" data-testid="section-timeline">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="text-[10px] tracking-[0.35em] uppercase text-background/40 font-sans mb-6">
            Our History
          </p>
          <h2 className="font-serif text-4xl font-light text-background mb-16">
            Built over 28 years
          </h2>
          <div className="space-y-0">
            {timeline.map((item, i) => (
              <div
                key={item.year}
                className="grid grid-cols-[80px_1fr] lg:grid-cols-[120px_1fr] gap-8 py-6 border-b border-background/10 last:border-0"
                data-testid={`timeline-${item.year}`}
              >
                <div className="font-serif text-2xl font-light text-accent">
                  {item.year}
                </div>
                <div className="text-background/70 font-sans leading-relaxed pt-1.5">
                  {item.event}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-36" data-testid="section-team">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-sans mb-4">
            The People
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl font-light text-foreground mb-16">
            Leadership Team
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {team.map((member) => (
              <div key={member.id} className="group" data-testid={`card-team-${member.id}`}>
                <div className="aspect-[3/4] overflow-hidden mb-5">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                  />
                </div>
                <div className="font-serif text-xl font-light text-foreground mb-1">
                  {member.name}
                </div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-accent font-sans font-medium mb-3">
                  {member.role}
                </div>
                <p className="text-xs text-muted-foreground font-sans leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="relative py-24 lg:py-32 overflow-hidden"
        data-testid="section-about-cta"
      >
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920&q=80"
            alt="Architecture"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/75" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-serif text-4xl lg:text-6xl font-light text-background mb-8 max-w-2xl mx-auto leading-tight">
            Ready to create something<br /><span className="italic text-accent">remarkable?</span>
          </h2>
          <Link href="/contact">
            <Button size="lg" className="text-xs tracking-[0.2em] uppercase gap-2" data-testid="button-about-cta">
              Get in Touch <ArrowRight size={14} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
