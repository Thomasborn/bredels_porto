import { motion } from 'motion/react';
import { portfolioData } from '../data';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 mix-blend-difference"
    >
      <div className="text-xl font-display font-bold tracking-tighter uppercase">
        {portfolioData.site.brand}
      </div>
      <ul className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase">
        {portfolioData.site.navigation.map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} className="hover:opacity-60 transition-opacity">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}
