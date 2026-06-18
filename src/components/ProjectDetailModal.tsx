import { Project } from '../types';
import { X, CheckCircle, Cpu, Calendar, TrendingUp } from 'lucide-react';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  colors: {
    bg: string;
    primary: string;
    primaryBg: string;
    secondaryBg: string;
    textColor: string;
    mutedText: string;
    borderColor: string;
    accentColor: string;
    accentBg: string;
    buttonText: string;
    accentText: string;
    gradient: string;
    rawBg: string;
  };
}

export default function ProjectDetailModal({ project, onClose, colors }: ProjectDetailModalProps) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 md:p-10 animate-fadeIn" id="case-study-modal-portal">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-neutral-950/80 backdrop-blur-md transition-opacity cursor-pointer" 
        onClick={onClose} 
      />

      {/* Modal Card container */}
      <div className="relative bg-white text-neutral-900 rounded-3xl max-w-4xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-neutral-200 z-10 flex flex-col scrollbar-thin">
        
        {/* Sticky detail header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-neutral-100 flex items-center justify-between z-20">
          <div>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-widest uppercase font-bold ${colors.accentBg} ${colors.accentText}`}>
              {project.category}
            </span>
            <h3 className="text-lg md:text-xl font-bold tracking-tight text-neutral-950 mt-1">{project.title}</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 rounded-full transition-all cursor-pointer"
            id="close-modal-button"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal content body */}
        <div className="p-6 md:p-8 space-y-8 text-left">
          
          {/* Intro Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start border-b pb-6">
            <div className="md:col-span-8 space-y-2">
              <h4 className="text-xs uppercase font-mono tracking-wider font-bold text-neutral-400">Client Partner · {project.client}</h4>
              <p className="text-xl md:text-2xl font-black italic tracking-tight font-serif text-neutral-900 leading-tight">
                "{project.tagline}"
              </p>
              <p className="text-sm md:text-base leading-relaxed text-neutral-650 pt-1">
                {project.summary}
              </p>
            </div>

            {/* Side brief container */}
            <div className="md:col-span-4 bg-neutral-50 p-4 rounded-2xl space-y-4 text-xs">
              <div className="space-y-1">
                <p className="font-mono text-neutral-400 uppercase tracking-widest">Sourced Tools</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tools.map(tool => (
                    <span key={tool} className="py-1 px-2.5 bg-white border border-neutral-200 rounded text-neutral-700 font-medium font-mono text-[9px]">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <p className="font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5" /> Project Category
                </p>
                <p className="font-bold text-neutral-800 text-[11px] uppercase tracking-wider">{project.category}</p>
              </div>
            </div>
          </div>

          {/* Deep Challenge vs Solution section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3 p-5 rounded-2xl bg-[#FFF9F9] border border-red-50/50">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-red-650 flex items-center gap-1.5">
                <span className="w-2 h-2 bg-red-400 rounded-full" /> The Core Challenge & Friction
              </h4>
              <p className="text-xs md:text-sm leading-relaxed text-neutral-700">
                {project.challenge}
              </p>
            </div>

            <div className="space-y-3 p-5 rounded-2xl bg-[#F6FDF9] border border-green-50/50">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-green-700 flex items-center gap-1.5">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" /> The Design Resolution
              </h4>
              <p className="text-xs md:text-sm leading-relaxed text-neutral-700">
                {project.solution}
              </p>
            </div>
          </div>

          {/* ROI and Commercial Impact metrics */}
          <div className="bg-neutral-900 text-white p-6 md:p-8 rounded-3xl space-y-4">
            <h4 className="text-xs font-mono tracking-widest text-[#E6F4EE]/60 uppercase flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-400" /> Commercial ROI & Conversion Outcomes
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              {project.impactMetrics.map((met, idx) => (
                <div key={idx} className="p-4 bg-neutral-850 rounded-xl border border-neutral-800 flex flex-col justify-center items-center">
                  <span className="text-white text-base md:text-lg font-black tracking-tight flex items-center gap-1.5 text-center leading-relaxed">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    {met}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed step-by-step design pathways */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono tracking-widest text-neutral-400 uppercase flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> Editorial Process Outline
            </h4>
            
            <div className="space-y-4">
              {project.process.map((step, index) => (
                <div key={index} className="flex gap-4 items-start p-4 border border-neutral-100 rounded-xl hover:bg-neutral-50 transition-all">
                  <div className={`w-8 h-8 rounded-lg ${colors.accentBg} ${colors.accentText} flex items-center justify-center font-mono font-bold text-xs shrink-0`}>
                    0{index + 1}
                  </div>
                  <div className="text-xs md:text-sm">
                    <h5 className="font-bold text-neutral-900 uppercase tracking-tight">{step.phase}</h5>
                    <p className="text-neutral-550 mt-1 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal footer client engagement */}
        <div className="p-6 bg-neutral-50 border-t border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-neutral-550 leading-relaxed max-w-sm text-left">
            This outcome proves how design structural alignment generates exponential financial value. Let's solve your product challenges together.
          </p>
          <button 
            onClick={onClose}
            className={`py-2 px-6 rounded-lg font-medium text-xs shadow-xs transition-all uppercase tracking-wider ${colors.primaryBg} ${colors.buttonText} cursor-pointer`}
          >
            Close Case Study
          </button>
        </div>
      </div>
    </div>
  );
}
