# Gauge · 前端原型

纯静态 HTML 原型，17 个路由页面 + 1 个落地宣传页。视觉优先，不接数据与后端；所有列表数据为写死的示例内容。

## 查看

直接用浏览器打开 `ui/index.html`（页面索引），或逐个打开 `ui/*.html`。
本机 Termux 下用 Chromium 截图验证：

```
chromium-browser --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
  --window-size=1440,900 --screenshot=shots/overview-1440.png \
  file://$HOME/projects/gauge/ui/overview.html
```

截图在 `shots/`，命名 `<页面>-1440.png` 与 `<页面>-390.png`。

落地页带滚动揭示动画，整页截图要用 `#static` 关掉，否则首屏以下全是半透明：

```
chromium-browser --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
  --window-size=1440,5400 --screenshot=shots/landing-1440.png \
  "file://$HOME/projects/gauge/ui/landing.html#static"
```

## 目录

```
ui/
  index.html            页面索引
  assets/tokens.css     颜色、字号、间距、圆角、深浅主题
  assets/app.css        外壳与全部组件样式
  assets/shell.js       侧栏 / 顶栏 / 底部导航（唯一实现）
  assets/landing.css    落地页版式
  overview.html  workspace.html  workspace-editor.html
  problems.html  problem.html    lists.html     list.html
  notes.html     note.html       knowledge.html templates.html
  stats.html     skills.html     review.html    history.html
  settings.html  manage.html
  landing.html          落地宣传页（独立版式，无侧栏）
docs/
  页面设计清单.md        功能与路由清单（来源文档）
  UI视觉设计规范.md      版式与组件规范（配色章已移除）
```

## 约定

- 颜色只用 `tokens.css` 的变量；强调色为暖陶土 `--accent:#B4553A`，不引入第二个彩色。
- 每页显式 `<link>` 引入 `assets/tokens.css` 与 `assets/app.css`（app.css 不再 @import tokens，避免同页解析两遍），再引 `assets/shell.js`，靠 `<body data-page data-crumb data-parent>` 驱动标题与高亮。
- 全站等宽字体用于题号、代码、时间；其余用系统无衬线。
- 断点只有三档：1100px 收掉调试辅助栏（工作空间左树收窄）、900px 主体单列并隐藏侧栏、显示底部导航、760px 工作空间压成单列、工具栏换行。
- 除落地页与工作空间编辑器外，所有页面都挂 `<nav class="bottomnav" id="bottomnav">`：900px 以下侧栏被隐藏，底部导航是窄屏唯一入口。
- 落地页恒为浅色，不参与主题切换（主题开关只在 app.css 外壳里）。
- 落地页不复用侧栏骨架：`body.landing` 把 app.css 的 220px 网格覆盖成一列，类名加 `l` 前缀（`.lrow`、`.lbrand`）避免与表格 `.row`、侧栏 `.brand` 冲突。
