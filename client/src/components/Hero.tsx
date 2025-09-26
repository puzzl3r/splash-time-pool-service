import { Button } from '@/components/ui/button';
import { Phone, ArrowDown } from 'lucide-react';
import poolImage from '@assets/image_1758868570368.png';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${poolImage})`
      }}
    >
      <div className="max-w-4xl mx-auto px-6 text-center text-white">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Keeping Your Pool
          <span className="block text-accent">Crystal Clear</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
          Professional pool cleaning and maintenance services in Westminster, MD. 
          Trust the experts to keep your pool sparkling clean and ready for enjoyment.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            size="lg"
            onClick={scrollToContact}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg"
            data-testid="button-get-quote"
          >
            Get Free Quote
          </Button>
          <Button 
            size="lg"
            variant="outline"
            onClick={scrollToServices}
            className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm px-8 py-6 text-lg"
            data-testid="button-our-services"
          >
            Our Services
          </Button>
          <a 
            href="tel:+14108006957"
            className="flex items-center space-x-2 text-accent hover:text-accent/80 transition-colors font-medium"
            data-testid="link-call-now"
          >
            <Phone className="w-5 h-5" />
            <span>(410) 800-6957</span>
          </a>
        </div>

        <div className="animate-bounce">
          <button 
            onClick={scrollToServices}
            className="text-white/80 hover:text-white transition-colors"
            data-testid="button-scroll-down"
          >
            <ArrowDown className="w-8 h-8 mx-auto" />
          </button>
        </div>
      </div>
    </section>
  );
}