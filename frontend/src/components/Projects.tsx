import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ExternalLink, Eye } from 'lucide-react';
import ProjectModal from './ProjectModal';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  client: string;
  year: string;
  liveUrl?: string;
  fullDescription: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'FinanceFlow Platform',
    category: 'Web App',
    description: 'Enterprise financial management platform with real-time analytics.',
    image: '/assets/generated/project-1.dim_800x500.png',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    client: 'FinanceFlow Inc.',
    year: '2024',
    liveUrl: '#',
    fullDescription:
      'A comprehensive enterprise financial management platform featuring real-time analytics dashboards, automated reporting, multi-currency support, and role-based access control for teams of all sizes.',
  },
  {
    id: 2,
    title: 'HealthTrack Mobile',
    category: 'Mobile',
    description: 'Cross-platform health monitoring app with AI-powered insights.',
    image: '/assets/generated/project-2.dim_800x500.png',
    tags: ['React Native', 'Python', 'ML'],
    client: 'HealthTrack Ltd.',
    year: '2024',
    liveUrl: '#',
    fullDescription:
      'A cross-platform mobile application for personal health monitoring, featuring AI-powered insights, wearable device integration, personalized recommendations, and HIPAA-compliant data storage.',
  },
  {
    id: 3,
    title: 'CloudOps Dashboard',
    category: 'Cloud',
    description: 'Unified cloud infrastructure management and monitoring tool.',
    image: '/assets/generated/project-3.dim_800x500.png',
    tags: ['Vue.js', 'AWS', 'Terraform'],
    client: 'CloudOps Systems',
    year: '2023',
    liveUrl: '#',
    fullDescription:
      'A unified cloud infrastructure management dashboard providing real-time monitoring, cost optimization recommendations, automated scaling policies, and multi-cloud support across AWS, GCP, and Azure.',
  },
  {
    id: 4,
    title: 'SecureVault',
    category: 'Security',
    description: 'Enterprise-grade password and secrets management solution.',
    image: '/assets/generated/project-4.dim_800x500.png',
    tags: ['Rust', 'Zero-Knowledge', 'E2E'],
    client: 'SecureVault Corp.',
    year: '2023',
    liveUrl: '#',
    fullDescription:
      'An enterprise-grade secrets management platform built with zero-knowledge architecture, end-to-end encryption, hardware security key support, and comprehensive audit logging for compliance requirements.',
  },
  {
    id: 5,
    title: 'DataPulse Analytics',
    category: 'Data',
    description: 'Real-time data pipeline and visualization platform.',
    image: '/assets/generated/project-5.dim_800x500.png',
    tags: ['Python', 'Kafka', 'Grafana'],
    client: 'DataPulse Analytics',
    year: '2023',
    liveUrl: '#',
    fullDescription:
      'A high-throughput real-time data pipeline and visualization platform capable of processing millions of events per second, with customizable dashboards, alerting, and ML-powered anomaly detection.',
  },
  {
    id: 6,
    title: 'NeuralCommerce',
    category: 'AI',
    description: 'AI-powered e-commerce personalization and recommendation engine.',
    image: '/assets/generated/project-6.dim_800x500.png',
    tags: ['Python', 'TensorFlow', 'FastAPI'],
    client: 'NeuralCommerce',
    year: '2024',
    liveUrl: '#',
    fullDescription:
      'An AI-powered e-commerce personalization engine delivering real-time product recommendations, dynamic pricing optimization, customer segmentation, and A/B testing infrastructure at scale.',
  },
];

const categories = ['All', 'Web App', 'Mobile', 'Cloud', 'Security', 'Data', 'AI'];

export default function Projects() {
  const sectionRef = useScrollReveal();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" ref={sectionRef} className="py-28 lg:py-36 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] orb orb-accent opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="eyebrow mb-4 reveal">Our Work</p>
          <h2 className="font-syne font-black text-4xl lg:text-5xl xl:text-6xl text-white tracking-tighter mb-5 reveal delay-100">
            Projects That{' '}
            <span className="gradient-text">Inspire</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/50 text-lg leading-relaxed reveal delay-200">
            A selection of our most impactful work across industries and platforms.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 reveal delay-300">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-accent text-white shadow-accent-sm'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/8'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project, i) => (
            <div
              key={project.id}
              className="reveal glass-card rounded-2xl overflow-hidden group cursor-pointer"
              style={{ transitionDelay: `${i * 90}ms` }}
              onClick={() => setSelectedProject(project)}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[16/10]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold shadow-accent-md transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 ease-out">
                    <Eye size={16} />
                    View Details
                  </div>
                </div>
                {/* Category badge */}
                <div className="absolute top-3 left-3">
                  <span className="tag-accent text-xs">{project.category}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-syne font-bold text-white text-lg mb-2 tracking-tight">
                  {project.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map(tag => (
                    <span key={tag} className="tag-accent text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
