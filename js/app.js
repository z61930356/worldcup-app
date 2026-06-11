// ============================================================
// app.js — 主逻辑：渲染、倒计时、标签切换
// ============================================================

// --- 初始化 ---
document.addEventListener('DOMContentLoaded', () => {
  loadSavedScores();       // 恢复用户手动更新的比分
  initTabs();              // 标签切换
  initCountdown();         // 倒计时
  renderDashboard();       // 仪表盘（今日比赛 + 倒计时）
  renderSchedule();        // 赛程
  renderStandings();       // 排名
  loadNews();              // 新闻
  renderBroadcasters();    // 转播商
  setInterval(refreshLive, 60000); // 每分钟刷新
});

// --- 标签切换 ---
function initTabs() {
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      document.getElementById(`page-${tab.dataset.tab}`).classList.add('active');
    });
  });
}

// --- 倒计时 ---
function initCountdown() {
  const timer = document.getElementById('countdown-timer');
  const label = document.getElementById('countdown-label');
  const matchInfo = document.getElementById('countdown-match-info');
  
  function tick() {
    const now = new Date();
    
    // 找下一场未开始的比赛
    const upcoming = MATCHES
      .filter(m => SCORES[m.id].status === 'upcoming')
      .sort((a, b) => new Date(a.date + 'T' + a.time) - new Date(b.date + 'T' + b.time));
    
    // 找进行中的比赛
    const live = MATCHES.filter(m => SCORES[m.id].status === 'live');

    if (live.length > 0) {
      const m = live[0];
      label.textContent = '⚡ 正在直播';
      timer.innerHTML = `<span class="live-badge"><span class="live-dot"></span>LIVE</span>`;
      timer.style.color = 'var(--live)';
      const s = SCORES[m.id];
      matchInfo.innerHTML = `
        <div class="countdown-teams">${m.home} ${s.homeScore} - ${s.awayScore} ${m.away}</div>
        <div class="countdown-meta">${m.venue} · ${m.city}</div>
      `;
      return;
    }

    if (upcoming.length === 0) {
      label.textContent = '🏆 世界杯';
      timer.textContent = '比赛已结束';
      matchInfo.innerHTML = '<div class="countdown-meta">感谢关注 2026 世界杯</div>';
      return;
    }

    const next = upcoming[0];
    const matchDate = new Date(next.date + 'T' + next.time);
    const diff = matchDate - now;

    if (diff <= 0) {
      // 刚好到时间，刷新状态
      refreshLive();
      return;
    }

    label.textContent = '⏳ 下一场比赛';
    timer.style.color = 'var(--accent)';

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    if (days > 0) {
      timer.textContent = `${days}天 ${String(hours).padStart(2,'0')}:${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
    } else {
      timer.textContent = `${String(hours).padStart(2,'0')}:${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
    }

    matchInfo.innerHTML = `
      <div class="countdown-teams">${next.home} vs ${next.away}</div>
      <div class="countdown-meta">${formatDate(next.date)} ${next.time} · ${next.venue}</div>
    `;
  }

  tick();
  setInterval(tick, 1000);
}

// --- 仪表盘（今日比赛）---
function renderDashboard() {
  const today = getLocalDateStr();
  const todayMatches = MATCHES.filter(m => m.date === today);

  const container = document.getElementById('dashboard-matches');
  if (todayMatches.length === 0) {
    container.innerHTML = '<div class="empty-state">今天没有比赛</div>';
  } else {
    container.innerHTML = todayMatches.map(m => buildMatchCard(m)).join('');
  }
}

// --- 赛程渲染 ---
function renderSchedule() {
  const container = document.getElementById('schedule-content');
  
  // 按日期分组
  const grouped = {};
  MATCHES.forEach(m => {
    if (!grouped[m.date]) grouped[m.date] = [];
    grouped[m.date].push(m);
  });

  const filterStage = document.getElementById('schedule-filter')?.value || 'all';
  const dates = Object.keys(grouped).sort();

  let html = '';

  // 筛选控件
  html += `
    <div style="margin-bottom:1.5rem;display:flex;gap:0.5rem;flex-wrap:wrap;">
      <select id="schedule-filter" onchange="renderSchedule()" 
        style="background:var(--bg-card);color:var(--text-primary);border:1px solid var(--border);
               border-radius:var(--radius-sm);padding:8px 14px;font-size:0.85rem;cursor:pointer;">
        <option value="all">全部阶段</option>
        <option value="group">小组赛</option>
        <option value="round32">32 强</option>
        <option value="round16">16 强</option>
        <option value="quarter">¼ 决赛</option>
        <option value="semi">半决赛</option>
        <option value="third">三四名决赛</option>
        <option value="final">🏆 决赛</option>
      </select>
    </div>
  `;

  dates.forEach(date => {
    const matches = grouped[date].filter(m => 
      SCORES[m.id].status === 'live' || 
      filterStage === 'all' || 
      m.stage === filterStage
    );

    if (matches.length === 0) return;

    const liveMatches = matches.filter(m => SCORES[m.id].status === 'live');
    const upcomingMatches = matches.filter(m => SCORES[m.id].status === 'upcoming');
    const finishedMatches = matches.filter(m => SCORES[m.id].status === 'finished');

    html += `<div class="date-group">`;
    html += `<div class="date-header">📅 ${formatDate(date)} · ${getDayOfWeek(date)}</div>`;
    html += `<div class="match-list">`;

    // 进行中优先
    [...liveMatches, ...upcomingMatches, ...finishedMatches].forEach(m => {
      html += buildMatchCard(m);
    });

    html += `</div></div>`;
  });

  if (!html.includes('match-card')) {
    container.innerHTML = '<div class="empty-state">该阶段没有匹配的比赛</div>';
    return;
  }

  container.innerHTML = html;

  // 恢复筛选器选中状态
  const sel = document.getElementById('schedule-filter');
  if (sel) sel.value = filterStage;
}

// --- 排名渲染 ---
function renderStandings() {
  const standings = computeStandings();
  const container = document.getElementById('standings-content');

  let html = '';
  const groupOrder = Object.keys(GROUPS);

  groupOrder.forEach(group => {
    const teams = standings[group];
    html += `<div class="group-card">`;
    html += `<div class="group-card-header">🏆 ${group} 组</div>`;
    html += `<table class="standings-table">`;
    html += `<thead><tr>
      <th>球队</th><th>赛</th><th>胜</th><th>平</th><th>负</th>
      <th>进</th><th>失</th><th>净</th><th class="pts">分</th>
    </tr></thead><tbody>`;

    teams.forEach((t, idx) => {
      const rowClass = idx < 2 ? 'style="font-weight:700"' : '';
      html += `<tr ${rowClass}>
        <td>${idx + 1}. ${t.name}</td>
        <td>${t.played}</td><td>${t.won}</td><td>${t.drawn}</td><td>${t.lost}</td>
        <td>${t.gf}</td><td>${t.ga}</td><td>${t.gd > 0 ? '+' + t.gd : t.gd}</td>
        <td class="pts">${t.pts}</td>
      </tr>`;
    });

    html += `</tbody></table></div>`;
  });

  container.innerHTML = html;
}

// --- 新闻加载 ---
async function loadNews() {
  const container = document.getElementById('news-content');
  container.innerHTML = '<div class="loading"><div class="spinner"></div>加载新闻中...</div>';

  const news = await getNews();
  
  if (news.length === 0) {
    container.innerHTML = '<div class="empty-state">暂无新闻</div>';
    return;
  }

  container.innerHTML = news.map(n => `
    <a class="news-card" href="${n.url}" target="_blank" rel="noopener">
      <div class="news-source">${n.source}</div>
      <div class="news-title">${n.title}</div>
      <div class="news-snippet">${n.snippet}</div>
      <div class="news-date">${n.date}</div>
    </a>
  `).join('');
}

// --- 转播商渲染 ---
function renderBroadcasters() {
  const container = document.getElementById('broadcast-content');

  // 搜索框
  let html = `
    <input type="text" id="broadcast-search" placeholder="🔍 搜索地区或频道..."
      style="width:100%;max-width:400px;padding:10px 14px;background:var(--bg-card);
             color:var(--text-primary);border:1px solid var(--border);
             border-radius:var(--radius-sm);font-size:0.9rem;margin-bottom:1.2rem;
             outline:none;transition:border-color var(--transition);"
      oninput="filterBroadcasters(this.value)">
  `;

  for (const [region, channels] of Object.entries(BROADCASTERS)) {
    html += `
      <div class="broadcast-card" data-broadcast-region="${region}">
        <div class="broadcast-region">${region}</div>
        <div class="broadcast-channels">
          ${channels.map(c => {
            const url = c.url || '#';
            return `<a class="channel-tag" href="${url}" target="_blank" rel="noopener" title="打开 ${c.name}">${c.name}</a>`;
          }).join('')}
        </div>
      </div>
    `;
  }
  container.innerHTML = html;
}

// --- 转播商过滤 ---
function filterBroadcasters(query) {
  const q = query.toLowerCase().trim();
  document.querySelectorAll('.broadcast-card').forEach(card => {
    if (!q) { card.style.display = ''; return; }
    const text = (card.dataset.broadcastRegion + ' ' + card.textContent).toLowerCase();
    card.style.display = text.includes(q) ? '' : 'none';
  });
}

// --- 比赛卡片 HTML ---
function buildMatchCard(m) {
  const s = SCORES[m.id];
  const isLive = s.status === 'live';
  const isFinished = s.status === 'finished';
  const stageLabel = getStageLabel(m.stage);

  return `
    <div class="match-card${isLive ? ' live' : ''}">
      <div class="match-header">
        <span class="match-group">${m.group || stageLabel}</span>
        <span class="match-time">${m.time} · ${m.city}</span>
      </div>
      <div class="match-teams">
        <span class="team-name home">${m.home}</span>
        <span class="match-score${isLive ? ' live-score' : ''}">
          ${isFinished || isLive ? `${s.homeScore} - ${s.awayScore}` : 'vs'}
        </span>
        <span class="team-name">${m.away}</span>
      </div>
      <div class="match-venue">📍 ${m.venue}</div>
      ${isLive ? '<div class="match-status-text">● 进行中</div>' : ''}
      ${isFinished ? '<div class="match-status-text" style="color:var(--text-muted);">已结束</div>' : ''}
    </div>
  `;
}

// --- 每分钟刷新 ---
function refreshLive() {
  const now = new Date();
  let changed = false;

  MATCHES.forEach(m => {
    const matchDate = new Date(m.date + 'T' + m.time);
    const endDate = new Date(matchDate.getTime() + 120 * 60000);

    if (now >= matchDate && now <= endDate && SCORES[m.id].status === 'upcoming') {
      SCORES[m.id].status = 'live';
      changed = true;
    }
    if (now > endDate && SCORES[m.id].status === 'live') {
      SCORES[m.id].status = 'finished';
      changed = true;
    }
  });

  if (changed) {
    renderDashboard();
    renderSchedule();
    renderStandings();
  }
}

// --- 工具函数 ---
function getLocalDateStr() {
  const d = new Date();
  return d.getFullYear() + '-' + 
    String(d.getMonth() + 1).padStart(2, '0') + '-' + 
    String(d.getDate()).padStart(2, '0');
}

function formatDate(dateStr) {
  const parts = dateStr.split('-');
  return `${parseInt(parts[1])}月${parseInt(parts[2])}日`;
}

function getDayOfWeek(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return days[d.getDay()];
}

function getStageLabel(stage) {
  const labels = {
    group: '小组赛', round32: '32 强', round16: '16 强',
    quarter: '¼ 决赛', semi: '半决赛', third: '三四名', final: '🏆 决赛'
  };
  return labels[stage] || stage;
}
