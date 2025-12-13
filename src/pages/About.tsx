import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Target, Eye, Users, Award, CheckCircle2, ArrowRight } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Excellence",
    description:
      "We strive for excellence in every project, delivering solutions that exceed expectations.",
  },
  {
    icon: Eye,
    title: "Innovation",
    description:
      "Embracing cutting-edge technologies to provide modern, future-proof solutions.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Working closely with clients to understand their unique needs and challenges.",
  },
  {
    icon: Award,
    title: "Integrity",
    description:
      "Maintaining transparency and honesty in all our business relationships.",
  },
];

const milestones = [
  { year: "2016", event: "Founded in Nairobi, Kenya" },
  { year: "2018", event: "Expanded to serve international clients" },
  { year: "2020", event: "Launched cybersecurity services" },
  { year: "2022", event: "Reached 100+ completed projects" },
  { year: "2024", event: "Serving clients across 4 continents" },
];

const About = () => {
  return (
    <Layout>
      <SEO
        title="About Us"
        description="Learn about TrendGrid, a trusted IT consultancy based in Nairobi, Kenya, with 8+ years of experience delivering innovative technology solutions globally."
      />

      {/* Hero Section */}
      <section className="hero-gradient text-hero-foreground py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-2 mb-4 text-sm font-medium bg-steel-soft/20 text-steel-soft rounded-full">
              About TrendGrid
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Your Trusted Technology Partner
            </h1>
            <p className="text-lg text-steel-soft/90">
              Based in Nairobi, serving clients worldwide with innovative IT
              solutions tailored to drive business success.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mt-2 mb-6">
                Building Digital Excellence Since 2016
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  TrendGrid was founded with a vision to bridge the technology gap
                  for businesses across Africa and beyond. What started as a small
                  team of passionate developers in Nairobi has grown into a
                  full-service IT consultancy serving clients globally.
                </p>
                <p>
                  Our journey has been marked by continuous learning, adaptation
                  to emerging technologies, and an unwavering commitment to client
                  success. We've helped startups scale, enterprises modernize, and
                  organizations secure their digital assets.
                </p>
                <p>
                  Today, TrendGrid stands as a testament to what's possible when
                  expertise meets dedication. We continue to push boundaries,
                  delivering solutions that not only meet current needs but
                  anticipate future challenges.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg"
                >
                  <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-foreground font-bold text-lg">
                      {milestone.year}
                    </span>
                  </div>
                  <p className="font-medium text-foreground">{milestone.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-alt section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card border border-border rounded-xl p-8">
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                Our Mission
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To empower businesses with innovative, reliable, and scalable
                technology solutions that drive growth, enhance security, and
                create lasting competitive advantages in the digital economy.
              </p>
            </div>
            <div className="bg-card border border-border rounded-xl p-8">
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                Our Vision
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the leading IT consultancy from Africa, recognized globally
                for delivering transformative technology solutions that set new
                standards of excellence and innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Our Values
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mt-2 mb-4">
              What Drives Us
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our core values guide every decision we make and every solution we
              deliver.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="text-center p-6 bg-card border border-border rounded-xl card-hover"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon size={28} className="text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="section-alt section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Why Work With Us
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mt-2 mb-6">
                The TrendGrid Advantage
              </h2>
              <ul className="space-y-4">
                {[
                  "Deep expertise across multiple technology domains",
                  "Proven track record with 150+ successful projects",
                  "Agile methodology for flexible, iterative development",
                  "Dedicated support team available around the clock",
                  "Competitive pricing with transparent cost structures",
                  "Long-term partnerships focused on your success",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="text-primary flex-shrink-0 mt-0.5"
                    />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card border border-border rounded-xl p-8 text-center">
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                Ready to Work Together?
              </h3>
              <p className="text-muted-foreground mb-6">
                Let's discuss how TrendGrid can help transform your business with
                the right technology solutions.
              </p>
              <Button variant="cta" size="lg" asChild>
                <Link to="/contact">
                  Get in Touch
                  <ArrowRight size={18} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
