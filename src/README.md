# Source Directory

This directory contains the source code for the Minecraft-themed portfolio application. The application is built with React, TypeScript, and Vite, with styling handled by Tailwind CSS and animations by Framer Motion.

## 📁 Directory Structure

```
src/
├── components/           # React components
│   ├── AboutSection.tsx
│   ├── SkillsSection.tsx
│   ├── ProjectsSection.tsx
│   ├── AchievementsSection.tsx
│   ├── ExperienceSection.tsx
│   ├── ContactSection.tsx
│   ├── StartScreen.tsx
│   ├── ScrollingWorld.tsx
│   ├── ScrollIndicator.tsx
│   ├── GameWorld.tsx
│   └── README.md
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
├── index.css            # Global styles
├── vite-env.d.ts        # Vite environment type declarations
└── README.md            # This file
```

## 🚀 Key Files

### main.tsx

The entry point of the application. It renders the root React component (`App`) into the DOM.

```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### App.tsx

The main application component that manages the application state and renders either the start screen or the scrolling world based on user interaction.

```tsx
function App() {
  const [gameStarted, setGameStarted] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-minecraft-sky to-minecraft-grass overflow-x-hidden">
      <AnimatePresence mode="wait">
        {!gameStarted ? (
          <StartScreen key="start" onStartGame={() => setGameStarted(true)} />
        ) : (
          <ScrollingWorld key="game" />
        )}
      </AnimatePresence>
    </div>
  );
}
```

### index.css

Contains global styles and Tailwind CSS imports. This file sets up the base styling for the entire application.

## 🎨 Styling Approach

The application uses Tailwind CSS for styling with custom Minecraft-themed colors and utilities defined in the `tailwind.config.js` file at the project root. The styling approach follows these principles:

1. **Utility-First**: Using Tailwind's utility classes for most styling needs
2. **Custom Theme**: Minecraft-inspired color palette and design elements
3. **Responsive Design**: Mobile-first approach with responsive utilities
4. **Component Encapsulation**: Styles are applied directly to components

## 🔄 State Management

The application uses React's built-in state management with hooks:

- `useState`: For component-level state
- `useEffect`: For side effects and lifecycle management

The main application state is managed in the `App.tsx` file, which controls whether to show the start screen or the scrolling world.

## 🎬 Animation System

Animations are implemented using Framer Motion, a production-ready motion library for React. The animation system follows these patterns:

1. **Page Transitions**: Smooth transitions between the start screen and scrolling world
2. **Scroll-Based Animations**: Elements that animate based on scroll position
3. **Interactive Animations**: Hover and click animations for interactive elements
4. **Decorative Animations**: Background particles and floating elements

## 🧩 Component Architecture

Components follow a hierarchical structure:

1. **App**: The root component that manages the main application state
2. **Layout Components**: `StartScreen` and `ScrollingWorld` that define the main layouts
3. **Section Components**: Individual content sections like `AboutSection`, `SkillsSection`, etc.
4. **Utility Components**: Reusable components like `ScrollIndicator`

## 🚀 Getting Started with Development

To start developing:

1. Understand the component structure in the `components` directory
2. Modify content in the section components to personalize your portfolio
3. Adjust styles using Tailwind classes
4. Customize animations by modifying Framer Motion properties

## 🔧 TypeScript Usage

The application uses TypeScript for type safety. Key patterns include:

1. **Interface Definitions**: For component props
2. **Type Annotations**: For state variables and function returns
3. **Type Guards**: When necessary for conditional rendering
4. **Generics**: For reusable component patterns

## 📱 Responsive Design Implementation

The responsive design is implemented using:

1. **Tailwind Breakpoints**: `sm`, `md`, `lg`, `xl` breakpoints
2. **Conditional Rendering**: Different elements for different screen sizes
3. **Flexible Layouts**: Using Flexbox and Grid for adaptable layouts
4. **Responsive Typography**: Text sizes that adjust to screen width