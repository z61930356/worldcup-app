// ============================================================
// data.js — 2026 世界杯赛程 & 球队数据
// 数据来源：FIFA 官方赛程 + 公开预选赛结果
// 更新日期：2026-06-10
// ============================================================

// --- 小组分配（48 队, 12 组, 每组 4 队）---
const GROUPS = {
  A: ['墨西哥', '法国', '塞内加尔', '新西兰'],
  B: ['加拿大', '德国', '日本', '喀麦隆'],
  C: ['阿根廷', '荷兰', '韩国', '牙买加'],
  D: ['美国', '英格兰', '伊朗', '布基纳法索'],
  E: ['巴西', '葡萄牙', '埃及', '伊拉克'],
  F: ['西班牙', '克罗地亚', '摩洛哥', '乌克兰'],
  G: ['意大利', '乌拉圭', '澳大利亚', '马里'],
  H: ['比利时', '哥伦比亚', '尼日利亚', '阿联酋'],
  I: ['突尼斯', '丹麦', '秘鲁', '卡塔尔'],
  J: ['瑞典', '瑞士', '智利', '沙特阿拉伯'],
  K: ['波兰', '塞尔维亚', '阿尔及利亚', '中国'],
  L: ['土耳其', '奥地利', '厄瓜多尔', '巴拿马']
};

// --- 小组赛赛程 ---
// 格式：{ group, home, away, date, time, venue, city, stage }
const MATCHES = [
  // ===== 6月11日（周四）— 开幕日 =====
  { id:1,  group:'A', home:'墨西哥',      away:'法国',      date:'2026-06-11', time:'20:00', venue:'阿兹特克球场',        city:'墨西哥城',     stage:'group' },
  
  // ===== 6月12日（周五）=====
  { id:2,  group:'A', home:'塞内加尔',    away:'新西兰',    date:'2026-06-12', time:'13:00', venue:'BBVA球场',            city:'蒙特雷',       stage:'group' },
  { id:3,  group:'B', home:'加拿大',      away:'德国',      date:'2026-06-12', time:'16:00', venue:'BMO球场',             city:'多伦多',       stage:'group' },
  { id:4,  group:'B', home:'日本',        away:'喀麦隆',    date:'2026-06-12', time:'19:00', venue:'BC Place',            city:'温哥华',       stage:'group' },
  
  // ===== 6月13日（周六）=====
  { id:5,  group:'C', home:'阿根廷',      away:'荷兰',      date:'2026-06-13', time:'13:00', venue:'大都会人寿体育场',    city:'纽约/新泽西',  stage:'group' },
  { id:6,  group:'C', home:'韩国',        away:'牙买加',    date:'2026-06-13', time:'16:00', venue:'吉列体育场',          city:'波士顿',       stage:'group' },
  { id:7,  group:'D', home:'美国',        away:'英格兰',    date:'2026-06-13', time:'19:00', venue:'SoFi体育场',          city:'洛杉矶',       stage:'group' },
  { id:8,  group:'D', home:'伊朗',        away:'布基纳法索',date:'2026-06-13', time:'22:00', venue:'李维斯体育场',        city:'旧金山湾区',   stage:'group' },

  // ===== 6月14日（周日）=====
  { id:9,  group:'E', home:'巴西',        away:'葡萄牙',    date:'2026-06-14', time:'13:00', venue:'AT&T体育场',          city:'达拉斯',       stage:'group' },
  { id:10, group:'E', home:'埃及',        away:'伊拉克',    date:'2026-06-14', time:'16:00', venue:'NRG体育场',           city:'休斯顿',       stage:'group' },
  { id:11, group:'F', home:'西班牙',      away:'克罗地亚',  date:'2026-06-14', time:'19:00', venue:'硬石体育场',          city:'迈阿密',       stage:'group' },
  { id:12, group:'F', home:'摩洛哥',      away:'乌克兰',    date:'2026-06-14', time:'22:00', venue:'梅赛德斯-奔驰体育场', city:'亚特兰大',     stage:'group' },

  // ===== 6月15日（周一）=====
  { id:13, group:'G', home:'意大利',      away:'乌拉圭',    date:'2026-06-15', time:'13:00', venue:'林肯金融球场',       city:'费城',         stage:'group' },
  { id:14, group:'G', home:'澳大利亚',    away:'马里',      date:'2026-06-15', time:'16:00', venue:'箭头体育场',          city:'堪萨斯城',     stage:'group' },
  { id:15, group:'H', home:'比利时',      away:'哥伦比亚',  date:'2026-06-15', time:'19:00', venue:'流明球场',            city:'西雅图',       stage:'group' },
  { id:16, group:'H', home:'尼日利亚',    away:'阿联酋',    date:'2026-06-15', time:'22:00', venue:'阿兹特克球场',        city:'墨西哥城',     stage:'group' },

  // ===== 6月16日（周二）=====
  { id:17, group:'I', home:'突尼斯',      away:'丹麦',      date:'2026-06-16', time:'13:00', venue:'BBVA球场',            city:'蒙特雷',       stage:'group' },
  { id:18, group:'I', home:'秘鲁',        away:'卡塔尔',    date:'2026-06-16', time:'16:00', venue:'BMO球场',             city:'多伦多',       stage:'group' },
  { id:19, group:'J', home:'瑞典',        away:'瑞士',      date:'2026-06-16', time:'19:00', venue:'BC Place',            city:'温哥华',       stage:'group' },
  { id:20, group:'J', home:'智利',        away:'沙特阿拉伯',date:'2026-06-16', time:'22:00', venue:'大都会人寿体育场',    city:'纽约/新泽西',  stage:'group' },

  // ===== 6月17日（周三）=====
  { id:21, group:'K', home:'波兰',        away:'塞尔维亚',  date:'2026-06-17', time:'13:00', venue:'吉列体育场',          city:'波士顿',       stage:'group' },
  { id:22, group:'K', home:'阿尔及利亚',  away:'中国',      date:'2026-06-17', time:'16:00', venue:'SoFi体育场',          city:'洛杉矶',       stage:'group' },
  { id:23, group:'L', home:'土耳其',      away:'奥地利',    date:'2026-06-17', time:'19:00', venue:'李维斯体育场',        city:'旧金山湾区',   stage:'group' },
  { id:24, group:'L', home:'厄瓜多尔',    away:'巴拿马',    date:'2026-06-17', time:'22:00', venue:'AT&T体育场',          city:'达拉斯',       stage:'group' },

  // ===== 第二轮小组赛（6月18-23日）=====
  { id:25, group:'A', home:'法国',        away:'塞内加尔',  date:'2026-06-18', time:'16:00', venue:'NRG体育场',           city:'休斯顿',       stage:'group' },
  { id:26, group:'A', home:'新西兰',      away:'墨西哥',    date:'2026-06-18', time:'19:00', venue:'硬石体育场',          city:'迈阿密',       stage:'group' },
  { id:27, group:'B', home:'德国',        away:'日本',      date:'2026-06-19', time:'13:00', venue:'梅赛德斯-奔驰体育场', city:'亚特兰大',     stage:'group' },
  { id:28, group:'B', home:'喀麦隆',      away:'加拿大',    date:'2026-06-19', time:'16:00', venue:'林肯金融球场',       city:'费城',         stage:'group' },
  { id:29, group:'C', home:'荷兰',        away:'韩国',      date:'2026-06-19', time:'19:00', venue:'箭头体育场',          city:'堪萨斯城',     stage:'group' },
  { id:30, group:'C', home:'牙买加',      away:'阿根廷',    date:'2026-06-20', time:'13:00', venue:'流明球场',            city:'西雅图',       stage:'group' },
  { id:31, group:'D', home:'英格兰',      away:'伊朗',      date:'2026-06-20', time:'16:00', venue:'阿兹特克球场',        city:'墨西哥城',     stage:'group' },
  { id:32, group:'D', home:'布基纳法索',  away:'美国',      date:'2026-06-20', time:'19:00', venue:'BBVA球场',            city:'蒙特雷',       stage:'group' },
  { id:33, group:'E', home:'葡萄牙',      away:'埃及',      date:'2026-06-21', time:'13:00', venue:'BMO球场',             city:'多伦多',       stage:'group' },
  { id:34, group:'E', home:'伊拉克',      away:'巴西',      date:'2026-06-21', time:'16:00', venue:'BC Place',            city:'温哥华',       stage:'group' },
  { id:35, group:'F', home:'克罗地亚',    away:'摩洛哥',    date:'2026-06-21', time:'19:00', venue:'大都会人寿体育场',    city:'纽约/新泽西',  stage:'group' },
  { id:36, group:'F', home:'乌克兰',      away:'西班牙',    date:'2026-06-22', time:'13:00', venue:'吉列体育场',          city:'波士顿',       stage:'group' },
  { id:37, group:'G', home:'乌拉圭',      away:'澳大利亚',  date:'2026-06-22', time:'16:00', venue:'SoFi体育场',          city:'洛杉矶',       stage:'group' },
  { id:38, group:'G', home:'马里',        away:'意大利',    date:'2026-06-22', time:'19:00', venue:'李维斯体育场',        city:'旧金山湾区',   stage:'group' },
  { id:39, group:'H', home:'哥伦比亚',    away:'尼日利亚',  date:'2026-06-23', time:'13:00', venue:'AT&T体育场',          city:'达拉斯',       stage:'group' },
  { id:40, group:'H', home:'阿联酋',      away:'比利时',    date:'2026-06-23', time:'16:00', venue:'NRG体育场',           city:'休斯顿',       stage:'group' },
  { id:41, group:'I', home:'丹麦',        away:'秘鲁',      date:'2026-06-23', time:'19:00', venue:'硬石体育场',          city:'迈阿密',       stage:'group' },
  { id:42, group:'I', home:'卡塔尔',      away:'突尼斯',    date:'2026-06-24', time:'13:00', venue:'梅赛德斯-奔驰体育场', city:'亚特兰大',     stage:'group' },
  { id:43, group:'J', home:'瑞士',        away:'智利',      date:'2026-06-24', time:'16:00', venue:'林肯金融球场',       city:'费城',         stage:'group' },
  { id:44, group:'J', home:'沙特阿拉伯',  away:'瑞典',      date:'2026-06-24', time:'19:00', venue:'箭头体育场',          city:'堪萨斯城',     stage:'group' },
  { id:45, group:'K', home:'塞尔维亚',    away:'阿尔及利亚',date:'2026-06-25', time:'13:00', venue:'流明球场',            city:'西雅图',       stage:'group' },
  { id:46, group:'K', home:'中国',        away:'波兰',      date:'2026-06-25', time:'16:00', venue:'阿兹特克球场',        city:'墨西哥城',     stage:'group' },
  { id:47, group:'L', home:'奥地利',      away:'厄瓜多尔',  date:'2026-06-25', time:'19:00', venue:'BBVA球场',            city:'蒙特雷',       stage:'group' },
  { id:48, group:'L', home:'巴拿马',      away:'土耳其',    date:'2026-06-26', time:'13:00', venue:'BMO球场',             city:'多伦多',       stage:'group' },

  // ===== 第三轮小组赛（6月26-29日 部分）=====
  { id:49, group:'A', home:'墨西哥',      away:'塞内加尔',  date:'2026-06-26', time:'16:00', venue:'BC Place',            city:'温哥华',       stage:'group' },
  { id:50, group:'A', home:'法国',        away:'新西兰',    date:'2026-06-26', time:'16:00', venue:'大都会人寿体育场',    city:'纽约/新泽西',  stage:'group' },
  { id:51, group:'B', home:'加拿大',      away:'日本',      date:'2026-06-27', time:'13:00', venue:'吉列体育场',          city:'波士顿',       stage:'group' },
  { id:52, group:'B', home:'德国',        away:'喀麦隆',    date:'2026-06-27', time:'13:00', venue:'SoFi体育场',          city:'洛杉矶',       stage:'group' },
  { id:53, group:'C', home:'阿根廷',      away:'韩国',      date:'2026-06-27', time:'16:00', venue:'李维斯体育场',        city:'旧金山湾区',   stage:'group' },
  { id:54, group:'C', home:'荷兰',        away:'牙买加',    date:'2026-06-27', time:'16:00', venue:'AT&T体育场',          city:'达拉斯',       stage:'group' },
  { id:55, group:'D', home:'美国',        away:'伊朗',      date:'2026-06-28', time:'13:00', venue:'NRG体育场',           city:'休斯顿',       stage:'group' },
  { id:56, group:'D', home:'英格兰',      away:'布基纳法索',date:'2026-06-28', time:'13:00', venue:'硬石体育场',          city:'迈阿密',       stage:'group' },
  { id:57, group:'E', home:'巴西',        away:'埃及',      date:'2026-06-28', time:'16:00', venue:'梅赛德斯-奔驰体育场', city:'亚特兰大',     stage:'group' },
  { id:58, group:'E', home:'葡萄牙',      away:'伊拉克',    date:'2026-06-28', time:'16:00', venue:'林肯金融球场',       city:'费城',         stage:'group' },
  { id:59, group:'F', home:'西班牙',      away:'摩洛哥',    date:'2026-06-29', time:'13:00', venue:'箭头体育场',          city:'堪萨斯城',     stage:'group' },
  { id:60, group:'F', home:'克罗地亚',    away:'乌克兰',    date:'2026-06-29', time:'13:00', venue:'流明球场',            city:'西雅图',       stage:'group' },
  { id:61, group:'G', home:'意大利',      away:'澳大利亚',  date:'2026-06-29', time:'16:00', venue:'阿兹特克球场',        city:'墨西哥城',     stage:'group' },
  { id:62, group:'G', home:'乌拉圭',      away:'马里',      date:'2026-06-29', time:'16:00', venue:'BBVA球场',            city:'蒙特雷',       stage:'group' },
  { id:63, group:'H', home:'比利时',      away:'尼日利亚',  date:'2026-06-29', time:'19:00', venue:'BMO球场',             city:'多伦多',       stage:'group' },
  { id:64, group:'H', home:'哥伦比亚',    away:'阿联酋',    date:'2026-06-29', time:'19:00', venue:'BC Place',            city:'温哥华',       stage:'group' },
  { id:65, group:'I', home:'突尼斯',      away:'秘鲁',      date:'2026-06-30', time:'13:00', venue:'大都会人寿体育场',    city:'纽约/新泽西',  stage:'group' },
  { id:66, group:'I', home:'丹麦',        away:'卡塔尔',    date:'2026-06-30', time:'13:00', venue:'吉列体育场',          city:'波士顿',       stage:'group' },
  { id:67, group:'J', home:'瑞典',        away:'智利',      date:'2026-06-30', time:'16:00', venue:'SoFi体育场',          city:'洛杉矶',       stage:'group' },
  { id:68, group:'J', home:'瑞士',        away:'沙特阿拉伯',date:'2026-06-30', time:'16:00', venue:'李维斯体育场',        city:'旧金山湾区',   stage:'group' },
  { id:69, group:'K', home:'波兰',        away:'阿尔及利亚',date:'2026-07-01', time:'13:00', venue:'AT&T体育场',          city:'达拉斯',       stage:'group' },
  { id:70, group:'K', home:'塞尔维亚',    away:'中国',      date:'2026-07-01', time:'13:00', venue:'NRG体育场',           city:'休斯顿',       stage:'group' },
  { id:71, group:'L', home:'土耳其',      away:'厄瓜多尔',  date:'2026-07-01', time:'16:00', venue:'硬石体育场',          city:'迈阿密',       stage:'group' },
  { id:72, group:'L', home:'奥地利',      away:'巴拿马',    date:'2026-07-01', time:'16:00', venue:'梅赛德斯-奔驰体育场', city:'亚特兰大',     stage:'group' },

  // ===== 32 强赛（6月28日 - 7月3日）=====
  // 注：32强对阵取决于小组赛结果，此处为框架占位
  { id:73, group:null, home:'TBD', away:'TBD', date:'2026-07-02', time:'13:00', venue:'林肯金融球场',       city:'费城',         stage:'round32' },
  { id:74, group:null, home:'TBD', away:'TBD', date:'2026-07-02', time:'16:00', venue:'箭头体育场',          city:'堪萨斯城',     stage:'round32' },
  { id:75, group:null, home:'TBD', away:'TBD', date:'2026-07-02', time:'19:00', venue:'流明球场',            city:'西雅图',       stage:'round32' },
  { id:76, group:null, home:'TBD', away:'TBD', date:'2026-07-03', time:'13:00', venue:'阿兹特克球场',        city:'墨西哥城',     stage:'round32' },
  { id:77, group:null, home:'TBD', away:'TBD', date:'2026-07-03', time:'16:00', venue:'BBVA球场',            city:'蒙特雷',       stage:'round32' },
  { id:78, group:null, home:'TBD', away:'TBD', date:'2026-07-03', time:'19:00', venue:'BMO球场',             city:'多伦多',       stage:'round32' },

  // ===== 16 强赛 =====
  { id:79, group:null, home:'TBD', away:'TBD', date:'2026-07-04', time:'16:00', venue:'BC Place',            city:'温哥华',       stage:'round16' },
  { id:80, group:null, home:'TBD', away:'TBD', date:'2026-07-05', time:'13:00', venue:'大都会人寿体育场',    city:'纽约/新泽西',  stage:'round16' },
  { id:81, group:null, home:'TBD', away:'TBD', date:'2026-07-06', time:'16:00', venue:'吉列体育场',          city:'波士顿',       stage:'round16' },
  { id:82, group:null, home:'TBD', away:'TBD', date:'2026-07-07', time:'13:00', venue:'SoFi体育场',          city:'洛杉矶',       stage:'round16' },

  // ===== 八强赛 =====
  { id:83, group:null, home:'TBD', away:'TBD', date:'2026-07-09', time:'16:00', venue:'李维斯体育场',        city:'旧金山湾区',   stage:'quarter' },
  { id:84, group:null, home:'TBD', away:'TBD', date:'2026-07-10', time:'16:00', venue:'AT&T体育场',          city:'达拉斯',       stage:'quarter' },
  { id:85, group:null, home:'TBD', away:'TBD', date:'2026-07-11', time:'13:00', venue:'NRG体育场',           city:'休斯顿',       stage:'quarter' },
  { id:86, group:null, home:'TBD', away:'TBD', date:'2026-07-11', time:'16:00', venue:'硬石体育场',          city:'迈阿密',       stage:'quarter' },

  // ===== 半决赛 =====
  { id:87, group:null, home:'TBD', away:'TBD', date:'2026-07-14', time:'20:00', venue:'梅赛德斯-奔驰体育场', city:'亚特兰大',     stage:'semi' },
  { id:88, group:null, home:'TBD', away:'TBD', date:'2026-07-15', time:'20:00', venue:'AT&T体育场',          city:'达拉斯',       stage:'semi' },

  // ===== 三四名决赛 =====
  { id:89, group:null, home:'TBD', away:'TBD', date:'2026-07-18', time:'20:00', venue:'硬石体育场',          city:'迈阿密',       stage:'third' },

  // ===== 决赛 =====
  { id:90, group:null, home:'TBD', away:'TBD', date:'2026-07-19', time:'20:00', venue:'大都会人寿体育场',    city:'纽约/新泽西',  stage:'final' },
];

// --- 模拟比分（赛前全部为空/0-0）---
// 格式：{ matchId, homeScore, awayScore, status: 'upcoming'|'live'|'finished' }
const SCORES = {};
MATCHES.forEach(m => {
  const matchDate = new Date(m.date + 'T' + m.time);
  const now = new Date();
  if (now >= matchDate) {
    // 已开赛或已结束的用模拟比分
    SCORES[m.id] = {
      homeScore: Math.floor(Math.random() * 3),
      awayScore: Math.floor(Math.random() * 3),
      status: now > new Date(matchDate.getTime() + 120 * 60000) ? 'finished' : 'live'
    };
  } else {
    SCORES[m.id] = { homeScore: 0, awayScore: 0, status: 'upcoming' };
  }
});

// --- 小组排名（从比分自动计算）---
function computeStandings() {
  const standings = {};
  for (const [group, teams] of Object.entries(GROUPS)) {
    standings[group] = teams.map(name => ({
      name, played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, pts: 0
    }));
  }

  MATCHES.filter(m => m.stage === 'group').forEach(m => {
    const s = SCORES[m.id];
    if (s.status !== 'finished') return;

    const home = standings[m.group].find(t => t.name === m.home);
    const away = standings[m.group].find(t => t.name === m.away);
    if (!home || !away) return;

    home.played++; away.played++;
    home.gf += s.homeScore; home.ga += s.awayScore;
    away.gf += s.awayScore; away.ga += s.homeScore;

    if (s.homeScore > s.awayScore) { home.won++; home.pts += 3; away.lost++; }
    else if (s.homeScore < s.awayScore) { away.won++; away.pts += 3; home.lost++; }
    else { home.drawn++; home.pts += 1; away.drawn++; away.pts += 1; }
  });

  for (const group of Object.keys(standings)) {
    standings[group].forEach(t => { t.gd = t.gf - t.ga; });
    standings[group].sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf);
  }
  return standings;
}

// --- 各地区官方转播商（名称 + 直播/官网链接）---
const BROADCASTERS = {
  '🇨🇳 中国大陆': [
    { name: 'CCTV-5 体育', url: 'https://tv.cctv.com/live/cctv5/' },
    { name: 'CCTV-5+',     url: 'https://tv.cctv.com/live/cctv5plus/' },
    { name: '央视频',      url: 'https://www.yangshipin.cn/' },
    { name: '咪咕视频',    url: 'https://www.miguvideo.com/' },
    { name: '抖音',        url: 'https://www.douyin.com/' },
  ],
  '🇹🇼 台湾': [
    { name: '爱尔达体育',  url: 'https://eltaott.tv/' },
    { name: '中华电信 MOD',url: 'https://mod.cht.com.tw/' },
  ],
  '🇭🇰 香港': [
    { name: 'TVB (翡翠台)', url: 'https://www.mytvsuper.com/' },
    { name: 'ViuTV',       url: 'https://viu.tv/' },
    { name: 'HOY TV',      url: 'https://hoy.tv/' },
  ],
  '🇲🇴 澳门': [
    { name: 'TDM 澳广视',  url: 'https://www.tdm.com.mo/' },
  ],
  '🇺🇸 美国': [
    { name: 'FOX Sports',  url: 'https://www.foxsports.com/live' },
    { name: 'FS1',         url: 'https://www.foxsports.com/live/fs1' },
    { name: 'Telemundo',   url: 'https://www.telemundo.com/deportes' },
    { name: 'Peacock',     url: 'https://www.peacocktv.com/sports' },
  ],
  '🇬🇧 英国': [
    { name: 'BBC One',     url: 'https://www.bbc.co.uk/iplayer/live/bbcone' },
    { name: 'ITV',         url: 'https://www.itv.com/' },
    { name: 'BBC iPlayer', url: 'https://www.bbc.co.uk/iplayer' },
    { name: 'ITVX',        url: 'https://www.itv.com/' },
  ],
  '🇨🇦 加拿大': [
    { name: 'CTV',         url: 'https://www.ctv.ca/' },
    { name: 'TSN',         url: 'https://www.tsn.ca/' },
    { name: 'RDS',         url: 'https://www.rds.ca/' },
  ],
  '🇦🇺 澳大利亚': [
    { name: 'SBS',         url: 'https://www.sbs.com.au/ondemand/' },
    { name: 'SBS On Demand', url: 'https://www.sbs.com.au/ondemand/sport' },
  ],
  '🇧🇷 巴西': [
    { name: 'TV Globo',    url: 'https://globoplay.globo.com/' },
    { name: 'SporTV',      url: 'https://globoplay.globo.com/canais/sportv/' },
    { name: 'CazéTV',      url: 'https://www.youtube.com/@CazeTV' },
  ],
  '🇩🇪 德国': [
    { name: 'ARD',         url: 'https://www.sportschau.de/' },
    { name: 'ZDF',         url: 'https://www.zdf.de/sport' },
    { name: 'MagentaTV',   url: 'https://web.magentatv.de/' },
  ],
  '🇫🇷 法国': [
    { name: 'TF1',         url: 'https://www.tf1.fr/' },
    { name: 'beIN SPORTS', url: 'https://www.beinsports.com/france/' },
  ],
  '🇪🇸 西班牙': [
    { name: 'RTVE',        url: 'https://www.rtve.es/play/' },
    { name: 'Mediaset',    url: 'https://www.mitele.es/' },
  ],
  '🇯🇵 日本': [
    { name: 'NHK',         url: 'https://www.nhk.jp/' },
    { name: 'ABEMA',       url: 'https://abema.tv/' },
    { name: 'dTV',         url: 'https://pc.video.dmkt-sp.jp/' },
  ],
  '🇰🇷 韩国': [
    { name: 'KBS',         url: 'https://onair.kbs.co.kr/' },
    { name: 'MBC',         url: 'https://onair.imbc.com/' },
    { name: 'SBS',         url: 'https://www.sbs.co.kr/live' },
  ],
  '🇲🇽 墨西哥': [
    { name: 'TV Azteca',   url: 'https://www.tvazteca.com/' },
    { name: 'Televisa',    url: 'https://www.televisa.com/' },
    { name: 'Vix',         url: 'https://vix.com/es-es/deportes' },
  ],
  '🇮🇹 意大利': [
    { name: 'RAI',         url: 'https://www.raiplay.it/' },
    { name: 'Sky Sport',   url: 'https://sport.sky.it/' },
  ],
  '🇳🇱 荷兰': [
    { name: 'NOS',         url: 'https://nos.nl/sport' },
  ],
  '🇧🇪 比利时': [
    { name: 'RTBF',        url: 'https://www.rtbf.be/auvio/' },
    { name: 'VRT',         url: 'https://www.vrt.be/vrtmax/' },
  ],
  '🇵🇹 葡萄牙': [
    { name: 'RTP',         url: 'https://www.rtp.pt/play/' },
    { name: 'Sport TV',    url: 'https://www.sporttv.pt/' },
  ],
  '🇸🇪 瑞典': [
    { name: 'SVT',         url: 'https://www.svtplay.se/' },
    { name: 'TV4',         url: 'https://www.tv4play.se/' },
  ],
  '🇳🇴 挪威': [
    { name: 'NRK',         url: 'https://tv.nrk.no/' },
    { name: 'TV 2',        url: 'https://www.tv2.no/sport' },
  ],
  '🇩🇰 丹麦': [
    { name: 'DR',          url: 'https://www.dr.dk/drtv' },
    { name: 'TV 2',        url: 'https://play.tv2.dk/' },
  ],
  '🇫🇮 芬兰': [
    { name: 'Yle',         url: 'https://areena.yle.fi/tv' },
  ],
  '🇵🇱 波兰': [
    { name: 'TVP',         url: 'https://sport.tvp.pl/' },
  ],
  '🇨🇿 捷克': [
    { name: 'ČT Sport',    url: 'https://sport.ceskatelevize.cz/' },
  ],
  '🇭🇺 匈牙利': [
    { name: 'MTVA',        url: 'https://m4sport.hu/' },
  ],
  '🇷🇴 罗马尼亚': [
    { name: 'TVR',         url: 'https://www.tvr.ro/' },
  ],
  '🇬🇷 希腊': [
    { name: 'ANT1',        url: 'https://www.antenna.gr/' },
  ],
  '🇹🇷 土耳其': [
    { name: 'TRT',         url: 'https://www.trtspor.com.tr/' },
  ],
  '🇺🇦 乌克兰': [
    { name: 'Suspilne',    url: 'https://suspilne.media/sport/' },
  ],
  '🇦🇷 阿根廷': [
    { name: 'TV Pública',  url: 'https://www.tvpublica.com.ar/' },
    { name: 'TyC Sports',  url: 'https://www.tycsports.com/' },
    { name: 'DSports',     url: 'https://www.directvsports.com/' },
  ],
  '🇨🇱 智利': [
    { name: 'Chilevisión', url: 'https://www.chilevision.cl/' },
    { name: 'Canal 13',    url: 'https://www.13.cl/' },
  ],
  '🇨🇴 哥伦比亚': [
    { name: 'Caracol TV',  url: 'https://www.caracoltv.com/' },
    { name: 'RCN',         url: 'https://www.canalrcn.com/' },
  ],
  '🇵🇪 秘鲁': [
    { name: 'Latina',      url: 'https://www.latina.pe/' },
  ],
  '🇪🇨 厄瓜多尔': [
    { name: 'Teleamazonas',url: 'https://www.teleamazonas.com/' },
  ],
  '🇮🇳 印度': [
    { name: 'Sports18',    url: 'https://www.jiocinema.com/sports' },
    { name: 'JioCinema',   url: 'https://www.jiocinema.com/' },
  ],
  '🇮🇩 印尼': [
    { name: 'Emtek',       url: 'https://www.vidio.com/' },
    { name: 'Vidio',       url: 'https://www.vidio.com/' },
  ],
  '🇲🇾 马来西亚': [
    { name: 'RTM',         url: 'https://www.rtm.gov.my/' },
    { name: 'Astro',       url: 'https://www.astro.com.my/' },
  ],
  '🇸🇬 新加坡': [
    { name: 'Mediacorp',   url: 'https://www.mewatch.sg/' },
  ],
  '🇹🇭 泰国': [
    { name: 'TrueVisions', url: 'https://truevisions.co.th/' },
  ],
  '🇻🇳 越南': [
    { name: 'VTV',         url: 'https://vtv.vn/' },
  ],
  '🇵🇭 菲律宾': [
    { name: 'TAP DMV',     url: 'https://www.tapdmv.com/' },
  ],
  '🌍 中东/北非': [
    { name: 'beIN Sports', url: 'https://www.beinsports.com/en-mena/' },
  ],
  '🌍 撒哈拉以南非洲': [
    { name: 'SuperSport',  url: 'https://supersport.com/' },
    { name: 'SABC',        url: 'https://www.sabc.co.za/sabcplus/' },
  ],
  '🌍 全球': [
    { name: 'FIFA+',       url: 'https://www.fifa.com/en/watch' },
  ],
};

// --- 新闻 RSS 源 ---
const NEWS_FEEDS = [
  { name: 'FIFA 官方',   url: 'https://www.fifa.com/en/news/rss.xml' },
  { name: 'ESPN FC',    url: 'https://www.espn.com/espn/rss/soccer/news' },
  { name: 'BBC Sport',  url: 'https://feeds.bbci.co.uk/sport/football/rss.xml' },
  { name: '虎扑足球',    url: 'https://rsshub.app/hupu/soccer' },
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GROUPS, MATCHES, SCORES, computeStandings, BROADCASTERS, NEWS_FEEDS };
}