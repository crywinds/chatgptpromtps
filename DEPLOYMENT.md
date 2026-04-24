# 部署到 Vercel 詳細指南

## 前置要求

- GitHub 帳號
- Vercel 帳號（可用 GitHub 登入）
- Git 已安裝在本地

## 步驟 1: 準備 GitHub 倉庫

### 1.1 在 GitHub 建立新倉庫

1. 登入 [GitHub](https://github.com)
2. 點擊右上角的 "+" -> "New repository"
3. 輸入倉庫名稱，例如: `gpt-image-prompts-viewer`
4. 選擇 Public 或 Private
5. **不要**勾選 "Add a README file"
6. 點擊 "Create repository"

### 1.2 將專案推送到 GitHub

在專案目錄執行以下命令：

```bash
# 初始化 Git（如果尚未初始化）
git init

# 添加所有檔案
git add .

# 提交變更
git commit -m "Initial commit: GPT Image Prompts Viewer"

# 添加遠端倉庫（替換成你的 GitHub 倉庫 URL）
git remote add origin https://github.com/your-username/gpt-image-prompts-viewer.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

## 步驟 2: 在 Vercel 部署

### 方法 A: 從 Vercel Dashboard 部署（推薦）

1. 登入 [Vercel](https://vercel.com)
2. 點擊 "Add New..." -> "Project"
3. 選擇 "Import Git Repository"
4. 找到你剛才建立的 GitHub 倉庫，點擊 "Import"
5. Vercel 會自動偵測這是 Next.js 專案
6. 確認設定：
   - Framework Preset: `Next.js`
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `.next`
7. 點擊 "Deploy"
8. 等待 2-3 分鐘，部署完成！

### 方法 B: 使用 Vercel CLI

1. 安裝 Vercel CLI：
```bash
npm install -g vercel
```

2. 登入 Vercel：
```bash
vercel login
```

3. 在專案目錄執行：
```bash
vercel
```

4. 按照提示操作：
   - Set up and deploy? `Y`
   - Which scope? 選擇你的帳號
   - Link to existing project? `N`
   - What's your project's name? `gpt-image-prompts-viewer`
   - In which directory is your code located? `./`
   - Want to override the settings? `N`

5. 部署到生產環境：
```bash
vercel --prod
```

## 步驟 3: 查看部署結果

部署完成後，Vercel 會提供一個 URL，例如：
```
https://gpt-image-prompts-viewer.vercel.app
```

你可以：
- 點擊連結查看網站
- 在 Vercel Dashboard 查看部署狀態
- 設定自訂網域名稱

## 步驟 4: 自訂網域（選擇性）

1. 在 Vercel Dashboard 進入你的專案
2. 點擊 "Settings" -> "Domains"
3. 輸入你的網域名稱
4. 按照指示在你的 DNS 提供商添加記錄

## 更新部署

當你修改程式碼後：

```bash
git add .
git commit -m "描述你的變更"
git push
```

Vercel 會自動偵測變更並重新部署！

## 常見問題

### Q: 部署失敗怎麼辦？
A: 檢查 Vercel 的部署日誌，通常會顯示具體錯誤。常見問題：
- 依賴項未安裝：確認 `package.json` 正確
- 建置錯誤：在本地執行 `npm run build` 測試

### Q: 如何查看部署日誌？
A: 在 Vercel Dashboard -> 專案 -> Deployments -> 點擊具體部署 -> Building

### Q: 支援哪些 Node.js 版本？
A: Vercel 預設使用最新的 LTS 版本。可在 `package.json` 指定：
```json
{
  "engines": {
    "node": ">=18.0.0"
  }
}
```

### Q: 如何回滾到舊版本？
A: 在 Vercel Dashboard -> Deployments -> 找到舊的部署 -> Promote to Production

## 效能優化建議

1. **啟用圖片優化**: Next.js 自動優化，確保使用 `next/image`
2. **啟用快取**: Vercel 自動處理靜態資源快取
3. **分析包大小**: 執行 `npm run build` 查看建置分析
4. **使用 Edge Functions**: 需要時可考慮使用 Vercel Edge

## 監控和分析

Vercel 提供內建分析：
- 訪問量統計
- 效能指標
- 錯誤追蹤

在專案 Dashboard 的 "Analytics" 標籤查看。

## 安全建議

1. 不要在程式碼中包含敏感資訊
2. 使用環境變數存儲 API 金鑰
3. 定期更新依賴項：`npm update`
4. 審查 Vercel 的安全建議

---

🎉 恭喜！你的 GPT Image Prompts Viewer 已成功部署到 Vercel！
