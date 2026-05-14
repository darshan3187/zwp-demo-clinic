import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Suresh Prajapati",
    role: "Business Owner",
    text: "The doctors at ZWP Clinic are truly professional. I received excellent care for my heart condition and the recovery was smooth. Highly recommended!",
    rating: 5
  },
  {
    name: "Priya Iyer",
    role: "Teacher",
    text: "I brought my son here for a routine checkup. The pediatric wing is very child-friendly and the staff is incredibly patient and kind.",
    rating: 5
  },
  {
    name: "Amit Desai",
    role: "Software Engineer",
    text: "Very efficient service. I booked my appointment online and didn't have to wait long. The diagnostic facilities are top-notch and results were quick.",
    rating: 4
  }
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-transparent">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="heading-lg">What Our Patients Say</h2>
        <p className="text-muted">
          Read stories from people who have experienced our care firsthand.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="bg-white/70 backdrop-blur-sm border border-white p-8 rounded-3xl relative shadow-sm"
          >
            <div className="absolute top-6 right-8 text-primary/20">
              <Quote size={48} fill="currentColor" />
            </div>
            
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={16} 
                  className={i < t.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"} 
                />
              ))}
            </div>

            <p className="text-dark/80 italic mb-8 relative z-10 leading-relaxed">
              "{t.text}"
            </p>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                {t.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-dark">{t.name}</h4>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
