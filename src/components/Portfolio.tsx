import { motion } from 'motion/react';
import { portfolioData } from '../data';
import { ArrowUpRight } from 'lucide-react';

export default function Portfolio() {
  const { portfolio } = portfolioData;

  return (
    <section id="projects" className="py-32 px-6 border-t border-neutral-900 bg-neutral-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-xs uppercase tracking-widest text-neutral-500 sticky top-32"
            >
              {portfolio.sectionLabel}
            </motion.h2>
          </div>
          
          <div className="lg:col-span-8">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-4xl md:text-6xl font-display font-medium tracking-tight mb-16"
            >
              {portfolio.title}
            </motion.h3>

            <div className="grid grid-cols-1 gap-12">
              {portfolio.items.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative flex flex-col gap-6 p-8 md:p-12 border border-neutral-900 bg-black hover:border-neutral-700 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-4">
                    <h4 className="text-3xl md:text-4xl font-display">{item.title}</h4>
                    <span className="text-sm uppercase tracking-widest text-neutral-500">{item.role}</span>
                  </div>
                  
                  <p className="text-lg text-neutral-400 font-light leading-relaxed max-w-3xl">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-4 mt-8 pt-8 border-t border-neutral-900">
                    {item.links.map((link, i) => (
                      <a 
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm uppercase tracking-widest hover:text-neutral-400 transition-colors"
                      >
                        {link.label}
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ))}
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
