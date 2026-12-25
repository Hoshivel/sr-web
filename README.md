# sr-web — Shattered Realms 官網

《碎界 Shattered Realms》的純靜態官網與 Play launcher。網站介紹世界與玩法；
Play 透過 hoshi-svc 取得可用遊戲節點，不保存節點清單或健康 fallback。

## 頁面

| 路徑 | 內容 |
|---|---|
| `/` | 首頁：預覽、世界觀、玩法、碎界樹、角色與 Play |
| `/world/` | 世界觀與篇章 |
| `/gameplay/` | 玩法說明 |
| `/characters/`、`/characters/<id>/` | 角色一覽與各角色頁 |
| `/faq/` | 常見問題 |

四個語系各有一份：正體中文在根路徑，其餘在 `/zh-cn/`、`/en/`、`/ja/`。

- 短文案（首頁、導覽、角色短介紹）在 `src/i18n/ui.ts`；子頁長文在 `src/i18n/pages.ts`，
  檔頭寫明來源與規則。角色、模式、難度與勝利條件的名稱沿用遊戲內的字串；技能與規則
  說明**不寫數值**——數值隨平衡改變，遊戲本身會顯示目前的值。`test/pages-copy.test.mjs`
  核對四語結構一致。
- 角色的立繪、元素色與登場篇章在 `src/config/characters.ts`，篇章與狀態在
  `src/config/chapters.ts`；首頁與子頁讀同一份。
- 子頁由 `src/components/pages/` 的元件組成，`src/pages/` 下每個語系的路由檔只指定語系。

## 分流鏈

```text
sr-web Play
  → GET <hoshi-svc>/v1/services/sr-game/route?endpoint=web
  → RouteDecision
  → 使用者選擇 iframe 或新分頁
  → 載入選定節點的 web endpoint
```

hoshi-svc 管理服務目錄、探活與路由政策；本倉庫沒有後端。

偏好 Cookie 使用 `hoshi_cookie_consent` 與 `.hoshivel.com` 的 `hoshi_lang`，不承載
追蹤資料，也不控制登入或安全 Cookie。

## 技術與開發

- Astro 7、React islands、strict TypeScript。
- GSAP／ScrollTrigger、Lenis、Pixi.js。
- Node `>=22.23.4`；相依由 lockfile 與 security workflow 管理，版本更新集中排程處理。
- `PUBLIC_HOSHI_SVC_BASE` 指定公開 route API，預設 `https://svc.hoshivel.com`。
- routing key 只放 `X-Hoshi-Routing-Key`，不得進 URL 或日誌。
- `npm run build` 在 `astro build` 之後跑 `test/built/`，對 `dist/` 實際送出的每一頁核對
  canonical、hreflang、分享圖片、`og:locale`、標題與描述不重複、英文描述長度、麵包屑、
  404 的 noindex 與 sitemap。新增頁面時，沒有 noindex 的頁面都必須列進
  `src/pages/sitemap.xml.ts`，並且至少有一個站內連結指向它（頁尾的「深入了解」）。

```sh
hoshi test
hoshi dev -open
npm run preview
```

本機完整分流鏈需使用三個終端機：

```powershell
Set-Location ../hoshi-svc
Copy-Item config.example.json config.json
hoshi dev
```

```powershell
Set-Location ../ShatteredRealms
hoshi dev
```

```powershell
Set-Location ../sr-web
Set-Content -LiteralPath .env 'PUBLIC_HOSHI_SVC_BASE=http://localhost:26710'
hoshi dev -open
```

只有當 `PUBLIC_HOSHI_SVC_BASE` 本身是 loopback 時，launcher 才接受 HTTP node URL。

RouteDecision 會嚴格驗證；route API 失敗時，只能在 `expiresAt + staleIfError` 期限內
使用最近成功結果。

## 部署

**Cloudflare Workers（僅靜態資產），生產分支 `main`。** 推上 `main` 由
Cloudflare 建置：`npm run build` → `npx wrangler deploy`。建置設定在 Cloudflare
主控臺，不在本倉庫；CI 不部署。

- Workers 與 Pages 已整合為同一流程。本站只部署靜態資產，兩者無差異。
- `wrangler.jsonc` 供 `npx wrangler deploy` 讀取，在 Cloudflare 的建置環境執行。
  本機不需要 wrangler，因此不在 dependencies，也沒有 `deploy` script。
- 本站不落在任何節點上：不進 hoshi-deploy inventory，origin 憑證不含 `sr.hoshivel.com`。
- 未匹配的路徑由 `assets.not_found_handling` 交給 `dist/404.html`。這個鍵的預設值
  `"none"` 回的是**零位元組**的 404——`src/pages/404.astro` 存在、`astro build`
  也產得出 `dist/404.html`，兩者都不代表它被服務。要親眼確認就在本機跑一次
  Workers 的資產路由（一次性，不加進 dependencies）：

  ```sh
  npx astro build
  npx wrangler dev --port 26619
  curl -sS -i http://127.0.0.1:26619/zzz-not-here
  ```

  要看到 `404` 後面**接著一份 HTML**。空白的 body 會被瀏覽器畫成白頁、分頁標題
  退回原始 URL，看起來像整個站掛了，而不是路徑打錯。

`hoshi build` 產生 `dist/` 靜態檔，不需 Node runtime、網站後端或 `/api` proxy。

部署要求：

- hoshi-svc CORS 允許 `https://sr.hoshivel.com`、GET 與
  `X-Hoshi-Routing-Key`。
- ShatteredRealms `allowedOrigins` 包含 `https://sr.hoshivel.com`，否則 iframe
  WebSocket 回 403。
- 遊戲與 Hoshi ID 不得以 `X-Frame-Options: DENY` 阻擋嵌入。
- Hoshi ID `frame-ancestors` 精確允許 SR 官網與 Play origin。
- iframe sandbox 保留 form submit，WebAuthn delegation 只授權遊戲 origin 與
  `id.hoshivel.com`。
- iframe 委派動作感應給遊戲 origin，供大廳舞臺隨手機傾斜；Safari 要求三項感測器都列出。
- iframe sandbox 不含 `allow-popups`；遊戲內的外部連結經 `postMessage` 交由本頁開啟，
  只開 `src/lib/frame-links.ts` 列出的位址。遊戲新增外部網站時先在此加入。
