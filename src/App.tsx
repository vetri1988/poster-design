import { useState, useEffect, useRef, useTransition, ChangeEvent } from 'react';
import { 
  PosterState, 
  ServiceItem, 
  BackgroundThemeId, 
  FontPresetId, 
  LayoutPresetId 
} from './types';
import { 
  BACKGROUND_THEMES, 
  FONT_PRESETS, 
  INSTANT_TEMPLATES, 
  SAMPLE_PORTRAITS 
} from './utils/presets';
import { drawPoster } from './utils/posterRenderer';
import { IconType } from './utils/canvasIcons';
import { 
  Sparkles, 
  Download, 
  RefreshCw, 
  Plus, 
  Trash2, 
  Upload, 
  Image as ImageIcon, 
  ArrowRight, 
  Settings, 
  Briefcase, 
  Palette, 
  HeartHandshake, 
  CheckCircle,
  FileDown,
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react';

export default function App() {
  // Pre-load Vetrivel Template as initial state
  const [state, setState] = useState<PosterState>(INSTANT_TEMPLATES[1].state);
  
  // App UI tabs state
  const [activeTab, setActiveTab] = useState<'presets' | 'content' | 'profile' | 'services' | 'design'>('presets');
  
  // Interactive list adding fields
  const [newServiceTitle, setNewServiceTitle] = useState('');
  const [newServiceIcon, setNewServiceIcon] = useState<IconType>('target');
  
  // Live Preloaded HTMLImageElement for portrait
  const [loadedPortraitImg, setLoadedPortraitImg] = useState<HTMLImageElement | null>(null);
  const [isPortraitLoading, setIsPortraitLoading] = useState(false);

  // Live Preloaded HTMLImageElement for custom logo
  const [loadedLogoImg, setLoadedLogoImg] = useState<HTMLImageElement | null>(null);
  const [isLogoLoading, setIsLogoLoading] = useState(false);

  const [, startTransition ] = useTransition();

  // Export configuration
  const [exportRes, setExportRes] = useState<'1x' | '2x'>('2x'); // 2x represent the high quality studio 2400x2400
  const [exportFormat, setExportFormat] = useState<'image/png' | 'image/jpeg'>('image/png');

  // Canvas Refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Available Icon selection preset lists for user flexibility
  const AVAILABLE_ICONS: { label: string; value: IconType }[] = [
    { label: 'Megaphone (Marketing)', value: 'megaphone' },
    { label: 'Screen Wireframe', value: 'monitor' },
    { label: 'Code Brackets', value: 'code' },
    { label: 'NFC Wireless Card', value: 'nfc' },
    { label: 'Thumbs Up', value: 'thumbs_up' },
    { label: 'Pencil Write', value: 'pencil' },
    { label: 'Magnifying Glass', value: 'search' },
    { label: 'Phone Handset', value: 'phone' },
    { label: 'Pin Teardrop', value: 'map_pin' },
    { label: 'Speed Rocket', value: 'rocket' },
    { label: 'Target Point', value: 'target' },
    { label: 'Lightbulb Gear', value: 'bulb' },
    { label: 'Rising Chart', value: 'chart' },
    { label: 'Secure Shield', value: 'shield' },
    { label: 'Star Rating', value: 'star' },
    { label: 'Award Ribbon', value: 'award' },
    { label: 'Briefcase / Pack', value: 'logo' },
    { label: 'Global Globe', value: 'globe' },
    { label: 'Avatar User', value: 'user' },
    { label: 'Message Envelope', value: 'mail' },
  ];

  // Load portrait state image element
  useEffect(() => {
    let active = true;
    const src = state.profileImage || SAMPLE_PORTRAITS.corporate; // fallback
    
    if (state.useDefaultAvatar) {
      setLoadedPortraitImg(null);
      return;
    }

    setIsPortraitLoading(true);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    img.onload = () => {
      if (active) {
        setLoadedPortraitImg(img);
        setIsPortraitLoading(false);
        triggerCanvasRedraw();
      }
    };
    img.onerror = () => {
      if (active) {
        console.warn('Could not load portrait image URL, drawing fallback avatar instead.');
        setLoadedPortraitImg(null);
        setIsPortraitLoading(false);
      }
    };

    return () => {
      active = false;
    };
  }, [state.profileImage, state.useDefaultAvatar]);

  // Load custom logo state image element
  useEffect(() => {
    let active = true;
    if (!state.customLogoUrl) {
      setLoadedLogoImg(null);
      return;
    }

    setIsLogoLoading(true);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = state.customLogoUrl;
    img.onload = () => {
      if (active) {
        setLoadedLogoImg(img);
        setIsLogoLoading(false);
        triggerCanvasRedraw();
      }
    };
    img.onerror = () => {
      if (active) {
        console.warn('Could not load custom logo image, drawing vector instead.');
        setLoadedLogoImg(null);
        setIsLogoLoading(false);
      }
    };

    return () => {
      active = false;
    };
  }, [state.customLogoUrl]);

  // Redraw Canvas on any modification
  const triggerCanvasRedraw = () => {
    if (canvasRef.current) {
      drawPoster(canvasRef.current, state, loadedPortraitImg, loadedLogoImg);
    }
  };

  // Bind redraw to State changes
  useEffect(() => {
    // Redraw once fonts are loaded
    if (document.fonts) {
      document.fonts.ready.then(() => {
        triggerCanvasRedraw();
      });
    }
    
    // Fallback timer for safe redraw
    const timer = setTimeout(() => {
      triggerCanvasRedraw();
    }, 400);

    return () => clearTimeout(timer);
  }, [state, loadedPortraitImg, loadedLogoImg]);

  // Handle local image uploads via file input
  const handlePortraitUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const stringResult = event.target.result as string;
          setState((prev) => ({
            ...prev,
            profileImage: stringResult,
            useDefaultAvatar: false
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle local logo uploads via file input
  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const stringResult = event.target.result as string;
          setState((prev) => ({
            ...prev,
            customLogoUrl: stringResult
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveLogo = () => {
    setState((prev) => ({
      ...prev,
      customLogoUrl: null
    }));
  };

  // Update specific field inside poster state
  const updateField = (key: keyof PosterState, value: unknown) => {
    setState((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  // Services Interactive management
  const handleAddService = () => {
    if (!newServiceTitle.trim()) return;
    const newItem: ServiceItem = {
      id: Date.now().toString(),
      title: newServiceTitle.trim(),
      icon: newServiceIcon
    };
    setState(prev => ({
      ...prev,
      services: [...prev.services, newItem]
    }));
    setNewServiceTitle('');
  };

  const handleRemoveService = (id: string) => {
    setState(prev => ({
      ...prev,
      services: prev.services.filter(s => s.id !== id)
    }));
  };

  const handleResetServices = () => {
    setState(prev => ({
      ...prev,
      services: INSTANT_TEMPLATES[0].state.services
    }));
  };

  // Preset quick load
  const loadPreset = (presetState: PosterState) => {
    startTransition(() => {
      setState(presetState);
    });
  };

  // Trigger high-quality file export downloading
  const handleDownloadPoster = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // To ensure perfect "high-quality file", let's render a separate, ultra-high resolution offscreen canvas scale
    const exportMultiplier = exportRes === '2x' ? 2 : 1; // 1x = 1200px, 2x = 2400px!
    const offscreenCanvas = document.createElement('canvas');
    offscreenCanvas.width = 1200 * exportMultiplier;
    offscreenCanvas.height = 1200 * exportMultiplier;
    
    const offscreenCtx = offscreenCanvas.getContext('2d');
    if (!offscreenCtx) return;

    // Scaling the draw operation
    offscreenCtx.scale(exportMultiplier, exportMultiplier);
    
    // Draw onto the high-res canvas
    drawPoster(offscreenCanvas, state, loadedPortraitImg, loadedLogoImg);

    // Get Data URL
    const fileExtension = exportFormat === 'image/png' ? 'png' : 'jpeg';
    const dataUrl = offscreenCanvas.toDataURL(exportFormat, 0.95);

    // Trigger instant browser download trigger
    const link = document.createElement('a');
    const sanitizedName = state.profileName.toLowerCase().replace(/[^a-z0-9]/g, '_');
    const sanitizedTitle = state.logoTextPrimary.toLowerCase().replace(/[^a-z0-9]/g, '_');
    link.download = `${sanitizedName}_${sanitizedTitle}_poster.${fileExtension}`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Current active theme colors
  const activeContrastTheme = BACKGROUND_THEMES.find(t => t.id === state.backgroundThemeId) || BACKGROUND_THEMES[0];

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#E0E0E0] flex flex-col font-sans antialiased">
      {/* Upper Navigation Banner */}
      <header className="h-16 border-b border-[#2A2A2A] flex items-center justify-between px-6 bg-[#161616] sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-sm shrink-0 overflow-hidden bg-white flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="48" fill="white" />
              <line x1="22" y1="18" x2="22" y2="82" stroke="#B91C1C" strokeWidth="4.5" strokeLinecap="round"/>
              <line x1="20" y1="82" x2="82" y2="82" stroke="#B91C1C" strokeWidth="4.5" strokeLinecap="round"/>
              <rect x="28" y="66" width="7" height="16" fill="#DC2626" rx="1.5"/>
              <rect x="39" y="58" width="7" height="24" fill="#DC2626" rx="1.5"/>
              <rect x="50" y="49" width="7" height="33" fill="#DC2626" rx="1.5"/>
              <rect x="61" y="39" width="7" height="43" fill="#DC2626" rx="1.5"/>
              <rect x="72" y="28" width="7" height="54" fill="#DC2626" rx="1.5"/>
              <path d="M 24 58 Q 50 50 78 18" stroke="#D97706" strokeWidth="5" fill="none" strokeLinecap="round"/>
              <polygon points="78,18 64,21 75,32" fill="#D97706" />
            </svg>
          </div>
          <div className="flex flex-col">
            <h1 className="font-extrabold tracking-tighter text-lg leading-none text-white flex items-center gap-2">
              BRANDSTACK
              <span className="text-[9px] bg-amber-500 text-black font-mono px-1.5 py-0.5 rounded-sm font-bold uppercase tracking-wider">
                POSTER MAKER
              </span>
            </h1>
            <p className="text-[9px] text-gray-500 uppercase tracking-widest font-mono mt-0.5">
              High-DPI Template Engine
            </p>
          </div>
        </div>
        
        {/* Rapid Presets Indicator Header block */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-gray-500 font-bold tracking-widest uppercase hidden md:inline">Fast Presets:</span>
          <div className="flex gap-1.5">
            {INSTANT_TEMPLATES.map((templ, idx) => (
              <button
                key={idx}
                onClick={() => loadPreset(templ.state)}
                className="text-xs bg-[#222] hover:bg-white hover:text-black text-gray-300 font-bold px-3 py-1.5 rounded-sm transition border border-[#333]"
                title={templ.description}
              >
                {templ.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Grid Application Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Control Settings Panel (cols: 5) */}
        <section className="lg:col-span-5 bg-[#161616] border border-[#2A2A2A] rounded-sm flex flex-col h-[calc(100vh-140px)] min-h-[580px] lg:sticky lg:top-20">
          
          {/* Workspace category tabs headings */}
          <div className="grid grid-cols-5 border-b border-[#2A2A2A] text-center text-[10px] uppercase font-bold tracking-wider bg-[#101010]">
            <button
              onClick={() => setActiveTab('presets')}
              className={`py-3 transition flex flex-col items-center justify-center gap-1.5 border-b-2 ${
                activeTab === 'presets' 
                  ? 'border-white text-white bg-[#1A1A1A]' 
                  : 'border-transparent text-gray-500 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Presets</span>
            </button>
            <button
              onClick={() => setActiveTab('content')}
              className={`py-3 transition flex flex-col items-center justify-center gap-1.5 border-b-2 ${
                activeTab === 'content' 
                  ? 'border-white text-white bg-[#1A1A1A]' 
                  : 'border-transparent text-gray-500 hover:text-white'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Slogans</span>
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`py-3 transition flex flex-col items-center justify-center gap-1.5 border-b-2 ${
                activeTab === 'profile' 
                  ? 'border-white text-white bg-[#1A1A1A]' 
                  : 'border-transparent text-gray-500 hover:text-white'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Portrait</span>
            </button>
            <button
              onClick={() => setActiveTab('services')}
              className={`py-3 transition flex flex-col items-center justify-center gap-1.5 border-b-2 ${
                activeTab === 'services' 
                  ? 'border-white text-white bg-[#1A1A1A]' 
                  : 'border-transparent text-gray-500 hover:text-white'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Services</span>
            </button>
            <button
              onClick={() => setActiveTab('design')}
              className={`py-3 transition flex flex-col items-center justify-center gap-1.5 border-b-2 ${
                activeTab === 'design' 
                  ? 'border-white text-white bg-[#1A1A1A]' 
                  : 'border-transparent text-gray-500 hover:text-white'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Design</span>
            </button>
          </div>

          {/* Form scroll container */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            
            {/* TAB: PRESETS */}
            {activeTab === 'presets' && (
              <div className="space-y-4 animate-fade-in">

                <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">
                  Select a Base Poster Template Structure
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {INSTANT_TEMPLATES.map((tmpl, idx) => (
                    <button
                      key={idx}
                      onClick={() => loadPreset(tmpl.state)}
                      className={`text-left p-4 rounded-sm border transition group ${
                        state.backgroundThemeId === tmpl.state.backgroundThemeId && 
                        state.layoutPresetId === tmpl.state.layoutPresetId
                          ? 'bg-[#222] border-white'
                          : 'bg-[#101010] hover:bg-[#1C1C1C] border-[#2A2A2A]'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-sm text-white group-hover:text-white transition">
                          {tmpl.name}
                        </span>
                        <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-white" />
                      </div>
                      <p className="text-xs text-gray-400">{tmpl.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: CONTENT & SLOGANS */}
            {activeTab === 'content' && (
              <div className="space-y-5 animate-fade-in">
                 {/* Company Branding logo rows */}
                <div className="space-y-3">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    Corporate Branding Identity
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1">Logo Line 1 (White/Pr)</label>
                      <input
                        type="text"
                        value={state.logoTextPrimary}
                        onChange={(e) => updateField('logoTextPrimary', e.target.value)}
                        className="w-full bg-[#222] border border-[#333] rounded-sm px-3 py-2 text-sm text-white focus:outline-none focus:border-white"
                        placeholder="logo first text"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1">Logo Line 2 (Accent)</label>
                      <input
                        type="text"
                        value={state.logoTextSecondary}
                        onChange={(e) => updateField('logoTextSecondary', e.target.value)}
                        className="w-full bg-[#222] border border-[#333] rounded-sm px-3 py-2 text-sm text-white focus:outline-none focus:border-white"
                        placeholder="logo second text"
                      />
                    </div>
                  </div>

                  {/* Corporate Custom Logo Upload module */}
                  <div className="bg-[#101010] p-4 rounded-sm border border-[#2A2A2A] flex items-center gap-4 mt-3">
                    <div className="w-16 h-16 rounded-sm overflow-hidden bg-[#222] border-2 border-white flex items-center justify-center shrink-0 shadow-inner">
                      {isLogoLoading ? (
                        <span className="text-[8px] font-mono text-gray-500 font-bold uppercase tracking-widest animate-pulse">Loading</span>
                      ) : state.customLogoUrl ? (
                        <img 
                          src={state.customLogoUrl} 
                          alt="Custom logo badge preview"
                          className="w-full h-full object-contain p-1" 
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="text-[8px] text-gray-500 font-mono font-bold uppercase tracking-widest text-center">
                          Default<br />Vector
                        </div>
                      )}
                    </div>
                    
                    <div className="space-y-1.5 flex-1 w-full text-left">
                      <div className="text-xs text-gray-400 leading-relaxed">
                        Upload custom branding logo image (PNG/JPG). Transparent vector graphics appear best with layout sweeps.
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-2">
                        {/* Hidden input trigger */}
                        <label className="cursor-pointer bg-[#222] hover:bg-white hover:text-black text-white border border-[#333] px-3 py-1.5 rounded-sm text-xs font-semibold flex items-center gap-1.5 transition">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload custom logo</span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            onChange={handleLogoUpload} 
                            className="hidden" 
                          />
                        </label>
                        
                        {state.customLogoUrl && (
                          <button
                            onClick={handleRemoveLogo}
                            className="px-3 py-1.5 rounded-sm text-xs font-semibold border border-red-900/50 bg-transparent text-red-400 hover:bg-red-950/40 transition"
                          >
                            Remove Logo
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Headline texts */}
                <div className="space-y-3">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    Hero Headline Message
                  </h3>
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-xs font-semibold text-gray-400">Main Slogan Title</label>
                      <span className="text-[10px] text-white font-mono uppercase">Use **text** for accent color highlight!</span>
                    </div>
                    <input
                      type="text"
                      value={state.headline}
                      onChange={(e) => updateField('headline', e.target.value)}
                      className="w-full bg-[#222] border border-[#333] rounded-sm px-3 py-2 text-sm text-white focus:outline-none focus:border-white font-semibold"
                      placeholder="e.g. Let's Grow **Your Business**"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">Subtitle Body Narrative</label>
                    <textarea
                      value={state.subtext}
                      onChange={(e) => updateField('subtext', e.target.value)}
                      rows={3}
                      className="w-full bg-[#222] border border-[#333] rounded-sm px-3 py-2 text-sm text-white focus:outline-none focus:border-white leading-normal"
                      placeholder="Describe target business explore parameters"
                    />
                  </div>
                </div>

                {/* Side Callout blocks */}
                <div className="space-y-3 border-t border-[#2A2A2A] pt-4">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    Side Banner Pitch Slogans
                  </h3>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">Box Header Title</label>
                    <input
                      type="text"
                      value={state.sideCalloutHeading}
                      onChange={(e) => updateField('sideCalloutHeading', e.target.value)}
                      className="w-full bg-[#222] border border-[#333] rounded-sm px-3 py-2 text-sm text-white focus:outline-none focus:border-white font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">Box Description List</label>
                    <input
                      type="text"
                      value={state.sideCalloutText}
                      onChange={(e) => updateField('sideCalloutText', e.target.value)}
                      className="w-full bg-[#222] border border-[#333] rounded-sm px-3 py-2 text-sm text-white focus:outline-none focus:border-white text-xs"
                    />
                  </div>
                </div>

                {/* Footer labels */}
                <div className="space-y-3 border-t border-[#2A2A2A] pt-4">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    Footer Contact Information
                  </h3>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">Corporate Physical Office Address</label>
                    <input
                      type="text"
                      value={state.footerAddress}
                      onChange={(e) => updateField('footerAddress', e.target.value)}
                      className="w-full bg-[#222] border border-[#333] rounded-sm px-3 py-2 text-sm text-white focus:outline-none focus:border-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">Highlight Slogan Bar Text (Rocket)</label>
                    <input
                      type="text"
                      value={state.footerSlogan}
                      onChange={(e) => updateField('footerSlogan', e.target.value)}
                      className="w-full bg-[#222] border border-[#333] rounded-sm px-3 py-2 text-sm text-white focus:outline-none focus:border-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB: PORTRAIT & HIGHLIGHTS */}
            {activeTab === 'profile' && (
              <div className="space-y-5 animate-fade-in">
                
                {/* Team photo portrait block */}
                <div className="space-y-4">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    Representative / Executive Headshot
                  </h3>

                  {/* Profile photo controls card */}
                  <div className="bg-[#101010] p-4 rounded-sm border border-[#2A2A2A] flex flex-col md:flex-row items-center gap-4">
                    <div className="w-24 h-24 rounded-full overflow-hidden bg-[#222] border-2 border-white flex items-center justify-center shrink-0 shadow-inner">
                      {state.useDefaultAvatar ? (
                        <div className="bg-[#1A1A1A] w-full h-full flex flex-col items-center justify-center text-[10px] font-mono text-gray-400">
                          <span>FALLBACK</span>
                          <span className="text-[8px] text-white font-bold uppercase tracking-widest mt-0.5">Procedural</span>
                        </div>
                      ) : state.profileImage ? (
                        <img 
                          src={state.profileImage} 
                          alt="Preloaded profile preview"
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <ImageIcon className="w-8 h-8 text-[#555]" />
                      )}
                    </div>
                    
                    <div className="space-y-2 flex-1 w-full text-center md:text-left">
                      <div className="text-xs text-gray-400">
                        Upload custom portrait files (JPG/PNG). Image is automatically circled & cropped around center bounds.
                      </div>
                      
                      <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                        {/* Hidden input trigger */}
                        <label className="cursor-pointer bg-[#222] hover:bg-white hover:text-black text-white border border-[#333] px-3 py-1.5 rounded-sm text-xs font-semibold flex items-center gap-1.5 transition">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Browse Local</span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            onChange={handlePortraitUpload} 
                            className="hidden" 
                          />
                        </label>
                      </div>
                    </div>
                  </div>


                </div>

                {/* Profile details */}
                <div className="space-y-3">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-500 pt-2 border-t border-[#2A2A2A]">
                    Representative Name & Position Card
                  </h3>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">Representative Full Name</label>
                    <input
                      type="text"
                      value={state.profileName}
                      onChange={(e) => updateField('profileName', e.target.value)}
                      className="w-full bg-[#222] border border-[#333] rounded-sm px-3 py-2 text-sm text-white focus:outline-none focus:border-white font-semibold"
                      placeholder="e.g. Vetrivel"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1">Designation Label</label>
                      <input
                        type="text"
                        value={state.profileTitle}
                        onChange={(e) => updateField('profileTitle', e.target.value)}
                        className="w-full bg-[#222] border border-[#333] rounded-sm px-3 py-2 text-sm text-white focus:outline-none focus:border-white"
                        placeholder="e.g. Co-Founder / CEO"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1">Representative Phone Number</label>
                      <input
                        type="text"
                        value={state.profilePhone}
                        onChange={(e) => updateField('profilePhone', e.target.value)}
                        className="w-full bg-[#222] border border-[#333] rounded-sm px-3 py-2 text-sm text-white focus:outline-none focus:border-white font-mono"
                        placeholder="e.g. +91 80723 83667"
                      />
                    </div>
                  </div>
                </div>

                {/* Middle Horizontal Badges (Left Highlights) */}
                <div className="space-y-3 pt-4 border-t border-[#2A2A2A]">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    3 Highlights Badges Row (Below Hero Title)
                  </h3>
                  
                  {/* Highlight 1 */}
                  <div className="space-y-2 bg-[#101010] p-3 rounded-sm border border-[#2A2A2A]">
                    <label className="block text-xs font-semibold text-gray-400">Badge 1 Label & Graphic Icon</label>
                    <div className="grid grid-cols-12 gap-2">
                      <input
                        type="text"
                        value={state.highlight1Text}
                        onChange={(e) => updateField('highlight1Text', e.target.value)}
                        className="col-span-8 bg-[#222] border border-[#333] rounded-sm px-3 py-1.5 text-xs text-white focus:outline-none focus:border-white"
                      />
                      <select
                        value={state.highlight1Icon}
                        onChange={(e) => updateField('highlight1Icon', e.target.value as IconType)}
                        className="col-span-4 bg-[#222] border border-[#333] rounded-sm px-2 py-1.5 text-xs text-white focus:outline-none focus:border-white"
                      >
                        {AVAILABLE_ICONS.map((ic, iIdx) => (
                          <option key={iIdx} value={ic.value}>{ic.label.split(' ')[0]}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Highlight 2 */}
                  <div className="space-y-2 bg-[#101010] p-3 rounded-sm border border-[#2A2A2A]">
                    <label className="block text-xs font-semibold text-gray-400">Badge 2 Label & Graphic Icon</label>
                    <div className="grid grid-cols-12 gap-2">
                      <input
                        type="text"
                        value={state.highlight2Text}
                        onChange={(e) => updateField('highlight2Text', e.target.value)}
                        className="col-span-8 bg-[#222] border border-[#333] rounded-sm px-3 py-1.5 text-xs text-white focus:outline-none focus:border-white"
                      />
                      <select
                        value={state.highlight2Icon}
                        onChange={(e) => updateField('highlight2Icon', e.target.value as IconType)}
                        className="col-span-4 bg-[#222] border border-[#333] rounded-sm px-2 py-1.5 text-xs text-white focus:outline-none focus:border-white"
                      >
                        {AVAILABLE_ICONS.map((ic, iIdx) => (
                          <option key={iIdx} value={ic.value}>{ic.label.split(' ')[0]}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Highlight 3 */}
                  <div className="space-y-2 bg-[#101010] p-3 rounded-sm border border-[#2A2A2A]">
                    <label className="block text-xs font-semibold text-gray-400">Badge 3 Label & Graphic Icon</label>
                    <div className="grid grid-cols-12 gap-2">
                      <input
                        type="text"
                        value={state.highlight3Text}
                        onChange={(e) => updateField('highlight3Text', e.target.value)}
                        className="col-span-8 bg-[#222] border border-[#333] rounded-sm px-3 py-1.5 text-xs text-white focus:outline-none focus:border-white"
                      />
                      <select
                        value={state.highlight3Icon}
                        onChange={(e) => updateField('highlight3Icon', e.target.value as IconType)}
                        className="col-span-4 bg-[#222] border border-[#333] rounded-sm px-2 py-1.5 text-xs text-white focus:outline-none focus:border-white"
                      >
                        {AVAILABLE_ICONS.map((ic, iIdx) => (
                          <option key={iIdx} value={ic.value}>{ic.label.split(' ')[0]}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* TAB: SERVICES AND SOLUTIONS */}
            {activeTab === 'services' && (
              <div className="space-y-4 animate-fade-in">
                <div className="flex justify-between items-center">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    Solutions / Services Item List Manager
                  </h3>
                  <button
                    onClick={handleResetServices}
                    className="text-[10px] text-gray-400 hover:text-white underline font-mono"
                  >
                    Reset to original sample items
                  </button>
                </div>

                {/* Service Items Array List */}
                <div className="space-y-2 max-h-[290px] overflow-y-auto pr-2">
                  {state.services.map((srv, sIdx) => {
                    const matchedIcon = AVAILABLE_ICONS.find(ic => ic.value === srv.icon);
                    return (
                      <div 
                        key={srv.id} 
                        className="flex items-center justify-between p-2.5 bg-[#101010] border border-[#2A2A2A] rounded-sm leading-none"
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 bg-[#222] rounded-full flex items-center justify-center font-mono text-[9px] text-[#888]">
                            {sIdx + 1}
                          </span>
                          <span className="text-[10px] bg-white/10 text-white px-2 py-0.5 rounded-sm border border-white/20 font-semibold font-mono">
                            {matchedIcon ? matchedIcon.label.split(' ')[0] : srv.icon}
                          </span>
                          <span className="text-sm font-semibold text-white ml-1">
                            {srv.title}
                          </span>
                        </div>
                        <button
                          onClick={() => handleRemoveService(srv.id)}
                          className="p-1 px-1.5 text-gray-500 hover:text-white transition"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}

                  {state.services.length === 0 && (
                    <div className="text-center py-6 text-xs text-gray-500 bg-[#101010] rounded-sm border border-dashed border-[#2A2A2A]">
                      No services in current item array list. Add items below to display them!
                    </div>
                  )}
                </div>

                {/* Add new service form block */}
                <div className="p-4 bg-[#101010] rounded-sm border border-[#2A2A2A] space-y-3">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#888]">Add Custom Solutions / Services Item</span>
                  
                  <div className="grid grid-cols-1 gap-2">
                    <div>
                      <input
                        type="text"
                        value={newServiceTitle}
                        onChange={(e) => setNewServiceTitle(e.target.value)}
                        placeholder="Service name (e.g. Website Designing)"
                        className="w-full bg-[#222] border border-[#333] rounded-sm px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddService();
                          }
                        }}
                      />
                    </div>
                    
                    <div className="grid grid-cols-12 gap-2">
                      <select
                        value={newServiceIcon}
                        onChange={(e) => setNewServiceIcon(e.target.value as IconType)}
                        className="col-span-8 bg-[#222] border border-[#333] rounded-sm px-2 py-2 text-xs text-white focus:outline-none focus:border-white"
                      >
                        {AVAILABLE_ICONS.map((ic, iIdx) => (
                          <option key={iIdx} value={ic.value}>{ic.label}</option>
                        ))}
                      </select>
                      
                      <button
                        onClick={handleAddService}
                        className="col-span-4 bg-white hover:bg-gray-200 text-black font-bold rounded-sm text-xs flex items-center justify-center gap-1 transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: STYLES AND OPTIONAL CUSTOMIZATION */}
            {activeTab === 'design' && (
              <div className="space-y-5 animate-fade-in">
                
                {/* 5 Options for custom Background Presets */}
                <div className="space-y-3">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    1. Custom Background Theme Preset ({BACKGROUND_THEMES.length} Options)
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {BACKGROUND_THEMES.map((themeOption) => (
                      <button
                        key={themeOption.id}
                        onClick={() => {
                          updateField('backgroundThemeId', themeOption.id);
                          // reset manual hex changes to look pristine with theme preset standard styles
                          updateField('primaryHex', themeOption.primaryBg);
                          updateField('accentHex', themeOption.accentColor);
                        }}
                        className={`text-left p-2.5 rounded-sm border text-xs font-semibold flex items-center justify-between transition ${
                          state.backgroundThemeId === themeOption.id
                            ? 'bg-[#222] border-white text-white'
                            : 'bg-[#101010] hover:bg-[#1C1C1C] border-[#2A2A2A] text-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span 
                            className="w-4 h-4 rounded-full border border-gray-600/60"
                            style={{ background: `linear-gradient(${themeOption.primaryBg}, ${themeOption.accentColor})` }}
                          />
                          <span>{themeOption.name}</span>
                        </div>
                        <span className="text-[10px] text-gray-500 font-mono">Preset ID: {themeOption.id}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 5 Options for Font preset style */}
                <div className="space-y-3 pt-2 border-t border-[#2A2A2A]">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    2. Font Style Typography Presets ({FONT_PRESETS.length} Options)
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {FONT_PRESETS.map((fontOption) => (
                      <button
                        key={fontOption.id}
                        onClick={() => updateField('fontPresetId', fontOption.id)}
                        className={`text-left p-2.5 rounded-sm border text-xs flex items-center justify-between transition ${
                          state.fontPresetId === fontOption.id
                            ? 'bg-[#222] border-white font-bold text-white'
                            : 'bg-[#101010] hover:bg-[#1C1C1C] border-[#2A2A2A] text-gray-300'
                        }`}
                      >
                        <div>
                          <div className="font-semibold text-white">{fontOption.name}</div>
                          <div className="text-[10px] text-gray-500 font-serif">A B C D E F - typography metrics</div>
                        </div>
                        <span className="text-[9px] bg-[#1A1A1A] text-gray-450 px-2 py-1 rounded-sm border border-[#2A2A2A] uppercase font-mono">
                          {fontOption.id.replace('-', ' ')}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Manual hex color adjustments panel overrides */}
                <div className="space-y-3 pt-3 border-t border-[#2A2A2A]">
                  <div className="flex justify-between items-center">
                    <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#888]">
                      Manual Hex Accent Colors Overrides
                    </h3>
                    <button 
                      onClick={() => {
                        updateField('primaryHex', activeContrastTheme.primaryBg);
                        updateField('accentHex', activeContrastTheme.accentColor);
                      }}
                      className="text-[10px] text-white hover:underline"
                    >
                      Reset to Theme styles
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 bg-[#101010] p-3 rounded-sm border border-[#2A2A2A]">
                    <div>
                      <span className="block text-[10px] font-semibold text-gray-400 mb-1">Theme base tone color</span>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={state.primaryHex}
                          onChange={(e) => updateField('primaryHex', e.target.value)}
                          className="w-8 h-8 rounded-sm cursor-pointer border border-[#333] bg-transparent shrink-0"
                        />
                        <input
                          type="text"
                          value={state.primaryHex}
                          onChange={(e) => updateField('primaryHex', e.target.value)}
                          className="w-full bg-[#222] border border-[#333] rounded-sm px-2 py-1 text-xs text-white font-mono"
                        />
                      </div>
                    </div>
                    <div>
                      <span className="block text-[10px] font-semibold text-gray-400 mb-1">Gold accent shine tone</span>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={state.accentHex}
                          onChange={(e) => updateField('accentHex', e.target.value)}
                          className="w-8 h-8 rounded-sm cursor-pointer border border-[#333] bg-transparent shrink-0"
                        />
                        <input
                          type="text"
                          value={state.accentHex}
                          onChange={(e) => updateField('accentHex', e.target.value)}
                          className="w-full bg-[#222] border border-[#333] rounded-sm px-2 py-1 text-xs text-white font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* QR Code link details and target scan string */}
                <div className="space-y-3 pt-3 border-t border-[#2A2A2A]">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    Interactive Footer QR Code Connector
                  </h3>
                  <div>
                    <label className="block text-[11px] text-gray-450 mb-1">Scan Target Link URL / Telephone contact V-Card</label>
                    <input
                      type="text"
                      value={state.qrText}
                      onChange={(e) => updateField('qrText', e.target.value)}
                      className="w-full bg-[#222] border border-[#333] rounded-sm px-3 py-2 text-xs text-white uppercase tracking-wider focus:outline-none focus:border-white font-mono"
                      placeholder="e.g. https://google.com"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="qrLogoBg"
                      checked={state.qrLogoBg}
                      onChange={(e) => updateField('qrLogoBg', e.target.checked)}
                      className="w-4 h-4 rounded-sm bg-[#101010] border border-[#2A2A2A] text-white focus:ring-white"
                    />
                    <label htmlFor="qrLogoBg" className="text-xs font-semibold text-gray-300 cursor-pointer">
                      Embed mini corporate logo symbol inside QR code center
                    </label>
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* Quick Preset Action Tray in footer */}
          <div className="p-4 bg-[#101010] border-t border-[#2A2A2A] flex items-center justify-between rounded-b-sm">
            <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Layout Style:</span>
            <span className="text-xs text-white font-bold bg-[#222] border border-[#333] px-3 py-1 rounded-sm uppercase tracking-widest font-mono">
              {state.layoutPresetId === 'bento-grid' ? 'Bento Grid' : state.layoutPresetId === 'diagonal-slash' ? 'Diagonal Slash' : state.layoutPresetId === 'centered-dome' ? 'Centered Dome' : 'Split Right'}
            </span>
          </div>

        </section>

        {/* Right Side: Live Canvas Preview Window & Exports container (cols: 7) */}
        <section className="lg:col-span-7 flex flex-col items-center justify-center space-y-6">
          
          {/* Header notification strip */}
          <div className="w-full max-w-lg bg-[#161616] border border-[#2A2A2A] p-3.5 rounded-sm flex items-center justify-between text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="font-bold text-white uppercase tracking-wider text-[10px]">Live Vector Canvas Output</span>
            </div>
            
            <button
              onClick={triggerCanvasRedraw}
              className="text-gray-400 hover:text-white transition flex items-center gap-1 font-mono text-[10px] bg-[#222] border border-[#333] px-2.5 py-1 rounded-sm"
              title="Force canvas update"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Redraw Frame</span>
            </button>
          </div>

          {/* Core Interactive HTML5 Canvas Container preview element */}
          <div className="relative w-full max-w-lg rounded-sm overflow-hidden border border-[#2A2A2A] group bg-[#161616] p-2 ring-4 ring-[#1A1A1A]">
            {isPortraitLoading && (
              <div className="absolute inset-0 bg-black/85 z-20 flex flex-col items-center justify-center space-y-3">
                <RefreshCw className="w-8 h-8 text-white animate-spin" />
                <span className="text-xs text-gray-400 font-mono uppercase tracking-widest">Loading Portrait Resources...</span>
              </div>
            )}
            
            {/* The Actual canvas element being drawn */}
            <canvas
              ref={canvasRef}
              className="w-full h-auto aspect-square rounded-sm shadow-inner bg-white select-none transition-all duration-300 group-hover:opacity-95"
              style={{ display: 'block' }}
              title="Poster Creator preview workspace"
            />
          </div>

          {/* Export & Download settings dashboard */}
          <div className="w-full max-w-lg bg-[#161616] border border-[#2A2A2A] p-5 rounded-sm space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <FileDown className="w-4 h-4 text-white" />
              High-Quality Commercial File Saving Options
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5 font-mono">Export Resolution DPI</label>
                <select
                  value={exportRes}
                  onChange={(e) => setExportRes(e.target.value as '1x' | '2x')}
                  className="w-full bg-[#222] border border-[#333] rounded-sm px-3 py-2 text-xs text-white focus:outline-none focus:border-white font-mono"
                >
                  <option value="1x">Standard Feed (1200 x 1200 px)</option>
                  <option value="2x">Print Studio HD (2400 x 2400 px ★)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5 font-mono">Image File Format</label>
                <select
                  value={exportFormat}
                  onChange={(e) => setExportFormat(e.target.value as 'image/png' | 'image/jpeg')}
                  className="w-full bg-[#222] border border-[#333] rounded-sm px-3 py-2 text-xs text-white focus:outline-none focus:border-white font-mono"
                >
                  <option value="image/png">Lossless PNG</option>
                  <option value="image/jpeg">Optimized JPEG</option>
                </select>
              </div>
            </div>

            {/* Instant high resolution download trigger */}
            <button
              onClick={handleDownloadPoster}
              className="w-full bg-white hover:bg-gray-200 active:bg-gray-300 text-black font-black py-3.5 px-4 rounded-sm flex items-center justify-center gap-2 transition duration-200 text-sm uppercase tracking-widest"
            >
              <Download className="w-4 h-4 text-black" />
              <span>Download Poster ({exportRes === '2x' ? '2400px HD' : '1200px'})</span>
            </button>

            <div className="text-center">
              <span className="text-[9px] text-gray-500 uppercase tracking-widest font-mono">
                Supports offline rendering. Auto-formatted from metadata tags.
              </span>
            </div>
          </div>

          {/* Quick preset selector details */}
          <div className="w-full max-w-lg bg-[#101010] border border-[#2A2A2A] rounded-sm p-3.5 text-center text-[10px] uppercase tracking-widest text-gray-500 flex items-center justify-between gap-2 px-4 leading-tight font-mono">
            <span>
              Tip: Upload a square photo of your employee to see auto-cropping.
            </span>
            <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0" />
          </div>

        </section>

      </main>

      {/* Status Bar style matching design model */}
      <footer className="h-10 bg-[#161616] border-t border-[#2A2A2A] flex items-center px-6 justify-between mt-12 shrink-0">
        <div className="flex gap-4">
          <span className="text-[10px] text-gray-500 font-mono tracking-wider uppercase">Canvas: 1200x1200mm</span>
          <span className="text-[10px] text-gray-500 font-mono tracking-wider uppercase">DPI: 300</span>
        </div>
        <div className="flex gap-2 items-center">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Ready for export</span>
        </div>
      </footer>
    </div>
  );
}
