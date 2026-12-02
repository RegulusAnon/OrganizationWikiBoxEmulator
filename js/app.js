/* ==========================================================
   Organization Wikibox Emulator — aplicação (PT · EN · RU · FR · ES)
   100% estático: roda direto no GitHub Pages, sem build.
   Powered by Patheon Team
   ========================================================== */
(function () {
  'use strict';

  var STORE_CURRENT = 'wbx:current';
  var STORE_PRISTINE = 'wbx:pristine';
  var STORE_LIBRARY = 'wbx:library';
  var STORE_THEME = 'wbx:theme';
  var STORE_LANG = 'wbx:lang';
  var HTML2CANVAS_URL = 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';

  var I18N = window.WBX_I18N, LANGS = window.WBX_LANGS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };

  /* ---------------- armazenamento seguro ---------------- */
  var store = {
    get: function (k, fallback) {
      try { var v = localStorage.getItem(k); return v == null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
    },
    set: function (k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
    }
  };

  /* ---------------- idioma da interface ---------------- */
  var lang = 'pt';
  var I = I18N.pt;
  function detectLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && I18N[q]) return q;
    var saved = store.get(STORE_LANG, null);
    if (saved && I18N[saved]) return saved;
    var nav = (navigator.languages || [navigator.language || 'pt']);
    for (var i = 0; i < nav.length; i++) {
      var c = String(nav[i]).slice(0, 2).toLowerCase();
      if (I18N[c]) return c;
    }
    return 'pt';
  }
  function get(path, obj) { return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, obj || I); }

  var STATUS_ORDER = ['full', 'associate', 'candidate', 'observer', 'suspended', 'former'];
  var HEADER_SWATCHES = ['none', '#b0c4de', '#c6d7a7', '#f0d9a8', '#e6c3c3', '#d3c6e6', '#cee0f2', '#dddddd', '#ffd27f'];
  var NUMBER_LOCALES = [['pt-BR', '1.234.567,8 (pt-BR)'], ['pt-PT', '1 234 567,8 (pt-PT)'], ['en-US', '1,234,567.8 (en-US)'], ['en-GB', '1,234,567.8 (en-GB)'], ['ru-RU', '1 234 567,8 (ru-RU)'], ['fr-FR', '1 234 567,8 (fr-FR)'], ['es-ES', '1.234.567,8 (es-ES)']];

  /* ---------------- esquema do editor ---------------- */
  // [chave, tipo, extra]; rótulos vêm de I.f[chave] e ajudas de I.h[...]
  var SECTIONS = [
    { id: 'ident', open: true, fields: [['name'], ['nativeName', 'textarea'], ['abbreviation'], ['type', 'text', 'h:type'], ['headerColor', 'color']] },
    { id: 'symbols', fields: [['flag', 'image'], ['flagCaption'], ['emblem', 'image'], ['emblemCaption'], ['motto'], ['anthem'], ['map', 'image'], ['mapCaption', 'textarea']] },
    { id: 'hq', fields: [['hqLabel', 'text', 'h:hqLabel'], ['headquarters'], ['largestCity'], ['languagesOfficial', 'textarea'], ['languagesWorking', 'textarea'], ['demonym']] },
    { id: 'members', repeater: 'members', count: true, bulk: true, fields: [['membershipLabel'], ['collapseMembers', 'select', 'collapse']] },
    { id: 'leaders', repeater: 'leaders', count: true, fields: [['legislature'], ['upperHouse'], ['lowerHouse']] },
    { id: 'history', repeater: 'events', count: true, fields: [['establishedLabel', 'text', 'h:establishedLabel']] },
    { id: 'areaPop', fields: [['area', 'text', 'h:area'], ['waterPct'], ['population', 'text', 'h:population'], ['populationYear']] },
    { id: 'economy', fields: [['gdpPpp'], ['gdpPppPerCapita'], ['gdpPppYear'], ['gdpNominal'], ['gdpNominalPerCapita'], ['gdpNominalYear'], ['hdi'], ['hdiYear']] },
    { id: 'other', fields: [['currency'], ['timezone'], ['callingCode'], ['tld'], ['website']] },
    { id: 'custom', repeater: 'custom', count: true, help: 'custom' },
    { id: 'article', fields: [['lead', 'textarea-lg']] },
    { id: 'settings', fields: [['textSize', 'select', 'textSize'], ['labelLang', 'select', 'labelLang'], ['numberLocale', 'select', 'numberLocale']] }
  ];
  var SHORT = { waterPct: 1, populationYear: 1, gdpPppPerCapita: 1, gdpPppYear: 1, gdpNominalPerCapita: 1, gdpNominalYear: 1, hdi: 1, hdiYear: 1, callingCode: 1, tld: 1 };
  function selectOptions(kind) {
    if (kind === 'collapse') return [['auto', I.opt.collapseAuto], ['open', I.opt.collapseOpen], ['closed', I.opt.collapseClosed]];
    if (kind === 'textSize') return [['small', I.opt.sizeSmall], ['standard', I.opt.sizeStandard]];
    if (kind === 'labelLang') return LANGS.map(function (l) { return [l, I18N[l].name]; });
    if (kind === 'numberLocale') return NUMBER_LOCALES;
    if (kind === 'status') return STATUS_ORDER.map(function (k) { return [k, I.statusOpt[k]]; });
    return [];
  }

  var REPEATERS = {
    members: {
      cols: [['name', 'memberName'], ['flag', 'memberFlag', 'image'], ['status', 'memberStatus', 'select'], ['since', 'memberSince']],
      blank: function () { return { name: '', flag: '', status: 'full', since: '' }; }, add: 'addMember'
    },
    leaders: { cols: [['title', 'leaderTitle'], ['name', 'leaderName']], blank: function () { return { title: '', name: '' }; }, add: 'addLeader' },
    events: { cols: [['event', 'eventName'], ['date', 'eventDate']], blank: function () { return { event: '', date: '' }; }, add: 'addEvent' },
    custom: { cols: [['label', 'customLabel'], ['value', 'customValue']], blank: function () { return { label: '', value: '' }; }, add: 'addCustom' }
  };

  /* ---------------- estado ---------------- */
  var state = null;
  var pristine = null; // id do modelo carregado e ainda não editado (permite retraduzir ao trocar de idioma)

  function normalize(s) {
    var base = window.WBX_blankFor(s && I18N[s.labelLang] ? s.labelLang : lang);
    s = s && typeof s === 'object' ? s : {};
    Object.keys(base).forEach(function (k) {
      if (s[k] === undefined || s[k] === null) s[k] = base[k];
      if (Array.isArray(base[k]) && !Array.isArray(s[k])) s[k] = [];
      if (typeof base[k] === 'string' && typeof s[k] !== 'string') s[k] = String(s[k]);
    });
    Object.keys(s).forEach(function (k) { if (!(k in base)) delete s[k]; });
    if (!I18N[s.labelLang]) s.labelLang = lang;
    return s;
  }

  /* ---------------- utilidades de texto ---------------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  // Mini-wikitexto: [[link]], [[link|texto]], '''negrito''', ''itálico'', quebra de linha.
  function wiki(s) {
    var out = esc(s);
    out = out.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '<a class="wiki-link" title="$1">$2</a>');
    out = out.replace(/\[\[([^\]]+)\]\]/g, '<a class="wiki-link" title="$1">$1</a>');
    out = out.replace(/&#39;&#39;&#39;(.+?)&#39;&#39;&#39;/g, '<b>$1</b>');
    out = out.replace(/&#39;&#39;(.+?)&#39;&#39;/g, '<i>$1</i>');
    out = out.replace(/\n/g, '<br>');
    return out;
  }
  function plain(s) {
    return String(s || '').replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, '$1').replace(/'{2,3}/g, '');
  }
  function toNumber(v) {
    if (v == null) return null;
    var t = String(v).trim().replace(/[\s  _]/g, '');
    if (!t) return null;
    if (/^-?\d+$/.test(t)) return Number(t);
    if (/^-?\d+[.,]\d+$/.test(t)) return Number(t.replace(',', '.'));
    if (/^-?\d{1,3}([.,]\d{3})+$/.test(t)) return Number(t.replace(/[.,]/g, ''));
    return null;
  }
  function fmtNum(v, digits) {
    var n = toNumber(v);
    if (n === null) return wiki(v);
    try { return n.toLocaleString(state.numberLocale, { maximumFractionDigits: digits == null ? 2 : digits, minimumFractionDigits: digits === 3 ? 3 : 0 }); }
    catch (e) { return String(n); }
  }
  function safeUrl(u) {
    u = String(u || '').trim();
    if (!u) return '';
    if (/^data:image\//i.test(u) || /^https?:\/\//i.test(u) || /^(\.{0,2}\/)?[\w\-./%]+\.(png|jpe?g|gif|svg|webp)$/i.test(u)) return u;
    return '';
  }
  function linkUrl(u) {
    u = String(u || '').trim();
    if (!u) return '';
    return /^https?:\/\//i.test(u) ? u : 'https://' + u;
  }
  function hdiCategory(v, L) {
    var n = toNumber(v);
    if (n === null) return '';
    if (n >= 0.8) return L.hdiCat[0];
    if (n >= 0.7) return L.hdiCat[1];
    if (n >= 0.55) return L.hdiCat[2];
    return L.hdiCat[3];
  }
  function textColorFor(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
    if (!m) return '#202122';
    var n = parseInt(m[1], 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? '#202122' : '#ffffff';
  }

  /* ---------------- renderização do wikibox ----------------
     Reproduz a marcação/estilo de {{Infobox geopolitical organization}}
     (que usa o estilo de {{Infobox country}}: .ib-country, mergedtoprow, mergedrow…)
  ------------------------------------------------------------ */
  function buildInfobox(s, opts) {
    opts = opts || {};
    var LL = I18N[s.labelLang] || I18N.pt;
    var L = LL.ib, D = LL.defaults;
    var rows = [];
    var tr = function (cls, inner) { rows.push('<tr class="' + cls + '">' + inner + '</tr>'); };
    var th = function (html) { return '<th scope="row" class="infobox-label">' + html + '</th>'; };
    var td = function (html) { return '<td class="infobox-data">' + html + '</td>'; };
    var li = function (html) { return '<div class="ib-country-fake-li">' + html + '</div>'; };
    var row = function (label, val) { if (val) tr('mergedtoprow', th(label) + td(val)); };
    var group = function (label, headVal, subs) {
      subs = subs.filter(function (x) { return x && x[1]; });
      if (!subs.length && !headVal) return;
      tr('mergedtoprow', th(label) + td(headVal || ''));
      subs.forEach(function (x, i) {
        tr(i === subs.length - 1 ? 'mergedrow mergedbottomrow' : 'mergedrow', th(li(x[0])) + td(x[1]));
      });
    };
    var fullRow = function (html, cls) { tr('mergedtoprow', '<td colspan="2" class="infobox-full-data ' + (cls || '') + '">' + html + '</td>'); };
    var collapsible = function (title, bodyHtml, collapsed) {
      var c = collapsed && !opts.expandAll;
      return '<div class="infobox-clist' + (c ? ' collapsed' : '') + '">' +
        '<div class="infobox-clist-title"><span class="mw-collapsible-toggle">[<a class="infobox-toggle" role="button" tabindex="0" data-show="' + esc(L.show) + '" data-hide="' + esc(L.hide) + '">' +
        (c ? L.show : L.hide) + '</a>]</span>' + title + '</div>' +
        '<div class="infobox-clist-body">' + bodyHtml + '</div></div>';
    };
    var km2 = function () { return L.sqmi ? 'km<sup>2</sup>' : (L.km2 || 'km²'); };

    // título
    var hc = /^#[0-9a-f]{6}$/i.test(s.headerColor) ? s.headerColor : '';
    var aboveStyle = hc ? ' style="background:' + hc + ';color:' + textColorFor(hc) + '"' : '';
    var natives = (s.nativeName || '').split('\n').filter(function (x) { return x.trim(); });
    rows.push('<tr><th colspan="2" class="infobox-above"' + aboveStyle + '>' +
      '<div class="country-name">' + wiki(s.name || D.orgName) + '</div>' +
      natives.map(function (n) { return '<div class="ib-country-names">' + wiki(n) + '</div>'; }).join('') +
      (s.abbreviation ? '<div class="ib-country-abbr">' + wiki(s.abbreviation) + '</div>' : '') +
      '</th></tr>');

    // bandeira + emblema
    var flag = safeUrl(s.flag), emb = safeUrl(s.emblem);
    if (flag || emb) {
      var cells = '';
      if (flag) cells += '<td class="maptable-cell"><div class="ib-img"><img class="thumbborder" src="' + esc(flag) + '" alt="' + esc(plain(s.flagCaption) || D.flagCaption) + '" crossorigin="anonymous"></div>' +
        (s.flagCaption ? '<div class="ib-img-caption"><a class="wiki-link">' + wiki(s.flagCaption) + '</a></div>' : '') + '</td>';
      if (emb) cells += '<td class="maptable-cell"><div class="ib-img"><img class="ib-emblem" src="' + esc(emb) + '" alt="' + esc(plain(s.emblemCaption) || D.emblemCaption) + '" crossorigin="anonymous"></div>' +
        (s.emblemCaption ? '<div class="ib-img-caption"><a class="wiki-link">' + wiki(s.emblemCaption) + '</a></div>' : '') + '</td>';
      fullRow('<table class="maptable"><tbody><tr>' + cells + '</tr></tbody></table>');
    }
    if (s.motto) fullRow('<b>' + L.motto + ':</b>&nbsp;<div class="ib-country-motto">' + wiki(s.motto) + '</div>', 'ib-country-motto-row');
    if (s.anthem) fullRow('<b>' + L.anthem + ':</b>&nbsp;<div class="ib-country-anthem">' + wiki(s.anthem) + '</div>', 'anthem');

    // mapa
    var map = safeUrl(s.map);
    if (map) fullRow('<div class="ib-map"><img src="' + esc(map) + '" alt="' + esc(plain(s.mapCaption)) + '" crossorigin="anonymous"></div>' +
      (s.mapCaption ? '<div class="ib-country-map-caption">' + wiki(s.mapCaption) + '</div>' : ''));

    // dados gerais
    row(wiki(s.hqLabel || D.hqLabel), wiki(s.headquarters));
    row(L.largestCity, wiki(s.largestCity));
    row(L.langOfficial, wiki(s.languagesOfficial));
    row(L.langWorking, wiki(s.languagesWorking));
    row(L.type, wiki(s.type));

    // membros
    var members = (s.members || []).filter(function (m) { return m && (m.name || '').trim(); });
    if (members.length) {
      var groups = {};
      members.forEach(function (m) { var k = STATUS_ORDER.indexOf(m.status) >= 0 ? m.status : 'full'; (groups[k] = groups[k] || []).push(m); });
      var collapsed = s.collapseMembers === 'closed' || (s.collapseMembers === 'auto' && members.length > 12);
      var html = STATUS_ORDER.filter(function (k) { return groups[k]; }).map(function (k) {
        var items = groups[k];
        var list = '<ul class="infobox-plainlist">' + items.map(function (m) {
          var f = safeUrl(m.flag);
          return '<li><span class="flagicon">' + (f ? '<img class="thumbborder" src="' + esc(f) + '" alt="" crossorigin="anonymous">' : '') + '</span>' +
            wiki(m.name) + (m.since ? ' (' + wiki(m.since) + ')' : '') + '</li>';
        }).join('') + '</ul>';
        var title = L.count(k, items.length);
        return s.collapseMembers === 'open' ? '<div class="infobox-clist-plain-title">' + title + '</div>' + list : collapsible(title, list, collapsed);
      }).join('');
      row(wiki(s.membershipLabel || D.membershipLabel), html);
    }
    row(L.demonym, wiki(s.demonym));

    // liderança
    var leaders = (s.leaders || []).filter(function (l) { return (l.title || '').trim() || (l.name || '').trim(); });
    if (leaders.length) group(L.leaders, '', leaders.map(function (l) { return [wiki(l.title), wiki(l.name)]; }));
    if (s.legislature) group(L.legislature, wiki(s.legislature), [[L.upperHouse, wiki(s.upperHouse)], [L.lowerHouse, wiki(s.lowerHouse)]]);

    // história
    var events = (s.events || []).filter(function (e) { return (e.event || '').trim() || (e.date || '').trim(); });
    if (events.length) group(wiki(s.establishedLabel || D.establishedLabel), '', events.map(function (e) { return [wiki(e.event), wiki(e.date)]; }));

    // área
    var areaN = toNumber(s.area), popN = toNumber(s.population);
    if (s.area || s.waterPct) {
      var areaTxt = '';
      if (s.area) {
        areaTxt = fmtNum(s.area, 0) + (areaN !== null ? '&nbsp;' + km2() : '');
        if (L.sqmi && areaN !== null) areaTxt += ' (' + fmtNum(Math.round(areaN / 2.58999), 0) + '&nbsp;sq&nbsp;mi)';
      }
      group(L.area, '', [[L.total, areaTxt], [L.water, wiki(s.waterPct)]]);
    }

    // população
    if (s.population) {
      var densTxt = '';
      if (areaN && popN) {
        densTxt = fmtNum((popN / areaN).toFixed(1), 1) + '/' + km2();
        if (L.sqmi) densTxt += ' (' + fmtNum((popN / (areaN / 2.58999)).toFixed(1), 1) + '/sq&nbsp;mi)';
      }
      group(L.population, '', [[L.estimate(esc(s.populationYear)), fmtNum(s.population, 0)], [L.density, densTxt]]);
    }

    // PIB
    var gdpHead = function (yr) { return yr ? L.gdpEstimate(esc(yr)) : ''; };
    group(L.gdpPpp, gdpHead(s.gdpPppYear), [[L.total, wiki(s.gdpPpp)], [L.perCapita, wiki(s.gdpPppPerCapita)]]);
    group(L.gdpNominal, gdpHead(s.gdpNominalYear), [[L.total, wiki(s.gdpNominal)], [L.perCapita, wiki(s.gdpNominalPerCapita)]]);

    if (s.hdi) {
      var cat = hdiCategory(s.hdi, L);
      row(L.hdi + (s.hdiYear ? '&nbsp;<span class="nowrap">(' + esc(s.hdiYear) + ')</span>' : ''),
        fmtNum(s.hdi, 3) + (cat ? '<br><span class="ib-hdi-cat"><a class="wiki-link">' + cat + '</a></span>' : ''));
    }

    row(L.currency, wiki(s.currency));
    row(L.timezone, wiki(s.timezone));
    row(L.callingCode, wiki(s.callingCode));
    row(L.tld, wiki(s.tld));

    // personalizados: valor vazio = rótulo de grupo; os seguintes viram subitens "•"
    var custom = (s.custom || []).filter(function (c) { return (c.label || '').trim() || (c.value || '').trim(); });
    for (var i = 0; i < custom.length; i++) {
      var c = custom[i];
      if ((c.label || '').trim() && !(c.value || '').trim()) {
        var subs = [];
        while (i + 1 < custom.length && (custom[i + 1].value || '').trim()) { i++; subs.push([wiki(custom[i].label), wiki(custom[i].value)]); }
        group(wiki(c.label), '', subs);
      } else row(wiki(c.label), wiki(c.value));
    }

    if (s.website) {
      var href = linkUrl(s.website);
      tr('mergedtoprow', th(L.website) + '<td class="infobox-data url"><a class="wiki-link external" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' +
        esc(s.website.replace(/^https?:\/\//, '').replace(/\/$/, '')) + '</a></td>');
    }

    return '<table class="infobox ib-country vcard" lang="' + esc(LL.htmlLang) + '"><tbody>' + rows.join('') + '</tbody></table>';
  }

  function buildLead(s) {
    var LL = I18N[s.labelLang] || I;
    var txt = (s.lead || '').trim();
    if (!txt) txt = LL.lead({ name: s.name || LL.defaults.orgName, abbreviation: s.abbreviation, type: s.type, headquarters: s.headquarters });
    return txt.split(/\n{2,}/).map(function (p) { return '<p>' + wiki(p) + '</p>'; }).join('');
  }

  var renderQueued = false;
  function render() {
    renderQueued = false;
    var LL = I18N[state.labelLang] || I;
    $('#infoboxHost').innerHTML = buildInfobox(state);
    $('#wikiLead').innerHTML = buildLead(state);
    $('#wikiArticle').setAttribute('lang', LL.htmlLang);
    $('#wikiTitle').textContent = plain(state.name) || LL.defaults.orgName;
    $('#wikiSub').textContent = LL.ui.wikiSub;
    document.title = (plain(state.name) || 'Wikibox') + ' — Organization Wikibox Emulator';
    document.documentElement.setAttribute('data-textsize', state.textSize === 'standard' ? 'standard' : 'small');
  }
  function toggleClist(a) {
    var box = a.closest('.infobox-clist');
    if (!box) return;
    var nowCollapsed = !box.classList.contains('collapsed');
    box.classList.toggle('collapsed', nowCollapsed);
    a.textContent = nowCollapsed ? a.dataset.show : a.dataset.hide;
  }
  function scheduleRender() {
    if (!renderQueued) { renderQueued = true; requestAnimationFrame(render); }
    scheduleAutosave();
  }
  var autosaveTimer;
  function scheduleAutosave() {
    clearTimeout(autosaveTimer);
    autosaveTimer = setTimeout(function () {
      if (!store.set(STORE_CURRENT, state)) store.set(STORE_CURRENT, stripLargeImages(state).data);
      store.set(STORE_PRISTINE, pristine);
    }, 400);
  }
  function markDirty() { pristine = null; }

  /* ---------------- construção do editor ---------------- */
  function embeddedText(v) { return '(' + I.ui.embedded + ' — ' + Math.max(1, Math.ceil(v.length / 1024)) + ' KB)'; }

  function fieldHtml(f) {
    var key = f[0], type = f[1] || 'text', extra = f[2];
    var label = I.f[key] || key;
    var v = state[key] == null ? '' : state[key];
    var id = 'f_' + key;
    var help = (typeof extra === 'string' && extra.indexOf('h:') === 0) ? '<p class="help">' + I.h[extra.slice(2)] + '</p>' : '';
    if (type === 'textarea' || type === 'textarea-lg') {
      return '<label class="field"><span>' + label + '</span><textarea id="' + id + '" data-key="' + key + '" rows="' + (type === 'textarea-lg' ? 8 : 2) + '">' + esc(v) + '</textarea>' +
        (type === 'textarea-lg' ? '<p class="help">' + I.h.lead + '</p>' : '') + help + '</label>';
    }
    if (type === 'select') {
      return '<label class="field"><span>' + label + '</span><select id="' + id + '" data-key="' + key + '">' +
        selectOptions(extra).map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></label>';
    }
    if (type === 'color') {
      return '<div class="field"><span>' + label + '</span><div class="color-field"><input type="color" id="' + id + '" data-key="' + key + '" value="' + esc(v || '#b0c4de') + '">' +
        HEADER_SWATCHES.map(function (c) {
          return c === 'none'
            ? '<button type="button" class="swatch swatch-none" data-swatch="none" title="' + esc(I.ui.noneSwatch) + '">∅</button>'
            : '<button type="button" class="swatch" data-swatch="' + c + '" style="background:' + c + '" title="' + c + '"></button>';
        }).join('') + '</div></div>';
    }
    if (type === 'image') {
      return '<div class="field"><span>' + label + '</span>' + imageInput('data-key="' + key + '"', v, id) + '<p class="help">' + I.h.image + '</p></div>';
    }
    return '<label class="field"><span>' + label + '</span><input type="text" id="' + id + '" data-key="' + key + '" value="' + esc(v) + '">' + help + '</label>';
  }
  function imageInput(attrs, v, id) {
    var isData = /^data:/.test(v);
    return '<div class="img-field"><img class="img-thumb" src="' + esc(safeUrl(v)) + '" alt="">' +
      '<input type="text" ' + (id ? 'id="' + id + '" ' : '') + attrs + ' value="' + esc(isData ? embeddedText(v) : v) + '" placeholder="https://…"' + (isData ? ' data-isdata="1"' : '') + '>' +
      '<button type="button" class="icon" data-upload title="' + esc(I.ui.upload) + '">⤒</button>' +
      '<button type="button" class="icon" data-clearimg title="' + esc(I.ui.clearImg) + '">✕</button></div>';
  }

  function repeaterHtml(name) {
    var R = REPEATERS[name];
    var list = state[name] || [];
    var rowsHtml = list.map(function (item, i) {
      var cells = R.cols.map(function (c) {
        var col = c[0], lab = I.rep[c[1]], type = c[2] || 'text';
        var attrs = 'data-rep="' + name + '" data-idx="' + i + '" data-col="' + col + '" aria-label="' + esc(lab) + '"';
        var v = item[col] == null ? '' : item[col];
        if (type === 'select') {
          return '<select ' + attrs + '>' + selectOptions('status').map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>';
        }
        if (type === 'image') return imageInput(attrs, v);
        return '<input type="text" ' + attrs + ' value="' + esc(v) + '" placeholder="' + esc(lab) + '">';
      });
      var layout = name === 'members'
        ? '<div>' + cells[0] + '</div><div>' + cells[1] + '</div><div class="grid-2">' + cells[2] + cells[3] + '</div>'
        : '<div class="grid-2">' + cells.join('') + '</div>';
      return '<div class="rep-row" data-row="' + i + '">' + layout +
        '<div class="rep-actions">' +
        '<button type="button" data-move="-1" data-rep="' + name + '" data-idx="' + i + '" title="' + esc(I.ui.up) + '"' + (i === 0 ? ' disabled' : '') + '>↑</button>' +
        '<button type="button" data-move="1" data-rep="' + name + '" data-idx="' + i + '" title="' + esc(I.ui.down) + '"' + (i === list.length - 1 ? ' disabled' : '') + '>↓</button>' +
        '<button type="button" class="danger" data-remove data-rep="' + name + '" data-idx="' + i + '">' + esc(I.ui.remove) + '</button>' +
        '</div></div>';
    }).join('');
    return '<div class="rep" data-repeater="' + name + '">' + rowsHtml +
      '<button type="button" class="rep-add" data-add="' + name + '">' + esc(I.rep[R.add]) + '</button></div>';
  }

  function buildForm() {
    var openState = {};
    $$('#editorForm details.ed-section').forEach(function (d) { openState[d.dataset.sec] = d.open; });
    var html = SECTIONS.map(function (sec) {
      var isOpen = sec.id in openState ? openState[sec.id] : !!sec.open;
      var count = sec.count ? '<span class="count" data-count="' + sec.repeater + '">(' + (state[sec.repeater] || []).length + ')</span>' : '';
      var inner = '';
      if (sec.help) inner += '<p class="help">' + I.h[sec.help] + '</p>';
      if (sec.fields) {
        var fs = sec.fields, i = 0;
        while (i < fs.length) {
          if (SHORT[fs[i][0]] && fs[i + 1] && SHORT[fs[i + 1][0]]) { inner += '<div class="grid-2">' + fieldHtml(fs[i]) + fieldHtml(fs[i + 1]) + '</div>'; i += 2; }
          else { inner += fieldHtml(fs[i]); i++; }
        }
      }
      if (sec.repeater) inner += repeaterHtml(sec.repeater);
      if (sec.bulk) {
        inner += '<details class="bulk"><summary class="help" style="cursor:pointer">' + esc(I.bulk.summary) + '</summary>' +
          '<textarea id="bulkMembers" placeholder="' + esc(I.bulk.placeholder) + '"></textarea>' +
          '<button type="button" id="bulkAdd">' + esc(I.bulk.button) + '</button></details>';
      }
      return '<details class="ed-section" data-sec="' + sec.id + '"' + (isOpen ? ' open' : '') + '><summary>' + esc(I.sec[sec.id]) + count + '</summary><div class="ed-content">' + inner + '</div></details>';
    }).join('');
    $('#editorForm').innerHTML = html;
  }

  function rebuildRepeater(name) {
    var host = $('[data-repeater="' + name + '"]');
    if (!host) return buildForm();
    var tmp = document.createElement('div');
    tmp.innerHTML = repeaterHtml(name);
    host.replaceWith(tmp.firstElementChild);
    var c = $('[data-count="' + name + '"]');
    if (c) c.textContent = '(' + state[name].length + ')';
  }

  /* ---------------- eventos do editor ---------------- */
  function onInput(e) {
    var t = e.target;
    if (t.dataset.key) {
      delete t.dataset.isdata;
      state[t.dataset.key] = t.value;
      if (t.closest('.img-field')) updateThumb(t);
    } else if (t.dataset.rep) {
      var item = state[t.dataset.rep][+t.dataset.idx];
      if (!item) return;
      delete t.dataset.isdata;
      item[t.dataset.col] = t.value;
      if (t.closest('.img-field')) updateThumb(t);
    } else return;
    markDirty();
    scheduleRender();
  }
  function updateThumb(input) {
    var img = input.parentElement.querySelector('.img-thumb');
    if (img) img.src = safeUrl(input.value) || '';
  }
  function setImageValue(input, value) {
    if (input.dataset.key) state[input.dataset.key] = value;
    else if (input.dataset.rep) state[input.dataset.rep][+input.dataset.idx][input.dataset.col] = value;
    var img = input.parentElement.querySelector('.img-thumb');
    if (img) img.src = safeUrl(value) || '';
    if (/^data:/.test(value)) { input.value = embeddedText(value); input.dataset.isdata = '1'; }
    else { input.value = value; delete input.dataset.isdata; }
    markDirty();
    scheduleRender();
  }

  function onClick(e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.swatch) {
      state.headerColor = b.dataset.swatch === 'none' ? '' : b.dataset.swatch;
      if (state.headerColor) $('#f_headerColor').value = state.headerColor;
    } else if (b.dataset.add) {
      state[b.dataset.add].push(REPEATERS[b.dataset.add].blank());
      rebuildRepeater(b.dataset.add);
      var rows = $$('[data-repeater="' + b.dataset.add + '"] .rep-row');
      var last = rows[rows.length - 1];
      if (last) { var inp = last.querySelector('input'); if (inp) inp.focus(); }
    } else if (b.hasAttribute('data-remove')) {
      state[b.dataset.rep].splice(+b.dataset.idx, 1);
      rebuildRepeater(b.dataset.rep);
    } else if (b.dataset.move) {
      var arr = state[b.dataset.rep], i = +b.dataset.idx, j = i + (+b.dataset.move);
      if (j < 0 || j >= arr.length) return;
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
      rebuildRepeater(b.dataset.rep);
    } else if (b.hasAttribute('data-upload')) {
      var input = b.parentElement.querySelector('input[type="text"]');
      pickImage(function (dataUrl) { setImageValue(input, dataUrl); });
      return;
    } else if (b.hasAttribute('data-clearimg')) {
      setImageValue(b.parentElement.querySelector('input[type="text"]'), '');
      return;
    } else if (b.id === 'bulkAdd') {
      var lines = $('#bulkMembers').value.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
      var aliases = {
        pleno: 'full', membro: 'full', member: 'full', 'полноправный': 'full', plein: 'full',
        associado: 'associate', associate: 'associate', 'ассоциированный': 'associate', 'associé': 'associate', asociado: 'associate',
        observador: 'observer', observer: 'observer', 'наблюдатель': 'observer', observateur: 'observer',
        candidato: 'candidate', candidate: 'candidate', 'кандидат': 'candidate', candidat: 'candidate',
        suspenso: 'suspended', suspended: 'suspended', 'приостановлен': 'suspended', suspendu: 'suspended', suspendido: 'suspended',
        'ex-membro': 'former', former: 'former', 'бывший': 'former', ancien: 'former', antiguo: 'former', ex: 'former'
      };
      lines.forEach(function (l) {
        var p = l.split('|').map(function (x) { return x.trim(); });
        var st = (p[2] || 'full').toLowerCase();
        st = aliases[st] || (STATUS_ORDER.indexOf(st) >= 0 ? st : 'full');
        state.members.push({ name: p[0] || '', flag: p[1] || '', status: st, since: p[3] || '' });
      });
      $('#bulkMembers').value = '';
      rebuildRepeater('members');
      toast(I.msg.added(lines.length));
    } else return;
    markDirty();
    scheduleRender();
  }

  function pickImage(cb) {
    var inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = function () {
      var f = inp.files && inp.files[0];
      if (!f) return;
      if (f.size > 1.5 * 1024 * 1024) toast(I.msg.imageLarge);
      var r = new FileReader();
      r.onload = function () { cb(String(r.result)); };
      r.readAsDataURL(f);
    };
    inp.click();
  }

  /* ---------------- links compartilháveis ---------------- */
  function b64urlEncode(bytes) {
    var bin = '';
    for (var i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64urlDecode(str) {
    str = str.replace(/-/g, '+').replace(/_/g, '/');
    while (str.length % 4) str += '=';
    var bin = atob(str), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function stripLargeImages(s) {
    var copy = clone(s), removed = 0, LIMIT = 6000;
    ['flag', 'emblem', 'map'].forEach(function (k) { if (/^data:/.test(copy[k]) && copy[k].length > LIMIT) { copy[k] = ''; removed++; } });
    (copy.members || []).forEach(function (m) { if (/^data:/.test(m.flag) && m.flag.length > LIMIT) { m.flag = ''; removed++; } });
    return { data: copy, removed: removed };
  }
  function compact(s) {
    var base = window.WBX_BLANK, out = {};
    Object.keys(s).forEach(function (k) { if (JSON.stringify(s[k]) !== JSON.stringify(base[k])) out[k] = s[k]; });
    return out;
  }
  function encodeState(obj) {
    var bytes = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream === 'function') {
      var stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'));
      return new Response(stream).arrayBuffer().then(function (buf) { return 'z' + b64urlEncode(new Uint8Array(buf)); });
    }
    return Promise.resolve('j' + b64urlEncode(bytes));
  }
  function decodeState(str) {
    var kind = str.charAt(0), body = b64urlDecode(str.slice(1));
    if (kind === 'z') {
      if (typeof DecompressionStream !== 'function') return Promise.reject(new Error(I.msg.decompress));
      var stream = new Blob([body]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      return new Response(stream).text().then(JSON.parse);
    }
    return Promise.resolve(JSON.parse(new TextDecoder().decode(body)));
  }
  function pageUrl() { return location.origin + location.pathname + '?lang=' + lang; }
  function shareUrl(viewOnly) {
    var r = stripLargeImages(state);
    return encodeState(compact(r.data)).then(function (code) {
      return { url: pageUrl() + '#' + (viewOnly ? 'view&' : '') + 's=' + code, removed: r.removed };
    });
  }
  function readHash() {
    var h = location.hash.replace(/^#/, '');
    if (!h) return Promise.resolve(null);
    var params = {};
    h.split('&').forEach(function (p) { var i = p.indexOf('='); if (i < 0) params[p] = true; else params[p.slice(0, i)] = p.slice(i + 1); });
    if (params.view) document.body.classList.add('view-only', 'mode-box');
    if (params.s) return decodeState(params.s).then(function (s) { return { state: s }; }).catch(function () { toast(I.msg.shareFail); return null; });
    if (params.preset) {
      var p = window.WBX_getPreset(params.preset, lang);
      return Promise.resolve(p ? { state: p.data, preset: p.id } : null);
    }
    return Promise.resolve(null);
  }

  /* ---------------- exportações ---------------- */
  function download(name, content, mime) {
    var blob = content instanceof Blob ? content : new Blob([content], { type: mime || 'text/plain' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }
  function slug() {
    var base = (plain(state.abbreviation) || plain(state.name) || 'wikibox').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    var out;
    try { out = base.replace(/[^\p{L}\p{N}]+/gu, '-'); } catch (e) { out = base.replace(/[^a-z0-9Ѐ-ӿ]+/g, '-'); }
    return out.replace(/^-|-$/g, '') || 'wikibox';
  }

  function toWikitext(s) {
    // O nome da predefinição pode variar por wiki; os parâmetros seguem {{Infobox geopolitical organization}}.
    var lines = ['{{Infobox geopolitical organization'];
    var p = function (k, v) { if (v != null && String(v).trim() !== '') lines.push('| ' + k + ' = ' + String(v).replace(/\n/g, '<br />')); };
    var img = function (v) { return /^data:/.test(v || '') ? '' : (v || '').replace(/^.*\/(Special:FilePath|Especial:Caminho_de_ficheiro|Служебная:Путь_к_файлу|Spécial:Redirection\/file)\//i, '').split('?')[0]; };
    var LL = I18N[s.labelLang] || I18N.pt;
    p('name', s.name);
    p('native_name', s.nativeName);
    p('linking_name', plain(s.name));
    p('abbreviation', s.abbreviation);
    p('image_flag', img(s.flag));
    p('flag_caption', s.flagCaption);
    p('image_symbol', img(s.emblem));
    p('symbol_type', s.emblemCaption);
    p('motto', s.motto);
    p('anthem', s.anthem);
    p('image_map', img(s.map));
    p('map_caption', s.mapCaption);
    p('org_type', s.type);
    p('admin_center_type', s.hqLabel);
    p('admin_center', s.headquarters);
    p('largest_city', s.largestCity);
    p('languages_type', s.languagesOfficial ? LL.ib.langOfficial : '');
    p('languages', s.languagesOfficial);
    p('languages2_type', s.languagesWorking ? LL.ib.langWorking : '');
    p('languages2', s.languagesWorking);
    p('demonym', s.demonym);
    var mem = (s.members || []).filter(function (m) { return m.name; });
    if (mem.length) {
      p('membership_type', s.membershipLabel);
      p('membership', '{{collapsible list|title=' + mem.length + '|' +
        mem.map(function (m) { return m.name + (m.status && m.status !== 'full' ? " ''(" + LL.statusOpt[m.status] + ")''" : ''); }).join('|') + '}}');
    }
    (s.leaders || []).forEach(function (l, i) { p('leader_title' + (i + 1), l.title); p('leader_name' + (i + 1), l.name); });
    p('legislature', s.legislature);
    p('upper_house', s.upperHouse);
    p('lower_house', s.lowerHouse);
    if ((s.events || []).length) p('established', s.establishedLabel);
    (s.events || []).forEach(function (e, i) { p('established_event' + (i + 1), e.event); p('established_date' + (i + 1), e.date); });
    p('area_km2', toNumber(s.area) !== null ? toNumber(s.area) : s.area);
    p('percent_water', s.waterPct);
    p('population_estimate', toNumber(s.population) !== null ? toNumber(s.population) : s.population);
    p('population_estimate_year', s.populationYear);
    var a = toNumber(s.area), pop = toNumber(s.population);
    if (a && pop) p('population_density_km2', (pop / a).toFixed(1));
    p('GDP_PPP', s.gdpPpp); p('GDP_PPP_year', s.gdpPppYear); p('GDP_PPP_per_capita', s.gdpPppPerCapita);
    p('GDP_nominal', s.gdpNominal); p('GDP_nominal_year', s.gdpNominalYear); p('GDP_nominal_per_capita', s.gdpNominalPerCapita);
    p('HDI', s.hdi); p('HDI_year', s.hdiYear);
    p('currency', s.currency);
    p('time_zone', s.timezone);
    p('calling_code', s.callingCode);
    p('cctld', s.tld);
    p('url', s.website ? linkUrl(s.website) : '');
    var ci = 0;
    (s.custom || []).forEach(function (c) {
      if (!c.label && !c.value) return;
      ci++;
      p('custom' + ci + '_label', c.label);
      p('custom' + ci + '_value', c.value || '—');
    });
    lines.push('}}');
    return lines.join('\n');
  }

  function loadScript(src) {
    return new Promise(function (res, rej) {
      if (window.html2canvas) return res();
      var s = document.createElement('script');
      s.src = src; s.onload = res; s.onerror = function () { rej(new Error(src)); };
      document.head.appendChild(s);
    });
  }
  function exportPng() {
    toast(I.msg.pngWorking);
    var box = $('#infoboxHost .infobox');
    var closed = $$('#infoboxHost .infobox-clist.collapsed');
    closed.forEach(function (d) { d.classList.remove('collapsed'); });
    loadScript(HTML2CANVAS_URL).then(function () {
      return window.html2canvas(box, { scale: 2, useCORS: true, backgroundColor: getComputedStyle(box).backgroundColor, logging: false });
    }).then(function (canvas) {
      return new Promise(function (res) { canvas.toBlob(res, 'image/png'); });
    }).then(function (blob) {
      download(slug() + '-wikibox.png', blob);
      toast(I.msg.pngDone);
    }).catch(function (err) {
      toast(I.msg.pngFail(err.message));
    }).then(function () { closed.forEach(function (d) { d.classList.add('collapsed'); }); });
  }
  function exportHtml() {
    var css = '';
    try {
      $$('link[rel="stylesheet"]').forEach(function (l) {
        Array.prototype.forEach.call(l.sheet.cssRules, function (r) { if (/infobox|ib-country|maptable|flagicon|thumbborder|wiki-link|mw-collapsible|:root/.test(r.cssText)) css += r.cssText + '\n'; });
      });
    } catch (e) { /* folhas de estilo inacessíveis */ }
    var LL = I18N[state.labelLang] || I;
    var html = '<!DOCTYPE html>\n<html lang="' + LL.htmlLang + '"><head><meta charset="UTF-8"><title>' + esc(plain(state.name)) + '</title>\n<style>\nbody{font-family:sans-serif;font-size:14px;padding:1rem;color:#202122}\n' + css + '.infobox{float:none}\n</style></head><body>\n' +
      buildInfobox(state, { expandAll: true }) + '\n<!-- Organization Wikibox Emulator · Powered by Patheon Team -->\n</body></html>';
    download(slug() + '-wikibox.html', html, 'text/html');
  }

  /* ---------------- diálogo, toast, cópia ---------------- */
  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3500);
  }
  function dialog(title, bodyHtml, buttons) {
    var d = $('#dlg');
    $('#dlgTitle').textContent = title;
    $('#dlgBody').innerHTML = bodyHtml;
    $('#dlgBody').onclick = null;
    var foot = $('#dlgFoot');
    foot.innerHTML = '';
    (buttons || []).forEach(function (b) {
      var el = document.createElement('button');
      el.type = 'button'; el.textContent = b.label;
      if (b.primary) el.className = 'primary';
      el.onclick = function () { if (b.onClick() !== false) d.close(); };
      foot.appendChild(el);
    });
    if (typeof d.showModal === 'function') { if (!d.open) d.showModal(); } else d.setAttribute('open', '');
  }
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }
  function copyText(text) {
    var p = (navigator.clipboard && window.isSecureContext)
      ? navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); })
      : Promise.resolve(legacyCopy(text));
    return p.then(function (ok) {
      if (!ok) {
        dialog(I.msg.manualCopy, '<textarea readonly style="min-height:8rem" id="manualCopy">' + esc(text) + '</textarea>', []);
        var ta = $('#manualCopy'); if (ta) { ta.focus(); ta.select(); }
      }
      return ok;
    });
  }

  /* ---------------- biblioteca local ---------------- */
  function library() { return store.get(STORE_LIBRARY, {}) || {}; }
  function saveToLibrary() {
    var lib = library();
    var id = slug();
    var exists = !!lib[id];
    lib[id] = { name: plain(state.name) || I.msg.untitled, updated: new Date().toISOString(), state: state };
    if (!store.set(STORE_LIBRARY, lib)) {
      lib[id].state = stripLargeImages(state).data;
      if (!store.set(STORE_LIBRARY, lib)) return toast(I.msg.libNoSpace);
      return toast(I.msg.libStripped);
    }
    toast(exists ? I.msg.libUpdated : I.msg.libSaved);
  }
  function openLibrary() {
    var lib = library();
    var ids = Object.keys(lib).sort(function (a, b) { return (lib[b].updated || '').localeCompare(lib[a].updated || ''); });
    var body = ids.length ? '<ul class="lib-list">' + ids.map(function (id) {
      var it = lib[id], f = safeUrl(it.state && it.state.flag);
      return '<li>' + (f ? '<img src="' + esc(f) + '" alt="">' : '<span style="width:2.2rem"></span>') +
        '<span class="lib-name">' + esc(it.name) + '<small>' + new Date(it.updated).toLocaleString(I.htmlLang) + '</small></span>' +
        '<button type="button" data-lib-load="' + esc(id) + '">' + esc(I.ui.open) + '</button>' +
        '<button type="button" class="danger" data-lib-del="' + esc(id) + '">' + esc(I.ui.del) + '</button></li>';
    }).join('') + '</ul>' : '<p class="empty">' + I.msg.libEmpty + '</p>';
    dialog(I.msg.libTitle, body, []);
    $('#dlgBody').onclick = function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var l = library();
      if (b.dataset.libLoad) { loadState(l[b.dataset.libLoad].state, null); $('#dlg').close(); toast(I.msg.loaded); }
      if (b.dataset.libDel) {
        if (!b.dataset.confirm) {
          b.dataset.confirm = '1'; b.textContent = I.ui.confirm;
          setTimeout(function () { if (b.isConnected) { delete b.dataset.confirm; b.textContent = I.ui.del; } }, 3000);
          return;
        }
        delete l[b.dataset.libDel]; store.set(STORE_LIBRARY, l); openLibrary();
      }
    };
  }

  function loadState(s, presetId) {
    state = normalize(clone(s));
    pristine = presetId || null;
    buildForm();
    render();
    scheduleAutosave();
    $('#presetSelect').value = '';
  }
  function loadPreset(id) {
    var p = window.WBX_getPreset(id, lang);
    if (p) loadState(p.data, p.id);
    return p;
  }

  /* ---------------- interface estática + idioma ---------------- */
  function fillPresetSelect() {
    var sel = $('#presetSelect');
    sel.innerHTML = '<option value="">' + esc(I.ui.presets) + '</option>' +
      window.WBX_listPresets(lang).map(function (p) { return '<option value="' + p.id + '">' + esc(p.label) + '</option>'; }).join('');
    sel.title = I.ui.presetsTitle;
  }
  function applyStaticTexts() {
    document.documentElement.lang = I.htmlLang;
    var meta = $('meta[name="description"]'); if (meta) meta.setAttribute('content', I.ui.description);
    $$('[data-i18n]').forEach(function (el) { var v = get(el.dataset.i18n); if (typeof v === 'string') el.textContent = v; });
    $$('[data-i18n-title]').forEach(function (el) { var v = get(el.dataset.i18nTitle); if (typeof v === 'string') { el.title = v; el.setAttribute('aria-label', v); } });
    $$('[data-i18n-aria]').forEach(function (el) { var v = get(el.dataset.i18nAria); if (typeof v === 'string') el.setAttribute('aria-label', v); });
    $$('.lang-switch button').forEach(function (b) {
      var on = b.dataset.lang === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    fillPresetSelect();
  }
  function setLang(next, opts) {
    opts = opts || {};
    if (!I18N[next]) return;
    lang = next; I = I18N[next];
    store.set(STORE_LANG, lang);
    // atualiza ?lang= mantendo o hash
    try { history.replaceState(null, '', location.pathname + '?lang=' + lang + location.hash); } catch (e) { /* file:// */ }
    applyStaticTexts();
    if (opts.initial) return;
    if (pristine) {
      loadPreset(pristine);
    } else {
      buildForm();
      render();
      toast(I.msg.contentKept);
    }
  }

  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    store.set(STORE_THEME, t);
  }

  /* ---------------- inicialização ---------------- */
  function init() {
    var theme = store.get(STORE_THEME, null) || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(theme);

    // seletor de idioma
    var sw = $('#langSwitch');
    sw.innerHTML = LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l + '" lang="' + I18N[l].htmlLang + '" title="' + esc(I18N[l].name) + '">' + l.toUpperCase() + '</button>';
    }).join('');
    sw.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lang]');
      if (b && b.dataset.lang !== lang) setLang(b.dataset.lang);
    });
    setLang(detectLang(), { initial: true });

    $('#presetSelect').addEventListener('change', function () {
      var p = loadPreset(this.value);
      if (p) toast(I.msg.presetLoaded + p.label);
    });

    var form = $('#editorForm');
    form.addEventListener('input', onInput);
    form.addEventListener('change', onInput);
    form.addEventListener('click', onClick);
    form.addEventListener('focusin', function (e) { if (e.target.dataset && e.target.dataset.isdata) e.target.select(); });

    $('#btnNew').onclick = function () {
      loadPreset('blank');
      try { history.replaceState(null, '', location.pathname + '?lang=' + lang); } catch (e) { /* ignore */ }
      toast(I.msg.newBlank);
    };
    $('#btnSave').onclick = saveToLibrary;
    $('#btnLibrary').onclick = openLibrary;
    $('#btnTheme').onclick = function () { applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); };

    $('#btnShare').onclick = function () {
      shareUrl(false).then(function (r) {
        try { history.replaceState(null, '', r.url); } catch (e) { /* ignore */ }
        return copyText(r.url).then(function (ok) {
          if (ok) toast(I.msg.linkCopied + (r.removed ? I.msg.imagesOmitted(r.removed) : ''));
        });
      });
    };

    var menu = $('#exportMenu'), btnExp = $('#btnExport');
    btnExp.onclick = function (e) { e.stopPropagation(); menu.hidden = !menu.hidden; btnExp.setAttribute('aria-expanded', String(!menu.hidden)); };
    document.addEventListener('click', function () { menu.hidden = true; btnExp.setAttribute('aria-expanded', 'false'); });
    menu.onclick = function (e) {
      var b = e.target.closest('[data-export]');
      if (!b) return;
      var kind = b.dataset.export;
      if (kind === 'png') exportPng();
      if (kind === 'json') download(slug() + '.wikibox.json', JSON.stringify(state, null, 2), 'application/json');
      if (kind === 'html') exportHtml();
      if (kind === 'wikitext') {
        var wt = toWikitext(state);
        dialog(I.msg.wtTitle, '<p class="help" style="margin-bottom:.6rem">' + I.msg.wtHelp + '</p><textarea readonly id="wtOut">' + esc(wt) + '</textarea>', [
          { label: I.msg.downloadTxt, onClick: function () { download(slug() + '.wikitext.txt', wt); } },
          { label: I.msg.copy, primary: true, onClick: function () { copyText(wt).then(function (ok) { if (ok) toast(I.msg.wtCopied); }); } }
        ]);
      }
      if (kind === 'view') shareUrl(true).then(function (r) { window.open(r.url, '_blank', 'noopener'); });
    };

    $('#btnImport').onclick = function () { $('#importFile').click(); };
    $('#importFile').onchange = function () {
      var f = this.files && this.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try { loadState(JSON.parse(String(r.result)), null); toast(I.msg.imported); }
        catch (e) { toast(I.msg.jsonInvalid); }
      };
      r.readAsText(f);
      this.value = '';
    };

    $$('.tab').forEach(function (t) {
      t.onclick = function () {
        $$('.tab').forEach(function (x) { x.classList.toggle('active', x === t); x.setAttribute('aria-selected', String(x === t)); });
        document.body.classList.toggle('mode-box', t.dataset.mode === 'box');
      };
    });

    $('#infoboxHost').addEventListener('click', function (e) {
      var a = e.target.closest('.infobox-toggle');
      if (a) { e.preventDefault(); toggleClist(a); }
    });
    $('#infoboxHost').addEventListener('keydown', function (e) {
      var a = e.target.closest('.infobox-toggle');
      if (a && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggleClist(a); }
    });

    $('#editThis').onclick = function (e) {
      e.preventDefault();
      document.body.classList.remove('view-only', 'mode-box');
      try { history.replaceState(null, '', location.pathname + location.search + location.hash.replace(/^#view&/, '#')); } catch (err) { /* ignore */ }
    };

    readHash().then(function (fromHash) {
      if (fromHash) {
        state = normalize(fromHash.state);
        pristine = fromHash.preset || null;
      } else {
        var saved = store.get(STORE_CURRENT, null);
        if (saved) { state = normalize(saved); pristine = store.get(STORE_PRISTINE, null); }
        else { var p = window.WBX_getPreset('boreal', lang); state = p.data; pristine = 'boreal'; }
        // modelo intacto salvo em outro idioma → recarrega no idioma atual
        if (pristine && state.labelLang !== lang) { state = window.WBX_getPreset(pristine, lang).data; }
      }
      buildForm();
      render();
    });

    window.addEventListener('hashchange', function () {
      readHash().then(function (r) { if (r) loadState(r.state, r.preset || null); });
    });
  }

  // utilidades expostas para depuração no console
  window.WikiboxEmulator = {
    getState: function () { return clone(state); },
    setState: function (s) { loadState(s, null); },
    setLang: setLang,
    getLang: function () { return lang; },
    toWikitext: function () { return toWikitext(state); },
    buildInfobox: function (s) { return buildInfobox(normalize(clone(s || state))); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
