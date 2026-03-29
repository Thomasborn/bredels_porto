import { motion } from 'motion/react';
import { portfolioData } from '../data';
import { ArrowDownRight } from 'lucide-react';

export default function Hero() {
  const { hero } = portfolioData;

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center px-6 pt-24 pb-12 relative">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <span className="text-sm md:text-base uppercase tracking-widest text-neutral-400">
            {hero.eyebrow}
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-9xl font-display font-medium tracking-tighter leading-[0.9] mb-12 max-w-5xl"
        >
          {hero.headline}
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-end mt-24">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col gap-2"
          >
            <span className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Expertise</span>
            {hero.roles.map((role) => (
              <span key={role} className="text-lg md:text-xl font-light">{role}</span>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="flex flex-col gap-4"
          >
            <span className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Connect</span>
            <div className="flex flex-col gap-2">
              {hero.socials.map((social) => (
                <a 
                  key={social.label} 
                  href={social.url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-lg md:text-xl font-light hover:text-neutral-400 transition-colors flex items-center gap-2"
                >
                  {social.label}
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex justify-start md:justify-end"
          >
            <a 
              href="#about" 
              className="w-32 h-32 rounded-full border border-neutral-800 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500 group"
            >
              <span className="text-sm uppercase tracking-widest group-hover:scale-90 transition-transform duration-500">
                {hero.cta.label}
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
