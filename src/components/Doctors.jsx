import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { Twitter, Linkedin } from './BrandIcons';

const doctors = [
  {
    name: "Dr. Rajesh Shah",
    role: "Senior Cardiologist",
    image: "https://i.pravatar.cc/300?img=12",
    bio: "Specializing in interventional cardiology with over 20 years of experience."
  },
  {
    name: "Dr. Anjali Mehta",
    role: "Pediatric Specialist",
    image: "https://i.pravatar.cc/300?img=26",
    bio: "Dedicated to providing compassionate care for children and infants."
  },
  {
    name: "Dr. Vikram Patel",
    role: "Orthopedic Surgeon",
    image: "https://i.pravatar.cc/300?img=11",
    bio: "Expert in joint replacement and sports medicine surgeries."
  }
];

const Doctors = () => {
  return (
    <section id="doctors" className="section-padding bg-transparent">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="heading-lg">Meet Our Experts</h2>
        <p className="text-muted">
          Our team of world-class doctors is dedicated to providing you with the highest quality of medical care.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {doctors.map((doctor, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
            className="bg-white/70 backdrop-blur-sm rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group border border-white"
          >
            <div className="relative overflow-hidden h-72">
              <img 
                src={doctor.image} 
                alt={doctor.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-4">
                <button className="bg-white p-2 rounded-full text-primary hover:bg-primary hover:text-white transition-colors">
                  <Linkedin size={20} />
                </button>
                <button className="bg-white p-2 rounded-full text-primary hover:bg-primary hover:text-white transition-colors">
                  <Twitter size={20} />
                </button>
                <button className="bg-white p-2 rounded-full text-primary hover:bg-primary hover:text-white transition-colors">
                  <Mail size={20} />
                </button>
              </div>
            </div>
            <div className="p-8 text-center">
              <h3 className="text-xl font-bold mb-1">{doctor.name}</h3>
              <p className="text-primary font-semibold mb-4">{doctor.role}</p>
              <p className="text-sm text-muted">{doctor.bio}</p>
              <button className="mt-6 font-bold text-sm border-b-2 border-primary text-primary pb-1 hover:border-dark hover:text-dark transition-all">
                View Profile
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Doctors;
