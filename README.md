# 🗂️ Organization Wikibox Emulator — Alianças e Organizações Supranacionais

**🌐 [Português](#-português) · [English](#-english) · [Русский](#-русский) · [Français](#-français) · [Español](#-español)**

## 🇧🇷 Português

Editor visual de **infoboxes (wikiboxes) no estilo Wikipédia** para alianças militares, blocos econômicos, uniões políticas e organizações supranacionais — reais ou fictícias. Ideal para *worldbuilding*, história alternativa, RPG e projetos de estudo.

O projeto é **100% estático** (HTML + CSS + JavaScript puro, sem build, sem servidor, sem dependências obrigatórias). Ele roda e é acessado **inteiramente a partir do GitHub**, via GitHub Pages.

---

## ✨ Funcionalidades

- **Wikibox visualmente idêntico ao da Wikipédia**: reproduz a marcação e o CSS de `{{Infobox geopolitical organization}}` / `{{Infobox country}}` (bordas entre linhas, subitens “•”, listas recolhíveis com [expandir]/[esconder], bandeirinhas no padrão `{{flagicon}}`, link externo com ícone), com tamanho de texto Pequeno (14px) ou Padrão (16px) como no Vector 2022.
- **Pré-visualização em tempo real**, dentro de uma página de artigo emulada (ou sozinho, na aba “Só o wikibox”).
- **Campos completos** de organização geopolítica: nome em várias línguas, sigla, tipo, bandeira, emblema, lema, hino, mapa, sede, línguas, gentílico, liderança, legislatura, eventos de fundação, área, população (densidade calculada automaticamente), PIB PPC/nominal, IDH (com categoria automática), moeda, fuso, DDI, TLD e website.
- **Lista de membros** com bandeira, status (pleno, associado, candidato, observador, suspenso, ex-membro) e ano de adesão — agrupada por status e recolhível, como na Wikipédia. Inclui **adição em massa** (um por linha: `Nome | URL da bandeira | status | desde`).
- **Campos personalizados**: qualquer linha extra; deixe o valor vazio para criar um cabeçalho de seção.
- **Mini-wikitexto** nos campos: `[[link]]`, `[[alvo|texto]]`, `'''negrito'''`, `''itálico''`.
- **5 idiomas — português, inglês, russo, francês e espanhol**: interface, rótulos do wikibox (com plural correto, inclusive o russo), modelos de exemplo e texto do artigo. Troque pelo seletor **PT · EN · RU · FR · ES** no topo ou acesse direto `/pt/`, `/en/`, `/ru/`, `/fr/`, `/es/`.
- **Destaque colorido do título** opcional (desligado por padrão, como na Wikipédia) e formatação numérica por localidade.
- **Links compartilháveis**: todo o wikibox é comprimido dentro da própria URL (`#s=…`). Não há banco de dados — quem abrir o link vê exatamente o mesmo wikibox.
- **Modo visualização** (`#view&s=…`) para mostrar apenas o wikibox, ótimo para embutir ou apresentar.
- **Exportação** em PNG, HTML autônomo, JSON e **wikitexto** (`{{Infobox geopolitical organization}}`).
- **Importação** de JSON, **biblioteca local** (salva no navegador), salvamento automático e **tema claro/escuro**.
- **Modelos fictícios** prontos: união supranacional, aliança militar e bloco econômico histórico.

---

## 🚀 Publicando no GitHub Pages

### Opção A — mais simples (sem Actions)

1. Crie um repositório no GitHub (ex.: `organization-wikibox-emulator`).
2. Envie todos os arquivos deste projeto para a branch `main` (pelo botão **Add file → Upload files** do próprio GitHub, ou via `git push`).
3. Vá em **Settings → Pages**.
4. Em **Build and deployment → Source**, escolha **Deploy from a branch**, selecione `main` e a pasta `/ (root)`. Salve.
5. Em cerca de um minuto o site estará em `https://SEU-USUARIO.github.io/organization-wikibox-emulator/`.

Endereços por idioma (funcionam automaticamente no GitHub Pages):

| Idioma | Endereço |
|---|---|
| Português | `https://SEU-USUARIO.github.io/organization-wikibox-emulator/pt/` |
| English | `https://SEU-USUARIO.github.io/organization-wikibox-emulator/en/` |
| Русский | `https://SEU-USUARIO.github.io/organization-wikibox-emulator/ru/` |
| Français | `https://SEU-USUARIO.github.io/organization-wikibox-emulator/fr/` |
| Español | `https://SEU-USUARIO.github.io/organization-wikibox-emulator/es/` |

Sem idioma no endereço, o site usa o idioma do navegador (ou o último escolhido). Também funciona `?lang=en`, `?lang=ru` etc.

### Opção B — com GitHub Actions (já incluído)

O arquivo `.github/workflows/pages.yml` publica o site automaticamente a cada *push* na `main`.

1. Envie os arquivos para a branch `main`.
2. Em **Settings → Pages → Source**, escolha **GitHub Actions**.
3. Acompanhe a publicação na aba **Actions**.

> O arquivo `.nojekyll` garante que o GitHub Pages sirva os arquivos exatamente como estão.

### Testando localmente (opcional)

Basta abrir o `index.html` no navegador. Para testar o link compartilhável e a exportação PNG com imagens externas, prefira um servidor local:

```bash
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

---

## 🧭 Como usar

1. Escolha um **modelo** no menu “Modelos…” ou clique em **Novo** para começar do zero.
2. Preencha as seções do editor à esquerda; o wikibox atualiza ao vivo à direita.
3. Para imagens, cole uma URL — o Wikimedia Commons funciona bem com o formato
   `https://commons.wikimedia.org/wiki/Special:FilePath/Nome_do_arquivo.svg` — ou envie um arquivo do computador.
4. Clique em **Copiar link** para compartilhar, ou use **Exportar** para PNG, HTML, JSON ou wikitexto.

### Dicas

- **Trocar de idioma** traduz a interface na hora. Se você estiver com um modelo ainda não editado, ele é recarregado no novo idioma; se já editou o conteúdo, ele é mantido — e você pode mudar só o idioma dos rótulos do wikibox em **Configurações**.
- Links compartilháveis guardam o idioma (`?lang=…`), então quem abrir verá a mesma versão.
- **Área** e **População** aceitam apenas números para que a formatação e a densidade sejam calculadas automaticamente; qualquer outro texto é exibido como está.
- Imagens **enviadas do computador** ficam guardadas no navegador, mas são **omitidas dos links compartilháveis** quando grandes (para manter a URL curta). Para compartilhar, prefira imagens por URL.
- A exportação PNG usa a biblioteca [html2canvas](https://html2canvas.hertzen.com/), carregada sob demanda via CDN apenas quando você clica em exportar. Imagens de sites que não permitem CORS podem impedir a captura.

---

## 🗃️ Estrutura

```
.
├── index.html                 # página principal
├── pt/ en/ ru/ fr/ es/        # endereços curtos por idioma
├── css/style.css              # estilos da interface e do wikibox
├── js/i18n.js                 # traduções (interface + rótulos do wikibox)
├── js/presets.js              # modelos de exemplo (fictícios), nos 5 idiomas
├── js/app.js                  # editor, renderização, links e exportações
├── .github/workflows/pages.yml# publicação automática (opcional)
├── .nojekyll
├── LICENSE
└── README.md
```

### Formato JSON

Os arquivos exportados são objetos simples com os mesmos nomes de campos do editor, por exemplo:

```json
{
  "name": "Confederação Boreal",
  "abbreviation": "CB",
  "type": "União política e econômica supranacional",
  "headerColor": "#b0c4de",
  "members": [
    { "name": "[[República de Valmora]]", "flag": "https://…", "status": "full", "since": "1961" }
  ],
  "leaders": [{ "title": "Presidente do Conselho", "name": "[[Ingrid Saltvik]]" }],
  "events": [{ "event": "[[Tratado de Valmora]]", "date": "14 de março de 1961" }]
}
```

Valores de `status`: `full`, `associate`, `candidate`, `observer`, `suspended`, `former`.
Valores de `labelLang`: `pt`, `en`, `ru`, `fr`, `es`.

### Adicionando outro idioma

1. Em `js/i18n.js`, copie o bloco de um idioma (ex.: `I18N.en = { … }`), troque a chave (ex.: `I18N.de`) e traduza os textos.
2. Acrescente o código em `window.WBX_LANGS`.
3. (Opcional) Em `js/presets.js`, a função `T(pt, en, ru, fr, es)` define os textos dos modelos — acrescente o novo idioma ali; sem isso, os modelos usam o texto em português.
4. (Opcional) Crie a pasta `de/` copiando `en/index.html` e trocando `en` por `de`.

---

## 📄 Licença

As regras de estilo do wikibox foram reproduzidas a partir de `MediaWiki:Common.css` e `Template:Infobox country/styles.css`, conteúdo da Wikipédia disponibilizado sob [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).


Distribuído sob a licença MIT — veja [`LICENSE`](LICENSE).
O visual é uma emulação inspirada nas infoboxes da Wikipédia; este projeto não é afiliado à Wikimedia Foundation.

---

## 🇬🇧 English

**Organization Wikibox Emulator** is a visual editor for **Wikipedia-style infoboxes** for military alliances, economic blocs, political unions and supranational organizations — real or fictional. It is **100% static** (plain HTML, CSS and JavaScript, no build step, no server), so it runs and is accessed **entirely from GitHub** via GitHub Pages.

- Infobox that looks the same as Wikipedia’s `{{Infobox geopolitical organization}}`, with a live preview inside an emulated article page.
- Full set of fields, a member list grouped by status with collapsible [show]/[hide] lists, custom rows and mini-wikitext (`[[link]]`, `'''bold'''`, `''italic''`).
- Shareable links (the whole infobox is compressed into the URL), view-only mode, and export to PNG, HTML, JSON and wikitext.
- 5 languages: Portuguese, English, Russian, French and Spanish — switch with **PT · EN · RU · FR · ES** or open `/en/` directly.

**Publish:** upload the files to a repository’s `main` branch, then go to **Settings → Pages → Deploy from a branch → `main` / root** (or pick **GitHub Actions**, which uses the included workflow). The English version will be at `https://YOUR-USER.github.io/REPO/en/`.

## 🇷🇺 Русский

**Organization Wikibox Emulator** — визуальный редактор **карточек в стиле Википедии** для военных союзов, экономических блоков, политических союзов и наднациональных организаций, реальных или вымышленных. Проект **полностью статический** (чистые HTML, CSS и JavaScript, без сборки и сервера), поэтому он работает и открывается **целиком с GitHub** через GitHub Pages.

- Карточка, которая выглядит так же, как шаблон `{{Infobox geopolitical organization}}` в Википедии, с предпросмотром в эмулированной статье.
- Полный набор полей, список членов по статусам со сворачиванием [показать]/[скрыть], свои строки и мини-викитекст.
- Ссылки для обмена (вся карточка хранится в URL), режим просмотра, экспорт в PNG, HTML, JSON и викитекст.
- 5 языков: португальский, английский, русский, французский и испанский — переключатель **PT · EN · RU · FR · ES** или адрес `/ru/`.

**Публикация:** загрузите файлы в ветку `main` репозитория и выберите **Settings → Pages → Deploy from a branch → `main` / root** (или **GitHub Actions** — workflow уже включён). Русская версия будет доступна по адресу `https://ВАШ-ПОЛЬЗОВАТЕЛЬ.github.io/РЕПОЗИТОРИЙ/ru/`.

## 🇫🇷 Français

**Organization Wikibox Emulator** est un éditeur visuel d’**infobox de style Wikipédia** pour des alliances militaires, des blocs économiques, des unions politiques et des organisations supranationales — réelles ou fictives. Il est **100 % statique** (HTML, CSS et JavaScript purs, sans compilation ni serveur) : il fonctionne et s’ouvre **entièrement depuis GitHub** via GitHub Pages.

- Infobox au même rendu que le modèle `{{Infobox geopolitical organization}}` de Wikipédia, avec aperçu en direct dans un article émulé.
- Ensemble complet de champs, liste des membres par statut avec listes [dérouler]/[enrouler], lignes personnalisées et mini-wikicode.
- Liens partageables (toute l’infobox est compressée dans l’URL), mode lecture seule, export en PNG, HTML, JSON et wikicode.
- 5 langues : portugais, anglais, russe, français et espagnol — sélecteur **PT · EN · RU · FR · ES** ou adresse `/fr/`.

**Publication :** envoyez les fichiers sur la branche `main` d’un dépôt, puis **Settings → Pages → Deploy from a branch → `main` / root** (ou **GitHub Actions**, avec le workflow inclus). La version française sera à `https://VOTRE-UTILISATEUR.github.io/DEPOT/fr/`.

## 🇪🇸 Español

**Organization Wikibox Emulator** es un editor visual de **fichas al estilo de Wikipedia** para alianzas militares, bloques económicos, uniones políticas y organizaciones supranacionales — reales o ficticias. Es **100 % estático** (HTML, CSS y JavaScript puros, sin compilación ni servidor), así que funciona y se accede **por completo desde GitHub** mediante GitHub Pages.

- Ficha con el mismo aspecto que la plantilla `{{Infobox geopolitical organization}}` de Wikipedia, con vista previa en vivo dentro de un artículo emulado.
- Conjunto completo de campos, lista de miembros por estatus con listas [mostrar]/[ocultar], filas personalizadas y mini-wikitexto.
- Enlaces para compartir (toda la ficha se comprime en la URL), modo solo lectura y exportación a PNG, HTML, JSON y wikitexto.
- 5 idiomas: portugués, inglés, ruso, francés y español — selector **PT · EN · RU · FR · ES** o dirección `/es/`.

**Publicación:** sube los archivos a la rama `main` de un repositorio y ve a **Settings → Pages → Deploy from a branch → `main` / root** (o elige **GitHub Actions**, con el workflow incluido). La versión en español estará en `https://TU-USUARIO.github.io/REPO/es/`.

---

<p align="center"><strong>Powered by Patheon Team</strong></p>
