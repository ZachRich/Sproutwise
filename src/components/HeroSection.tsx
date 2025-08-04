import { Button } from '@/components/ui/button';
import { Play, CheckCircle } from 'lucide-react';
import heroMockup from '@/assets/hero-mockup.jpg';

const HeroSection = () => {
  return (
    <section className="relative py-16 lg:py-24 bg-gradient-to-br from-sunbeam-cream via-background to-sky-mist/20">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-verdant-canopy leading-tight">
                Turn Your Thumb Green with{' '}
                <span className="text-photosynthesis-green">AI-Powered</span>{' '}
                Garden Intelligence
              </h1>
              <p className="text-xl text-soil-brown/80 leading-relaxed max-w-2xl">
                The first climate-conscious gardening app that learns your lifestyle and matches you with plants you can actually keep alive. No more guesswork, no more dead plants.
              </p>
            </div>

            {/* Pain Points */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-photosynthesis-green mt-1 flex-shrink-0" />
                <p className="text-soil-brown">Tired of killing plants because you don't know what they need?</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-photosynthesis-green mt-1 flex-shrink-0" />
                <p className="text-soil-brown">Overwhelmed by confusing gardening advice that doesn't fit your climate?</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-photosynthesis-green mt-1 flex-shrink-0" />
                <p className="text-soil-brown">Want to grow sustainably but don't know which plants help the environment?</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-photosynthesis-green mt-1 flex-shrink-0" />
                <p className="text-soil-brown">Frustrated with clunky desktop garden planners that don't work on your phone?</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="harvest" size="lg" className="text-lg font-semibold">
                Take the Plant Personality Quiz
              </Button>
              <Button variant="verdant-outline" size="lg" className="text-lg font-semibold">
                <Play className="h-5 w-5" />
                Watch 2-Min Demo
              </Button>
            </div>

            {/* Trust Signal */}
            <p className="text-sm text-soil-brown/60">
              Free forever • No credit card required • 5-star app store rating
            </p>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src={heroMockup}
                alt="Sproutwise app showing plant personality quiz on mobile phone"
                className="w-full max-w-md mx-auto rounded-2xl shadow-floating"
              />
            </div>
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-photosynthesis-green/10 to-verdant-canopy/10 rounded-full blur-3xl -z-10 transform -rotate-6"></div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;