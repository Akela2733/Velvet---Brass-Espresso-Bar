import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig} from 'vite';

// Ensure user uploaded image is copied to assets/public
try {
  const srcImage = 'C:/Users/Akela/.gemini/antigravity-ide/brain/29c06bd6-7644-4d99-be17-df89dbc44641/media__1784795210456.jpg';
  const destDir = path.resolve(__dirname, 'assets/public');
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  if (fs.existsSync(srcImage)) {
    fs.copyFileSync(srcImage, path.resolve(destDir, 'cafe_latte_doodle.jpg'));
    console.log('[Vite] Successfully copied cafe_latte_doodle.jpg');
  }
} catch (e) {
  console.error('[Vite] Image copy error:', e);
}

export default defineConfig(() => {
  return {
    publicDir: 'assets/public',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      fs: {
        allow: ['.', 'C:/Users/Akela/.gemini/antigravity-ide/brain/29c06bd6-7644-4d99-be17-df89dbc44641'],
      },
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
