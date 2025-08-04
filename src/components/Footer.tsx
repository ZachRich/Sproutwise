import { Instagram, Facebook, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-verdant-canopy text-sunbeam-cream py-12">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center">
              <span className="text-2xl font-bold">
                🌱 Sproutwise
              </span>
            </div>
            <p className="text-sunbeam-cream/80 max-w-md">
              Helping gardeners grow smarter with AI-powered plant intelligence and sustainable gardening practices.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              <a 
                href="#" 
                className="p-2 bg-sunbeam-cream/10 rounded-lg hover:bg-sunbeam-cream/20 transition-colors"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="p-2 bg-sunbeam-cream/10 rounded-lg hover:bg-sunbeam-cream/20 transition-colors"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="p-2 bg-sunbeam-cream/10 rounded-lg hover:bg-sunbeam-cream/20 transition-colors"
                aria-label="Subscribe to our YouTube channel"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-harvest-gold">Company</h3>
            <div className="space-y-2">
              <a href="#" className="block text-sunbeam-cream/80 hover:text-sunbeam-cream transition-colors">
                About Us
              </a>
              <a href="#" className="block text-sunbeam-cream/80 hover:text-sunbeam-cream transition-colors">
                Blog
              </a>
              <a href="#" className="block text-sunbeam-cream/80 hover:text-sunbeam-cream transition-colors">
                Careers
              </a>
              <a href="#" className="block text-sunbeam-cream/80 hover:text-sunbeam-cream transition-colors">
                Contact
              </a>
            </div>
          </div>

          {/* Legal Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-harvest-gold">Legal</h3>
            <div className="space-y-2">
              <a href="#" className="block text-sunbeam-cream/80 hover:text-sunbeam-cream transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="block text-sunbeam-cream/80 hover:text-sunbeam-cream transition-colors">
                Terms of Service
              </a>
              <a href="#" className="block text-sunbeam-cream/80 hover:text-sunbeam-cream transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-sunbeam-cream/20 mt-8 pt-8 text-center">
          <p className="text-sunbeam-cream/70">
            © 2025 Sproutwise. Helping gardeners grow smarter.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;