/* shell.js — 侧边栏、顶栏、底部导航的唯一实现（原型各页共用） */
(function () {
  const I = {
    overview: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    workspace: '<path d="m9 8-4 4 4 4"/><path d="m15 8 4 4-4 4"/>',
    problems: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h10"/>',
    notes: '<path d="M5 4h11l3 3v13H5z"/><path d="M9 9h6M9 13h6M9 17h3"/>',
    stats: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.09a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z"/>',
    keys: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
  };

  const NAV = [
    ['overview', 'overview.html', '概览', ''],
    ['workspace', 'workspace.html', '工作空间', ''],
    ['problems', 'problems.html', '算法题库', '248'],
    ['notes', 'notes.html', '知识库', ''],
    ['stats', 'stats.html', '学习统计', ''],
  ];

  const svg = (k, s = 18) =>
    `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;

  const page = document.body.dataset.page || '';
  const crumb = document.body.dataset.crumb || '';
  const parent = document.body.dataset.parent || '';

  const item = ([id, href, label, count]) => {
    const cur = id === page ? ' aria-current="page"' : '';
    return `<a class="nav-item" href="${href}"${cur}>${svg(id)}${label}${count ? `<span class="nav-count">${count}</span>` : ''}</a>`;
  };

  const sidebar = document.getElementById('sidebar');
  if (sidebar) {
    sidebar.innerHTML = `
      <div class="brand"><span class="brand-mark"></span>Gauge</div>
      <nav class="nav" aria-label="主导航">${NAV.map(item).join('')}</nav>
      <div class="sidebar-foot">
        <div class="nav-group-label">其他</div>
        <a class="nav-item" href="settings.html"${page === 'settings' ? ' aria-current="page"' : ''}>${svg('settings')}设置</a>
        <a class="nav-item" href="#" data-cmd>${svg('keys')}快捷键</a>
        <a class="nav-item" href="settings.html">${svg('user')}<span class="mono" style="font-size:12.5px">gauge</span></a>
      </div>`;
  }

  const topbar = document.getElementById('topbar');
  if (topbar) {
    topbar.innerHTML = `
      <div class="crumbs">${parent ? `<a href="#">${parent}</a><span>/</span>` : 'Gauge<span>/</span>'}<b>${crumb}</b></div>
      <div class="topbar-actions">
        <button class="search" data-cmd>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <span>搜索题目、笔记、命令</span><kbd>⌘K</kbd>
        </button>
        <button class="icon-btn" id="theme-toggle" aria-label="切换主题">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v2M12 19v2M5 12H3M21 12h-2M6.3 6.3 4.9 4.9M19.1 19.1l-1.4-1.4M17.7 6.3l1.4-1.4M4.9 19.1l1.4-1.4"/><circle cx="12" cy="12" r="3.5"/></svg>
        </button>
      </div>`;
  }

  const bottom = document.getElementById('bottomnav');
  if (bottom) {
    bottom.innerHTML = [
      ['overview', 'overview.html', '概览'],
      ['workspace', 'workspace.html', '工作空间'],
      ['problems', 'problems.html', '题库'],
      ['stats', 'stats.html', '统计'],
    ]
      .map(([id, href, label]) =>
        `<a href="${href}"${id === page ? ' aria-current="page"' : ''}>${svg(id, 20)}${label}</a>`)
      .join('');
  }

  // 主题切换（记忆在当前原型内，刷新保留）
  const KEY = 'gauge-theme';
  const saved = localStorage.getItem(KEY);
  if (saved) document.documentElement.dataset.theme = saved;
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem(KEY, next);
  });
})();
