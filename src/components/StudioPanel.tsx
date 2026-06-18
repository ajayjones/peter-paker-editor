import React, { useState } from 'react';
import { 
  CustomizeSettings, Specialization, TargetAudience, ThemeColorway, FontStyle, ClientInquiry, LayoutDesign, ScrollType 
} from '../types';
import { 
  Sliders, Settings, Mail, BadgeDollarSign, MapPin, Layers, 
  Trash2, Sparkles, CheckCircle2, User, HelpCircle, Eye, EyeOff
} from 'lucide-react';
import { formatLabel } from '../data';

interface StudioPanelProps {
  settings: CustomizeSettings;
  onChangeSettings: (newSettings: CustomizeSettings) => void;
  inquiries: ClientInquiry[];
  onMarkInquiryRead: (id: string) => void;
  onDeleteInquiry: (id: string) => void;
  onClearAllInquiries: () => void;
  committedTheme: { colorway: ThemeColorway; fontStyle: FontStyle };
  onApplyTheme: () => void;
  onRevertTheme: () => void;
  onClose?: () => void;
}

export default function StudioPanel({
  settings,
  onChangeSettings,
  inquiries,
  onMarkInquiryRead,
  onDeleteInquiry,
  onClearAllInquiries,
  committedTheme,
  onApplyTheme,
  onRevertTheme,
  onClose
}: StudioPanelProps) {
  const [activeTab, setActiveTab] = useState<'build' | 'inbox'>('build');
  const [showHelp, setShowHelp] = useState<boolean>(false);

  // Update a single setting field
  const updateSetting = (key: keyof CustomizeSettings, value: any) => {
    onChangeSettings({
      ...settings,
      [key]: value
    });
  };

  const handleSpecializationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const spec = e.target.value as Specialization;
    let title = settings.designerTitle;
    
    // Auto align developer title for ease
    if (spec === 'UI_UX') title = 'Principal UI/UX Designer';
    if (spec === 'WEB_DESIGN') title = 'Elite Web Architect & Designer';
    if (spec === 'GRAPHIC_DESIGN') title = 'Creative Director & Graphic Specialist';
    if (spec === 'LOGO_BRAND') title = 'Brand Strategist & Identity Designer';
    if (spec === 'INTERIOR_DESIGN') title = 'Commercial Spatial Consultant';

    onChangeSettings({
      ...settings,
      specialization: spec,
      designerTitle: title
    });
  };

  const unreadCount = inquiries.filter(i => !i.isRead).length;

  return (
    <div className="w-full lg:w-[400px] bg-neutral-900 text-white flex flex-col h-full border-r border-neutral-850 shadow-2xl relative" id="studio-configuration">
      {/* Designer Studio Header */}
      <div className="p-6 border-b border-neutral-800 flex items-center justify-between bg-neutral-950">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center font-bold text-black shadow-xs">
            P
          </div>
          <div>
            <h1 className="text-md font-bold uppercase tracking-widest text-white leading-none">Studio</h1>
            <p className="text-[10px] font-mono text-neutral-400 mt-1">FREELANCE PORTFOLIO ENGINE</p>
          </div>
        </div>
        
        <div className="flex items-center gap-1.5">
          <button 
            onClick={() => setShowHelp(!showHelp)} 
            className="p-1 px-1.5 bg-neutral-850 hover:bg-neutral-800 rounded text-neutral-400 hover:text-white transition-all text-xs flex items-center gap-1"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{showHelp ? 'Hide Info' : 'Help'}</span>
          </button>
          
          {onClose && (
            <button
              onClick={onClose}
              className="p-1 px-2.5 bg-teal-500 hover:bg-teal-400 text-neutral-950 font-bold rounded text-xs transition-all flex items-center justify-center gap-1"
              title="Close Workspace"
            >
              <span>✕</span>
              <span className="hidden sm:inline text-[10px]">Close</span>
            </button>
          )}
        </div>
      </div>

      {/* Primary Studio Tabs */}
      <div className="flex bg-neutral-950 border-b border-neutral-850 px-2 pt-1 font-mono text-xs">
        <button
          onClick={() => setActiveTab('build')}
          className={`flex-1 py-3 text-center border-b-2 font-semibold flex items-center justify-center gap-1.5 transition-all ${
            activeTab === 'build' 
              ? 'border-teal-500 text-white bg-neutral-900 rounded-t' 
              : 'border-transparent text-neutral-400 hover:text-white'
          }`}
        >
          <Settings className="w-3.5 h-3.5" />
          <span>⚙️ CUSTOMIZER</span>
        </button>
        <button
          onClick={() => setActiveTab('inbox')}
          className={`flex-1 py-3 text-center border-b-2 font-semibold flex items-center justify-center gap-1.5 transition-all relative ${
            activeTab === 'inbox' 
              ? 'border-teal-500 text-white bg-neutral-900 rounded-t' 
              : 'border-transparent text-neutral-400 hover:text-white'
          }`}
        >
          <Mail className="w-3.5 h-3.5" />
          <span>📥 LEADS INBOX</span>
          {unreadCount > 0 && (
            <span className="absolute right-4 top-2.5 bg-rose-500 text-neutral-950 font-sans font-bold text-[9px] px-1.5 py-0.5 rounded-full flex items-center justify-center animate-bounce">
              {unreadCount}
            </span>
          )}
        </button>
      </div>

      {/* HELP PANEL */}
      {showHelp && (
        <div className="p-5 bg-teal-950/60 text-teal-100 text-xs leading-relaxed border-b border-teal-900 animate-slideDown">
          <h4 className="font-bold flex items-center gap-1.5 mb-1.5 text-teal-400 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" /> Why this Customizer?
          </h4>
          <p className="text-teal-200">
            Freelance designers target the whole spectrum of industries. This studio allows you to examine 
            how your copywriting, project descriptions, skills list, and testimonials should adjust when 
            shifting between specialized markets. Try toggling **UI/UX** with **Startups** to view modern high-traction focus copy, 
            or **Graphic Design** with **Local Businesses** to see beautiful print-ready physical collateral conversion layouts!
          </p>
        </div>
      )}

      {/* BUILD TAB */}
      {activeTab === 'build' && (
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
          
          {/* 1. Track Selection Group */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold tracking-widest text-[#E6F4EE]/60 uppercase flex items-center gap-1.5">
              <span>●</span> 01. CORE POSITIONING
            </h3>

            {/* Specialization Selection */}
            <div className="space-y-1.5">
              <label htmlFor="specialization-select" className="text-xs font-bold text-neutral-350 flex justify-between">
                <span>Core Design Specialty</span>
                <span className="text-[10px] font-mono text-teal-400 bg-teal-950 px-1.5 py-0.5 rounded">Active Presets</span>
              </label>
              <select
                id="specialization-select"
                value={settings.specialization}
                onChange={handleSpecializationChange}
                className="w-full bg-neutral-850 border border-neutral-750 rounded-lg py-2 px-3 text-xs text-white focus:outline-none focus:border-teal-500 transition-all cursor-pointer"
              >
                <option value="UI_UX">UI/UX Design & Systems</option>
                <option value="WEB_DESIGN">Web Design & CRO layouts</option>
                <option value="GRAPHIC_DESIGN">Graphic & Editorial Design</option>
                <option value="LOGO_BRAND">Logo & Visual Identity System</option>
                <option value="INTERIOR_DESIGN">Commercial Interior & Spatial Planning</option>
              </select>
            </div>

            {/* Target Audience vertical */}
            <div className="space-y-1.5">
              <label htmlFor="audience-select" className="text-xs font-bold text-neutral-350">Target Client Market</label>
              <select
                id="audience-select"
                value={settings.targetAudience}
                onChange={(e) => updateSetting('targetAudience', e.target.value as TargetAudience)}
                className="w-full bg-neutral-850 border border-neutral-750 rounded-lg py-2 px-3 text-xs text-white focus:outline-none focus:border-teal-500 transition-all cursor-pointer"
              >
                <option value="STARTUPS">High-growth Startups (Conversion & MVPs)</option>
                <option value="LOCAL_COMPANIES">Local Businesses (Community & Booking Conversion)</option>
                <option value="ENTERPRISES">Scaling Corporate/Enterprises (Longevity & Design Systems)</option>
                <option value="INTERNATIONAL">International Brands (Globalization & High Aesthetics)</option>
              </select>
            </div>
          </div>

          <hr className="border-neutral-800" />

          {/* 2. Style & Canvas Controls */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold tracking-widest text-[#E6F4EE]/60 uppercase flex items-center gap-1.5">
              <span>●</span> 02. STYLE & BRANDING
            </h3>

            {/* Colors Swatches */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-neutral-350 flex items-center justify-between">
                <span>Brand Accent Colorway</span>
                {settings.themeColorway !== committedTheme.colorway && (
                  <span className="text-[9px] font-mono text-teal-400 bg-teal-950 px-2 py-0.5 rounded border border-teal-900 animate-pulse">
                    Previewing Draft
                  </span>
                )}
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'noir', color: 'bg-neutral-800 border-neutral-600', name: 'Ink Black' },
                  { id: 'mint', color: 'bg-[#10B981] border-[#A7F3D0]', name: 'Mint' },
                  { id: 'terracotta', color: 'bg-[#EA580C] border-[#FED7AA]', name: 'Terracotta' },
                  { id: 'indigo', color: 'bg-[#4F46E5] border-[#C7D2FE]', name: 'Indigo' },
                  { id: 'coral', color: 'bg-[#E11D48] border-[#FECDD3]', name: 'Coral Rose' },
                  { id: 'sage', color: 'bg-[#5F7061] border-[#D1D8CE]', name: 'Sage' },
                  { id: 'forest', color: 'bg-[#1A331E] border-[#CCD9CD]', name: 'Forest' },
                  { id: 'ocean', color: 'bg-[#005792] border-[#C1D2DB]', name: 'Ocean' },
                  { id: 'lavender', color: 'bg-[#7C3AED] border-[#DECBEF]', name: 'Lavender' },
                  { id: 'crimson', color: 'bg-[#900C3F] border-[#EBCCCC]', name: 'Crimson' },
                  { id: 'sunset', color: 'bg-[#D97706] border-[#F59E0B]', name: 'Sunset' }
                ].map(swatch => (
                  <button
                    key={swatch.id}
                    title={swatch.name}
                    id={`theme-color-${swatch.id}`}
                    onClick={() => updateSetting('themeColorway', swatch.id as ThemeColorway)}
                    className={`w-9 h-9 flex items-center justify-center rounded-lg border-2 transition-all ${swatch.color} ${
                      settings.themeColorway === swatch.id 
                        ? 'ring-2 ring-teal-500 scale-110 shadow-lg' 
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    {settings.themeColorway === swatch.id ? (
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    ) : (
                      <span className="text-[8px] font-bold text-white/45 hidden hover:inline font-mono">
                        {swatch.id.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Typography Grid Option */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#E6F4EE]/60 flex items-center justify-between">
                <span>Typography Vibe</span>
                {settings.fontStyle !== committedTheme.fontStyle && (
                  <span className="text-[9px] font-mono text-teal-400 bg-teal-950 px-2 py-0.5 rounded border border-teal-900 animate-pulse">
                    Previewing Draft
                  </span>
                )}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'modern', name: 'Space Tech', desc: 'Space Grotesk' },
                  { id: 'editorial', name: 'Editorial', desc: 'Playfair Serif' },
                  { id: 'nordic', name: 'Nordic Clean', desc: 'Outfit Sans' },
                  { id: 'retro_journal', name: 'Retro Journal', desc: 'Cormorant Serif' },
                  { id: 'futuristic_syne', name: 'Futurism Syne', desc: 'Syne Display' },
                  { id: 'technical_mono', name: 'Technical Mono', desc: 'JetBrains Code' }
                ].map(font => (
                  <button
                    key={font.id}
                    id={`font-style-${font.id}`}
                    onClick={() => updateSetting('fontStyle', font.id as FontStyle)}
                    className={`p-2 rounded-lg border text-left transition-all ${
                      settings.fontStyle === font.id 
                        ? 'border-teal-500 bg-neutral-850 text-white' 
                        : 'border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-700'
                    }`}
                  >
                    <p className="text-[11px] font-bold tracking-tight">{font.name}</p>
                    <p className="text-[9px] font-mono text-neutral-500 mt-0.5">{font.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Theme Visualizer Quick Controller Panel */}
            {(settings.themeColorway !== committedTheme.colorway || settings.fontStyle !== committedTheme.fontStyle) && (
              <div className="mt-4 p-4 bg-teal-950/40 rounded-xl border border-teal-500/20 text-left space-y-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-teal-400">
                    Live Theme Visualizer
                  </span>
                </div>
                <p className="text-[11px] text-neutral-300 leading-normal">
                  These colors and fonts are currently rendering as a transient <strong>Draft Preview</strong>. Apply them permanently to save on-device or discard changes.
                </p>
                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-center">
                  <button
                    onClick={onRevertTheme}
                    className="py-2 bg-neutral-850 hover:bg-neutral-800 hover:text-white border border-neutral-700 rounded-lg font-bold transition-all"
                  >
                    Discard &amp; Revert
                  </button>
                  <button
                    onClick={onApplyTheme}
                    className="py-2 bg-teal-500 hover:bg-teal-400 text-neutral-950 rounded-lg font-bold transition-all shadow-md shadow-teal-500/10 flex items-center justify-center gap-1 animate-pulse"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Apply Theme
                  </button>
                </div>
              </div>
            )}
          </div>

          <hr className="border-neutral-800" />

          {/* New Section: PRESENTATION LAYOUT & SCROLLING */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold tracking-widest text-[#E6F4EE]/60 uppercase flex items-center gap-1.5">
              <span>●</span> 2.1 LAYOUT & SCROLL EXPERIENCE
            </h3>

            {/* Layout Design Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#E6F4EE]/60 flex items-center justify-between">
                <span>Select Layout Composition</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'GRID_BENTO', name: 'Bento Grid', desc: 'Symmetrical grids' },
                  { id: 'MINIMAL_STORY', name: 'Editorial Story', desc: 'Spacious & clean' },
                  { id: 'SPLIT_MINIMAL', name: 'Split Screen', desc: 'Half-half grid structure' },
                  { id: 'CREATIVE_SKEW', name: 'Avant-garde Skew', desc: 'Playful structural angles' },
                  { id: 'TALL_COLUMNS', name: 'Pillar Columns', desc: 'Modular vertical sheets' }
                ].map(layout => (
                  <button
                    key={layout.id}
                    onClick={() => updateSetting('layoutDesign', layout.id as LayoutDesign)}
                    className={`p-2 rounded-lg border text-left transition-all ${
                      settings.layoutDesign === layout.id 
                        ? 'border-teal-400 bg-neutral-850 text-white' 
                        : 'border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-700'
                    }`}
                  >
                    <p className="text-[11px] font-bold tracking-tight">{layout.name}</p>
                    <p className="text-[9px] font-mono text-neutral-500 mt-0.5">{layout.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Scroll Experience Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#E6F4EE]/60 flex items-center justify-between">
                <span>Core Scroll Experience</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'SMOOTH', name: 'Continuous Fluid', desc: 'Natural soft scroll' },
                  { id: 'SNAP_SECTIONS', name: 'Section Snapping', desc: 'Page-by-page snaps' },
                  { id: 'HORIZONTAL_PANELS', name: 'Side Scroller', desc: 'Horizontal slide flow' },
                  { id: 'CARDS_STACK', name: 'Stacking Layers', desc: 'Cards mount on scroll' }
                ].map(scroll => (
                  <button
                    key={scroll.id}
                    onClick={() => updateSetting('scrollType', scroll.id as ScrollType)}
                    className={`p-2 rounded-lg border text-left transition-all ${
                      settings.scrollType === scroll.id 
                        ? 'border-teal-400 bg-neutral-850 text-white' 
                        : 'border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-700'
                    }`}
                  >
                    <p className="text-[11px] font-bold tracking-tight">{scroll.name}</p>
                    <p className="text-[9px] font-mono text-[#E6F4EE]/40 mt-0.5">{scroll.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <hr className="border-neutral-800" />

          {/* 3. Designer Profile Details */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold tracking-widest text-[#E6F4EE]/60 uppercase flex items-center gap-1.5">
              <span>●</span> 03. PROFILE DETAILS
            </h3>

            {/* Profile fields */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="designer-name" className="text-[11px] font-semibold text-neutral-450 uppercase">Designer Name</label>
                  <input
                    id="designer-name"
                    type="text"
                    value={settings.designerName}
                    onChange={(e) => updateSetting('designerName', e.target.value)}
                    className="w-full bg-neutral-850 border border-neutral-750 rounded-md py-1.5 px-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="designer-location" className="text-[11px] font-semibold text-neutral-450 uppercase">Base Location</label>
                  <input
                    id="designer-location"
                    type="text"
                    value={settings.location}
                    onChange={(e) => updateSetting('location', e.target.value)}
                    className="w-full bg-neutral-850 border border-neutral-750 rounded-md py-1.5 px-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="designer-title" className="text-[11px] font-semibold text-neutral-450 uppercase">Professional Title Tag</label>
                <input
                  id="designer-title"
                  type="text"
                  value={settings.designerTitle}
                  onChange={(e) => updateSetting('designerTitle', e.target.value)}
                  className="w-full bg-neutral-850 border border-neutral-750 rounded-md py-1.5 px-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="experience-years" className="text-[11px] font-semibold text-neutral-450 uppercase">Years Experience</label>
                  <input
                    id="experience-years"
                    type="number"
                    min={1}
                    max={40}
                    value={settings.experienceYears}
                    onChange={(e) => updateSetting('experienceYears', parseInt(e.target.value) || 5)}
                    className="w-full bg-neutral-850 border border-neutral-750 rounded-md py-1.5 px-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="hourly-rate" className="text-[11px] font-semibold text-neutral-450 uppercase">Starting Price / Rate</label>
                  <input
                    id="hourly-rate"
                    type="text"
                    value={settings.hourlyRate}
                    onChange={(e) => updateSetting('hourlyRate', e.target.value)}
                    className="w-full bg-neutral-850 border border-neutral-750 rounded-md py-1.5 px-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="contact-email" className="text-[11px] font-semibold text-neutral-450 uppercase">Contact Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    value={settings.email}
                    onChange={(e) => updateSetting('email', e.target.value)}
                    className="w-full bg-neutral-850 border border-neutral-750 rounded-md py-1.5 px-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="contact-phone" className="text-[11px] font-semibold text-neutral-450 uppercase">Contact Phone</label>
                  <input
                    id="contact-phone"
                    type="text"
                    value={settings.phone}
                    onChange={(e) => updateSetting('phone', e.target.value)}
                    className="w-full bg-neutral-850 border border-neutral-750 rounded-md py-1.5 px-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <hr className="border-neutral-800" />

          {/* 4. Display Toggles */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold tracking-widest text-[#E6F4EE]/60 uppercase flex items-center gap-1.5">
              <span>●</span> 04. PAGE TOGGLES
            </h3>

            <div className="flex flex-col gap-3 bg-neutral-950 p-4 rounded-xl border border-neutral-850">
              <label className="flex items-center justify-between cursor-pointer group">
                <div className="text-xs space-y-0.5">
                  <p className="font-semibold text-white group-hover:text-teal-400 transition-all">Show Value-Pricing Guide</p>
                  <p className="text-[10px] text-neutral-400">Present standard deliverables &starting prices</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.showPricing}
                  onChange={(e) => updateSetting('showPricing', e.target.checked)}
                  className="rounded text-teal-500 focus:ring-0 w-4 h-4 bg-neutral-800 border-neutral-700 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer group border-t border-neutral-850 pt-3">
                <div className="text-xs space-y-0.5">
                  <p className="font-semibold text-white group-hover:text-teal-400 transition-all">Show Integrated Client Scheduler</p>
                  <p className="text-[10px] text-neutral-400">Enables dynamic fast budget/project inquiry selectors</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.showScheduler}
                  onChange={(e) => updateSetting('showScheduler', e.target.checked)}
                  className="rounded text-teal-500 focus:ring-0 w-4 h-4 bg-neutral-800 border-neutral-700 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer group border-t border-neutral-850 pt-3">
                <div className="text-xs space-y-0.5">
                  <p className="font-semibold text-white group-hover:text-teal-400 transition-all">Compact Layout Strategy</p>
                  <p className="text-[10px] text-neutral-400">Reduce negative space borders for quick reading</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.isCompactMode}
                  onChange={(e) => updateSetting('isCompactMode', e.target.checked)}
                  className="rounded text-teal-500 focus:ring-0 w-4 h-4 bg-neutral-800 border-neutral-700 cursor-pointer"
                />
              </label>
            </div>
          </div>
        </div>
      )}

      {/* INBOX TAB */}
      {activeTab === 'inbox' && (
        <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin">
          <div className="flex justify-between items-center bg-neutral-950 p-3 rounded-lg border border-neutral-800">
            <span className="text-[10px] font-mono text-neutral-400">LOCAL CONTACT SYSTEM INBOX</span>
            {inquiries.length > 0 && (
              <button 
                onClick={onClearAllInquiries} 
                className="text-[10px] font-mono bg-rose-950/40 text-rose-450 hover:bg-rose-900 border border-rose-800 px-2 py-0.5 rounded cursor-pointer"
              >
                Clear All
              </button>
            )}
          </div>

          {inquiries.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-8 text-neutral-550 border border-neutral-800 border-dashed rounded-xl text-center space-y-3 min-h-[300px]">
              <Mail className="w-10 h-10 stroke-[1] text-neutral-600 animate-pulse" />
              <div>
                <p className="text-xs font-semibold text-neutral-300">No active incoming inquiries yet</p>
                <p className="text-[10px] text-neutral-500 mt-1 max-w-[240px] mx-auto text-center leading-normal">
                  Try submitting the custom client inquiry form at the bottom of the live portfolio website!
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {inquiries.map((inq) => (
                <div 
                  key={inq.id}
                  className={`p-4 rounded-xl border transition-all text-left space-y-2.5 relative flex flex-col justify-between shadow-2xs ${
                    inq.isRead 
                      ? 'bg-neutral-950 border-neutral-850 text-neutral-400' 
                      : 'bg-neutral-850 border-teal-850 text-white left-border-marker'
                  }`}
                  style={!inq.isRead ? { borderLeft: '4px solid #14b8a6' } : {}}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-xs font-bold text-neutral-200 uppercase">{inq.name}</h4>
                      <p className="text-[10px] text-neutral-400 mt-0.5 font-mono">{inq.company || 'Private Project'} · {inq.email}</p>
                    </div>
                    <span className="text-[8px] font-mono text-neutral-500">
                      {inq.timestamp}
                    </span>
                  </div>

                  <div className="p-2 w-full rounded bg-neutral-900/40 border border-neutral-800/40 font-serif italic text-xs leading-normal text-neutral-350">
                    "{inq.message}"
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono pt-1 text-neutral-400">
                    <span className="bg-neutral-900 text-teal-400 px-2 py-0.5 rounded text-[9px] font-bold">
                      {formatLabel(inq.projectType)} (Est: {inq.budget})
                    </span>
                    <div className="flex gap-2">
                      {!inq.isRead && (
                        <button 
                          onClick={() => onMarkInquiryRead(inq.id)} 
                          className="text-teal-400 hover:text-white font-bold transition-all"
                        >
                          Mark Read
                        </button>
                      )}
                      <button 
                        onClick={() => onDeleteInquiry(inq.id)} 
                        className="text-rose-400 hover:text-white transition-all flex items-center gap-0.5"
                      >
                        <Trash2 className="w-3 h-3" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Bottom info banner */}
      <div className="p-4 bg-neutral-950 border-t border-neutral-850 text-center text-[10px] font-mono text-neutral-500">
        ACTIVE SPEC: <span className="text-teal-400 font-bold">{settings.specialization}</span>
      </div>
    </div>
  );
}
