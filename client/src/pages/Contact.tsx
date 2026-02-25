import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  projectType: z.string().min(1, "Please select a project type"),
  budget: z.string().optional(),
  message: z.string().min(20, "Please tell us a bit more about your project"),
});

type ContactForm = z.infer<typeof contactSchema>;

const projectTypes = [
  "Private Residence",
  "Commercial Office",
  "Retail / Hospitality",
  "Multi-Residential",
  "Civic / Cultural",
  "Heritage Conservation",
  "Urban Planning",
  "Interior Architecture",
  "Other",
];

const budgets = [
  "Under R1 million",
  "R1M – R5M",
  "R5M – R15M",
  "R15M – R50M",
  "R50M+",
  "Prefer to discuss",
];

const offices = [
  {
    city: "Cape Town",
    address: "12 Bree Street, De Waterkant\nCape Town, 8001",
    phone: "+27 21 402 0000",
    email: "capetown@meridianarch.co.za",
    hours: "Mon – Fri: 08:00 – 17:30",
  },
  {
    city: "Johannesburg",
    address: "4th Floor, 150 West Street\nSandton, 2196",
    phone: "+27 11 234 5678",
    email: "jhb@meridianarch.co.za",
    hours: "Mon – Fri: 08:30 – 17:00",
  },
  {
    city: "Nairobi",
    address: "Westlands Commercial District\nNairobi, 00800",
    phone: "+254 20 444 0000",
    email: "nairobi@meridianarch.co.za",
    hours: "Mon – Fri: 08:00 – 17:00",
  },
];

export default function Contact() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      projectType: "",
      budget: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: (data: ContactForm) =>
      apiRequest("POST", "/api/contact", data),
    onSuccess: () => {
      setSubmitted(true);
      form.reset();
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again or contact us directly by email.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactForm) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen pt-20">
      <div className="bg-foreground py-24 lg:py-36" data-testid="section-contact-hero">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="text-[10px] tracking-[0.35em] uppercase text-background/40 font-sans mb-6">
            Get In Touch
          </p>
          <h1 className="font-serif text-5xl lg:text-7xl font-light text-background leading-tight max-w-2xl">
            Let's start a<br />
            <span className="italic">conversation</span>
          </h1>
          <p className="text-background/55 mt-8 max-w-md font-sans leading-relaxed">
            Tell us about your project — even if it's just a feeling or a sketch on a napkin. 
            We'll get back to you within two business days.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24">
          <div className="lg:col-span-3" data-testid="section-contact-form">
            {submitted ? (
              <div className="py-16 text-center" data-testid="contact-success">
                <div className="w-16 h-16 border border-accent flex items-center justify-center mx-auto mb-8">
                  <div className="w-3 h-3 bg-accent" />
                </div>
                <h2 className="font-serif text-3xl font-light text-foreground mb-4">
                  Message Received
                </h2>
                <p className="text-muted-foreground font-sans leading-relaxed max-w-sm mx-auto mb-8">
                  Thank you for reaching out. A member of our team will be in touch 
                  within two business days to discuss your project.
                </p>
                <Button
                  variant="outline"
                  className="text-xs tracking-[0.2em] uppercase"
                  onClick={() => setSubmitted(false)}
                  data-testid="button-new-inquiry"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div>
                  <p className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-sans mb-8">
                    Project Enquiry
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-[10px] tracking-[0.2em] uppercase font-sans text-muted-foreground">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      data-testid="input-name"
                      {...form.register("name")}
                      className="bg-transparent border-border focus-visible:ring-accent rounded-none border-0 border-b pb-3 px-0"
                    />
                    {form.formState.errors.name && (
                      <p className="text-xs text-destructive font-sans">{form.formState.errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[10px] tracking-[0.2em] uppercase font-sans text-muted-foreground">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      data-testid="input-email"
                      {...form.register("email")}
                      className="bg-transparent border-border focus-visible:ring-accent rounded-none border-0 border-b pb-3 px-0"
                    />
                    {form.formState.errors.email && (
                      <p className="text-xs text-destructive font-sans">{form.formState.errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-[10px] tracking-[0.2em] uppercase font-sans text-muted-foreground">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+27 ..."
                      data-testid="input-phone"
                      {...form.register("phone")}
                      className="bg-transparent border-border focus-visible:ring-accent rounded-none border-0 border-b pb-3 px-0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-[10px] tracking-[0.2em] uppercase font-sans text-muted-foreground">
                      Company / Organisation
                    </Label>
                    <Input
                      id="company"
                      placeholder="Optional"
                      data-testid="input-company"
                      {...form.register("company")}
                      className="bg-transparent border-border focus-visible:ring-accent rounded-none border-0 border-b pb-3 px-0"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] tracking-[0.2em] uppercase font-sans text-muted-foreground">
                      Project Type *
                    </Label>
                    <Select
                      onValueChange={(v) => form.setValue("projectType", v)}
                      defaultValue=""
                    >
                      <SelectTrigger
                        data-testid="select-project-type"
                        className="bg-transparent border-0 border-b border-border rounded-none px-0 pb-3 focus:ring-0 focus:ring-offset-0"
                      >
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        {projectTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.projectType && (
                      <p className="text-xs text-destructive font-sans">{form.formState.errors.projectType.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] tracking-[0.2em] uppercase font-sans text-muted-foreground">
                      Approximate Budget
                    </Label>
                    <Select
                      onValueChange={(v) => form.setValue("budget", v)}
                      defaultValue=""
                    >
                      <SelectTrigger
                        data-testid="select-budget"
                        className="bg-transparent border-0 border-b border-border rounded-none px-0 pb-3 focus:ring-0 focus:ring-offset-0"
                      >
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                      <SelectContent>
                        {budgets.map((b) => (
                          <SelectItem key={b} value={b}>
                            {b}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-[10px] tracking-[0.2em] uppercase font-sans text-muted-foreground">
                    Tell Us About Your Project *
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Describe your project, site, aspirations, timeline..."
                    data-testid="textarea-message"
                    rows={5}
                    {...form.register("message")}
                    className="bg-transparent border-0 border-b border-border rounded-none px-0 resize-none focus-visible:ring-0"
                  />
                  {form.formState.errors.message && (
                    <p className="text-xs text-destructive font-sans">{form.formState.errors.message.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={mutation.isPending}
                  className="text-xs tracking-[0.2em] uppercase w-full sm:w-auto"
                  data-testid="button-submit-contact"
                >
                  {mutation.isPending ? "Sending..." : "Send Enquiry"}
                </Button>
              </form>
            )}
          </div>

          <div className="lg:col-span-2 space-y-12" data-testid="section-contact-offices">
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-sans mb-8">
                Our Offices
              </p>
              <div className="space-y-10">
                {offices.map((office) => (
                  <div key={office.city} data-testid={`office-${office.city.toLowerCase()}`}>
                    <h3 className="font-serif text-xl font-light text-foreground mb-4">
                      {office.city}
                    </h3>
                    <div className="space-y-3">
                      <div className="flex gap-3 items-start">
                        <MapPin size={13} className="text-accent mt-0.5 shrink-0" />
                        <p className="text-sm text-muted-foreground font-sans leading-relaxed whitespace-pre-line">
                          {office.address}
                        </p>
                      </div>
                      <div className="flex gap-3 items-center">
                        <Phone size={13} className="text-accent shrink-0" />
                        <a href={`tel:${office.phone}`} className="text-sm text-muted-foreground font-sans">
                          {office.phone}
                        </a>
                      </div>
                      <div className="flex gap-3 items-center">
                        <Mail size={13} className="text-accent shrink-0" />
                        <a href={`mailto:${office.email}`} className="text-sm text-muted-foreground font-sans">
                          {office.email}
                        </a>
                      </div>
                      <div className="flex gap-3 items-center">
                        <Clock size={13} className="text-accent shrink-0" />
                        <p className="text-sm text-muted-foreground font-sans">{office.hours}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-10">
              <p className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-sans mb-4">
                New Business
              </p>
              <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-3">
                For project enquiries and new commissions:
              </p>
              <a
                href="mailto:studio@meridianarch.co.za"
                className="font-serif text-lg text-foreground"
                data-testid="link-studio-email"
              >
                studio@meridianarch.co.za
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
