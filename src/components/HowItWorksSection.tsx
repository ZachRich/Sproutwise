import { ClipboardCheck, Target, TrendingUp } from 'lucide-react';

const HowItWorksSection = () => {
  const steps = [
    {
      number: "1",
      icon: ClipboardCheck,
      title: "Take the 2-Minute Quiz",
      description: "Tell us about your space, schedule, and goals. No botanical knowledge required.",
    },
    {
      number: "2", 
      icon: Target,
      title: "Get Your Personalized Plan",
      description: "Receive plant recommendations, garden layout, and care calendar tailored to your exact location and lifestyle.",
    },
    {
      number: "3",
      icon: TrendingUp,
      title: "Grow with Confidence", 
      description: "Follow daily guidance, track progress with photos, and watch your garden (and confidence) flourish.",
    },
  ];

  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-gradient-subtle">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-verdant-canopy mb-4">
            From Plant Newbie to Garden Guru in 3 Simple Steps
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-silverleaf transform translate-x-4 -translate-y-1/2 z-0">
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1">
                      <div className="w-2 h-2 bg-harvest-gold rounded-full"></div>
                    </div>
                  </div>
                )}
                
                <div className="bg-card rounded-xl p-8 shadow-garden border border-silverleaf hover:shadow-floating transition-all duration-300 relative z-10">
                  <div className="flex flex-col items-center text-center space-y-4">
                    {/* Step Number */}
                    <div className="w-12 h-12 bg-harvest-gold rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {step.number}
                    </div>
                    
                    {/* Icon */}
                    <div className="p-4 bg-photosynthesis-green/10 rounded-full">
                      <IconComponent className="h-8 w-8 text-photosynthesis-green" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-verdant-canopy">
                      {step.title}
                    </h3>
                    
                    <p className="text-soil-brown leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;