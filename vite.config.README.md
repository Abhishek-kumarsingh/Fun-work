# Vite Configuration

This file contains the configuration for Vite, the build tool used for the Minecraft-themed portfolio application. Vite provides a fast development server with hot module replacement (HMR) and optimized production builds.

## 🚀 Configuration Overview

The current configuration is minimal but effective for a React TypeScript project:

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
```

## 🔧 Key Components

### Plugins

The configuration includes the React plugin for Vite, which provides:

- JSX/TSX support
- Fast Refresh (HMR for React components)
- Automatic React imports
- Development optimizations

```ts
plugins: [react()]
```

### Dependency Optimization

The configuration excludes `lucide-react` from dependency pre-bundling:

```ts
optimizeDeps: {
  exclude: ['lucide-react'],
}
```

This can help with specific packages that might have issues with Vite's default pre-bundling process.

## 🛠️ Extending the Configuration

You can extend this configuration for additional features:

### Environment Variables

```ts
export default defineConfig({
  // Existing config...
  
  // Define environment variables
  define: {
    'process.env.SOME_API_KEY': JSON.stringify('your-api-key'),
  },
});
```

### Path Aliases

```ts
export default defineConfig({
  // Existing config...
  
  // Configure path aliases
  resolve: {
    alias: {
      '@': '/src',
      '@components': '/src/components',
    },
  },
});
```

### Build Optimization

```ts
export default defineConfig({
  // Existing config...
  
  // Build configuration
  build: {
    outDir: 'dist',
    minify: 'terser',
    sourcemap: false,
    // Split chunks
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          animations: ['framer-motion'],
        },
      },
    },
  },
});
```

### Development Server

```ts
export default defineConfig({
  // Existing config...
  
  // Development server configuration
  server: {
    port: 3000,
    open: true,
    cors: true,
    // Proxy API requests
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
});
```

## 📚 Resources

- [Vite Documentation](https://vitejs.dev/config/)
- [Vite React Plugin](https://github.com/vitejs/vite/tree/main/packages/plugin-react)
- [Vite Build Optimization](https://vitejs.dev/guide/build.html)
- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)