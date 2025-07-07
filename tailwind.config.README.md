# Tailwind CSS Configuration

This file contains the custom Tailwind CSS configuration for the Minecraft-themed portfolio application. It extends the default Tailwind configuration with Minecraft-inspired colors, animations, and other custom styles.

## 🎮 Minecraft Theme

### Colors

The configuration includes a custom color palette inspired by Minecraft blocks and elements:

```js
colors: {
  minecraft: {
    dirt: '#8B4513',      // Brown dirt block color
    grass: '#7CB342',     // Green grass block color
    stone: '#808080',     // Gray stone block color
    wood: '#D2691E',      // Brown wooden planks color
    gold: '#FFD700',      // Gold ore/block color
    diamond: '#B9F2FF',   // Diamond ore/block color
    emerald: '#50C878',   // Emerald ore/block color
    redstone: '#FF0000',  // Redstone ore/dust color
    obsidian: '#1C1C1C',  // Black obsidian block color
    creeper: '#0F7B0F',   // Green creeper color
    sky: '#87CEEB',       // Blue sky color
    night: '#191970',     // Dark blue night sky color
  }
}
```

Usage example:
```jsx
<div className="bg-minecraft-dirt text-minecraft-gold">
  Minecraft-themed content
</div>
```

### Fonts

The configuration includes a pixel font family using "Press Start 2P" for the authentic retro game look:

```js
fontFamily: {
  'pixel': ['"Press Start 2P"', 'monospace'],
}
```

Usage example:
```jsx
<h1 className="font-pixel text-2xl">
  Minecraft Portfolio
</h1>
```

## 🎬 Custom Animations

The configuration includes custom animations for interactive elements:

### Animation Classes

```js
animation: {
  'bounce-slow': 'bounce 2s infinite',
  'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  'float': 'float 3s ease-in-out infinite',
  'glow': 'glow 2s ease-in-out infinite alternate',
}
```

### Custom Keyframes

```js
keyframes: {
  float: {
    '0%, 100%': { transform: 'translateY(0px)' },
    '50%': { transform: 'translateY(-10px)' },
  },
  glow: {
    '0%': { boxShadow: '0 0 5px #FFD700, 0 0 10px #FFD700, 0 0 15px #FFD700' },
    '100%': { boxShadow: '0 0 10px #FFD700, 0 0 20px #FFD700, 0 0 30px #FFD700' },
  }
}
```

Usage example:
```jsx
<div className="animate-float">
  Floating element
</div>

<button className="animate-glow">
  Glowing button
</button>
```

## 🎨 Custom Shadows

The configuration includes pixel-perfect shadows for the blocky Minecraft look:

```js
boxShadow: {
  'pixel': '4px 4px 0px 0px rgba(0,0,0,0.3)',
  'pixel-lg': '6px 6px 0px 0px rgba(0,0,0,0.3)',
  'inset-pixel': 'inset 2px 2px 0px 0px rgba(255,255,255,0.3), inset -2px -2px 0px 0px rgba(0,0,0,0.3)',
}
```

Usage example:
```jsx
<div className="shadow-pixel bg-minecraft-wood p-4">
  Block with pixel shadow
</div>

<button className="shadow-inset-pixel bg-minecraft-stone">
  Button with inset pixel shadow
</button>
```

## 🚀 Content Configuration

The configuration specifies which files Tailwind should scan for class usage:

```js
content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
```

This ensures that Tailwind only generates the CSS for classes that are actually used in your HTML, React components, and other files.

## 🔧 Customization

To customize this configuration:

1. **Add New Colors**: Extend the `minecraft` color palette with additional colors
2. **Create New Animations**: Add new keyframes and animation classes
3. **Modify Shadows**: Adjust the shadow values for different effects
4. **Add Custom Utilities**: Extend with other Tailwind utilities as needed

Example of adding a new color:
```js
colors: {
  minecraft: {
    // Existing colors...
    lava: '#FF4500',  // Orange-red lava color
  }
}
```

## 📚 Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Customizing Tailwind](https://tailwindcss.com/docs/configuration)
- [Minecraft Color Palette Reference](https://minecraft.fandom.com/wiki/Minecraft_Wiki)