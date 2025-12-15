// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react-swc";
// import path from "path";

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src"),
//     },
//   },
// });


// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// import path from 'path'
// import { viteSingleFile } from 'vite-plugin-singlefile'

// export default defineConfig({
//   plugins: [react(), viteSingleFile()],
//   build: {
//     cssCodeSplit: false,
//     assetsInlineLimit: 100000000,
//     outDir: 'dist',
//     emptyOutDir: true,
//     rollupOptions: {
//       output: {
//         inlineDynamicImports: true,
//         entryFileNames: '[name].js',
//       }
//     }
//   },
//   base: './',
//   resolve: {
//     alias: {
//       '@': path.resolve(__dirname, './src')
//     }
//   }
// })


import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  build: {
    chunkSizeWarningLimit: 150000,
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
        manualChunks: undefined,
      }
    },
    cssCodeSplit: false,
    assetsInlineLimit: 100000000,
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    manifest: false,
    write: true,
    // base: './',
  },
  base: './',
})