# 嶼光手作蛋糕 Yu Kwong Patisserie — 靜態多頁網站

繁體中文（香港小店風格）特色蛋糕網站，採用純 HTML5 + CSS3 + Vanilla JS 編寫，無需任何建置工具（無 React / npm），三頁可獨立修改，並已預留 GTM、GA4 `whatsapp_click` 事件與完整 SEO 設定，可直接部署至 Vercel。

## 檔案結構

```text
yuguang-bakery/
├── index.html          # 首頁（主視覺、小店理念、3 款招牌精選、訂購流程）
├── products.html       # 產品頁（分類篩選、6 款蛋糕詳細介紹與專屬 WhatsApp 落單）
├── about.html          # 自我介紹頁（主理人故事、食材堅持、FAQ 手風琴）
├── css/
│   └── style.css       # 共用樣式表
├── js/
│   └── main.js         # 手機選單、分類篩選、FAQ 及 GTM dataLayer 事件
├── images/             # 網站圖片資料夾
├── sitemap.xml         # 搜尋引擎網站地圖
├── robots.txt          # 爬蟲規則
└── vercel.json         # Vercel 快取與安全標頭設定
```

## 上線前必改項目（3 步完成）

1. **替換真實 WhatsApp 號碼**：
   全站搜尋 `85265420000` 及 `+852 6542 XXXX`，改為你的真實香港電話號碼（例如 `85265421234`）。
2. **替換你的自訂網址**：
   全站搜尋 `https://yourdomain.com`（包括 `canonical`、`og:url`、`og:image`、JSON-LD、`sitemap.xml` 及 `robots.txt`），改為你的正式網域。
3. **接駁 GTM 與 GA4 `whatsapp_click` 事件**：
   - 在 `index.html`、`products.html`、`about.html` 取消註解 GTM `<script>` 及 `<noscript>`，並將 `GTM-XXXXXXX` 改為你的 GTM 容器 ID。
   - `js/main.js` 已設定點擊任何 `wa.me` 連結時自動推送：
     ```js
     window.dataLayer.push({
       event: "whatsapp_click",
       button_location: "...", // 例如 header, hero, product_card, floating_button
       cake_name: "...",       // 點擊的蛋糕名稱或 general_inquiry
       page_path: window.location.pathname
     });
     ```
   - 在 GTM 後台新增「自訂事件觸發條件」（Custom Event），事件名稱填 `whatsapp_click`，再綁定至 GA4 事件代碼即可。

## 部署至 Vercel

1. 將整個資料夾上載至 GitHub（或在 Vercel Dashboard 直接拖放資料夾 / 使用 `vercel` CLI）。
2. Framework Preset 選擇 **Other**（純靜態網站，無需 Build Command）。
3. 部署完成後，於 Vercel Project Settings → **Domains** 綁定你的自訂網址。
