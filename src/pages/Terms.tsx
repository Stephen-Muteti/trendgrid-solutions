import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";

const Terms = () => {
  return (
    <Layout>
      <SEO
        title="Terms of Service"
        description="Read TrendGrid's Terms of Service. Understand the terms and conditions that govern the use of our IT consultancy services."
      />

      {/* Hero */}
      <section className="hero-gradient text-hero-foreground py-12 md:py-16">
        <div className="container-custom">
          <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2">
            Terms of Service
          </h1>
          <p className="text-cyan-soft/90">Last updated: December 2024</p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose prose-slate">
            <div className="space-y-8">
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  1. Acceptance of Terms
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using TrendGrid's services, you accept and agree
                  to be bound by the terms and provisions of this agreement.
                  Additionally, when using these particular services, you shall be
                  subject to any posted guidelines or rules applicable to such
                  services.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  2. Services Description
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  TrendGrid provides IT consultancy services including but not
                  limited to web development, system scaling, cybersecurity
                  services, system architecture design, cloud solutions, and data
                  engineering. All services are provided subject to availability
                  and may be modified or discontinued at our discretion.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  3. Payment Terms
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Payment terms are as follows:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>
                    A deposit of 30-50% is required before project commencement
                  </li>
                  <li>Remaining balance is due upon project completion</li>
                  <li>
                    For retainer services, payment is due at the beginning of each
                    billing cycle
                  </li>
                  <li>
                    Late payments may incur additional charges as specified in the
                    service agreement
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  4. Intellectual Property
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Upon full payment, clients receive full ownership of custom
                  deliverables created specifically for their project. TrendGrid
                  retains ownership of proprietary tools, frameworks, and
                  methodologies used in service delivery. We reserve the right to
                  showcase completed work in our portfolio unless otherwise agreed.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  5. Confidentiality
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We maintain strict confidentiality regarding all client
                  information and project details. Non-disclosure agreements are
                  available upon request for sensitive projects.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  6. Limitation of Liability
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  TrendGrid shall not be liable for any indirect, incidental,
                  special, consequential, or punitive damages resulting from your
                  use of our services. Our total liability shall not exceed the
                  amount paid by the client for the specific service in question.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  7. Termination
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Either party may terminate a service agreement with 30 days
                  written notice. Upon termination, clients are responsible for
                  payment of all services rendered up to the termination date.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  8. Governing Law
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  These terms shall be governed by and construed in accordance with
                  the laws of Kenya. Any disputes arising under these terms shall
                  be subject to the exclusive jurisdiction of the courts in
                  Nairobi, Kenya.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  9. Contact Information
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  For questions about these Terms of Service, please contact us at:
                  <br />
                  <a
                    href="mailto:info@trendgrid.net"
                    className="text-primary hover:underline"
                  >
                    info@trendgrid.net
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Terms;
