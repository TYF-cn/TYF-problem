(function () {
  'use strict';

  var MAX_LEN = 500;
  var MAX_NAME = 20;
  var SESSION_KEY = 'tyf_admin_session';
  var LANG_KEY = 'tyf_lang';
  var LS_KEY = 'tyf_problem_reports_v1';
  var LS_LOG_KEY = 'tyf_problem_logs_v1';

  var CLOUD = {
    url: 'https://izcvedjlxacmfwcmdwfu.supabase.co',
    key: 'sb_publishable_twCNbe7w1sq49OD0Y85mcA_gZp3uXya'
  };
  var BASE = String(CLOUD.url || '').replace(/\/+$/, '');

  var I18N = {
    en: {
      'brand': 'Problem Reports',
      'nav.admin': 'Admin sign in',
      'nav.back': 'Back to form',
      'submit.title': 'Report a problem',
      'submit.sub': "Describe what you were doing, what you clicked and what went wrong. Your report goes straight to the support desk and disappears from the list once it's handled.",
      'submit.project': 'Which project',
      'proj.more': 'More Japanese',
      'proj.tmpj': 'TMPJ',
      'proj.other': 'Other',
      'submit.version': 'Which version',
      'submit.versionPick': 'Pick a version',
      'submit.versionPh': 'e.g. 1.0.0-rc.1',
      'submit.verNote': 'Not on Modrinth yet, type the version by hand.',
      'submit.otherHint': 'If it is not one of the two mods, put the mod version in the box below.',
      'submit.name': 'Nickname (optional)',
      'submit.namePh': 'What should I call you',
      'submit.what': 'What happened',
      'submit.whatPh': 'For example: I hit Start and nothing happened, and the log showed a red error line...',
      'submit.send': 'Send',
      'submit.sending': 'Sending...',
      'ok.title': 'Got it',
      'ok.text': "Your report is in the queue. It will be removed from the list once it's handled.",
      'ok.no': 'Report ',
      'ok.again': 'Send another',
      'login.title': 'Admin sign in',
      'login.sub': 'Site owner only. Use the admin account to open the desk.',
      'login.email': 'Email',
      'login.pass': 'Password',
      'login.signin': 'Sign in',
      'login.signing': 'Signing in...',
      'login.note': 'Only the site owner holds an account. Anyone else sees nothing behind this page.',
      'err.empty': 'Please write something first.',
      'err.long': 'Too long. Keep it under ' + MAX_LEN + ' characters.',
      'err.send': "Couldn't send it. Check your connection and try again.",
      'err.fill': 'Fill in both fields.',
      'err.bad': 'Wrong email or password.',
      'err.signin': 'Sign in failed: ',
      'err.notAdmin': 'This account is not the site admin.',
      'badge.cloud': 'Cloud sync',
      'badge.local': 'Local only',
      'badge.server': 'Shared',
      'badge.connecting': 'Connecting',
      'admin.title': 'Admin desk ·',
      'admin.unit': 'open',
      'admin.refresh': 'Refresh',
      'admin.logout': 'Sign out',
      'admin.logRefresh': 'Refresh log',
      'admin.logDownload': 'Download log',
      'admin.empty': 'Nothing waiting to be handled',
      'admin.foot': 'Handling a report deletes it from the desk, and a deleted report never comes back.',
      'admin.logsTitle': 'Activity log',
      'admin.logEmpty': 'No handled reports yet',
      'admin.anon': 'Anonymous',
      'admin.done': 'Handled',
      'admin.doing': 'Handling...',
      'admin.toastLoad': 'Could not load the list. Hit refresh.',
      'admin.toastDone': 'Handled. Report #',
      'admin.toastDoneTail': ' removed',
      'admin.toastLogFail': 'Handled, but the log did not reach the cloud.',
      'admin.toastDelFail': 'Delete failed. Try again.',
      'admin.toastLogout': 'Signed out',
      'admin.toastRefreshFail': 'Refresh failed',
      'admin.toastLogReadFail': 'Could not read the log',
      'admin.logReport': 'Report #',
      'admin.logWhere': 'at ',
      'admin.logContent': 'Text: ',
      'admin.logAdmin': 'account ',
      'admin.version': 'v ',
      'admin.logHead': 'Problem reports · activity log (local time ',
      'admin.logHeadTail': ')',
      'admin.logExport': 'Exported: ',
      'admin.home': 'Back to site',
      'admin.verified': 'Signed in',
      'gate.check': 'Checking your sign-in…',
      'gate.denied': 'Only the site admin can open this page.',
      'login.checking': 'Checking permission…',
      'login.already': 'Already signed in, opening the desk…'
    },
    zh: {
      'brand': '问题报告',
      'nav.admin': '管理员登录',
      'nav.back': '返回提交',
      'submit.title': '提交问题报告',
      'submit.sub': '说明你当时在做什么、点了哪里、出了什么问题。报告会直接送到我这里，处理完之后它会从列表里消失。',
      'submit.project': '选择项目',
      'proj.more': 'More Japanese',
      'proj.tmpj': 'TMPJ',
      'proj.other': '其他',
      'submit.version': '模组版本',
      'submit.versionPick': '选择版本',
      'submit.versionPh': '例如 1.0.0-rc.1',
      'submit.verNote': '这个模组还没在 Modrinth 上架，手动填一下版本号。',
      'submit.otherHint': '如果不是这两个模组，最好在下面的内容里写上模组版本号。',
      'submit.name': '昵称（可不填）',
      'submit.namePh': '我该怎么称呼你',
      'submit.what': '发生了什么',
      'submit.whatPh': '例如：我点了开始按钮之后没有反应，日志里有一行红色报错……',
      'submit.send': '发送',
      'submit.sending': '发送中…',
      'ok.title': '收到了',
      'ok.text': '报告已经进队列，处理完之后会从列表里移除。',
      'ok.no': '报告 ',
      'ok.again': '再发一条',
      'login.title': '管理员登录',
      'login.sub': '仅站主可用，用管理员账号才能打开后台。',
      'login.email': '邮箱',
      'login.pass': '密码',
      'login.signin': '登录',
      'login.signing': '登录中…',
      'login.note': '只有站主有账号，其他人进不去这一页后面的内容。',
      'err.empty': '先写点内容再发。',
      'err.long': '太长了，控制在 ' + MAX_LEN + ' 字以内。',
      'err.send': '没发出去，检查一下网络再试一次。',
      'err.fill': '两个框都要填。',
      'err.bad': '邮箱或密码不对。',
      'err.signin': '登录失败：',
      'err.notAdmin': '这个账号不是管理员。',
      'badge.cloud': '云端同步',
      'badge.local': '仅本机',
      'badge.server': '共享',
      'badge.connecting': '连接中',
      'admin.title': '后台 · 待处理',
      'admin.unit': '条',
      'admin.refresh': '刷新',
      'admin.logout': '退出登录',
      'admin.logRefresh': '刷新日志',
      'admin.logDownload': '下载日志',
      'admin.empty': '暂时没有待处理的报告',
      'admin.foot': '点「已处理」会把这条报告从后台删掉，删掉之后找不回来。',
      'admin.logsTitle': '操作日志',
      'admin.logEmpty': '还没有处理记录',
      'admin.anon': '匿名',
      'admin.done': '已处理',
      'admin.doing': '处理中…',
      'admin.toastLoad': '读取失败，请点刷新重试',
      'admin.toastDone': '已处理，报告 #',
      'admin.toastDoneTail': ' 已移除',
      'admin.toastLogFail': '已处理，但日志没写进云端',
      'admin.toastDelFail': '删除失败，请重试',
      'admin.toastLogout': '已退出登录',
      'admin.toastRefreshFail': '刷新失败',
      'admin.toastLogReadFail': '日志读取失败',
      'admin.logReport': '报告 #',
      'admin.logWhere': '位置 ',
      'admin.logContent': '内容：',
      'admin.logAdmin': '账号 ',
      'admin.version': '版本 ',
      'admin.logHead': '问题报告 · 处理日志（本地时间 ',
      'admin.logHeadTail': '）',
      'admin.logExport': '导出时间：',
      'admin.home': '返回前台',
      'admin.verified': '已登录',
      'gate.check': '正在验证登录状态…',
      'gate.denied': '只有管理员能打开这一页。',
      'login.checking': '正在验证权限…',
      'login.already': '已登录，正在进入后台…'
    }
  };

  var VER_SLUG = { 'more-japanese': 'more-japanese', 'tmpj': 'tmpj' };
  var PROJ_LABEL = { 'more-japanese': 'More Japanese', 'tmpj': 'TMPJ', 'other': '其他' };

  var lang = 'en';
  try {
    var savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === 'en' || savedLang === 'zh') lang = savedLang;
  } catch (e) {}

  var state = { mode: 'local' };
  var sess = { t: '', r: '', e: 0, m: '' };
  var listeners = [];

  function T(key) {
    var dict = I18N[lang] || I18N.en;
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : I18N.en[key];
  }

  function setBadge() {
    var b = document.getElementById('modeBadge');
    var t = document.getElementById('modeText');
    if (!b || !t) return;
    if (state.mode === 'cloud') {
      b.className = 'badge cloud';
      t.textContent = T('badge.cloud');
      return;
    }
    if (state.mode === 'server') {
      b.className = 'badge server';
      t.textContent = T('badge.server');
    } else {
      b.className = 'badge local';
      t.textContent = T('badge.local');
    }
  }

  function applyLang() {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    var i;
    var nodes = document.querySelectorAll('[data-i18n]');
    for (i = 0; i < nodes.length; i++) nodes[i].textContent = T(nodes[i].getAttribute('data-i18n'));
    var phs = document.querySelectorAll('[data-i18n-ph]');
    for (i = 0; i < phs.length; i++) phs[i].setAttribute('placeholder', T(phs[i].getAttribute('data-i18n-ph')));
    var lb = document.getElementById('langBtn');
    if (lb) {
      lb.textContent = lang === 'zh' ? 'EN' : '中文';
      lb.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换到中文');
    }
    var bt = document.getElementById('brandText');
    if (bt) bt.textContent = T('brand');
    setBadge();
    for (i = 0; i < listeners.length; i++) {
      try { listeners[i](lang); } catch (e) {}
    }
  }

  function setLang(next) {
    lang = next === 'zh' ? 'zh' : 'en';
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    applyLang();
  }

  function onLang(fn) {
    if (typeof fn === 'function') listeners.push(fn);
  }

  function bindLang() {
    var lb = document.getElementById('langBtn');
    if (lb) lb.addEventListener('click', function () { setLang(lang === 'zh' ? 'en' : 'zh'); });
  }

  function toast(text) {
    var box = document.getElementById('toast');
    if (!box) return;
    box.textContent = text;
    box.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { box.classList.remove('show'); }, 2400);
  }

  function pad(n) { return String(n).padStart(4, '0'); }
  function pad2(n) { return String(n).padStart(2, '0'); }

  function fmtTime(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    function p(x) { return String(x).padStart(2, '0'); }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) +
      ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  function nameOf(n) { return (!n || n === '匿名') ? T('admin.anon') : n; }
  function projName(id) {
    if (id === 'other') return T('proj.other');
    return PROJ_LABEL[id] || T('proj.other');
  }

  function cloudReady() { return !!(CLOUD.url && CLOUD.key); }

  function api(path, opts) {
    return fetch(path, opts).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      if (r.status === 204) return null;
      return r.json();
    });
  }

  function cloudFetch(path, opts) {
    var o = opts || {};
    var headers = { 'apikey': CLOUD.key, 'Authorization': 'Bearer ' + CLOUD.key };
    if (o.body) headers['Content-Type'] = 'application/json';
    if (o.headers) { for (var k in o.headers) headers[k] = o.headers[k]; }
    return fetch(BASE + '/rest/v1/' + path, {
      method: o.method || 'GET',
      headers: headers,
      body: o.body
    }).then(function (r) {
      if (!r.ok) {
        return r.text().then(function (t) {
          throw new Error('HTTP ' + r.status + ' ' + t.slice(0, 120));
        });
      }
      if (r.status === 204) return null;
      return r.text().then(function (t) { return t ? JSON.parse(t) : null; });
    });
  }

  function authHeaders() {
    return { 'apikey': CLOUD.key, 'Content-Type': 'application/json' };
  }

  function persist() {
    var box = { t: sess.t, r: sess.r, e: sess.e, m: sess.m };
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(box)); } catch (e) {}
    try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
  }

  function saveSession(d) {
    d = d || {};
    sess.t = d.access_token || sess.t;
    sess.r = d.refresh_token || sess.r;
    if (d.expires_in) sess.e = Date.now() + d.expires_in * 1000;
    sess.m = (d.user && d.user.email) || sess.m || '';
    persist();
  }

  function loadSession() {
    var raw = null;
    try { raw = localStorage.getItem(SESSION_KEY); } catch (e) {}
    if (!raw) { try { raw = sessionStorage.getItem(SESSION_KEY); } catch (e) {} }
    if (!raw) return false;
    try {
      var o = JSON.parse(raw);
      sess.t = o.t || '';
      sess.r = o.r || '';
      sess.e = o.e || 0;
      sess.m = o.m || '';
    } catch (e) { return false; }
    return !!sess.t;
  }

  function clearSession() {
    sess = { t: '', r: '', e: 0, m: '' };
    try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
    try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
  }

  function authLogin(email, pass) {
    return fetch(BASE + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ email: email, password: pass })
    }).then(function (r) {
      return r.text().then(function (t) {
        var d = null;
        try { d = t ? JSON.parse(t) : null; } catch (e) {}
        if (!r.ok) {
          var msg = (d && (d.error_description || d.msg || d.message)) || ('HTTP ' + r.status);
          throw new Error(msg);
        }
        saveSession(d || {});
        return d;
      });
    });
  }

  function authRefresh() {
    if (!sess.r) return Promise.reject(new Error('no session'));
    return fetch(BASE + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ refresh_token: sess.r })
    }).then(function (r) {
      if (!r.ok) throw new Error('refresh failed');
      return r.json();
    }).then(function (d) {
      saveSession(d);
      return d;
    });
  }

  function authLogout() {
    var token = sess.t;
    clearSession();
    if (!token) return Promise.resolve();
    return fetch(BASE + '/auth/v1/logout', {
      method: 'POST',
      headers: { 'apikey': CLOUD.key, 'Authorization': 'Bearer ' + token }
    }).catch(function () {}).then(function () {});
  }

  function adminFetch(path, opts) {
    var o = opts || {};
    function run() {
      var headers = { 'apikey': CLOUD.key, 'Authorization': 'Bearer ' + sess.t };
      if (o.body) headers['Content-Type'] = 'application/json';
      if (o.headers) { for (var k in o.headers) headers[k] = o.headers[k]; }
      return fetch(BASE + '/rest/v1/' + path, {
        method: o.method || 'GET',
        headers: headers,
        body: o.body
      });
    }
    var warm = (sess.e && Date.now() > sess.e - 60000)
      ? authRefresh().catch(function () {})
      : Promise.resolve();
    return warm.then(run).then(function (r) {
      if (r.status === 401) return authRefresh().then(run);
      return r;
    }).then(function (r) {
      if (r.status === 401) throw new Error('SESSION_EXPIRED');
      if (!r.ok) {
        return r.text().then(function (t) {
          throw new Error('HTTP ' + r.status + ' ' + t.slice(0, 120));
        });
      }
      if (r.status === 204) return null;
      return r.text().then(function (t) { return t ? JSON.parse(t) : null; });
    });
  }

  function isAdmin() {
    return adminFetch('rpc/is_admin', { method: 'POST', body: '{}' }).then(function (v) {
      return v === true || v === 'true';
    });
  }

  function localRead() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }

  function localWrite(list) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(list)); } catch (e) {}
  }

  function staticHost() {
    var h = location.hostname;
    return /\.(github|gitlab)\.io$/.test(h) || /\.(netlify|vercel)\.app$/.test(h) || /\.pages\.dev$/.test(h);
  }

  function detectMode() {
    if (cloudReady()) {
      state.mode = 'cloud';
      setBadge();
      return Promise.resolve();
    }
    if (location.protocol === 'file:' || staticHost()) {
      state.mode = 'local';
      setBadge();
      return Promise.resolve();
    }
    return fetch('api/health', { cache: 'no-store' }).then(function (r) {
      if (r.ok) state.mode = 'server';
    }).catch(function () {}).then(function () { setBadge(); });
  }

  function createReport(name, content, project, version) {
    if (state.mode === 'cloud') {
      return cloudFetch('rpc/submit_report', {
        method: 'POST',
        body: JSON.stringify({ p_name: name, p_content: content, p_project: project, p_version: version || null })
      }).then(function (rows) { return Array.isArray(rows) ? rows[0] : rows; });
    }
    if (state.mode === 'server') {
      return api('api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, content: content, project: project })
      });
    }
    var list = localRead();
    var maxNo = list.reduce(function (m, it) { return Math.max(m, it.no || 0); }, 0);
    var item = {
      id: 'r' + Date.now() + Math.floor(Math.random() * 1000),
      no: maxNo + 1,
      project: project,
      version: version || '',
      name: name,
      content: content,
      time: new Date().toISOString()
    };
    list.push(item);
    localWrite(list);
    return Promise.resolve(item);
  }

  function deleteReport(id) {
    if (state.mode === 'cloud') {
      return adminFetch('reports?id=eq.' + encodeURIComponent(id), {
        method: 'DELETE',
        headers: { 'Prefer': 'return=minimal' }
      });
    }
    if (state.mode === 'server') {
      return api('api/reports/' + encodeURIComponent(id), { method: 'DELETE' });
    }
    localWrite(localRead().filter(function (it) { return it.id !== id; }));
    return Promise.resolve();
  }

  function loadReports() {
    if (state.mode === 'cloud') {
      return adminFetch('reports?select=id,no,project,version,name,content,time&order=time.desc');
    }
    if (state.mode === 'server') return api('api/reports');
    return Promise.resolve(localRead());
  }

  function localLogRead() {
    try {
      var raw = localStorage.getItem(LS_LOG_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }

  function localLogWrite(list) {
    try { localStorage.setItem(LS_LOG_KEY, JSON.stringify(list)); } catch (e) {}
  }

  function writeLog(it) {
    var entry = {
      action: 'handled',
      no: it.no || 0,
      project: it.project || 'other',
      version: it.version || '',
      name: it.name || '匿名',
      content: String(it.content || '').slice(0, 200),
      site: siteLabel(),
      device: deviceLabel(),
      admin: sess.m || ''
    };
    if (state.mode === 'cloud') {
      return adminFetch('report_logs', {
        method: 'POST',
        headers: { 'Prefer': 'return=representation' },
        body: JSON.stringify(entry)
      });
    }
    entry.id = 'l' + Date.now() + Math.floor(Math.random() * 1000);
    entry.time = new Date().toISOString();
    var list = localLogRead();
    list.unshift(entry);
    localLogWrite(list.slice(0, 300));
    return Promise.resolve();
  }

  function loadLogs() {
    if (state.mode === 'cloud') {
      return adminFetch('report_logs?select=id,time,action,no,project,version,name,content,site,device,admin&order=time.desc&limit=200');
    }
    return Promise.resolve(localLogRead());
  }

  function deviceLabel() {
    var ua = navigator.userAgent;
    var os = '未知系统';
    if (/Windows NT 1[01]/.test(ua)) os = 'Windows 10/11';
    else if (/Windows NT 6\.3/.test(ua)) os = 'Windows 8.1';
    else if (/Windows NT 6\.1/.test(ua)) os = 'Windows 7';
    else if (/Windows/.test(ua)) os = 'Windows';
    else if (/CrOS/.test(ua)) os = 'ChromeOS';
    else if (/Android/.test(ua)) os = 'Android';
    else if (/iPad/.test(ua)) os = 'iPadOS';
    else if (/iPhone|iPod/.test(ua)) os = 'iOS';
    else if (/Mac OS X/.test(ua)) os = 'macOS';
    else if (/Linux/.test(ua)) os = 'Linux';
    var br = '未知浏览器';
    if (/HeadlessChrome/.test(ua)) br = 'Chrome 无头';
    else if (/Edg\//.test(ua)) br = 'Edge';
    else if (/OPR\/|Opera/.test(ua)) br = 'Opera';
    else if (/SamsungBrowser/.test(ua)) br = 'Samsung Internet';
    else if (/MicroMessenger/.test(ua)) br = '微信';
    else if (/QQBrowser/.test(ua)) br = 'QQ 浏览器';
    else if (/Firefox\/|FxiOS/.test(ua)) br = 'Firefox';
    else if (/Chrome\//.test(ua)) br = 'Chrome';
    else if (/Safari\//.test(ua)) br = 'Safari';
    else if (/Python-urllib|python-requests|aiohttp|curl|Wget|Go-http-client|okhttp|PostmanRuntime/i.test(ua)) br = '脚本';
    return br + ' · ' + os;
  }

  function siteLabel() {
    return location.host + location.pathname;
  }

  function versionCacheRead(slug) {
    try {
      var raw = localStorage.getItem('tyf_ver_' + slug);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      if (!obj || !obj.t || Date.now() - obj.t > 86400000) return null;
      return Array.isArray(obj.v) ? obj.v : null;
    } catch (e) { return null; }
  }

  function versionCacheWrite(slug, list) {
    try { localStorage.setItem('tyf_ver_' + slug, JSON.stringify({ t: Date.now(), v: list })); } catch (e) {}
  }

  function loadVersions(slug) {
    var hit = versionCacheRead(slug);
    if (hit) return Promise.resolve(hit);
    return fetch('https://api.modrinth.com/v2/project/' + slug + '/version', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (list) {
        var out = [], seen = {};
        (Array.isArray(list) ? list : []).forEach(function (v) {
          var n = String(v.version_number || '').trim();
          var k = n.toLowerCase();
          if (!n || seen[k]) return;
          seen[k] = 1;
          out.push(n);
        });
        out = out.slice(0, 40);
        if (out.length) versionCacheWrite(slug, out);
        return out;
      })
      .catch(function () { return []; });
  }

  function bindSound() {
    var a = document.getElementById('uiSound');
    var fallback = null;
    function play() {
      var s = a;
      if (!s) {
        if (!fallback) fallback = new Audio('1.mp3');
        s = fallback;
      }
      try {
        s.pause();
        s.currentTime = 0;
        var p = s.play();
        if (p && p.catch) p.catch(function () {});
      } catch (e) {}
    }
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.closest && t.closest('button, input[type="submit"], input[type="button"], input[type="reset"], [role="button"]')) play();
    }, true);
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var t = e.target;
      if (t && t.closest && t.closest('button, [role="button"]')) play();
    }, true);
  }

  window.TYF = {
    MAX_LEN: MAX_LEN,
    MAX_NAME: MAX_NAME,
    CONFIG: CLOUD,
    VER_SLUG: VER_SLUG,
    T: T,
    getLang: function () { return lang; },
    setLang: setLang,
    onLang: onLang,
    applyLang: applyLang,
    bindLang: bindLang,
    bindSound: bindSound,
    toast: toast,
    pad: pad,
    pad2: pad2,
    fmtTime: fmtTime,
    nameOf: nameOf,
    projName: projName,
    detectMode: detectMode,
    setBadge: setBadge,
    cloudFetch: cloudFetch,
    createReport: createReport,
    deleteReport: deleteReport,
    loadReports: loadReports,
    writeLog: writeLog,
    loadLogs: loadLogs,
    loadVersions: loadVersions,
    deviceLabel: deviceLabel,
    siteLabel: siteLabel,
    authLogin: authLogin,
    authLogout: authLogout,
    isAdmin: isAdmin,
    loadSession: loadSession,
    clearSession: clearSession,
    getEmail: function () { return sess.m; },
    getMode: function () { return state.mode; }
  };
})();