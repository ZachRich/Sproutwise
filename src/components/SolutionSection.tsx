import { Brain, Users, Calendar, Gamepad2, Globe, Smartphone } from 'lucide-react';

const SolutionSection = () => {
  const features = [
    {
      icon: Brain,
      title: "🧠 AI Plant Matchmaking",
      description: "Skip the overwhelming plant lists. Our Plant Personality Quiz asks about your lifestyle ('Are you a morning person?' 'Do you travel often?') and matches you with compatible plants that fit your routine.",
    },
    {
      icon: Users,
      title: "🤝 Visual Companion Planting",
      description: "Drag plants onto your garden grid and watch incompatible ones 'bounce apart' while compatible plants 'magnetize' together. Complex gardening knowledge made simple.",
    },
    {
      icon: Calendar,
      title: "📅 Location-Smart Calendar",
      description: "Just enter your zip code. We auto-generate your entire planting schedule without any manual setup. Tap 'Plant Again' for automatic succession planting reminders.",
    },
    {
      icon: Gamepad2,
      title: "💧 Gamified Care Tracking",
      description: "Join 'Water Wednesday Warriors' or 'Weekend Waterers.' Your plant avatars show happiness levels based on care, making plant parenthood actually fun.",
    },
    {
      icon: Globe,
      title: "🌍 Carbon Impact Calculator",
      description: "See exactly how your garden offsets your carbon footprint. Get points for choosing native plants that support local pollinators and wildlife.",
    },
    {
      icon: Smartphone,
      title: "📱 True Mobile-First Design",
      description: "Built from the ground up for your phone. High-contrast design works in bright sunlight, large buttons work with garden gloves on.",
    },
  ];

  return (
    <section id="features" className="py-16 lg:py-24 bg-background">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-verdant-canopy mb-4">
            Meet Sproutwise: Gardening Intelligence That Actually Works
          </h2>
          <p className="text-xl text-soil-brown/80 max-w-3xl mx-auto">
            We've solved the three biggest problems keeping you from gardening success
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className="bg-gradient-card rounded-xl p-8 shadow-garden border border-silverleaf hover:shadow-floating transition-all duration-300 hover:scale-105"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-photosynthesis-green/10 rounded-lg">
                      <IconComponent className="h-6 w-6 text-photosynthesis-green" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-verdant-canopy">
                    {feature.title}
                  </h3>
                  <p className="text-soil-brown leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;