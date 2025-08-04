import { Button } from '@/components/ui/button';

const FinalCTASection = () => {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-verdant-canopy to-photosynthesis-green relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 text-6xl">🌱</div>
        <div className="absolute top-20 right-20 text-4xl">🌿</div>
        <div className="absolute bottom-20 left-20 text-5xl">🌸</div>
        <div className="absolute bottom-10 right-10 text-3xl">🌻</div>
        <div className="absolute top-1/2 left-1/4 text-4xl">🍃</div>
        <div className="absolute top-1/3 right-1/3 text-5xl">🌺</div>
      </div>
      
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-sunbeam-cream">
              Ready to Discover Your Perfect Plants?
            </h2>
            <p className="text-xl text-sunbeam-cream/90 max-w-2xl mx-auto leading-relaxed">
              Join thousands of gardeners who've transformed their growing success with AI-powered garden intelligence.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="harvest" 
              size="xl"
              className="text-xl font-semibold min-w-[280px]"
            >
              Take the Plant Personality Quiz
            </Button>
          </div>

          <div className="space-y-2">
            <p className="text-sunbeam-cream/80 font-medium">
              Free forever • No credit card required • 5-star app store rating
            </p>
            <div className="flex items-center justify-center gap-6 text-sm text-sunbeam-cream/70">
              <span>✓ 5,000+ happy gardeners</span>
              <span>✓ 89% plant survival rate</span>
              <span>✓ Award-winning design</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;