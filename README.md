# GPT Image 2 Prompts Viewer

一個優雅的網站，用於快速索引和瀏覽來自 [awesome-gpt-image](https://github.com/ZeroLu/awesome-gpt-image) 的 GPT Image 2 提示詞集合。

## 功能特色

- 🔍 **強大搜尋**: 即時搜尋提示詞、標題和標籤
- 🏷️ **智能分類**: 按類別和標籤篩選
- 📋 **一鍵複製**: 快速複製提示詞到剪貼簿
- 🎨 **雙模式顯示**: 網格和列表兩種視圖模式
- 🌓 **深色模式**: 自動適應系統主題
- 📱 **響應式設計**: 完美支持各種裝置

## 快速開始

### 本地開發

1. 安裝依賴：
```bash
npm install
# 或
yarn install
# 或
pnpm install
```

2. 啟動開發伺服器：
```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

3. 在瀏覽器開啟 [http://localhost:3000](http://localhost:3000)

## 部署到 Vercel

### 方法 1: 使用 Vercel CLI

1. 安裝 Vercel CLI（如果尚未安裝）：
```bash
npm install -g vercel
```

2. 在專案目錄執行：
```bash
vercel
```

3. 按照提示完成部署

### 方法 2: 從 GitHub 部署

1. 將專案推送到 GitHub：
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. 登入 [Vercel](https://vercel.com)

3. 點擊 "Add New Project"

4. 從 GitHub 匯入您的倉庫

5. 點擊 "Deploy"

## 技術棧

- **框架**: Next.js 14 (App Router)
- **語言**: TypeScript
- **樣式**: Tailwind CSS
- **圖標**: Lucide React
- **部署**: Vercel

## 專案結構

```
gpt-image-prompts-viewer/
├── app/
│   ├── data/
│   │   └── prompts.ts          # 提示詞數據
│   ├── globals.css             # 全局樣式
│   ├── layout.tsx              # 根佈局
│   └── page.tsx                # 主頁面
├── public/                     # 靜態資源
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## 自定義提示詞

要添加或修改提示詞，請編輯 `app/data/prompts.ts` 檔案：

```typescript
export const prompts: Prompt[] = [
  {
    id: "unique-id",
    title: "提示詞標題",
    prompt: "完整的提示詞內容...",
    category: "分類名稱",
    tags: ["標籤1", "標籤2"],
  },
  // 添加更多提示詞...
];
```

## 授權

本專案基於 MIT 授權。提示詞內容來自 [awesome-gpt-image](https://github.com/ZeroLu/awesome-gpt-image)。

## 致謝

感謝 [ZeroLu](https://github.com/ZeroLu) 整理和分享這些優質的 GPT Image 2 提示詞。
