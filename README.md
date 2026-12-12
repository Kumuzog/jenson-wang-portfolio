# Jenson Wang — 个人作品集网站

React + Vite 实现的个人作品集，面向 PC 端展示（版心约 1700px），整体风格：古典、高级、克制、浪漫主义。

> 上线 / 部署 / 让搜索引擎收录的完整步骤见 [`DEPLOY.md`](./DEPLOY.md)。

## 日常更新与发布

改内容 → 双击 `publish.cmd`（或在 site 目录执行 `.\publish.ps1 "说明"`）→ 约半分钟自动上线。

| 想改什么 | 改哪个文件 |
| --- | --- |
| 公告 | `src/data/announcements.js`（数组越靠前越新，字段 date / tag / title / body） |
| 新曲预告（视频、标题、文案） | `src/components/Preview.jsx`（换 bvid 与文字）；封面 `public/media/preview/dawn.jpg` |
| 精选作品 | `src/data/works.js` |
| 联系方式 / 导航 / 数据 | `src/data/profile.js` |
| 板块顺序、增删板块 | `src/App.jsx` |
| 颜色、字号、间距 | `src/index.css` |
| 站点标题 / 描述 / SEO | `index.html` |

发布脚本做的事：`npm run build` → `git commit` → `git push`（失败自动重试）→ 等 Netlify 自动部署。
手动发布等价于：

```powershell
cd site
npm run build
git add -A
git commit -m "更新公告"
git push origin main
```

网络不好时 `git push` 会报 `Connection was reset` 或 `port 443` 超时，这是 github.com 连不上，
重跑一次即可；脚本里已带 6 次自动重试。

## 运行

```bash
cd site
npm install
npm run dev      # 开发预览，默认 http://localhost:5173
npm run build    # 生产构建，输出到 dist/
npm run preview  # 预览构建产物
```

## 目录结构

```
site/
├── index.html              # 入口（字体、meta）
├── vite.config.js
├── public/media/           # 静态资源（封面、音频、视频、曲谱、占位图）
│   ├── no-image.svg        # “暂无图片”占位图
│   ├── covers/             # 作品封面
│   ├── audio/              # 音频（symphony / preludes / early / archive）
│   ├── video/              # 视频（hero 背景 + 作品视频）
│   └── score/              # 曲谱 PDF
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css           # 全部样式
    ├── data/
    │   ├── profile.js      # 个人信息、优势、导航（联系方式在此修改）
    │   ├── announcements.js # 公告栏内容（日期 / 标签 / 标题 / 正文）
    │   └── works.js        # 精选作品（现仅保留《交响曲：失声梦》）
    └── components/         # Navbar / Hero / About / Announcements / Projects / ProjectModal / Strengths / Footer / Reveal
```

## 公告栏怎么更新

公告写在 `src/data/announcements.js`：数组越靠前越新，页面从上到下就是新 → 旧。
每条包含 `date`（日期）、`tag`（小标签）、`title`（标题）、`body`（正文）。
改完执行 `npm run build` 并推送，Netlify 会自动重新部署。

## 你需要补充/替换的内容

1. **Hero 视频背景**：当前临时使用《音画与交响诗“告别”》的视频。把你的正式背景视频放到
   `public/media/video/`，然后改 `src/components/Hero.jsx` 里的 `<source src=...>` 与 poster 封面。

2. **人物照/头像**：`src/components/About.jsx` 目前是 `JW` 字样的占位框。把照片放进
   `public/media/`（例如 `portrait.jpg`），把 `.portrait__frame` 内替换为 `<img>` 即可。

3. **联系方式**：`src/data/profile.js` 中的 `email`、`netease`、`location` 目前是占位，请替换为真实信息。

4. **项目数据**：`src/data/profile.js` 的 `stats`（原创作品数 / 已出版数 / 专辑数 / 体裁数）目前是估算，
   请给我准确数字后替换。

5. **作品素材补齐**：目前只导入了部分轻量素材作为可运行的基础版本。完整素材（各作品的高清 WAV 音频、
   全部视频、全部曲谱）请后续补充，或由我把它们批量导入 `public/media/` 并更新 `src/data/works.js` 中的
   `audio` / `video` / `score` 字段。

   - 无封面的作品会自动使用 `public/media/no-image.svg`（“暂无图片”）。
   - 音频未导入的曲目在弹窗中会显示「音频待导入」。

## 页面模块

1. 全屏 Hero（视频背景 + 大标题 + 导航 + 联系按钮）
2. 个人经历（人物框 + 介绍 + 联系方式 + 项目数据）
3. 公告（按时间新 → 旧排列）
4. 新曲预告（B 站视频内嵌：点封面播放，封面图 `public/media/preview/dawn.jpg`）
5. 精选作品（目前仅《交响曲：失声梦》，点击进入详情：封面 / 标题 / 鸣谢 / 曲目 / 曲谱）
6. 创作领域（能力卡片）
7. 底部联系（整屏收尾页）

## 新曲预告怎么换视频

改 `src/components/Preview.jsx` 顶部的 `VIDEO_URL` / `EMBED_URL`（换 bvid 即可），
再把 `public/media/preview/dawn.jpg` 换成新视频封面。视频本身在 B 站播放，
访客点封面才会加载 B 站播放器，不会拖慢首页。
