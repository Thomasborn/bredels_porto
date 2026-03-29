import { motion } from 'motion/react';
import { portfolioData } from '../data';

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="works" className="py-32 px-6 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-xs uppercase tracking-widest text-neutral-500 sticky top-32"
            >
              {experience.sectionLabel}
            </motion.h2>
          </div>
          
          <div className="lg:col-span-8">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-4xl md:text-6xl font-display font-medium tracking-tight mb-16"
            >
              {experience.title}
            </motion.h3>

            <div className="flex flex-col">
              {experience.items.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: index * 0.1 }}
                  className="py-12 border-t border-neutral-900 first:border-t-0 flex flex-col md:flex-row gap-8 md:gap-12"
                >
                  <div className="md:w-1/4 shrink-0">
                    <span className="text-sm text-neutral-500">{item.period}</span>
                  </div>
                  <div className="md:w-3/4 flex flex-col gap-4">
                    <h4 className="text-2xl md:text-3xl font-display">{item.role}</h4>
                    <span className="text-lg text-neutral-400">{item.company}</span>
                    <ul className="flex flex-col gap-2 mt-4">
                      {item.details.map((detail, i) => (
                        <li key={i} className="text-neutral-300 font-light flex items-start gap-3">
                          <span className="text-neutral-600 mt-1.5">•</span>
                          <span className="leading-relaxed">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
