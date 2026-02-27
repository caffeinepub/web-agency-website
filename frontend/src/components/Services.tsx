import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  Globe,
  Smartphone,
  Cloud,
  Shield,
  BarChart3,
  Cpu,
} from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    description:
      'High-performance web applications built with modern frameworks. From SPAs to complex enterprise portals.',
    tags: ['React', 'Next.js', 'TypeScript'],
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description:
      'Native and cross-platform mobile experiences that delight users on iOS and Android.',
    tags: ['React Native', 'Swift', 'Kotlin'],
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description:
      'Scalable cloud architecture, DevOps pipelines, and infrastructure that grows with your business.',
    tags: ['AWS', 'GCP', 'Kubernetes'],
  },
  {
    icon: Shield,
    title: 'Cybersecurity',
    description:
      'Comprehensive security audits, penetration testing, and hardened infrastructure to protect your assets.',
    tags: ['Audits', 'Pen Testing', 'Compliance'],
  },
  {
    icon: BarChart3,
    title: 'Data & Analytics',
    description:
      'Turn raw data into actionable insights with custom dashboards, pipelines, and ML integrations.',
    tags: ['Python', 'Tableau', 'ML'],
  },
  {
    icon: Cpu,
    title: 'AI Integration',
    description:
      'Embed intelligent automation and AI capabilities directly into your products and workflows.',
    tags: ['LLMs', 'Computer Vision', 'NLP'],
  },
];

export default function Services() {
  const sectionRef = useScrollReveal();

  return (
    <section id="services" ref={sectionRef} className="py-28 lg:py-36 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] orb orb-accent opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="eyebrow mb-4 reveal">What We Do</p>
          <h2 className="font-syne font-black text-4xl lg:text-5xl xl:text-6xl text-white tracking-tighter mb-5 reveal delay-100">
            Services Built for{' '}
            <span className="gradient-text">Scale</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/50 text-lg leading-relaxed reveal delay-200">
            From concept to deployment, we deliver end-to-end software solutions
            tailored to your unique business needs.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            const delay = i * 90;
            return (
              <div
                key={service.title}
                className="reveal glass-card rounded-2xl p-7 group cursor-default"
                style={{ transitionDelay: `${delay}ms` }}
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-5 transition-all duration-200 group-hover:bg-accent/20 group-hover:border-accent/40 group-hover:scale-110">
                  <Icon size={22} className="text-accent" />
                </div>

                {/* Title */}
                <h3 className="font-syne font-bold text-lg text-white mb-3 tracking-tight">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-white/50 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {service.tags.map(tag => (
                    <span key={tag} className="tag-accent">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover accent line */}
                <div className="mt-5 h-px bg-gradient-to-r from-accent/0 via-accent/40 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
