/* 工具雷达 · 前端逻辑 */
(function () {
  'use strict';

  var S = window.SITE || {};
  var CLIENTS = window.CLIENTS || [];
  var CATS = window.TUTORIAL_CATS || [];
  var TUTS = window.TUTORIALS || [];
  var ECO = window.ECOSYSTEM || [];
  var FLOW = window.FLOW || [];

  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  var toastTimer = null;
  function toast(msg) {
    var t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* ---------- 文案与链接 ---------- */
  if (S.name) {
    $('brand-name').textContent = S.name;
    document.title = S.name + ' · 客户端下载 / 导入教程 / 故障排查';
  }
  if (S.tagline) $('brand-tag').textContent = S.tagline;
  $('stamp').textContent = '更新于 ' + (S.updated || '—');
  $('foot-updated').textContent = S.updated || '—';
  if (S.url) $('foot-brand').textContent = S.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  if (S.links) {
    if (S.links.main) $('foot-main').href = S.links.main;
    if (S.links.free) $('foot-free').href = S.links.free;
    if (S.links.tg) $('foot-tg').href = S.links.tg;
  }

  /* ---------- 统计 ---------- */
  var PLATFORMS = ['Windows', 'macOS', 'iOS', 'Android', 'Linux', 'OpenWrt', 'tvOS'];
  $('rail-stats').innerHTML = [
    ['hot', CLIENTS.length, '官方客户端'],
    ['soon', TUTS.length, '教程条目'],
    ['free', PLATFORMS.length, '支持平台'],
    ['risk', ECO.length, '生态入口']
  ].map(function (s) {
    return '<div class="stat ' + s[0] + '"><u>' + s[1] + '</u><span>' + s[2] + '</span></div>';
  }).join('');
  $('n-clients').textContent = CLIENTS.length;
  $('n-tut').textContent = TUTS.length;
  $('n-eco').textContent = ECO.length;

  /* ---------- 内核分组 ---------- */
  function coreGroup(c) {
    var s = (c.core || '').toLowerCase();
    if (s.indexOf('mihomo') >= 0 || s.indexOf('clash') >= 0) return 'mihomo';
    if (s.indexOf('sing-box') >= 0) return 'sing-box';
    if (s.indexOf('xray') >= 0 || s.indexOf('v2ray') >= 0) return 'xray';
    if (s.indexOf('自研') >= 0) return 'native';
    return 'other';
  }
  var CORE_LABEL = { mihomo: 'Mihomo', 'sing-box': 'sing-box', xray: 'Xray', native: '自研核心', other: '其他 / 工具' };
  var PLAT_LABEL = { OpenWrt: '软路由', tvOS: 'Apple TV' };

  /* ---------- 快捷筛选 ---------- */
  var QUICK = [
    { id: 'all', label: '全部' },
    { id: 'Windows', label: 'Windows' },
    { id: 'macOS', label: 'macOS' },
    { id: 'iOS', label: 'iOS' },
    { id: 'Android', label: 'Android' },
    { id: 'Linux', label: 'Linux' },
    { id: 'OpenWrt', label: '软路由' },
    { id: 'free', label: '免费开源' },
    { id: 'newproto', label: '新协议' }
  ];

  var state = { q: '', quick: 'all', plat: 'all', core: 'all', sort: 'rec', cat: 'all' };

  function isNewProto(c) {
    return (c.protos || []).some(function (p) {
      return /Hysteria2|TUIC|Reality|AnyTLS/.test(p);
    });
  }

  /* ---------- 客户端卡片 ---------- */
  var clNodes = [];
  $('cl-box').innerHTML = '';
  CLIENTS.forEach(function (c, idx) {
    var el = document.createElement('article');
    el.className = 'dl reveal' + (c.top ? ' top' : '');
    el.setAttribute('data-idx', String(idx));
    el.setAttribute('data-plat', c.platforms.join(' '));
    el.setAttribute('data-core', coreGroup(c));
    el.setAttribute('data-free', c.free ? '1' : '0');
    el.setAttribute('data-new', isNewProto(c) ? '1' : '0');
    el.setAttribute('data-search', [
      c.name, c.tagline, c.desc, c.core, c.price, c.badge,
      (c.protos || []).join(' '), c.platforms.join(' '), c.metricSub
    ].join(' ').toLowerCase());

    var badge = c.badge ? '<span class="dl-badge">' + esc(c.badge) + '</span>' : '';
    var coreTag = c.core ? '<span class="tag">' + esc(c.core) + '</span>' : '';
    var openTag = c.open ? '<span class="tag free">开源</span>' : '';
    var protoTags = (c.protos || []).slice(0, 4).map(function (p) {
      return '<span class="tag due">' + esc(p) + '</span>';
    }).join('');
    var platTxt = c.platforms.map(function (p) { return PLAT_LABEL[p] || p; }).join(' · ');
    var tutBtn = c.tut
      ? '<a class="dl-tut" href="#' + esc(c.tut) + '" data-tut="' + esc(c.tut) + '">看教程</a>'
      : '';

    el.innerHTML =
      '<div class="dl-head">' +
        '<span class="dl-mono" aria-hidden="true">' + esc(c.mono) + '</span>' +
        '<div class="dl-title">' +
          '<h3>' + esc(c.name) + badge + '</h3>' +
          '<p class="dl-tag">' + esc(c.tagline) + '</p>' +
        '</div>' +
        '<span class="dl-price' + (c.free ? ' is-free' : ' is-paid') + '">' + esc(c.price) + '</span>' +
      '</div>' +
      '<p class="dl-desc">' + esc(c.desc) + '</p>' +
      '<div class="dl-tags">' + coreTag + openTag + protoTags + '</div>' +
      '<p class="dl-plat"><em>平台</em>' + esc(platTxt) + '</p>' +
      '<div class="dl-foot">' +
        '<div class="dl-metric"><b>' + esc(c.metric) + '</b><span>' + esc(c.metricSub) + '</span></div>' +
        '<div class="dl-acts">' +
          tutBtn +
          '<a class="btn-buy" href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer">' + esc(c.cta || '官方下载') + ' →</a>' +
        '</div>' +
      '</div>';

    clNodes.push({ el: el, c: c, idx: idx });
    $('cl-box').appendChild(el);
  });

  function matchesText(node) {
    if (!state.q) return true;
    return (node.getAttribute('data-search') || '').indexOf(state.q) >= 0;
  }
  function matchesQuickId(c, id) {
    if (id === 'all') return true;
    if (id === 'free') return !!(c.free && c.open);
    if (id === 'newproto') return isNewProto(c);
    return (c.platforms || []).indexOf(id) >= 0;
  }
  function matchesQuick(c) { return matchesQuickId(c, state.quick); }

  function applyClients() {
    var shown = [];
    clNodes.forEach(function (n) {
      var ok = matchesText(n.el) && matchesQuick(n.c);
      if (ok && state.plat !== 'all') ok = (n.c.platforms || []).indexOf(state.plat) >= 0;
      if (ok && state.core !== 'all') ok = coreGroup(n.c) === state.core;
      n.el.hidden = !ok;
      if (ok) shown.push(n);
    });
    if (state.sort === 'name') {
      shown.sort(function (a, b) { return a.c.name.localeCompare(b.c.name); });
    } else if (state.sort === 'free') {
      shown.sort(function (a, b) {
        var d = (b.c.free ? 1 : 0) - (a.c.free ? 1 : 0);
        return d !== 0 ? d : a.idx - b.idx;
      });
    } else {
      shown.sort(function (a, b) { return a.idx - b.idx; });
    }
    var box = $('cl-box');
    shown.forEach(function (n) { box.appendChild(n.el); });

    $('cl-count').textContent = '显示 ' + shown.length + ' / ' + clNodes.length + ' 款客户端' +
      (state.q ? ' · 关键词「' + state.q + '」' : '');
    $('cl-empty').hidden = shown.length > 0;
  }

  /* ---------- 平台 / 内核筛选 ---------- */
  $('quick').innerHTML = QUICK.map(function (f) {
    var n = CLIENTS.filter(function (c) { return matchesQuickId(c, f.id); }).length;
    return '<button class="chip' + (f.id === state.quick ? ' on' : '') + '" type="button" data-f="' + esc(f.id) + '">' +
      esc(f.label) + '<u>' + n + '</u></button>';
  }).join('');

  var PLAT_CHIPS = [{ id: 'all', label: '全部平台' }].concat(PLATFORMS.map(function (p) {
    return { id: p, label: PLAT_LABEL[p] || p };
  }));
  $('cl-platforms').innerHTML = PLAT_CHIPS.map(function (p) {
    var n = p.id === 'all' ? CLIENTS.length : CLIENTS.filter(function (c) { return c.platforms.indexOf(p.id) >= 0; }).length;
    return '<button class="chip' + (p.id === state.plat ? ' on' : '') + '" type="button" data-plat="' + esc(p.id) + '">' +
      esc(p.label) + '<u>' + n + '</u></button>';
  }).join('');

  var CORE_CHIPS = [{ id: 'all', label: '全部内核' }].concat(['mihomo', 'sing-box', 'xray', 'native', 'other'].map(function (k) {
    return { id: k, label: CORE_LABEL[k] };
  }));
  $('cl-cores').innerHTML = CORE_CHIPS.map(function (p) {
    var n = p.id === 'all' ? CLIENTS.length : CLIENTS.filter(function (c) { return coreGroup(c) === p.id; }).length;
    return '<button class="chip' + (p.id === state.core ? ' on' : '') + '" type="button" data-core="' + esc(p.id) + '">' +
      esc(p.label) + '<u>' + n + '</u></button>';
  }).join('');

  /* ---------- 教程 ---------- */
  var tutNodes = [];
  CATS.forEach(function (cat) {
    var items = TUTS.filter(function (t) { return t.cat === cat.id; });
    var sec = document.createElement('section');
    sec.className = 'tut-cat';
    sec.setAttribute('data-cat', cat.id);
    sec.innerHTML =
      '<div class="cat-head">' +
        '<span class="cat-idx">' + esc(cat.icon) + '</span>' +
        '<div class="cat-txt"><h3>' + esc(cat.label) + '</h3><p>' + esc(cat.note) + '</p></div>' +
        '<span class="cat-n" data-n="' + esc(cat.id) + '">' + items.length + ' 篇</span>' +
      '</div>' +
      '<div class="tut-list"></div>';

    var list = sec.querySelector('.tut-list');
    items.forEach(function (t, i) {
      var art = document.createElement('article');
      art.className = 'tut';
      art.id = t.id;
      var hay = [t.title, t.sub, t.tag, t.note].concat(t.steps.map(function (s) { return s[0] + ' ' + s[1]; }))
        .concat((t.links || []).map(function (l) { return l[0]; })).join(' ').toLowerCase();
      art.setAttribute('data-search', hay);
      art.setAttribute('data-cat', t.cat);
      art.setAttribute('data-open', '0');

      var stepsHTML = t.steps.map(function (s, si) {
        return '<li><i>' + (si + 1) + '</i><div><strong>' + esc(s[0]) + '</strong><p>' + esc(s[1]) + '</p></div></li>';
      }).join('');
      var noteHTML = t.note ? '<p class="tut-note"><span>注意</span>' + esc(t.note) + '</p>' : '';
      var linksHTML = (t.links || []).length
        ? '<div class="tut-links">' + t.links.map(function (l) {
          var href = l[1];
          var ext = /^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
          return '<a href="' + esc(href) + '"' + ext + '>' + esc(l[0]) + ' →</a>';
        }).join('') + '</div>'
        : '';

      art.innerHTML =
        '<button class="tut-head" type="button" aria-expanded="false">' +
          '<span class="tut-num">' + String(i + 1).padStart(2, '0') + '</span>' +
          '<span class="tut-title"><strong>' + esc(t.title) + '</strong><em>' + esc(t.sub) + '</em></span>' +
          '<span class="tut-meta"><span class="tag">' + esc(t.tag) + '</span><span class="tut-time">' + esc(t.mins) + '</span></span>' +
          '<span class="tut-chev" aria-hidden="true">▼</span>' +
        '</button>' +
        '<div class="tut-body">' +
          '<ol class="tut-steps">' + stepsHTML + '</ol>' +
          noteHTML + linksHTML +
        '</div>';

      list.appendChild(art);
      tutNodes.push({ el: art, t: t });
    });
    $('tut-box').appendChild(sec);
  });

  var CAT_CHIPS = [{ id: 'all', label: '全部教程' }].concat(CATS.map(function (c) { return { id: c.id, label: c.label }; }));
  $('tut-cats').innerHTML = CAT_CHIPS.map(function (c) {
    var n = c.id === 'all' ? TUTS.length : TUTS.filter(function (t) { return t.cat === c.id; }).length;
    return '<button class="chip' + (c.id === state.cat ? ' on' : '') + '" type="button" data-cat="' + esc(c.id) + '">' +
      esc(c.label) + '<u>' + n + '</u></button>';
  }).join('');

  function applyTuts() {
    var shown = 0;
    tutNodes.forEach(function (n) {
      var ok = matchesText(n.el) && (state.cat === 'all' || n.t.cat === state.cat);
      n.el.hidden = !ok;
      if (ok) shown++;
    });
    $('tut-box').querySelectorAll('.tut-cat').forEach(function (sec) {
      var catId = sec.getAttribute('data-cat');
      var count = 0;
      sec.querySelectorAll('.tut').forEach(function (a) { if (!a.hidden) count++; });
      var nNode = sec.querySelector('.cat-n');
      if (nNode) nNode.textContent = count + ' 篇';
      sec.hidden = (state.cat !== 'all' && state.cat !== catId) || count === 0;
    });
    $('tut-count').textContent = '显示 ' + shown + ' / ' + TUTS.length + ' 篇教程' +
      (state.q ? ' · 关键词「' + state.q + '」' : '');
    $('tut-empty').hidden = shown > 0;
  }

  /* ---------- 生态与流程 ---------- */
  $('flow').innerHTML = FLOW.map(function (f) {
    return '<li><i>' + esc(f.i) + '</i><div><strong>' + esc(f.h) + '</strong><span>' + esc(f.p) + '</span></div></li>';
  }).join('');

  ECO.forEach(function (e) {
    var el = document.createElement('article');
    el.className = 'eco-card' + (e.primary ? ' primary' : '');
    el.innerHTML =
      '<div class="eco-head"><span class="eco-icon" aria-hidden="true">' + esc(e.icon) + '</span>' +
        '<div><h3>' + esc(e.name) + '</h3><span class="eco-tag">' + esc(e.tagline) + '</span></div></div>' +
      '<p class="eco-desc">' + esc(e.desc) + '</p>' +
      '<ul class="eco-points">' + (e.points || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
      '<a class="btn-buy eco-btn" href="' + esc(e.url) + '" target="_blank" rel="noopener noreferrer">' + esc(e.cta) + ' →</a>';
    $('eco-box').appendChild(el);
  });

  /* ---------- 底部提示 ---------- */
  $('cl-tips').innerHTML = [
    '协议支持取决于客户端内置内核：标「全协议」的是 Mihomo / sing-box，标 VLESS / Hysteria2 的只代表该内核支持。',
    'iOS 上的 Shadowrocket、Stash、Quantumult X、Loon、Egern 为付费买断，需要美区 Apple ID；Karing、sing-box、Clash Mi 在美区免费。',
    '不认系统代理的程序（游戏、Docker、部分 IDE）要用 TUN 模式；手机端客户端本身就是 VPN 接管，不用另设。',
    '同一台设备只留一个主客户端，多个客户端同时开 TUN 会互相抢路由，表现为时快时慢或直接断网。'
  ].map(function (t, i) {
    return '<li><i>' + (i + 1) + '</i><span>' + esc(t) + '</span></li>';
  }).join('');

  /* ---------- 事件绑定 ---------- */
  $('quick').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    state.quick = b.getAttribute('data-f');
    this.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); });
    applyClients();
  });
  $('cl-platforms').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    state.plat = b.getAttribute('data-plat');
    this.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); });
    applyClients();
  });
  $('cl-cores').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    state.core = b.getAttribute('data-core');
    this.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); });
    applyClients();
  });
  $('tut-cats').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    state.cat = b.getAttribute('data-cat');
    this.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('on', c === b); });
    applyTuts();
  });
  $('cl-sorts').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    state.sort = b.getAttribute('data-sort');
    this.querySelectorAll('button').forEach(function (c) { c.classList.toggle('on', c === b); });
    applyClients();
  });

  var qTimer;
  $('q').addEventListener('input', function (e) {
    var v = e.target.value.trim().toLowerCase();
    clearTimeout(qTimer);
    qTimer = setTimeout(function () {
      state.q = v;
      applyClients();
      applyTuts();
    }, 120);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== $('q')) { e.preventDefault(); $('q').focus(); }
    if (e.key === 'Escape' && document.activeElement === $('q')) {
      $('q').value = ''; state.q = ''; applyClients(); applyTuts(); $('q').blur();
    }
  });

  /* 教程展开 / 收起 */
  $('tut-box').addEventListener('click', function (e) {
    var head = e.target.closest('.tut-head');
    if (!head) return;
    var art = head.closest('.tut');
    var open = art.getAttribute('data-open') === '1';
    art.setAttribute('data-open', open ? '0' : '1');
    head.setAttribute('aria-expanded', open ? 'false' : 'true');
  });

  /* 客户端卡片上的「看教程」：展开对应教程并滚过去 */
  document.addEventListener('click', function (e) {
    var link = e.target.closest('[data-tut]');
    if (!link) return;
    var id = link.getAttribute('data-tut');
    var target = document.getElementById(id);
    if (!target) {
      toast('这篇教程稍后补上，先在 02 使用教程里找同类步骤');
      return;
    }
    e.preventDefault();
    if (state.cat !== 'all' && target.getAttribute('data-cat') !== state.cat) {
      state.cat = 'all';
      $('tut-cats').querySelectorAll('.chip').forEach(function (c) {
        c.classList.toggle('on', c.getAttribute('data-cat') === 'all');
      });
      applyTuts();
    }
    if (state.q && target.hidden) {
      state.q = ''; $('q').value = ''; applyTuts(); applyClients();
    }
    target.setAttribute('data-open', '1');
    target.querySelector('.tut-head').setAttribute('aria-expanded', 'true');
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    target.classList.add('flash');
    setTimeout(function () { target.classList.remove('flash'); }, 1600);
  });

  /* ---------- 折叠 ---------- */
  document.querySelectorAll('.fold').forEach(function (btn) {
    var id = btn.getAttribute('data-fold');
    var sec = $(id);
    var saved = null;
    try { saved = localStorage.getItem('tr_sec_' + id); } catch (err) { }
    if (saved === '0') {
      sec.setAttribute('data-open', '0');
      btn.textContent = '展开';
      btn.setAttribute('aria-expanded', 'false');
    }
    btn.addEventListener('click', function () {
      var open = sec.getAttribute('data-open') !== '0';
      sec.setAttribute('data-open', open ? '0' : '1');
      btn.textContent = open ? '展开' : '收起';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      try { localStorage.setItem('tr_sec_' + id, open ? '0' : '1'); } catch (err) { }
    });
  });

  /* ---------- 主题 ---------- */
  var root = document.documentElement;
  function paintTheme(t) {
    root.setAttribute('data-theme', t);
    $('theme-label').textContent = t === 'light' ? '日间' : '夜间';
    var meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#f6f4ef' : '#0a0d16');
  }
  var storedTheme = null;
  try { storedTheme = localStorage.getItem('tr_theme'); } catch (err) { }
  paintTheme(storedTheme === 'light' ? 'light' : 'dark');
  $('theme-btn').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    paintTheme(next);
    try { localStorage.setItem('tr_theme', next); } catch (err) { }
  });

  /* ---------- 滚动显现 ---------- */
  var revealIO = null;
  function observeReveal() {
    var nodes = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('in'); });
      return;
    }
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px' });
    }
    nodes.forEach(function (n) { revealIO.observe(n); });
  }

  /* ---------- 导航高亮 ---------- */
  var links = [].slice.call(document.querySelectorAll('.rail-nav a'));
  if ('IntersectionObserver' in window) {
    var navIO = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-nav') === en.target.id); });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    links.forEach(function (a) {
      var el = $(a.getAttribute('data-nav'));
      if (el) navIO.observe(el);
    });
  }

  /* ---------- 首屏 ---------- */
  applyClients();
  applyTuts();
  observeReveal();
})();
