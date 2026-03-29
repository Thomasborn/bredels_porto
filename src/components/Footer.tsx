import { portfolioData } from '../data';

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-neutral-900 text-center md:text-left">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-neutral-500">
          © {new Date().getFullYear()} {portfolioData.site.brand}. All rights reserved.
        </p>
        <div className="flex gap-6">
          {portfolioData.hero.socials.map((social) => (
            <a 
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-neutral-500 hover:text-white transition-colors uppercase tracking-widest"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
