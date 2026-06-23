import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// react-native-web web build:
//  - alias `react-native` → `react-native-web`
//  - swap the native icon/gradient libs for web equivalents
//  - `@` → src
export default defineConfig({
  plugins: [react()],
  define: {
    global: 'window',
    __DEV__: JSON.stringify(false),
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'production'),
  },
  resolve: {
    alias: {
      'react-native': 'react-native-web',
      'lucide-react-native': 'lucide-react',
      'expo-linear-gradient': path.resolve(__dirname, 'src/shims/expo-linear-gradient.tsx'),
      '@': path.resolve(__dirname, 'src'),
    },
    extensions: ['.web.tsx', '.web.ts', '.tsx', '.ts', '.jsx', '.js', '.json'],
  },
  optimizeDeps: {
    esbuildOptions: { resolveExtensions: ['.web.js', '.js', '.ts', '.tsx', '.jsx'] },
  },
});
