# 上线 & 让所有人能搜到（部署 + SEO 收录指南）

> **现状（已上线）**：网站跑在 https://fluffy-gnome-b6154e.netlify.app 。
> 仓库 `Kumuzog/jenson-wang-portfolio` 的 `main` 分支一有新推送，Netlify 就自动构建部署（约 15~60 秒）。
> 日常改内容 → 双击 `site/publish.cmd` 即可，详见 README「日常更新与发布」。
> 下面「第一步 Vercel」是换平台时的备用方案，不换平台就不用做。

目标：把本机 `localhost` 上的网站发布到公网，并让 Google / Bing / 百度能搜到。

---

## ⚠️ 最关键的一点：代码与媒体要分开

`public/media/` 目前约有 **1.7GB** 的 WAV 音频 + 视频 + 封面。这些大文件**不能**上传到 GitHub 或免费托管平台：

- GitHub：单文件 100MB 上限（多个 WAV 超了）
- Vercel / Netlify：单文件约 100MB；Cloudflare Pages：单文件 25MB

所以发布时：

- **只部署网站代码**（很小，几百 KB）
- **音频 / 视频 / 封面放到「对象存储 + CDN」**，再用公网 URL 引用（这一步我帮你改配置，把 `works.js` 里的 `/media/...` 换成 CDN 地址）

推荐媒体托管（免费优先）：

| 方案 | 免费额度 | 说明 |
| --- | --- | --- |
| Cloudflare R2 | 10GB 存储，免流量费 | 开 Public Bucket 后直接拿公网 URL，推荐 |
| Backblaze B2 + Cloudflare | 10GB 存储 | 走 Cloudflare 中转免流量 |
| 阿里云 OSS + CDN（以后做国内时） | 按量付费 | 国内快，自定义域名需备案 |

> 也可以顺便把 WAV 转成 MP3（体积能小到 1/8 左右），我可以在你确认后帮你做批量转换。

---

## 第一步：把网站代码部署到 Vercel（最快）

1. 在 `site/` 里初始化 Git，把**除大音频/视频外**的代码提交（大文件先别提交，或加入 `.gitignore`）。
2. 推到 GitHub 新建的私有/公开仓库。
3. 打开 [vercel.com](https://vercel.com) → 用 GitHub 登录 → **Add New Project** → 选择该仓库。
4. 框架会自动识别为 Vite，确认：
   - Build Command：`npm run build`
   - Output Directory：`dist`
5. 点 **Deploy**，几十秒后得到一个公网地址：`https://你的项目名.vercel.app`。

> Netlify 同理：Build `npm run build`、Publish `dist`。Cloudflare Pages 也是（但单文件 25MB，媒体务必别放）。

## 第二步：把媒体接到网站（对象存储）

1. 注册 [Cloudflare](https://www.cloudflare.com) → R2 → 建一个 Bucket → 开启 Public access。
2. 把 `public/media/audio`、`public/media/video` 上传到该 Bucket（保持目录结构）。
3. 拿到公网基础 URL（形如 `https://pub-xxxx.r2.dev` 或绑定的自定义域名）。
4. 告诉我这个 URL，我把代码里的媒体路径改成指向它（本地预览仍不受影响）。

## 第三步：绑定自己的域名 + HTTPS（强烈建议）

- 注册域名后，在 Vercel 的 **Domains** 里添加并解析，自动签发 HTTPS。
- 然后把 `index.html`、`robots.txt`、`sitemap.xml` 里的 `www.jensonwang.com` 占位域名替换为你的真实域名。

## 第四步：提交给搜索引擎收录

| 引擎 | 平台 | 做法 |
| --- | --- | --- |
| Google | [Search Console](https://search.google.com/search-console) | 添加资源 → 验证所有权 → 提交 `sitemap.xml` |
| Bing | [Bing Webmaster](https://www.bing.com/webmasters) | 可从 Google Search Console 一键导入 |
| 百度 | [百度搜索资源平台](https://ziyuan.baidu.com) | 验证站点 → 提交 sitemap + 手动推送 URL |

> 收录不是秒生效，通常几天到几周。搜索词会是「Jenson Wang」「Jenson Wang 作曲」「作品名」这类。

---

## 站内 SEO（已就绪 ✅）

已在站点内做好，无需你再操作：

- `index.html`：`title` / `description` / `keywords` / Open Graph / Twitter Card / 结构化数据（JSON-LD）
- `<noscript>` 兜底：不执行 JS 的爬虫（尤其百度）也能读到姓名、身份、代表作品
- `public/robots.txt`：允许所有爬虫 + 声明 sitemap 位置
- `public/sitemap.xml`：站点地图

## 关于 ICP 备案

- 走 Vercel / Netlify **不需要备案**，上线最快。
- 以后想要国内访问快、百度更友好，再走「阿里云/腾讯云 + ICP 备案」（约 1–3 周，需实名）。届时把同样的代码部署过去即可。

---

**需要我继续做的**：等你把媒体上传到对象存储后，告诉我 CDN 基础 URL，我来改代码引用；或现在帮你做 WAV→MP3 批量压缩。
