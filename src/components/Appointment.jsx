import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Appointment = () => {
  return (
    <section id="contact" className="section-padding bg-transparent">
      <div className="bg-white/90 backdrop-blur-md border border-white rounded-[40px] shadow-2xl overflow-hidden">
        <div className="grid md:grid-cols-2">
          {/* Form Side */}
          <div className="p-8 md:p-16">
            <h2 className="text-3xl font-bold mb-2">Book Your Appointment</h2>
            <p className="text-muted mb-10">Fill out the form below and we'll get back to you shortly.</p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark ml-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter your name"
                    className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark ml-1">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="+91 98765 43210"
                    className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark ml-1">Select Date</label>
                  <input 
                    type="date" 
                    className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-dark ml-1">Select Doctor</label>
                  <select className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all appearance-none">
                    <option>Dr. Rajesh Shah (Cardiology)</option>
                    <option>Dr. Anjali Mehta (Pediatrics)</option>
                    <option>Dr. Vikram Patel (Orthopedics)</option>
                    <option>General Physician</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-dark ml-1">Message (Optional)</label>
                <textarea 
                  rows="4" 
                  placeholder="How can we help you?"
                  className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none"
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn btn-primary w-full flex items-center justify-center gap-2 py-4"
              >
                Confirm Appointment <Send size={20} />
              </motion.button>
            </form>
          </div>

          {/* Info Side */}
          <div className="bg-primary p-8 md:p-16 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-10">Contact Information</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Our Clinic</h4>
                    <p className="text-white/80">123, Medical Plaza, Opp. City Hospital,<br />S.G. Highway, Ahmedabad - 380054</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Phone Number</h4>
                    <p className="text-white/80">+91 98765 43210</p>
                    <p className="text-white/80">+079 2345 6789</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Email Address</h4>
                    <p className="text-white/80">info@zwpclinic.com</p>
                    <p className="text-white/80">appointments@zwpclinic.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Opening Hours</h4>
                    <p className="text-white/80">Mon - Sat: 9:00 AM - 8:00 PM</p>
                    <p className="text-white/80">Sun: 10:00 AM - 2:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Appointment;
