# 苗栗公館五穀文化村｜阿泥師傅的深夜陶藝工坊

純靜態響應式互動網站，可直接部署至 GitHub Pages。

## 檔案結構
- index.html
- style.css
- js/kiln-gacha.js
- js/pottery-canvas.js
- images/（主視覺、柴窯與六款陶器 PNG）

## 本機預覽
直接以瀏覽器開啟 `index.html` 即可。若瀏覽器限制本機儲存或資源載入，可使用 VS Code Live Server 預覽。

## GitHub Pages 部署
1. 將 ZIP 解壓縮。
2. 把 `index.html`、`style.css`、`js/`、`images/` 上傳至 GitHub Repository 根目錄。
3. Repository → Settings → Pages。
4. 選擇 Deploy from a branch，指定 `main` 與 `/(root)`，儲存。
5. 等待 GitHub Pages 部署完成。

## 說明
- 所有本地資源均使用相對路徑。
- 圖鑑收藏使用 localStorage，僅儲存在目前瀏覽器。
- 盲盒是免費的隨機互動展示，不涉及付費抽取。
- 盲盒陶器為概念示意，不代表園區實際販售品項。
- 阿泥師傅為網站原創虛構導覽角色；本網站非五穀文化村官方網站。
- 歷史背景參考五穀文化村官方網站與交通部觀光署公開資料。
