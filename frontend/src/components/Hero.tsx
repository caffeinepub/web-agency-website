import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight, Zap } from 'lucide-react';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = Math.min(60, Math.floor((window.innerWidth * window.innerHeight) / 18000));
    particlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.5 + 0.15,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.18;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(245, 32, 0, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 32, 0, ${p.opacity})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-bg.dim_1920x1080.png"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.08_0.01_260)] via-[oklch(0.08_0.01_260/0.6)] to-[oklch(0.08_0.01_260)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.08_0.01_260)] via-transparent to-[oklch(0.08_0.01_260)]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] orb orb-accent opacity-40" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] orb orb-muted opacity-30" />
      </div>

      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/25 bg-accent/8 mb-8 animate-fade-up anim-delay-0">
          <Zap size={13} className="text-accent" />
          <span className="eyebrow text-xs">Premium Software Agency</span>
        </div>

        {/* Headline */}
        <h1 className="font-syne font-black text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] tracking-tighter text-white mb-6 animate-fade-up anim-delay-150">
          We Build{' '}
          <span className="gradient-text">Digital</span>
          <br />
          <span className="gradient-text">Excellence</span>
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto text-white/55 text-lg lg:text-xl leading-relaxed mb-10 animate-fade-up anim-delay-300">
          VTech Software Solutions crafts high-performance web applications,
          mobile experiences, and enterprise systems that drive measurable results.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up anim-delay-400">
          <button
            onClick={() => scrollTo('contact')}
            className="btn-accent inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold"
          >
            Start a Project
            <ArrowRight size={18} />
          </button>
          <button
            onClick={() => scrollTo('projects')}
            className="btn-outline-accent inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold"
          >
            View Our Work
          </button>
        </div>

        {/* Stats row */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 lg:gap-16 animate-fade-up anim-delay-500">
          {[
            { value: '150+', label: 'Projects Delivered' },
            { value: '8+', label: 'Years Experience' },
            { value: '98%', label: 'Client Satisfaction' },
            { value: '40+', label: 'Team Members' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="font-syne font-black text-3xl text-white mb-1">
                {stat.value}
              </div>
              <div className="text-white/40 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-accent transition-colors duration-300 animate-fade-in anim-delay-600"
        aria-label="Scroll down"
      >
        <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
        <ArrowDown size={16} className="animate-float" />
      </button>
    </section>
  );
}
