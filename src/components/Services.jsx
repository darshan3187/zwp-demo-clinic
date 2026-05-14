import React from 'react';
import { motion } from 'framer-motion';
import { 
  Stethoscope, 
  Activity, 
  Baby, 
  Venus, 
  Microscope, 
  Ambulance 
} from 'lucide-react';

const services = [
  {
    title: "General Consultation",
    desc: "Routine health check-ups and medical advice for all age groups.",
    icon: Stethoscope,
    color: "bg-blue-500"
  },
  {
    title: "Health Checkup",
    desc: "Comprehensive diagnostic tests and preventive health screenings.",
    icon: Activity,
    color: "bg-green-500"
  },
  {
    title: "Child Care",
    desc: "Specialized pediatric care for infants, children, and adolescents.",
    icon: Baby,
    color: "bg-purple-500"
  },
  {
    title: "Women's Health",
    desc: "Gynecological services and maternal healthcare support.",
    icon: Venus,
    color: "bg-pink-500"
  },
  {
    title: "Diagnostics",
    desc: "Advanced laboratory testing and imaging services for accurate results.",
    icon: Microscope,
    color: "bg-yellow-500"
  },
  {
    title: "Emergency Care",
    desc: "Immediate medical attention for urgent and critical health issues.",
    icon: Ambulance,
    color: "bg-red-500"
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const Services = () => {
  return (
    <section id="services" className="section-padding bg-transparent">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="heading-lg">Our Medical Services</h2>
        <p className="text-muted">
          We provide a wide range of healthcare services to ensure you and your family stay healthy and happy.
        </p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            variants={item}
            whileHover={{ scale: 1.03, translateY: -5 }}
            className="bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-white hover:border-accent/30 group"
          >
            <div className={`${service.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg group-hover:rotate-6 transition-transform`}>
              <service.icon size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
            <p className="text-muted mb-6">
              {service.desc}
            </p>
            <button className="text-primary font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
              Learn More <Activity size={16} />
            </button>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Services;
