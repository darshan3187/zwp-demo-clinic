import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { Stethoscope, Users, Award } from 'lucide-react';

const Counter = ({ value, label, icon: Icon }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const spring = useSpring(0, { stiffness: 40, damping: 20 });
  const displayValue = useTransform(spring, (latest) => Math.floor(latest).toLocaleString());

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, spring, value]);

  return (
    <div ref={ref} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
        <Icon className="text-primary" size={32} />
      </div>
      <div className="flex items-baseline gap-1">
        <motion.span className="text-4xl font-bold">{displayValue}</motion.span>
        <span className="text-2xl font-bold text-primary">+</span>
      </div>
      <p className="text-gray-500 font-medium mt-1">{label}</p>
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding bg-transparent">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-lg">Committed to Your <br /><span className="text-accent italic font-serif">Healthy Lifestyle</span></h2>
          <p className="text-muted mb-6">
            ZWP Clinic has been a trusted healthcare provider in Ahmedabad for over 15 years. We believe in providing personalized care that addresses the unique needs of every patient.
          </p>
          <p className="text-muted mb-8">
            Our team of highly qualified doctors uses the latest medical technology to provide comprehensive health services, from routine checkups to specialized treatments.
          </p>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="bg-accent/20 p-1.5 rounded-full mt-1">
                <Award className="text-accent" size={18} />
              </div>
              <div>
                <h4 className="font-bold">Quality Care</h4>
                <p className="text-sm text-gray-500">Certified professionals</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-primary/20 p-1.5 rounded-full mt-1">
                <Stethoscope className="text-primary" size={18} />
              </div>
              <div>
                <h4 className="font-bold">Expert Doctors</h4>
                <p className="text-sm text-gray-500">Specialized medical staff</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Counter value={15} label="Years of Experience" icon={Award} />
          <Counter value={10000} label="Patients Treated" icon={Users} />
          <Counter value={50} label="Expert Doctors" icon={Stethoscope} />
          <div className="bg-primary-dark rounded-2xl p-8 text-white flex flex-col justify-center shadow-2xl">
            <h3 className="text-xl font-bold mb-2">Need Help?</h3>
            <p className="text-primary-light text-sm mb-4">Contact our support team for any health related queries.</p>
            <a href="tel:+919876543210" className="text-lg font-bold hover:underline">+91 98765 43210</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
