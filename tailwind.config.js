/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Inter', 'Roboto', 'Open Sans', 'sans-serif'],
        'pixel': ['"Press Start 2P"', 'monospace'],
        'minecraft': ['"Minecraft"', '"Press Start 2P"', 'monospace'],
      },
      colors: {
        primary: {
          DEFAULT: '#2563eb', // blue-600
          light: '#3b82f6',   // blue-500
          dark: '#1e40af',    // blue-800
        },
        secondary: {
          DEFAULT: '#f3f4f6', // gray-100
          dark: '#1f2937',    // gray-800
        },
        accent: {
          DEFAULT: '#f59e42', // orange-400
          emerald: '#10b981', // emerald-500
        },
        text: {
          primary: '#1e293b', // slate-800
          secondary: '#64748b', // slate-400
          light: '#f9fafb', // gray-50
        },
        background: {
          light: '#f9fafb', // gray-50
          dark: '#0f172a', // slate-900
        },
        border: {
          DEFAULT: '#e5e7eb', // gray-200
        },
        error: '#ef4444', // red-500
        success: '#22c55e', // green-500
        warning: '#facc15', // yellow-400
        minecraft: {
          dirt: '#8B5A2B',
          grass: '#5D9C42',
          stone: '#7A7A7A',
          wood: '#A0692C',
          gold: '#FCDC5C',
          diamond: '#77F9FF',
          emerald: '#3DD56D',
          redstone: '#FF3F3F',
          obsidian: '#15151B',
          creeper: '#0C9E0A',
          sky: '#3CB3DA',
          night: '#0A0A36',
          water: '#3D6AFF',
          lava: '#E25822',
          sand: '#E3D4A0',
          netherrack: '#723232',
          endstone: '#DBDE9E',
          bedrock: '#252525',
          leaves: '#3A5E2A',
          planks: '#B88C4A',
          brick: '#9A5A45',
          coal: '#252525',
          iron: '#DBDBDB',
          tnt: '#DD412F',
          bookshelf: '#9C7F4E',
          menu: 'rgba(0, 0, 0, 0.8)',
          button: {
            default: '#999999',
            hover: '#AAAAAA',
            active: '#BBBBBB',
            disabled: '#555555',
          },
          text: {
            primary: '#FFFFFF',
            secondary: '#EEEEEE',
            accent: '#FFFF55',
            error: '#FF5555',
            success: '#55FF55',
          }
        }
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'dig': 'dig 0.5s ease-in-out',
        'walk': 'walk 1s steps(8) infinite',
        'creeper-pulse': 'creeper-pulse 2s ease-in-out infinite',
        'block-hover': 'block-hover 1s ease-in-out infinite',
        'pixelate': 'pixelate 0.3s ease-in-out',
        'fade-in-down': 'fade-in-down 0.5s ease-out',
        'fade-in-up': 'fade-in-up 0.5s ease-out',
        'rotate-slow': 'rotate 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #FCDC5C, 0 0 10px #FCDC5C, 0 0 15px #FCDC5C' },
          '100%': { boxShadow: '0 0 10px #FCDC5C, 0 0 20px #FCDC5C, 0 0 30px #FCDC5C' },
        },
        dig: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
        walk: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'creeper-pulse': {
          '0%, 100%': { backgroundColor: 'rgba(12, 158, 10, 0.2)' },
          '50%': { backgroundColor: 'rgba(12, 158, 10, 0.4)' },
        },
        'block-hover': {
          '0%, 100%': { transform: 'translateY(0) rotate(0)' },
          '50%': { transform: 'translateY(-5px) rotate(1deg)' },
        },
        pixelate: {
          '0%': { filter: 'blur(10px)' },
          '100%': { filter: 'blur(0)' },
        },
        'fade-in-down': {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'pixel': '4px 4px 0px 0px rgba(0,0,0,0.3)',
        'pixel-lg': '6px 6px 0px 0px rgba(0,0,0,0.3)',
        'inset-pixel': 'inset 2px 2px 0px 0px rgba(255,255,255,0.3), inset -2px -2px 0px 0px rgba(0,0,0,0.3)',
        'minecraft': '0 0 0 2px #000000, inset 0 0 0 2px #FFFFFF',
        'minecraft-inset': 'inset 0 0 0 2px #000000, inset 0 0 0 4px #FFFFFF',
        'minecraft-button': '2px 2px 0 2px #000000',
      },
      backgroundImage: {
        'dirt-pattern': "url('/images/textures/dirt.png')",
        'grass-pattern': "url('/images/textures/grass_top.png')",
        'stone-pattern': "url('/images/textures/stone.png')",
        'wood-pattern': "url('/images/textures/oak_planks.png')",
        'crafting-pattern': "url('/images/textures/crafting_table_top.png')",
        'inventory-pattern': "url('/images/ui/inventory_bg.png')",
      },
      borderWidth: {
        '3': '3px',
      },
      gridTemplateColumns: {
        'inventory': 'repeat(9, minmax(0, 1fr))',
        'hotbar': 'repeat(9, minmax(0, 1fr))',
      },
      cursor: {
        'minecraft': 'url("/images/ui/cursor.png"), auto',
      },
    },
  },
  plugins: [],
};