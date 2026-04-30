// UI helpers: modal, toast, avatar, formatting, etc.

(function () {
  function avatar(user, size = 32) {
    if (!user) return '';
    const initials = user.name.split(' ').map((p) => p[0]).slice(0, 2).join('');
    return `<div class="avatar ${user.avatarColor || 'indigo'}" style="width:${size}px; height:${size}px; font-size:${Math.round(size * 0.42)}px;">${initials}</div>`;
  }

  function chipForSubject(subject) {
    if (!subject) return '';
    return `<span class="chip chip-${subject.color}">${subject.name}</span>`;
  }

  function severityChip(sev) {
    const map = { high: 'High', medium: 'Medium', low: 'Low' };
    return `<span class="chip severity-${sev}">${map[sev] || sev}</span>`;
  }

  function statusChip(status) {
    const map = {
      extracted: { label: 'Extracted', cls: 'chip-success' },
      extracting: { label: 'Extracting…', cls: 'chip-warning' },
      queued: { label: 'Queued', cls: 'chip-neutral' },
      pending: { label: 'Pending', cls: 'chip-warning' },
      submitted: { label: 'Submitted', cls: 'chip-success' },
      overdue: { label: 'Overdue', cls: 'chip-danger' },
      complete: { label: 'Complete', cls: 'chip-success' },
    };
    const m = map[status] || { label: status, cls: 'chip-neutral' };
    return `<span class="chip ${m.cls}">${m.label}</span>`;
  }

  function formatDate(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
  function formatDateShort(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
  function formatTimeAgo(iso) {
    if (!iso) return '';
    const ms = Date.now() - new Date(iso).getTime();
    const sec = Math.floor(ms / 1000);
    const min = Math.floor(sec / 60);
    const hr = Math.floor(min / 60);
    const day = Math.floor(hr / 24);
    if (sec < 60) return 'just now';
    if (min < 60) return `${min}m ago`;
    if (hr < 24) return `${hr}h ago`;
    if (day < 30) return `${day}d ago`;
    return formatDateShort(iso);
  }
  function relativeDueDate(iso) {
    if (!iso) return '';
    const ms = new Date(iso).getTime() - Date.now();
    const day = Math.ceil(ms / (1000 * 60 * 60 * 24));
    if (day < 0) return `${Math.abs(day)}d overdue`;
    if (day === 0) return 'Due today';
    if (day === 1) return 'Due tomorrow';
    if (day <= 7) return `Due in ${day}d`;
    return `Due ${formatDateShort(iso)}`;
  }
  function pct(num, den) {
    if (!den) return 0;
    return Math.round((num / den) * 100);
  }

  function modal({ title, body, actions, size = 'md', onClose }) {
    const id = 'modal_' + Date.now();
    const modalCls = size === 'lg' ? 'modal modal-lg' : 'modal';
    const actionsHtml = (actions || []).map((a, i) => {
      const cls = a.variant === 'primary' ? 'btn btn-primary' : a.variant === 'danger' ? 'btn btn-danger' : 'btn btn-secondary';
      return `<button class="${cls}" data-action-idx="${i}">${a.label}</button>`;
    }).join('');
    const html = `
      <div class="modal-backdrop" id="${id}">
        <div class="${modalCls}">
          ${title ? `<h3>${title}</h3>` : ''}
          <div class="modal-body">${body || ''}</div>
          ${actions && actions.length ? `<div class="modal-actions">${actionsHtml}</div>` : ''}
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
    const el = document.getElementById(id);
    function close() {
      el.remove();
      document.removeEventListener('keydown', escHandler);
      if (onClose) onClose();
    }
    function escHandler(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', escHandler);
    el.addEventListener('click', (e) => {
      if (e.target === el) close();
    });
    (actions || []).forEach((a, i) => {
      const btn = el.querySelector(`[data-action-idx="${i}"]`);
      btn.addEventListener('click', () => {
        const result = a.onClick && a.onClick();
        if (result !== false) close();
      });
    });
    return { close, root: el };
  }

  function toast(message, variant = 'default', duration = 3200) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const el = document.createElement('div');
    el.className = `toast ${variant}`;
    const iconHtml = variant === 'success'
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><polyline points="20 6 9 17 4 12"/></svg>`
      : variant === 'error'
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`
      : '';
    el.innerHTML = `${iconHtml}<span>${message}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity 200ms ease, transform 200ms ease';
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 220);
    }, duration);
  }

  function statCard({ label, value, delta, sparkline }) {
    let deltaHtml = '';
    if (delta) {
      const cls = delta.startsWith('+') ? 'up' : delta.startsWith('-') ? 'down' : 'flat';
      const arrow = cls === 'up' ? '↑' : cls === 'down' ? '↓' : '·';
      deltaHtml = `<div class="stat-delta ${cls}">${arrow} ${delta}</div>`;
    }
    return `
      <div class="card stat-card">
        <div class="stat-label">${label}</div>
        <div class="stat-value">${value}</div>
        ${deltaHtml}
      </div>
    `;
  }

  function emptyState({ icon, title, body, action }) {
    const iconHtml = icon ? Nav.icon(icon, '') : '';
    return `
      <div style="padding:48px 24px; text-align:center; color:var(--text-2);">
        <div style="display:inline-flex; width:56px; height:56px; border-radius:14px; background:var(--accent-tint); color:var(--accent); align-items:center; justify-content:center; margin-bottom:16px;">${iconHtml}</div>
        <div style="font-size:16px; font-weight:600; color:var(--text); margin-bottom:6px;">${title}</div>
        <div style="font-size:14px; max-width:360px; margin:0 auto 16px;">${body || ''}</div>
        ${action ? `<a class="btn btn-primary btn-sm" href="${action.href}">${action.label}</a>` : ''}
      </div>
    `;
  }

  function progressBar(percent) {
    const p = Math.max(0, Math.min(100, percent));
    return `<div class="progress-bar"><div style="width:${p}%"></div></div>`;
  }

  function progressRing(percent, size = 64) {
    const p = Math.max(0, Math.min(100, percent));
    const radius = (size - 8) / 2;
    const circ = 2 * Math.PI * radius;
    const offset = circ - (p / 100) * circ;
    return `
      <div style="position:relative; width:${size}px; height:${size}px;">
        <svg width="${size}" height="${size}" style="transform:rotate(-90deg);">
          <circle cx="${size/2}" cy="${size/2}" r="${radius}" stroke="#f1f1f1" stroke-width="6" fill="none"/>
          <circle cx="${size/2}" cy="${size/2}" r="${radius}" stroke="var(--accent)" stroke-width="6" fill="none"
            stroke-dasharray="${circ}" stroke-dashoffset="${offset}" stroke-linecap="round" style="transition: stroke-dashoffset 600ms ease;"/>
        </svg>
        <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-weight:600; font-size:${Math.round(size*0.22)}px;">${p}%</div>
      </div>
    `;
  }

  window.UI = {
    avatar,
    chipForSubject,
    severityChip,
    statusChip,
    formatDate,
    formatDateShort,
    formatTimeAgo,
    relativeDueDate,
    pct,
    modal,
    toast,
    statCard,
    emptyState,
    progressBar,
    progressRing,
  };
})();
