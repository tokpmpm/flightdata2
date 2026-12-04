---
name: seo-daily-report
description: flightdata2 每日 SEO／GEO／AIEO 報告：抓正式站與 GSC／GA4 數據，請專家小組各自看，再由審查者濃縮成一張白話「每日卡」交給主控。週二到週日早上 6:00 跑，週一由 seo-weekly-review 取代。使用者說「今天 SEO 怎樣」「每日 SEO 報告」或排程觸發時使用。
---

# flightdata2 每日 SEO／GEO／AIEO 報告

每週的完整閉環（實驗、紀錄 PR）在 `seo-weekly-review`。**每日報告只負責「看數據、發現異常、給建議」，不改網站、不開 PR。**

## 先知道的限制（寫給使用者看的卡片要誠實反映）
- GSC 數據晚 2–3 天，「今天」看到的最新一天通常是 3 天前。
- 本站每天約 5–15 次 Google 點擊，**單日起伏大多是雜訊**。判斷趨勢一律看「最近 7 天 vs 前 7 天」，單日只用來抓「掛掉」這類異常。
- 一次只做一個實驗（見 `seo/experiments.csv`）。會改到實驗頁面 title 或描述的建議，標「等實驗結束」。
- **每天看數字、每週才做決定**：日報只提建議，不要求使用者每天決定。建議都放進 backlog，週一週報一起問。只有「急事」才在日報當天問：網站掛掉、5xx、sitemap 或 llms.txt 壞掉、GA4 沒有數據、每月資料發布日的檢查（見步驟 1b）。

## 檔案位置
- 每日紀錄與建議清單放本機：`/Users/pmpmpm/Antigravity/flightdata2-seo-log/`
  - `daily/YYYY-MM-DD.md`：當天報告
  - `backlog.md`：建議清單（編號、建議、提出日、提出專家、狀態：待決定／已採用／不採用／等實驗結束）
- 不在 repo 裡 commit。週一的週報會把一週摘要與 backlog 整理進 repo。

## 步驟

### 1. 取數據（主對話）
- 技術稽核：`git -C /Users/pmpmpm/Antigravity/flightdata2 fetch -q origin`，用 `git show origin/main:scripts/seo_audit_remote.js > <scratchpad>/audit.js` 取出最新腳本，再 `node <scratchpad>/audit.js`。不切換任何分支。
- GSC（內建瀏覽器，擷取方法見 `seo-weekly-review` 步驟 2）：
  - `num_of_days=7` 的總計、網頁表、查詢表
  - 前 7 天：在日期選單用「比較」，或讀 `num_of_days=28` 的 DAYS 分頁自己加總
  - DAYS 分頁的最新一天
- GA4：流量開發報表，看自然搜尋、AI Assistant、Direct 的工作階段。日期用網址參數 `params=_u..nav%3Dmaui%26_u.date00%3DYYYYMMDD%26_u.date01%3DYYYYMMDD`，最近 7 天與前 7 天**分兩次讀**（`comparisonOption` 參數的比較區間不可靠）。
- 讀 `seo/experiments.csv`（origin/main）與本機 `backlog.md`。

### 1b. 每月資料發布檢查（建議 2：發布日是 SEO 時機）
- 每天比對正式站 `/data/release_metadata.json` 的 `latest_month` 和前一份日報記錄的月份。**月份變了＝發布日**，當天日報要做：
  - 確認新月報網址在 sitemap、`/insights/` 列表、`llms.txt` 都有，而且 HTTP 200
  - 確認首頁、機場頁、航空公司頁的 title 都寫成新月份
  - 卡片的「要你決定」放：「新月報已上線，要我幫你在 GSC 對新月報與 /insights/ 要求建立索引嗎？」（用內建瀏覽器操作 GSC 網址檢查）
- 每月 20 日起，數字行後面加一句「本月 CAA 資料預計 25 日左右發布」，提醒留意審核信。
- 每份日報都要記下當天看到的 `latest_month`，供隔天比對。

### 2. 專家小組（各自獨立看，各給最多 2 條建議）
| 專家 | agent | 每天看什麼 |
|---|---|---|
| 技術 SEO | `seo-tech-auditor` | 稽核有沒有新 FAIL／WARN；沒有就一句「無異狀」 |
| 數據分析 | `seo-data-analyst` | 7 天 vs 前 7 天；曝光 ≥ 300 且變化超過 ±30% 才算異常；新出現的高曝光查詢 |
| GEO／AIEO | `geo-aieo-reviewer` | 每日檢查：llms.txt、robots 對 AI 爬蟲、AI Assistant 流量 |
| 內容策略 | `seo-content-strategist` | 新查詢對應的內容題目（備案，不動手） |

### 3. 審查（`seo-reviewer`）
- 每條建議都要有數據來源；沒有就刪掉。
- 和 `backlog.md` 比對：**已經提過的不再重複**，除非有新證據（寫明新證據）。
- 最多留 3 條，依「預期效果 × 好做程度」排序，並標：
  - 「可以現在做」：不碰實驗頁面，可回復
  - 「等實驗結束」：會影響進行中實驗的判讀
- 新建議寫進 `backlog.md`，狀態「待決定」。

### 4. 每日卡（最後訊息＝卡片原文，白話，不用術語）

```
SEO 日報 <M/D>（Google 數據到 <M/D>）
📊 近 7 天：Google 點擊 <a>（前 7 天 <b>，<±x%>）、被搜尋到 <c> 次；AI 工具帶來 <d> 人
🩺 健康：<正常／有問題：一句話>
💡 今天的建議（最多 3 條）
① <白話建議>：<為什麼，引用數字>｜<可以現在做／等高雄實驗結束>
②…
❓ 急事：<只有步驟 1b 或健康出問題才有；沒有就寫「無」>
這些建議已放進建議清單，週一週報一起決定。
```

規則：
- 「沒有新建議」是正常結果，就寫「今天沒有新建議（數據沒有明顯變化）」，不要湊。
- 數字一律寫「比前 7 天」，不寫單日漲跌，除非是「掛掉」（例如點擊連續 2 天為 0、網站 5xx、GA4 工作階段 0）。
- 需要使用者動手的事寫成「要我幫你做嗎？」。

### 4b. 頻率評估（只在 2026-12-12 做一次）
日報跑滿 7 天後評估：統計 2026-12-05 之後的日報共幾份、幾份有新建議、幾份有急事、有沒有排程沒跑到（用 `list_task_runs` 查 `flightdata2-seo-daily`，例如 6:00 時電腦睡眠）。卡片最後加一段「頻率評估」：多數沒有新建議就建議改成一、三、五；每天都有用就維持每天；附一句用量考量。最後問「維持每天，還是改成一三五？」。只建議，不改排程。

### 5. 交付
- 存 `daily/YYYY-MM-DD.md`（卡片＋各專家原始意見）。
- `SendMessage` 把卡片送給主控（`to` 與第一行格式以本機排程 prompt 為準）。
- 只有「健康」出問題時才用 `PushNotification`，平常不推播，避免每天打擾。

## 限制
- 不改網站程式、不開 PR、不合併、不部署、不 push main。
- 不讀或輸出 `.env` 或 secrets；不下載 GSC／GA4 匯出檔。
- 不改 CAA 抓取與統計邏輯。
- 遇到登入頁或驗證碼就停在該步驟，卡片寫「GSC／GA4 需要你登入」，其餘照跑；不要嘗試繞過驗證碼。
