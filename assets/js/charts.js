// Chart.js helpers — defaults, palette, factory functions.
// Requires Chart.js loaded via CDN.

(function () {
  const PALETTE = {
    indigo: '#4f46e5',
    indigoSoft: 'rgba(79, 70, 229, 0.12)',
    emerald: '#10b981',
    emeraldSoft: 'rgba(16, 185, 129, 0.12)',
    amber: '#f59e0b',
    amberSoft: 'rgba(245, 158, 11, 0.18)',
    rose: '#f43f5e',
    roseSoft: 'rgba(244, 63, 94, 0.15)',
    sky: '#0ea5e9',
    skySoft: 'rgba(14, 165, 233, 0.15)',
    violet: '#8b5cf6',
    violetSoft: 'rgba(139, 92, 246, 0.15)',
    slate: '#64748b',
    slateSoft: '#f1f5f9',
  };

  function defaults() {
    if (!window.Chart) return;
    Chart.defaults.font.family = "'Inter', -apple-system, sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.color = '#525252';
    Chart.defaults.plugins.legend.labels.boxWidth = 10;
    Chart.defaults.plugins.legend.labels.boxHeight = 10;
    Chart.defaults.plugins.legend.labels.padding = 14;
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.tooltip.backgroundColor = '#171717';
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.plugins.tooltip.cornerRadius = 8;
    Chart.defaults.plugins.tooltip.titleFont = { weight: '600', size: 12 };
    Chart.defaults.plugins.tooltip.bodyFont = { size: 12 };
    Chart.defaults.plugins.tooltip.displayColors = false;
    Chart.defaults.borderColor = '#f1f1f1';
    Chart.defaults.scale.grid.color = '#f1f1f1';
    Chart.defaults.scale.grid.drawTicks = false;
    Chart.defaults.scale.ticks.padding = 8;
  }

  function lineChart(canvas, { labels, datasets, options = {} }) {
    return new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: datasets.map((d, i) => ({
          tension: 0.35,
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 4,
          fill: d.fill !== false,
          borderColor: d.borderColor || (i === 0 ? PALETTE.indigo : i === 1 ? PALETTE.emerald : PALETTE.amber),
          backgroundColor: d.backgroundColor || (i === 0 ? PALETTE.indigoSoft : i === 1 ? PALETTE.emeraldSoft : PALETTE.amberSoft),
          ...d,
        })),
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: datasets.length > 1, position: 'bottom' } },
        scales: {
          y: { beginAtZero: true, border: { display: false } },
          x: { border: { display: false }, grid: { display: false } },
        },
        ...options,
      },
    });
  }

  function barChart(canvas, { labels, datasets, options = {}, horizontal = false }) {
    return new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: datasets.map((d, i) => ({
          borderRadius: 6,
          borderSkipped: false,
          backgroundColor: d.backgroundColor || [PALETTE.indigo, PALETTE.emerald, PALETTE.amber, PALETTE.rose, PALETTE.sky, PALETTE.violet][i] || PALETTE.indigo,
          ...d,
        })),
      },
      options: {
        indexAxis: horizontal ? 'y' : 'x',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: datasets.length > 1, position: 'bottom' } },
        scales: {
          y: { beginAtZero: true, border: { display: false } },
          x: { border: { display: false }, grid: { display: false } },
        },
        ...options,
      },
    });
  }

  function doughnutChart(canvas, { labels, data, colors, options = {} }) {
    return new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{
          data,
          backgroundColor: colors || [PALETTE.indigo, PALETTE.emerald, PALETTE.amber, PALETTE.rose, PALETTE.sky, PALETTE.violet],
          borderWidth: 0,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        plugins: { legend: { position: 'bottom' } },
        ...options,
      },
    });
  }

  function radarChart(canvas, { labels, datasets, options = {} }) {
    return new Chart(canvas, {
      type: 'radar',
      data: {
        labels,
        datasets: datasets.map((d, i) => ({
          borderColor: d.borderColor || PALETTE.indigo,
          backgroundColor: d.backgroundColor || PALETTE.indigoSoft,
          borderWidth: 2,
          pointRadius: 3,
          pointBackgroundColor: d.borderColor || PALETTE.indigo,
          ...d,
        })),
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: datasets.length > 1, position: 'bottom' } },
        scales: {
          r: {
            angleLines: { color: '#f1f1f1' },
            grid: { color: '#f1f1f1' },
            pointLabels: { font: { size: 11 }, color: '#525252' },
            ticks: { display: false, beginAtZero: true, max: 100 },
            beginAtZero: true,
            max: 100,
          },
        },
        ...options,
      },
    });
  }

  function sparkline(canvas, data, color = PALETTE.indigo) {
    return new Chart(canvas, {
      type: 'line',
      data: {
        labels: data.map((_, i) => i),
        datasets: [{
          data,
          borderColor: color,
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          tension: 0.4,
          pointRadius: 0,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { y: { display: false }, x: { display: false } },
        elements: { line: { borderJoinStyle: 'round' } },
      },
    });
  }

  function scatterChart(canvas, { datasets, options = {} }) {
    return new Chart(canvas, {
      type: 'scatter',
      data: {
        datasets: datasets.map((d, i) => ({
          backgroundColor: d.backgroundColor || PALETTE.indigo,
          pointRadius: 6,
          pointHoverRadius: 8,
          ...d,
        })),
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: datasets.length > 1, position: 'bottom' } },
        scales: {
          y: { beginAtZero: true, border: { display: false } },
          x: { border: { display: false }, grid: { display: false } },
        },
        ...options,
      },
    });
  }

  // Heatmap: rendered as a CSS grid of div cells (Chart.js doesn't have a great heatmap)
  function heatmapHtml({ rowLabels, colLabels, data, max = 100 }) {
    // data is 2D array [rows][cols]
    function color(value) {
      if (value === null || value === undefined) return '#f5f5f5';
      const intensity = Math.max(0, Math.min(1, value / max));
      // Blend from indigo-tint to indigo
      const r = Math.round(238 + (79 - 238) * intensity);
      const g = Math.round(242 + (70 - 242) * intensity);
      const b = Math.round(255 + (229 - 255) * intensity);
      return `rgb(${r},${g},${b})`;
    }
    const cols = colLabels.length;
    const cellSize = 'minmax(28px, 1fr)';
    const rowsHtml = rowLabels.map((row, ri) => {
      const cellsHtml = colLabels.map((_, ci) => {
        const v = data[ri][ci];
        const display = v === null || v === undefined ? '' : `${v}`;
        const textColor = v > 60 ? '#fff' : 'var(--text-2)';
        return `<div title="${row} • ${colLabels[ci]}: ${display}%" style="background:${color(v)}; color:${textColor}; border-radius:4px; display:flex; align-items:center; justify-content:center; font-size:11px; aspect-ratio:1; min-height:32px;">${display}</div>`;
      }).join('');
      return `
        <div style="font-size:12px; color:var(--text-2); padding-right:12px; display:flex; align-items:center; justify-content:flex-end; white-space:nowrap;">${row}</div>
        ${cellsHtml}
      `;
    }).join('');
    const headerHtml = `
      <div></div>
      ${colLabels.map((c) => `<div style="font-size:11px; color:var(--text-2); text-align:center; padding-bottom:8px; transform:rotate(0deg);">${c}</div>`).join('')}
    `;
    return `
      <div style="display:grid; grid-template-columns: 140px repeat(${cols}, ${cellSize}); gap:4px;">
        ${headerHtml}
        ${rowsHtml}
      </div>
    `;
  }

  defaults();

  window.Charts = {
    PALETTE,
    line: lineChart,
    bar: barChart,
    doughnut: doughnutChart,
    radar: radarChart,
    sparkline,
    scatter: scatterChart,
    heatmapHtml,
  };
})();
