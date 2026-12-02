/* ==========================================================
   Organization Wikibox Emulator — modelos (presets) em PT · EN · RU · FR · ES
   Todos os cenários abaixo são FICTÍCIOS, para servir de exemplo.
   Powered by Patheon Team
   ========================================================== */
(function () {
  'use strict';

  /* ---------- bandeiras simples em SVG (data URI) ---------- */
  function svg(body, w, h) {
    w = w || 30; h = h || 20;
    return 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + (w * 4) + '" height="' + (h * 4) + '">' + body + '</svg>'
    );
  }
  function hStripes(colors) {
    var h = 20 / colors.length;
    return svg(colors.map(function (c, i) { return '<rect y="' + (i * h) + '" width="30" height="' + (h + 0.05) + '" fill="' + c + '"/>'; }).join(''));
  }
  function vStripes(colors) {
    var w = 30 / colors.length;
    return svg(colors.map(function (c, i) { return '<rect x="' + (i * w) + '" width="' + (w + 0.05) + '" height="20" fill="' + c + '"/>'; }).join(''));
  }
  function cross(bg, fg) { return svg('<rect width="30" height="20" fill="' + bg + '"/><rect x="8" width="4" height="20" fill="' + fg + '"/><rect y="8" width="30" height="4" fill="' + fg + '"/>'); }
  function disc(bg, fg) { return svg('<rect width="30" height="20" fill="' + bg + '"/><circle cx="15" cy="10" r="5.5" fill="' + fg + '"/>'); }
  function triangle(colors, tri) {
    return svg('<rect width="30" height="10" fill="' + colors[0] + '"/><rect y="10" width="30" height="10" fill="' + colors[1] + '"/><polygon points="0,0 13,10 0,20" fill="' + tri + '"/>');
  }
  function star(bg, fg) {
    return svg('<rect width="30" height="20" fill="' + bg + '"/><polygon fill="' + fg + '" points="15,4 16.6,8.8 21.6,8.8 17.5,11.8 19.1,16.6 15,13.6 10.9,16.6 12.5,11.8 8.4,8.8 13.4,8.8"/>');
  }
  function ringOfStars(bg, fg, n) {
    var s = '<rect width="30" height="20" fill="' + bg + '"/>';
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2 - Math.PI / 2;
      s += '<circle cx="' + (15 + Math.cos(a) * 6).toFixed(2) + '" cy="' + (10 + Math.sin(a) * 6).toFixed(2) + '" r="0.9" fill="' + fg + '"/>';
    }
    return svg(s);
  }
  function emblem(fill, ring, letter) {
    return 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="200" height="200">' +
      '<circle cx="50" cy="50" r="46" fill="' + fill + '" stroke="' + ring + '" stroke-width="6"/>' +
      '<circle cx="50" cy="50" r="34" fill="none" stroke="' + ring + '" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      '<text x="50" y="62" font-family="Georgia,serif" font-size="34" font-weight="bold" text-anchor="middle" fill="' + ring + '">' + letter + '</text></svg>'
    );
  }
  function schematicMap(highlight, sea) {
    return 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 160" width="600" height="320">' +
      '<rect width="300" height="160" fill="' + (sea || '#cfe3f3') + '"/>' +
      '<path d="M20 40 Q40 18 80 24 Q110 30 104 58 Q96 84 70 90 Q44 92 30 74 Q14 58 20 40Z" fill="#e6e1d3" stroke="#9a9484" stroke-width="1"/>' +
      '<path d="M70 96 Q92 96 96 116 Q98 140 80 152 Q66 150 64 128 Q60 106 70 96Z" fill="#e6e1d3" stroke="#9a9484" stroke-width="1"/>' +
      '<path d="M140 30 Q170 16 210 22 Q250 26 270 44 Q284 64 262 78 Q236 88 206 84 Q176 82 158 70 Q132 52 140 30Z" fill="' + highlight + '" stroke="#6b6b6b" stroke-width="1"/>' +
      '<path d="M150 86 Q176 88 184 108 Q188 134 166 146 Q148 142 144 120 Q140 98 150 86Z" fill="#e6e1d3" stroke="#9a9484" stroke-width="1"/>' +
      '<path d="M236 104 Q262 100 276 116 Q282 132 262 138 Q240 140 232 126 Q228 112 236 104Z" fill="#e6e1d3" stroke="#9a9484" stroke-width="1"/>' +
      '</svg>'
    );
  }

  /* ---------- texto por idioma: T(pt, en, ru, fr, es) ---------- */
  function T(pt, en, ru, fr, es) { return { __i18n: true, pt: pt, en: en, ru: ru, fr: fr, es: es }; }
  // mesmo texto em todos os idiomas, exceto russo (cirílico)
  function N(latin, ru) { return T(latin, latin, ru, latin, latin); }

  function resolve(v, lang) {
    if (v && typeof v === 'object' && v.__i18n) return v[lang] != null ? v[lang] : v.pt;
    if (Array.isArray(v)) return v.map(function (x) { return resolve(x, lang); });
    if (v && typeof v === 'object') {
      var o = {};
      Object.keys(v).forEach(function (k) { o[k] = resolve(v[k], lang); });
      return o;
    }
    return v;
  }

  /* ---------- modelo vazio ---------- */
  var BLANK = {
    name: '', nativeName: '', abbreviation: '', type: '',
    headerColor: '',
    flag: '', flagCaption: '', emblem: '', emblemCaption: '',
    motto: '', anthem: '',
    map: '', mapCaption: '',
    hqLabel: '', headquarters: '', largestCity: '',
    languagesOfficial: '', languagesWorking: '', demonym: '',
    membershipLabel: '',
    members: [],
    leaders: [],
    legislature: '', upperHouse: '', lowerHouse: '',
    establishedLabel: '',
    events: [],
    area: '', waterPct: '', population: '', populationYear: '',
    gdpPpp: '', gdpPppPerCapita: '', gdpPppYear: '',
    gdpNominal: '', gdpNominalPerCapita: '', gdpNominalYear: '',
    hdi: '', hdiYear: '',
    currency: '', timezone: '', callingCode: '', tld: '', website: '',
    custom: [],
    lead: '',
    labelLang: 'pt',
    numberLocale: 'pt-BR',
    textSize: 'small',
    collapseMembers: 'auto'
  };

  // Rótulos padrão dependem do idioma
  function blankFor(lang) {
    var I = window.WBX_I18N[lang] || window.WBX_I18N.pt;
    var b = JSON.parse(JSON.stringify(BLANK));
    b.hqLabel = I.defaults.hqLabel;
    b.membershipLabel = I.defaults.membershipLabel;
    b.establishedLabel = I.defaults.establishedLabel;
    b.flagCaption = I.defaults.flagCaption;
    b.emblemCaption = I.defaults.emblemCaption;
    b.labelLang = lang;
    b.numberLocale = I.numberLocale;
    return b;
  }

  /* ======================= MODELOS ======================= */
  var DEFS = [
    {
      id: 'blank',
      label: T('Em branco', 'Blank', 'Пустая карточка', 'Vierge', 'En blanco'),
      data: {}
    },

    /* ---------- Confederação Boreal ---------- */
    {
      id: 'boreal',
      label: T('Confederação Boreal (união supranacional)', 'Boreal Confederation (supranational union)', 'Северная конфедерация (наднациональный союз)', 'Confédération boréale (union supranationale)', 'Confederación Boreal (unión supranacional)'),
      data: {
        name: T('Confederação Boreal', 'Boreal Confederation', 'Северная конфедерация', 'Confédération boréale', 'Confederación Boreal'),
        nativeName: T(
          "''Nordlig Forbund'' (nórdico boreal)\n''Union Boréale'' (francês)",
          "''Nordlig Forbund'' (Boreal Norse)\n''Union Boréale'' (French)",
          "''Nordlig Forbund'' (северонордический)\n''Union Boréale'' (французский)",
          "''Nordlig Forbund'' (nordique boréal)\n''Union Boréale'' (français)",
          "''Nordlig Forbund'' (nórdico boreal)\n''Union Boréale'' (francés)"),
        abbreviation: T('CB', 'BC', 'СК', 'CB', 'CB'),
        type: T('União política e econômica supranacional', 'Supranational political and economic union', 'Наднациональный политический и экономический союз', 'Union politique et économique supranationale', 'Unión política y económica supranacional'),
        flag: ringOfStars('#1f3f7a', '#f2c230', 9),
        emblem: emblem('#1f3f7a', '#f2c230', 'CB'),
        motto: T("''Unidos sob a aurora''", "''United under the aurora''", "''Едины под северным сиянием''", "''Unis sous l’aurore''", "''Unidos bajo la aurora''"),
        anthem: T("''Hino da Aurora''", "''Hymn of the Aurora''", "''Гимн Авроры''", "''Hymne de l’Aurore''", "''Himno de la Aurora''"),
        map: schematicMap('#3f6fb5'),
        mapCaption: T('Estados-membros da Confederação Boreal (em azul)', 'Member states of the Boreal Confederation (in blue)', 'Государства — члены Северной конфедерации (синим)', 'États membres de la Confédération boréale (en bleu)', 'Estados miembros de la Confederación Boreal (en azul)'),
        hqLabel: T('Capital administrativa', 'Administrative centre', 'Административный центр', 'Capitale administrative', 'Capital administrativa'),
        headquarters: N('[[Valmora]]', '[[Вальмора]]'),
        largestCity: N('[[Kesthaven]]', '[[Кестхейвен]]'),
        languagesOfficial: T('9 línguas oficiais', '9 official languages', '9 официальных языков', '9 langues officielles', '9 idiomas oficiales'),
        languagesWorking: T('Boreal comum, francês', 'Common Boreal, French', 'общебореальный, французский', 'boréal commun, français', 'boreal común, francés'),
        demonym: T('Boreal', 'Boreal', 'бореалец', 'Boréal', 'boreal'),
        membershipLabel: T('Membros', 'Membership', 'Члены', 'Membres', 'Miembros'),
        members: [
          { name: T('[[República de Valmora]]', '[[Republic of Valmora]]', '[[Республика Вальмора]]', '[[République de Valmora]]', '[[República de Valmora]]'), flag: hStripes(['#ffffff', '#1f3f7a', '#d23c3c']), status: 'full', since: '1961' },
          { name: T('[[Reino de Kesthaven]]', '[[Kingdom of Kesthaven]]', '[[Королевство Кестхейвен]]', '[[Royaume de Kesthaven]]', '[[Reino de Kesthaven]]'), flag: cross('#2b6cb0', '#ffffff'), status: 'full', since: '1961' },
          { name: T('[[Ilhas Thorne]]', '[[Thorne Islands]]', '[[Острова Торн]]', '[[Îles Thorne]]', '[[Islas Thorne]]'), flag: cross('#c53030', '#f6e05e'), status: 'full', since: '1961' },
          { name: N('[[Ostrávia]]', '[[Остравия]]'), flag: hStripes(['#2f855a', '#ffffff', '#2f855a']), status: 'full', since: '1974' },
          { name: N('[[Lindmark]]', '[[Линдмарк]]'), flag: vStripes(['#1a365d', '#ffffff', '#c53030']), status: 'full', since: '1974' },
          { name: T('[[Grão-Ducado de Aster]]', '[[Grand Duchy of Aster]]', '[[Великое герцогство Астер]]', '[[Grand-duché d’Aster]]', '[[Gran Ducado de Aster]]'), flag: disc('#ffffff', '#c53030'), status: 'full', since: '1988' },
          { name: N('[[Sverland]]', '[[Сверланд]]'), flag: triangle(['#2b6cb0', '#f6e05e'], '#1a202c'), status: 'full', since: '1995' },
          { name: N('[[Halvøy]]', '[[Хальвёй]]'), flag: hStripes(['#c53030', '#ffffff', '#2b6cb0']), status: 'full', since: '2004' },
          { name: N('[[Morrenfell]]', '[[Морренфелл]]'), flag: star('#2f855a', '#ffffff'), status: 'full', since: '2013' },
          { name: N('[[Eskeria]]', '[[Эскерия]]'), flag: vStripes(['#f6e05e', '#2f855a']), status: 'candidate', since: '' },
          { name: N('[[Port Talon]]', '[[Порт-Талон]]'), flag: disc('#1a365d', '#f6e05e'), status: 'observer', since: '' }
        ],
        leaders: [
          { title: T('[[Presidente do Conselho Boreal|Presidente do Conselho]]', '[[President of the Boreal Council|Council President]]', '[[Председатель Северного совета|Председатель Совета]]', '[[Président du Conseil boréal|Président du Conseil]]', '[[Presidente del Consejo Boreal|Presidente del Consejo]]'), name: N('[[Ingrid Saltvik]]', '[[Ингрид Сальтвик]]') },
          { title: T('[[Presidente da Comissão Boreal|Presidente da Comissão]]', '[[President of the Boreal Commission|Commission President]]', '[[Председатель Северной комиссии|Председатель Комиссии]]', '[[Président de la Commission boréale|Président de la Commission]]', '[[Presidente de la Comisión Boreal|Presidente de la Comisión]]'), name: N('[[Aurèle Fontanet]]', '[[Орель Фонтане]]') },
          { title: T('[[Presidente da Assembleia Boreal|Presidente da Assembleia]]', '[[President of the Boreal Assembly|Assembly President]]', '[[Председатель Северной ассамблеи|Председатель Ассамблеи]]', '[[Président de l’Assemblée boréale|Président de l’Assemblée]]', '[[Presidente de la Asamblea Boreal|Presidente de la Asamblea]]'), name: N('[[Tomas Ekholm]]', '[[Томас Экхольм]]') }
        ],
        legislature: T('[[Legislatura Boreal]]', '[[Boreal Legislature]]', '[[Северный парламент]]', '[[Parlement boréal]]', '[[Legislatura Boreal]]'),
        upperHouse: T('[[Conselho dos Estados]]', '[[Council of States]]', '[[Совет государств]]', '[[Conseil des États]]', '[[Consejo de los Estados]]'),
        lowerHouse: T('[[Assembleia Boreal]]', '[[Boreal Assembly]]', '[[Северная ассамблея]]', '[[Assemblée boréale]]', '[[Asamblea Boreal]]'),
        establishedLabel: T('Formação', 'Formation', 'Образование', 'Formation', 'Formación'),
        events: [
          { event: T('[[Tratado de Valmora]]', '[[Treaty of Valmora]]', '[[Вальморский договор]]', '[[Traité de Valmora]]', '[[Tratado de Valmora]]'), date: T('14 de março de 1961', '14 March 1961', '14 марта 1961', '14 mars 1961', '14 de marzo de 1961') },
          { event: T('[[Ato de Kesthaven]]', '[[Kesthaven Act]]', '[[Кестхейвенский акт]]', '[[Acte de Kesthaven]]', '[[Acta de Kesthaven]]'), date: T('1 de julho de 1974', '1 July 1974', '1 июля 1974', '1er juillet 1974', '1 de julio de 1974') },
          { event: T('Mercado único', 'Single market', 'Единый рынок', 'Marché unique', 'Mercado único'), date: T('1 de janeiro de 1988', '1 January 1988', '1 января 1988', '1er janvier 1988', '1 de enero de 1988') },
          { event: T('[[Tratado de Aster]]', '[[Treaty of Aster]]', '[[Астерский договор]]', '[[Traité d’Aster]]', '[[Tratado de Aster]]'), date: T('9 de maio de 2004', '9 May 2004', '9 мая 2004', '9 mai 2004', '9 de mayo de 2004') }
        ],
        area: '1842300',
        waterPct: T('6,1', '6.1', '6,1', '6,1', '6,1'),
        population: '96450000',
        populationYear: '2025',
        gdpPpp: T('Ꞩ 3,92 trilhões', 'Ꞩ3.92 trillion', 'Ꞩ 3,92 трлн', '3,92 billions Ꞩ', 'Ꞩ 3,92 billones'),
        gdpPppPerCapita: T('Ꞩ 40 640', 'Ꞩ40,640', 'Ꞩ 40 640', '40 640 Ꞩ', 'Ꞩ 40 640'),
        gdpPppYear: '2025',
        gdpNominal: T('Ꞩ 3,41 trilhões', 'Ꞩ3.41 trillion', 'Ꞩ 3,41 трлн', '3,41 billions Ꞩ', 'Ꞩ 3,41 billones'),
        gdpNominalPerCapita: T('Ꞩ 35 350', 'Ꞩ35,350', 'Ꞩ 35 350', '35 350 Ꞩ', 'Ꞩ 35 350'),
        gdpNominalYear: '2025',
        hdi: '0.931',
        hdiYear: '2024',
        currency: T('[[Krone boreal]] (Ꞩ) (BKR)', '[[Boreal krone]] (Ꞩ) (BKR)', '[[Северная крона]] (Ꞩ) (BKR)', '[[Couronne boréale]] (Ꞩ) (BKR)', '[[Corona boreal]] (Ꞩ) (BKR)'),
        timezone: N('[[UTC+0]] – [[UTC+2]]', '[[UTC+0]] – [[UTC+2]]'),
        callingCode: T('Varia por Estado', 'Varies by state', 'Зависит от государства', 'Variable selon l’État', 'Varía según el Estado'),
        tld: '.cb',
        website: 'confederacao-boreal.example',
        lead: T(
          "A '''Confederação Boreal''' ('''CB''') é uma [[união supranacional|união política e econômica supranacional]] de nove [[Estado soberano|Estados-membros]] localizados no norte do continente. Fundada pelo [[Tratado de Valmora]] em 1961, a Confederação desenvolveu um [[mercado único]], uma moeda comum — a [[krone boreal]] — e instituições legislativas próprias.\n\nSua capital administrativa é [[Valmora]], onde estão sediados o [[Conselho Boreal]] e a [[Comissão Boreal]].",
          "The '''Boreal Confederation''' ('''BC''') is a [[supranational union|supranational political and economic union]] of nine [[sovereign state|member states]] in the north of the continent. Founded by the [[Treaty of Valmora]] in 1961, the Confederation has developed a [[single market]], a common currency — the [[Boreal krone]] — and its own legislative institutions.\n\nIts administrative centre is [[Valmora]], seat of the [[Boreal Council]] and the [[Boreal Commission]].",
          "'''Се́верная конфедера́ция''' ('''СК''') — [[наднациональный союз|наднациональный политический и экономический союз]] девяти [[суверенное государство|государств-членов]] на севере континента. Основанная [[Вальморский договор|Вальморским договором]] в 1961 году, Конфедерация создала [[единый рынок]], общую валюту — [[Северная крона|северную крону]] — и собственные законодательные институты.\n\nАдминистративный центр — [[Вальмора]], где находятся [[Северный совет]] и [[Северная комиссия]].",
          "La '''Confédération boréale''' ('''CB''') est une [[union supranationale|union politique et économique supranationale]] de neuf [[État souverain|États membres]] situés dans le nord du continent. Fondée par le [[traité de Valmora]] en 1961, la Confédération a mis en place un [[marché unique]], une monnaie commune — la [[couronne boréale]] — et ses propres institutions législatives.\n\nSa capitale administrative est [[Valmora]], siège du [[Conseil boréal]] et de la [[Commission boréale]].",
          "La '''Confederación Boreal''' ('''CB''') es una [[unión supranacional|unión política y económica supranacional]] de nueve [[Estado soberano|Estados miembros]] situados en el norte del continente. Fundada por el [[Tratado de Valmora]] en 1961, la Confederación ha desarrollado un [[mercado único]], una moneda común —la [[corona boreal]]— e instituciones legislativas propias.\n\nSu capital administrativa es [[Valmora]], sede del [[Consejo Boreal]] y de la [[Comisión Boreal]].")
      }
    },

    /* ---------- Pacto de Defesa do Hemisfério Sul ---------- */
    {
      id: 'pdas',
      label: T('Pacto de Defesa do Hemisfério Sul (aliança militar)', 'Southern Hemisphere Defence Pact (military alliance)', 'Пакт обороны Южного полушария (военный союз)', 'Pacte de défense de l’hémisphère Sud (alliance militaire)', 'Pacto de Defensa del Hemisferio Sur (alianza militar)'),
      data: {
        name: T('Pacto de Defesa do Hemisfério Sul', 'Southern Hemisphere Defence Pact', 'Пакт обороны Южного полушария', 'Pacte de défense de l’hémisphère Sud', 'Pacto de Defensa del Hemisferio Sur'),
        nativeName: T(
          "''Southern Hemisphere Defence Pact'' (inglês)\n''Pacto de Defensa del Hemisferio Sur'' (espanhol)",
          "''Pacto de Defesa do Hemisfério Sul'' (Portuguese)\n''Pacto de Defensa del Hemisferio Sur'' (Spanish)",
          "''Pacto de Defesa do Hemisfério Sul'' (португальский)\n''Southern Hemisphere Defence Pact'' (английский)",
          "''Pacto de Defesa do Hemisfério Sul'' (portugais)\n''Southern Hemisphere Defence Pact'' (anglais)",
          "''Pacto de Defesa do Hemisfério Sul'' (portugués)\n''Southern Hemisphere Defence Pact'' (inglés)"),
        abbreviation: T('PDHS', 'SHDP', 'ПОЮП', 'PDHS', 'PDHS'),
        type: T('Aliança militar intergovernamental', 'Intergovernmental military alliance', 'Межправительственный военный союз', 'Alliance militaire intergouvernementale', 'Alianza militar intergubernamental'),
        flag: star('#13315c', '#ffffff'),
        emblem: emblem('#13315c', '#e2e8f0', 'Ʃ'),
        motto: N("''Mare Nostrum Australe''", "''Mare Nostrum Australe''"),
        map: schematicMap('#5f8f3e', '#d6e6f2'),
        mapCaption: T('Estados-membros (verde) — cenário fictício', 'Member states (green) — fictional scenario', 'Государства-члены (зелёным) — вымышленный сценарий', 'États membres (en vert) — scénario fictif', 'Estados miembros (en verde) — escenario ficticio'),
        hqLabel: T('Quartel-general', 'Headquarters', 'Штаб-квартира', 'Quartier général', 'Cuartel general'),
        headquarters: T('[[Porto Celeste]], [[República Austral]]', '[[Porto Celeste]], [[Austral Republic]]', '[[Порту-Селести]], [[Южная Республика]]', '[[Porto Celeste]], [[République australe]]', '[[Porto Celeste]], [[República Austral]]'),
        languagesOfficial: T('Português, espanhol, inglês', 'Portuguese, Spanish, English', 'португальский, испанский, английский', 'portugais, espagnol, anglais', 'portugués, español, inglés'),
        membershipLabel: T('Membros', 'Membership', 'Члены', 'Membres', 'Miembros'),
        members: [
          { name: T('[[República Austral]]', '[[Austral Republic]]', '[[Южная Республика]]', '[[République australe]]', '[[República Austral]]'), flag: hStripes(['#2f855a', '#f6e05e', '#2b6cb0']), status: 'full', since: '1979' },
          { name: T('[[Federação do Prata]]', '[[Plata Federation]]', '[[Федерация Ла-Платы]]', '[[Fédération de la Plata]]', '[[Federación del Plata]]'), flag: hStripes(['#90cdf4', '#ffffff', '#90cdf4']), status: 'full', since: '1979' },
          { name: T('[[União Atlântica Oriental]]', '[[East Atlantic Union]]', '[[Восточноатлантический союз]]', '[[Union atlantique orientale]]', '[[Unión Atlántica Oriental]]'), flag: triangle(['#c53030', '#1a202c'], '#f6e05e'), status: 'full', since: '1979' },
          { name: T('[[Cabo das Tormentas]]', '[[Cape of Storms]]', '[[Мыс Бурь]]', '[[Cap des Tempêtes]]', '[[Cabo de las Tormentas]]'), flag: vStripes(['#2f855a', '#f6e05e', '#c53030']), status: 'full', since: '1986' },
          { name: T('[[Arquipélago de Santa Brígida]]', '[[Saint Brigid Archipelago]]', '[[Архипелаг Святой Бригитты]]', '[[Archipel de Sainte-Brigitte]]', '[[Archipiélago de Santa Brígida]]'), flag: cross('#2b6cb0', '#ffffff'), status: 'full', since: '1999' },
          { name: T('[[Nova Tasmânia]]', '[[New Tasmania]]', '[[Новая Тасмания]]', '[[Nouvelle-Tasmanie]]', '[[Nueva Tasmania]]'), flag: star('#1a365d', '#f6e05e'), status: 'associate', since: '2011' },
          { name: T('[[Terra do Fogo Livre]]', '[[Free Tierra del Fuego]]', '[[Свободная Огненная Земля]]', '[[Terre de Feu libre]]', '[[Tierra del Fuego Libre]]'), flag: disc('#ffffff', '#2b6cb0'), status: 'observer', since: '' },
          { name: T('[[Ilhas Meridionais]]', '[[Southern Isles]]', '[[Южные острова]]', '[[Îles Méridionales]]', '[[Islas Meridionales]]'), flag: hStripes(['#1a202c', '#ffffff']), status: 'suspended', since: '2003' }
        ],
        leaders: [
          { title: T('[[Secretário-Geral do PDHS|Secretário-Geral]]', '[[Secretary General of the SHDP|Secretary General]]', '[[Генеральный секретарь ПОЮП|Генеральный секретарь]]', '[[Secrétaire général du PDHS|Secrétaire général]]', '[[Secretario general del PDHS|Secretario general]]'), name: N('[[Helena Varela Monteiro]]', '[[Элена Варела Монтейру]]') },
          { title: T('[[Comandante Supremo Aliado do Sul|Comandante Supremo]]', '[[Supreme Allied Commander South|Supreme Commander]]', '[[Верховный главнокомандующий союзными силами на Юге|Верховный главнокомандующий]]', '[[Commandant suprême allié Sud|Commandant suprême]]', '[[Comandante Supremo Aliado del Sur|Comandante supremo]]'),
            name: T('Almirante [[Rafael Orellana]]', 'Admiral [[Rafael Orellana]]', 'адмирал [[Рафаэль Орельяна]]', 'Amiral [[Rafael Orellana]]', 'Almirante [[Rafael Orellana]]') },
          { title: T('Presidente do Comitê Militar', 'Chair of the Military Committee', 'Председатель Военного комитета', 'Président du Comité militaire', 'Presidente del Comité Militar'),
            name: T('General [[Thabo Mokoena-Reis]]', 'General [[Thabo Mokoena-Reis]]', 'генерал [[Табо Мокоэна-Рейс]]', 'Général [[Thabo Mokoena-Reis]]', 'General [[Thabo Mokoena-Reis]]') }
        ],
        legislature: T('[[Conselho do Atlântico Sul]]', '[[South Atlantic Council]]', '[[Южноатлантический совет]]', '[[Conseil de l’Atlantique Sud]]', '[[Consejo del Atlántico Sur]]'),
        establishedLabel: T('Fundação', 'Establishment', 'Основание', 'Fondation', 'Fundación'),
        events: [
          { event: T('[[Tratado de Porto Celeste]] assinado', '[[Treaty of Porto Celeste]] signed', 'Подписан [[Договор Порту-Селести]]', 'Signature du [[traité de Porto Celeste]]', 'Firma del [[Tratado de Porto Celeste]]'), date: T('22 de abril de 1979', '22 April 1979', '22 апреля 1979', '22 avril 1979', '22 de abril de 1979') },
          { event: T('Entrada em vigor', 'Entry into force', 'Вступление в силу', 'Entrée en vigueur', 'Entrada en vigor'), date: T('1 de setembro de 1979', '1 September 1979', '1 сентября 1979', '1er septembre 1979', '1 de septiembre de 1979') },
          { event: T('Primeira expansão', 'First enlargement', 'Первое расширение', 'Premier élargissement', 'Primera ampliación'), date: '1986' },
          { event: T('[[Declaração de Santa Brígida]]', '[[Saint Brigid Declaration]]', '[[Декларация Святой Бригитты]]', '[[Déclaration de Sainte-Brigitte]]', '[[Declaración de Santa Brígida]]'), date: '1999' }
        ],
        population: '412000000',
        populationYear: '2025',
        custom: [
          { label: T('Forças armadas', 'Armed forces', 'Вооружённые силы', 'Forces armées', 'Fuerzas armadas'), value: '' },
          { label: T('Efetivo ativo', 'Active personnel', 'Личный состав', 'Effectifs actifs', 'Efectivos activos'), value: T('≈ 1,1 milhão', '≈ 1.1 million', '≈ 1,1 млн', '≈ 1,1 million', '≈ 1,1 millones') },
          { label: T('Orçamento militar combinado', 'Combined military budget', 'Совокупный военный бюджет', 'Budget militaire cumulé', 'Presupuesto militar combinado'), value: T('US$ 128 bilhões (2025)', 'US$128 billion (2025)', '128 млрд долл. США (2025)', '128 milliards $ US (2025)', 'US$ 128 000 millones (2025)') },
          { label: T('Frota naval', 'Naval fleet', 'Военно-морской флот', 'Flotte navale', 'Flota naval'), value: T('214 navios', '214 ships', '214 кораблей', '214 navires', '214 buques') }
        ],
        website: 'pdhs.example',
        lead: T(
          "O '''Pacto de Defesa do Hemisfério Sul''' ('''PDHS''') é uma [[aliança militar]] [[intergovernamental]] entre Estados do [[Atlântico Sul]], estabelecida pelo [[Tratado de Porto Celeste]] em 1979. A aliança se baseia no princípio de [[defesa coletiva]], segundo o qual um ataque contra um membro é considerado um ataque contra todos.\n\nO quartel-general da organização fica em [[Porto Celeste]].",
          "The '''Southern Hemisphere Defence Pact''' ('''SHDP''') is an [[intergovernmental]] [[military alliance]] between states of the [[South Atlantic]], established by the [[Treaty of Porto Celeste]] in 1979. The alliance is based on the principle of [[collective defence]], whereby an attack on one member is considered an attack on all.\n\nThe organization is headquartered in [[Porto Celeste]].",
          "'''Пакт обороны Южного полушария''' ('''ПОЮП''') — [[межправительственная организация|межправительственный]] [[военный союз]] государств [[Южная Атлантика|Южной Атлантики]], созданный [[Договор Порту-Селести|Договором Порту-Селести]] в 1979 году. В основе союза лежит принцип [[коллективная оборона|коллективной обороны]]: нападение на одного члена считается нападением на всех.\n\nШтаб-квартира организации находится в [[Порту-Селести]].",
          "Le '''Pacte de défense de l’hémisphère Sud''' ('''PDHS''') est une [[alliance militaire]] [[intergouvernementale]] entre des États de l’[[Atlantique Sud]], créée par le [[traité de Porto Celeste]] en 1979. L’alliance repose sur le principe de [[défense collective]], selon lequel une attaque contre un membre est considérée comme une attaque contre tous.\n\nLe quartier général de l’organisation se trouve à [[Porto Celeste]].",
          "El '''Pacto de Defensa del Hemisferio Sur''' ('''PDHS''') es una [[alianza militar]] [[intergubernamental]] entre Estados del [[Atlántico Sur]], establecida por el [[Tratado de Porto Celeste]] en 1979. La alianza se basa en el principio de [[defensa colectiva]], según el cual un ataque contra un miembro se considera un ataque contra todos.\n\nEl cuartel general de la organización se encuentra en [[Porto Celeste]].")
      }
    },

    /* ---------- Liga Hanseática do Mar Interior ---------- */
    {
      id: 'ohc',
      label: T('Liga Hanseática do Mar Interior (bloco econômico)', 'Hanseatic League of the Inner Sea (economic bloc)', 'Ганзейский союз Внутреннего моря (экономический блок)', 'Ligue hanséatique de la mer Intérieure (bloc économique)', 'Liga Hanseática del Mar Interior (bloque económico)'),
      data: {
        name: T('Liga Hanseática do Mar Interior', 'Hanseatic League of the Inner Sea', 'Ганзейский союз Внутреннего моря', 'Ligue hanséatique de la mer Intérieure', 'Liga Hanseática del Mar Interior'),
        abbreviation: T('LHMI', 'HLIS', 'ГСВМ', 'LHMI', 'LHMI'),
        type: T('Bloco econômico e união aduaneira', 'Economic bloc and customs union', 'Экономический блок и таможенный союз', 'Bloc économique et union douanière', 'Bloque económico y unión aduanera'),
        flag: hStripes(['#8b1e1e', '#ffffff', '#8b1e1e']),
        emblem: emblem('#ffffff', '#8b1e1e', 'H'),
        emblemCaption: T('Selo', 'Seal', 'Печать', 'Sceau', 'Sello'),
        motto: N("''Mercator et civis''", "''Mercator et civis''"),
        map: schematicMap('#c99a3c'),
        mapCaption: T('Cidades e Estados da Liga', 'Cities and states of the League', 'Города и государства союза', 'Villes et États de la Ligue', 'Ciudades y Estados de la Liga'),
        hqLabel: T('Secretariado', 'Secretariat', 'Секретариат', 'Secrétariat', 'Secretaría'),
        headquarters: N('[[Lübrecht]]', '[[Любрехт]]'),
        languagesOfficial: T('Hanseático', 'Hanseatic', 'ганзейский', 'hanséatique', 'hanseático'),
        languagesWorking: T('Hanseático, latim comercial', 'Hanseatic, commercial Latin', 'ганзейский, торговая латынь', 'hanséatique, latin commercial', 'hanseático, latín comercial'),
        membershipLabel: T('Membros', 'Membership', 'Члены', 'Membres', 'Miembros'),
        members: [
          { name: N('[[Lübrecht]]', '[[Любрехт]]'), flag: hStripes(['#ffffff', '#8b1e1e']), status: 'full', since: '1358' },
          { name: N('[[Visborg]]', '[[Висборг]]'), flag: vStripes(['#8b1e1e', '#ffffff']), status: 'full', since: '1358' },
          { name: N('[[Danzhof]]', '[[Данцхоф]]'), flag: cross('#8b1e1e', '#f6e05e'), status: 'full', since: '1361' },
          { name: N('[[Rigamünde]]', '[[Ригамюнде]]'), flag: disc('#2b6cb0', '#ffffff'), status: 'full', since: '1370' },
          { name: N('[[Bergenholm]]', '[[Бергенхольм]]'), flag: star('#1a202c', '#f6e05e'), status: 'associate', since: '1402' },
          { name: N('[[Novgard]]', '[[Новгард]]'), flag: hStripes(['#2f855a', '#ffffff']), status: 'former', since: '1370–1494' }
        ],
        leaders: [
          { title: T('[[Dieta Hanseática|Presidente da Dieta]]', '[[Hanseatic Diet|President of the Diet]]', '[[Ганзейский сейм|Председатель сейма]]', '[[Diète hanséatique|Président de la Diète]]', '[[Dieta Hanseática|Presidente de la Dieta]]'), name: N('[[Konrad Albrechtsen]]', '[[Конрад Альбрехтсен]]') },
          { title: T('Secretário-Geral', 'Secretary General', 'Генеральный секретарь', 'Secrétaire général', 'Secretario general'), name: N('[[Margarethe Voss]]', '[[Маргарета Фосс]]') }
        ],
        legislature: T('[[Dieta Hanseática]]', '[[Hanseatic Diet]]', '[[Ганзейский сейм]]', '[[Diète hanséatique]]', '[[Dieta Hanseática]]'),
        establishedLabel: T('Fundação', 'Establishment', 'Основание', 'Fondation', 'Fundación'),
        events: [
          { event: T('Primeira [[Dieta Hanseática|Dieta]]', 'First [[Hanseatic Diet|Diet]]', 'Первый [[Ганзейский сейм|сейм]]', 'Première [[Diète hanséatique|Diète]]', 'Primera [[Dieta Hanseática|Dieta]]'), date: '1358' },
          { event: T('[[Paz de Stralsburgo]]', '[[Peace of Stralsburg]]', '[[Штральсбургский мир]]', '[[Paix de Stralsbourg]]', '[[Paz de Stralsburgo]]'), date: '1370' },
          { event: T('União aduaneira', 'Customs union', 'Таможенный союз', 'Union douanière', 'Unión aduanera'), date: '1402' }
        ],
        population: '3200000',
        populationYear: '1450',
        currency: T('[[Marco hanseático]]', '[[Hanseatic mark]]', '[[Ганзейская марка]]', '[[Mark hanséatique]]', '[[Marco hanseático]]'),
        lead: T(
          "A '''Liga Hanseática do Mar Interior''' ('''LHMI''') é uma [[confederação]] de [[cidade mercantil|cidades mercantis]] e Estados costeiros que formam uma [[união aduaneira]] em torno do [[Mar Interior]]. Este exemplo mostra como o emulador pode ser usado em projetos de [[história alternativa]] e [[worldbuilding]].",
          "The '''Hanseatic League of the Inner Sea''' ('''HLIS''') is a [[confederation]] of [[merchant city|merchant cities]] and coastal states forming a [[customs union]] around the [[Inner Sea]]. This example shows how the emulator can be used for [[alternate history]] and [[worldbuilding]] projects.",
          "'''Ганзейский союз Внутреннего моря''' ('''ГСВМ''') — [[конфедерация]] [[торговый город|торговых городов]] и прибрежных государств, образующих [[таможенный союз]] вокруг [[Внутреннее море|Внутреннего моря]]. Этот пример показывает, как эмулятор можно использовать в проектах [[альтернативная история|альтернативной истории]] и [[ворлдбилдинг]]а.",
          "La '''Ligue hanséatique de la mer Intérieure''' ('''LHMI''') est une [[confédération]] de [[ville marchande|villes marchandes]] et d’États côtiers formant une [[union douanière]] autour de la [[mer Intérieure]]. Cet exemple montre comment l’émulateur peut servir à des projets d’[[uchronie]] et de [[worldbuilding]].",
          "La '''Liga Hanseática del Mar Interior''' ('''LHMI''') es una [[confederación]] de [[ciudad mercantil|ciudades mercantiles]] y Estados costeros que forman una [[unión aduanera]] en torno al [[Mar Interior]]. Este ejemplo muestra cómo el emulador puede usarse en proyectos de [[historia alternativa]] y [[worldbuilding]].")
      }
    }
  ];

  window.WBX_BLANK = BLANK;
  window.WBX_blankFor = blankFor;
  window.WBX_PRESET_IDS = DEFS.map(function (d) { return d.id; });
  // Retorna { id, label, data } já no idioma pedido
  window.WBX_getPreset = function (id, lang) {
    var d = DEFS.filter(function (x) { return x.id === id; })[0];
    if (!d) return null;
    var data = blankFor(lang);
    var r = resolve(d.data, lang);
    Object.keys(r).forEach(function (k) { data[k] = r[k]; });
    return { id: d.id, label: resolve(d.label, lang), data: data };
  };
  window.WBX_listPresets = function (lang) {
    return DEFS.map(function (d) { return { id: d.id, label: resolve(d.label, lang) }; });
  };
})();
