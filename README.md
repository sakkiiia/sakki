# personal-homepage

基于 Vite 的个人主页。

## 本地开发

```powershell
npm install
npm run dev
```

开发地址：http://127.0.0.1:5173

## 构建

```powershell
npm run build
```

## 部署方式一：Vercel

1. 登录 https://vercel.com
2. New Project
3. Import Git Repository
4. Framework Preset 选择 Vite
5. Build Command 使用 `npm run build`
6. Output Directory 使用 `dist`
7. Deploy

仓库内已提供 `vercel.json`。

## 部署方式二：GitHub Pages

1. 创建 GitHub 仓库并推送本项目到 `main` 分支
2. 进入仓库 Settings -> Pages
3. Source 选择 GitHub Actions
4. 推送后会自动执行 `.github/workflows/deploy.yml`

仓库内已提供 GitHub Actions 部署配置。
