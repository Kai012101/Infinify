import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '../components/ui/Button';

const demos = [
  { id: 1, title: 'Modern Dental', category: 'Health', industry: 'Dentist', image: 'dentist', features: ['Online Booking', 'Patient Forms', 'Review Widget'] },
  { id: 2, title: 'The Gentleman\'s Cut', category: 'Beauty', industry: 'Barber', image: 'barber', features: ['Appointment System', 'Gallery', 'Price List'] },
  { id: 3, title: 'City Clinic', category: 'Health', industry: 'Clinic', image: 'clinic', features: ['Telehealth Integration', 'Staff Profiles', 'Blog'] },
  { id: 4, title: 'Pro Plumbers', category: 'Trades', industry: 'Tradie', image: 'plumber', features: ['Quote Request Form', 'Service Areas', 'Emergency Call Button'] },
  { id: 5, title: 'Urban Eats', category: 'Food', industry: 'Restaurant', image: 'restaurant', features: ['Menu Display', 'Reservation System', 'UberEats Link'] },
  { id: 6, title: 'Paws & Claws', category: 'Beauty', industry: 'Grooming', image: 'dog', features: ['Service Packages', 'Photo Gallery', 'Contact Map'] },
  { id: 7, title: 'Elite Fitness', category: 'Health', industry: 'Gym', image: 'gym', features: ['Class Schedule', 'Membership Sign-up', 'Trainer Bios'] },
  { id: 8, title: 'Sparkle Clean', category: 'Trades', industry: 'Cleaning', image: 'cleaning', features: ['Service Checklist', 'Before/After Slider', 'Quote Calculator'] },
];

const filters = ['All', 'Health', 'Beauty', 'Trades', 'Food'];

export function DemosPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredDemos = activeFilter === 'All' 
    ? demos 
    : demos.filter(demo => demo.category === activeFilter);

  return (
    <div className="pt-32 pb-20 bg-[#FDFCF8]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#D4AF37] font-serif font-bold uppercase tracking-wider text-sm mb-4 block">Our Portfolio</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#1A1A1A] mb-6">Premium Designs for Every Industry</h1>
          <p className="text-lg text-[#666666]">
            Browse our collection of high-converting website styles. We customize every pixel to match your brand.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter 
                  ? 'bg-[#1A1A1A] text-white shadow-md' 
                  : 'bg-white text-[#666666] border border-[#E5E5E0] hover:bg-[#F5F5F0]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Demos Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredDemos.map((demo) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={demo.id}
                className="bg-white rounded-xl overflow-hidden border border-[#E5E5E0] hover:shadow-lg transition-shadow group"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img 
                    src={`https://picsum.photos/seed/${demo.image}/800/600`} 
                    alt={demo.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Link to="/contact">
                      <Button className="bg-white text-[#1A1A1A] hover:bg-[#F5F5F0]">Build This Style</Button>
                    </Link>
                  </div>
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-[#1A1A1A]">
                    {demo.industry}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-[#1A1A1A] mb-2">{demo.title}</h3>
                  <p className="text-sm text-[#666666] mb-4">Best for {demo.industry.toLowerCase()} businesses looking to increase bookings.</p>
                  
                  <div className="space-y-2 mb-6">
                    {demo.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#666666]">
                        <Check className="w-3 h-3 text-[#D4AF37]" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Link to="/contact" className="inline-flex items-center text-sm font-medium text-[#1A1A1A] hover:text-[#D4AF37] transition-colors group/link">
                    Get this design <ArrowRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {/* CTA */}
        <div className="mt-20 text-center bg-[#1A1A1A] text-white rounded-2xl p-12 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>
           <div className="relative z-10">
             <h2 className="text-3xl font-serif font-bold mb-4">Don't see your industry?</h2>
             <p className="text-gray-400 mb-8 max-w-xl mx-auto">We build custom websites for any local service business. Tell us what you need and we'll design it for free.</p>
             <Link to="/contact">
               <Button className="bg-[#D4AF37] text-white hover:bg-[#B5952F] border-none">Request Custom Design</Button>
             </Link>
           </div>
        </div>
      </div>
    </div>
  );
}
