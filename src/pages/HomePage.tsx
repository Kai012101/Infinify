import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Star, Globe, Smartphone, Zap, ShieldCheck, MapPin, Calendar, MessageSquare, BarChart3, Users, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { FAQItem } from '../components/FAQItem';

export function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 bg-[#FDFCF8]">
        <div className="absolute inset-0 bg-[radial-gradient(#E5E5E0_1px,transparent_1px)] [background-size:20px_20px] opacity-20 pointer-events-none" />
        
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-[#F5F5F0] text-[#D4AF37] text-xs font-semibold tracking-wider uppercase mb-6 border border-[#E5E5E0]">
              Premium Web Design & Growth
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight text-[#1A1A1A] mb-6 leading-[1.1]">
              High-End Websites <br className="hidden md:block" />
              <span className="italic font-light text-[#4A4A4A]">Built For Free.</span>
            </h1>
            <p className="text-lg md:text-xl text-[#666666] max-w-2xl mx-auto mb-10 leading-relaxed">
              Pick a monthly growth plan and we handle the design, SEO, updates, and tech. No upfront costs. Just results.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link to="/contact">
                <Button size="lg" className="w-full sm:w-auto bg-[#1A1A1A] text-white hover:bg-[#333333]">
                  Get My Free Website
                </Button>
              </Link>
              <Link to="/demos">
                <Button variant="outline" size="lg" className="w-full sm:w-auto group">
                  See Live Demos <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-xs md:text-sm text-[#888888] font-medium uppercase tracking-wide">
              <span className="flex items-center gap-1.5"><Smartphone className="w-4 h-4" /> Mobile-first</span>
              <span className="flex items-center gap-1.5"><Globe className="w-4 h-4" /> SEO-ready</span>
              <span className="flex items-center gap-1.5"><Zap className="w-4 h-4" /> Fast</span>
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4" /> Secure</span>
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Local Focused</span>
            </div>
          </motion.div>

          {/* How It Works Inline */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-20 pt-10 border-t border-[#E5E5E0] grid grid-cols-1 md:grid-cols-3 gap-8 text-left"
          >
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#F5F5F0] flex items-center justify-center font-serif font-bold text-[#D4AF37]">1</div>
              <div>
                <h4 className="font-serif font-bold text-[#1A1A1A]">Choose a style</h4>
                <p className="text-sm text-[#666666]">Browse our premium industry-specific demos.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#F5F5F0] flex items-center justify-center font-serif font-bold text-[#D4AF37]">2</div>
              <div>
                <h4 className="font-serif font-bold text-[#1A1A1A]">We build it free</h4>
                <p className="text-sm text-[#666666]">Custom design, content, and setup included.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#F5F5F0] flex items-center justify-center font-serif font-bold text-[#D4AF37]">3</div>
              <div>
                <h4 className="font-serif font-bold text-[#1A1A1A]">Pick a plan</h4>
                <p className="text-sm text-[#666666]">Monthly growth packages starting at $60/mo.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 bg-white border-y border-[#E5E5E0]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-[#D4AF37] font-serif text-3xl font-bold">100%</div>
              <p className="text-sm text-[#666666] uppercase tracking-wide">Designed to Convert</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#D4AF37] font-serif text-3xl font-bold">Top 3</div>
              <p className="text-sm text-[#666666] uppercase tracking-wide">Google Ranking Goal</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#D4AF37] font-serif text-3xl font-bold">24/7</div>
              <p className="text-sm text-[#666666] uppercase tracking-wide">Support & Updates</p>
            </div>
            <div className="space-y-2">
              <div className="text-[#D4AF37] font-serif text-3xl font-bold">50+</div>
              <p className="text-sm text-[#666666] uppercase tracking-wide">Happy Local Clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 bg-[#FDFCF8]">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1A1A1A] mb-4">Everything You Need To Grow</h2>
            <p className="text-[#666666]">We don't just build websites. We build growth engines for local businesses.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Globe className="w-6 h-6" />, title: "Premium Web Design", desc: "Smooth UI, modern visuals, and mobile-responsive layouts that impress visitors." },
              { icon: <MapPin className="w-6 h-6" />, title: "Local SEO & Suburbs", desc: "Targeted landing pages for nearby neighborhoods to capture local search traffic." },
              { icon: <BarChart3 className="w-6 h-6" />, title: "Google Business Profile", desc: "Optimization and management of your GMB profile to rank in the 'Map Pack'." },
              { icon: <Zap className="w-6 h-6" />, title: "Monthly Updates", desc: "Fresh content, photos, and promotions added regularly to keep your site alive." },
              { icon: <Star className="w-6 h-6" />, title: "Reviews & Social", desc: "Integration with your social media and automated review display widgets." },
              { icon: <ShieldCheck className="w-6 h-6" />, title: "NAP Sync Checks", desc: "Ensuring your Name, Address, and Phone are consistent across the web for trust." },
              { icon: <Calendar className="w-6 h-6" />, title: "Booking Systems", desc: "Seamless appointment scheduling integrated directly into your website." },
              { icon: <MessageSquare className="w-6 h-6" />, title: "AI Receptionist", desc: "Instant lead follow-up and chat support to never miss a potential customer." },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl border border-[#E5E5E0] hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 bg-[#F5F5F0] rounded-full flex items-center justify-center text-[#1A1A1A] mb-6 group-hover:bg-[#D4AF37] group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="font-serif text-xl font-bold mb-3 text-[#1A1A1A]">{service.title}</h3>
                <p className="text-[#666666] text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-[#1A1A1A] text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">Simple, Transparent Pricing</h2>
            <p className="text-gray-400">Website build is <span className="text-[#D4AF37] font-bold">FREE</span>. Plans are monthly. Cancel anytime.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Growth Package */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white text-[#1A1A1A] rounded-2xl p-8 md:p-10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-[#F5F5F0] px-4 py-1 rounded-bl-xl text-xs font-bold uppercase tracking-wider text-[#666666]">Most Popular</div>
              <h3 className="font-serif text-2xl font-bold mb-2">Growth Package</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-bold">$60</span>
                <span className="text-[#666666] ml-2">/month</span>
              </div>
              <p className="text-sm text-[#666666] mb-8">Best for ranking higher on Google and turning visitors into customers.</p>
              
              <ul className="space-y-4 mb-8">
                {[
                  "Premium Design & Hosting",
                  "Suburb Targeting Pages",
                  "Monthly Content Updates",
                  "Google Business Profile Mgmt",
                  "Social & Review Integration",
                  "Real-time Review Alerts",
                  "NAP Sync Consistency"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              
              <Link to="/contact">
                <Button className="w-full bg-[#1A1A1A] text-white hover:bg-[#333333]">Start Growth Plan</Button>
              </Link>
            </motion.div>

            {/* Premium Package */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#2A2A2A] text-white rounded-2xl p-8 md:p-10 border border-[#D4AF37]/30 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/10 to-transparent pointer-events-none" />
              <div className="absolute top-0 right-0 bg-[#D4AF37] text-[#1A1A1A] px-4 py-1 rounded-bl-xl text-xs font-bold uppercase tracking-wider">Luxury</div>
              <h3 className="font-serif text-2xl font-bold mb-2 text-[#D4AF37]">Premium Package</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-bold">$200</span>
                <span className="text-gray-400 ml-2">/month</span>
              </div>
              <p className="text-sm text-gray-300 mb-8">Dominating your local market & automating admin tasks.</p>
              
              <ul className="space-y-4 mb-8">
                {[
                  "Everything in Growth Package",
                  "Professional Animated Design",
                  "Weekly Power-Ups (Content)",
                  "24/7 AI Receptionist",
                  "Local SEO Pack (Aggressive)",
                  "Instant Lead & Review Reply",
                  "Online Booking System",
                  "Instagram Management"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span className="text-gray-200">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Link to="/contact">
                <Button className="w-full bg-[#D4AF37] text-white hover:bg-[#B5952F] border-none">Go Premium</Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Ongoing Care */}
      <section className="py-24 bg-[#FDFCF8]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1A1A1A] mb-6">Constant Care & Growth</h2>
              <p className="text-[#666666] mb-6 leading-relaxed">
                A website isn't a "set and forget" asset. To rank on Google and convert customers, it needs constant attention. 
                Security updates, SEO tweaks, fresh content, and reputation management are daily tasks.
              </p>
              <p className="text-[#666666] mb-8 leading-relaxed">
                We handle all the "tech stuff" so you can focus on running your business. Think of us as your digital partner, not just a web designer.
              </p>
              
              <div className="bg-white p-6 rounded-xl border border-[#E5E5E0] shadow-sm">
                <h4 className="font-serif font-bold text-[#1A1A1A] mb-2 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#D4AF37]" /> What is NAP Sync?
                </h4>
                <p className="text-sm text-[#666666]">
                  NAP stands for Name, Address, Phone. Google checks if this info matches exactly across your website, social media, and directories. 
                  If it doesn't, they trust you less. We ensure it's perfect everywhere to boost your rankings.
                </p>
              </div>
            </div>
            <div className="md:w-1/2 relative">
              <div className="aspect-square rounded-2xl bg-[#F5F5F0] overflow-hidden relative">
                 <img 
                  src="https://picsum.photos/seed/workspace/800/800" 
                  alt="Workspace" 
                  className="object-cover w-full h-full"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demos Preview */}
      <section className="py-24 bg-white border-t border-[#E5E5E0]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1A1A1A] mb-4">Industry-Specific Designs</h2>
          <p className="text-[#666666] mb-12 max-w-2xl mx-auto">Choose a style that fits your brand. We customize everything to match your business.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
            {['Dentist', 'Barber', 'Clinic', 'Tradie', 'Restaurant', 'Grooming'].map((industry, i) => (
              <Link key={i} to="/demos" className="group block">
                <div className="aspect-[4/3] bg-[#F5F5F0] rounded-xl overflow-hidden mb-4 relative">
                  <img 
                    src={`https://picsum.photos/seed/${industry.toLowerCase()}/600/450`} 
                    alt={`${industry} Website Demo`}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-[#1A1A1A]">
                    {industry}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <Link to="/demos">
            <Button variant="outline" size="lg">See All Demos</Button>
          </Link>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-[#FDFCF8]">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1A1A1A] mb-12 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-4">
            {[
              { q: "How is the website free?", a: "We invest in the initial build because we believe in long-term partnerships. We make our money from the monthly growth plans that keep your business growing." },
              { q: "What do I need to provide?", a: "Just your logo, photos (if you have them), and basic business info. We can handle the copywriting and stock images if needed." },
              { q: "Can I cancel anytime?", a: "Yes. Our plans are month-to-month. If you cancel, the website service stops, but you're not locked into a long-term contract." },
              { q: "Do you manage my Google Business Profile?", a: "Yes! This is crucial for local SEO. We optimize your profile, upload photos, and help manage reviews." },
              { q: "Can you add booking later?", a: "Absolutely. You can upgrade to the Premium plan at any time to add booking systems, AI receptionists, and more." },
            ].map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-[#1A1A1A] text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Ready to grow your business?</h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">Get a premium website built for free and start ranking higher on Google.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" className="w-full sm:w-auto bg-[#D4AF37] text-white hover:bg-[#B5952F]">Request My Free Website</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-white/20 text-white hover:bg-white/10 hover:text-white">Book a Free Strategy Call</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

