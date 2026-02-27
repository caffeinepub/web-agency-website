import { useEffect, useRef } from 'react';
import { X, ExternalLink, Calendar, User, Tag } from 'lucide-react';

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

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:p-8 backdrop-enter"
      style={{ background: 'oklch(0 0 0 / 0.75)', backdropFilter: 'blur(8px)' }}
    >
      <div
        ref={contentRef}
        className="modal-enter relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[oklch(0.10_0.01_260)] shadow-2xl"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-accent/20 hover:border-accent/30 transition-all duration-200"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Image */}
        <div className="relative aspect-[16/9] overflow-hidden rounded-t-2xl">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.10_0.01_260)] via-transparent to-transparent" />
          <div className="absolute bottom-4 left-6">
            <span className="tag-accent">{project.category}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 lg:p-8">
          <h2 className="font-syne font-black text-2xl lg:text-3xl text-white tracking-tight mb-3">
            {project.title}
          </h2>

          {/* Meta */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <User size={14} className="text-accent" />
              {project.client}
            </div>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <Calendar size={14} className="text-accent" />
              {project.year}
            </div>
          </div>

          {/* Description */}
          <p className="text-white/60 leading-relaxed mb-6">
            {project.fullDescription}
          </p>

          {/* Technologies */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <Tag size={14} className="text-accent" />
              <span className="text-white/70 text-sm font-medium">Technologies</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="tag-accent">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold"
              >
                <ExternalLink size={16} />
                View Live Site
              </a>
            )}
            <button
              onClick={onClose}
              className="btn-outline-accent inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
