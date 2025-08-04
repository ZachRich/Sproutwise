import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Do I need gardening experience to use Sproutwise?",
      answer: "Not at all! Sproutwise is designed specifically for beginners. Our Plant Personality Quiz asks simple lifestyle questions, not botanical knowledge. We'll match you with plants that fit your routine and experience level.",
    },
    {
      question: "How accurate are the plant recommendations?",
      answer: "Our AI considers over 200 factors including your climate zone, lifestyle habits, available space, and local weather patterns. With an 89% plant survival rate among our users, we're confident you'll love your personalized recommendations.",
    },
    {
      question: "Can I use this for indoor plants too?",
      answer: "Absolutely! Sproutwise works for indoor houseplants, outdoor gardens, balcony containers, and everything in between. Just tell us about your space during the quiz and we'll tailor recommendations accordingly.",
    },
    {
      question: "What if I live in an apartment with limited space?",
      answer: "Perfect! Many of our users are apartment dwellers. We specialize in small-space solutions like container gardening, windowsill herbs, and compact plants that thrive in limited spaces.",
    },
    {
      question: "How does the companion planting feature work?",
      answer: "Simply drag plants onto your garden grid. Plants that grow well together will 'magnetize' and snap into place, while incompatible plants will 'bounce apart.' It makes complex gardening science visual and intuitive.",
    },
    {
      question: "Is my location data private and secure?",
      answer: "Yes! We only use your zip code to provide local weather and planting schedules. We never store your exact address or share location data with third parties. Your privacy is as important to us as your plants.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-verdant-canopy mb-4">
            Everything You Need to Know
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl border border-silverleaf shadow-soft overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-sky-mist/10 transition-colors"
              >
                <h3 className="text-lg font-semibold text-verdant-canopy pr-4">
                  {faq.question}
                </h3>
                <ChevronDown 
                  className={`h-5 w-5 text-soil-brown transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-soil-brown leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;