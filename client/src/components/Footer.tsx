import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Splash Time Pool Service</h3>
            <p className="text-primary-foreground/80 mb-4">
              Your trusted partner for professional pool cleaning and maintenance 
              services in Westminster, Maryland.
            </p>
            <p className="text-primary-foreground/60 text-sm">
              Licensed • Insured • Local
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Information</h4>
            <div className="space-y-3">
              <a 
                href="tel:+14108006957"
                className="flex items-center space-x-3 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                data-testid="link-phone-footer"
              >
                <Phone className="w-4 h-4" />
                <span>(410) 800-6957</span>
              </a>
              <a 
                href="mailto:Splashtimepoolservice@yahoo.com"
                className="flex items-center space-x-3 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                data-testid="link-email-footer"
              >
                <Mail className="w-4 h-4" />
                <span>Splashtimepoolservice@yahoo.com</span>
              </a>
              <div className="flex items-start space-x-3 text-primary-foreground/80">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Westminster, MD & Surrounding Areas</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>Pool Cleaning</li>
              <li>Pool Maintenance</li>
              <li>Water Testing & Balancing</li>
              <li>Equipment Repairs</li>
              <li>Seasonal Services</li>
              <li>Emergency Service</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60">
            © {currentYear} Splash Time Pool Service. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}