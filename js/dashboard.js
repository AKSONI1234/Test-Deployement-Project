/* ============================================================
   dashboard.js  –  All chart, filter, table and interaction logic
   ============================================================ */

/* ---- Chart.js global defaults ---- */
Chart.defaults.color          = '#7c8db5';
Chart.defaults.borderColor    = '#2e3249';
Chart.defaults.font.family    = 'Inter, system-ui, sans-serif';
Chart.defaults.plugins.tooltip.backgroundColor = '#1a1d27';
Chart.defaults.plugins.tooltip.borderColor     = '#2e3249';
Chart.defaults.plugins.tooltip.borderWidth     = 1;
Chart.defaults.plugins.tooltip.padding         = 10;
Chart.defaults.plugins.tooltip.titleColor      = '#e2e8f0';
Chart.defaults.plugins.tooltip.bodyColor       = '#7c8db5';
Chart.defaults.plugins.legend.display          = false;

// ============================================================
//  STATE
// ============================================================
const State = {
  filterCategory: 'all',
  filterRegion:   'all',
  filterFrom:     '',
  filterTo:       '',
  tableSearch:    '',
  tablePage:      1,
  tableSort:      { col: 'date', dir: 'desc' },
  rowsPerPage:    10,
};

let charts = {};   // holds Chart instances for update/destroy

// ============================================================
//  HELPERS
// ============================================================
const fmt = {
  currency: v => '$' + Number(v).toLocaleString('en-US', { minimumFractionDigits: 0 }),
  number:   v => Number(v).toLocaleString('en-US'),
  pct:      v => v + '%',
};

function el(id)      { return document.getElementById(id); }
function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
function qsa(sel, ctx){ return [...(ctx || document).querySelectorAll(sel)]; }

// ============================================================
//  KPIs
// ============================================================
function renderKPIs() {
  const k = SampleData.kpis();
  el('kpi-revenue').textContent   = fmt.currency(k.totalRevenue);
  el('kpi-orders').textContent    = fmt.number(k.totalOrders);
  el('kpi-customers').textContent = fmt.number(k.totalCustomers);
  el('kpi-aov').textContent       = fmt.currency(k.avgOrderValue);
}

// ============================================================
//  CHARTS
// ============================================================

/* ---- helpers ---- */
function destroyChart(key) {
  if (charts[key]) { charts[key].destroy(); delete charts[key]; }
}

function gradientLine(ctx, color1, color2) {
  const g = ctx.createLinearGradient(0, 0, 0, 280);
  g.addColorStop(0,   color1);
  g.addColorStop(1,   color2);
  return g;
}

/* ---- 1. Revenue Trend (line) ---- */
function renderRevenueTrend() {
  destroyChart('trend');
  const ctx = el('chart-trend').getContext('2d');
  const labels  = SampleData.monthly.map(r => r.month);
  const revenue = SampleData.monthly.map(r => r.revenue);
  const orders  = SampleData.monthly.map(r => r.orders * 80); // scale for visibility

  const bgRevenue = gradientLine(ctx, 'rgba(99,102,241,.35)', 'rgba(99,102,241,0)');
  const bgOrders  = gradientLine(ctx, 'rgba(34,211,238,.2)',  'rgba(34,211,238,0)');

  charts.trend = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Revenue',
          data: revenue,
          borderColor: '#6366f1',
          backgroundColor: bgRevenue,
          borderWidth: 2.5,
          fill: true,
          tension: .4,
          pointRadius: 3,
          pointHoverRadius: 6,
          pointBackgroundColor: '#6366f1',
        },
        {
          label: 'Orders (×80)',
          data: orders,
          borderColor: '#22d3ee',
          backgroundColor: bgOrders,
          borderWidth: 2,
          fill: true,
          tension: .4,
          pointRadius: 3,
          pointHoverRadius: 6,
          pointBackgroundColor: '#22d3ee',
          borderDash: [5,3],
        }
      ]
    },
    options: {
      responsive: true,
      interaction: { mode: 'index', intersect: false },
      scales: {
        x: { grid: { color: '#2e3249' } },
        y: {
          grid: { color: '#2e3249' },
          ticks: { callback: v => '$' + (v/1000).toFixed(0) + 'k' }
        }
      },
      plugins: {
        legend: { display: true, position: 'top',
          labels: { boxWidth: 12, padding: 16, color: '#7c8db5', font: { size: 11 } }
        },
        tooltip: {
          callbacks: {
            label: ctx => {
              if (ctx.datasetIndex === 0) return ' Revenue: ' + fmt.currency(ctx.raw);
              return ' Orders: ' + fmt.number(ctx.raw / 80);
            }
          }
        }
      }
    }
  });
}

/* ---- 2. Monthly Orders (bar) ---- */
function renderOrdersBar() {
  destroyChart('orders');
  const ctx = el('chart-orders').getContext('2d');
  charts.orders = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: SampleData.monthly.map(r => r.month),
      datasets: [{
        label: 'Orders',
        data: SampleData.monthly.map(r => r.orders),
        backgroundColor: SampleData.monthly.map((_, i) =>
          `rgba(99,102,241,${.45 + i * .045})`),
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: '#2e3249' } }
      },
      plugins: {
        tooltip: {
          callbacks: { label: ctx => ' Orders: ' + fmt.number(ctx.raw) }
        }
      }
    }
  });
}

/* ---- 3. Category donut ---- */
function renderCategoryDonut() {
  destroyChart('cat');
  const ctx = el('chart-category').getContext('2d');
  charts.cat = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: SampleData.categories.map(c => c.name),
      datasets: [{
        data: SampleData.categories.map(c => c.revenue),
        backgroundColor: SampleData.categories.map(c => c.color),
        borderColor: '#1a1d27',
        borderWidth: 3,
        hoverOffset: 8,
      }]
    },
    options: {
      cutout: '68%',
      plugins: {
        tooltip: {
          callbacks: { label: ctx => ' ' + ctx.label + ': ' + fmt.currency(ctx.raw) }
        }
      }
    }
  });

  // Build legend
  const list = el('category-legend');
  list.innerHTML = '';
  const maxRev = Math.max(...SampleData.categories.map(c => c.revenue));
  SampleData.categories.forEach(c => {
    const pct = Math.round(c.revenue / maxRev * 100);
    list.innerHTML += `
      <li class="legend-item">
        <span class="legend-dot-label">
          <span class="legend-dot" style="background:${c.color}"></span>
          ${c.name}
        </span>
        <span class="legend-bar-wrap">
          <span class="legend-bar" style="width:${pct}%;background:${c.color}"></span>
        </span>
        <span class="legend-val">${fmt.currency(c.revenue)}</span>
      </li>`;
  });
}

/* ---- 4. Returns vs Customers (grouped bar) ---- */
function renderReturnsChart() {
  destroyChart('returns');
  const ctx = el('chart-returns').getContext('2d');
  charts.returns = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: SampleData.monthly.map(r => r.month),
      datasets: [
        {
          label: 'New Customers',
          data: SampleData.monthly.map(r => r.customers),
          backgroundColor: 'rgba(16,185,129,.7)',
          borderRadius: 4,
        },
        {
          label: 'Returns',
          data: SampleData.monthly.map(r => r.returns),
          backgroundColor: 'rgba(244,63,94,.65)',
          borderRadius: 4,
        }
      ]
    },
    options: {
      responsive: true,
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: '#2e3249' } }
      },
      plugins: {
        legend: {
          display: true, position: 'top',
          labels: { boxWidth: 12, padding: 14, color: '#7c8db5', font: { size: 11 } }
        }
      }
    }
  });
}

/* ---- Region cards ---- */
function renderRegionCards() {
  const max = Math.max(...SampleData.regions.map(r => r.revenue));
  const grid = el('region-grid');
  grid.innerHTML = SampleData.regions.map(r => `
    <div class="region-card">
      <div class="region-name">${r.name}</div>
      <div class="region-revenue">${fmt.currency(r.revenue)}</div>
      <div class="region-bar-wrap">
        <div class="region-bar" style="width:${Math.round(r.revenue/max*100)}%"></div>
      </div>
      <div class="region-share">${r.share}% of total revenue</div>
    </div>`).join('');
}

// ============================================================
//  TABLE
// ============================================================
function getFilteredRows() {
  let rows = [...SampleData.transactions];

  if (State.filterCategory !== 'all')
    rows = rows.filter(r => r.category === State.filterCategory);

  if (State.filterRegion !== 'all')
    rows = rows.filter(r => r.region === State.filterRegion);

  if (State.filterFrom)
    rows = rows.filter(r => r.date >= State.filterFrom + '-01');

  if (State.filterTo) {
    // last day of selected month
    const [y, m] = State.filterTo.split('-').map(Number);
    const lastDay = new Date(y, m, 0).getDate();
    rows = rows.filter(r => r.date <= `${State.filterTo}-${lastDay}`);
  }

  if (State.tableSearch) {
    const q = State.tableSearch.toLowerCase();
    rows = rows.filter(r =>
      r.id.toLowerCase().includes(q) ||
      r.product.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q) ||
      r.region.toLowerCase().includes(q) ||
      r.status.toLowerCase().includes(q)
    );
  }

  // sort
  const { col, dir } = State.tableSort;
  rows.sort((a, b) => {
    let va = a[col], vb = b[col];
    if (typeof va === 'string') va = va.toLowerCase(), vb = vb.toLowerCase();
    return dir === 'asc' ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1);
  });

  return rows;
}

function renderTable() {
  const rows    = getFilteredRows();
  const total   = rows.length;
  const pages   = Math.max(1, Math.ceil(total / State.rowsPerPage));
  State.tablePage = Math.min(State.tablePage, pages);
  const start   = (State.tablePage - 1) * State.rowsPerPage;
  const pageRows = rows.slice(start, start + State.rowsPerPage);

  // update count
  el('table-count').textContent = `${total} records`;

  // body
  const tbody = el('table-body');
  if (pageRows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:30px;color:var(--text-muted)">No records match your filters.</td></tr>`;
  } else {
    tbody.innerHTML = pageRows.map(r => `
      <tr>
        <td class="font-mono">${r.id}</td>
        <td>${r.date}</td>
        <td>${r.product}</td>
        <td>${r.category}</td>
        <td>${r.region}</td>
        <td class="text-right">${r.qty}</td>
        <td class="text-right">${fmt.currency(r.price)}</td>
        <td class="text-right">${fmt.currency(r.total)}</td>
        <td><span class="status-badge ${r.status.toLowerCase()}">${r.status}</span></td>
      </tr>`).join('');
  }

  // pagination
  renderPagination(total, pages);

  // sort indicators
  qsa('thead th[data-col]').forEach(th => {
    th.classList.toggle('sorted', th.dataset.col === State.tableSort.col);
    const icon = th.querySelector('.sort-icon');
    if (icon) {
      icon.textContent = th.dataset.col === State.tableSort.col
        ? (State.tableSort.dir === 'asc' ? '↑' : '↓')
        : '↕';
    }
  });
}

function renderPagination(total, pages) {
  el('page-info').textContent =
    `Showing ${Math.min((State.tablePage-1)*State.rowsPerPage+1, total)}–${Math.min(State.tablePage*State.rowsPerPage, total)} of ${total}`;

  const container = el('page-btns');
  container.innerHTML = '';

  // prev
  const prev = document.createElement('button');
  prev.className = 'page-btn';
  prev.textContent = '‹';
  prev.disabled = State.tablePage === 1;
  prev.addEventListener('click', () => { State.tablePage--; renderTable(); });
  container.appendChild(prev);

  // numbered (show up to 5)
  const range = pageRange(State.tablePage, pages);
  range.forEach(p => {
    if (p === '…') {
      const dot = document.createElement('button');
      dot.className = 'page-btn';
      dot.textContent = '…';
      dot.disabled = true;
      container.appendChild(dot);
      return;
    }
    const btn = document.createElement('button');
    btn.className = 'page-btn' + (p === State.tablePage ? ' active' : '');
    btn.textContent = p;
    btn.addEventListener('click', () => { State.tablePage = p; renderTable(); });
    container.appendChild(btn);
  });

  // next
  const next = document.createElement('button');
  next.className = 'page-btn';
  next.textContent = '›';
  next.disabled = State.tablePage === pages;
  next.addEventListener('click', () => { State.tablePage++; renderTable(); });
  container.appendChild(next);
}

function pageRange(current, total) {
  if (total <= 7) return Array.from({length: total}, (_, i) => i + 1);
  const pages = [1];
  if (current > 3)  pages.push('…');
  for (let i = Math.max(2, current-1); i <= Math.min(total-1, current+1); i++) pages.push(i);
  if (current < total - 2) pages.push('…');
  pages.push(total);
  return pages;
}

// ============================================================
//  FILTERS
// ============================================================
function applyFilters() {
  State.filterCategory = el('filter-category').value;
  State.filterRegion   = el('filter-region').value;
  State.filterFrom     = el('filter-from').value;
  State.filterTo       = el('filter-to').value;
  State.tablePage      = 1;
  renderTable();
}

function resetFilters() {
  el('filter-category').value = 'all';
  el('filter-region').value   = 'all';
  el('filter-from').value     = '';
  el('filter-to').value       = '';
  State.filterCategory = 'all';
  State.filterRegion   = 'all';
  State.filterFrom     = '';
  State.filterTo       = '';
  State.tableSearch    = '';
  el('table-search').value = '';
  State.tablePage = 1;
  renderTable();
}

// ============================================================
//  SIDEBAR NAV
// ============================================================
function initNav() {
  qsa('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      qsa('.nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      // For this single-page dashboard all sections visible; could extend to show/hide
    });
  });
}

// ============================================================
//  MOBILE SIDEBAR TOGGLE
// ============================================================
function initMobile() {
  const hamburger = el('hamburger');
  const sidebar   = qs('.sidebar');
  const overlay   = el('overlay');

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('show');
  }
  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
  }

  hamburger.addEventListener('click', openSidebar);
  overlay.addEventListener('click', closeSidebar);
}

// ============================================================
//  TABLE COLUMN SORT
// ============================================================
function initTableSort() {
  qsa('thead th[data-col]').forEach(th => {
    th.addEventListener('click', () => {
      const col = th.dataset.col;
      if (State.tableSort.col === col) {
        State.tableSort.dir = State.tableSort.dir === 'asc' ? 'desc' : 'asc';
      } else {
        State.tableSort.col = col;
        State.tableSort.dir = 'asc';
      }
      State.tablePage = 1;
      renderTable();
    });
  });
}

// ============================================================
//  LIVE CLOCK
// ============================================================
function startClock() {
  function tick() {
    const now = new Date();
    const str = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const clockEl = el('live-clock');
    if (clockEl) clockEl.textContent = `${dateStr}  ${str}`;
  }
  tick();
  setInterval(tick, 1000);
}

// ============================================================
//  INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  renderKPIs();
  renderRevenueTrend();
  renderOrdersBar();
  renderCategoryDonut();
  renderReturnsChart();
  renderRegionCards();
  renderTable();
  initNav();
  initMobile();
  initTableSort();
  startClock();

  // Filter events
  el('btn-apply').addEventListener('click', applyFilters);
  el('btn-reset').addEventListener('click', resetFilters);

  // Live table search
  el('table-search').addEventListener('input', e => {
    State.tableSearch = e.target.value.trim();
    State.tablePage   = 1;
    renderTable();
  });
});
