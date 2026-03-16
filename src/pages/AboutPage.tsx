import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { ArrowRight } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="pt-32 pb-20 bg-[#FDFCF8]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#D4AF37] font-serif font-bold uppercase tracking-wider text-sm mb-4 block">Our Mission</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#1A1A1A] mb-6">We Build Growth Engines, Not Just Websites</h1>
          <p className="text-lg text-[#666666] leading-relaxed">
            Infinity Web was born from a simple frustration: local businesses were paying thousands for websites that looked good but didn't bring in customers. We changed the model.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://picsum.photos/seed/office/800/600" 
                alt="Our Office" 
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg border border-[#E5E5E0] max-w-xs hidden md:block">
              <p className="font-serif italic text-lg text-[#1A1A1A]">"Our goal is to make premium web design accessible to every local business."</p>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-serif font-bold text-[#1A1A1A] mb-6">Why We Do It For Free</h2>
            <p className="text-[#666666] mb-6 leading-relaxed">
              Most agencies charge $3,000+ upfront. That's a huge risk for a small business. We decided to take the risk ourselves. We build your site for free because we're confident in our ability to help you grow.
            </p>
            <p className="text-[#666666] mb-6 leading-relaxed">
              Our monthly plans ensure your site stays fast, secure, and ranking high on Google. We see ourselves as your long-term digital partner, handling all the tech headaches so you can focus on your trade.
            </p>
            <div className="flex gap-4">
              <div className="bg-[#F5F5F0] p-4 rounded-lg border border-[#E5E5E0]">
                <h4 className="font-bold text-[#1A1A1A] mb-1">0 Upfront Cost</h4>
                <p className="text-xs text-[#666666]">We invest in your success first.</p>
              </div>
              <div className="bg-[#F5F5F0] p-4 rounded-lg border border-[#E5E5E0]">
                <h4 className="font-bold text-[#1A1A1A] mb-1">Results Focused</h4>
                <p className="text-xs text-[#666666]">We only win if you grow.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Founders */}
        <div className="bg-white rounded-2xl p-12 border border-[#E5E5E0] mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-[#1A1A1A] mb-4">Meet The Founders</h2>
            <p className="text-[#666666]">The team behind your digital growth.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-6 border-4 border-[#F5F5F0]">
                <img 
                  src="https://picsum.photos/seed/marcus/400/400" 
                  alt="Marcus" 
                  className="object-cover w-full h-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">Marcus</h3>
              <p className="text-[#D4AF37] text-sm font-medium uppercase tracking-wider mb-4">Co-Founder & Strategy Lead</p>
              <p className="text-[#666666] text-sm leading-relaxed">
                "I've spent years helping local businesses understand that a website is a tool, not a trophy. My job is to ensure your site actually brings in calls."
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-6 border-4 border-[#F5F5F0]">
                <img 
                  src="https://picsum.photos/seed/kai/400/400" 
                  alt="Kai" 
                  className="object-cover w-full h-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">Kai</h3>
              <p className="text-[#D4AF37] text-sm font-medium uppercase tracking-wider mb-4">Co-Founder & Tech Lead</p>
              <p className="text-[#666666] text-sm leading-relaxed">
                "I obsess over speed, SEO, and clean code. I make sure the 'engine' under the hood of your website is running perfectly 24/7."
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl font-serif font-bold text-[#1A1A1A] mb-6">Ready to work with us?</h2>
          <Link to="/contact">
            <Button size="lg" className="bg-[#1A1A1A] text-white hover:bg-[#333333]">
              Start Your Project <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
