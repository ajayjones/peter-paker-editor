import React, { useState } from 'react';
import { 
  CustomizeSettings, Project, ClientInquiry, ThemeColorway 
} from '../types';
import { 
  getPresetCopy, COLORWAY_THEMES, FONT_STYLES, formatLabel 
} from '../data';
import InteractiveShowcase from './InteractiveShowcase';
import ProjectDetailModal from './ProjectDetailModal';
import { 
  ExternalLink, Mail, Phone, MapPin, Sparkles, Send, 
  ArrowUpRight, Clock, Star, BadgeCheck, CheckCircle, Calendar, Briefcase, MessageSquare, Code, User
} from 'lucide-react';

interface PortfolioViewProps {
  settings: CustomizeSettings;
  onSubmitInquiry: (inquiry: Omit<ClientInquiry, 'id' | 'timestamp' | 'isRead'>) => void;
  isPreviewingTheme: boolean;
  onApplyTheme: () => void;
  onRevertTheme: () => void;
}

export default function PortfolioView({ 
  settings, 
  onSubmitInquiry,
  isPreviewingTheme,
  onApplyTheme,
  onRevertTheme
}: PortfolioViewProps) {
  const colors = COLORWAY_THEMES[settings.themeColorway];
  const preset = getPresetCopy(settings.specialization, settings.targetAudience, settings.designerName);

  // Modal active project state
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // Form interactive states
  const [clientName, setClientName] = useState<string>('');
  const [clientEmail, setClientEmail] = useState<string>('');
  const [clientCompany, setClientCompany] = useState<string>('');
  const [clientProjectType, setClientProjectType] = useState<string>(settings.specialization);
  const [clientBudget, setClientBudget] = useState<string>('$3,000 - $5,000');
  const [clientMessage, setClientMessage] = useState<string>('');
  const [submittedStatus, setSubmittedStatus] = useState<boolean>(false);

  const handleSubmitContactForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail || !clientMessage) return;

    onSubmitInquiry({
      name: clientName,
      email: clientEmail,
      company: clientCompany,
      projectType: clientProjectType,
      budget: clientBudget,
      message: clientMessage
    });

    setSubmittedStatus(true);
    
    // Clear inputs
    setClientName('');
    setClientEmail('');
    setClientCompany('');
    setClientMessage('');

    // Reset status after a brief duration
    setTimeout(() => {
      setSubmittedStatus(false);
    }, 6000);
  };

  // Dynamically set up typography values inside a <style> container
  const fontStylesCss = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Syne:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
    
    #portfolio-canvas-inner h1, 
    #portfolio-canvas-inner h2, 
    #portfolio-canvas-inner h3, 
    #portfolio-canvas-inner h4, 
    #portfolio-canvas-inner .designer-display-font {
      font-family: ${
        settings.fontStyle === 'editorial' 
          ? '"Playfair Display", Georgia, serif' 
          : settings.fontStyle === 'retro_journal'
            ? '"Cormorant Garamond", Georgia, serif'
            : settings.fontStyle === 'futuristic_syne'
              ? '"Syne", sans-serif'
              : settings.fontStyle === 'technical_mono'
                ? '"JetBrains Mono", monospace'
                : settings.fontStyle === 'nordic' 
                  ? '"Outfit", "Inter", sans-serif' 
                  : '"Space Grotesk", "Inter", sans-serif'
      };
    }

    #portfolio-canvas-inner {
      font-family: ${
        settings.fontStyle === 'technical_mono'
          ? '"JetBrains Mono", monospace'
          : settings.fontStyle === 'retro_journal'
            ? '"Cormorant Garamond", serif'
            : settings.fontStyle === 'futuristic_syne'
              ? '"Plus Jakarta Sans", "Inter", sans-serif'
              : '"Inter", system-ui, -apple-system, sans-serif'
      };
    }
  `;

  // Get responsive wrapper class based on selected scroll type
  const getOuterContainerClasses = () => {
    let base = `flex-1 h-screen relative transition-colors duration-500 overflow-y-auto ${colors.bg}`;

    if (settings.scrollType === 'SNAP_SECTIONS') {
      base = `flex-1 h-screen relative transition-colors duration-500 overflow-y-auto snap-y snap-mandatory scroll-smooth ${colors.bg}`;
    } else if (settings.scrollType === 'HORIZONTAL_PANELS') {
      base = `flex-1 h-screen relative transition-colors duration-500 overflow-x-auto whitespace-nowrap overflow-y-hidden flex flex-row items-stretch scroll-smooth ${colors.bg}`;
    } else if (settings.scrollType === 'CARDS_STACK') {
      base = `flex-1 h-screen relative transition-colors duration-500 overflow-y-auto ${colors.bg}`;
    }

    return base;
  };

  const wrapSnap = (children: React.ReactNode, index: number) => {
    if (settings.scrollType === 'SNAP_SECTIONS') {
      return (
        <div key={index} className="snap-start min-h-screen py-16 flex flex-col justify-center border-b border-dashed border-neutral-200/50">
          {children}
        </div>
      );
    }
    if (settings.scrollType === 'HORIZONTAL_PANELS') {
      return (
        <div key={index} className="inline-block align-top h-full w-[85vw] sm:w-[60vw] md:w-[500px] whitespace-normal px-8 py-10 mr-8 border-r border-neutral-200/40 shrink-0">
          <div className="h-full overflow-y-auto pr-2 space-y-6">
            {children}
          </div>
        </div>
      );
    }
    if (settings.scrollType === 'CARDS_STACK') {
      // Slightly offset effect
      return (
        <div key={index} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md rounded-3xl p-6 md:p-8 shadow-xl border border-neutral-100 sticky top-12 hover:top-10 transition-all duration-300 mb-16">
          {children}
        </div>
      );
    }
    return <div key={index} className="py-2">{children}</div>;
  };

  // Render modular blocks
  const renderHeader = () => (
    <header className={`flex items-center justify-between border-b ${colors.borderColor} pb-6`} id="portfolio-header">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full ${colors.primaryBg} flex items-center justify-center text-white font-bold text-base shadow-sm designer-display-font`}>
          {settings.designerName ? settings.designerName.charAt(0) : 'A'}
        </div>
        <div>
          <span className={`text-base font-bold tracking-tight ${colors.textColor} designer-display-font`}>
            {settings.designerName || 'Alex Chen'}
          </span>
          <p className="text-[10px] text-neutral-400 font-mono tracking-wider uppercase mt-0.5">{formatLabel(settings.specialization)}</p>
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-neutral-550 uppercase tracking-widest">
        <a href="#about" className="hover:text-black hover:underline transition-all">About</a>
        <a href="#showcase" className="hover:text-black hover:underline transition-all font-semibold">Sandbox</a>
        <a href="#projects" className="hover:text-black hover:underline transition-all">Case Studies</a>
        {settings.showPricing && <a href="#pricing" className="hover:text-black hover:underline transition-all">Services</a>}
        <a href="#contact" className="hover:text-black hover:underline transition-all">Contact</a>
      </nav>

      <a 
        href="#contact" 
        className={`text-xs font-bold uppercase tracking-widest px-4.5 py-2 border rounded-full ${colors.borderColor} hover:bg-neutral-50 transition-all flex items-center gap-1.5 ${colors.textColor}`}
        id="header-cta"
      >
        <Mail className="w-3.5 h-3.5" />
        <span>Inquire</span>
      </a>
    </header>
  );

  const renderHero = () => (
    <section className="space-y-6 text-left" id="hero-heading-block">
      <div className="flex items-center gap-2">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-widest uppercase font-black ${colors.accentBg} ${colors.accentText}`}>
          <Sparkles className="w-3" /> AVAILABLE FOR RETENTION
        </span>
        <span className="text-[10px] text-neutral-400 font-mono flex items-center gap-1">
          <MapPin className="w-3" /> {settings.location || 'Remote Global'}
        </span>
      </div>

      <h1 className="text-3xl sm:text-5xl md:text-6xl font-black md:font-extrabold tracking-tight leading-none text-neutral-900 max-w-4xl designer-display-font">
        {preset.headline}
      </h1>

      <p className="text-md sm:text-lg leading-relaxed text-neutral-600 max-w-2xl font-light">
        {preset.subheadline}
      </p>

      <div className="flex flex-wrap gap-3.5 pt-4">
        <a 
          href="#contact" 
          className={`py-3.5 px-8 rounded-full font-bold text-xs shadow-md transition-all uppercase tracking-widest border border-transparent ${colors.primaryBg} ${colors.buttonText}`}
          id="hero-primary-button"
        >
          Hire Studio
        </a>
        <a 
          href="#projects" 
          className={`py-3.5 px-8 rounded-full font-semibold text-xs border transition-all uppercase tracking-widest bg-white ${colors.borderColor} hover:bg-neutral-50 text-neutral-800`}
          id="hero-secondary-button"
        >
          Explore Work
        </a>
      </div>
    </section>
  );

  const renderSandbox = () => (
    <section id="showcase" className="space-y-4">
      <div className="flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full ${colors.accentBg} animate-ping`} />
        <h3 className={`text-xs font-mono uppercase tracking-widest font-black ${colors.mutedText}`}>
          01 // Interactive Sandbox Studio
        </h3>
      </div>
      <InteractiveShowcase 
        specialization={settings.specialization} 
        colorway={settings.themeColorway} 
        colors={colors}
      />
    </section>
  );

  const renderAbout = () => (
    <section id="about" className="grid grid-cols-1 md:grid-cols-12 gap-8 py-4 text-left">
      <div className="md:col-span-4 space-y-4">
        <h3 className={`text-xs font-mono uppercase tracking-widest font-black ${colors.mutedText}`}>
          02 // Design Philosophy
        </h3>
        <p className="text-xl font-bold italic font-serif text-neutral-900 tracking-tight leading-snug">
          "Pristine visual balance drives extreme commercial outcomes."
        </p>
        <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-200/50 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-neutral-500 font-mono">Industry Span:</span>
            <span className="font-bold text-neutral-900">{settings.experienceYears}+ Years</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-neutral-500 font-mono">Core Base:</span>
            <span className="font-bold text-neutral-900">Digital / Real-world</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-neutral-500 font-mono">Billing Base:</span>
            <span className="font-bold text-neutral-900">{settings.hourlyRate}</span>
          </div>
        </div>
      </div>

      <div className="md:col-span-8 space-y-6">
        <h4 className="text-xl md:text-2xl font-bold tracking-tight text-neutral-900 designer-display-font">
          Persuading through clarity, visual discipline, and strict focus.
        </h4>
        <p className="text-sm leading-relaxed text-neutral-650">
          {preset.aboutText}
        </p>
        <p className="text-sm leading-relaxed text-neutral-650">
          {preset.valueProp}
        </p>
      </div>
    </section>
  );

  const renderServices = () => (
    <section id="pricing" className="space-y-6 text-left">
      <div className="space-y-2">
        <h3 className={`text-xs font-mono uppercase tracking-widest font-black ${colors.mutedText}`}>
          03 // Creative Retainer Services
        </h3>
        <p className="text-2xl font-black tracking-tight text-neutral-950 uppercase designer-display-font">
          Professional outcomes & deliverables
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {preset.services.map((service) => (
          <div 
            key={service.id} 
            className={`p-6 bg-white border ${colors.borderColor} rounded-2xl flex flex-col justify-between hover:shadow-md transition-all duration-300 relative overflow-hidden group`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <h4 className="text-sm font-bold text-neutral-900 uppercase tracking-tight">{service.title}</h4>
                <span className={`py-1 px-3 rounded-full text-[11px] font-bold ${colors.accentBg} ${colors.accentText}`}>
                  {service.startingPrice}
                </span>
              </div>
              <p className="text-xs text-neutral-550 leading-relaxed">{service.description}</p>
              
              <div className="space-y-2 pt-2">
                <p className="text-[9px] tracking-widest font-mono text-neutral-400 uppercase font-black">DELIVERABLES</p>
                <ul className="grid grid-cols-1 gap-1.5">
                  {service.deliverables.map((del, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-neutral-700">
                      <span className={`w-1.5 h-1.5 rounded-full ${colors.primaryBg}`} />
                      {del}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-neutral-100 pt-4 mt-6 text-xs text-neutral-400">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {service.timeline}
              </span>
              <a href="#contact" className="font-bold text-neutral-900 group-hover:underline text-[11px] uppercase tracking-wider flex items-center gap-0.5">
                Retain Studio <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderProjects = (isTallMode: boolean = false) => (
    <section id="projects" className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <h3 className={`text-xs font-mono uppercase tracking-widest font-black ${colors.mutedText}`}>
            04 // Case Studies &amp; Projects
          </h3>
          <p className="text-2xl font-black tracking-tight text-neutral-950 uppercase designer-display-font">
            Solving visual challenges for starts &amp; businesses
          </p>
        </div>
        <span className="text-[10px] text-neutral-400 font-mono bg-neutral-50 px-3 py-1 border border-neutral-200 rounded">
          CLICK CARD TO EXPAND DEEP CASE FLOW
        </span>
      </div>

      <div className={`grid grid-cols-1 ${isTallMode ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-6`}>
        {preset.projects.map((project) => (
          <div 
            key={project.id}
            onClick={() => setActiveProject(project)}
            className="bg-white border text-left border-neutral-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col group relative"
            id={`project-card-${project.id}`}
          >
            <div className={`p-6 bg-neutral-950 relative overflow-hidden flex items-center justify-center bg-linear-to-b ${colors.gradient} ${isTallMode ? 'min-h-[280px]' : 'min-h-[200px]'}`}>
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
              
              <div className="relative text-center font-mono space-y-2 border border-white/10 p-4 rounded-xl bg-white/5 backdrop-blur-xs">
                <p className="text-white font-bold tracking-widest text-xs uppercase">{project.title}</p>
                <div className="h-0.5 w-16 bg-teal-500/40 rounded mx-auto overflow-hidden">
                  <div className="h-full bg-teal-400 w-2/3" />
                </div>
                <div className="flex gap-1 justify-center">
                  {project.tools.slice(0, 2).map(t => (
                    <span key={t} className="px-1.5 py-0.5 bg-white/10 border border-white/5 rounded text-[8px] text-white">{t}</span>
                  ))}
                </div>
              </div>

              <div className="absolute bottom-3 left-3 bg-teal-950/80 border border-teal-800/40 backdrop-blur-md text-emerald-400 text-[9px] font-mono px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                <Star className="w-3 h-3 fill-emerald-400 text-emerald-400" />
                <span>{project.impactMetrics[0]}</span>
              </div>
            </div>

            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-neutral-400 text-[10px] font-mono">
                  <span className="uppercase font-bold">{project.category}</span>
                  <span>·</span>
                  <span>{project.client}</span>
                </div>
                <h4 className="text-base font-bold tracking-tight text-neutral-900 mt-1 designer-display-font">{project.title}</h4>
                <p className="text-xs text-neutral-500 leading-normal line-clamp-2 mt-1">
                  {project.summary}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-neutral-100 pt-3 text-[10px] font-semibold uppercase tracking-wider text-neutral-600">
                <span>View Full Details</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-neutral-450 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderSkills = () => (
    <section id="skills" className="grid grid-cols-1 md:grid-cols-12 gap-8 py-4 border-t border-neutral-100 text-left">
      <div className="md:col-span-4 space-y-2">
        <h3 className={`text-xs font-mono uppercase tracking-widest font-black ${colors.mutedText}`}>
          05 // Capabilities Strategy
        </h3>
        <p className="text-xl font-bold tracking-tight text-neutral-950 uppercase leading-none designer-display-font">
          Expert Core Skills
        </p>
      </div>

      <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <span className="text-[10px] tracking-widest font-mono text-neutral-450 uppercase font-black">Strategic Capabilities</span>
          <div className="flex flex-wrap gap-2">
            {preset.skills.map((skill) => (
              <span 
                key={skill} 
                className={`py-1 px-3 bg-white border ${colors.borderColor} text-neutral-800 text-xs font-semibold rounded-full flex items-center gap-1`}
              >
                <BadgeCheck className={`w-3.5 h-3.5 ${colors.accentText}`} />
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-[10px] tracking-widest font-mono text-neutral-450 uppercase font-black">Daily Workspace Stack</span>
          <div className="flex flex-wrap gap-2">
            {preset.tools.map((tool) => (
              <span 
                key={tool} 
                className="py-1 px-2.5 bg-neutral-900 text-white text-[11px] font-mono rounded-md flex items-center gap-1"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  const renderTestimonials = () => (
    <section id="testimonials" className="space-y-6 text-left">
      <div className="space-y-2">
        <h3 className={`text-xs font-mono uppercase tracking-widest font-black ${colors.mutedText}`}>
          06 // Client Testimony
        </h3>
        <p className="text-rl font-black tracking-tight text-neutral-950 uppercase designer-display-font">
          Client Validation
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {preset.testimonials.map((test) => (
          <div 
            key={test.id} 
            className="p-6 bg-white border border-neutral-150 rounded-2xl flex flex-col justify-between hover:shadow-sm transition-all duration-300"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star key={star} className="w-3.5 h-3.5 fill-amber-500 stroke-transparent" />
                ))}
              </div>
              <p className="font-serif italic text-xs leading-relaxed text-stone-800">
                "{test.quote}"
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-neutral-100 pt-4 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center font-bold text-neutral-600 uppercase text-xs">
                  {test.clientName.charAt(0)}
                </div>
                <div>
                  <p className="text-[11px] font-bold text-neutral-900 leading-none">{test.clientName}</p>
                  <p className="text-[9px] text-neutral-450 mt-0.5">{test.clientRole}, {test.clientCompany}</p>
                </div>
              </div>

              <span className={`py-0.5 px-2 bg-emerald-50 text-emerald-800 text-[9px] font-bold font-mono rounded border border-emerald-100`}>
                {test.statHighlight}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const renderContactForm = () => (
    <section id="contact" className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-4 text-left">
      <div className="lg:col-span-5 space-y-4">
        <h3 className={`text-xs font-mono uppercase tracking-widest font-black ${colors.mutedText}`}>
          07 // START A COLLABORATION
        </h3>
        <h2 className="text-2xl md:text-3xl font-black tracking-tight text-neutral-900 uppercase leading-none designer-display-font">
          Let's shape your business outcomes.
        </h2>
        <p className="text-xs text-neutral-500 leading-relaxed">
          Select budget range and submit project guidelines. Direct on-device local storage manages inquiry updates dynamically.
        </p>

        <div className="space-y-2 font-mono text-[11px]">
          <div className="flex items-center gap-2 text-neutral-800">
            <Mail className={`w-3.5 h-3.5 ${colors.accentText}`} />
            <span className="font-bold">{settings.email || 'hello@alexchen.com'}</span>
          </div>
          <div className="flex items-center gap-2 text-neutral-800">
            <Phone className={`w-3.5 h-3.5 ${colors.accentText}`} />
            <span>{settings.phone || '+358 40 123 4567'}</span>
          </div>
          <div className="flex items-center gap-2 text-neutral-800">
            <MapPin className={`w-3.5 h-3.5 ${colors.accentText}`} />
            <span>{settings.location || 'Helsinki, Finland'}</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 bg-white p-5 md:p-6 rounded-2xl border border-neutral-200" id="inquiry-form-card">
        {submittedStatus ? (
          <div className="p-8 flex flex-col items-center justify-center text-center space-y-4 min-h-[250px]">
            <CheckCircle className="w-10 h-10 text-emerald-500" />
            <div>
              <p className="text-sm font-bold text-neutral-900">Brief Submitted Successfully!</p>
              <p className="text-xs text-neutral-500 mt-1 max-w-sm">
                Saved on-device coordinates. Check the **Leads Inbox** in the active customizer controls to inspect submissions!
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitContactForm} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-1">
              <div>
                <label htmlFor="client-name" className="text-[9px] font-semibold text-neutral-500 uppercase">Your Name *</label>
                <input
                  id="client-name"
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full text-xs px-3 py-2 border rounded-md"
                />
              </div>
              <div>
                <label htmlFor="client-email" className="text-[9px] font-semibold text-neutral-500 uppercase">Email Address *</label>
                <input
                  id="client-email"
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full text-xs px-3 py-2 border rounded-md"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-1">
              <div>
                <label htmlFor="client-company" className="text-[9px] font-semibold text-neutral-500 uppercase">Company Name</label>
                <input
                  id="client-company"
                  type="text"
                  value={clientCompany}
                  onChange={(e) => setClientCompany(e.target.value)}
                  placeholder="Startup Inc."
                  className="w-full text-xs px-3 py-2 border rounded-md"
                />
              </div>
              <div>
                <label htmlFor="client-budget" className="text-[9px] font-semibold text-neutral-500 uppercase">Est. Budget *</label>
                <select
                  id="client-budget"
                  value={clientBudget}
                  onChange={(e) => setClientBudget(e.target.value)}
                  className="w-full text-xs px-3 py-2 border rounded-md"
                >
                  <option value="<$3,000">&lt; $3,000</option>
                  <option value="$3,000 - $5,000">$3,000 - $5,000</option>
                  <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                  <option value=">$10,000">&gt; $10,000</option>
                </select>
              </div>
            </div>

            {settings.showScheduler && (
              <div className="p-3 bg-neutral-50 rounded-lg border border-dashed text-left">
                <span className="text-[9px] font-bold text-neutral-500 uppercase">Focus Category Focus</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {[
                    { id: 'UI_UX', label: 'UI-UX' },
                    { id: 'WEB_DESIGN', label: 'Web' },
                    { id: 'GRAPHIC_DESIGN', label: 'Graphic' },
                    { id: 'LOGO_BRAND', label: 'Logo' },
                    { id: 'INTERIOR_DESIGN', label: 'Spatial' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setClientProjectType(opt.id)}
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                        clientProjectType === opt.id 
                          ? 'bg-neutral-900 border-neutral-900 text-white' 
                          : 'bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label htmlFor="client-message" className="text-[9px] font-semibold text-neutral-500 uppercase">Brief Requirements Message *</label>
              <textarea
                id="client-message"
                required
                rows={3}
                value={clientMessage}
                onChange={(e) => setClientMessage(e.target.value)}
                placeholder="Describe what value you expect..."
                className="w-full text-xs px-3 py-2 border rounded-md"
              />
            </div>

            <button 
              type="submit" 
              className={`w-full py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer ${colors.primaryBg} ${colors.buttonText}`}
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit inquiry Brief</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );

  const renderFooter = () => (
    <footer className="text-center pt-8 border-t text-[10px] font-mono text-neutral-450 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <p>©2026 {settings.designerName || 'Alex Chen'}. All rights reserved. Precision Canvas Platform.</p>
      <div className="flex justify-center gap-4 text-xs font-semibold uppercase tracking-wider">
        <a href="#about" className="hover:underline">Licensing</a>
        <span>·</span>
        <a href="#projects" className="hover:underline">Ethics Code</a>
      </div>
    </footer>
  );

  // Return list of elements to be laid out or scrolled
  const getModulesList = () => {
    const list = [
      renderHeader(),
      renderHero(),
      renderSandbox(),
      renderAbout(),
      renderSkills(),
    ];

    if (settings.showPricing) {
      list.push(renderServices());
    }

    list.push(renderProjects(settings.layoutDesign === 'TALL_COLUMNS'));
    list.push(renderTestimonials());
    list.push(renderContactForm());
    list.push(renderFooter());

    return list;
  };

  const renderActiveLayoutContent = () => {
    const modules = getModulesList();

    switch (settings.layoutDesign) {
      case 'MINIMAL_STORY': {
        // High vertical negative space timeline format
        return (
          <div className="max-w-2xl mx-auto space-y-24 py-12 px-2 md:px-0" id="layout-minimal-story">
            {modules.map((mod, idx) => (
              <div key={idx} className="relative border-l-2 border-neutral-100 pl-6 md:pl-10 space-y-4 py-2">
                <span className="absolute -left-[5px] top-4 w-2 h-2 rounded-full bg-neutral-400" />
                {wrapSnap(mod, idx)}
              </div>
            ))}
          </div>
        );
      }

      case 'SPLIT_MINIMAL': {
        // Left column: Hero and sandbox (Sticky). Right column: details, feedback, contact
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start py-6" id="layout-split-minimal">
            <div className="lg:col-span-5 lg:sticky lg:top-4 space-y-10">
              {wrapSnap(renderHeader(), 0)}
              {wrapSnap(renderHero(), 1)}
              {wrapSnap(renderSandbox(), 2)}
            </div>
            <div className="lg:col-span-1" />
            <div className="lg:col-span-6 space-y-16">
              {wrapSnap(renderAbout(), 3)}
              {wrapSnap(renderSkills(), 4)}
              {settings.showPricing && wrapSnap(renderServices(), 5)}
              {wrapSnap(renderProjects(false), 6)}
              {wrapSnap(renderTestimonials(), 7)}
              {wrapSnap(renderContactForm(), 8)}
              {wrapSnap(renderFooter(), 9)}
            </div>
          </div>
        );
      }

      case 'CREATIVE_SKEW': {
        // High contrast borders, rotated cards, offset layouts
        return (
          <div className="max-w-4xl mx-auto space-y-20 py-8" id="layout-creative-skew">
            {modules.map((mod, idx) => {
              const rotateClass = idx % 2 === 0 ? 'rotate-1' : '-rotate-1';
              return (
                <div 
                  key={idx} 
                  className={`p-6 md:p-8 bg-white border-2 border-neutral-900 rounded-3xl shadow-lg transition-transform hover:scale-[1.01] duration-300 ${rotateClass}`}
                >
                  {wrapSnap(mod, idx)}
                </div>
              );
            })}
          </div>
        );
      }

      case 'TALL_COLUMNS': {
        // Beautiful high aspect ratio cinematic elements
        return (
          <div className="max-w-5xl mx-auto space-y-16 py-6" id="layout-tall-columns">
            {wrapSnap(renderHeader(), 0)}
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
              <div className="md:col-span-7 flex flex-col justify-center">
                {wrapSnap(renderHero(), 1)}
              </div>
              <div className="md:col-span-5">
                {wrapSnap(renderSandbox(), 2)}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-6">
                {wrapSnap(renderAbout(), 3)}
              </div>
              <div className="md:col-span-6">
                {wrapSnap(renderSkills(), 4)}
              </div>
            </div>

            {settings.showPricing && wrapSnap(renderServices(), 5)}
            {wrapSnap(renderProjects(true), 6)}
            {wrapSnap(renderTestimonials(), 7)}
            {wrapSnap(renderContactForm(), 8)}
            {wrapSnap(renderFooter(), 9)}
          </div>
        );
      }

      case 'GRID_BENTO':
      default: {
        // Classic responsive bento layouts
        return (
          <div className="max-w-5xl mx-auto space-y-12 py-4" id="layout-grid-bento">
            {wrapSnap(renderHeader(), 0)}
            {wrapSnap(renderHero(), 1)}
            {wrapSnap(renderSandbox(), 2)}
            
            {/* Bento block of Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 bg-white/40 p-6 rounded-3xl border border-neutral-100 hover:shadow-sm">
                {renderAbout()}
              </div>
              <div className="bg-white/45 p-6 rounded-3xl border border-neutral-100 hover:shadow-sm">
                {renderSkills()}
              </div>
            </div>

            {settings.showPricing && wrapSnap(renderServices(), 5)}
            {wrapSnap(renderProjects(false), 6)}
            {wrapSnap(renderTestimonials(), 7)}
            {wrapSnap(renderContactForm(), 8)}
            {wrapSnap(renderFooter(), 9)}
          </div>
        );
      }
    }
  };

  return (
    <div className={getOuterContainerClasses()} id="portfolio-live-view">
      {/* Load dynamic Google fonts */}
      <style dangerouslySetInnerHTML={{ __html: fontStylesCss }} />

      {/* Sticky Theme Visualizer Ribbon */}
      {isPreviewingTheme && (
        <div className="sticky top-0 z-50 w-full bg-neutral-900 border-b border-teal-500/30 text-white px-6 py-3.5 shadow-xl backdrop-blur-md bg-opacity-95 flex flex-col md:flex-row md:items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75 animate-duration-1000"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-400"></span>
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-teal-400 font-bold uppercase tracking-widest text-[9px] bg-teal-950 px-2 py-0.5 rounded border border-teal-900 leading-none">
                  Theme Visualizer
                </span>
                <span className="text-[10px] text-neutral-400">Draft Preview Mode</span>
              </div>
              <p className="text-[11px] text-neutral-300 mt-1 font-sans">
                Reviewing <strong className="text-white capitalize font-bold">{settings.themeColorway}</strong> accent tones with <strong className="text-white font-bold">{settings.fontStyle === 'modern' ? 'Space Tech' : settings.fontStyle === 'editorial' ? 'Editorial' : 'Nordic Clean'}</strong> custom typography. This draft layout is unsaved.
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2.5 shrink-0 self-stretch md:self-auto justify-end">
            <button
              onClick={onRevertTheme}
              className="px-3.5 py-1.5 border border-neutral-700 hover:border-neutral-500 rounded-lg font-mono text-[10px] uppercase tracking-wider font-extrabold hover:bg-neutral-800 transition-all text-neutral-300 hover:text-white cursor-pointer"
            >
              Discard &amp; Revert
            </button>
            <button
              onClick={onApplyTheme}
              className="px-4 py-1.5 bg-teal-500 hover:bg-teal-400 text-neutral-950 font-mono text-[10px] uppercase tracking-wider font-extrabold rounded-lg transition-all flex items-center justify-center gap-1 shadow-lg shadow-teal-500/15 animate-pulse cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Apply Permanently
            </button>
          </div>
        </div>
      )}

      {/* Embedded Live Container */}
      <div className={`w-full h-auto ${settings.isCompactMode ? 'p-2' : 'px-4 py-6 md:px-8 md:py-10'}`}>
        {renderActiveLayoutContent()}
      </div>

      {/* Dynamic Modal Case Study portal */}
      <ProjectDetailModal 
        project={activeProject} 
        onClose={() => setActiveProject(null)} 
        colors={colors}
      />
    </div>
  );
}
