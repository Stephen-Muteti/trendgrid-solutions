import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import {
  Globe,
  Zap,
  Shield,
  Layers,
  Cloud,
  Database,
  CheckCircle2,
  ArrowRight,
  CreditCard,
  Banknote,
  Phone,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Custom websites and web applications that drive engagement and conversions.",
    features: [
      "Responsive design for all devices",
      "Modern frameworks (React, Vue, Next.js)",
      "E-commerce solutions",
      "Content management systems",
      "Progressive web apps (PWA)",
      "SEO optimization",
    ],
    pricing: "Starting from $2,000",
  },
  {
    icon: Zap,
    title: "System Scaling & Optimization",
    description:
      "Performance optimization and scalability solutions for growing businesses.",
    features: [
      "Database optimization",
      "Load balancing implementation",
      "High-performance data pipelines",
      "Algorithm optimization",
      "Caching strategies",
      "Performance monitoring",
    ],
    pricing: "Starting from $3,000",
  },
  {
    icon: Shield,
    title: "Cybersecurity Services",
    description:
      "Comprehensive security solutions to protect your digital assets.",
    features: [
      "Security audits & assessments",
      "Penetration testing",
      "Vulnerability management",
      "Incident response",
      "Cyber-attack recovery",
      "Security training",
    ],
    pricing: "Starting from $2,500",
  },
  {
    icon: Layers,
    title: "System Architecture Design",
    description:
      "Robust, scalable architectures tailored to your business requirements.",
    features: [
      "Microservices architecture",
      "API design & development",
      "System integration",
      "Technical documentation",
      "Architecture reviews",
      "Technology roadmapping",
    ],
    pricing: "Starting from $4,000",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "Cloud migration, optimization, and management across major platforms.",
    features: [
      "AWS, Azure, GCP expertise",
      "Cloud migration strategy",
      "Infrastructure as Code",
      "Cost optimization",
      "Serverless solutions",
      "Multi-cloud management",
    ],
    pricing: "Starting from $3,500",
  },
  {
    icon: Database,
    title: "Data Engineering",
    description:
      "End-to-end data solutions for analytics and business intelligence.",
    features: [
      "ETL/ELT pipelines",
      "Data warehousing",
      "Real-time analytics",
      "Data visualization",
      "Machine learning integration",
      "Data governance",
    ],
    pricing: "Starting from $4,500",
  },
];

const paymentMethods = [
  { name: "Bank Transfer", description: "Direct bank transfers (Wire/SWIFT)" },
  { name: "M-Pesa", description: "Mobile money payments for Kenya" },
  { name: "PayPal", description: "Secure online payments worldwide" },
  { name: "Credit Card", description: "Visa, Mastercard, Amex accepted" },
];

const Services = () => {
  return (
    <Layout>
      <SEO
        title="Services"
        description="Explore TrendGrid's comprehensive IT services including web development, system scaling, cybersecurity, cloud solutions, and more. Competitive pricing for global clients."
      />

      {/* Hero Section */}
      <section className="hero-gradient text-hero-foreground py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-2 mb-4 text-sm font-medium bg-steel-soft/20 text-steel-soft rounded-full">
              Our Services
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Comprehensive IT Solutions
            </h1>
            <p className="text-lg text-steel-soft/90">
              From web development to cybersecurity, we offer end-to-end
              technology services designed for your success.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-card border border-border rounded-xl p-6 lg:p-8 card-hover"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <service.icon size={28} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground mb-1">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </div>
                <ul className="grid sm:grid-cols-2 gap-3 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-primary flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="font-semibold text-primary">
                    {service.pricing}
                  </span>
                  <Button variant="ctaOutline" size="sm" asChild>
                    <Link to="/contact">Get Quote</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Info */}
      <section className="section-alt section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Pricing Information
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mt-2 mb-4">
              Transparent & Flexible Pricing
            </h2>
            <p className="text-muted-foreground">
              Our pricing is tailored to your specific needs. We offer competitive
              rates with flexible engagement models including fixed-price projects,
              time & materials, and retainer agreements.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-card border border-border rounded-xl p-6 text-center">
              <h4 className="font-display font-semibold text-lg text-foreground mb-2">
                Fixed Price
              </h4>
              <p className="text-sm text-muted-foreground">
                Clear scope, defined deliverables, predictable costs
              </p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 text-center">
              <h4 className="font-display font-semibold text-lg text-foreground mb-2">
                Time & Materials
              </h4>
              <p className="text-sm text-muted-foreground">
                Flexible scope, pay for actual hours, ideal for evolving projects
              </p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 text-center">
              <h4 className="font-display font-semibold text-lg text-foreground mb-2">
                Retainer
              </h4>
              <p className="text-sm text-muted-foreground">
                Ongoing support, dedicated resources, monthly billing
              </p>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-card border border-border rounded-xl p-8">
            <h3 className="font-display text-xl font-semibold text-foreground text-center mb-6">
              Accepted Payment Methods
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {paymentMethods.map((method) => (
                <div key={method.name} className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    {method.name === "Bank Transfer" ? (
                      <Banknote size={20} className="text-primary" />
                    ) : method.name === "M-Pesa" ? (
                      <Phone size={20} className="text-primary" />
                    ) : (
                      <CreditCard size={20} className="text-primary" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm">
                      {method.name}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {method.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="bg-navy rounded-2xl p-8 md:p-12 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-cream-pale mb-4">
              Need a Custom Solution?
            </h2>
            <p className="text-steel-soft/90 max-w-2xl mx-auto mb-8">
              Every business is unique. Contact us for a tailored proposal that
              addresses your specific requirements and budget.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">
                  Request Custom Quote
                  <ArrowRight size={18} />
                </Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <a href="tel:+254757090042">
                  <Phone size={18} />
                  Call for Consultation
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
