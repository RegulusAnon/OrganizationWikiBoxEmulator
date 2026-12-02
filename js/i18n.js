/* ==========================================================
   Organization Wikibox Emulator — traduções (PT · EN · RU · FR · ES)
   Powered by Patheon Team
   ========================================================== */
(function () {
  'use strict';

  var I18N = {};

  /* ======================= PORTUGUÊS ======================= */
  I18N.pt = {
    name: 'Português', htmlLang: 'pt-BR', numberLocale: 'pt-BR',
    ui: {
      title: 'Organization Wikibox Emulator — Alianças e Organizações Supranacionais',
      description: 'Crie infoboxes no estilo Wikipédia para alianças, blocos e organizações supranacionais — reais ou fictícias.',
      subtitle: 'Alianças & Organizações Supranacionais',
      language: 'Idioma',
      presets: 'Modelos…', presetsTitle: 'Carregar um modelo',
      new: 'Novo', newTitle: 'Começar do zero',
      library: 'Biblioteca', libraryTitle: 'Wikiboxes salvos neste navegador',
      save: 'Salvar', saveTitle: 'Salvar na biblioteca deste navegador',
      copyLink: 'Copiar link', copyLinkTitle: 'Gerar link compartilhável',
      export: 'Exportar ▾', import: 'Importar', importTitle: 'Importar arquivo JSON',
      theme: 'Alternar tema claro/escuro',
      exPng: 'Imagem PNG', exWikitext: 'Wikitexto (predefinição)', exHtml: 'HTML do wikibox', exJson: 'Arquivo JSON', exView: 'Abrir só o wikibox',
      tabArticle: 'Artigo', tabBox: 'Só o wikibox',
      hint: 'As alterações aparecem em tempo real e são salvas automaticamente neste navegador.',
      wikiSub: 'Origem: Wikipédia, a enciclopédia livre (emulação).',
      footer: 'Organization Wikibox Emulator · feito para rodar 100% no GitHub Pages',
      viewBanner: 'Visualização do wikibox.', editHere: 'Editar no Organization Wikibox Emulator',
      upload: 'Enviar imagem do computador', clearImg: 'Remover imagem', embedded: 'imagem embutida',
      up: 'Mover para cima', down: 'Mover para baixo', remove: 'Remover',
      open: 'Abrir', del: 'Excluir', confirm: 'Confirmar?', noneSwatch: 'Nenhum (padrão Wikipédia)', close: 'Fechar',
      editor: 'Editor', preview: 'Pré-visualização'
    },
    sec: {
      ident: 'Identificação', symbols: 'Símbolos e mapa', hq: 'Sede, línguas e gentílico', members: 'Membros',
      leaders: 'Liderança e governança', history: 'História', areaPop: 'Área e população',
      economy: 'Economia e desenvolvimento', other: 'Outras informações', custom: 'Campos personalizados',
      article: 'Texto do artigo', settings: 'Configurações'
    },
    f: {
      name: 'Nome oficial', nativeName: 'Nome em outras línguas (um por linha)', abbreviation: 'Sigla / abreviação',
      type: 'Tipo de organização', headerColor: 'Destaque do título (opcional — a Wikipédia não usa)',
      flag: 'Bandeira', flagCaption: 'Legenda da bandeira', emblem: 'Emblema / logotipo', emblemCaption: 'Legenda do emblema',
      motto: 'Lema', anthem: 'Hino', map: 'Mapa', mapCaption: 'Legenda do mapa',
      hqLabel: 'Rótulo da sede', headquarters: 'Sede', largestCity: 'Maior cidade',
      languagesOfficial: 'Línguas oficiais', languagesWorking: 'Línguas de trabalho', demonym: 'Gentílico',
      membershipLabel: 'Título da seção', collapseMembers: 'Lista recolhível',
      legislature: 'Legislatura / órgão deliberativo', upperHouse: 'Câmara alta', lowerHouse: 'Câmara baixa',
      establishedLabel: 'Título da seção',
      area: 'Área total (km²)', waterPct: 'Água (%)', population: 'População', populationYear: 'Ano da estimativa',
      gdpPpp: 'PIB (PPC) — total', gdpPppPerCapita: 'PIB (PPC) — per capita', gdpPppYear: 'PIB (PPC) — ano',
      gdpNominal: 'PIB nominal — total', gdpNominalPerCapita: 'PIB nominal — per capita', gdpNominalYear: 'PIB nominal — ano',
      hdi: 'IDH (0 a 1)', hdiYear: 'IDH — ano',
      currency: 'Moeda', timezone: 'Fuso horário', callingCode: 'Código telefônico', tld: 'Domínio de Internet', website: 'Website',
      lead: 'Introdução do artigo (aparece ao lado do wikibox)',
      textSize: 'Tamanho do texto (como no Vector 2022)', labelLang: 'Idioma dos rótulos do wikibox', numberLocale: 'Formato de números'
    },
    h: {
      type: 'Ex.: aliança militar, união aduaneira, organização intergovernamental',
      hqLabel: 'Ex.: Sede, Secretariado, Quartel-general, Capital administrativa',
      establishedLabel: 'Ex.: Fundação, Formação, História',
      area: 'Somente números para formatação e densidade automáticas.',
      population: 'Somente números para formatação automática.',
      image: 'Cole uma URL (ex.: <code>https://commons.wikimedia.org/wiki/Special:FilePath/Arquivo.svg</code>) ou envie um arquivo.',
      lead: 'Use <code>[[link]]</code>, <code>[[alvo|texto]]</code>, <code>\'\'\'negrito\'\'\'</code> e <code>\'\'itálico\'\'</code>. Linha em branco separa parágrafos.',
      custom: 'Adicione qualquer linha extra. Deixe o <b>valor</b> vazio para criar um <b>rótulo de grupo</b>; as linhas seguintes viram subitens “•”.'
    },
    rep: {
      memberName: 'Nome do membro', memberFlag: 'URL da bandeira', memberStatus: 'Status', memberSince: 'Desde', addMember: '+ Adicionar membro',
      leaderTitle: 'Cargo', leaderName: 'Nome', addLeader: '+ Adicionar líder',
      eventName: 'Evento', eventDate: 'Data', addEvent: '+ Adicionar evento',
      customLabel: 'Rótulo', customValue: 'Valor (vazio = grupo)', addCustom: '+ Adicionar linha'
    },
    statusOpt: { full: 'Membro pleno', associate: 'Associado', candidate: 'Candidato', observer: 'Observador', suspended: 'Suspenso', former: 'Ex-membro' },
    opt: {
      collapseAuto: 'Automático (recolhe se > 12)', collapseOpen: 'Sempre aberta', collapseClosed: 'Sempre recolhida',
      sizeSmall: 'Pequeno — 14px', sizeStandard: 'Padrão — 16px'
    },
    bulk: { summary: 'Adicionar vários membros de uma vez', placeholder: 'Um membro por linha. Opcional: Nome | URL da bandeira | status | desde', button: 'Adicionar à lista' },
    msg: {
      newBlank: 'Novo wikibox em branco.', presetLoaded: 'Modelo carregado: ', linkCopied: 'Link copiado!',
      imagesOmitted: function (n) { return ' (' + n + ' imagem(ns) enviada(s) foram omitidas — use URLs para incluí-las.)'; },
      shareFail: 'Não foi possível ler o link compartilhado.', decompress: 'Navegador sem suporte a descompressão.',
      imageLarge: 'Imagem grande (> 1,5 MB). Prefira uma URL para links compartilháveis.',
      pngWorking: 'Gerando imagem…', pngDone: 'PNG exportado.',
      pngFail: function (e) { return 'Não foi possível gerar o PNG: ' + e + '. Imagens de sites sem CORS podem bloquear a exportação.'; },
      jsonInvalid: 'JSON inválido.', imported: 'Arquivo importado.',
      libSaved: 'Salvo na biblioteca deste navegador.', libUpdated: 'Atualizado na biblioteca.',
      libNoSpace: 'Sem espaço no navegador. Exporte em JSON.', libStripped: 'Salvo (imagens enviadas muito grandes foram omitidas).',
      libEmpty: 'Nenhum wikibox salvo ainda. Use <b>Salvar</b> para guardar o atual.', libTitle: 'Biblioteca (salva neste navegador)',
      loaded: 'Wikibox carregado.', untitled: 'Sem nome',
      wtTitle: 'Wikitexto', wtHelp: 'Parâmetros no padrão de <code>{{Infobox geopolitical organization}}</code>. Ajuste o nome da predefinição conforme a wiki de destino.',
      downloadTxt: 'Baixar .txt', copy: 'Copiar', wtCopied: 'Wikitexto copiado.', manualCopy: 'Copie manualmente',
      added: function (n) { return n + ' membro(s) adicionado(s).'; },
      contentKept: 'Interface traduzida. O conteúdo editado foi mantido — mude o idioma dos rótulos em Configurações, se quiser.'
    },
    defaults: { hqLabel: 'Sede', membershipLabel: 'Membros', establishedLabel: 'Fundação', flagCaption: 'Bandeira', emblemCaption: 'Emblema', orgName: 'Nome da organização' },
    lead: function (s) {
      return "'''" + s.name + "'''" + (s.abbreviation ? " ('''" + s.abbreviation + "''')" : '') + ' é ' +
        (s.type ? 'uma ' + lc(s.type) : 'uma organização supranacional') + (s.headquarters ? ' com sede em ' + s.headquarters : '') + '.';
    },
    ib: {
      type: 'Tipo', largestCity: 'Maior cidade', langOfficial: 'Línguas oficiais', langWorking: 'Línguas de trabalho',
      demonym: 'Gentílico', leaders: 'Liderança', legislature: 'Legislatura', upperHouse: 'Câmara alta', lowerHouse: 'Câmara baixa',
      area: 'Área', total: 'Total', water: 'Água (%)', population: 'População', density: 'Densidade',
      gdpPpp: 'PIB (PPC)', gdpNominal: 'PIB (nominal)', perCapita: 'Per capita', hdi: 'IDH', currency: 'Moeda',
      timezone: 'Fuso horário', callingCode: 'Código telefônico', tld: 'TLD da Internet', website: 'Website',
      motto: 'Lema', anthem: 'Hino', show: 'expandir', hide: 'esconder',
      estimate: function (y) { return y ? 'Estimativa de ' + y : 'Estimativa'; },
      gdpEstimate: function (y) { return 'Estimativa de ' + y; },
      hdiCat: ['muito alto', 'alto', 'médio', 'baixo'],
      count: function (k, n) {
        var one = { full: 'membro pleno', associate: 'membro associado', observer: 'observador', candidate: 'candidato', suspended: 'suspenso', former: 'ex-membro' };
        var many = { full: 'membros plenos', associate: 'membros associados', observer: 'observadores', candidate: 'candidatos', suspended: 'suspensos', former: 'ex-membros' };
        return n + ' ' + (n === 1 ? one[k] : many[k]);
      }
    }
  };

  /* ======================= ENGLISH ======================= */
  I18N.en = {
    name: 'English', htmlLang: 'en', numberLocale: 'en-US',
    ui: {
      title: 'Organization Wikibox Emulator — Alliances and Supranational Organizations',
      description: 'Create Wikipedia-style infoboxes for alliances, blocs and supranational organizations — real or fictional.',
      subtitle: 'Alliances & Supranational Organizations',
      language: 'Language',
      presets: 'Templates…', presetsTitle: 'Load a template',
      new: 'New', newTitle: 'Start from scratch',
      library: 'Library', libraryTitle: 'Wikiboxes saved in this browser',
      save: 'Save', saveTitle: 'Save to this browser’s library',
      copyLink: 'Copy link', copyLinkTitle: 'Create a shareable link',
      export: 'Export ▾', import: 'Import', importTitle: 'Import a JSON file',
      theme: 'Toggle light/dark theme',
      exPng: 'PNG image', exWikitext: 'Wikitext (template)', exHtml: 'Wikibox HTML', exJson: 'JSON file', exView: 'Open wikibox only',
      tabArticle: 'Article', tabBox: 'Wikibox only',
      hint: 'Changes appear in real time and are saved automatically in this browser.',
      wikiSub: 'From Wikipedia, the free encyclopedia (emulation).',
      footer: 'Organization Wikibox Emulator · built to run 100% on GitHub Pages',
      viewBanner: 'Wikibox preview.', editHere: 'Edit in Organization Wikibox Emulator',
      upload: 'Upload an image from your computer', clearImg: 'Remove image', embedded: 'embedded image',
      up: 'Move up', down: 'Move down', remove: 'Remove',
      open: 'Open', del: 'Delete', confirm: 'Confirm?', noneSwatch: 'None (Wikipedia default)', close: 'Close',
      editor: 'Editor', preview: 'Preview'
    },
    sec: {
      ident: 'Identity', symbols: 'Symbols and map', hq: 'Headquarters, languages and demonym', members: 'Members',
      leaders: 'Leadership and governance', history: 'History', areaPop: 'Area and population',
      economy: 'Economy and development', other: 'Other information', custom: 'Custom fields',
      article: 'Article text', settings: 'Settings'
    },
    f: {
      name: 'Official name', nativeName: 'Name in other languages (one per line)', abbreviation: 'Abbreviation',
      type: 'Type of organization', headerColor: 'Title highlight (optional — Wikipedia doesn’t use it)',
      flag: 'Flag', flagCaption: 'Flag caption', emblem: 'Emblem / logo', emblemCaption: 'Emblem caption',
      motto: 'Motto', anthem: 'Anthem', map: 'Map', mapCaption: 'Map caption',
      hqLabel: 'Headquarters label', headquarters: 'Headquarters', largestCity: 'Largest city',
      languagesOfficial: 'Official languages', languagesWorking: 'Working languages', demonym: 'Demonym',
      membershipLabel: 'Section title', collapseMembers: 'Collapsible list',
      legislature: 'Legislature / deliberative body', upperHouse: 'Upper house', lowerHouse: 'Lower house',
      establishedLabel: 'Section title',
      area: 'Total area (km²)', waterPct: 'Water (%)', population: 'Population', populationYear: 'Estimate year',
      gdpPpp: 'GDP (PPP) — total', gdpPppPerCapita: 'GDP (PPP) — per capita', gdpPppYear: 'GDP (PPP) — year',
      gdpNominal: 'Nominal GDP — total', gdpNominalPerCapita: 'Nominal GDP — per capita', gdpNominalYear: 'Nominal GDP — year',
      hdi: 'HDI (0 to 1)', hdiYear: 'HDI — year',
      currency: 'Currency', timezone: 'Time zone', callingCode: 'Calling code', tld: 'Internet TLD', website: 'Website',
      lead: 'Article introduction (shown next to the wikibox)',
      textSize: 'Text size (as in Vector 2022)', labelLang: 'Wikibox label language', numberLocale: 'Number format'
    },
    h: {
      type: 'E.g.: military alliance, customs union, intergovernmental organization',
      hqLabel: 'E.g.: Headquarters, Secretariat, Administrative centre',
      establishedLabel: 'E.g.: Establishment, Formation, History',
      area: 'Numbers only, for automatic formatting and density.',
      population: 'Numbers only, for automatic formatting.',
      image: 'Paste a URL (e.g. <code>https://commons.wikimedia.org/wiki/Special:FilePath/File.svg</code>) or upload a file.',
      lead: 'Use <code>[[link]]</code>, <code>[[target|text]]</code>, <code>\'\'\'bold\'\'\'</code> and <code>\'\'italic\'\'</code>. A blank line separates paragraphs.',
      custom: 'Add any extra row. Leave the <b>value</b> empty to create a <b>group label</b>; the following rows become “•” sub-items.'
    },
    rep: {
      memberName: 'Member name', memberFlag: 'Flag URL', memberStatus: 'Status', memberSince: 'Since', addMember: '+ Add member',
      leaderTitle: 'Office', leaderName: 'Name', addLeader: '+ Add leader',
      eventName: 'Event', eventDate: 'Date', addEvent: '+ Add event',
      customLabel: 'Label', customValue: 'Value (empty = group)', addCustom: '+ Add row'
    },
    statusOpt: { full: 'Full member', associate: 'Associate', candidate: 'Candidate', observer: 'Observer', suspended: 'Suspended', former: 'Former member' },
    opt: {
      collapseAuto: 'Automatic (collapse if > 12)', collapseOpen: 'Always expanded', collapseClosed: 'Always collapsed',
      sizeSmall: 'Small — 14px', sizeStandard: 'Standard — 16px'
    },
    bulk: { summary: 'Add several members at once', placeholder: 'One member per line. Optional: Name | Flag URL | status | since', button: 'Add to list' },
    msg: {
      newBlank: 'New blank wikibox.', presetLoaded: 'Template loaded: ', linkCopied: 'Link copied!',
      imagesOmitted: function (n) { return ' (' + n + ' uploaded image(s) were left out — use URLs to include them.)'; },
      shareFail: 'Could not read the shared link.', decompress: 'This browser does not support decompression.',
      imageLarge: 'Large image (> 1.5 MB). Prefer a URL for shareable links.',
      pngWorking: 'Generating image…', pngDone: 'PNG exported.',
      pngFail: function (e) { return 'Could not generate the PNG: ' + e + '. Images from sites without CORS may block the export.'; },
      jsonInvalid: 'Invalid JSON.', imported: 'File imported.',
      libSaved: 'Saved to this browser’s library.', libUpdated: 'Updated in the library.',
      libNoSpace: 'Browser storage is full. Export as JSON.', libStripped: 'Saved (very large uploaded images were left out).',
      libEmpty: 'No saved wikiboxes yet. Use <b>Save</b> to keep the current one.', libTitle: 'Library (saved in this browser)',
      loaded: 'Wikibox loaded.', untitled: 'Untitled',
      wtTitle: 'Wikitext', wtHelp: 'Parameters follow <code>{{Infobox geopolitical organization}}</code>. Adjust the template name for the target wiki.',
      downloadTxt: 'Download .txt', copy: 'Copy', wtCopied: 'Wikitext copied.', manualCopy: 'Copy manually',
      added: function (n) { return n + ' member(s) added.'; },
      contentKept: 'Interface translated. Your edited content was kept — change the label language in Settings if you like.'
    },
    defaults: { hqLabel: 'Headquarters', membershipLabel: 'Membership', establishedLabel: 'Establishment', flagCaption: 'Flag', emblemCaption: 'Emblem', orgName: 'Organization name' },
    lead: function (s) {
      var t = s.type ? lc(s.type) : 'supranational organization';
      return "The '''" + s.name + "'''" + (s.abbreviation ? " ('''" + s.abbreviation + "''')" : '') + ' is ' + (/^[aeiou]/i.test(t) ? 'an ' : 'a ') + t +
        (s.headquarters ? ' headquartered in ' + s.headquarters : '') + '.';
    },
    ib: {
      type: 'Type', largestCity: 'Largest city', langOfficial: 'Official languages', langWorking: 'Working languages',
      demonym: 'Demonym', leaders: 'Leaders', legislature: 'Legislature', upperHouse: 'Upper house', lowerHouse: 'Lower house',
      area: 'Area', total: 'Total', water: 'Water (%)', population: 'Population', density: 'Density',
      gdpPpp: 'GDP (PPP)', gdpNominal: 'GDP (nominal)', perCapita: 'Per capita', hdi: 'HDI', currency: 'Currency',
      timezone: 'Time zone', callingCode: 'Calling code', tld: 'Internet TLD', website: 'Website',
      motto: 'Motto', anthem: 'Anthem', show: 'show', hide: 'hide', sqmi: true,
      estimate: function (y) { return y ? y + ' estimate' : 'Estimate'; },
      gdpEstimate: function (y) { return y + ' estimate'; },
      hdiCat: ['very high', 'high', 'medium', 'low'],
      count: function (k, n) {
        var one = { full: 'full member', associate: 'associate member', observer: 'observer', candidate: 'candidate', suspended: 'suspended member', former: 'former member' };
        var many = { full: 'full members', associate: 'associate members', observer: 'observers', candidate: 'candidates', suspended: 'suspended members', former: 'former members' };
        return n + ' ' + (n === 1 ? one[k] : many[k]);
      }
    }
  };

  /* ======================= РУССКИЙ ======================= */
  // Склонение по числу: 1 член, 2 члена, 5 членов
  function ruPlural(n, forms) {
    var a = Math.abs(n) % 100, b = a % 10;
    if (a > 10 && a < 20) return forms[2];
    if (b > 1 && b < 5) return forms[1];
    if (b === 1) return forms[0];
    return forms[2];
  }
  I18N.ru = {
    name: 'Русский', htmlLang: 'ru', numberLocale: 'ru-RU',
    ui: {
      title: 'Organization Wikibox Emulator — альянсы и наднациональные организации',
      description: 'Создавайте карточки в стиле Википедии для альянсов, блоков и наднациональных организаций — реальных или вымышленных.',
      subtitle: 'Альянсы и наднациональные организации',
      language: 'Язык',
      presets: 'Шаблоны…', presetsTitle: 'Загрузить шаблон',
      new: 'Новая', newTitle: 'Начать с нуля',
      library: 'Библиотека', libraryTitle: 'Карточки, сохранённые в этом браузере',
      save: 'Сохранить', saveTitle: 'Сохранить в библиотеку этого браузера',
      copyLink: 'Копировать ссылку', copyLinkTitle: 'Создать ссылку для обмена',
      export: 'Экспорт ▾', import: 'Импорт', importTitle: 'Импортировать файл JSON',
      theme: 'Переключить светлую/тёмную тему',
      exPng: 'Изображение PNG', exWikitext: 'Викитекст (шаблон)', exHtml: 'HTML карточки', exJson: 'Файл JSON', exView: 'Открыть только карточку',
      tabArticle: 'Статья', tabBox: 'Только карточка',
      hint: 'Изменения отображаются сразу и автоматически сохраняются в этом браузере.',
      wikiSub: 'Материал из Википедии — свободной энциклопедии (эмуляция).',
      footer: 'Organization Wikibox Emulator · полностью работает на GitHub Pages',
      viewBanner: 'Просмотр карточки.', editHere: 'Редактировать в Organization Wikibox Emulator',
      upload: 'Загрузить изображение с компьютера', clearImg: 'Удалить изображение', embedded: 'встроенное изображение',
      up: 'Вверх', down: 'Вниз', remove: 'Удалить',
      open: 'Открыть', del: 'Удалить', confirm: 'Точно?', noneSwatch: 'Нет (как в Википедии)', close: 'Закрыть',
      editor: 'Редактор', preview: 'Предпросмотр'
    },
    sec: {
      ident: 'Общие сведения', symbols: 'Символы и карта', hq: 'Штаб-квартира и языки', members: 'Члены',
      leaders: 'Руководство и управление', history: 'История', areaPop: 'Площадь и население',
      economy: 'Экономика и развитие', other: 'Прочее', custom: 'Свои поля',
      article: 'Текст статьи', settings: 'Настройки'
    },
    f: {
      name: 'Официальное название', nativeName: 'Название на других языках (по одному в строке)', abbreviation: 'Сокращение',
      type: 'Тип организации', headerColor: 'Цвет заголовка (необязательно — в Википедии не используется)',
      flag: 'Флаг', flagCaption: 'Подпись флага', emblem: 'Эмблема / логотип', emblemCaption: 'Подпись эмблемы',
      motto: 'Девиз', anthem: 'Гимн', map: 'Карта', mapCaption: 'Подпись карты',
      hqLabel: 'Подпись штаб-квартиры', headquarters: 'Штаб-квартира', largestCity: 'Крупнейший город',
      languagesOfficial: 'Официальные языки', languagesWorking: 'Рабочие языки', demonym: 'Название жителей',
      membershipLabel: 'Заголовок раздела', collapseMembers: 'Сворачиваемый список',
      legislature: 'Законодательный / совещательный орган', upperHouse: 'Верхняя палата', lowerHouse: 'Нижняя палата',
      establishedLabel: 'Заголовок раздела',
      area: 'Общая площадь (км²)', waterPct: 'Водная поверхность (%)', population: 'Население', populationYear: 'Год оценки',
      gdpPpp: 'ВВП (ППС) — всего', gdpPppPerCapita: 'ВВП (ППС) — на душу', gdpPppYear: 'ВВП (ППС) — год',
      gdpNominal: 'ВВП (номинал) — всего', gdpNominalPerCapita: 'ВВП (номинал) — на душу', gdpNominalYear: 'ВВП (номинал) — год',
      hdi: 'ИЧР (от 0 до 1)', hdiYear: 'ИЧР — год',
      currency: 'Валюта', timezone: 'Часовой пояс', callingCode: 'Телефонный код', tld: 'Интернет-домен', website: 'Сайт',
      lead: 'Вступление статьи (рядом с карточкой)',
      textSize: 'Размер текста (как в Vector 2022)', labelLang: 'Язык подписей карточки', numberLocale: 'Формат чисел'
    },
    h: {
      type: 'Например: военный союз, таможенный союз, межправительственная организация',
      hqLabel: 'Например: Штаб-квартира, Секретариат, Административный центр',
      establishedLabel: 'Например: Основание, Образование, История',
      area: 'Только цифры — для автоматического форматирования и плотности.',
      population: 'Только цифры — для автоматического форматирования.',
      image: 'Вставьте URL (например, <code>https://commons.wikimedia.org/wiki/Special:FilePath/Файл.svg</code>) или загрузите файл.',
      lead: 'Используйте <code>[[ссылка]]</code>, <code>[[цель|текст]]</code>, <code>\'\'\'жирный\'\'\'</code> и <code>\'\'курсив\'\'</code>. Пустая строка разделяет абзацы.',
      custom: 'Добавьте любую строку. Оставьте <b>значение</b> пустым, чтобы создать <b>группу</b>; следующие строки станут подпунктами «•».'
    },
    rep: {
      memberName: 'Название члена', memberFlag: 'URL флага', memberStatus: 'Статус', memberSince: 'С года', addMember: '+ Добавить члена',
      leaderTitle: 'Должность', leaderName: 'Имя', addLeader: '+ Добавить руководителя',
      eventName: 'Событие', eventDate: 'Дата', addEvent: '+ Добавить событие',
      customLabel: 'Подпись', customValue: 'Значение (пусто = группа)', addCustom: '+ Добавить строку'
    },
    statusOpt: { full: 'Полноправный член', associate: 'Ассоциированный', candidate: 'Кандидат', observer: 'Наблюдатель', suspended: 'Приостановлен', former: 'Бывший член' },
    opt: {
      collapseAuto: 'Автоматически (свернуть, если > 12)', collapseOpen: 'Всегда развёрнут', collapseClosed: 'Всегда свёрнут',
      sizeSmall: 'Мелкий — 14px', sizeStandard: 'Стандартный — 16px'
    },
    bulk: { summary: 'Добавить сразу несколько членов', placeholder: 'По одному в строке. Необязательно: Название | URL флага | статус | с года', button: 'Добавить в список' },
    msg: {
      newBlank: 'Новая пустая карточка.', presetLoaded: 'Шаблон загружен: ', linkCopied: 'Ссылка скопирована!',
      imagesOmitted: function (n) { return ' (загруженные изображения не включены: ' + n + ' — используйте URL.)'; },
      shareFail: 'Не удалось прочитать ссылку.', decompress: 'Браузер не поддерживает распаковку.',
      imageLarge: 'Большое изображение (> 1,5 МБ). Для ссылок лучше использовать URL.',
      pngWorking: 'Создаём изображение…', pngDone: 'PNG экспортирован.',
      pngFail: function (e) { return 'Не удалось создать PNG: ' + e + '. Изображения с сайтов без CORS могут блокировать экспорт.'; },
      jsonInvalid: 'Некорректный JSON.', imported: 'Файл импортирован.',
      libSaved: 'Сохранено в библиотеку браузера.', libUpdated: 'Обновлено в библиотеке.',
      libNoSpace: 'Хранилище браузера заполнено. Экспортируйте в JSON.', libStripped: 'Сохранено (слишком большие изображения не включены).',
      libEmpty: 'Сохранённых карточек пока нет. Нажмите <b>Сохранить</b>, чтобы сохранить текущую.', libTitle: 'Библиотека (в этом браузере)',
      loaded: 'Карточка загружена.', untitled: 'Без названия',
      wtTitle: 'Викитекст', wtHelp: 'Параметры соответствуют <code>{{Infobox geopolitical organization}}</code>. Измените название шаблона под нужную вики.',
      downloadTxt: 'Скачать .txt', copy: 'Копировать', wtCopied: 'Викитекст скопирован.', manualCopy: 'Скопируйте вручную',
      added: function (n) { return 'Добавлено: ' + n + '.'; },
      contentKept: 'Интерфейс переведён. Ваше содержимое сохранено — язык подписей можно сменить в Настройках.'
    },
    defaults: { hqLabel: 'Штаб-квартира', membershipLabel: 'Члены', establishedLabel: 'Основание', flagCaption: 'Флаг', emblemCaption: 'Эмблема', orgName: 'Название организации' },
    lead: function (s) {
      return "'''" + s.name + "'''" + (s.abbreviation ? " ('''" + s.abbreviation + "''')" : '') + ' — ' +
        (s.type ? lc(s.type) : 'наднациональная организация') + (s.headquarters ? ' со штаб-квартирой в ' + s.headquarters : '') + '.';
    },
    ib: {
      type: 'Тип', largestCity: 'Крупнейший город', langOfficial: 'Официальные языки', langWorking: 'Рабочие языки',
      demonym: 'Название жителей', leaders: 'Руководители', legislature: 'Законодательный орган', upperHouse: 'Верхняя палата', lowerHouse: 'Нижняя палата',
      area: 'Площадь', total: 'Всего', water: 'Водная поверхность (%)', population: 'Население', density: 'Плотность',
      gdpPpp: 'ВВП (ППС)', gdpNominal: 'ВВП (номинал)', perCapita: 'На душу населения', hdi: 'ИЧР', currency: 'Валюта',
      timezone: 'Часовой пояс', callingCode: 'Телефонный код', tld: 'Интернет-домен', website: 'Сайт',
      motto: 'Девиз', anthem: 'Гимн', show: 'показать', hide: 'скрыть', km2: 'км²',
      estimate: function (y) { return y ? 'Оценка (' + y + ')' : 'Оценка'; },
      gdpEstimate: function (y) { return 'Оценка ' + y + ' года'; },
      hdiCat: ['очень высокий', 'высокий', 'средний', 'низкий'],
      count: function (k, n) {
        var f = {
          full: ['полноправный член', 'полноправных члена', 'полноправных членов'],
          associate: ['ассоциированный член', 'ассоциированных члена', 'ассоциированных членов'],
          observer: ['наблюдатель', 'наблюдателя', 'наблюдателей'],
          candidate: ['кандидат', 'кандидата', 'кандидатов'],
          suspended: ['приостановленный член', 'приостановленных члена', 'приостановленных членов'],
          former: ['бывший член', 'бывших члена', 'бывших членов']
        };
        return n + ' ' + ruPlural(n, f[k]);
      }
    }
  };

  /* ======================= FRANÇAIS ======================= */
  I18N.fr = {
    name: 'Français', htmlLang: 'fr', numberLocale: 'fr-FR',
    ui: {
      title: 'Organization Wikibox Emulator — Alliances et organisations supranationales',
      description: 'Créez des infobox de style Wikipédia pour des alliances, des blocs et des organisations supranationales — réels ou fictifs.',
      subtitle: 'Alliances & organisations supranationales',
      language: 'Langue',
      presets: 'Modèles…', presetsTitle: 'Charger un modèle',
      new: 'Nouveau', newTitle: 'Repartir de zéro',
      library: 'Bibliothèque', libraryTitle: 'Infobox enregistrées dans ce navigateur',
      save: 'Enregistrer', saveTitle: 'Enregistrer dans la bibliothèque de ce navigateur',
      copyLink: 'Copier le lien', copyLinkTitle: 'Créer un lien partageable',
      export: 'Exporter ▾', import: 'Importer', importTitle: 'Importer un fichier JSON',
      theme: 'Basculer thème clair/sombre',
      exPng: 'Image PNG', exWikitext: 'Wikicode (modèle)', exHtml: 'HTML de l’infobox', exJson: 'Fichier JSON', exView: 'Ouvrir l’infobox seule',
      tabArticle: 'Article', tabBox: 'Infobox seule',
      hint: 'Les modifications s’affichent en temps réel et sont enregistrées automatiquement dans ce navigateur.',
      wikiSub: 'Un article de Wikipédia, l’encyclopédie libre (émulation).',
      footer: 'Organization Wikibox Emulator · conçu pour fonctionner à 100 % sur GitHub Pages',
      viewBanner: 'Aperçu de l’infobox.', editHere: 'Modifier dans Organization Wikibox Emulator',
      upload: 'Importer une image depuis l’ordinateur', clearImg: 'Retirer l’image', embedded: 'image intégrée',
      up: 'Monter', down: 'Descendre', remove: 'Supprimer',
      open: 'Ouvrir', del: 'Supprimer', confirm: 'Confirmer ?', noneSwatch: 'Aucune (par défaut sur Wikipédia)', close: 'Fermer',
      editor: 'Éditeur', preview: 'Aperçu'
    },
    sec: {
      ident: 'Identité', symbols: 'Symboles et carte', hq: 'Siège, langues et gentilé', members: 'Membres',
      leaders: 'Direction et gouvernance', history: 'Histoire', areaPop: 'Superficie et population',
      economy: 'Économie et développement', other: 'Autres informations', custom: 'Champs personnalisés',
      article: 'Texte de l’article', settings: 'Paramètres'
    },
    f: {
      name: 'Nom officiel', nativeName: 'Nom dans d’autres langues (un par ligne)', abbreviation: 'Sigle',
      type: 'Type d’organisation', headerColor: 'Couleur du titre (facultatif — Wikipédia ne l’utilise pas)',
      flag: 'Drapeau', flagCaption: 'Légende du drapeau', emblem: 'Emblème / logo', emblemCaption: 'Légende de l’emblème',
      motto: 'Devise', anthem: 'Hymne', map: 'Carte', mapCaption: 'Légende de la carte',
      hqLabel: 'Libellé du siège', headquarters: 'Siège', largestCity: 'Plus grande ville',
      languagesOfficial: 'Langues officielles', languagesWorking: 'Langues de travail', demonym: 'Gentilé',
      membershipLabel: 'Titre de la section', collapseMembers: 'Liste repliable',
      legislature: 'Organe législatif / délibératif', upperHouse: 'Chambre haute', lowerHouse: 'Chambre basse',
      establishedLabel: 'Titre de la section',
      area: 'Superficie totale (km²)', waterPct: 'Eau (%)', population: 'Population', populationYear: 'Année de l’estimation',
      gdpPpp: 'PIB (PPA) — total', gdpPppPerCapita: 'PIB (PPA) — par habitant', gdpPppYear: 'PIB (PPA) — année',
      gdpNominal: 'PIB nominal — total', gdpNominalPerCapita: 'PIB nominal — par habitant', gdpNominalYear: 'PIB nominal — année',
      hdi: 'IDH (de 0 à 1)', hdiYear: 'IDH — année',
      currency: 'Monnaie', timezone: 'Fuseau horaire', callingCode: 'Indicatif téléphonique', tld: 'Domaine Internet', website: 'Site web',
      lead: 'Introduction de l’article (à côté de l’infobox)',
      textSize: 'Taille du texte (comme dans Vector 2022)', labelLang: 'Langue des libellés de l’infobox', numberLocale: 'Format des nombres'
    },
    h: {
      type: 'Ex. : alliance militaire, union douanière, organisation intergouvernementale',
      hqLabel: 'Ex. : Siège, Secrétariat, Quartier général, Capitale administrative',
      establishedLabel: 'Ex. : Fondation, Formation, Histoire',
      area: 'Chiffres uniquement, pour le formatage et la densité automatiques.',
      population: 'Chiffres uniquement, pour le formatage automatique.',
      image: 'Collez une URL (ex. <code>https://commons.wikimedia.org/wiki/Special:FilePath/Fichier.svg</code>) ou importez un fichier.',
      lead: 'Utilisez <code>[[lien]]</code>, <code>[[cible|texte]]</code>, <code>\'\'\'gras\'\'\'</code> et <code>\'\'italique\'\'</code>. Une ligne vide sépare les paragraphes.',
      custom: 'Ajoutez n’importe quelle ligne. Laissez la <b>valeur</b> vide pour créer un <b>groupe</b> ; les lignes suivantes deviennent des sous-éléments « • ».'
    },
    rep: {
      memberName: 'Nom du membre', memberFlag: 'URL du drapeau', memberStatus: 'Statut', memberSince: 'Depuis', addMember: '+ Ajouter un membre',
      leaderTitle: 'Fonction', leaderName: 'Nom', addLeader: '+ Ajouter un dirigeant',
      eventName: 'Événement', eventDate: 'Date', addEvent: '+ Ajouter un événement',
      customLabel: 'Libellé', customValue: 'Valeur (vide = groupe)', addCustom: '+ Ajouter une ligne'
    },
    statusOpt: { full: 'Membre de plein droit', associate: 'Associé', candidate: 'Candidat', observer: 'Observateur', suspended: 'Suspendu', former: 'Ancien membre' },
    opt: {
      collapseAuto: 'Automatique (replié si > 12)', collapseOpen: 'Toujours déplié', collapseClosed: 'Toujours replié',
      sizeSmall: 'Petite — 14px', sizeStandard: 'Standard — 16px'
    },
    bulk: { summary: 'Ajouter plusieurs membres d’un coup', placeholder: 'Un membre par ligne. Facultatif : Nom | URL du drapeau | statut | depuis', button: 'Ajouter à la liste' },
    msg: {
      newBlank: 'Nouvelle infobox vierge.', presetLoaded: 'Modèle chargé : ', linkCopied: 'Lien copié !',
      imagesOmitted: function (n) { return ' (' + n + ' image(s) importée(s) omise(s) — utilisez des URL pour les inclure.)'; },
      shareFail: 'Impossible de lire le lien partagé.', decompress: 'Ce navigateur ne gère pas la décompression.',
      imageLarge: 'Image volumineuse (> 1,5 Mo). Préférez une URL pour les liens partageables.',
      pngWorking: 'Génération de l’image…', pngDone: 'PNG exporté.',
      pngFail: function (e) { return 'Impossible de générer le PNG : ' + e + '. Les images de sites sans CORS peuvent bloquer l’export.'; },
      jsonInvalid: 'JSON invalide.', imported: 'Fichier importé.',
      libSaved: 'Enregistré dans la bibliothèque du navigateur.', libUpdated: 'Mis à jour dans la bibliothèque.',
      libNoSpace: 'Stockage du navigateur plein. Exportez en JSON.', libStripped: 'Enregistré (images trop volumineuses omises).',
      libEmpty: 'Aucune infobox enregistrée. Utilisez <b>Enregistrer</b> pour conserver l’actuelle.', libTitle: 'Bibliothèque (dans ce navigateur)',
      loaded: 'Infobox chargée.', untitled: 'Sans titre',
      wtTitle: 'Wikicode', wtHelp: 'Paramètres selon <code>{{Infobox geopolitical organization}}</code>. Adaptez le nom du modèle au wiki de destination.',
      downloadTxt: 'Télécharger .txt', copy: 'Copier', wtCopied: 'Wikicode copié.', manualCopy: 'Copiez manuellement',
      added: function (n) { return n + ' membre(s) ajouté(s).'; },
      contentKept: 'Interface traduite. Votre contenu a été conservé — changez la langue des libellés dans Paramètres si vous le souhaitez.'
    },
    defaults: { hqLabel: 'Siège', membershipLabel: 'Membres', establishedLabel: 'Fondation', flagCaption: 'Drapeau', emblemCaption: 'Emblème', orgName: 'Nom de l’organisation' },
    lead: function (s) {
      return "L’'''" + s.name + "'''" + (s.abbreviation ? " ('''" + s.abbreviation + "''')" : '') + ' est ' +
        (s.type ? 'une ' + lc(s.type) : 'une organisation supranationale') + (s.headquarters ? ' dont le siège est à ' + s.headquarters : '') + '.';
    },
    ib: {
      type: 'Type', largestCity: 'Plus grande ville', langOfficial: 'Langues officielles', langWorking: 'Langues de travail',
      demonym: 'Gentilé', leaders: 'Dirigeants', legislature: 'Organe législatif', upperHouse: 'Chambre haute', lowerHouse: 'Chambre basse',
      area: 'Superficie', total: 'Totale', water: 'Eau (%)', population: 'Population', density: 'Densité',
      gdpPpp: 'PIB (PPA)', gdpNominal: 'PIB (nominal)', perCapita: 'Par habitant', hdi: 'IDH', currency: 'Monnaie',
      timezone: 'Fuseau horaire', callingCode: 'Indicatif téléphonique', tld: 'Domaine Internet', website: 'Site web',
      motto: 'Devise', anthem: 'Hymne', show: 'dérouler', hide: 'enrouler',
      estimate: function (y) { return y ? 'Estimation ' + y : 'Estimation'; },
      gdpEstimate: function (y) { return 'Estimation ' + y; },
      hdiCat: ['très élevé', 'élevé', 'moyen', 'faible'],
      count: function (k, n) {
        var one = { full: 'membre de plein droit', associate: 'membre associé', observer: 'observateur', candidate: 'candidat', suspended: 'membre suspendu', former: 'ancien membre' };
        var many = { full: 'membres de plein droit', associate: 'membres associés', observer: 'observateurs', candidate: 'candidats', suspended: 'membres suspendus', former: 'anciens membres' };
        return n + ' ' + (n <= 1 ? one[k] : many[k]);
      }
    }
  };

  /* ======================= ESPAÑOL ======================= */
  I18N.es = {
    name: 'Español', htmlLang: 'es', numberLocale: 'es-ES',
    ui: {
      title: 'Organization Wikibox Emulator — Alianzas y organizaciones supranacionales',
      description: 'Crea fichas al estilo de Wikipedia para alianzas, bloques y organizaciones supranacionales — reales o ficticias.',
      subtitle: 'Alianzas y organizaciones supranacionales',
      language: 'Idioma',
      presets: 'Plantillas…', presetsTitle: 'Cargar una plantilla',
      new: 'Nueva', newTitle: 'Empezar desde cero',
      library: 'Biblioteca', libraryTitle: 'Fichas guardadas en este navegador',
      save: 'Guardar', saveTitle: 'Guardar en la biblioteca de este navegador',
      copyLink: 'Copiar enlace', copyLinkTitle: 'Generar enlace para compartir',
      export: 'Exportar ▾', import: 'Importar', importTitle: 'Importar archivo JSON',
      theme: 'Cambiar tema claro/oscuro',
      exPng: 'Imagen PNG', exWikitext: 'Wikitexto (plantilla)', exHtml: 'HTML de la ficha', exJson: 'Archivo JSON', exView: 'Abrir solo la ficha',
      tabArticle: 'Artículo', tabBox: 'Solo la ficha',
      hint: 'Los cambios aparecen en tiempo real y se guardan automáticamente en este navegador.',
      wikiSub: 'De Wikipedia, la enciclopedia libre (emulación).',
      footer: 'Organization Wikibox Emulator · hecho para funcionar al 100 % en GitHub Pages',
      viewBanner: 'Vista de la ficha.', editHere: 'Editar en Organization Wikibox Emulator',
      upload: 'Subir imagen desde el ordenador', clearImg: 'Quitar imagen', embedded: 'imagen incrustada',
      up: 'Subir', down: 'Bajar', remove: 'Quitar',
      open: 'Abrir', del: 'Eliminar', confirm: '¿Confirmar?', noneSwatch: 'Ninguno (por defecto en Wikipedia)', close: 'Cerrar',
      editor: 'Editor', preview: 'Vista previa'
    },
    sec: {
      ident: 'Identificación', symbols: 'Símbolos y mapa', hq: 'Sede, idiomas y gentilicio', members: 'Miembros',
      leaders: 'Liderazgo y gobierno', history: 'Historia', areaPop: 'Superficie y población',
      economy: 'Economía y desarrollo', other: 'Otra información', custom: 'Campos personalizados',
      article: 'Texto del artículo', settings: 'Ajustes'
    },
    f: {
      name: 'Nombre oficial', nativeName: 'Nombre en otros idiomas (uno por línea)', abbreviation: 'Sigla',
      type: 'Tipo de organización', headerColor: 'Color del título (opcional — Wikipedia no lo usa)',
      flag: 'Bandera', flagCaption: 'Pie de la bandera', emblem: 'Emblema / logotipo', emblemCaption: 'Pie del emblema',
      motto: 'Lema', anthem: 'Himno', map: 'Mapa', mapCaption: 'Pie del mapa',
      hqLabel: 'Etiqueta de la sede', headquarters: 'Sede', largestCity: 'Ciudad más poblada',
      languagesOfficial: 'Idiomas oficiales', languagesWorking: 'Idiomas de trabajo', demonym: 'Gentilicio',
      membershipLabel: 'Título de la sección', collapseMembers: 'Lista plegable',
      legislature: 'Órgano legislativo / deliberativo', upperHouse: 'Cámara alta', lowerHouse: 'Cámara baja',
      establishedLabel: 'Título de la sección',
      area: 'Superficie total (km²)', waterPct: 'Agua (%)', population: 'Población', populationYear: 'Año de la estimación',
      gdpPpp: 'PIB (PPA) — total', gdpPppPerCapita: 'PIB (PPA) — per cápita', gdpPppYear: 'PIB (PPA) — año',
      gdpNominal: 'PIB nominal — total', gdpNominalPerCapita: 'PIB nominal — per cápita', gdpNominalYear: 'PIB nominal — año',
      hdi: 'IDH (de 0 a 1)', hdiYear: 'IDH — año',
      currency: 'Moneda', timezone: 'Huso horario', callingCode: 'Prefijo telefónico', tld: 'Dominio de Internet', website: 'Sitio web',
      lead: 'Introducción del artículo (junto a la ficha)',
      textSize: 'Tamaño del texto (como en Vector 2022)', labelLang: 'Idioma de las etiquetas de la ficha', numberLocale: 'Formato de números'
    },
    h: {
      type: 'Ej.: alianza militar, unión aduanera, organización intergubernamental',
      hqLabel: 'Ej.: Sede, Secretaría, Cuartel general, Capital administrativa',
      establishedLabel: 'Ej.: Fundación, Formación, Historia',
      area: 'Solo números, para formato y densidad automáticos.',
      population: 'Solo números, para formato automático.',
      image: 'Pega una URL (ej.: <code>https://commons.wikimedia.org/wiki/Special:FilePath/Archivo.svg</code>) o sube un archivo.',
      lead: 'Usa <code>[[enlace]]</code>, <code>[[destino|texto]]</code>, <code>\'\'\'negrita\'\'\'</code> y <code>\'\'cursiva\'\'</code>. Una línea en blanco separa párrafos.',
      custom: 'Añade cualquier fila extra. Deja el <b>valor</b> vacío para crear un <b>grupo</b>; las filas siguientes serán subelementos «•».'
    },
    rep: {
      memberName: 'Nombre del miembro', memberFlag: 'URL de la bandera', memberStatus: 'Estatus', memberSince: 'Desde', addMember: '+ Añadir miembro',
      leaderTitle: 'Cargo', leaderName: 'Nombre', addLeader: '+ Añadir líder',
      eventName: 'Evento', eventDate: 'Fecha', addEvent: '+ Añadir evento',
      customLabel: 'Etiqueta', customValue: 'Valor (vacío = grupo)', addCustom: '+ Añadir fila'
    },
    statusOpt: { full: 'Miembro pleno', associate: 'Asociado', candidate: 'Candidato', observer: 'Observador', suspended: 'Suspendido', former: 'Antiguo miembro' },
    opt: {
      collapseAuto: 'Automático (plegar si > 12)', collapseOpen: 'Siempre desplegada', collapseClosed: 'Siempre plegada',
      sizeSmall: 'Pequeño — 14px', sizeStandard: 'Estándar — 16px'
    },
    bulk: { summary: 'Añadir varios miembros a la vez', placeholder: 'Un miembro por línea. Opcional: Nombre | URL de la bandera | estatus | desde', button: 'Añadir a la lista' },
    msg: {
      newBlank: 'Nueva ficha en blanco.', presetLoaded: 'Plantilla cargada: ', linkCopied: '¡Enlace copiado!',
      imagesOmitted: function (n) { return ' (se omitieron ' + n + ' imagen(es) subida(s) — usa URL para incluirlas.)'; },
      shareFail: 'No se pudo leer el enlace compartido.', decompress: 'El navegador no admite descompresión.',
      imageLarge: 'Imagen grande (> 1,5 MB). Mejor usa una URL para enlaces compartibles.',
      pngWorking: 'Generando imagen…', pngDone: 'PNG exportado.',
      pngFail: function (e) { return 'No se pudo generar el PNG: ' + e + '. Las imágenes de sitios sin CORS pueden bloquear la exportación.'; },
      jsonInvalid: 'JSON no válido.', imported: 'Archivo importado.',
      libSaved: 'Guardado en la biblioteca del navegador.', libUpdated: 'Actualizado en la biblioteca.',
      libNoSpace: 'Almacenamiento del navegador lleno. Exporta en JSON.', libStripped: 'Guardado (se omitieron imágenes demasiado grandes).',
      libEmpty: 'Aún no hay fichas guardadas. Usa <b>Guardar</b> para conservar la actual.', libTitle: 'Biblioteca (en este navegador)',
      loaded: 'Ficha cargada.', untitled: 'Sin nombre',
      wtTitle: 'Wikitexto', wtHelp: 'Parámetros según <code>{{Infobox geopolitical organization}}</code>. Ajusta el nombre de la plantilla a la wiki de destino.',
      downloadTxt: 'Descargar .txt', copy: 'Copiar', wtCopied: 'Wikitexto copiado.', manualCopy: 'Copia manualmente',
      added: function (n) { return n + ' miembro(s) añadido(s).'; },
      contentKept: 'Interfaz traducida. Tu contenido se mantuvo — cambia el idioma de las etiquetas en Ajustes si quieres.'
    },
    defaults: { hqLabel: 'Sede', membershipLabel: 'Miembros', establishedLabel: 'Fundación', flagCaption: 'Bandera', emblemCaption: 'Emblema', orgName: 'Nombre de la organización' },
    lead: function (s) {
      return "La '''" + s.name + "'''" + (s.abbreviation ? " ('''" + s.abbreviation + "''')" : '') + ' es ' +
        (s.type ? 'una ' + lc(s.type) : 'una organización supranacional') + (s.headquarters ? ' con sede en ' + s.headquarters : '') + '.';
    },
    ib: {
      type: 'Tipo', largestCity: 'Ciudad más poblada', langOfficial: 'Idiomas oficiales', langWorking: 'Idiomas de trabajo',
      demonym: 'Gentilicio', leaders: 'Líderes', legislature: 'Legislatura', upperHouse: 'Cámara alta', lowerHouse: 'Cámara baja',
      area: 'Superficie', total: 'Total', water: 'Agua (%)', population: 'Población', density: 'Densidad',
      gdpPpp: 'PIB (PPA)', gdpNominal: 'PIB (nominal)', perCapita: 'Per cápita', hdi: 'IDH', currency: 'Moneda',
      timezone: 'Huso horario', callingCode: 'Prefijo telefónico', tld: 'Dominio de Internet', website: 'Sitio web',
      motto: 'Lema', anthem: 'Himno', show: 'mostrar', hide: 'ocultar',
      estimate: function (y) { return y ? 'Estimación ' + y : 'Estimación'; },
      gdpEstimate: function (y) { return 'Estimación ' + y; },
      hdiCat: ['muy alto', 'alto', 'medio', 'bajo'],
      count: function (k, n) {
        var one = { full: 'miembro pleno', associate: 'miembro asociado', observer: 'observador', candidate: 'candidato', suspended: 'miembro suspendido', former: 'antiguo miembro' };
        var many = { full: 'miembros plenos', associate: 'miembros asociados', observer: 'observadores', candidate: 'candidatos', suspended: 'miembros suspendidos', former: 'antiguos miembros' };
        return n + ' ' + (n === 1 ? one[k] : many[k]);
      }
    }
  };

  function lc(t) { t = String(t || ''); return t.charAt(0).toLowerCase() + t.slice(1); }

  window.WBX_I18N = I18N;
  window.WBX_LANGS = ['pt', 'en', 'ru', 'fr', 'es'];
})();
