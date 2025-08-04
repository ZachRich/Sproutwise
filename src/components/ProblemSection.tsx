import { AlertTriangle, Monitor, Leaf } from 'lucide-react';

const ProblemSection = () => {
  const problems = [
    {
      icon: AlertTriangle,
      title: "Information Overload",
      description: "Generic plant lists and confusing care guides that don't account for your actual lifestyle or local climate",
    },
    {
      icon: Monitor,
      title: "Desktop Dependency", 
      description: "Garden planning apps built for desktops when you need help while you're actually in your garden",
    },
    {
      icon: Leaf,
      title: "Zero Sustainability Guidance",
      description: "No existing app helps you choose plants that support local ecosystems and reduce your carbon footprint",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-subtle">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-verdant-canopy mb-4">
            Why 60% of New Gardeners Give Up in Their First Year
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => {
            const IconComponent = problem.icon;
            return (
              <div 
                key={index}
                className="bg-card rounded-xl p-8 shadow-garden border border-silverleaf hover:shadow-floating transition-all duration-300"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="p-4 bg-destructive/10 rounded-full">
                    <IconComponent className="h-8 w-8 text-destructive" />
                  </div>
                  <h3 className="text-xl font-bold text-verdant-canopy">
                    {problem.title}
                  </h3>
                  <p className="text-soil-brown leading-relaxed">
                    {problem.description}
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

export default ProblemSection;