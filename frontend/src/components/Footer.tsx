import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { Heart } from 'lucide-react';
import { SiLinkedin, SiX, SiInstagram, SiGithub } from 'react-icons/si';

const navLinks = [
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Projects', id: 'projects' },
  { label: 'Team', id: 'team' },
  { label: 'Contact', id: 'contact' },
];

const serviceLinks = [
  'Web Development',
  'Mobile Apps',
  'Cloud Solutions',
  'Cybersecurity',
  'Data & Analytics',
  'AI Integration',
];

const socials = [
  { icon: SiLinkedin, label: 'LinkedIn', href: '#' },
  { icon: SiX, label: 'Twitter / X', href: '#' },
  { icon: SiInstagram, label: 'Instagram', href: '#' },
  { icon: SiGithub, label: 'GitHub', href: '#' },
];

export default function Footer() {
  const { scrollTo } = useSmoothScroll();
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'vtech-software'
  );

  return (
    <footer className="relative border-t border-white/6 bg-[oklch(0.07_0.01_260)]">
      {/* Top accent line */}
      <div className="section-divider" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-1">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-3 mb-5 group"
            >
              <img
                src="/assets/generated/agency-logo.dim_200x200.png"
                alt="VTech Logo"
                className="w-8 h-8 object-contain"
              />
              <span className="font-syne font-bold text-lg text-white group-hover:text-accent transition-colors duration-200">
                VTech<span className="text-accent">.</span>
              </span>
            </button>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              Building digital excellence through innovative software solutions
              that drive real business results.
            </p>
            {/* Socials */}
            <div className="flex gap-2.5">
              {socials.map(s => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-white/40 hover:text-white hover:bg-accent/20 hover:border-accent/30 transition-all duration-200"
                  >
                    <Icon size={14} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-syne font-semibold text-white text-sm mb-5 tracking-wide">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map(link => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-white/45 text-sm hover:text-accent transition-colors duration-200 accent-underline"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-syne font-semibold text-white text-sm mb-5 tracking-wide">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map(service => (
                <li key={service}>
                  <span className="text-white/45 text-sm hover:text-accent transition-colors duration-200 cursor-default">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-syne font-semibold text-white text-sm mb-5 tracking-wide">
              Contact
            </h4>
            <ul className="space-y-3 text-white/45 text-sm">
              <li>hello@vtechsolutions.io</li>
              <li>+1 (555) 234-5678</li>
              <li>San Francisco, CA</li>
            </ul>
            <button
              onClick={() => scrollTo('contact')}
              className="mt-6 btn-accent px-5 py-2.5 rounded-xl text-sm font-semibold"
            >
              Get In Touch
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="section-divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-white/30 text-xs">
          <p>© {year} VTech Software Solutions. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with{' '}
            <Heart size={12} className="text-accent fill-accent" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent-light transition-colors duration-200"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
