import { Check, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export function PricingPage() {
  return (
    <div className="pt-32 pb-20 bg-[#FDFCF8]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#D4AF37] font-serif font-bold uppercase tracking-wider text-sm mb-4 block">Transparent Pricing</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#1A1A1A] mb-6">Choose Your Growth Plan</h1>
          <p className="text-lg text-[#666666]">
            We build your premium website for <span className="font-bold text-[#1A1A1A]">FREE</span>. You simply choose a monthly plan to keep it growing, secure, and ranking.
          </p>
        </div>

        {/* Pricing Cards (Reused style but expanded) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-24">
           {/* Growth Package */}
           <div className="bg-white text-[#1A1A1A] rounded-2xl p-8 md:p-10 border border-[#E5E5E0] shadow-sm relative overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 bg-[#F5F5F0] px-4 py-1 rounded-bl-xl text-xs font-bold uppercase tracking-wider text-[#666666]">Most Popular</div>
              <h3 className="font-serif text-2xl font-bold mb-2">Growth Package</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-bold">$60</span>
                <span className="text-[#666666] ml-2">/month</span>
              </div>
              <p className="text-sm text-[#666666] mb-8">Perfect for establishing a strong local presence and getting found on Google.</p>
              
              <ul className="space-y-4 mb-8 flex-1">
                {[
                  "Premium Design & Hosting",
                  "Local SEO Foundation",
                  "Monthly Content Updates",
                  "Google Business Profile Setup",
                  "Review Widget Integration",
                  "Standard Support (Email)",
                  "Basic Analytics"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              
              <Link to="/contact" className="mt-auto">
                <Button className="w-full bg-[#1A1A1A] text-white hover:bg-[#333333]">Start Growth Plan</Button>
              </Link>
            </div>

            {/* Premium Package */}
            <div className="bg-[#1A1A1A] text-white rounded-2xl p-8 md:p-10 border border-[#D4AF37]/30 relative overflow-hidden flex flex-col shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/10 to-transparent pointer-events-none" />
              <div className="absolute top-0 right-0 bg-[#D4AF37] text-[#1A1A1A] px-4 py-1 rounded-bl-xl text-xs font-bold uppercase tracking-wider">Luxury</div>
              <h3 className="font-serif text-2xl font-bold mb-2 text-[#D4AF37]">Premium Package</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-bold">$200</span>
                <span className="text-gray-400 ml-2">/month</span>
              </div>
              <p className="text-sm text-gray-300 mb-8">Dominating your local market, automating admin, and maximizing leads.</p>
              
              <ul className="space-y-4 mb-8 flex-1">
                {[
                  "Everything in Growth Package",
                  "Advanced SEO & Keyword Tracking",
                  "Weekly Content Power-Ups",
                  "24/7 AI Receptionist & Chat",
                  "Instant Lead Response System",
                  "Online Booking Integration",
                  "Priority Support (Phone/Chat)",
                  "Social Media Management (IG/FB)"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span className="text-gray-200">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Link to="/contact" className="mt-auto">
                <Button className="w-full bg-[#D4AF37] text-white hover:bg-[#B5952F] border-none">Go Premium</Button>
              </Link>
            </div>
        </div>

        {/* Comparison Table */}
        <div className="max-w-4xl mx-auto mb-24 overflow-x-auto">
          <h2 className="text-3xl font-serif font-bold text-[#1A1A1A] mb-8 text-center">Compare Features</h2>
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr>
                <th className="p-4 border-b border-[#E5E5E0] font-serif font-bold text-[#1A1A1A] w-1/3">Feature</th>
                <th className="p-4 border-b border-[#E5E5E0] font-serif font-bold text-[#1A1A1A] w-1/3 text-center">Growth ($60/mo)</th>
                <th className="p-4 border-b border-[#E5E5E0] font-serif font-bold text-[#D4AF37] w-1/3 text-center bg-[#1A1A1A] rounded-t-lg">Premium ($200/mo)</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Custom Website Design", growth: true, premium: true },
                { name: "Hosting & SSL Security", growth: true, premium: true },
                { name: "Mobile Responsive", growth: true, premium: true },
                { name: "Google Business Profile", growth: "Basic", premium: "Advanced + Posts" },
                { name: "SEO Strategy", growth: "Local Foundation", premium: "Aggressive Growth" },
                { name: "Content Updates", growth: "Monthly", premium: "Weekly" },
                { name: "Review Management", growth: "Widget Only", premium: "Auto-Reply System" },
                { name: "Online Booking", growth: false, premium: true },
                { name: "AI Receptionist", growth: false, premium: true },
                { name: "Social Media Posts", growth: false, premium: "4-6 Posts/mo" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-[#E5E5E0] hover:bg-white transition-colors">
                  <td className="p-4 text-sm font-medium text-[#1A1A1A]">{row.name}</td>
                  <td className="p-4 text-center text-sm text-[#666666]">
                    {row.growth === true ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : row.growth === false ? <X className="w-5 h-5 text-gray-300 mx-auto" /> : row.growth}
                  </td>
                  <td className="p-4 text-center text-sm text-[#1A1A1A] bg-[#F5F5F0]">
                    {row.premium === true ? <Check className="w-5 h-5 text-[#D4AF37] mx-auto" /> : row.premium === false ? <X className="w-5 h-5 text-gray-300 mx-auto" /> : <span className="font-bold">{row.premium}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Free Build Checklist */}
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl border border-[#E5E5E0] text-center">
          <h3 className="text-2xl font-serif font-bold text-[#1A1A1A] mb-6">What's included in the FREE build?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {[
              "Mobile-first responsive pages",
              "Contact form with email alerts",
              "Speed optimization (Lighthouse)",
              "Basic on-page SEO setup",
              "Google Analytics 4 setup",
              "Domain connection assistance",
              "Stock image sourcing",
              "Copywriting assistance"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#F5F5F0] flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-[#D4AF37]" />
                </div>
                <span className="text-sm text-[#666666]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
