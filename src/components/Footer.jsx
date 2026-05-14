import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import { Facebook, Twitter, Instagram, Linkedin } from './BrandIcons';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg">
                <Heart className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                ZWP<span className="text-primary">Clinic</span>
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Leading healthcare provider in Ahmedabad, dedicated to excellence in patient care and medical innovation since 2008.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 p-2.5 rounded-full hover:bg-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-white/10 p-2.5 rounded-full hover:bg-primary transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="bg-white/10 p-2.5 rounded-full hover:bg-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-white/10 p-2.5 rounded-full hover:bg-primary transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">Services</a></li>
              <li><a href="#doctors" className="text-gray-400 hover:text-white transition-colors">Our Doctors</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Book Appointment</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">Our Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Cardiology</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Pediatrics</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Orthopedics</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Diagnostics</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">General Medicine</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">Newsletter</h4>
            <p className="text-gray-400 mb-6 text-sm">Subscribe to get the latest health tips and clinic updates.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
              />
              <button className="btn btn-primary !py-3 w-full text-sm">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} ZWP Clinic. All rights reserved. Caring for your health since 2008.
          </p>
          
          <div className="flex gap-8 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
