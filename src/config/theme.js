/**
 * Centralized CyberFiction Design Tokens & Theme Configuration.
 * Imported by both `tailwind.config.js` and React components/hooks
 * so all palette, surface, typography, and animation values stay in sync.
 */
export const themeTokens = {
  colors: {
    brand: {
      canvasDark: '#292929',
      canvasLight: '#f1f1f1',
      studioStart: '#e7e7e7',
      studioMid: '#f4f4f4',
      studioEnd: '#dcdcdc',
      darkStudioStart: '#181818',
      darkStudioMid: '#242424',
      darkStudioEnd: '#141414',
      ink: '#111111',
      pureBlack: '#000000',
      pureWhite: '#ffffff',
      cobalt: '#0e1c74',
      cobaltDeep: 'rgba(14, 28, 116, 0.85)',
      ember: '#cf5311',
      emberDeep: 'rgba(207, 83, 17, 0.84)',
      cyan: '#15b2e5',
      muted: '#7c7c7c',
      dashedBorder: 'rgba(209, 194, 194, 0.68)',
    },
    surface: {
      primary: 'var(--cf-surface-primary)',
      secondary: 'var(--cf-surface-secondary)',
      light: 'var(--cf-surface-light)',
      card: 'var(--cf-surface-card)',
      cobalt: 'var(--cf-surface-cobalt)',
      ember: 'var(--cf-surface-ember)',
      pill: 'var(--cf-surface-pill)',
    },
    content: {
      primary: 'var(--cf-text-primary)',
      inverse: 'var(--cf-text-inverse)',
      muted: 'var(--cf-text-muted)',
      accent: 'var(--cf-text-accent)',
    },
  },
  fontFamily: {
    display: ['"Space Grotesk"', '"Syne"', '"Noto Sans KR"', 'sans-serif'],
    sans: ['"Space Grotesk"', '"Noto Sans KR"', 'system-ui', 'sans-serif'],
    korean: ['"Noto Sans KR"', '"Space Grotesk"', 'sans-serif'],
  },
  fontSize: {
    eyebrow: ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.22em', fontWeight: '500' }],
    'body-en': ['0.8125rem', { lineHeight: '1.65', letterSpacing: '0.04em', fontWeight: '400' }],
    'body-kr': ['0.8125rem', { lineHeight: '1.7', letterSpacing: '0em', fontWeight: '400' }],
    'section-title': ['clamp(2.25rem, 4.2vw, 3.75rem)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '800' }],
    'section-title-sm': ['clamp(1.85rem, 3.4vw, 3.125rem)', { lineHeight: '1.14', letterSpacing: '-0.02em', fontWeight: '800' }],
    'marquee-display': ['clamp(2.75rem, 7vw, 6.75rem)', { lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '800' }],
    'hero-marquee': ['clamp(3.5rem, 11.5vw, 11rem)', { lineHeight: '1', letterSpacing: '-0.02em', fontWeight: '300' }],
  },
  keyframes: {
    marqueeLeft: {
      '0%': { transform: 'translate3d(0%, 0, 0)' },
      '100%': { transform: 'translate3d(-100%, 0, 0)' },
    },
    marqueeRight: {
      '0%': { transform: 'translate3d(-100%, 0, 0)' },
      '100%': { transform: 'translate3d(0%, 0, 0)' },
    },
    marqueeSlider: {
      '0%': { transform: 'translate3d(0%, 0, 0)' },
      '100%': { transform: 'translate3d(-50%, 0, 0)' },
    },
    floatSlow: {
      '0%, 100%': { transform: 'translateY(0px)' },
      '50%': { transform: 'translateY(-6px)' },
    },
    spinSlow: {
      '0%': { transform: 'rotate(0deg)' },
      '100%': { transform: 'rotate(360deg)' },
    },
    spinReverseSlow: {
      '0%': { transform: 'rotate(360deg)' },
      '100%': { transform: 'rotate(0deg)' },
    },
  },
  animation: {
    'marquee-left': 'marqueeLeft 200s linear infinite',
    'marquee-left-fast': 'marqueeLeft 200s linear infinite',
    'marquee-right': 'marqueeRight 200s linear infinite',
    'marquee-slider': 'marqueeSlider 55s linear infinite',
    'float-slow': 'floatSlow 4s ease-in-out infinite',
    'spin-slow': 'spinSlow 10s linear infinite',
    'spin-reverse-slow': 'spinReverseSlow 6s linear infinite',
  },
  spacing: {
    sectionX: 'clamp(1.25rem, 5vw, 5rem)',
  },
};

export default themeTokens;
