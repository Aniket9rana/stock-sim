/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', '-apple-system', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"SF Mono"', '"Fira Code"', 'monospace'],
      },
      colors: {
        // Void surfaces
        'void':       '#09090B',
        'panel':      '#121215',
        'panel-2':    '#1A1A1E',
        'panel-3':    '#222226',
        'elevated':   '#18181C',
        'hover':      'rgba(255, 255, 255, 0.04)',
        'active':     'rgba(255, 255, 255, 0.07)',

        // Borders (all rgba for glass compat)
        'hairline':   'rgba(255, 255, 255, 0.06)',
        'glass-b':    'rgba(255, 255, 255, 0.07)',
        'glass-bh':   'rgba(255, 255, 255, 0.12)',

        // Text
        'tx':         '#F5F5F5',
        'tx-2':       '#8B8B96',
        'tx-3':       '#52525A',
        'tx-4':       '#3A3A42',

        // Accents
        'cyan':       '#00F0FF',
        'cyan-dim':   'rgba(0, 240, 255, 0.10)',
        'cyan-glow':  'rgba(0, 240, 255, 0.20)',
        'crimson':    '#FF2A55',
        'crimson-dim':'rgba(255, 42, 85, 0.10)',
        'crimson-glow':'rgba(255, 42, 85, 0.20)',
        'indigo':     '#4A3AFF',
        'indigo-dim': 'rgba(74, 58, 255, 0.10)',
        'indigo-glow':'rgba(74, 58, 255, 0.20)',
        'amber':      '#F59E0B',
        'amber-dim':  'rgba(245, 158, 11, 0.10)',
        'amber-glow': 'rgba(245, 158, 11, 0.20)',

        // Glass
        'glass':      'rgba(255, 255, 255, 0.035)',
      },
      backdropBlur: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
      },
      boxShadow: {
        'widget':     '0 2px 6px rgba(0,0,0,0.25), 0 8px 24px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.05)',
        'card':       '0 1px 3px rgba(0,0,0,0.2), 0 4px 12px rgba(0,0,0,0.15)',
        'sm':         '0 1px 2px rgba(0,0,0,0.3), 0 1px 3px rgba(0,0,0,0.2)',
        'glow-cyan':  '0 0 20px rgba(0, 240, 255, 0.15), 0 0 40px rgba(0, 240, 255, 0.05)',
        'glow-crimson':'0 0 20px rgba(255, 42, 85, 0.15), 0 0 40px rgba(255, 42, 85, 0.05)',
        'glow-indigo':'0 0 16px rgba(74, 58, 255, 0.2), 0 0 32px rgba(74, 58, 255, 0.08)',
        'glow-white': '0 0 12px rgba(255, 255, 255, 0.06)',
        'glow-amber': '0 0 12px rgba(245, 158, 11, 0.15)',
        'focus':      '0 0 0 3px rgba(74, 58, 255, 0.12), 0 0 12px rgba(74, 58, 255, 0.06)',
      },
      borderRadius: {
        'widget': '14px',
        'card':   '12px',
        'btn':    '10px',
        'input':  '8px',
        'sm':     '6px',
        'pill':   '100px',
      },
      fontSize: {
        'micro': '8px',
        'tiny': '9px',
        'data': '10px',
        'ui': '11px',
        'body': '12px',
      },
      animation: {
        'fade-in': 'fadeInUp 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'scale-in': 'scaleIn 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ticker': 'tickerScroll 60s linear infinite',
      },
    },
  },
  plugins: [
    function({ addUtilities }: { addUtilities: Function }) {
      addUtilities({
        '.glass': {
          'backdrop-filter': 'blur(24px) saturate(1.3)',
          '-webkit-backdrop-filter': 'blur(24px) saturate(1.3)',
          'background': 'linear-gradient(180deg, rgba(30,30,36,0.85) 0%, rgba(18,18,21,0.92) 100%)',
          'border': '1px solid rgba(255, 255, 255, 0.07)',
          'border-radius': '14px',
          'box-shadow': '0 2px 6px rgba(0,0,0,0.25), 0 8px 24px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.05)',
        },
        '.scrollbar-thin': {
          'scrollbar-width': 'thin',
          'scrollbar-color': 'rgba(255,255,255,0.12) transparent',
        },
        '.text-up': { color: '#00F0FF' },
        '.text-down': { color: '#FF2A55' },
        '.text-action': { color: '#4A3AFF' },
        '.bg-up': { 'background-color': 'rgba(0, 240, 255, 0.10)' },
        '.bg-down': { 'background-color': 'rgba(255, 42, 85, 0.10)' },
      });
    },
  ],
}
