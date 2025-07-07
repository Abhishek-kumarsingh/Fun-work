# Minecraft Portfolio Images

This directory contains all the images and textures used in the Minecraft-themed portfolio.

## Directory Structure

```
images/
├── textures/         # Minecraft block and item textures
│   ├── dirt.png
│   ├── grass_top.png
│   ├── stone.png
│   ├── oak_planks.png
│   ├── crafting_table_top.png
│   └── ...
├── ui/               # User interface elements
│   ├── cursor.png
│   ├── inventory_bg.png
│   ├── hotbar.png
│   └── ...
└── README.md         # This file
```

## Textures

The `textures` directory contains Minecraft-style block and item textures used throughout the portfolio. These textures are referenced in the CSS using the `bg-*-pattern` classes defined in `tailwind.config.js`.

## UI Elements

The `ui` directory contains user interface elements like cursors, inventory backgrounds, and other UI components used in the interactive elements of the portfolio.

## Usage

To use these images in your components:

```jsx
// For background patterns (defined in tailwind.config.js)
<div className="bg-dirt-pattern">
  Content with dirt texture background
</div>

// For direct image references
<img src="/images/ui/cursor.png" alt="Minecraft cursor" />
```

## Adding New Images

When adding new images:

1. Place them in the appropriate subdirectory
2. For background patterns, add them to the `backgroundImage` section in `tailwind.config.js`
3. Optimize images for web use (compress PNGs, use appropriate dimensions)
4. Use consistent naming conventions

## Credits

The Minecraft-style textures and UI elements are inspired by the Minecraft game but created specifically for this portfolio to maintain a similar aesthetic while being original works.