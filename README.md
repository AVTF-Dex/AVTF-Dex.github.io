# AdpaTac-Dex 静态站点模板

本模板用于搭建类似 “Adaptive Visuo‑Tactile Fusion with Predictive Force (IROS 2025)” 的科研项目主页。

## 使用方法

- 内容替换：
  - `index.html` 中修改标题、作者、单位、摘要、表格与各区块占位图/视频。
  - 在 `assets/img/` 放置图片，替换页面中的占位块。
  - 若有视频，替换 `#video` 区块为实际 iframe（如 YouTube/Bilibili）。
- 样式：`assets/css/style.css` 可按需调整品牌色与布局。
- 交互：`assets/js/main.js` 包含平滑滚动、主题切换、复制 BibTeX 与轻量入场动效。

## 本地预览

直接双击 `index.html` 或用任意静态服务器（如 VSCode Live Server / `python -m http.server`）。

## 部署

- GitHub Pages：将本仓库推送到 GitHub，Settings → Pages 选择 `main` 分支 `/ (root)`。
- Vercel/Netlify：新建站点，目录指向仓库根目录即可。

## 参考

- 项目主页示例：`https://adaptac-dex.github.io/`
- 页面结构参考 NeRFies 与 PerAct 模板风格。
