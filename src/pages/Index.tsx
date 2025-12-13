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
  ArrowRight,
  CheckCircle2,
  Users,
  Award,
  Clock,
  Phone,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Custom websites and web applications built with modern technologies for optimal performance and user experience.",
  },
  {
    icon: Zap,
    title: "System Scaling",
    description:
      "High-performance data pipelines and algorithms to handle growing demands efficiently.",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Comprehensive security assessments, threat mitigation, and cyber-attack recovery services.",
  },
  {
    icon: Layers,
    title: "Architecture Design",
    description:
      "Robust, scalable system architectures tailored to your business requirements.",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "Cloud migration, optimization, and management for AWS, Azure, and Google Cloud.",
  },
  {
    icon: Database,
    title: "Data Engineering",
    description:
      "ETL pipelines, data warehousing, and analytics solutions for data-driven decisions.",
  },
];

const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "50+", label: "Global Clients" },
  { value: "8+", label: "Years Experience" },
  { value: "99%", label: "Client Satisfaction" },
];

const features = [
  "Certified IT professionals",
  "24/7 support availability",
  "Agile methodology",
  "Transparent communication",
];

const Index = () => {
  return (
    <Layout>
      <SEO
        title="Home"
        description="TrendGrid is a leading IT consultancy based in Nairobi, Kenya, providing web development, system scaling, cybersecurity, and architecture design services worldwide."
      />

      {/* Hero Section */}
      <section className="hero-gradient text-hero-foreground py-20 md:py-28 lg:py-32">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-2 mb-6 text-sm font-medium bg-steel-soft/20 text-steel-soft rounded-full">
              Professional IT Consultancy
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Innovative IT Solutions for Modern Businesses
            </h1>
            <p className="text-lg md:text-xl text-steel-soft/90 mb-8 max-w-2xl mx-auto">
              From Nairobi to the world — we deliver cutting-edge web development,
              system optimization, and cybersecurity solutions tailored to your needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/services">
                  Explore Services
                  <ArrowRight size={18} />
                </Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <Link to="/contact">Request Consultation</Link>
              </Button>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 mt-10">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm text-steel-soft">
                  <CheckCircle2 size={16} className="text-cream-pale" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Our Services
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Comprehensive IT Solutions
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We offer end-to-end technology services designed to help your business
              thrive in the digital landscape.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-card border border-border rounded-xl p-6 card-hover"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <service.icon size={24} className="text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button variant="cta" size="lg" asChild>
              <Link to="/services">
                View All Services
                <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-alt section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Why Choose Us
              </span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                A Partner You Can Trust
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                With years of experience serving clients globally, TrendGrid has
                established itself as a reliable technology partner. We combine
                technical expertise with a deep understanding of business needs.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Expert Team</h4>
                    <p className="text-sm text-muted-foreground">
                      Certified professionals with diverse expertise
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Quality Assured</h4>
                    <p className="text-sm text-muted-foreground">
                      Rigorous standards for every project
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">On-Time Delivery</h4>
                    <p className="text-sm text-muted-foreground">
                      Committed to meeting deadlines
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">24/7 Support</h4>
                    <p className="text-sm text-muted-foreground">
                      Always available when you need us
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-card border border-border rounded-xl p-8 lg:p-10">
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-muted-foreground mb-6">
                Contact our team for a free consultation and discover how we can
                transform your business with the right technology solutions.
              </p>
              <div className="space-y-4">
                <Button variant="cta" size="lg" className="w-full" asChild>
                  <Link to="/contact">
                    Get a Free Quote
                    <ArrowRight size={18} />
                  </Link>
                </Button>
                <Button variant="ctaOutline" size="lg" className="w-full" asChild>
                  <a href="tel:+254757090042">
                    <Phone size={18} />
                    Call Sales
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="hero-gradient text-hero-foreground section-padding">
        <div className="container-custom text-center">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Let's Build Something Amazing Together
          </h2>
          <p className="text-steel-soft/90 max-w-2xl mx-auto mb-8">
            Partner with TrendGrid and leverage our expertise to drive your
            business forward with innovative technology solutions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">
                Contact Us Today
                <ArrowRight size={18} />
              </Link>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <Link to="/services">View Our Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
