import { BackgroundTheme, FontPreset, PosterState } from '../types';

export const BACKGROUND_THEMES: BackgroundTheme[] = [
  {
    id: 'tech-blue',
    name: 'Tech Ocean Wave (Default)',
    primaryBg: '#0F172A',         // Slate 900
    secondaryBg: '#1E293B',       // Slate 800
    accentColor: '#EAB308',       // Yellow 500
    contrastTextColor: '#FFFFFF',
    lightSectionBg: '#F8FAFC',    // Slate 50
    darkSectionBg: '#0F172A',     // Slate 900
    highlightTextColor: '#3B82F6', // Blue 500
    accentGradient: 'linear-gradient(135deg, #3B82F6, #1D4ED8)'
  },
  {
    id: 'golden-executive',
    name: 'Golden Executive',
    primaryBg: '#141414',         // Very dark gray
    secondaryBg: '#1C1917',       // Stone 900
    accentColor: '#D97706',       // Amber 600 (Metallic Gold tone)
    contrastTextColor: '#FFFFFF',
    lightSectionBg: '#FAF9F6',    // Soft Alabaster
    darkSectionBg: '#1C1917',     // Stone 900
    highlightTextColor: '#B45309', // Amber 700
    accentGradient: 'linear-gradient(135deg, #F59E0B, #B45309)'
  },
  {
    id: 'emerald-business',
    name: 'Emerald Corporate',
    primaryBg: '#022C22',         // Emerald 950
    secondaryBg: '#064E3B',       // Emerald 900
    accentColor: '#F59E0B',       // Amber 500
    contrastTextColor: '#ECFDF5', // Emerald 50
    lightSectionBg: '#F0FDFA',    // Teal 50
    darkSectionBg: '#064E3B',     // Emerald 900
    highlightTextColor: '#0D9488', // Teal 600
    accentGradient: 'linear-gradient(135deg, #10B981, #047857)'
  },
  {
    id: 'corporate-white',
    name: 'Clean Executive White',
    primaryBg: '#F8FAFC',         // Slate 50
    secondaryBg: '#E2E8F0',       // Slate 200
    accentColor: '#2563EB',       // Blue 600
    contrastTextColor: '#0F172A', // Slate 900
    lightSectionBg: '#FFFFFF',    // Pure White
    darkSectionBg: '#0F172A',     // Slate 900
    highlightTextColor: '#2563EB', // Blue 600
    accentGradient: 'linear-gradient(135deg, #2563EB, #1D4ED8)'
  },
  {
    id: 'sunset-gold',
    name: 'Modern Sunset Accent',
    primaryBg: '#451A03',         // Amber 950
    secondaryBg: '#78350F',       // Amber 900
    accentColor: '#FBBF24',       // Amber 400
    contrastTextColor: '#FFFBEB', // Amber 50
    lightSectionBg: '#FFFDF5',    // warm off-white
    darkSectionBg: '#451A03',     // Amber 950
    highlightTextColor: '#EA580C', // Orange 600
    accentGradient: 'linear-gradient(135deg, #F97316, #C2410C)'
  }
];

export const FONT_PRESETS: FontPreset[] = [
  {
    id: 'neo-swiss',
    name: 'Modern Swiss (Inter & Outfit)',
    titleFont: '"Outfit", "Inter", sans-serif',
    bodyFont: '"Inter", sans-serif',
    monoFont: '"JetBrains Mono", monospace'
  },
  {
    id: 'classic-serif',
    name: 'Elegant Editorial (Playfair & Lora)',
    titleFont: '"Playfair Display", Georgia, serif',
    bodyFont: '"Lora", "Times New Roman", serif',
    monoFont: '"JetBrains Mono", monospace'
  },
  {
    id: 'tech-mono',
    name: 'Futuristic Developer (Space Grotesk & Fira)',
    titleFont: '"Space Grotesk", sans-serif',
    bodyFont: '"Inter", sans-serif',
    monoFont: '"Fira Code", "Courier New", monospace'
  },
  {
    id: 'sleek-elegant',
    name: 'Sleek Corporate (Plus Jakarta Sans)',
    titleFont: '"Plus Jakarta Sans", sans-serif',
    bodyFont: '"Plus Jakarta Sans", sans-serif',
    monoFont: '"JetBrains Mono", monospace'
  },
  {
    id: 'bold-brutalist',
    name: 'Impact Brutalist (Archivo Black & Mono)',
    titleFont: '"Archivo", Impact, sans-serif',
    bodyFont: '"Inter", sans-serif',
    monoFont: '"JetBrains Mono", monospace'
  }
];

export const SAMPLE_PORTRAITS = {
  vetrivel: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400',
  jane: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400',
  tech: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=400',
  corporate: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=400'
};

export const INSTANT_TEMPLATES: { name: string; description: string; state: PosterState }[] = [
  {
    name: 'Modern Fintech Gold Pro',
    description: 'A premium golden-executive theme for wealth management & fintech startups.',
    state: {
      logoTextPrimary: 'GOLDSTACK',
      logoTextSecondary: 'WEALTH PARTNERS',
      logoSlogan: 'Secure. Grow. Preserve.',
      headline: 'Secure Your Financial Future',
      subtext: 'We integrate **advanced algorithms** with veteran insights to ensure continuous wealth expansion.',
      highlight1Text: 'Secure Portfolios',
      highlight1Icon: 'shield',
      highlight2Text: 'AI Integrations',
      highlight2Icon: 'code',
      highlight3Text: 'Top Tier Awards',
      highlight3Icon: 'award',
      profileName: 'Sarah Jenkins',
      profileTitle: 'Managing Partner',
      profilePhone: '+1 (800) 555-0199',
      profileImage: SAMPLE_PORTRAITS.jane,
      useDefaultAvatar: false,
      sideCalloutHeading: 'Excellence in Wealth Management',
      sideCalloutText: 'Award-winning consulting for high net worth clients globally.',
      footerSlogan: 'Elite Strategic Wealth Creators',
      footerAddress: '500 Park Avenue, 18th Floor, New York, NY 10022',
      qrText: 'https://goldstack.com/sarah-jenkins',
      qrLogoBg: true,
      backgroundThemeId: 'golden-executive',
      fontPresetId: 'classic-serif',
      layoutPresetId: 'split-right',
      services: [
        { id: '1', title: 'Wealth Advisory', icon: 'award' },
        { id: '2', title: 'Portfolio Management', icon: 'chart' },
        { id: '3', title: 'Estate & Trust Planning', icon: 'shield' },
        { id: '4', title: 'Alternative Asset Vaults', icon: 'target' },
        { id: '5', title: 'Global Tech Arbitrage', icon: 'globe' },
        { id: '6', title: 'Corporate Structuring', icon: 'user' }
      ],
      primaryHex: '#141414',
      accentHex: '#D97706',
      customLogoUrl: null
    }
  },

  {
    name: 'Nordic Minimalist Slate',
    description: 'Clean, spacious, high-contrast monochrome design focused on pure functional elegance.',
    state: {
      logoTextPrimary: 'YOUR SUCCESS',
      logoTextSecondary: 'OUR STRATEGY',
      logoSlogan: 'Your Success, Our Strategy.',
      headline: "Let's Grow **Your Business**",
      subtext: 'Join us for a Business Meeting to explore digital solutions that drive real growth.',
      highlight1Text: 'Smart Strategies',
      highlight1Icon: 'target',
      highlight2Text: 'Creative Solutions',
      highlight2Icon: 'chart',
      highlight3Text: 'Measurable Results',
      highlight3Icon: 'rocket',
      profileName: 'Vetrivel',
      profileTitle: 'Co-Founder / CEO',
      profilePhone: '+91 80723 83667',
      profileImage: SAMPLE_PORTRAITS.vetrivel,
      useDefaultAvatar: false,
      sideCalloutHeading: 'Your Partner in',
      sideCalloutText: 'Digital Success! Creative Solutions. Smart Strategies. Measurable Results.',
      footerSlogan: 'Transforming Ideas into **Digital Success!**',
      footerAddress: '3/10, Pandiya Appartment, TNHB Flats, Chennai - 119',
      qrText: '+91 80723 83667',
      qrLogoBg: true,
      backgroundThemeId: 'corporate-white',
      fontPresetId: 'neo-swiss',
      layoutPresetId: 'bento-grid',
      services: [
        { id: '1', title: 'Digital Marketing', icon: 'megaphone' },
        { id: '2', title: 'Website Designing', icon: 'monitor' },
        { id: '3', title: 'Web Applications', icon: 'code' },
        { id: '4', title: 'NFC Cards', icon: 'phone' },
        { id: '5', title: 'Social Media Management', icon: 'thumbs_up' },
        { id: '6', title: 'Content Creation', icon: 'pencil' },
        { id: '7', title: 'SEO, Google Meta Ads', icon: 'search' }
      ],
      primaryHex: '#0F172A',
      accentHex: '#475569',
      customLogoUrl: null
    }
  }
];

// Quick fallback profile illustrator image drawn procedurally on Canvas if user doesn't upload a portrait.
// This matches the face outline closely so the poster always looks professional even with no image upload.
export function drawFallbackAvatar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  // Gentle subtle business background
  const grad = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r);
  grad.addColorStop(0, '#38BDF8'); // beautiful light slate blue
  grad.addColorStop(1, '#0284C7'); 
  ctx.fillStyle = grad;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

  // Draw procedural portrait sketch (suit, neck, head, hair)
  // Suit jacket
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.9, cy + r * 1.0);
  ctx.lineTo(cx - r * 0.45, cy + r * 0.45);
  ctx.lineTo(cx - r * 0.1, cy + r * 0.42);
  ctx.lineTo(cx, cy + r * 0.52);
  ctx.lineTo(cx + r * 0.1, cy + r * 0.42);
  ctx.lineTo(cx + r * 0.45, cy + r * 0.45);
  ctx.lineTo(cx + r * 0.9, cy + r * 1.0);
  ctx.closePath();
  ctx.fillStyle = '#0F172A'; // Dark navy suit jacket
  ctx.fill();

  // White inner shirt collar V-shape
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.22, cy + r * 0.43);
  ctx.lineTo(cx, cy + r * 0.58);
  ctx.lineTo(cx + r * 0.22, cy + r * 0.43);
  ctx.lineTo(cx, cy + r * 0.35);
  ctx.closePath();
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  // Red matching necktie
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.05, cy + r * 0.45);
  ctx.lineTo(cx + r * 0.05, cy + r * 0.45);
  ctx.lineTo(cx + r * 0.08, cy + r * 0.85);
  ctx.lineTo(cx, cy + r * 0.95);
  ctx.lineTo(cx - r * 0.08, cy + r * 0.85);
  ctx.closePath();
  ctx.fillStyle = '#EF4444'; // Corporate solid red tie
  ctx.fill();

  // Head and neck skin
  // Neck
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.18, cy + r * 0.43);
  ctx.lineTo(cx - r * 0.18, cy + r * 0.15);
  ctx.lineTo(cx + r * 0.18, cy + r * 0.15);
  ctx.lineTo(cx + r * 0.18, cy + r * 0.43);
  ctx.closePath();
  ctx.fillStyle = '#FED7AA'; // skin undertone
  ctx.fill();

  // Face oval
  ctx.beginPath();
  ctx.ellipse(cx, cy - r * 0.08, r * 0.32, r * 0.38, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FDBA74'; // warm skin tone
  ctx.fill();

  // Hair style (slick back corporate)
  ctx.beginPath();
  ctx.ellipse(cx, cy - r * 0.4, r * 0.34, r * 0.16, 0, -Math.PI, 0); // top hair dome
  ctx.fillStyle = '#1E1B4B'; // deep purple/black hair
  ctx.fill();

  ctx.beginPath();
  // Hair sides
  ctx.moveTo(cx - r * 0.32, cy - r * 0.38);
  ctx.lineTo(cx - r * 0.35, cy - r * 0.1);
  ctx.lineTo(cx - r * 0.26, cy - r * 0.1);
  ctx.lineTo(cx, cy - r * 0.36);
  ctx.lineTo(cx + r * 0.26, cy - r * 0.1);
  ctx.lineTo(cx + r * 0.35, cy - r * 0.1);
  ctx.lineTo(cx + r * 0.32, cy - r * 0.38);
  ctx.closePath();
  ctx.fillStyle = '#1E1B4B';
  ctx.fill();

  // Draw corporate glasses
  ctx.beginPath();
  ctx.lineWidth = r * 0.04;
  ctx.strokeStyle = '#0F172A';
  // left frame
  ctx.arc(cx - r * 0.12, cy - r * 0.1, r * 0.08, 0, Math.PI * 2);
  ctx.stroke();
  // right frame
  ctx.beginPath();
  ctx.arc(cx + r * 0.12, cy - r * 0.1, r * 0.08, 0, Math.PI * 2);
  ctx.stroke();
  // bridge
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.04, cy - r * 0.12);
  ctx.lineTo(cx + r * 0.04, cy - r * 0.12);
  ctx.stroke();

  // Friendly smile
  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.1, r * 0.1, 0, Math.PI);
  ctx.strokeStyle = '#9A3412';
  ctx.lineWidth = r * 0.035;
  ctx.stroke();

  ctx.restore();
}
