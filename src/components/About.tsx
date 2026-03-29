import { motion } from 'motion/react';
import { portfolioData } from '../data';

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-32 px-6 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-xs uppercase tracking-widest text-neutral-500 sticky top-32"
            >
              {about.sectionLabel}
            </motion.h2>
          </div>
          
          <div className="lg:col-span-8">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-4xl md:text-6xl font-display font-medium tracking-tight mb-12"
            >
              {about.title}
            </motion.h3>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="text-xl md:text-3xl font-light leading-relaxed text-neutral-300 mb-16"
            >
              {about.description}
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.2 }}
              >
                <h4 className="text-xs uppercase tracking-widest text-neutral-500 mb-6">Soft Skills</h4>
                <ul className="flex flex-col gap-4">
                  {about.softSkills.map((skill) => (
                    <li key={skill} className="text-lg border-b border-neutral-900 pb-4">{skill}</li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.3 }}
              >
                <h4 className="text-xs uppercase tracking-widest text-neutral-500 mb-6">Languages</h4>
                <ul className="flex flex-col gap-4">
                  {about.languages.map((lang) => (
                    <li key={lang} className="text-lg border-b border-neutral-900 pb-4">{lang}</li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
