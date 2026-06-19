import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Thầy Mark: Cho phép truy cập từ địa chỉ IP ngoài localhost
    allowedHosts: ['all'], // Thầy Mark: Chấp nhận mọi tên miền (quan trọng khi dùng ngrok)
  }
})
