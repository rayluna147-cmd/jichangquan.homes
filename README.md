# JCQ | AIRPORT CIRCLE | 机场圈 (`jichangquan.homes`)

中文机场消费决策与品牌发现平台。基于 **Astro + TypeScript + Markdown + Pagefind + Astro Sitemap + RSS** 构建，采用 **Porcelain Cobalt（陶瓷白 × 克莱因蓝 × 磨砂黑）** 原创视觉系统，面向 Microsoft Bing 与 AI 搜索系统进行结构化内容与实体优化。

## 快速开始

```bash
npm install
npm run dev
npm run build
npm run validate
```

## Cloudflare Pages 部署配置

1. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 选择仓库：`rayluna147-cmd/jichangquan.homes`。
3. 构建设置：
   - **Framework preset**: `Astro`
   - **Production branch**: `main`
   - **Build command**: `npm run build`（自动执行 `astro build && npx pagefind --site dist`）
   - **Build output directory**: `dist`
4. 在 **Custom domains** 中绑定 `jichangquan.homes` 并启用 HTTPS。

## Bing Webmaster Tools 接入

1. 访问 https://www.bing.com/webmasters/ 添加 `https://jichangquan.homes/` 并完成域名所有权验证。
2. 提交 Sitemap：`https://jichangquan.homes/sitemap-index.xml`。
3. 检查 Robots：`https://jichangquan.homes/robots.txt`。
4. 部署完成后如需使用 IndexNow，在 `public/<key>.txt` 放置公开验证文件并运行 `scripts/indexnow/submit.mjs`。

## 内容与数据维护指南

- **新增机场品牌**：编辑 `src/data/brands/index.ts` 添加品牌对象，并在 `src/data/plans/index.ts` 添加对应套餐，无需修改任何页面组件，全站列表、对比表、选购助手、品牌档案与 Sitemap 自动生成。
- **修改编辑推荐顺序**：编辑 `src/data/rankings/index.ts` 中的 `editorialOrder` 数组。
- **修改套餐价格与优惠码**：分别编辑 `src/data/plans/index.ts` 与 `src/data/brands/index.ts`（优惠码同步生成至 `src/data/coupons/index.ts`）。
- **发布新文章或评测**：在 `src/content/reviews/`、`src/content/articles/`、`src/content/guides/` 或 `src/content/news/` 新增 Markdown 文件。
