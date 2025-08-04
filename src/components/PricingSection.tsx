import { Button } from '@/components/ui/button';
import { Check, Star } from 'lucide-react';

const PricingSection = () => {
  const plans = [
    {
      name: "Seedling",
      price: "Free",
      description: "Perfect for testing your green thumb",
      features: [
        "5 plants max",
        "Basic care reminders", 
        "Essential plant library",
      ],
      cta: "Start Free",
      variant: "sprout" as const,
      popular: false,
    },
    {
      name: "Garden", 
      price: "$4.99/month",
      description: "For serious home gardeners",
      features: [
        "25 plants",
        "Weather integration",
        "Pest identification", 
        "Companion planting grid",
      ],
      cta: "Upgrade to Garden",
      variant: "harvest" as const,
      popular: true,
    },
    {
      name: "Greenhouse",
      price: "$9.99/month", 
      description: "For gardening enthusiasts",
      features: [
        "Unlimited plants",
        "Expert chat support",
        "Community marketplace",
        "Carbon tracking dashboard",
      ],
      cta: "Go Pro",
      variant: "verdant" as const,
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-16 lg:py-24 bg-gradient-subtle">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-verdant-canopy mb-4">
            Choose Your Growing Journey
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`bg-card rounded-xl p-8 shadow-garden border transition-all duration-300 hover:shadow-floating relative ${
                plan.popular 
                  ? 'border-harvest-gold ring-2 ring-harvest-gold/20 scale-105' 
                  : 'border-silverleaf hover:border-harvest-gold/50'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-harvest-gold text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Star className="h-4 w-4 fill-current" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="space-y-6">
                {/* Header */}
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-verdant-canopy mb-2">
                    {plan.name}
                  </h3>
                  <div className="text-3xl font-bold text-soil-brown mb-2">
                    {plan.price}
                  </div>
                  <p className="text-soil-brown/70">
                    {plan.description}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-photosynthesis-green mt-0.5 flex-shrink-0" />
                      <span className="text-soil-brown">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <Button 
                  variant={plan.variant}
                  size="lg"
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Signal */}
        <div className="text-center mt-8">
          <p className="text-soil-brown/60">
            All plans include 24/7 support • Cancel anytime • 30-day money-back guarantee
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;