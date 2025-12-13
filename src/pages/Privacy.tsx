import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";

const Privacy = () => {
  return (
    <Layout>
      <SEO
        title="Privacy Policy"
        description="Read TrendGrid's Privacy Policy. Learn how we collect, use, and protect your personal information when you use our IT consultancy services."
      />

      {/* Hero */}
      <section className="hero-gradient text-hero-foreground py-12 md:py-16">
        <div className="container-custom">
          <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2">
            Privacy Policy
          </h1>
          <p className="text-cyan-soft/90">Last updated: December 2024</p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  Introduction
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  TrendGrid ("we," "our," or "us") is committed to protecting
                  your privacy. This Privacy Policy explains how we collect, use,
                  disclose, and safeguard your information when you visit our
                  website or use our IT consultancy services.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  Information We Collect
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may collect information about you in a variety of ways:
                </p>
                <h3 className="font-semibold text-foreground mb-2">
                  Personal Data
                </h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li>Name and contact information (email, phone, address)</li>
                  <li>Company information</li>
                  <li>Project requirements and specifications</li>
                  <li>Payment and billing information</li>
                </ul>
                <h3 className="font-semibold text-foreground mb-2">
                  Automatically Collected Data
                </h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>IP address and browser type</li>
                  <li>Device information</li>
                  <li>Pages visited and time spent on site</li>
                  <li>Referring website addresses</li>
                </ul>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  How We Use Your Information
                </h2>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>To provide and maintain our services</li>
                  <li>To process transactions and send related information</li>
                  <li>To respond to inquiries and provide customer support</li>
                  <li>To send marketing and promotional communications</li>
                  <li>To improve our website and services</li>
                  <li>To comply with legal obligations</li>
                </ul>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  Information Sharing
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We do not sell, trade, or otherwise transfer your personal
                  information to third parties except in the following
                  circumstances:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-4">
                  <li>With service providers who assist in our operations</li>
                  <li>When required by law or legal process</li>
                  <li>To protect our rights or safety</li>
                  <li>With your consent</li>
                </ul>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  Data Security
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement appropriate technical and organizational measures
                  to protect your personal information against unauthorized
                  access, alteration, disclosure, or destruction. However, no
                  method of transmission over the Internet is 100% secure.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  Cookies
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our website may use cookies and similar tracking technologies
                  to enhance your experience. You can set your browser to refuse
                  cookies or alert you when cookies are being sent. However, some
                  features of our site may not function properly without cookies.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  Your Rights
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You have the right to:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate data</li>
                  <li>Request deletion of your data</li>
                  <li>Object to processing of your data</li>
                  <li>Request data portability</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  Data Retention
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We retain your personal information only for as long as
                  necessary to fulfill the purposes for which it was collected,
                  including to satisfy legal, accounting, or reporting
                  requirements.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  Changes to This Policy
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this Privacy Policy from time to time. We will
                  notify you of any changes by posting the new Privacy Policy on
                  this page and updating the "Last updated" date.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  Contact Us
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have questions about this Privacy Policy or our data
                  practices, please contact us at:
                  <br />
                  <br />
                  <strong className="text-foreground">TrendGrid</strong>
                  <br />
                  Nairobi, Kenya
                  <br />
                  Email:{" "}
                  <a
                    href="mailto:info@trendgrid.net"
                    className="text-primary hover:underline"
                  >
                    info@trendgrid.net
                  </a>
                  <br />
                  Phone:{" "}
                  <a
                    href="tel:+254757090042"
                    className="text-primary hover:underline"
                  >
                    +254 757 090 042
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

export default Privacy;
