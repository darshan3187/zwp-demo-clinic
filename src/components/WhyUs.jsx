import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Microscope, IndianRupee, Clock } from 'lucide-react';

const reasons = [
  {
    title: "Experienced Doctors",
    desc: "Our team consists of board-certified specialists with decades of combined experience in various medical fields.",
    icon: BadgeCheck,
    image: "https://imgs.search.brave.com/w5uBwMGXt0iVC3LmDsQ9Jl4A7jt6s7krQ2cavMCCvMU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDcv/MTg0LzMxNy9zbWFs/bC9kb2N0b3JzLWFu/ZC1udXJzZXMtY29v/cmRpbmF0ZS1oYW5k/cy1jb25jZXB0LXRl/YW13b3JrLWZyZWUt/cGhvdG8uanBn"
  },
  {
    title: "Modern Equipment",
    desc: "We invest in the latest diagnostic and surgical technology to provide the most accurate and effective treatments.",
    icon: Microscope,
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Affordable Fees",
    desc: "Quality healthcare should be accessible to everyone. We offer transparent pricing and flexible payment options.",
    icon: IndianRupee,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Convenient Timing",
    desc: "We understand your busy schedule. That's why we offer extended hours and weekend appointments for your convenience.",
    icon: Clock,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600"
  }
];

const WhyUs = () => {
  return (
    <section id="whyus" className="section-padding bg-transparent overflow-hidden">
      <div className="text-center max-w-2xl mx-auto mb-20">
        <h2 className="heading-lg">Why Choose ZWP Clinic?</h2>
        <p className="text-muted">
          We combine medical expertise with compassionate care to provide the best possible experience for our patients.
        </p>
      </div>

      <div className="space-y-24">
        {reasons.map((reason, idx) => (
          <div key={idx} className={`flex flex-col ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-24`}>
            <motion.div 
              initial={{ opacity: 0, x: idx % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex-1"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-accent/10 rounded-3xl -z-10 rotate-3" />
                <img 
                  src={reason.image} 
                  alt={reason.title} 
                  className="rounded-2xl shadow-2xl w-full h-[250px] md:h-[350px] object-cover"
                />
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: idx % 2 === 0 ? 100 : -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex-1"
            >
              <div className="bg-white border border-gray-100 shadow-sm w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-accent">
                <reason.icon size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-4">{reason.title}</h3>
              <p className="text-lg text-muted mb-6">
                {reason.desc}
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 font-medium">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  International standards of care
                </li>
                <li className="flex items-center gap-3 font-medium">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  Personalized treatment plans
                </li>
              </ul>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyUs;
