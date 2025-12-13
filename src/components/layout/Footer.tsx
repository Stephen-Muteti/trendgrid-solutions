import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-cream-pale">
      <div className="container-custom section-padding pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-steel-soft rounded-lg flex items-center justify-center">
                <span className="text-navy font-bold text-xl font-display">T</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg leading-tight text-cream-pale">
                  TrendGrid
                </span>
                <span className="text-xs text-steel-soft leading-tight">
                  IT Consultancy
                </span>
              </div>
            </Link>
            <p className="text-sm text-steel-soft/80 leading-relaxed">
              Delivering innovative IT solutions to businesses worldwide from Nairobi, Kenya.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Services", path: "/services" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-steel-soft/80 hover:text-steel-soft transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-3">
              {[
                "Web Development",
                "System Scaling",
                "Cybersecurity",
                "Architecture Design",
              ].map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-sm text-steel-soft/80 hover:text-steel-soft transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:info@trendgrid.net"
                  className="flex items-center gap-2 text-sm text-steel-soft/80 hover:text-steel-soft transition-colors"
                >
                  <Mail size={14} />
                  info@trendgrid.net
                </a>
              </li>
              <li>
                <a
                  href="tel:+254757090042"
                  className="flex items-center gap-2 text-sm text-steel-soft/80 hover:text-steel-soft transition-colors"
                >
                  <Phone size={14} />
                  +254 757 090 042
                </a>
              </li>
              <li>
                <div className="flex items-center gap-2 text-sm text-steel-soft/80">
                  <MapPin size={14} />
                  Nairobi, Kenya
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-steel-soft/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-steel-soft/60">
              © {currentYear} TrendGrid. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                to="/privacy"
                className="text-sm text-steel-soft/60 hover:text-steel-soft transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-sm text-steel-soft/60 hover:text-steel-soft transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
