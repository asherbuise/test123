import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  {
    id: 1,
    number: "01",
    title: "Architectural Design",
    subtitle: "From concept to construction",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80",
    description: "Our core service encompasses every stage of the architectural process — from early feasibility and concept design through to detailed technical documentation and site supervision. We maintain deep involvement throughout, ensuring design intent is upheld at every scale.",
    deliverables: [
      "Feasibility & site analysis",
      "Concept design & options",
      "Design development",
      "Technical documentation",
      "Regulatory submissions",
      "Contract administration",
    ],
    projectTypes: "Residential · Commercial · Civic · Mixed-Use",
  },
  {
    id: 2,
    number: "02",
    title: "Urban Planning & Master Planning",
    subtitle: "Designing cities at human scale",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=80",
    description: "We engage at the scale of neighbourhoods and precincts, producing master plans that guide phased development while maintaining spatial coherence. Our urban planning work is grounded in local context, movement patterns, and community aspiration.",
    deliverables: [
      "Urban design frameworks",
      "Precinct master plans",
      "Development guidelines",
      "Public realm design",
      "Phasing strategies",
      "Community engagement",
    ],
    projectTypes: "Urban Precincts · Mixed-Use Nodes · Industrial Parks",
  },
  {
    id: 3,
    number: "03",
    title: "Interior Architecture",
    subtitle: "Space that extends the architecture",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80",
    description: "Interior architecture at Meridian is never applied as a separate layer — it is conceived as a continuation of the building's spatial logic. We design interiors with the same rigour and material honesty as the building envelope, creating environments of depth and authenticity.",
    deliverables: [
      "Spatial planning & flow",
      "Material & finish selection",
      "Custom joinery design",
      "Lighting design",
      "FF&E coordination",
      "Art curation",
    ],
    projectTypes: "Corporate · Hospitality · Retail · Private Homes",
  },
  {
    id: 4,
    number: "04",
    title: "Heritage Conservation",
    subtitle: "Preserving what matters",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80",
    description: "We bring specialist expertise to the conservation and adaptive reuse of historically significant buildings. Working within regulatory frameworks and with deep respect for existing fabric, we find ways to extend the useful life of heritage structures while enabling contemporary use.",
    deliverables: [
      "Heritage impact assessments",
      "Conservation plans",
      "Structural stabilisation",
      "Adaptive reuse design",
      "SAHRA submissions",
      "Material conservation specs",
    ],
    projectTypes: "Listed Buildings · Cape Dutch · Victorian · Modernist",
  },
  {
    id: 5,
    number: "05",
    title: "Sustainability Consulting",
    subtitle: "Performance by design",
    image: "https://images.unsplash.com/photo-1509822929464-92b5ddb25296?w=900&q=80",
    description: "Our in-house sustainability team integrates passive design, energy modelling, and green rating expertise from the earliest design stages. We pursue Green Star and EDGE certification where appropriate, always treating sustainability as a design driver rather than an afterthought.",
    deliverables: [
      "Passive design optimisation",
      "Energy & daylighting modelling",
      "Green Star facilitation",
      "EDGE certification",
      "Renewable energy integration",
      "Water cycle design",
    ],
    projectTypes: "All Project Types",
  },
  {
    id: 6,
    number: "06",
    title: "Project Management",
    subtitle: "Delivering on time and on budget",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80",
    description: "Our technical directors provide comprehensive project management services, managing contractors, coordinating specialist consultants, and maintaining programme and budget control through the complexity of construction. We act as a single point of accountability for project delivery.",
    deliverables: [
      "Consultant coordination",
      "Programme management",
      "Budget control & reporting",
      "Quality assurance",
      "Risk management",
      "Handover & close-out",
    ],
    projectTypes: "Commercial · Civic · Residential Developments",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen pt-20">
      <div className="bg-foreground py-24 lg:py-36" data-testid="section-services-hero">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="text-[10px] tracking-[0.35em] uppercase text-background/40 font-sans mb-6">
            What We Offer
          </p>
          <h1 className="font-serif text-5xl lg:text-7xl font-light text-background leading-tight max-w-2xl">
            Services &<br />
            <span className="italic">Expertise</span>
          </h1>
          <p className="text-background/55 mt-8 max-w-md font-sans leading-relaxed">
            A comprehensive suite of architectural and design services, 
            delivered by a multi-disciplinary studio with 28 years of practice.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-36" data-testid="section-services-list">
        <div className="space-y-24 lg:space-y-36">
          {services.map((service, i) => (
            <div
              key={service.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                i % 2 === 1 ? "lg:grid-flow-col-dense" : ""
              }`}
              data-testid={`service-block-${service.id}`}
            >
              <div className={i % 2 === 1 ? "lg:col-start-2" : ""}>
                <div className="font-serif text-6xl font-light text-muted-foreground/20 mb-4">
                  {service.number}
                </div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-accent font-sans font-medium mb-3">
                  {service.subtitle}
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl font-light text-foreground mb-6 leading-tight">
                  {service.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed font-sans mb-8">
                  {service.description}
                </p>
                <div className="mb-8">
                  <p className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground font-sans mb-4">
                    Deliverables
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.deliverables.map((d) => (
                      <div key={d} className="flex items-center gap-2">
                        <CheckCircle2 size={13} className="text-accent shrink-0" />
                        <span className="text-sm text-foreground font-sans">{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground font-sans mb-2">
                    Project Types
                  </p>
                  <p className="text-sm text-muted-foreground font-sans">{service.projectTypes}</p>
                </div>
              </div>

              <div className={`aspect-[4/3] overflow-hidden ${i % 2 === 1 ? "lg:col-start-1" : ""}`}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="bg-card border-t border-border py-24" data-testid="section-process">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-sans mb-4">
              How We Work
            </p>
            <h2 className="font-serif text-4xl font-light text-foreground">Our Process</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
            {[
              { step: "01", label: "Discover", desc: "Understanding your vision, site, and constraints." },
              { step: "02", label: "Conceive", desc: "Generating and testing design ideas together." },
              { step: "03", label: "Develop", desc: "Refining the design to technical resolution." },
              { step: "04", label: "Document", desc: "Producing comprehensive construction drawings." },
              { step: "05", label: "Deliver", desc: "Overseeing construction to realise the vision." },
            ].map((phase, i) => (
              <div
                key={phase.step}
                className="relative p-6 lg:p-8 border-b md:border-b-0 md:border-r border-border last:border-0 text-center"
                data-testid={`process-step-${i}`}
              >
                <div className="font-serif text-3xl font-light text-accent mb-3">{phase.step}</div>
                <h3 className="font-serif text-lg font-light text-foreground mb-2">{phase.label}</h3>
                <p className="text-xs text-muted-foreground font-sans leading-relaxed">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 text-center" data-testid="section-services-cta">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-serif text-4xl lg:text-5xl font-light text-foreground mb-6">
            Have a project in mind?
          </h2>
          <p className="text-muted-foreground font-sans mb-10 leading-relaxed">
            We'd love to discuss your brief. Every great building begins with a conversation.
          </p>
          <Link href="/contact">
            <Button size="lg" className="text-xs tracking-[0.2em] uppercase gap-2" data-testid="button-services-cta">
              Let's Talk <ArrowRight size={14} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
