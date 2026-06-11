// ============================================================
// api.js — 新闻 & 比分 API 层
// ============================================================

// --- 模拟新闻（RSS 无法跨域时的回退）---
const FALLBACK_NEWS = [
  { source: 'FIFA 官方', title: '2026 世界杯明日揭幕：墨西哥对阵法国', snippet: '第23届FIFA世界杯即将在墨西哥城阿兹特克球场拉开帷幕，48支球队蓄势待发。', date: '2026-06-10', url: '#' },
  { source: 'ESPN FC', title: '梅西：这是阿根廷最好的夺冠机会', snippet: '队长梅西在赛前发布会上表示，球队状态正佳，年轻球员的成长让阿根廷更具竞争力。', date: '2026-06-10', url: '#' },
  { source: 'BBC Sport', title: '英格兰队能否打破60年冠军荒？', snippet: '索斯盖特的球队带着青春风暴抵达洛杉矶，小组赛首战即面对东道主美国队。', date: '2026-06-09', url: '#' },
  { source: '虎扑足球', title: '武磊：中国队准备好了', snippet: '中国男足时隔24年重返世界杯舞台，首战将对阵阿尔及利亚。', date: '2026-06-09', url: '#' },
  { source: 'ESPN FC', title: '巴西 vs 葡萄牙：死亡之组的巅峰对决', snippet: 'E组首轮即上演巴西与葡萄牙的强强对话，维尼修斯和莱奥的边路对决值得期待。', date: '2026-06-09', url: '#' },
  { source: 'FIFA 官方', title: '16座主办城市全部就绪', snippet: '从温哥华到墨西哥城，16座场馆已完成最后的准备工作，迎接全球数十亿观众。', date: '2026-06-08', url: '#' },
  { source: 'BBC Sport', title: '新赛制解析：48队时代如何晋级？', snippet: '12个小组前两名 + 8个成绩最好的小组第三晋级32强，赛制变化带来更多悬念。', date: '2026-06-08', url: '#' },
  { source: '虎扑足球', title: '武磊训练中状态火热', snippet: '据前方记者报道，武磊在今天的训练中打入两粒精彩进球，主教练对其表现非常满意。', date: '2026-06-10', url: '#' },
];

// --- HTML 实体解码 ---
function decodeHtml(str) {
  const txt = document.createElement('textarea');
  txt.innerHTML = str;
  return txt.value;
}

// --- 通过 RSS-to-JSON 代理获取新闻 ---
async function fetchNewsFromRSS() {
  const allNews = [];
  
  for (const feed of NEWS_FEEDS) {
    try {
      // 使用 rss2json 免费代理（公共 API）
      const proxyUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.url)}`;
      const resp = await fetch(proxyUrl);
      if (!resp.ok) continue;
      
      const data = await resp.json();
      if (data.status === 'ok' && data.items) {
        data.items.slice(0, 4).forEach(item => {
          allNews.push({
            source: feed.name,
            title: item.title,
            snippet: decodeHtml((item.description || '').replace(/<[^>]*>/g, '')).slice(0, 120),
            date: new Date(item.pubDate).toLocaleDateString('zh-CN'),
            url: item.link,
          });
        });
      }
    } catch (e) {
      console.warn(`获取 ${feed.name} 新闻失败:`, e.message);
    }
  }

  return allNews.length > 0 ? allNews : FALLBACK_NEWS;
}

// --- 获取新闻（主入口）---
async function getNews() {
  try {
    const news = await fetchNewsFromRSS();
    return news;
  } catch (e) {
    console.warn('RSS 获取失败，使用回退新闻:', e.message);
    return FALLBACK_NEWS;
  }
}

// --- 手动更新比分 ---
function updateScore(matchId, homeScore, awayScore, status) {
  SCORES[matchId] = { homeScore, awayScore, status };
  // 持久化到 localStorage
  const savedScores = JSON.parse(localStorage.getItem('wc2026_scores') || '{}');
  savedScores[matchId] = { homeScore, awayScore, status };
  localStorage.setItem('wc2026_scores', JSON.stringify(savedScores));
}

// --- 从 localStorage 恢复比分 ---
function loadSavedScores() {
  const savedScores = JSON.parse(localStorage.getItem('wc2026_scores') || '{}');
  for (const [id, score] of Object.entries(savedScores)) {
    SCORES[parseInt(id)] = score;
  }
}
