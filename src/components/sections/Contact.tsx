import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-space font-bold text-gradient mb-6">
            Let's Connect
          </h2>
          <p className="text-white/70 font-inter text-lg max-w-3xl mx-auto">
            Engaging contact section with animated form and interactive elements coming soon...
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
