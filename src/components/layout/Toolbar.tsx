import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Toolbar = () => {
  return (
    <div className="bg-toolbar text-toolbar-foreground py-2 text-sm hidden md:block">
      <div className="container-custom">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href="tel:+254757090042"
              className="flex items-center gap-2 hover:text-steel-soft transition-colors"
            >
              <Phone size={14} />
              <span>+254 757 090 042</span>
            </a>
            <a
              href="mailto:info@trendgrid.net"
              className="flex items-center gap-2 hover:text-steel-soft transition-colors"
            >
              <Mail size={14} />
              <span>info@trendgrid.net</span>
            </a>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Clock size={14} />
              <span>Mon - Fri: 8:00 AM - 6:00 PM</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={14} />
              <span>Nairobi, Kenya</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;
