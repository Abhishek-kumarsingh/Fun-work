# Public Directory

This directory contains static assets for the Minecraft-themed portfolio application. These files are served directly without being processed by the build system.

## 📁 Contents

The public directory should contain:

- **Favicon**: The website icon shown in browser tabs
- **Images**: Static images used throughout the portfolio
- **Fonts**: Any custom fonts not imported through npm packages
- **Icons**: Site icons for various platforms (Apple Touch Icon, etc.)
- **Manifest**: Web app manifest for PWA support
- **Robots.txt**: Instructions for search engine crawlers
- **Other Static Assets**: Any other files that need to be served directly

## 🖼️ Recommended Structure

```
public/
├── favicon.ico             # Website favicon
├── logo192.png             # Logo for PWA and social sharing
├── logo512.png             # Larger logo for PWA
├── manifest.json           # Web app manifest
├── robots.txt              # Search engine instructions
├── images/                 # Image assets
│   ├── projects/           # Project screenshots
│   ├── background/         # Background textures and images
│   └── minecraft/          # Minecraft-themed assets
└── fonts/                  # Custom font files (if any)
```

## 🚀 Usage

To reference files in the public directory from your code:

```jsx
// In JSX
<img src="/images/minecraft/block.png" alt="Minecraft Block" />

// In CSS
background-image: url('/images/background/dirt.png');
```

## 🎮 Minecraft-Themed Assets

For the Minecraft theme, consider adding these types of assets:

1. **Block Textures**: Dirt, stone, grass, wood, etc.
2. **Item Icons**: Pickaxe, sword, potion, etc.
3. **Character Sprites**: Player character, mobs, etc.
4. **UI Elements**: Inventory slots, buttons, etc.
5. **Background Textures**: Sky, clouds, etc.

## 📝 Notes

- Keep image sizes optimized for web performance
- Use appropriate image formats (PNG for transparency, JPEG for photos, SVG for icons)
- Consider using WebP format with fallbacks for better performance
- Organize files in subdirectories for better management
- Make sure to respect copyright when using Minecraft-inspired assets

## 🔄 Asset Updates

When adding or updating assets:

1. Place the new files in the appropriate subdirectory
2. Reference them correctly in your components
3. Make sure they're optimized for web use
4. Test that they load correctly in development
5. Verify they're included in the production build