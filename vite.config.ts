import { fileURLToPath, URL } from "node:url"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    proxy: {
      // 浏览器直连本地模型服务会被 CORS 拦住（预检 OPTIONS 返回 405）。
      // 这里让 dev server 代理一层：同源请求 → Vite → 后端，浏览器就看不到跨域了。
      "/llm": {
        target: "http://127.0.0.1:8788",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/llm/, ""),
      },
      // AG-UI 后端：POST /agui/agent → SSE 流。
      // 关键是不能缓冲 —— 攒满才吐等于没做流式，所以显式关掉压缩与缓存。
      "/agui": {
        target: "http://127.0.0.1:8789",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/agui/, ""),
        configure: (proxy) => {
          proxy.on("proxyRes", (proxyRes) => {
            proxyRes.headers["cache-control"] = "no-cache, no-transform"
            proxyRes.headers["x-accel-buffering"] = "no"
          })
        },
      },
    },
  },
})
