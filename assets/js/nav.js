// Sidebar + topbar renderer. Each page calls Nav.render({role, active, breadcrumb}) inside body.

(function () {
  // Lucide icons inlined (https://lucide.dev/icons) — using the SVG source
  const ICONS = {
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4z"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    sparkles: '<path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z"/>',
    chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    pie: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    chevron_right: '<polyline points="9 18 15 12 9 6"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    arrow_up: '<polyline points="18 15 12 9 6 15"/>',
    arrow_down: '<polyline points="6 9 12 15 18 9"/>',
    send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    trending_up: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    book_open: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    flask: '<path d="M9 3h6v6l5 9a2 2 0 0 1-2 3H6a2 2 0 0 1-2-3l5-9z"/><line x1="9" y1="3" x2="15" y2="3"/>',
    activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
    school: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"/><path d="M20.49 15a9 9 0 0 1-14.85 3.36L1 14"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  };

  function icon(name, sizeClass = '') {
    const path = ICONS[name];
    if (!path) return '';
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${sizeClass ? `class="${sizeClass}"` : ''}>${path}</svg>`;
  }

  const NAV_BY_ROLE = {
    student: [
      { section: 'Learn' },
      { id: 'dashboard', label: 'Home', icon: 'home', href: 'dashboard.html' },
      { id: 'subjects', label: 'My Subjects', icon: 'book_open', href: 'subjects.html' },
      { id: 'quizzes', label: 'Quizzes', icon: 'edit', href: 'quizzes.html' },
      { id: 'homework', label: 'Homework', icon: 'file', href: 'homework.html' },
      { section: 'Insights' },
      { id: 'progress', label: 'My Progress', icon: 'trending_up', href: 'progress.html' },
      { id: 'ai-tutor', label: 'AI Tutor', icon: 'sparkles', href: 'ai-tutor.html' },
    ],
    teacher: [
      { section: 'Overview' },
      { id: 'dashboard', label: 'Dashboard', icon: 'home', href: 'dashboard.html' },
      { id: 'students', label: 'Students', icon: 'users', href: 'students.html' },
      { section: 'Content' },
      { id: 'subjects', label: 'My Subjects', icon: 'book_open', href: 'subjects.html' },
      { id: 'papers', label: 'Past Papers', icon: 'layers', href: 'papers.html' },
      { id: 'upload-paper', label: 'Upload Paper', icon: 'upload', href: 'upload-paper.html' },
      { section: 'Assess' },
      { id: 'quiz-generator', label: 'Generate Quiz', icon: 'edit', href: 'quiz-generator.html' },
      { id: 'homework-generator', label: 'Generate Homework', icon: 'file', href: 'homework-generator.html' },
      { id: 'scan-quiz', label: 'Scan Physical Quiz', icon: 'scan', href: 'scan-quiz.html' },
      { section: 'Insights' },
      { id: 'ai-insights', label: 'AI Insights', icon: 'sparkles', href: 'ai-insights.html' },
    ],
    admin: [
      { section: 'Overview' },
      { id: 'dashboard', label: 'Dashboard', icon: 'home', href: 'dashboard.html' },
      { id: 'analytics', label: 'Analytics', icon: 'chart', href: 'analytics.html' },
      { section: 'People' },
      { id: 'teachers', label: 'Teachers', icon: 'users', href: 'teachers.html' },
      { id: 'students', label: 'Students', icon: 'user', href: 'students.html' },
      { id: 'classes', label: 'Classes', icon: 'grid', href: 'classes.html' },
      { section: 'Curriculum' },
      { id: 'subjects', label: 'Subjects', icon: 'book_open', href: 'subjects.html' },
      { section: 'Insights' },
      { id: 'ai-insights', label: 'AI Insights', icon: 'sparkles', href: 'ai-insights.html' },
    ],
  };

  function buildSidebar(role, active) {
    const items = NAV_BY_ROLE[role] || [];
    const links = items.map((it) => {
      if (it.section) return `<div class="sidebar-section">${it.section}</div>`;
      const cls = it.id === active ? 'nav-item active' : 'nav-item';
      return `<a class="${cls}" href="${it.href}">${icon(it.icon)}<span>${it.label}</span></a>`;
    }).join('');

    let user, badge;
    if (role === 'student') {
      user = Store.student(Store.get().currentUser.student);
      badge = 'Student';
    } else if (role === 'teacher') {
      user = Store.teacher(Store.get().currentUser.teacher);
      badge = 'Teacher';
    } else {
      user = Store.admin(Store.get().currentUser.admin);
      badge = 'Administrator';
    }

    const initials = user.name.split(' ').map((p) => p[0]).slice(0, 2).join('');

    return `
      <aside class="sidebar">
        <div class="sidebar-header">
          <div class="flex items-center gap-3">
            <div style="width:32px; height:32px; border-radius:8px; background:#171717; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:600; font-size:14px;">CIA</div>
            <div>
              <div style="font-weight:600; font-size:13px; line-height:1.2;">Curiosity</div>
              <div style="font-size:11px; color:var(--text-3);">${badge}</div>
            </div>
          </div>
        </div>
        <nav class="sidebar-nav">${links}</nav>
        <div class="sidebar-footer">
          <div class="flex items-center gap-3" style="padding:8px;">
            <div class="avatar ${user.avatarColor}" style="width:32px; height:32px;">${initials}</div>
            <div style="flex:1; min-width:0;">
              <div style="font-size:13px; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${user.name}</div>
              <div style="font-size:11px; color:var(--text-3); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${user.email}</div>
            </div>
            <a href="../index.html" class="btn btn-ghost btn-sm" title="Switch Role" style="padding:6px;">${icon('logout')}</a>
          </div>
        </div>
      </aside>
    `;
  }

  function buildTopbar(breadcrumb) {
    const crumbs = (breadcrumb || []).map((c, i, arr) => {
      const isLast = i === arr.length - 1;
      const cls = isLast ? 'crumb-current' : '';
      const sep = i > 0 ? '<span class="crumb-sep">›</span>' : '';
      const linkStart = c.href && !isLast ? `<a href="${c.href}" style="color:inherit; text-decoration:none;">` : '';
      const linkEnd = c.href && !isLast ? '</a>' : '';
      return `${sep}${linkStart}<span class="${cls}">${c.label}</span>${linkEnd}`;
    }).join('');

    return `
      <div class="topbar">
        <div class="topbar-breadcrumb">${crumbs}</div>
        <div class="flex items-center gap-2">
          <a href="../index.html" class="btn btn-secondary btn-sm">${icon('refresh')}<span>Switch Role</span></a>
        </div>
      </div>
    `;
  }

  window.Nav = {
    icon,
    render({ role, active, breadcrumb }) {
      const sidebarHtml = buildSidebar(role, active);
      const topbarHtml = buildTopbar(breadcrumb);
      // Inject sidebar at start of body, then wrap remaining content
      document.body.insertAdjacentHTML('afterbegin', sidebarHtml);
      // Wrap existing content in .layout
      const existing = document.querySelector('main') || document.getElementById('app');
      if (existing) {
        existing.classList.add('layout');
        existing.insertAdjacentHTML('afterbegin', topbarHtml);
      }
    },
  };
})();
