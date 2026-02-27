import { useEffect, useRef, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Target, Eye, Award, Users } from 'lucide-react';

const stats = [
  { value: 150, suffix: '+', label: 'Projects Delivered', icon: Award },
  { value: 8, suffix: '+', label: 'Years Experience', icon: Target },
  { value: 98, suffix: '%', label: 'Client Satisfaction', icon: Users },
  { value: 40, suffix: '+', label: 'Team Members', icon: Users },
];

function useCounter(target: number, isVisible: boolean, duration = 1800) {
  const [count, setCount] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!isVisible || startedRef.current) return;
    startedRef.current = true;

    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [isVisible, target, duration]);

  return count;
}

function StatCard({
  stat,
  isVisible,
  delay,
}: {
  stat: typeof stats[0];
  isVisible: boolean;
  delay: number;
}) {
  const count = useCounter(stat.value, isVisible);
  const Icon = stat.icon;

  return (
    <div
      className="reveal glass-card rounded-2xl p-6 text-center"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-4">
        <Icon size={18} className="text-accent" />
      </div>
      <div className="font-syne font-black text-4xl text-white mb-1">
        {count}
        <span className="text-accent">{stat.suffix}</span>
      </div>
      <div className="text-white/50 text-sm">{stat.label}</div>
    </div>
  );
}

export default function About() {
  const sectionRef = useScrollReveal();
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-28 lg:py-36 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] orb orb-accent opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="eyebrow mb-4 reveal">About Us</p>
          <h2 className="font-syne font-black text-4xl lg:text-5xl xl:text-6xl text-white tracking-tighter mb-5 reveal delay-100">
            Crafting Digital{' '}
            <span className="gradient-text">Futures</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/50 text-lg leading-relaxed reveal delay-200">
            We are a team of passionate engineers, designers, and strategists dedicated
            to building software that makes a real difference.
          </p>
        </div>

        {/* Two-column content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          {/* Left: Story */}
          <div>
            <div className="reveal delay-100">
              <div className="inline-flex items-center gap-2 mb-6">
                <div className="w-8 h-0.5 bg-accent rounded-full" />
                <span className="eyebrow">Our Story</span>
              </div>
              <h3 className="font-syne font-bold text-2xl lg:text-3xl text-white tracking-tight mb-4">
                Built on a foundation of technical excellence
              </h3>
              <p className="text-white/55 leading-relaxed mb-4">
                Founded in 2016, VTech Software Solutions emerged from a simple belief:
                great software should be both powerful and beautiful. We've grown from a
                small team of three into a full-service agency trusted by startups and
                Fortune 500 companies alike.
              </p>
              <p className="text-white/55 leading-relaxed">
                Our multidisciplinary team brings together expertise in frontend engineering,
                backend architecture, cloud infrastructure, and UX design — delivering
                end-to-end solutions that scale.
              </p>
            </div>
          </div>

          {/* Right: Mission/Vision cards */}
          <div className="space-y-4">
            <div className="glass-card rounded-2xl p-6 reveal delay-200">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Target size={18} className="text-accent" />
                </div>
                <div>
                  <h4 className="font-syne font-semibold text-white mb-2">Our Mission</h4>
                  <p className="text-white/50 text-sm leading-relaxed">
                    To empower businesses with technology that drives growth, efficiency,
                    and competitive advantage in an ever-evolving digital landscape.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 reveal delay-300">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Eye size={18} className="text-accent" />
                </div>
                <div>
                  <h4 className="font-syne font-semibold text-white mb-2">Our Vision</h4>
                  <p className="text-white/50 text-sm leading-relaxed">
                    To be the most trusted software partner for ambitious companies
                    building the next generation of digital products.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <StatCard
              key={stat.label}
              stat={stat}
              isVisible={statsVisible}
              delay={i * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
