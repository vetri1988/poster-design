import { IconType } from './utils/canvasIcons';

export interface ServiceItem {
  id: string;
  title: string;
  icon: IconType;
}

// Background preset styling structures
export type BackgroundThemeId = 'tech-blue' | 'golden-executive' | 'emerald-business' | 'corporate-white' | 'sunset-gold';

export interface BackgroundTheme {
  id: BackgroundThemeId;
  name: string;
  primaryBg: string;               // primary gradient start or color
  secondaryBg: string;             // primary gradient end
  accentColor: string;             // bright gold or contrast color
  contrastTextColor: string;       // text color on primary background
  lightSectionBg: string;          // service and highlights sections off-white
  darkSectionBg: string;           // footer/banner dark colors
  highlightTextColor: string;      // customized highlight text
  accentGradient: string;          // secondary items
}

// Font styling structures
export type FontPresetId = 'tech-mono' | 'classic-serif' | 'neo-swiss' | 'sleek-elegant' | 'bold-brutalist';

export interface FontPreset {
  id: FontPresetId;
  name: string;
  titleFont: string;       // CSS font family string for headings
  bodyFont: string;        // CSS font family string for regular paragraph text
  monoFont: string;        // CSS font family string for taglines, metrics, or metadata
}

// Layout alignment configurations
export type LayoutPresetId = 'split-right' | 'bento-grid' | 'diagonal-slash' | 'centered-dome';

export interface LayoutPreset {
  id: LayoutPresetId;
  name: string;
  description: string;
}

export interface PosterState {
  // Brand & Slogan
  logoTextPrimary: string;
  logoTextSecondary: string;
  logoSlogan: string;
  
  // Hero section
  headline: string;
  subtext: string;
  
  // Highlights (Left in split layouts)
  highlight1Text: string;
  highlight1Icon: IconType;
  highlight2Text: string;
  highlight2Icon: IconType;
  highlight3Text: string;
  highlight3Icon: IconType;
  
  // Profile / Person section
  profileName: string;
  profileTitle: string;
  profilePhone: string;
  profileImage: string | null;     // local base64/object URL
  useDefaultAvatar: boolean;
  
  // Side callout & tagline
  sideCalloutHeading: string;
  sideCalloutText: string;
  footerSlogan: string;
  footerAddress: string;
  
  // QR code management
  qrText: string;                 // URL or text to render QR for
  qrLogoBg: boolean;
  
  // Styling settings
  backgroundThemeId: BackgroundThemeId;
  fontPresetId: FontPresetId;
  layoutPresetId: LayoutPresetId;
  
  // Multi-item dynamic list
  services: ServiceItem[];
  
  // Color overrides (user can override theme defaults!)
  primaryHex: string;
  accentHex: string;
  customLogoUrl: string | null;
}
