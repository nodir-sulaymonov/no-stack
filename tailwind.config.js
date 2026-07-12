/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: '#2563eb',   // blue-600
                secondary: '#7c3aed', // violet-600
                accent: '#ec4899',    // pink-500
                ink: '#0f172a',       // slate-900 — заголовки
                body: '#475569'       // slate-600 — текст
            },
            fontFamily: {
                sans: ['Manrope', 'sans-serif']
            },
            animation: {
                "spin-slow": "spin 20s linear infinite",
                "float": "float 6s ease-in-out infinite",
                "blob": "blob 14s ease-in-out infinite"
            },
            keyframes: {
                float: {
                    '0%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                    '100%': { transform: 'translateY(0px)' }
                },
                blob: {
                    '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
                    '33%': { transform: 'translate(30px, -40px) scale(1.1)' },
                    '66%': { transform: 'translate(-20px, 20px) scale(0.95)' }
                }
            }
        },
    },
    plugins: [],
};
