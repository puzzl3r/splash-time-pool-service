import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Droplets, Settings, Beaker, Wrench, Brush, Timer } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Brush,
      title: 'Pool Cleaning',
      description: 'Comprehensive weekly cleaning including skimming, vacuuming, brushing walls and steps, and emptying baskets.',
      features: ['Surface skimming', 'Vacuum cleaning', 'Brush walls & steps', 'Empty skimmer baskets']
    },
    {
      icon: Settings,
      title: 'Pool Maintenance',
      description: 'Regular equipment checks and maintenance to ensure your pool systems run efficiently and last longer.',
      features: ['Equipment inspection', 'Filter cleaning', 'Pump maintenance', 'System optimization']
    },
    {
      icon: Beaker,
      title: 'Water Testing',
      description: 'Professional water testing and chemical balancing to maintain safe, crystal-clear water.',
      features: ['pH level testing', 'Chlorine balancing', 'Alkalinity adjustment', 'Chemical application']
    },
    {
      icon: Wrench,
      title: 'Equipment Repairs',
      description: 'Expert repair services for pumps, filters, heaters, and other pool equipment.',
      features: ['Pump repairs', 'Filter replacement', 'Heater service', 'Equipment upgrades']
    },
    {
      icon: Timer,
      title: 'Seasonal Services',
      description: 'Pool opening and closing services to protect your investment year-round.',
      features: ['Spring opening', 'Winterization', 'Equipment storage', 'Cover installation']
    },
    {
      icon: Droplets,
      title: 'Emergency Service',
      description: 'Quick response for urgent pool issues that need immediate attention.',
      features: ['Green pool recovery', 'Equipment failures', 'Water clarity issues', 'Same-day service']
    }
  ];

  return (
    <section id="services" className="py-16 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Our Pool Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Complete pool care solutions to keep your pool perfect in every season
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-service-${index}`}>
              <CardHeader>
                <div className="flex items-center space-x-3 mb-2">
                  <div className="p-2 bg-primary/10 rounded-md">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Need a custom service plan? We create tailored maintenance schedules for your specific needs.
          </p>
          <a 
            href="tel:+14108006957"
            className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 font-medium"
            data-testid="link-call-services"
          >
            <span>Call (410) 800-6957 for a free consultation</span>
          </a>
        </div>
      </div>
    </section>
  );
}