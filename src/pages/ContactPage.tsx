import { useState, FormEvent } from 'react';
import { Calendar, CheckCircle, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, this would send data to an API
  };

  return (
    <div className="pt-32 pb-20 bg-[#FDFCF8]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#D4AF37] font-serif font-bold uppercase tracking-wider text-sm mb-4 block">Get Started</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#1A1A1A] mb-6">Let's Build Your Growth Engine</h1>
          <p className="text-lg text-[#666666]">
            Fill out the form below to claim your free website build. We'll be in touch within 24 hours to discuss your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl border border-[#E5E5E0] shadow-sm">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#1A1A1A] mb-4">Message Sent!</h3>
                <p className="text-[#666666] mb-8">Thanks for reaching out. Marcus or Kai will be in touch shortly to schedule your strategy call.</p>
                <Button onClick={() => setSubmitted(false)} variant="outline">Send Another Message</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#1A1A1A] mb-2">Your Name</label>
                    <input type="text" id="name" required className="w-full px-4 py-3 rounded-lg border border-[#E5E5E0] focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label htmlFor="business" className="block text-sm font-medium text-[#1A1A1A] mb-2">Business Name</label>
                    <input type="text" id="business" required className="w-full px-4 py-3 rounded-lg border border-[#E5E5E0] focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent outline-none transition-all" placeholder="John's Plumbing" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#1A1A1A] mb-2">Email Address</label>
                    <input type="email" id="email" required className="w-full px-4 py-3 rounded-lg border border-[#E5E5E0] focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#1A1A1A] mb-2">Phone Number</label>
                    <input type="tel" id="phone" required className="w-full px-4 py-3 rounded-lg border border-[#E5E5E0] focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent outline-none transition-all" placeholder="+61 400 000 000" />
                  </div>
                </div>

                <div>
                  <label htmlFor="industry" className="block text-sm font-medium text-[#1A1A1A] mb-2">Industry</label>
                  <select id="industry" className="w-full px-4 py-3 rounded-lg border border-[#E5E5E0] focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent outline-none transition-all bg-white">
                    <option value="">Select your industry...</option>
                    <option value="dentist">Dentist / Medical</option>
                    <option value="tradie">Tradie / Construction</option>
                    <option value="beauty">Beauty / Hair</option>
                    <option value="restaurant">Restaurant / Cafe</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-3">What are your main goals?</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {['Get more calls/leads', 'Rank higher on Google', 'Automate admin tasks', 'Look more professional'].map((goal) => (
                      <label key={goal} className="flex items-center gap-3 p-3 border border-[#E5E5E0] rounded-lg cursor-pointer hover:bg-[#F5F5F0] transition-colors">
                        <input type="checkbox" className="w-4 h-4 text-[#D4AF37] rounded border-gray-300 focus:ring-[#D4AF37]" />
                        <span className="text-sm text-[#666666]">{goal}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full bg-[#1A1A1A] text-white hover:bg-[#333333]">Get My Free Website Plan</Button>
                <p className="text-xs text-center text-[#666666]">No commitment required. We'll just chat about your options.</p>
              </form>
            )}
          </div>

          {/* Contact Info & Calendly */}
          <div className="space-y-8">
            <div className="bg-[#1A1A1A] text-white p-8 rounded-2xl">
              <h3 className="font-serif text-2xl font-bold mb-6">Contact Info</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">Phone</p>
                    <a href="tel:+61450879742" className="text-lg font-medium hover:text-[#D4AF37] transition-colors">+61 450 879 742</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">Email</p>
                    <a href="mailto:infinityweb3@gmail.com" className="text-lg font-medium hover:text-[#D4AF37] transition-colors">infinityweb3@gmail.com</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">Location</p>
                    <p className="text-lg font-medium">Melbourne, Australia</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Calendly Placeholder */}
            <div className="bg-white p-8 rounded-2xl border border-[#E5E5E0] text-center">
              <div className="w-16 h-16 bg-[#F5F5F0] rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-[#1A1A1A]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1A1A1A] mb-2">Book a Strategy Call</h3>
              <p className="text-[#666666] mb-6 text-sm">Skip the email tag and book a time directly on our calendar.</p>
              <Button variant="outline" className="w-full">View Available Times</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
