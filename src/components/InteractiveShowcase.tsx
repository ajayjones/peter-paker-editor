import { useState } from 'react';
import { Specialization, ThemeColorway } from '../types';
import { 
  Sliders, Layout, Grid, Smartphone, Monitor, Tablet, 
  RotateCcw, Sparkles, Building, Layers, Palette, Eye, Shirt, Image as ImageIcon
} from 'lucide-react';

interface InteractiveShowcaseProps {
  specialization: Specialization;
  colorway: ThemeColorway;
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

export default function InteractiveShowcase({ specialization, colorway, colors }: InteractiveShowcaseProps) {
  // Common states
  const [activeTab, setActiveTab] = useState<string>('interactive');

  // UI/UX Simulator State
  const [borderRadius, setBorderRadius] = useState<'none' | 'md' | 'full'>('md');
  const [layoutMode, setLayoutMode] = useState<'grid' | 'stack'>('grid');
  const [wireframeComponents, setWireframeComponents] = useState<string[]>(['header', 'hero', 'bento', 'features']);
  const [spacing, setSpacing] = useState<'compact' | 'relaxed'>('relaxed');

  // Web Design Simulator State
  const [viewportSize, setViewportSize] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [mockAccent, setMockAccent] = useState<string>('#EA580C');
  const [activePageSection, setActivePageSection] = useState<string>('home');

  // Graphic Design Simulator State
  const [textKern, setTextKern] = useState<'tight' | 'normal' | 'wide'>('normal');
  const [editorialTheme, setEditorialTheme] = useState<'clean' | 'editorial' | 'brutalist'>('clean');
  const [customHeadline, setCustomHeadline] = useState<string>('SENSE & FORM');

  // Logo Simulator State
  const [logoGeometry, setLogoGeometry] = useState<'circle' | 'hexagon' | 'diamond' | 'abstract'>('hexagon');
  const [logoColor, setLogoColor] = useState<string>('#0B4F35');
  const [logoPreviewItem, setLogoPreviewItem] = useState<'card' | 'shirt' | 'sign' | 'app'>('card');
  const [brandInitials, setBrandInitials] = useState<string>('K');

  // Interior Design Simulator State
  const [interiorType, setInteriorType] = useState<'workspace' | 'lounge' | 'cafe'>('workspace');
  const [materialTheme, setMaterialTheme] = useState<'nordic' | 'warm_timber' | 'emerald_marble' | 'brutalist'>('nordic');
  const [acousticBaffles, setAcousticBaffles] = useState<boolean>(true);
  const [biophiliaPlants, setBiophiliaPlants] = useState<boolean>(true);

  // Spacing helper based on border radius
  const getRadiusClass = (mode: typeof borderRadius) => {
    if (mode === 'none') return 'rounded-none';
    if (mode === 'md') return 'rounded-lg';
    return 'rounded-2xl';
  };

  const handleToggleComponent = (comp: string) => {
    if (wireframeComponents.includes(comp)) {
      setWireframeComponents(wireframeComponents.filter(c => c !== comp));
    } else {
      setWireframeComponents([...wireframeComponents, comp]);
    }
  };

  return (
    <div className={`my-8 p-6 md:p-8 rounded-3xl border ${colors.borderColor} transition-all duration-300 bg-white/60 backdrop-blur-xl shadow-xs`} id="interactive-preview">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-150 pb-6 mb-6 gap-4">
        <div>
          <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${colors.accentBg} ${colors.accentText} uppercase tracking-wider mb-2`}>
            Live Prototype
          </span>
          <h3 className="text-xl md:text-2xl font-bold tracking-tight text-neutral-900">
            {specialization === 'UI_UX' && 'UI/UX Low-Fi Layout Sandbox'}
            {specialization === 'WEB_DESIGN' && 'Responsive Viewport Simulator'}
            {specialization === 'GRAPHIC_DESIGN' && 'Editorial Typographic Poster Composer'}
            {specialization === 'LOGO_BRAND' && 'Visual Identity Mark & Mockup Lab'}
            {specialization === 'INTERIOR_DESIGN' && 'Spatial Concept & Moodboard Planner'}
          </h3>
          <p className="text-sm text-neutral-550 mt-1">
            {specialization === 'UI_UX' && 'Test layout wireframe structures, token values, and element roundness directly.'}
            {specialization === 'WEB_DESIGN' && 'Observe high-performance fluid layouts morphing responsively across various devices.'}
            {specialization === 'GRAPHIC_DESIGN' && 'Adjust dynamic typography scales, graphic treatments, and letter-spacing values.'}
            {specialization === 'LOGO_BRAND' && 'Customize a custom brand mark and see it contextualized instantly on lifestyle mockups.'}
            {specialization === 'INTERIOR_DESIGN' && 'Toggle spatial elements, lighting arrays, and finish palettes to construct balanced spaces.'}
          </p>
        </div>
      </div>

      {/* RENDER ACTIVE SANDBOX */}

      {/* 1. UI / UX SANDBOX */}
      {specialization === 'UI_UX' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controllers */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-neutral-850 uppercase tracking-wider flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-neutral-400" /> Corner Roundness
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['none', 'md', 'full'] as const).map(mode => (
                  <button
                    key={mode}
                    onClick={() => setBorderRadius(mode)}
                    className={`py-2 px-3 text-xs border rounded-lg capitalize font-medium transition-all ${
                      borderRadius === mode 
                        ? `${colors.primaryBg} text-white border-transparent` 
                        : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    {mode === 'none' ? 'Sharp' : mode === 'md' ? 'Rounded' : 'Highly Round'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-neutral-850 uppercase tracking-wider flex items-center gap-1.5">
                <Layout className="w-3.5 h-3.5 text-neutral-400" /> Grid Layout
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['grid', 'stack'] as const).map(mode => (
                  <button
                    key={mode}
                    onClick={() => setLayoutMode(mode)}
                    className={`py-2 px-3 text-xs border rounded-lg capitalize font-medium transition-all ${
                      layoutMode === mode 
                        ? `${colors.primaryBg} text-white border-transparent` 
                        : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    {mode === 'grid' ? 'Bento Grid' : 'Vertical Stack'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-neutral-850 uppercase tracking-wider flex items-center gap-1.5">
                <Grid className="w-3.5 h-3.5 text-neutral-400" /> Elements Visibility
              </label>
              <div className="flex flex-wrap gap-2">
                {['header', 'hero', 'bento', 'features', 'cta'].map(comp => {
                  const isChecked = wireframeComponents.includes(comp);
                  return (
                    <button
                      key={comp}
                      onClick={() => handleToggleComponent(comp)}
                      className={`py-1.5 px-3 rounded-lg text-xs font-medium transition-all border flex items-center gap-1.5 ${
                        isChecked 
                          ? `${colors.accentBg} ${colors.accentText} border-[#BBDCD2] hover:bg-teal-100` 
                          : 'bg-neutral-50 border-neutral-100 text-neutral-500 hover:bg-neutral-100'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isChecked ? 'bg-teal-600' : 'bg-neutral-300'}`} />
                      {comp.toUpperCase()}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-neutral-850 uppercase tracking-wider flex items-center gap-1.5">
                Spacing Density
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['compact', 'relaxed'] as const).map(mode => (
                  <button
                    key={mode}
                    onClick={() => setSpacing(mode)}
                    className={`py-2 px-3 text-xs border rounded-lg capitalize font-medium transition-all ${
                      spacing === mode 
                        ? `${colors.primaryBg} text-white border-transparent` 
                        : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    {mode === 'compact' ? 'Compact' : 'Spacious'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Wireframe Preview Canvas */}
          <div className="lg:col-span-8 bg-[#FAF9F7] border border-neutral-200 rounded-2xl p-6 min-h-[400px] flex flex-col justify-between shadow-inner">
            <div className="w-full flex items-center justify-between border-b pb-3 mb-4 text-xs font-mono text-neutral-400">
              <span>DEVICE PREVIEW: WEB DESKTOP</span>
              <span>GRID-GAP: {spacing === 'compact' ? '8px' : '20px'} | RADIUS: {borderRadius}</span>
            </div>

            <div className={`flex flex-col ${spacing === 'compact' ? 'gap-2' : 'gap-4'} w-full transition-all duration-300`}>
              {wireframeComponents.includes('header') && (
                <div className={`p-3 bg-white border border-neutral-200 ${getRadiusClass(borderRadius)} flex items-center justify-between shadow-xs transition-all duration-300`}>
                  <div className="flex items-center gap-2">
                    <div className="w-3.5 h-3.5 rounded bg-neutral-300 font-mono" />
                    <span className="h-2 w-16 bg-neutral-200 rounded" />
                  </div>
                  <div className="flex gap-2">
                    <span className="h-1.5 w-8 bg-neutral-200 rounded" />
                    <span className="h-1.5 w-8 bg-neutral-200 rounded" />
                    <span className="h-1.5 w-8 bg-neutral-200 rounded" />
                  </div>
                  <div className="h-4 w-12 bg-neutral-800 rounded-sm" />
                </div>
              )}

              {wireframeComponents.includes('hero') && (
                <div className={`p-6 bg-white border border-neutral-200 ${getRadiusClass(borderRadius)} shadow-xs flex flex-col items-center justify-center text-center space-y-3 min-h-[120px] transition-all`}>
                  <div className="h-3 w-2/3 bg-neutral-300 rounded" />
                  <div className="h-2 w-1/2 bg-neutral-200 rounded" />
                  <div className="flex gap-2 mt-2">
                    <div className="h-6 w-16 bg-neutral-800 rounded" />
                    <div className="h-6 w-16 bg-neutral-200 rounded" />
                  </div>
                </div>
              )}

              {wireframeComponents.includes('bento') && (
                <div className={`grid ${layoutMode === 'grid' ? 'grid-cols-3' : 'grid-cols-1'} ${spacing === 'compact' ? 'gap-2' : 'gap-4'} w-full transition-all`}>
                  <div className={`p-4 bg-white border border-neutral-200 ${getRadiusClass(borderRadius)} min-h-[80px] shadow-xs flex flex-col justify-between`}>
                    <div className="w-6 h-6 rounded bg-neutral-100" />
                    <div className="h-2 w-12 bg-neutral-350 rounded mt-2" />
                  </div>
                  <div className={`p-4 bg-white border border-neutral-200 ${getRadiusClass(borderRadius)} min-h-[80px] shadow-xs flex flex-col justify-between md:col-span-2`}>
                    <div className="w-full h-2 bg-neutral-300 rounded" />
                    <div className="w-5/6 h-2 bg-neutral-250 rounded mt-1.5" />
                    <div className="w-1/2 h-1.5 bg-neutral-100 rounded mt-2" />
                  </div>
                </div>
              )}

              {wireframeComponents.includes('features') && (
                <div className={`grid ${layoutMode === 'grid' ? 'grid-cols-2 animate-fadeIn' : 'grid-cols-1'} ${spacing === 'compact' ? 'gap-2' : 'gap-4'} w-full transition-all`}>
                  <div className={`p-4 bg-white border border-[#E9EAE8] border-dashed ${getRadiusClass(borderRadius)} shadow-2xs`}>
                    <div className="flex gap-2.5 items-center mb-2">
                      <div className="w-6 h-6 bg-[#EDFDF1] rounded-full flex items-center justify-center text-[10px] text-green-700 font-bold">✓</div>
                      <div className="h-2.5 w-16 bg-neutral-400 rounded" />
                    </div>
                    <div className="h-1.5 w-full bg-neutral-150 rounded" />
                  </div>
                  <div className={`p-4 bg-white border border-[#E9EAE8] border-dashed ${getRadiusClass(borderRadius)} shadow-2xs`}>
                    <div className="flex gap-2.5 items-center mb-2">
                      <div className="w-6 h-6 bg-[#EDFDF1] rounded-full flex items-center justify-center text-[10px] text-green-700 font-bold">✓</div>
                      <div className="h-2.5 w-16 bg-neutral-400 rounded" />
                    </div>
                    <div className="h-1.5 w-full bg-neutral-150 rounded" />
                  </div>
                </div>
              )}

              {wireframeComponents.includes('cta') && (
                <div className={`p-4 bg-neutral-900 border border-neutral-800 ${getRadiusClass(borderRadius)} shadow-xs flex items-center justify-between text-white transition-all`}>
                  <div>
                    <div className="h-2.5 w-24 bg-neutral-400 rounded mb-1" />
                    <div className="h-1.5 w-16 bg-neutral-600 rounded" />
                  </div>
                  <div className="h-6 w-16 bg-emerald-500 rounded text-[9px] uppercase tracking-wider text-neutral-950 font-bold animate-pulse flex items-center justify-center">LAUNCH</div>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400 mt-6 pt-3 border-t">
              <span>WIREFRAME v2.1</span>
              <button 
                onClick={() => { 
                  setBorderRadius('md'); 
                  setLayoutMode('grid'); 
                  setWireframeComponents(['header', 'hero', 'bento', 'features']);
                }} 
                className="flex items-center gap-1 text-neutral-500 hover:text-neutral-900 font-semibold"
              >
                <RotateCcw className="w-3 h-3" /> Reset Grid
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. WEB DESIGN SANDBOX */}
      {specialization === 'WEB_DESIGN' && (
        <div className="space-y-6">
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between border-b pb-4 gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-600">Simulate Screen:</span>
              <div className="flex border rounded-lg overflow-hidden bg-white">
                <button
                  onClick={() => setViewportSize('mobile')}
                  className={`p-2 flex items-center gap-1.5 text-xs transition-all ${viewportSize === 'mobile' ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:bg-neutral-50'}`}
                >
                  <Smartphone className="w-3.5 h-3.5" /> Mobile (390px)
                </button>
                <button
                  onClick={() => setViewportSize('tablet')}
                  className={`p-2 flex items-center gap-1.5 text-xs transition-all border-x ${viewportSize === 'tablet' ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:bg-neutral-50'}`}
                >
                  <Tablet className="w-3.5 h-3.5" /> Tablet (768px)
                </button>
                <button
                  onClick={() => setViewportSize('desktop')}
                  className={`p-2 flex items-center gap-1.5 text-xs transition-all ${viewportSize === 'desktop' ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:bg-neutral-50'}`}
                >
                  <Monitor className="w-3.5 h-3.5" /> Desktop (1200px)
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-600">Accent Colorway:</span>
              <div className="flex gap-1.5">
                {['#EA580C', '#10B981', '#4F46E5', '#E11D48', '#111111'].map(hex => (
                  <button
                    key={hex}
                    onClick={() => setMockAccent(hex)}
                    style={{ backgroundColor: hex }}
                    className={`w-5 h-5 rounded-full border-2 transition-all ${mockAccent === hex ? 'border-neutral-900 scale-120' : 'border-white hover:scale-110'}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Morphing Container */}
          <div className="bg-neutral-100 p-4 border border-neutral-200 rounded-2xl flex justify-center items-center overflow-x-auto min-h-[420px]">
            <div 
              style={{ width: viewportSize === 'mobile' ? '375px' : viewportSize === 'tablet' ? '700px' : '100%' }}
              className="bg-white border rounded-xl shadow-md min-h-[350px] transition-all duration-500 overflow-hidden text-left flex flex-col justify-between"
            >
              {/* Web Header */}
              <div className="bg-[#FAF9F7] px-4 py-3 border-b flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  <span className="text-[10px] font-mono text-neutral-400 ml-4">https://nexus-cloud.studio</span>
                </div>
                <div className="flex gap-2">
                  <span className="w-4 h-1 bg-neutral-300 rounded" />
                  <span className="w-4 h-1 bg-neutral-300 rounded" />
                </div>
              </div>

              {/* Web Portal Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                {/* Hero section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold text-white uppercase tracking-wider" style={{ backgroundColor: mockAccent }}>
                      NEXUS CLOUD
                    </span>
                    <span className="text-[10px] text-neutral-400 font-mono">v4.0.1 Stable Release</span>
                  </div>

                  <h4 className="text-xl md:text-2xl font-bold tracking-tight text-neutral-900 max-w-md">
                    Unified container monitoring for scaling tech squads.
                  </h4>
                  
                  <div className={`grid ${viewportSize === 'mobile' ? 'grid-cols-1' : 'grid-cols-3'} gap-3 mt-4`}>
                    <div className="p-3 border border-neutral-150 rounded-lg bg-neutral-50">
                      <p className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">THROUGHPUT</p>
                      <p className="text-xl font-bold text-neutral-900 mt-0.5">840/s</p>
                      <div className="h-1 w-full bg-neutral-200 rounded mt-1.5 overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: '80%' }} />
                      </div>
                    </div>
                    <div className="p-3 border border-neutral-150 rounded-lg bg-neutral-50">
                      <p className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">LATENCY</p>
                      <p className="text-xl font-bold text-neutral-900 mt-0.5" style={{ color: mockAccent }}>12ms</p>
                      <div className="h-1 w-full bg-neutral-200 rounded mt-1.5 overflow-hidden">
                        <div className="h-full" style={{ width: '38%', backgroundColor: mockAccent }} />
                      </div>
                    </div>
                    <div className="p-3 border border-neutral-150 rounded-lg bg-neutral-50">
                      <p className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">DEPLOYMENT</p>
                      <p className="text-xl font-bold text-neutral-900 mt-0.5">99.98%</p>
                      <div className="h-1 w-full bg-neutral-200 rounded mt-1.5 overflow-hidden">
                        <div className="h-full bg-blue-500" style={{ width: '99%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer buttons */}
                <div className="flex items-center justify-between border-t pt-4 mt-6">
                  <div className="flex gap-2">
                    <button className="py-1 px-3 rounded text-xs text-white font-medium shadow-2xs" style={{ backgroundColor: mockAccent }}>
                      Deploy Cluster
                    </button>
                    <button className="py-1 px-3 rounded text-xs font-semibold bg-neutral-100 hover:bg-neutral-200 text-neutral-800">
                      Docs API
                    </button>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400">CRO FLUID DESIGN SYSTEM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. GRAPHIC DESIGN SANDBOX */}
      {specialization === 'GRAPHIC_DESIGN' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controllers */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-neutral-850 uppercase tracking-wider flex items-center gap-1.5">
                Poster Aesthetic
              </label>
              <div className="grid grid-cols-1 gap-2">
                {(['clean', 'editorial', 'brutalist'] as const).map(theme => (
                  <button
                    key={theme}
                    onClick={() => setEditorialTheme(theme)}
                    className={`py-2 px-3 text-xs border rounded-lg text-left capitalize font-medium transition-all flex items-center justify-between ${
                      editorialTheme === theme 
                        ? `${colors.primaryBg} text-white border-transparent` 
                        : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    <span>
                      {theme === 'clean' && 'Minimal Helvetica'}
                      {theme === 'editorial' && 'Editorial Serif (No. 4)'}
                      {theme === 'brutalist' && 'Technoid Brutalism'}
                    </span>
                    <Sparkles className="w-3.5 h-3.5 opacity-60" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-neutral-850 uppercase tracking-wider flex items-center gap-1.5">
                Letter Spacing (Kerning)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['tight', 'normal', 'wide'] as const).map(kern => (
                  <button
                    key={kern}
                    onClick={() => setTextKern(kern)}
                    className={`py-2 px-2 text-xs border rounded-lg capitalize font-medium transition-all ${
                      textKern === kern 
                        ? `${colors.primaryBg} text-white border-transparent` 
                        : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    {kern}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-neutral-850 uppercase tracking-wider">
                Type Custom Headline
              </label>
              <input
                type="text"
                maxLength={20}
                value={customHeadline}
                onChange={(e) => setCustomHeadline(e.target.value.toUpperCase())}
                className="w-full text-xs px-3 py-2 border rounded-lg font-mono text-neutral-800 bg-white focus:outline-none focus:ring-1 focus:ring-neutral-400"
              />
            </div>
          </div>

          {/* Art Poster Preview Grid */}
          <div className="lg:col-span-8 flex justify-center bg-neutral-100 p-6 rounded-2xl border min-h-[400px] items-center">
            <div 
              className={`w-full max-w-[280px] bg-[#FAF9F7] shadow-xl border border-neutral-300 p-4 transition-all duration-300 aspect-[3/4] flex flex-col justify-between text-left ${
                editorialTheme === 'brutalist' ? 'bg-[#111] text-[#90E900]' : editorialTheme === 'editorial' ? 'font-serif bg-[#FCFAF5] text-stone-900 border-double border-4 border-stone-800' : 'font-sans'
              }`}
            >
              <div className="flex justify-between items-start text-[8px] font-mono tracking-widest border-b pb-1">
                <span>GRAPHIC ED. N°3</span>
                <span>GRID-RULER: 1:1.618</span>
              </div>

              {/* Main typography */}
              <div className="my-auto space-y-3">
                <h2 
                  className={`font-black tracking-tight break-all ${
                    textKern === 'tight' ? 'tracking-tighter' : textKern === 'wide' ? 'tracking-[0.15em]' : 'tracking-tight'
                  } ${
                    editorialTheme === 'editorial' ? 'font-serif italic font-medium text-4xl' : editorialTheme === 'brutalist' ? 'font-mono text-3xl font-extrabold uppercase' : 'text-4xl font-extrabold'
                  }`}
                >
                  {customHeadline || 'SENSE & FORM'}
                </h2>
                
                <div className={`h-1.5 w-full bg-neutral-400 ${editorialTheme === 'brutalist' && 'bg-[#90E900]'} ${editorialTheme === 'editorial' && 'bg-stone-800'}`} />
                
                <p className={`text-[9px] text-neutral-500 tracking-normal ${editorialTheme === 'brutalist' ? 'text-neutral-400' : ''}`}>
                  The exploration of abstract geometric proportions, strict grid boundaries, and high-contrast letterforms for digital client assets.
                </p>
              </div>

              {/* Footer specs */}
              <div className="flex justify-between items-end border-t pt-2 text-[8px] font-mono tracking-wider">
                <div>
                  <p>ALEX CHEN CONCEPT</p>
                  <p>DESIGN STUDIO ©2026</p>
                </div>
                <div className="text-right">
                  <p>HELSINKI, FI</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. LOGO & BRAND DESIGN SANDBOX */}
      {specialization === 'LOGO_BRAND' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controllers */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-neutral-850 uppercase tracking-wider flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-neutral-400" /> Monogram Letter
              </label>
              <input
                type="text"
                maxLength={2}
                value={brandInitials}
                onChange={(e) => setBrandInitials(e.target.value.charAt(0).toUpperCase())}
                className="w-full text-xs px-3 py-1.5 border rounded-lg font-mono text-neutral-800 bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-neutral-850 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-neutral-400" /> Geometric Structure
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['circle', 'hexagon', 'diamond', 'abstract'] as const).map(shape => (
                  <button
                    key={shape}
                    onClick={() => setLogoGeometry(shape)}
                    className={`py-2 px-1 text-xs border rounded-lg capitalize font-medium transition-all ${
                      logoGeometry === shape 
                        ? `${colors.primaryBg} text-white border-transparent` 
                        : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    {shape}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-neutral-850 uppercase tracking-wider flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-neutral-400" /> Color Choice
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {['#0B4F35', '#7C2D12', '#1E1B4B', '#881337', '#111', '#B45309', '#0369A1', '#4F46E5'].map(hex => (
                  <button
                    key={hex}
                    onClick={() => setLogoColor(hex)}
                    style={{ backgroundColor: hex }}
                    className={`h-7 rounded border transition-all ${logoColor === hex ? 'ring-2 ring-neutral-900 ring-offset-2' : 'border-neutral-100 hover:scale-110'}`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-neutral-850 uppercase tracking-wider flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-neutral-400" /> Choose Lifestyle View
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['card', 'shirt', 'sign', 'app'] as const).map(item => (
                  <button
                    key={item}
                    onClick={() => setLogoPreviewItem(item)}
                    className={`py-1.5 px-3 text-xs border rounded-lg capitalize font-medium transition-all flex items-center gap-1.5 ${
                      logoPreviewItem === item 
                        ? `${colors.primaryBg} text-white border-transparent` 
                        : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    {item === 'card' && <Layers className="w-3 h-3" />}
                    {item === 'shirt' && <Shirt className="w-3 h-3" />}
                    {item === 'sign' && <Building className="w-3 h-3" />}
                    {item === 'app' && <Smartphone className="w-3 h-3" />}
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Logo Studio Canvas */}
          <div className="lg:col-span-8 bg-neutral-100 border border-neutral-200 rounded-2xl p-6 min-h-[400px] flex flex-col justify-between items-center relative">
            <span className="absolute top-4 left-4 text-[9px] font-mono text-neutral-400 uppercase">IDENT GRAPH SYSTEM N°4</span>

            {/* Vector Base Icon Generator */}
            <div className="flex-1 flex justify-center items-center w-full my-4">
              {/* Box Preview depending on selection */}
              {logoPreviewItem === 'card' && (
                <div className="w-80 bg-white border border-neutral-300 rounded-lg p-6 shadow-xl flex flex-col justify-between aspect-video text-neutral-800 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-3">
                    {/* SVG Core logo */}
                    <div 
                      style={{ borderColor: logoColor, color: logoColor }} 
                      className={`w-12 h-12 border-2 flex items-center justify-center font-bold text-xl transition-all duration-300 ${
                        logoGeometry === 'circle' ? 'rounded-full' : logoGeometry === 'hexagon' ? 'rounded-lg rotate-12' : logoGeometry === 'diamond' ? 'rotate-45' : 'rounded-none'
                      }`}
                    >
                      <span className={logoGeometry === 'diamond' ? '-rotate-45' : ''}>{brandInitials || 'K'}</span>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold tracking-tight text-neutral-800 uppercase">{brandInitials || 'K'}INETIC INC</h4>
                      <p className="text-[9px] font-mono text-neutral-400">BRAND IDENTITY DEPT</p>
                    </div>
                  </div>
                  <div className="text-left font-mono text-[8px] leading-relaxed text-neutral-400">
                    <p>ALEX CHEN DESIGN CONSULTANT</p>
                    <p>ALEX@STUDIO. DESIGN</p>
                    <p>HELSINKI STUDIO 4</p>
                  </div>
                </div>
              )}

              {logoPreviewItem === 'shirt' && (
                <div className="w-64 h-64 relative bg-[#CCCCCC] border border-neutral-400 rounded-lg shadow-xl flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#111_1px,transparent_1px)] [background-size:16px_16px]" />
                  {/* Tshirt graphic */}
                  <div className="relative text-stone-900 text-center space-y-4">
                    <Shirt className="w-24 h-24 stroke-[0.5] text-neutral-700 opacity-60 mx-auto" />
                    <div className="absolute inset-x-0 top-6 flex flex-col items-center">
                      <div 
                        style={{ color: logoColor, borderColor: logoColor }}
                        className={`w-10 h-10 border-2 font-black flex items-center justify-center text-sm ${
                          logoGeometry === 'circle' ? 'rounded-full' : logoGeometry === 'hexagon' ? 'rounded-lg rotate-12' : logoGeometry === 'diamond' ? 'rotate-45' : 'rounded-none'
                        }`}
                      >
                        <span className={logoGeometry === 'diamond' ? '-rotate-45' : ''}>{brandInitials || 'K'}</span>
                      </div>
                      <span className="text-[6px] tracking-widest font-black uppercase mt-1 leading-none" style={{ color: logoColor }}>
                        {brandInitials || 'K'}INETIC
                      </span>
                    </div>
                    <p className="text-[8px] font-mono text-neutral-600 mt-2">COTTON SWAG MOCKUP</p>
                  </div>
                </div>
              )}

              {logoPreviewItem === 'sign' && (
                <div className="w-80 p-6 bg-neutral-900 border border-neutral-800 rounded-lg shadow-2xl flex items-center justify-center min-h-[170px] relative transition-all">
                  <div className="absolute top-2 right-2 flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                  </div>
                  <div className="text-center flex flex-col items-center gap-1.5">
                    {/* Glowing LED signage */}
                    <div 
                      style={{ color: logoColor, borderColor: logoColor, boxShadow: `0 0 15px ${logoColor}22` }}
                      className={`w-14 h-14 border flex items-center justify-center font-bold text-2xl bg-white/5 transition-all duration-300 ${
                        logoGeometry === 'circle' ? 'rounded-full' : logoGeometry === 'hexagon' ? 'rounded-xl rotate-12' : logoGeometry === 'diamond' ? 'rotate-45' : 'rounded'
                      }`}
                    >
                      <span className={logoGeometry === 'diamond' ? '-rotate-45' : ''}>{brandInitials || 'K'}</span>
                    </div>
                    <span className="text-[9px] tracking-[0.25em] font-black uppercase text-white mt-1">
                      {brandInitials || 'K'}INETIC RESIDENCY
                    </span>
                    <span className="text-[7px] font-mono text-emerald-400">LED MATT OUTDOOR</span>
                  </div>
                </div>
              )}

              {logoPreviewItem === 'app' && (
                <div className="w-44 bg-[#0a0a0c] border border-neutral-800 rounded-[2rem] p-3 shadow-2xl aspect-[9/16] text-white flex flex-col justify-between overflow-hidden">
                  <div className="w-full flex justify-between items-center text-[7px] font-mono text-neutral-500 px-1 mt-1">
                    <span>9:41 AM</span>
                    <span className="w-4 h-2 bg-neutral-800 rounded-sm" />
                  </div>
                  
                  <div className="my-auto flex flex-col items-center gap-2">
                    <div 
                      style={{ backgroundColor: logoColor }}
                      className={`w-14 h-14 shadow-lg flex items-center justify-center text-white text-3xl font-extrabold ${
                        logoGeometry === 'circle' ? 'rounded-full' : logoGeometry === 'hexagon' ? 'rounded-xl' : logoGeometry === 'diamond' ? 'rounded-xl rotate-45' : 'rounded-2xl'
                      }`}
                    >
                      <span className={logoGeometry === 'diamond' ? '-rotate-45' : ''}>{brandInitials || 'K'}</span>
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-black tracking-wide uppercase mt-1">{brandInitials || 'K'}INETIC</p>
                      <p className="text-[8px] text-neutral-500 font-mono">Mobile App Icon</p>
                    </div>
                  </div>

                  <div className="w-full text-center pb-2">
                    <div className="h-1.5 w-16 bg-neutral-800 rounded-full mx-auto" />
                  </div>
                </div>
              )}
            </div>

            <div className="w-full flex justify-between items-center text-[10px] font-mono text-neutral-400 border-t pt-3 mt-4">
              <span>DESIGN RESOLUTION: VECTOR SVG</span>
              <button 
                onClick={() => { 
                  setLogoGeometry('hexagon'); 
                  setLogoColor('#0B4F35'); 
                  setBrandInitials('K'); 
                }} 
                className="text-neutral-500 hover:text-neutral-900"
              >
                Reset Studio
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. INTERIOR DESIGN SANDBOX */}
      {specialization === 'INTERIOR_DESIGN' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controllers */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-neutral-850 uppercase tracking-wider flex items-center gap-1.5">
                Physical Interior Layout
              </label>
              <div className="grid grid-cols-1 gap-2">
                {(['workspace', 'lounge', 'cafe'] as const).map(type => (
                  <button
                    key={type}
                    onClick={() => setInteriorType(type)}
                    className={`py-2 px-3 text-xs border rounded-lg text-left capitalize font-medium transition-all ${
                      interiorType === type 
                        ? `${colors.primaryBg} text-white border-transparent` 
                        : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    {type === 'workspace' && '💻 Active Tech Studio'}
                    {type === 'lounge' && '🛋️ Residential Living Lounge'}
                    {type === 'cafe' && '☕ Coffee Roastery & Cafe'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-neutral-850 uppercase tracking-wider flex items-center gap-1.5">
                Material finish palette
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['nordic', 'warm_timber', 'emerald_marble', 'brutalist'] as const).map(theme => (
                  <button
                    key={theme}
                    onClick={() => setMaterialTheme(theme)}
                    className={`py-1.5 px-2 text-3xs md:text-xs border rounded-lg capitalize font-medium transition-all text-left ${
                      materialTheme === theme 
                        ? `${colors.primaryBg} text-white border-transparent` 
                        : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    {theme === 'nordic' && '❄️ Minimal Nordic'}
                    {theme === 'warm_timber' && '🪵 Warm Charcoal'}
                    {theme === 'emerald_marble' && '✨ Emerald Brass'}
                    {theme === 'brutalist' && '🧱 Concrete Brutal'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <label className="text-xs font-semibold text-neutral-850 uppercase tracking-wider">
                Spatial Feature Additions
              </label>
              
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 text-xs text-neutral-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acousticBaffles}
                    onChange={(e) => setAcousticBaffles(e.target.checked)}
                    className="rounded text-neutral-900 focus:ring-0 w-3.5 h-3.5"
                  />
                  <span>Install acoustic felt ceiling baffles</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-neutral-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={biophiliaPlants}
                    onChange={(e) => setBiophiliaPlants(e.target.checked)}
                    className="rounded text-neutral-900 focus:ring-0 w-3.5 h-3.5"
                  />
                  <span>Integrate biophilic living plant partitions</span>
                </label>
              </div>
            </div>
          </div>

          {/* Blueprint/Moodboard Canvas */}
          <div className="lg:col-span-8 bg-neutral-50 border border-neutral-200 rounded-2xl p-6 min-h-[400px] flex flex-col justify-between shadow-xs">
            <div className="flex justify-between items-center text-[9px] font-mono text-neutral-400 border-b pb-3 mb-4">
              <span>3D SPATIAL COMPOSER LAYOUT</span>
              <span>SCALE: 1:50 METRIC</span>
            </div>

            {/* Core Moodboard Layout */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-4 my-2">
              {/* Sourced material chips */}
              <div className="md:col-span-4 flex flex-col gap-2.5">
                <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block text-left">PALETTE MATERIALS</span>
                <div className="grid grid-cols-2 gap-2 flex-1">
                  <div className={`rounded-lg p-2 flex flex-col justify-between text-left text-[9px] min-h-[55px] font-bold shadow-2xs border ${
                    materialTheme === 'nordic' ? 'bg-[#FCFDFD] text-[#556]' : materialTheme === 'warm_timber' ? 'bg-[#3A2D25] text-[#FAEFEC]' : materialTheme === 'emerald_marble' ? 'bg-[#103D2A] text-[#EDF5F1]' : 'bg-[#E1E1DE] text-[#444]'
                  }`}>
                    <span>BASE</span>
                    <span className="font-mono text-[7px] font-normal">
                      {materialTheme === 'nordic' && 'Bleached Ash Wood'}
                      {materialTheme === 'warm_timber' && 'Toasted Oak Timber'}
                      {materialTheme === 'emerald_marble' && 'Emerald Quartz'}
                      {materialTheme === 'brutalist' && 'Polished Aggregate'}
                    </span>
                  </div>
                  <div className={`rounded-lg p-2 flex flex-col justify-between text-left text-[9px] min-h-[55px] font-bold shadow-2xs border ${
                    materialTheme === 'nordic' ? 'bg-[#DADAFF] text-[#1E1B4B]' : materialTheme === 'warm_timber' ? 'bg-[#DDD5CF] text-[#4A2D1F]' : materialTheme === 'emerald_marble' ? 'bg-[#E1C588] text-[#8C2A09]' : 'bg-[#1F1F1F] text-white'
                  }`}>
                    <span>ACCENT</span>
                    <span className="font-mono text-[7px] font-normal">
                      {materialTheme === 'nordic' && 'Sky Wool Felt'}
                      {materialTheme === 'warm_timber' && 'Linen Weave Sand'}
                      {materialTheme === 'emerald_marble' && 'Satin Smoked Brass'}
                      {materialTheme === 'brutalist' && 'Acid Etched Steel'}
                    </span>
                  </div>
                </div>

                {/* Additional modules status */}
                <div className="p-3 border rounded-lg bg-white/60 space-y-1.5 text-left">
                  <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-wider block">SPATIAL STATUS</span>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-neutral-500">Acoustic Absorbers:</span>
                    <span className={`font-mono text-[9px] px-1.5 py-0.5 rounded ${acousticBaffles ? 'bg-emerald-100 text-emerald-800' : 'bg-neutral-100 text-neutral-500'}`}>
                      {acousticBaffles ? 'ACTIVE 48dB' : 'NONE'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-neutral-500">Biophilic Filters:</span>
                    <span className={`font-mono text-[9px] px-1.5 py-0.5 rounded ${biophiliaPlants ? 'bg-emerald-100 text-emerald-800' : 'bg-neutral-100 text-neutral-500'}`}>
                      {biophiliaPlants ? 'INSTALLED' : 'NONE'}
                    </span>
                  </div>
                </div>
              </div>

              {/* 2D Grid Representation of Space */}
              <div className="md:col-span-8 bg-white border border-neutral-300 rounded-xl p-4 flex flex-col justify-between shadow-2xs relative overflow-hidden text-left min-h-[220px]">
                {/* 2D blueprint grid background */}
                <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] [background-size:14px_14px]" />
                
                {/* Simulated spatial modules layout */}
                <div className="relative z-10 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="px-2 py-0.5 bg-neutral-900 text-white rounded text-[8px] font-mono lowercase tracking-wider">
                      {interiorType === 'workspace' && 'active_studio_ blueprint.cad'}
                      {interiorType === 'lounge' && 'residential_lounge_blueprint.cad'}
                      {interiorType === 'cafe' && 'roastery_roam_map.cad'}
                    </span>
                    <h5 className="text-md font-bold mt-2 text-neutral-900 uppercase">
                      {interiorType === 'workspace' && 'Design Agency Studio Floor'}
                      {interiorType === 'lounge' && 'Terracotta Living Haven'}
                      {interiorType === 'cafe' && 'Artisanal Coffee Warehouse Lounge'}
                    </h5>
                  </div>

                  <div className="grid grid-cols-4 gap-2.5 mt-2 flex-1 items-center">
                    <div className="p-2 border border-neutral-200 bg-neutral-50 rounded text-center shadow-3xs">
                      <span className="text-[10px] block font-mono text-neutral-400">ZONE A</span>
                      <span className="text-[11px] font-bold text-neutral-800">
                        {interiorType === 'workspace' && 'Deep Desks'}
                        {interiorType === 'lounge' && 'Daybed Nest'}
                        {interiorType === 'cafe' && 'Brew Counter'}
                      </span>
                    </div>
                    <div className="p-2 border border-neutral-200 bg-neutral-50 rounded text-center shadow-3xs col-span-2">
                      <span className="text-[10px] block font-mono text-neutral-400">ZONE B (SOCIALS)</span>
                      <span className="text-[11px] font-bold text-neutral-800">
                        {interiorType === 'workspace' && 'Informal Team Sandpits'}
                        {interiorType === 'lounge' && 'Linear Fire Pit & Library'}
                        {interiorType === 'cafe' && 'Bleacher Seating Arrays'}
                      </span>
                    </div>
                    <div className={`p-2 border rounded text-center shadow-3xs ${
                      biophiliaPlants ? 'border-emerald-200 bg-emerald-50 text-emerald-900 animate-pulse' : 'border-neutral-200 bg-neutral-50'
                    }`}>
                      <span className="text-[10px] block font-mono text-neutral-400">ZONE C</span>
                      <span className="text-[11px] font-bold">
                        {biophiliaPlants ? '☘️ Bio-wall' : 'Dry Partition'}
                      </span>
                    </div>
                  </div>

                  {acousticBaffles && (
                    <div className="w-full h-8 border-t-2 border-stone-800 border-dashed bg-stone-100 flex items-center justify-center mt-2.5 rounded text-[8px] font-semibold text-stone-600 gap-1.5 font-mono">
                      <span>≋ ACOUSTIC BAFFLE CEILING ABSORB PANELING GRID ENABLED ≋</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400 mt-4 border-t pt-2">
              <span>FINISH SYSTEM APPLIED</span>
              <button 
                onClick={() => { 
                  setInteriorType('workspace'); 
                  setMaterialTheme('nordic'); 
                  setAcousticBaffles(true); 
                  setBiophiliaPlants(true); 
                }} 
                className="text-neutral-500 hover:text-neutral-900 cursor-pointer"
              >
                Reset Planner
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
