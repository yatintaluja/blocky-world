import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The compiled page lands in build/ with stable file names (index.html, blocks.js, blocks.css).
export default defineConfig({
    plugins: [react()],
    base: './',
    build: {
        outDir: 'build',
        emptyOutDir: true,
        target: 'es2020',
        rollupOptions: {
            output: {
                entryFileNames: 'blocks.js',
                chunkFileNames: '[name].js',
                assetFileNames: info => {
                    const names = (info as any).names || [(info as any).name || ''];
                    return names.some((n: string) => n.endsWith('.css')) ? 'blocks.css' : 'assets/[name][extname]';
                },
            },
        },
    },
    server: { port: 5174, host: true },
    preview: { port: 8001, host: true },
});
