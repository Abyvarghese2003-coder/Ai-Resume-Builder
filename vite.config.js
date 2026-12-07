import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({

    // Remove this `apply` property to enable devtools for build as well
    devtools: false,
    

  plugins: [react()],
})
