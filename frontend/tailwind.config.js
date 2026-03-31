/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                green: {
                    400: '#4ade80',
                    500: '#22c55e',
                    neon: '#00FF88',
                },
                dark: {
                    900: '#050505',
                    800: '#0a0a0a',
                    700: '#111111',
                    600: '#161616',
                    500: '#1a1a1a',
                    400: '#222222',
                    300: '#2a2a2a',
                    200: '#333333',
                    100: '#444444',
                },
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.5s ease-out',
                'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
                'float': 'float 6s ease-in-out infinite',
                'counter': 'counter 1s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                pulseGlow: {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(0,255,136,0.3)' },
                    '50%': { boxShadow: '0 0 40px rgba(0,255,136,0.6)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
            },
            backdropBlur: {
                xs: '2px',
            },
            boxShadow: {
                'neon': '0 0 20px rgba(0,255,136,0.3)',
                'neon-lg': '0 0 40px rgba(0,255,136,0.5)',
                'card': '0 4px 24px rgba(0,0,0,0.4)',
                'glass': '0 8px 32px rgba(0,0,0,0.5)',
            }
        },
    },
    plugins: [],
}
