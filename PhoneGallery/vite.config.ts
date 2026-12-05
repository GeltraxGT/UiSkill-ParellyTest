import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The gallery owns 5174. The Aqua shop (Phone) runs on the default 5173,
  // so both apps can run at once and are never confused for each other.
  server: { port: 5174, strictPort: true },
})
