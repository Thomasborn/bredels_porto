import { motion } from 'motion/react';
import { portfolioData } from '../data';
import { Download } from 'lucide-react';

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section className="py-32 px-6 border-t border-neutral-900 bg-neutral-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-xs uppercase tracking-widest text-neutral-500 sticky top-32"
            >
              {skills.sectionLabel}
            </motion.h2>
          </div>
          
          <div className="lg:col-span-8">
            <div className="flex flex-col gap-8 mb-16">
              {skills.items.map((skill, index) => (
                <motion.div 
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-2xl md:text-4xl font-display tracking-tight group-hover:text-neutral-400 transition-colors">{skill.name}</span>
                    <span className="text-lg text-neutral-500">{skill.level}%</span>
                  </div>
                  <div className="h-[1px] w-full bg-neutral-900 relative overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                      className="absolute top-0 left-0 h-full bg-white"
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-neutral-200 transition-colors"
            >
              {skills.cvCta.label}
              <Download className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
