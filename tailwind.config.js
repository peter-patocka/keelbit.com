module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#05070D',
          2: '#0A0F1C',
          3: '#111830',
        },
        brand: {
          DEFAULT: '#3461FF',
          soft: '#86A2FF',
          deep: '#1E3A8A',
        },
        signal: '#FFB547',
        paper: {
          DEFAULT: '#F3F1EA',
          ink: '#0B1020',
        },
        fg: '#E9EDF6',
        muted: '#9AA5BD',
      },
      fontFamily: {
        sans: ['"Instrument Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        site: '1320px',
      },
    },
  },
  plugins: [],
}
