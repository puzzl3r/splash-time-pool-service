import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Award, Clock, Users } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: CheckCircle,
      title: 'Reliable Service',
      description: 'Consistent, dependable pool maintenance you can count on'
    },
    {
      icon: Award,
      title: 'Expert Technicians',
      description: 'Trained professionals with years of pool care experience'
    },
    {
      icon: Clock,
      title: 'Flexible Scheduling',
      description: 'Service times that work with your busy schedule'
    },
    {
      icon: Users,
      title: 'Local Family Business',
      description: 'Proudly serving the Westminster, MD community'
    }
  ];

  return (
    <section id="about" className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            About Splash Time Pool Service
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your trusted local pool maintenance professionals in Westminster, Maryland
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Keeping Westminster Pools Pristine Since Day One
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              At Splash Time Pool Service, we understand that your pool is more than just a body of water—it's your 
              backyard oasis, your family's gathering place, and your personal retreat. That's why we're dedicated 
              to providing comprehensive pool cleaning and maintenance services that keep your pool crystal clear, 
              safe, and ready for enjoyment year-round.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our experienced team uses the latest equipment and proven techniques to ensure your pool water is 
              perfectly balanced, your equipment runs efficiently, and your pool area remains a source of joy 
              rather than stress. From routine cleaning to emergency repairs, we handle it all with professionalism 
              and care.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <Card key={index} className="hover-elevate">
                <CardContent className="p-6 text-center">
                  <feature.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h4 className="font-semibold text-foreground mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}