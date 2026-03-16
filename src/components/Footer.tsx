import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-serif font-bold tracking-tight mb-6 block">
              Infinity<span className="text-[#D4AF37]">.</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              High-end websites built for free. You only pay for growth. We handle the tech so you can focus on your business.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="mailto:infinityweb3@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/#services" className="hover:text-[#D4AF37] transition-colors">Web Design</Link></li>
              <li><Link to="/#services" className="hover:text-[#D4AF37] transition-colors">Local SEO</Link></li>
              <li><Link to="/#services" className="hover:text-[#D4AF37] transition-colors">Google Business Profile</Link></li>
              <li><Link to="/#services" className="hover:text-[#D4AF37] transition-colors">Review Management</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-[#D4AF37] transition-colors">About Us</Link></li>
              <li><Link to="/pricing" className="hover:text-[#D4AF37] transition-colors">Pricing</Link></li>
              <li><Link to="/demos" className="hover:text-[#D4AF37] transition-colors">Demos</Link></li>
              <li><Link to="/contact" className="hover:text-[#D4AF37] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <span>Melbourne, Australia</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <a href="mailto:infinityweb3@gmail.com" className="hover:text-white transition-colors">infinityweb3@gmail.com</a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <a href="tel:+61450879742" className="hover:text-white transition-colors">+61 450 879 742</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Infinity Web. All rights reserved.</p>
          <p>Best regards, Marcus & Kai</p>
        </div>
      </div>
    </footer>
  );
}
