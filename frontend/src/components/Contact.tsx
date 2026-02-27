import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Mail, Phone, MapPin, Send, CheckCircle, Loader2 } from 'lucide-react';
import { SiLinkedin, SiX, SiInstagram, SiGithub } from 'react-icons/si';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'hello@vtechsolutions.io' },
  { icon: Phone, label: 'Phone', value: '+1 (555) 234-5678' },
  { icon: MapPin, label: 'Location', value: 'San Francisco, CA' },
];

const socials = [
  { icon: SiLinkedin, label: 'LinkedIn', href: '#' },
  { icon: SiX, label: 'Twitter / X', href: '#' },
  { icon: SiInstagram, label: 'Instagram', href: '#' },
  { icon: SiGithub, label: 'GitHub', href: '#' },
];

export default function Contact() {
  const sectionRef = useScrollReveal();
  const [form, setForm] = useState<FormData>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email';
    if (!form.subject.trim()) newErrors.subject = 'Subject is required';
    if (!form.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSuccess(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="py-28 lg:py-36 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] orb orb-accent opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="eyebrow mb-4 reveal">Get In Touch</p>
          <h2 className="font-syne font-black text-4xl lg:text-5xl xl:text-6xl text-white tracking-tighter mb-5 reveal delay-100">
            Let's Build{' '}
            <span className="gradient-text">Together</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/50 text-lg leading-relaxed reveal delay-200">
            Have a project in mind? We'd love to hear about it. Send us a message
            and we'll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Left: Contact info */}
          <div className="lg:col-span-2 space-y-6 reveal delay-100">
            {/* Info cards */}
            {contactInfo.map(item => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="glass-card rounded-2xl p-5 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-white text-sm font-medium">{item.value}</p>
                  </div>
                </div>
              );
            })}

            {/* Social links */}
            <div className="glass-card rounded-2xl p-5">
              <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-4">
                Follow Us
              </p>
              <div className="flex gap-3">
                {socials.map(s => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-accent/20 hover:border-accent/30 transition-all duration-200"
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3 reveal delay-200">
            {success ? (
              <div className="glass-card rounded-2xl p-10 flex flex-col items-center justify-center text-center h-full min-h-[400px] animate-scale-in">
                <div className="w-16 h-16 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center mb-5 animate-pulse-glow">
                  <CheckCircle size={28} className="text-accent" />
                </div>
                <h3 className="font-syne font-bold text-2xl text-white mb-3">Message Sent!</h3>
                <p className="text-white/50 mb-6 max-w-sm">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="btn-outline-accent px-6 py-2.5 rounded-xl text-sm font-semibold"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card rounded-2xl p-7 lg:p-8 space-y-5"
                noValidate
              >
                {/* Name + Email row */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-white/60 text-sm font-medium mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={`input-glass w-full px-4 py-3 rounded-xl text-sm ${
                        errors.name ? 'border-red-500/60' : ''
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm font-medium mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      className={`input-glass w-full px-4 py-3 rounded-xl text-sm ${
                        errors.email ? 'border-red-500/60' : ''
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-white/60 text-sm font-medium mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Project inquiry"
                    className={`input-glass w-full px-4 py-3 rounded-xl text-sm ${
                      errors.subject ? 'border-red-500/60' : ''
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-red-400 text-xs mt-1.5">{errors.subject}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-white/60 text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    rows={5}
                    className={`input-glass w-full px-4 py-3 rounded-xl text-sm resize-none ${
                      errors.message ? 'border-red-500/60' : ''
                    }`}
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-1.5">{errors.message}</p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-accent w-full py-3.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
