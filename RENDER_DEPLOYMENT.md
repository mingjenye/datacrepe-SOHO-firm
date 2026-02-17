# Render 部署配置完整指南

## 📋 项目信息

- **项目类型**: Vite + React 静态网站
- **构建工具**: Vite 6.0.3
- **Node.js 版本**: 建议使用 18.x 或更高版本

---

## 🎯 Render 配置说明

### 方式一：使用 render.yaml（自动部署，推荐）

已为你创建了 `render.yaml` 配置文件，包含以下设置：

#### 配置详解：

```yaml
services:
  - type: web                              # 服务类型：Web 服务
    name: datacrepe-soho-firm              # 服务名称（可自定义）
    env: static                            # 环境类型：静态网站
    buildCommand: npm install && npm run build  # 构建命令
    staticPublishPath: ./dist              # 构建输出目录
    pullRequestPreviewsEnabled: true       # 启用 PR 预览
    
    # 安全标头配置
    headers:
      - path: /*
        name: X-Frame-Options
        value: SAMEORIGIN                  # 防止点击劫持
      - path: /*
        name: X-Content-Type-Options
        value: nosniff                     # 防止 MIME 类型嗅探
      - path: /*
        name: X-XSS-Protection
        value: 1; mode=block               # XSS 保护
    
    # 路由配置（支持 SPA 路由）
    routes:
      - type: rewrite
        source: /*
        destination: /index.html           # 所有路由重定向到 index.html
```

---

### 方式二：手动在 Render 控制台配置

如果不使用 `render.yaml`，可以在 Render Dashboard 手动配置：

#### 基本设置：

| 配置项 | 值 | 说明 |
|--------|-----|------|
| **Name** | `datacrepe-soho-firm` | 服务名称（自定义） |
| **Environment** | `Static Site` | 选择静态网站 |
| **Build Command** | `npm install && npm run build` | 构建命令 |
| **Publish Directory** | `dist` | 构建输出目录 |

#### 高级设置（可选）：

| 配置项 | 值 | 说明 |
|--------|-----|------|
| **Node Version** | `18` 或更高 | Node.js 版本 |
| **Auto-Deploy** | `Yes` | 自动部署（推送代码自动部署） |
| **Branch** | `main` | 部署分支 |

---

## 🚀 部署步骤

### Step 1: 提交配置文件到 Git

```bash
# 添加新创建的配置文件
git add .gitignore render.yaml RENDER_DEPLOYMENT.md

# 提交
git commit -m "Add Render deployment configuration"

# 推送到 GitHub
git push origin main
```

### Step 2: 在 Render 创建新服务

#### 选项 A：使用 render.yaml（推荐）

1. 访问 [Render Dashboard](https://dashboard.render.com/)
2. 点击 **"New +"** → 选择 **"Blueprint"**
3. 连接你的 GitHub 仓库：`mingjenye/datacrepe-SOHO-firm`
4. Render 会自动检测 `render.yaml` 并应用配置
5. 点击 **"Apply"** 开始部署

#### 选项 B：手动创建静态网站

1. 访问 [Render Dashboard](https://dashboard.render.com/)
2. 点击 **"New +"** → 选择 **"Static Site"**
3. 连接你的 GitHub 仓库：`mingjenye/datacrepe-SOHO-firm`
4. 填写配置：
   - **Name**: `datacrepe-soho-firm`
   - **Branch**: `main`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
5. 点击 **"Create Static Site"**

### Step 3: 等待构建完成

- 首次部署通常需要 2-5 分钟
- 可以在 Render Dashboard 查看构建日志
- 构建成功后，会显示网站 URL

---

## 🔧 环境变量配置（如果需要）

虽然这个项目目前是纯前端项目，但如果将来需要添加环境变量：

### 在 Render Dashboard 添加环境变量：

1. 进入你的服务设置
2. 点击 **"Environment"** 标签
3. 添加环境变量（例如）：

| Key | Value | 说明 |
|-----|-------|------|
| `VITE_API_URL` | `https://api.example.com` | API 地址 |
| `VITE_EMAILJS_SERVICE_ID` | `service_xxx` | EmailJS 服务 ID |
| `VITE_EMAILJS_TEMPLATE_ID` | `template_xxx` | EmailJS 模板 ID |
| `VITE_EMAILJS_PUBLIC_KEY` | `your_public_key` | EmailJS 公钥 |

### 在代码中使用环境变量：

```javascript
// 在 src/App.jsx 或其他文件中
const apiUrl = import.meta.env.VITE_API_URL;
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
```

**注意**: Vite 环境变量必须以 `VITE_` 开头才能暴露给客户端代码。

---

## 🌐 自定义域名配置

部署成功后，Render 会提供一个默认域名（如 `datacrepe-soho-firm.onrender.com`）。

### 添加自定义域名：

1. 在 Render Dashboard 进入你的服务
2. 点击 **"Settings"** → **"Custom Domain"**
3. 点击 **"Add Custom Domain"**
4. 输入你的域名（例如：`www.datacrepe.com`）
5. 在你的域名注册商添加 DNS 记录：

#### DNS 配置示例：

**如果使用根域名（datacrepe.com）：**
```
类型: A
名称: @
值: 216.24.57.1（Render 的 IP，请参考 Render 提供的最新 IP）
```

**如果使用子域名（www.datacrepe.com）：**
```
类型: CNAME
名称: www
值: datacrepe-soho-firm.onrender.com
```

6. 等待 DNS 传播（通常 5-30 分钟）
7. Render 会自动配置 SSL 证书（Let's Encrypt）

---

## 📊 部署状态和监控

### 查看部署状态：

- **Dashboard**: https://dashboard.render.com/
- **Deploy Logs**: 查看每次部署的详细日志
- **Events**: 查看服务的所有事件

### 自动部署：

- 每次推送到 `main` 分支，Render 会自动触发新的部署
- 可以在 Settings 中配置部署分支
- 支持 Pull Request 预览（已在 render.yaml 中启用）

---

## ⚡ 性能优化建议

### 1. 启用 CDN（Render 免费计划已包含）

Render 自动使用全球 CDN 分发静态资源。

### 2. 添加缓存标头

在 `render.yaml` 中添加缓存配置：

```yaml
headers:
  - path: /assets/*
    name: Cache-Control
    value: public, max-age=31536000, immutable
  - path: /*.js
    name: Cache-Control
    value: public, max-age=31536000, immutable
  - path: /*.css
    name: Cache-Control
    value: public, max-age=31536000, immutable
```

### 3. 优化构建

确保 `vite.config.js` 有以下配置：

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
})
```

---

## 🐛 常见问题排查

### 问题 1: 构建失败 "Cannot find module"

**解决方案**:
- 确保 `package.json` 中所有依赖都在 `dependencies` 而非 `devDependencies`
- 或者修改构建命令为：`npm ci && npm run build`

### 问题 2: 页面刷新后 404

**解决方案**:
- 确保 `render.yaml` 中有正确的路由重写规则
- 或在 Render Dashboard 的 Rewrites/Redirects 中添加：
  ```
  Source: /*
  Destination: /index.html
  Status: 200
  ```

### 问题 3: 环境变量未生效

**解决方案**:
- 确保环境变量以 `VITE_` 开头
- 修改环境变量后需要重新部署
- 在构建日志中检查环境变量是否正确加载

### 问题 4: 构建时间过长

**解决方案**:
- 检查 `node_modules` 是否在 `.gitignore` 中
- 使用 `npm ci` 替代 `npm install`（更快，更可靠）
- 考虑升级到 Render 付费计划（更强大的构建机器）

---

## 📝 完整的 package.json 检查清单

确保你的 `package.json` 包含以下内容：

```json
{
  "name": "datacurate-site",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "lucide-react": "^0.460.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.16",
    "vite": "^6.0.3"
  }
}
```

✅ 所有依赖都正确配置

---

## 🎉 部署成功后

### 1. 测试网站功能
- 访问 Render 提供的 URL
- 测试所有页面和功能
- 特别测试联系表单（邮件发送功能）

### 2. 配置邮件服务
- 按照 `EMAIL_SETUP.md` 配置 EmailJS、Formspree 或 Web3Forms
- 如果使用环境变量，在 Render 中添加相应的 `VITE_*` 变量

### 3. 设置自定义域名
- 按照上面的步骤添加自定义域名
- 等待 SSL 证书自动配置

### 4. 监控和维护
- 定期检查 Render Dashboard 的使用情况
- 查看访问日志和错误日志
- 设置部署通知（Settings → Notifications）

---

## 💰 Render 定价说明

### 免费计划（Free Tier）:
- ✅ 静态网站托管：**完全免费**
- ✅ 自动 SSL 证书
- ✅ 全球 CDN
- ✅ 自动部署
- ✅ 100GB 带宽/月
- ✅ Pull Request 预览

### 付费计划（如需更多资源）:
- **Starter**: $7/月
  - 更多带宽
  - 更快的构建速度
  - 优先技术支持

对于这个项目，**免费计划完全够用**！

---

## 📚 相关资源

- [Render 官方文档](https://render.com/docs)
- [Render 静态网站指南](https://render.com/docs/static-sites)
- [Vite 部署文档](https://vitejs.dev/guide/static-deploy.html)
- [GitHub 仓库](https://github.com/mingjenye/datacrepe-SOHO-firm)

---

## ✅ 部署检查清单

- [ ] `.gitignore` 文件已创建
- [ ] `render.yaml` 文件已创建并配置
- [ ] 所有文件已提交到 Git
- [ ] 代码已推送到 GitHub
- [ ] 在 Render 创建了新服务
- [ ] 构建成功
- [ ] 网站可以访问
- [ ] 联系表单测试通过
- [ ] （可选）自定义域名已配置
- [ ] （可选）环境变量已设置

---

## 🆘 需要帮助？

如果遇到任何问题：

1. 查看 Render 构建日志
2. 参考本文档的"常见问题排查"部分
3. 访问 [Render Community Forum](https://community.render.com/)
4. 联系 Render 技术支持

---

**部署愉快！🚀**
