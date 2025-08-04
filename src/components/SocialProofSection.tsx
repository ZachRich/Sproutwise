import { Star, Users, Leaf, BarChart3 } from 'lucide-react';

const SocialProofSection = () => {
  const testimonials = [
    {
      text: "Finally, a gardening app that doesn't assume I know what 'hardiness zones' mean! The plant quiz matched me with herbs that actually survive my black-thumb tendencies.",
      author: "Sarah M.",
      role: "Urban Explorer",
      rating: 5,
    },
    {
      text: "I've tried every garden planning app. This is the first one I can actually use while standing in my garden without squinting at tiny text.",
      author: "Mike R.", 
      role: "Practical Gardener",
      rating: 5,
    },
    {
      text: "The companion planting feature saved me from planting tomatoes next to my walnut tree. Would have been a disaster!",
      author: "Jennifer L.",
      role: "Weekend Gardener", 
      rating: 5,
    },
  ];

  const stats = [
    {
      icon: Users,
      number: "5,000+",
      label: "Plants Successfully Matched",
    },
    {
      icon: Leaf,
      number: "89%",
      label: "Plant Survival Rate",
    },
    {
      icon: BarChart3,
      number: "2.3 Tons",
      label: "CO2 Offset by Users",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-verdant-canopy mb-4">
            Join Thousands of Successful Gardeners
          </h2>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gradient-card rounded-xl p-6 shadow-garden border border-silverleaf hover:shadow-floating transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-harvest-gold text-harvest-gold" />
                  ))}
                </div>
                
                {/* Quote */}
                <p className="text-soil-brown leading-relaxed">
                  "{testimonial.text}"
                </p>
                
                {/* Author */}
                <div className="border-t border-silverleaf pt-4">
                  <p className="font-semibold text-verdant-canopy">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-soil-brown/70">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-photosynthesis-green/10 rounded-full mb-4">
                  <IconComponent className="h-8 w-8 text-photosynthesis-green" />
                </div>
                <div className="text-3xl font-bold text-verdant-canopy mb-2">
                  {stat.number}
                </div>
                <div className="text-soil-brown font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;