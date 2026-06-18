import { Specialization, TargetAudience, Project, Service, Testimonial, PortfolioPreset } from './types';

// Utility helper to capitalize words
export function formatLabel(str: string): string {
  return str.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

export const SKILL_PRESETS: Record<Specialization, { skills: string[]; tools: string[] }> = {
  UI_UX: {
    skills: ['User Research & Synthesis', 'Interactive Prototyping', 'Design Systems (atomic)', 'Information Architecture', 'Usability Testing', 'Heuristic Evaluation', 'Wireframing', 'Interaction Design'],
    tools: ['Figma', 'Protopie', 'Miro', 'Hotjar', 'Canny', 'Linear', 'Lottie', 'Webflow']
  },
  WEB_DESIGN: {
    skills: ['Responsive Layouts', 'Visual Storytelling', 'Asset Optimization', 'Interaction Animations', 'Conversion Rate Optimization (CRO)', 'SEO Foundation', 'E-commerce Engineering', 'Web Accessibility (WCAG)'],
    tools: ['Figma', 'Webflow', 'Tailwind CSS', 'Framer / Motion', 'Adobe Photoshop', 'Shopify', 'Vite', 'Google Analytics']
  },
  GRAPHIC_DESIGN: {
    skills: ['Editorial Layouts', 'Brand Assets', 'Print Production', 'Typography Hierarchy', 'Creative Art Direction', 'Vector Illustration', 'Marketing Collateral', 'Packaging System Design'],
    tools: ['Adobe Illustrator', 'Adobe InDesign', 'Adobe Photoshop', 'Figma', 'Keynote', 'Blender (3D assets)', 'Midjourney (moodboarding)', 'Procreate']
  },
  LOGO_BRAND: {
    skills: ['Brand Strategy & Position', 'Logo Geometry & Grid', 'Typography Curation', 'Brand Guidelines Creation', 'Visual Identity System', 'Collateral Production', 'Trademark-stable Drafting', 'Color Psychology Curation'],
    tools: ['Adobe Illustrator', 'Figma', 'Adobe Photoshop', 'Brandfolder', 'FontLab', 'Dimension 3D', 'Adobe InDesign', 'Slack / Pitch']
  },
  INTERIOR_DESIGN: {
    skills: ['Spatial Planning', '3D Interior Rendering', 'Material & Finish Curation', 'Moodboard Crafting', 'Lighting Design', 'FF&E Specification', 'Client Presentation Boards', 'Acoustic & Flow Optimization'],
    tools: ['AutoCAD', 'SketchUp', 'Blender', 'Adobe Photoshop', 'V-Ray / Corona', 'Coohom', 'Pinterest Pro', 'Figma (for planning maps)']
  }
};

export const COLORWAY_THEMES = {
  noir: {
    bg: 'bg-[#F9F9F7]',
    primary: '#111111',
    primaryBg: 'bg-[#111111]',
    secondaryBg: 'bg-[#EDEDEB]',
    textColor: 'text-[#111111]',
    mutedText: 'text-[#666661]',
    borderColor: 'border-[#E2E2DF]',
    accentColor: '#888880',
    accentBg: 'bg-[#F2F2EF]',
    buttonText: 'text-white hover:bg-neutral-800',
    accentText: 'text-neutral-900',
    gradient: 'from-neutral-900 to-neutral-750',
    rawBg: '#F9F9F7'
  },
  mint: {
    bg: 'bg-[#FCFDFD]',
    primary: '#0B4F35',
    primaryBg: 'bg-[#0B4F35]',
    secondaryBg: 'bg-[#EDF5F1]',
    textColor: 'text-[#122A1E]',
    mutedText: 'text-[#556E62]',
    borderColor: 'border-[#D9E6E0]',
    accentColor: '#10B981',
    accentBg: 'bg-[#E6F4EE]',
    buttonText: 'text-white hover:bg-[#073624]',
    accentText: 'text-[#0B4F35]',
    gradient: 'from-[#0B4F35] to-[#123E2A]',
    rawBg: '#FCFDFD'
  },
  terracotta: {
    bg: 'bg-[#FCFAF7]',
    primary: '#7C2D12',
    primaryBg: 'bg-[#7C2D12]',
    secondaryBg: 'bg-[#FDF4EF]',
    textColor: 'text-[#3E160A]',
    mutedText: 'text-[#8C6D62]',
    borderColor: 'border-[#F2DDD3]',
    accentColor: '#EA580C',
    accentBg: 'bg-[#FAECE4]',
    buttonText: 'text-white hover:bg-[#68230D]',
    accentText: 'text-[#7C2D12]',
    gradient: 'from-[#7C2D12] to-[#601F0B]',
    rawBg: '#FCFAF7'
  },
  indigo: {
    bg: 'bg-[#FAFAFE]',
    primary: '#1E1B4B',
    primaryBg: 'bg-[#1E1B4B]',
    secondaryBg: 'bg-[#EEF2FC]',
    textColor: 'text-[#0F0E26]',
    mutedText: 'text-[#5A5C7E]',
    borderColor: 'border-[#DEE2F5]',
    accentColor: '#4F46E5',
    accentBg: 'bg-[#ECEFFD]',
    buttonText: 'text-white hover:bg-[#1A183D]',
    accentText: 'text-[#4F46E5]',
    gradient: 'from-[#1E1B4B] to-[#111030]',
    rawBg: '#FAFAFE'
  },
  coral: {
    bg: 'bg-[#FFF9F9]',
    primary: '#881337',
    primaryBg: 'bg-[#881337]',
    secondaryBg: 'bg-[#FDF2F4]',
    textColor: 'text-[#3B0717]',
    mutedText: 'text-[#8E6F78]',
    borderColor: 'border-[#F9DEE2]',
    accentColor: '#E11D48',
    accentBg: 'bg-[#FCEEF1]',
    buttonText: 'text-white hover:bg-[#6D0E2B]',
    accentText: 'text-[#881337]',
    gradient: 'from-[#881337] to-[#6D0C29]',
    rawBg: '#FFF9F9'
  },
  sage: {
    bg: 'bg-[#F4F6F2]',
    primary: '#2D3A30',
    primaryBg: 'bg-[#2D3A30]',
    secondaryBg: 'bg-[#ECEFEA]',
    textColor: 'text-[#2D3A30]',
    mutedText: 'text-[#5B6D5E]',
    borderColor: 'border-[#D1D8CE]',
    accentColor: '#5F7061',
    accentBg: 'bg-[#E5E9E2]',
    buttonText: 'text-white hover:bg-[#1E2720]',
    accentText: 'text-[#2D3A30]',
    gradient: 'from-[#2D3A30] to-[#1F2921]',
    rawBg: '#F4F6F2'
  },
  forest: {
    bg: 'bg-[#FAFBF9]',
    primary: '#1A331E',
    primaryBg: 'bg-[#1A331E]',
    secondaryBg: 'bg-[#EAF0EB]',
    textColor: 'text-[#132213]',
    mutedText: 'text-[#4E684E]',
    borderColor: 'border-[#CCD9CD]',
    accentColor: '#2D6A4F',
    accentBg: 'bg-[#D8F3DC]',
    buttonText: 'text-white hover:bg-[#142617]',
    accentText: 'text-[#1A331E]',
    gradient: 'from-[#1A331E] to-[#112414]',
    rawBg: '#FAFBF9'
  },
  ocean: {
    bg: 'bg-[#F0F7FA]',
    primary: '#0F3057',
    primaryBg: 'bg-[#0F3057]',
    secondaryBg: 'bg-[#E0ECF3]',
    textColor: 'text-[#001F3F]',
    mutedText: 'text-[#4B6584]',
    borderColor: 'border-[#C1D2DB]',
    accentColor: '#005792',
    accentBg: 'bg-[#D4EAF7]',
    buttonText: 'text-white hover:bg-[#0A223E]',
    accentText: 'text-[#0F3057]',
    gradient: 'from-[#0F3057] to-[#0A203B]',
    rawBg: '#F0F7FA'
  },
  lavender: {
    bg: 'bg-[#FAF9FF]',
    primary: '#3B224C',
    primaryBg: 'bg-[#3B224C]',
    secondaryBg: 'bg-[#F3EEFA]',
    textColor: 'text-[#281534]',
    mutedText: 'text-[#6F5D7B]',
    borderColor: 'border-[#DECBEF]',
    accentColor: '#7C3AED',
    accentBg: 'bg-[#EDE9FE]',
    buttonText: 'text-white hover:bg-[#2C1939]',
    accentText: 'text-[#3B224C]',
    gradient: 'from-[#3B224C] to-[#25152F]',
    rawBg: '#FAF9FF'
  },
  crimson: {
    bg: 'bg-[#FFFBFB]',
    primary: '#540B0B',
    primaryBg: 'bg-[#540B0B]',
    secondaryBg: 'bg-[#F5E6E6]',
    textColor: 'text-[#330505]',
    mutedText: 'text-[#7D5353]',
    borderColor: 'border-[#EBCCCC]',
    accentColor: '#900C3F',
    accentBg: 'bg-[#FFDEDE]',
    buttonText: 'text-white hover:bg-[#3E0707]',
    accentText: 'text-[#540B0B]',
    gradient: 'from-[#540B0B] to-[#3B0707]',
    rawBg: '#FFFBFB'
  },
  sunset: {
    bg: 'bg-[#FCFAF2]',
    primary: '#78350F',
    primaryBg: 'bg-[#78350F]',
    secondaryBg: 'bg-[#FEF3C7]',
    textColor: 'text-[#451A03]',
    mutedText: 'text-[#7B593F]',
    borderColor: 'border-[#F59E0B]',
    accentColor: '#D97706',
    accentBg: 'bg-[#FEF3C7]',
    buttonText: 'text-white hover:bg-[#451A03]',
    accentText: 'text-[#78350F]',
    gradient: 'from-[#78350F] to-[#451A03]',
    rawBg: '#FCFAF2'
  }
};

export const FONT_STYLES = {
  modern: {
    display: "font-sans font-bold tracking-tight",
    body: "font-sans leading-relaxed text-base",
    titleFont: "Space Grotesk, sans-serif",
    importUrl: "@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap');"
  },
  editorial: {
    display: "font-serif font-medium tracking-normal",
    body: "font-sans leading-relaxed text-base text-stone-800",
    titleFont: "Playfair Display, serif",
    importUrl: "@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@400;500;600&display=swap');"
  },
  nordic: {
    display: "font-sans uppercase font-light tracking-widest",
    body: "font-sans leading-relaxed text-sm text-neutral-700",
    titleFont: "Outfit, sans-serif",
    importUrl: "@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&family=Inter:wght@300;400;500&display=swap');"
  },
  retro_journal: {
    display: "font-serif italic font-semibold tracking-normal",
    body: "font-serif leading-relaxed text-base text-stone-800",
    titleFont: "Cormorant Garamond, serif",
    importUrl: "@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,650;0,700;1,400&display=swap');"
  },
  futuristic_syne: {
    display: "font-sans font-extrabold tracking-tight uppercase",
    body: "font-sans leading-relaxed text-sm text-neutral-800",
    titleFont: "Syne, sans-serif",
    importUrl: "@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');"
  },
  technical_mono: {
    display: "font-mono font-bold tracking-tight lowercase",
    body: "font-mono leading-relaxed text-xs text-neutral-700",
    titleFont: "JetBrains Mono, monospace",
    importUrl: "@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap');"
  }
};

export function getPresetCopy(spec: Specialization, target: TargetAudience, designerName: string): PortfolioPreset {
  const genericName = designerName || 'Alex Chen';
  
  // Custom texts based on specialization
  let headline = '';
  let subheadline = '';
  let valueProp = '';
  let aboutText = '';
  let projects: Project[] = [];
  let services: Service[] = [];
  let testimonials: Testimonial[] = [];

  // 1. UI & UX Presets
  if (spec === 'UI_UX') {
    if (target === 'STARTUPS') {
      headline = 'Designing interfaces that convert users and skip the visual fluff.';
      subheadline = `Hi, I'm ${genericName}. I build high-converting, venture-backed MVPs, and beautiful, functional design systems that help early-stage startups establish immediate product credibility and scale quickly.`;
      valueProp = 'Startups don\'t have time for slow, rigid agency handoffs. I ship refined Figma architectures, interactive high-fidelity prototypes, and design-to-code guidelines that slash production time by 40% and keep engineering in perfect sync.';
      aboutText = `I started my career coding web products before falling in love with human interaction design. For early-stage companies, visual polish is only 20% of the battle — the other 80% is mapping clean user journeys that eliminate drop-offs and drive user activation. I integrate seamlessly into your Product squads as a fractional product designer who thinks with an engineering mindset.`;
      
      projects = [
        {
          id: 'uiux-st-1',
          client: 'Aura Fintech',
          title: 'Aura Premium Dashboard',
          category: 'Mobile & Web App',
          tagline: 'Reducing digital wallet setup friction to 4.2 seconds.',
          summary: 'Redesigning the onboarding funnel and core balance portfolio UX to optimize for conversion under low network bandwidth conditions.',
          challenge: 'Aura was losing nearly 32% of users during identity verification, causing high acquisition costs and lower active retention rates.',
          solution: 'Designed a micro-stepped verification stream with visual progress tracking, inline validation, and dynamic reactive tips. Consolidated complex charts into a singular visual balance indicator.',
          impactMetrics: ['+48% complete onboardings', 'Reduced setup drop-offs by 60%', 'Voted Product of the Day on ProductHunt'],
          tools: ['Figma', 'Protopie', 'UserTesting', 'Linear'],
          process: [
            { phase: '1. Audit & Heuristics', description: 'Mapped the entire 12-screen onboarding flow and identified heavy system-latency triggers.' },
            { phase: '2. Wireframing & Testing', description: 'Tested 3 variations of progress visuals with a sample group of 140 remote users.' },
            { phase: '3. Materializing Design System', description: 'Built an atomic design system covering light/dark tokens, layout cards, and form inputs.' }
          ],
          visualPrompt: 'fintech_dashboard_design',
          aspect: '16:9'
        },
        {
          id: 'uiux-st-2',
          client: 'Supabase-style Cloud',
          title: 'Quanta Workspace platform',
          category: 'Developer Tool Console',
          tagline: 'Making cloud-resource monitoring elegant and high-density.',
          summary: 'Developing a workspace controller featuring rich interactive canvases, quick command palettes, and custom keybinding setups.',
          challenge: 'Developers were overwhelmed by deep nested drawers. The average time to deploy a database instance took over 4 minutes.',
          solution: 'Mapped an layout using modern high-density structural grids, global spot-search cmd+K launcher, and clean keyboard layouts.',
          impactMetrics: ['Median deployment time down to 42s', '92% premium customer satisfaction score', '+28% monthly active workspace growth'],
          tools: ['Figma', 'Miro', 'Hotjar', 'Lottie'],
          process: [
            { phase: '1. User Interviews', description: 'Conducted live user interviews with 15 lead system operators to grasp their command flows.' },
            { phase: '2. Low-Fidelity Canvas', description: 'Engineered raw whiteboard blueprints with rapid grid blocks for critical data.' },
            { phase: '3. High-Fidelity Specs', description: 'Delivered handoff assets with responsive layout coordinates ready for styled CSS variables.' }
          ],
          visualPrompt: 'cloud_workspace_layout',
          aspect: '16:9'
        }
      ];

      services = [
        {
          id: 'uiux-st-s1',
          title: 'Venture MVP Design Kit',
          description: 'A comprehensive, investor-ready UI/UX flow from wireframes to pitch assets.',
          deliverables: ['Entire Core Prototype (12-18 Screens)', 'Complete Atomic UI Library', 'Logo & Branding Foundations', 'Lottie Micro-animations'],
          startingPrice: '$4,800',
          timeline: '3 Weeks'
        },
        {
          id: 'uiux-st-s2',
          title: 'Conversion Funnel Redesign',
          description: 'In-depth audit and redesign of your key sign-up, checkout, or onboarding layouts.',
          deliverables: ['UX Friction Heatmap Analysis', 'Interactive Figma Prototypes (A/B models)', 'Detailed CRO Implementation Blueprint'],
          startingPrice: '$2,400',
          timeline: '10 Days'
        }
      ];

      testimonials = [
        {
          id: 'uiux-st-t1',
          clientName: 'Siddharth Mehta',
          clientRole: 'Co-Founder & CEO',
          clientCompany: 'Aura Payments',
          avatarSeed: 'sid',
          quote: 'Alex was critical in taking us from seed to our $14 Million Series A. The speed at which they generated functional design systems allowed us to scale development twice as fast.',
          statHighlight: 'Raised $14M Series A'
        },
        {
          id: 'uiux-st-t2',
          clientName: 'Sarah Jenkins',
          clientRole: 'VPE of Product',
          clientCompany: 'Quanta Platform',
          avatarSeed: 'sarah',
          quote: 'Most UX designers just design flat screens. Alex delivered a fully functional workspace engine prototype that worked like a charm inside Figma. High dev-empathy!',
          statHighlight: '+40% Developer Speed'
        }
      ];

    } else if (target === 'LOCAL_COMPANIES') {
      headline = 'Designing intuitive bookings and menus that delight nearby locals.';
      subheadline = `Hi, I'm ${genericName}. I specialize in crafting easy-to-use booking platforms, menus, and local brand portals that convert digital visitors into real-world customers.`;
      valueProp = 'Local users rely on clear hours, instant mobile-friendly checkout, and simple reservation calendars. I design clean reservation funnels that eliminate user annoyance, causing real local bookings to jump significantly.';
      aboutText = `I work with neighborhood restaurants, boutique wellness centers, and premium local service providers. I focus on creating mobile-optimized UX design flows that are incredibly easy for people of all ages to navigate, ensuring a stellar customer experience.`;

      projects = [
        {
          id: 'uiux-lc-1',
          client: 'Sol Collective Wellness',
          title: 'Wellness Portal & Scheduler',
          category: 'Mobile Web App',
          tagline: 'Placing class booking just 2 taps away.',
          summary: 'A friction-free appointment and package scheduler focused on modern physical rehab & yoga centers.',
          challenge: 'Their existing site required patients to fill out heavy multi-page forms, causing a high cart abandonment rate.',
          solution: 'Created a visually responsive, clean wellness app layout with calendar components and fast checkout capabilities.',
          impactMetrics: ['Local class bookings increased by 72%', 'Decreased client booking calls by 55%', '97% user approval rating'],
          tools: ['Figma', 'Webflow', 'Illustrator', 'Miro'],
          process: [
            { phase: '1. Client Mapping', description: 'Reviewed patient friction points during peak lunch-hour booking sessions.' },
            { phase: '2. Wireframing', description: 'Created streamlined checkout routes with integrated package selectors.' },
            { phase: '3. Responsive Style', description: 'Tested layout across 12 mobile viewports to guarantee accessibility.' }
          ],
          visualPrompt: 'wellness_scheduler_mobile',
          aspect: '16:9'
        }
      ];

      services = [
        {
          id: 'uiux-lc-s1',
          title: 'Local Booking Suite',
          description: 'A fully custom visual interface customized for scheduling resources, courses, or events.',
          deliverables: ['Custom Scheduling Interface', 'Mobile UI Prototypes', 'Simple Integration Sandbox'],
          startingPrice: '$2,200',
          timeline: '2 Weeks'
        }
      ];

      testimonials = [
        {
          id: 'uiux-lc-t1',
          clientName: 'Diana Vance',
          clientRole: 'Founder',
          clientCompany: 'Sol Collective',
          avatarSeed: 'diana',
          quote: 'Alex turned our messy booking page into a gorgeous, simple calendar. Our class bookings immediately spiked, and customers keep praising the clean design!',
          statHighlight: '+72% Bookings Growth'
        }
      ];
    } else {
      // Enterprises & International default UI/UX
      headline = 'Human-centered design systems built for global scalability.';
      subheadline = `Hi, I'm ${genericName}. I design world-class web and mobile interfaces that bring clarity to highly complex product systems with precision.`;
      valueProp = 'I build highly scalable typography guidelines, responsive layout flows, and accessible structures conformant to WCAG 2.1 standardizations for multi-tiered global architectures.';
      aboutText = `I have helped multinational companies and scaling enterprises create modular design systems. My focus is on design longevity, design architecture speed, accessibility, and delightful interactive motion.`;

      projects = [
        {
          id: 'uiux-ent-1',
          client: 'Logis Global Supply',
          title: 'Atlas Logistic Portal',
          category: 'Corporate System Console',
          tagline: 'Standardizing track-and-trace metrics for 40,000 global terminals.',
          summary: 'Streamlining cross-national data grid visualization for rapid status dispatch and flight delays.',
          challenge: 'Terminal managers relied on highly cluttered screens, leading to slow custom exports and frequent cargo handling errors.',
          solution: 'Engineered high-contrast dark theme views, streamlined tabular information styling, and customizable filter tags.',
          impactMetrics: ['Saved 1.2 hrs per shift per terminal', '99.8% visual layout compliance with audit metrics', 'Lowered cargo dispatch errors by 34%'],
          tools: ['Figma', 'Storybook', 'WCAG Audits', 'Hotjar'],
          process: [
            { phase: '1. On-site Shadowing', description: 'Observed active cargo managers under intense high-glare environments.' },
            { phase: '2. Accessibility Tests', description: 'Verified contrast standards across colorblind and low-vision display settings.' }
          ],
          visualPrompt: 'logistics_dashboard_grid',
          aspect: '16:9'
        }
      ];

      services = [
        {
          id: 'uiux-ent-s1',
          title: 'Design System Set-Up',
          description: 'A centralized, tokenized UI system mapped in Figma and fully mirrored in code spec cards.',
          deliverables: ['Central Component Assembly (Figma)', 'Light/Dark Theme Configs', 'Handoff guides & code variables'],
          startingPrice: '$8,500',
          timeline: '4 Weeks'
        }
      ];

      testimonials = [
        {
          id: 'uiux-ent-t1',
          clientName: 'Marcus Vance',
          clientRole: 'Chief Product Architect',
          clientCompany: 'Logis Group',
          avatarSeed: 'marcus',
          quote: 'Alex has built a truly world-class UI infrastructure for us. Our developer teams can now launch complete, accessible dashboard modules in hours rather than weeks.',
          statHighlight: 'Saved 280+ Dev Hours'
        }
      ];
    }
  }

  // 2. Web Design Presets
  else if (spec === 'WEB_DESIGN') {
    if (target === 'STARTUPS') {
      headline = 'The digital face of software products trying to capture early markets.';
      subheadline = `Hi, I'm ${genericName}. I build highly interactive, responsive, and performance-forward websites that present scaling SaaS products as established industry leaders.`;
      valueProp = 'Static, templated pages don\'t tell an engaging story. I engineer dynamic interactions, visual animations, and responsive bento grids that communicate your unique product value and double conversion rates.';
      aboutText = `I merge premium typography, interactive layouts, and SEO performance in one complete package. Working closely with high-growth startup leaders, I translate abstract technological frameworks into intuitive visual stories that capture client attention immediately.`;

      projects = [
        {
          id: 'web-st-1',
          client: 'Vectra Analytics',
          title: 'Vectra Cloud Hub Site',
          category: 'SaaS Marketing Website',
          tagline: 'Unifying machine learning tools in an elegant, responsive showcase.',
          summary: 'An interaction-heavy showcase page with animated code blocks, responsive pricing sliders, and beautiful visual bento grids.',
          challenge: 'Vectra was losing prospective enterprise leads because their homepage looked overly technical and difficult to grasp.',
          solution: 'Structured a clear narrative flow using beautiful modern 3D graphics, interactive query simulators, and high-fidelity call-to-actions.',
          impactMetrics: ['Marketing pipeline demo leads jumped by 142%', 'Reduced average bounce rates by 44%', 'Awarded Awwwards Mobile Site of the Day'],
          tools: ['Figma', 'Webflow', 'Tailwind', 'Motion'],
          process: [
            { phase: '1. Brand Alignment', description: 'Re-framed their copy, typography, and visual assets around high-performance clouds.' },
            { phase: '2. Interaction Blueprints', description: 'Tested user scroll triggers to ensure continuous attention.' }
          ],
          visualPrompt: 'landing_page_bento',
          aspect: '16:9'
        }
      ];

      services = [
        {
          id: 'web-st-s1',
          title: 'Premium SaaS Site Launch',
          description: 'A top-tier marketing landing page built to turn cold traffic into excited product trial signups.',
          deliverables: ['Custom Sitemap Strategy', 'High-fidelity Figma Layout', 'Fully responsive Webflow or Tailwind code', 'Search-engine performance optimization'],
          startingPrice: '$3,800',
          timeline: '3 Weeks'
        }
      ];

      testimonials = [
        {
          id: 'web-st-t1',
          clientName: 'Helena Thorne',
          clientRole: 'VP of Product Growth',
          clientCompany: 'Vectra AI',
          avatarSeed: 'helena',
          quote: 'We saw a massive increase in commercial sales interest from the moment the new homepage launched. The interactive animations made our product look futuristic yet highly intuitive.',
          statHighlight: '+142% Demo Bookings'
        }
      ];
    } else {
      // Businesses / Local / International default Web Design
      headline = 'Unforgettable custom websites designed to convert.';
      subheadline = `Hi, I'm ${genericName}. I design world-class websites that tell your brand's unique story and turn digital visitors into organic growth.`;
      valueProp = 'I focus on beautiful editorial typography, high-contrast visual styling, and solid responsive code layout ensuring your business stands out across all display devices.';
      aboutText = `I provide end-to-end design and coding expertise for premium creators, high-profile firms, and boutique studios worldwide. My focus is always on visual beauty blended with high performance.`;

      projects = [
        {
          id: 'web-gen-1',
          client: 'Crest Architects',
          title: 'Crest Architecture Studio Website',
          category: 'Editorial Portfolio Site',
          tagline: 'Presenting spatial masterpieces on an sleek digital grid.',
          summary: 'An elegant minimal, full-screen slider and editorial layout that highlights premium architectural photography with absolute clarity.',
          challenge: 'Their existing site compressed images and layout elements too tightly, neglecting the expansive quality of their real-world builds.',
          solution: 'Structured a gorgeous layout using high negative-space ratios, custom font pairings, and fluid horizontal smooth scrolls.',
          impactMetrics: ['Average page session time increased by 3.5x', 'High-quality residential inquiries up by 84%', '100% Core Web Vitals score index'],
          tools: ['Figma', 'Webflow', 'Photoshop', 'Lottie'],
          process: [
            { phase: '1. Portfolio Strategy', description: 'Curated 8 cornerstone architectural masterpieces for prominent display.' },
            { phase: '2. Layout & Harmony', description: 'Applied a clean layout grid matching physical blueprint ratios.' }
          ],
          visualPrompt: 'architecture_website_gallery',
          aspect: '16:9'
        }
      ];

      services = [
        {
          id: 'web-gen-s1',
          title: 'Boutique Custom Site Package',
          description: 'An executive-level corporate portal designed with custom digital layouts and animations.',
          deliverables: ['Complete Sitemap & Strategy', 'Distinct Typography & Graphic Set', 'Fully coded responsive interface', 'Full Web hosting assistance'],
          startingPrice: '$2,900',
          timeline: '18 Days'
        }
      ];

      testimonials = [
        {
          id: 'web-gen-t1',
          clientName: 'Nate Sterling',
          clientRole: 'Managing Director',
          clientCompany: 'Crest Studio',
          avatarSeed: 'nate',
          quote: 'Alex doesn\'t build typical websites. They built an elegant digital gallery that has perfectly captured the attention of our luxury private clients.',
          statHighlight: '3.5x Session Duration'
        }
      ];
    }
  }

  // 3. Graphic Design Presets
  else if (spec === 'GRAPHIC_DESIGN') {
    headline = 'Visual identities that bridge editorial elegance and commercial impact.';
    subheadline = `Hi, I'm ${genericName}. I craft beautiful print visual systems, packaging, marketing collateral, and brand assets that carve a distinct place in your target market.`;
    valueProp = 'I construct strong layouts, strict typographical grids, and beautiful packaging structures that translate custom brand ideas into solid, high-end consumer experiences.';
    aboutText = `Having collaborated with publishing firms, boutique skincare brands, and corporate marketing teams, I understand visual hierarchy. I work with clients to build distinct brand assets that establish premium value.`;

    projects = [
      {
        id: 'graphic-1',
        client: 'Meridian Skincare',
        title: 'Meridian Skincare Packaging Framework',
        category: 'Packaging & Art Direction',
        tagline: 'Translating mineral purity into high-tactility premium retail boxes.',
        summary: 'A minimalist print layout, selecting elegant textured boxes and fine embossing specs for luxury organic cosmetics.',
        challenge: 'The market was flooded with standard white skincare canisters, rendering Meridian invisible on crowded boutique shelves.',
        solution: 'Developed a rich color palette utilizing warm earth tones, elegant serif typography, and tactile uncoated paper specs.',
        impactMetrics: ['Retained prime shelf positioning at 4 new major retail outlets', 'Organic social media visual shares spiked by 210%', '100% sustainable paper components compliance'],
        tools: ['Adobe Illustrator', 'Photoshop', 'Keyshot', 'InDesign'],
        process: [
          { phase: '1. Material Discovery', description: 'Sourced textured linen papers to maximize physical holding pleasure.' },
          { phase: '2. Vector Layouts', description: 'Developed highly balanced grid boxes using precise typographic tracking ratios.' }
        ],
        visualPrompt: 'cosmetics_box_packaging',
        aspect: '16:9'
      }
    ];

    services = [
      {
        id: 'graphic-s1',
        title: 'Brand Collateral Package',
        description: 'Complete suite of physical and digital assets tailored to support your market campaigns.',
        deliverables: ['Custom packaging die-cut guide templates', 'Social media master layout grids', 'Marketing banners & typography guidelines', 'Complete print production setup files'],
        startingPrice: '$2,800',
        timeline: '2 Weeks'
      }
    ];

    testimonials = [
      {
        id: 'graphic-t1',
        clientName: 'Cecilia Russo',
        clientRole: 'Director of Marketing',
        clientCompany: 'Meridian Organics',
        avatarSeed: 'cecilia',
        quote: 'Alex completely revolutionized our product packaging. The custom boxes they designed look like luxurious design pieces rather than simple skincare containers.',
        statHighlight: '+210% Aesthetic Social Shares'
      }
    ];
  }

  // 4. Logo & Brand Design Presets
  else if (spec === 'LOGO_BRAND') {
    headline = 'Logos and brand strategies that become recognizable industry symbols.';
    subheadline = `Hi, I'm ${genericName}. I specialized in establishing clean brand architectures, timeless logo assets, and extensive guideline manuals for businesses seeking long-term growth.`;
    valueProp = 'A great logo is an investment in consumer memory. I design geometric, scalable, and trademark-stable visual marks that work flawlessly from 16px digital icons to large outdoor billboards.';
    aboutText = `I practice architectural branding. I dissect your target audience, identify visual niches, and construct a highly cohesive identity system. Every color choice, line weight, and typestyle is chosen with clear commercial intent.`;

    projects = [
      {
        id: 'logo-1',
        client: 'Verdant Agritech',
        title: 'Verdant Brand Architecture',
        category: 'Brand Identity System',
        tagline: 'Repositioning modern agricultural tech with a bold, clean leaf monogram.',
        summary: 'Designing a dynamic, geometric corporate mark and a comprehensive 80-page brand guide covering print, gear, and digital variables.',
        challenge: 'Verdant looked like a stale, traditional utility rather than a cutting-edge green technology leader, limiting enterprise appeal.',
        solution: 'Engineered a leaf-based monogram system integrated with custom modern typography and a highly vibrant organic green color scheme.',
        impactMetrics: ['Helped team secure premium enterprise partnerships', 'Average brand recall scoring increased by 84%', '100% client implementation speed via cloud guidelines'],
        tools: ['Illustrator', 'FontLab', 'Dimension', 'Figma'],
        process: [
          { phase: '1. Strategy Discovery', description: 'Identified the core enterprise buyers and extracted central brand keywords.' },
          { phase: '2. Monogram Prototyping', description: 'Tested 40+ dynamic logo variants to ensure vector scalability and legibility.' }
        ],
        visualPrompt: 'agritech_logo_vector',
        aspect: '16:9'
      }
    ];

    services = [
      {
        id: 'logo-s1',
        title: 'Brand Identity Masterclass',
        description: 'Full startup or enterprise identity system built from underlying values to polished customer touchpoints.',
        deliverables: ['Primary, Secondary, and Monogram Marks', 'Custom Curated Typography Set', 'Full Digital/Print Styling Guide', 'Business card and stationary mockup sets'],
        startingPrice: '$3,500',
        timeline: '3 Weeks'
      }
    ];

    testimonials = [
      {
        id: 'logo-t1',
        clientName: 'Raymond Kohl',
        clientRole: 'VP of Development',
        clientCompany: 'Verdant Agritech',
        avatarSeed: 'raymond',
        quote: 'The brand guidelines document Alex built is incredibly robust. Our teams now have immediate answers for every single asset we generate across our global offices.',
        statHighlight: '84% Brand Recall Improvement'
      }
    ];
  }

  // 5. Interior Design Presets
  else if (spec === 'INTERIOR_DESIGN') {
    headline = 'Spatial environments designed to maximize functional workflow and beauty.';
    subheadline = `Hi, I'm ${genericName}. I engineer highly detailed, beautiful commercial and high-end residential interiors that elevate physical lifestyle, focus, and visual appeal.`;
    valueProp = 'Physical spaces shape human behavior. I construct spatial blueprints, custom acoustic allocations, and refined finish palettes that match your lifestyle and drive foot traffic.';
    aboutText = `Specializing in sleek modern offices, boutique shops, and luxurious private spaces, I merge structural flow with beautiful architectural styling. I assist clients in crafting environments they love to work and live in.`;

    projects = [
      {
        id: 'interior-1',
        client: 'Opal Co-working Hub',
        title: 'Opal Workspace spatial design',
        category: 'Commercial Interior Plan',
        tagline: 'Designing a modern workspace focused on deep acoustic focus and natural light flow.',
        summary: 'Constructing spatial flow plans for an agile 30,000 sq ft office center including curated furniture, lighting, and finishes.',
        challenge: 'A massive industrial hall felt cold and suffered heavy acoustic echo, hurting tenant focus and desks retention.',
        solution: 'Divided layouts using acoustic ribbed screens, custom warm lighting, natural timber arrays, and lush built-in green zones.',
        impactMetrics: ['Average workspace retention rate jumped to 94%', 'Improved spatial acoustics by 48%', 'Shortlisted for Workspace Architecture of the Year'],
        tools: ['AutoCAD', 'SketchUp', 'V-Ray', 'Blender'],
        process: [
          { phase: '1. Flow Diagnostics', description: 'Mapped desk noise pathways and spatial foot traffic throughout the open hall.' },
          { phase: '2. 3D Mood Rendering', description: 'Delivered high-realism rendering boards to help stakeholders view finishes.' }
        ],
        visualPrompt: 'workspace_interior_rendering',
        aspect: '16:9'
      }
    ];

    services = [
      {
        id: 'interior-s1',
        title: 'Retail / Office Concept Design',
        description: 'A comprehensive creative layout plan featuring 3D visuals, furniture sheets, and accurate materials sourcing lists.',
        deliverables: ['Accurate 2D Layout & Flow Map', '3 Photo-realistic 3D Render views', 'Sourced Furniture, Finishes, & Lighting lists'],
        startingPrice: '$4,600',
        timeline: '4 Weeks'
      }
    ];

    testimonials = [
      {
        id: 'interior-t1',
        clientName: 'Eleanor Blake',
        clientRole: 'CEO & Founder',
        clientCompany: 'Opal Workspaces',
        avatarSeed: 'eleanor',
        quote: 'Alex turned an echoey industrial warehouse into an inspiring workspace. Tenants absolutely love the quiet focus zones and organic lighting layouts.',
        statHighlight: '94% Workspace Seat Rent'
      }
    ];
  }

  // Adjust Project Title or Service Pricing dynamically based on Target Audience to fine-case custom details!
  let audienceMod = '';
  if (target === 'STARTUPS') audienceMod = ' (Startup MVP Edition)';
  if (target === 'LOCAL_COMPANIES') audienceMod = ' (Local Brand System)';
  if (target === 'ENTERPRISES') audienceMod = ' (Enterprise Suite)';
  if (target === 'INTERNATIONAL') audienceMod = ' (Global Release)';

  projects = projects.map(p => ({
    ...p,
    title: p.title + (target === 'STARTUPS' ? ' - Startup Launch' : target === 'ENTERPRISES' ? ' - Corporate Spec' : '')
  }));

  return {
    headline,
    subheadline,
    valueProp,
    aboutText,
    skills: SKILL_PRESETS[spec].skills,
    tools: SKILL_PRESETS[spec].tools,
    projects,
    services,
    testimonials
  };
}
