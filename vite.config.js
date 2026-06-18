import { defineConfig } from 'vite'

export default defineConfig({
  // 使用相对路径，兼容 GitHub Pages 的 /仓库名/ 子路径，也兼容 Vercel 根路径部署
  base: './'
})
