/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: '#007AFF',
                secondary: '#6366f1',
                darkBg: '#050505',
                darkCard: '#111111'
            },
            fontFamily: {
                sans: ['Manrope', 'sans-serif']
            },
            animation: {
                "spin-slow": "spin 20s linear infinite",
                "float": "float 6s ease-in-out infinite",
            },
            keyframes: {
                float: {
                    '0%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                    '100%': { transform: 'translateY(0px)' }
                }
            }
        },
    },
    plugins: [],
};
