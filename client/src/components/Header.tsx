import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, Mail } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div 
            className="text-2xl font-bold text-primary cursor-pointer hover-elevate rounded-md px-2 py-1"
            onClick={() => scrollToSection('hero')}
            data-testid="link-home"
          >
            Splash Time Pool Service
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-foreground hover:text-primary transition-colors"
              data-testid="link-about"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-foreground hover:text-primary transition-colors"
              data-testid="link-services"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-foreground hover:text-primary transition-colors"
              data-testid="link-contact"
            >
              Contact
            </button>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <a 
                href="tel:+14108006957" 
                className="flex items-center space-x-1 hover:text-primary transition-colors"
                data-testid="link-phone-header"
              >
                <Phone className="w-4 h-4" />
                <span>(410) 800-6957</span>
              </a>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            size="icon"
            variant="ghost"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-menu-toggle"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <nav className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection('about')}
                className="text-left text-foreground hover:text-primary transition-colors"
                data-testid="link-about-mobile"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-left text-foreground hover:text-primary transition-colors"
                data-testid="link-services-mobile"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-left text-foreground hover:text-primary transition-colors"
                data-testid="link-contact-mobile"
              >
                Contact
              </button>
              <div className="flex flex-col space-y-2 text-sm text-muted-foreground pt-2 border-t border-border">
                <a 
                  href="tel:+14108006957" 
                  className="flex items-center space-x-2 hover:text-primary transition-colors"
                  data-testid="link-phone-mobile"
                >
                  <Phone className="w-4 h-4" />
                  <span>(410) 800-6957</span>
                </a>
                <a 
                  href="mailto:Splashtimepoolservice@yahoo.com" 
                  className="flex items-center space-x-2 hover:text-primary transition-colors"
                  data-testid="link-email-mobile"
                >
                  <Mail className="w-4 h-4" />
                  <span>Splashtimepoolservice@yahoo.com</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}