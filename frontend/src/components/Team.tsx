import { useScrollReveal } from '../hooks/useScrollReveal';
import { SiLinkedin, SiX, SiInstagram } from 'react-icons/si';

const team = [
  {
    name: 'Alex Chen',
    role: 'CEO & Co-Founder',
    bio: 'Visionary leader with 12+ years in enterprise software. Former engineering lead at Google.',
    image: '/assets/generated/team-member-1.dim_400x400.png',
    social: { linkedin: '#', twitter: '#', instagram: '#' },
  },
  {
    name: 'Sarah Mitchell',
    role: 'CTO & Co-Founder',
    bio: 'Full-stack architect specializing in distributed systems and cloud-native applications.',
    image: '/assets/generated/team-member-2.dim_400x400.png',
    social: { linkedin: '#', twitter: '#', instagram: '#' },
  },
  {
    name: 'Marcus Johnson',
    role: 'Head of Design',
    bio: 'Award-winning UX designer passionate about creating intuitive, accessible digital experiences.',
    image: '/assets/generated/team-member-3.dim_400x400.png',
    social: { linkedin: '#', twitter: '#', instagram: '#' },
  },
  {
    name: 'Priya Sharma',
    role: 'Lead AI Engineer',
    bio: 'ML researcher turned engineer, building intelligent systems that solve real-world problems.',
    image: '/assets/generated/team-member-4.dim_400x400.png',
    social: { linkedin: '#', twitter: '#', instagram: '#' },
  },
];

export default function Team() {
  const sectionRef = useScrollReveal();

  return (
    <section id="team" ref={sectionRef} className="py-28 lg:py-36 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] orb orb-accent opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="eyebrow mb-4 reveal">The Team</p>
          <h2 className="font-syne font-black text-4xl lg:text-5xl xl:text-6xl text-white tracking-tighter mb-5 reveal delay-100">
            Meet the{' '}
            <span className="gradient-text">Minds</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/50 text-lg leading-relaxed reveal delay-200">
            A diverse team of experts united by a passion for building exceptional software.
          </p>
        </div>

        {/* Team grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((member, i) => (
            <div
              key={member.name}
              className="reveal glass-card rounded-2xl overflow-hidden group"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Avatar */}
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                {/* Social overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <div className="flex items-center gap-3 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 ease-out">
                    <a
                      href={member.social.linkedin}
                      className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-accent hover:border-accent transition-all duration-200"
                      aria-label="LinkedIn"
                      onClick={e => e.stopPropagation()}
                    >
                      <SiLinkedin size={14} />
                    </a>
                    <a
                      href={member.social.twitter}
                      className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-accent hover:border-accent transition-all duration-200"
                      aria-label="Twitter / X"
                      onClick={e => e.stopPropagation()}
                    >
                      <SiX size={14} />
                    </a>
                    <a
                      href={member.social.instagram}
                      className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-accent hover:border-accent transition-all duration-200"
                      aria-label="Instagram"
                      onClick={e => e.stopPropagation()}
                    >
                      <SiInstagram size={14} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-syne font-bold text-white text-base mb-0.5 tracking-tight">
                  {member.name}
                </h3>
                <p className="text-accent text-xs font-medium mb-3">{member.role}</p>
                <p className="text-white/45 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
