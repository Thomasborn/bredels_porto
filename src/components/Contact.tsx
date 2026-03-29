import { motion } from 'motion/react';
import { portfolioData } from '../data';

export default function Contact() {
  const { contact } = portfolioData;

  return (
    <section id="contact" className="py-32 px-6 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-xs uppercase tracking-widest text-neutral-500 sticky top-32"
            >
              {contact.sectionLabel}
            </motion.h2>
          </div>
          
          <div className="lg:col-span-8">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-6xl md:text-8xl lg:text-9xl font-display font-medium tracking-tighter mb-16"
            >
              {contact.title}
            </motion.h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <h4 className="text-xs uppercase tracking-widest text-neutral-500 mb-4">Email</h4>
                <a href={`mailto:${contact.email}`} className="text-xl md:text-2xl hover:text-neutral-400 transition-colors">
                  {contact.email}
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.1 }}
              >
                <h4 className="text-xs uppercase tracking-widest text-neutral-500 mb-4">Phone</h4>
                <a href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`} className="text-xl md:text-2xl hover:text-neutral-400 transition-colors">
                  {contact.phone}
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.2 }}
                className="md:col-span-2"
              >
                <h4 className="text-xs uppercase tracking-widest text-neutral-500 mb-4">Location</h4>
                <p className="text-xl md:text-2xl text-neutral-300 max-w-md leading-relaxed">
                  {contact.address}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
