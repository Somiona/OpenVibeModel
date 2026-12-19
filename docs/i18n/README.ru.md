<div align="center">

# OpenVibeModel

**Сотворчество с AI Coding Agent в Blender: нативный, управляемый пайплайн для создания действительно редактируемых и красивых 3D-моделей**

<sub>19 ортогональных навыков по зонам ответственности · Единая живая сцена на переднем плане · Двухконтурная приёмка (эстетика + инженерия) · Совместимость с Claude Code / Codex / Cursor / Antigravity / Astra 6.3 · Установка одной командой через <code>npx skills</code></sub>

<br />

[![Code & Skills: MIT](https://img.shields.io/badge/Code%20%26%20Skills-MIT-2563eb?style=flat-square)](../../LICENSE)
[![Examples: CC BY-NC-SA 4.0](https://img.shields.io/badge/Examples-CC%20BY--NC--SA%204.0-64748b?style=flat-square)](../../examples/LICENSE)
[![npx skills](https://img.shields.io/badge/npx%20skills-19%20skills-10b981?style=flat-square)](#быстрый-старт)
[![CI](https://img.shields.io/github/actions/workflow/status/Somiona/OpenVibeModel/check.yml?style=flat-square&label=CI)](https://github.com/Somiona/OpenVibeModel/actions/workflows/check.yml)

<br />

[简体中文](../../README.md) &nbsp;·&nbsp; [English](README.en.md) &nbsp;·&nbsp; [日本語](README.ja.md) &nbsp;·&nbsp; **Русский** &nbsp;·&nbsp; [Français](README.fr.md)

<br />

[Быстрый старт](#быстрый-старт) &nbsp;·&nbsp; [Пайплайн и навыки](#19-навыков-рабочего-процесса) &nbsp;·&nbsp; [Аддоны Blender](../../BLENDER_ADDONS.md) &nbsp;·&nbsp; [Кейс Snow](../../examples/snow/README.md) &nbsp;·&nbsp; [Дневник рождения Snow](#дневник-рождения-snow) &nbsp;·&nbsp; [Разбор ошибок](../lessons.md) &nbsp;·&nbsp; [Участие](CONTRIBUTING.ru.md)

</div>

<br />

<table>
  <tr>
    <td width="47%" align="center">
      <a href="../../examples/snow/input/concept.webp"><img src="../../examples/snow/input/concept.webp" alt="2D-концепт персонажа Snow" width="100%" /></a><br />
      <sub><b>Вход</b> · 2D-концепт персонажа</sub>
    </td>
    <td width="23%" align="center">
      <a href="../../examples/snow/output/Full.webp"><img src="../../examples/snow/output/Full.webp" alt="Blender полный рост с руками в карманах" width="100%" /></a><br />
      <sub><b>Выход</b> · Нативная сетка в полный рост</sub>
    </td>
    <td width="30%" align="center">
      <a href="../../examples/snow/output/Portrait.webp"><img src="../../examples/snow/output/Portrait.webp" alt="Blender лицо крупным планом" width="100%" /></a><br />
      <sub><b>Выход</b> · Взгляд и короткая морда крупно</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td align="center">
      <a href="../../examples/snow/output/Topology.webp"><img src="../../examples/snow/output/Topology.webp" alt="Квад-топология головы Snow: сверху фас, 3/4 и профиль; снизу крупный план основания уха, век и области рта" width="100%" /></a><br />
      <sub><b>Нативная квад-топология головы</b> · Синим отмечены петли век и глазниц, оранжевым — линия губ и морды; внизу крупный план основания уха, век и рта · <a href="../../examples/snow/output/Topology.webp">Открыть в полном разрешении</a></sub>
    </td>
  </tr>
</table>

<p align="center">
  <sub>Демо-кейс «<b>Snow</b>» создан с помощью <b>Astra 6.3</b> и нескольких итераций ручной обратной связи (© Gelercatty · <a href="../../examples/LICENSE">CC BY-NC-SA 4.0</a>). Только для демонстрации методики, не используется как база для новых персонажей.</sub>
</p>

<details>
<summary><b>Развернуть больше кадров: голова без волос в трёх ракурсах и диапазон мимики</b></summary>
<br />

| Сравнение полного образа и головы без волос (фас / 3/4 / профиль) |
| :---: |
| [![Сравнение полного образа и головы без волос](../../examples/snow/output/Face.webp)](../../examples/snow/output/Face.webp) |

| Диапазон взгляда, наклона головы и мимики рта |
| :---: |
| [![Диапазон мимики](../../examples/snow/output/Expressions.webp)](../../examples/snow/output/Expressions.webp) |

Подробный разбор см. в [кейсе Snow](../../examples/snow/README.md) и [разборе ошибок](../lessons.md).

</details>

## Дневник рождения Snow!

Как Snow шагнул со страницы концепт-арта в 3D? Здесь мы день за днём записываем детали, которые переделывали, идеи, которые проверили и отбросили, и самые показательные кадры со сборки модели.

**[2026-12-19 · Snow, прижми гитару чуть ближе](../../proj/snow/2026-12-19/README.md)**

Когда кисть опускалась, а локоть поднимался, плечо проваливалось. Сбоку заметили ещё одну деталь. Между гитарой и карманом худи оставалось почти два сантиметра.

[12-18 · Примерка худи](../../proj/snow/2026-12-18/README.md) · [По пути одной струны](../../proj/snow/2026-12-18/README.md#顺着一根弦做一把琴) · [От стойки до игры на гитаре](../../docs/lessons.md#从站姿到演奏)

[Читать весь дневник →](../../proj/snow/README.md)

<br />

> [!IMPORTANT]
> **🤖 Если вы Coding Agent (Claude Code / Codex / Cursor / Antigravity / Astra 6.3 и др.) — прочтите это сначала**
>
> Получив задачу на 3D-моделирование, рестайлинг, локальную правку формы, риггинг/шейдинг или аудит сетки, выполняйте следующие 4 шага:
>
> 1. **Установите навыки или откройте главный хаб**: выполните `npx skills add Somiona/OpenVibeModel`, чтобы установить все 19 плоских навыков рабочего процесса; если вы уже в этом репозитории, сначала прочтите [`AGENTS.md`](../../AGENTS.md) и [`skills/ovm-core/SKILL.md`](../../skills/ovm-core/SKILL.md) (остальные навыки подбираются динамически под задачу; режим ручного наставничества [`ovm-teach`](../../skills/ovm-teach/SKILL.md) включается только по явному запросу пользователя об обучении).
> 2. **Перед правкой модели пройдите подготовку среды (Setup Chore)**: обследуйте текущую структуру проекта пользователя и зафиксируйте минимальную карту (не переставляйте каталоги без спроса), проверьте `blender --version` (рекомендуется 5.1+), по [`environment-and-mcp.md`](../../skills/ovm-core/references/environment-and-mcp.md) предложите и помогите настроить двойной MCP (**официальный `9876` / `blender-official`** + **комьюнити `9877` / `blender-community`**), а также по таблице аддонов `ovm-core` предложите полный подходящий под задачу набор бесплатных open-source аддонов (отдавая приоритет установленным аддонам везде, где они проще и чище ручного `bpy`) — никогда не уходите молча в фоновые скрипты без согласия пользователя. Изучите все референсы и при необходимости запустите [`ovm-board`](../../skills/ovm-board/SKILL.md) (просто отдайте локальный URL в чат, не открывая браузер принудительно).
> 3. **Работайте в единой живой сцене на переднем плане и держите нативный контроль**: 3D-моделирование — это не Git worktree. Единственная живая рабочая площадка — открытый у пользователя `.blend`: вносите правки в реальном времени через MCP + `bpy`/`bmesh` с обязательным `ed.undo_push` для нативного отката. Если `is_dirty == True`, воспринимайте сцену как свежую базу пользователя, а не как повод плодить копии `-02.blend` (фоновый режим допустим лишь для read-only аудита, рендера или явного схождения после параллельного поиска вариантов). Свободно комбинируйте скульпт/воксельный блокаут, нативные квады и hard-surface/CAD по смыслу формы; **запрещено** импортировать готовые сторонние модели, вызывать «однокликовые» 3D-генераторы или прятать щели за воксельным ремешем и аксессуарами.
> 4. **Двухконтурная замкнутая приёмка (эстетика + инженерия)**: силуэт и визуальное впечатление проверяются через [`ovm-review-aesthetic`](../../skills/ovm-review-aesthetic/SKILL.md) в многоракурсных рендерах (поддерживается независимый субагент без контекста моделирования и непрерывный цикл схождения «ревью → правка → ревью»; для динамики предпочтительно нативное видео, иначе адаптивные контакт-листы), а топология и деформации — через профильные скрипты [`ovm-review-tech`](../../skills/ovm-review-tech/SKILL.md) ([`check_quad_mesh.py`](../../skills/ovm-review-tech/scripts/check_quad_mesh.py), [`pose_audit.py`](../../skills/ovm-review-tech/scripts/pose_audit.py) и др.). Никогда не подменяйте «красиво для человеческого глаза» фразой «скрипт отработал без ошибок».

---

## Быстрый старт

Убедитесь, что локально установлен **Blender** (рекомендуется **5.1+**, команда `blender` в `PATH` или укажите путь агенту), и установите все навыки одной командой:

```sh
npx skills add Somiona/OpenVibeModel
# В Windows PowerShell 5.1 политика выполнения по умолчанию блокирует npx.ps1 — используйте:
npx.cmd skills add Somiona/OpenVibeModel
```

Установится **19 плоских ортогональных навыков**. В каждом навыке сохранены только принципы («Дао») и чёткие границы, а прозрачный YAML `description` позволяет агенту динамически комбинировать нужные навыки под текущую задачу — будь то визуальный ресёрч, достройка ортографических листов, скульпт с нуля, проработка лица/ротовой полости/причёски/одежды, hard-surface/CAD, NPR/Live3D-рендер, риггинг и актёрская мимика, 3D-печать и выкройки, смежные пайплайны Live2D / Blockbench (YSM) или независимая эстетическая и техническая приёмка — без засорения контекста всем справочником сразу.

<details>
<summary><b>Рекомендуется: настройка двойного Blender MCP (официальный <code>9876</code> + комьюнити <code>9877</code>, живое сотворчество в единой сцене)</b></summary>
<br />

Запустите оба аддона на разных портах — и агент подключится напрямую к вашему открытому окну `.blend`, сможет редактировать модель в реальном времени через MCP + `bpy`/`bmesh` с нативным Undo, искать по документации Blender Python API и снимать многоракурсные скриншоты (подробная установка, контракт отката и конфиги для Claude Code / Codex — в [environment-and-mcp.md](../../skills/ovm-core/references/environment-and-mcp.md)):

- **Официальный MCP (Blender 5.1+)**: установите официальное расширение Blender Lab `MCP`, задайте порт **`9876`** и имя конфигурации **`blender-official`**.
- **Комьюнити-MCP (Blender 3.0+)**: выполните `uvx mcp-for-blender install-addon`, смените порт на панели `N` в 3D-вьюпорте на **`9877`** и зарегистрируйте как **`blender-community`**.

```json
{
  "mcpServers": {
    "blender-official": {
      "command": "uvx",
      "args": ["--from", "git+https://projects.blender.org/lab/blender_mcp.git#subdirectory=mcp", "blender-mcp"],
      "env": { "BLENDER_MCP_HOST": "localhost", "BLENDER_MCP_PORT": "9876" }
    },
    "blender-community": {
      "command": "uvx",
      "args": ["mcp-for-blender", "--port", "9877"],
      "env": { "BLENDER_HOST": "localhost", "BLENDER_PORT": "9877" }
    }
  }
}
```

> Можно также просто написать агенту: «Настрой мне `blender-official` (9876) и `blender-community` (9877) по `environment-and-mcp.md` из OpenVibeModel».

</details>

<details>
<summary>Другие способы установки (выборочные навыки / <code>git clone</code> / офлайн-экспорт)</summary>
<br />

```sh
# Установить только навыки эстетического ревью и технического аудита (как универсальный двухконтурный QA для Blender)
npx skills add Somiona/OpenVibeModel --skill ovm-review-aesthetic --skill ovm-review-tech

# Без npx: клонируйте репозиторий напрямую и укажите путь агенту
git clone https://github.com/Somiona/OpenVibeModel.git

# Или экспортируйте 19 чистых каталогов навыков (только стандартная библиотека Python 3.9+; в Windows — py -3 или python)
python3 tools/export.py dist/
# Windows PowerShell:
py -3 tools/export.py dist/
```

</details>

### Готовые промпты (приложите референс или текущий проект и скопируйте)

**Моделирование персонажа или головы с нуля**

```text
Посмотри на приложенный референс и по пайплайну ovm-core из OpenVibeModel сначала проверь окружение и двойной Blender MCP, а затем собери в открытом Blender редактируемую модель головы (или замени на «модель в полный рост»). Сначала закрепи характер и силуэт с референса, невидимую спину оформи как обратимое предположение, а после эстетической и технической приёмки покажи сравнительные рендеры.
```

**Рестайлинг модели или визуальный ресёрч для согласования стиля**

```text
Хочу перевести текущий character.blend в более лёгкую аниме-игровую эстетику, сохранив характер оригинала, но сделав звериные уши и короткую морду — пока трудно сформулировать точное ощущение словами. Сначала через ovm-visual-research подбери несколько референсных подборок-сеток, чтобы согласовать направление, а потом итерируй прямо в открытом Blender.
```

**Точечная правка существующего `.blend`**

```text
Подключись к открытому у меня character.blend и по приложенному референсу и пометкам исправь только стык ушей и профиль затылка, зафиксировав глаза, рот и направление взгляда. После каждого шага оставляй нативную точку Undo, а по итогу покажи сравнение с тех же камер и QA-отчёт.
```

**Только двухконтурная проверка существующей модели (эстетика + инженерия)**

```text
Проведи для model.blend раздельное эстетическое ревью (ovm-review-aesthetic) и технический аудит (ovm-review-tech): сначала по многоракурсным clay- и шейдинг-рендерам отметь всё, что визуально режет глаз, а затем перечисли открытые границы, non-manifold геометрию, перевёрнутые нормали, проблемы весов и расхождения при Subdivision.
```

**Научиться ручному моделированию или дизайну персонажей (режим наставника)**

```text
Хочу сам научиться вручную прокладывать петли глазниц и стык ушей, не трогая мой основной проект. Через ovm-teach сделай безопасную учебную копию текущего character.blend, выдай небольшое упражнение на 15 минут и проверь мою работу после ручной правки.
```

---

## Почему не «однокликовые» AI-генераторы 3D?

Сервисы вроде Tripo и Meshy удобны для быстрых набросков, но выдают плотную, неудобную для доработки треугольную сетку, которую почти невозможно тонко поправить под художественный вкус. **OpenVibeModel идёт другим путём** — упаковывает эстетическую оценку, разные парадигмы моделирования (скульпт/воксельный блокаут, нативные квады, hard-surface/CAD), ремесло создания персонажей и профильные QA-скрипты в офлайн-навыки, чтобы Coding Agent в открытом Blender создавал с вами настоящие редактируемые ассеты:

| Критерий | AI-генераторы 3D в один клик | OpenVibeModel (Agent + нативный Blender) |
| :--- | :--- | :--- |
| **Качество сетки** | Плотные треугольники или воксельный ремеш, тяжело править | **Комбинация скульпт-блокаута, чистых квад-кейджей и точного hard-surface/CAD** — легко вернуться к любой вершине |
| **Формат работы** | Чёрный ящик: ждёте результат без возможности вмешаться | **Единая живая сцена на переднем плане**: прямое подключение к открытому Blender и нативный откат `Ctrl/Cmd+Z` на каждом шаге |
| **Эстетика и точечные правки** | «Гача»-перегенерация: поправил взгляд — поплыло всё лицо | **Независимое эстетическое ревью + блокировка защищённых зон** (править только уши или пряди, не трогая взгляд и силуэт) |
| **Диагностика проблем** | Непонятно, откуда клиппинг, заломы или развал рига | Профильные скрипты ([`check_quad_mesh.py`](../../skills/ovm-review-tech/scripts/check_quad_mesh.py), [`pose_audit.py`](../../skills/ovm-review-tech/scripts/pose_audit.py) и др.) и многоракурсные чек-листы |
| **Среда запуска** | Зависимость от облачных GPU и платных API | **Ядро 100% офлайн**: только локальный Blender и любой Coding Agent (онлайн-ресёрч включается лишь по запросу) |

---

## 19 навыков рабочего процесса

19 плоских навыков ортогонально разделены по осям: **ресёрч и рабочая доска → главный хаб и парадигмы моделирования → персонажи / LookDev / риггинг / производство → двухконтурная приёмка → смежные форматы / обучение / вклад в апстрим**. Агент сам комбинирует нужные навыки под задачу (`ovm-teach` вызывается только по явному запросу пользователя):

```mermaid
flowchart LR
    subgraph Pre["Ресёрч · Референсы · Визуальная доска"]
        VR["ovm-visual-research · Визуальный ресёрч"]
        RS["ovm-refsheet · Ортографика и 3D-блокаут"]
        IG["ovm-imgen · Промпты генерации изображений"]
        BD["ovm-board · Интерактивная визуальная доска"]
    end

    C["ovm-core · Хаб · Среда и MCP · Лексикон · Живая сцена"]

    subgraph Craft["Парадигмы моделирования и 3D-ремесло"]
        SC["ovm-blockout-sculpt · Скульпт и воксельный блокаут"]
        PT["ovm-poly-topology · Нативные квады и ретопология"]
        HS["ovm-hardsurface · Hard-surface и CAD"]
        HF["ovm-head-face · Голова, лицо, рот и причёски"]
        BW["ovm-body-wardrobe · Тело, лапы, хвост и одежда"]
        LD["ovm-lookdev · Материалы, рендер и NPR"]
        RP["ovm-rig-perform · Риг, веса и актёрская мимика"]
        FB["ovm-fabricate · 3D-печать и выкройки"]
    end

    subgraph Loop["Двухконтурная приёмка · Смежные · Обучение · Вклад"]
        RA["ovm-review-aesthetic · Эстетическое ревью и цикл"]
        RT["ovm-review-tech · Профильный технический аудит"]
        L2["ovm-live2d / ovm-blockbench · Смежные пайплайны"]
        TC["ovm-teach · Наставник по ручному моделированию"]
        CT["ovm-contribute · Обезличенный вклад в апстрим"]
    end

    Pre --> C
    IG -. Компиляция промптов .-> RS
    C --> Craft
    Craft --> RA
    Craft --> RT
    RA -. Непрерывный цикл правок .-> Craft
    BD -. Сверка и пометки на всех этапах .-> RA
    C -. Кросс-медиа пайплайны .-> L2
    TC -. Проверка на безопасной копии .-> RT
    RA -. Оформление находок .-> CT
```

### Хаб, ресёрч, референсы и интерактивная доска

| Навык | Триггер и назначение | Ключевые материалы и скрипты |
| :--- | :--- | :--- |
| [**`ovm-core`**](../../skills/ovm-core/SKILL.md) | **Главный хаб**: Setup Chore, единая живая сцена, маршрутизация между навыками и экономия токенов | [Среда и двойной MCP (с проверенным Undo)](../../skills/ovm-core/references/environment-and-mcp.md), [чтение референсов](../../skills/ovm-core/references/reference-reading.md), [открытый визуальный лексикон](../../skills/ovm-core/references/visual-lexicon.md), [связка «намерение → инструменты»](../../skills/ovm-core/references/intent-to-tooling.md), [`scene_probe.py`](../../skills/ovm-core/scripts/scene_probe.py) |
| [**`ovm-visual-research`**](../../skills/ovm-visual-research/SKILL.md) | Размытое ТЗ, поиск визуальных ориентиров, сканирование экосистемы и поуровневое досье | [Сканирование экосистемы и семиотика](../../skills/ovm-visual-research/references/ecosystem-scouting-and-semiotics.md), [визуальная курация и уровни L0/L1/L2](../../skills/ovm-visual-research/references/visual-curation-and-benchmarking.md) |
| [**`ovm-board`**](../../skills/ovm-board/SKILL.md) | Локальная инкрементальная визуальная доска на весь цикл: ассеты, линейка пропорций, наложение, Draw-Over и карточки | Совместимость с любой структурой (`init --minimal`), единый `workspace.json` + горячее обновление `board.py patch`, CoW-сохранение с защитой `409`, [board-schema.md](../../skills/ovm-board/references/board-schema.md), [`board.py`](../../skills/ovm-board/scripts/board.py) |
| [**`ovm-refsheet`**](../../skills/ovm-refsheet/SKILL.md) | Достройка ортографических видов (фас/профиль/спина) по одному арту, смена пропорций и 3D-блокаут → Paint-Over | [Гибридный путь через 3D-блокаут](../../skills/ovm-refsheet/references/blockout-hybrid.md), [лексикон стилей, пропорций и одежды](../../skills/ovm-refsheet/references/style-and-proportion-lexicon.md), [промпты ортографических листов](../../skills/ovm-refsheet/references/turnaround-prompts.md) |
| [**`ovm-imgen`**](../../skills/ovm-imgen/SKILL.md) | Базовая компиляция промптов для генерации и локальной правки изображений (GPT-Image и Nano Banana) | [GPT-Image](../../skills/ovm-imgen/references/gpt-image.md), [Nano Banana](../../skills/ovm-imgen/references/nano-banana.md), [локальные правки и консистентность между раундами](../../skills/ovm-imgen/references/editing-and-consistency.md) |

### Парадигмы моделирования и 3D-ремесло

| Навык | Триггер и назначение | Ключевые материалы и скрипты |
| :--- | :--- | :--- |
| [**`ovm-blockout-sculpt`**](../../skills/ovm-blockout-sculpt/SKILL.md) | Быстрый поиск крупных объёмов, воксельный/SDF-блокаут, скульпт и передача на ретопологию | [Пайплайн скульпт-блокаута](../../skills/ovm-blockout-sculpt/references/sculpt-blockout-workflow.md), [воксельный/SDF-набор масс](../../skills/ovm-blockout-sculpt/references/voxel-sdf-and-volumetric-massing.md), [передача на ретопо и связь с кейджем](../../skills/ovm-blockout-sculpt/references/retopo-handoff-and-cage-bridge.md) |
| [**`ovm-poly-topology`**](../../skills/ovm-poly-topology/SKILL.md) | Нативные контрольные сетки из вершин/рёбер/квадов, программирование BMesh, арифметика петель и чистая ретопология | [Нативные сетки и cage.py](../../skills/ovm-poly-topology/references/native-mesh-and-cage.md), [арифметика топологии и ретопо](../../skills/ovm-poly-topology/references/topology-arithmetic-and-retopo.md), [`cage.py`](../../skills/ovm-poly-topology/scripts/cage.py) |
| [**`ovm-hardsurface`**](../../skills/ovm-hardsurface/SKILL.md) | Меха, облегающая анатомическая броня, оружие, барочные рельефы и мост к параметрическому CAD | [Изогнутая броня и булевы операции](../../skills/ovm-hardsurface/references/carapace-and-booleans.md), [стилизованные и орнаментальные рельефы](../../skills/ovm-hardsurface/references/stylized-and-ornate-relief.md), [мост к build123d CAD](../../skills/ovm-hardsurface/references/cad-build123d-bridge.md), [`hardsurface_ops.py`](../../skills/ovm-hardsurface/scripts/hardsurface_ops.py) |
| [**`ovm-head-face`**](../../skills/ovm-head-face/SKILL.md) | Полный цикл головы: череп, сравнительная анатомия и Remix, глаза/рот, ротовая и носовая полости, уши и объёмные пряди волос | 15 профильных гайдов: [анатомия головы/шеи и Remix](../../skills/ovm-head-face/references/head-neck-anatomy.md) / [атлас реалистичной анатомии](../../skills/ovm-head-face/references/realistic-head-neck-anatomy.md), [ремесло глаз](../../skills/ovm-head-face/references/eye-craft.md), [ротовая и носовая полости](../../skills/ovm-head-face/references/oral-and-nasal-cavities.md), [короткая морда](../../skills/ovm-head-face/references/muzzle-short.md) / [длинная морда](../../skills/ovm-head-face/references/muzzle-long.md) / [нечеловеческие лицевые структуры](../../skills/ovm-head-face/references/nonhuman-facial-structures.md) / [человеческие лица](../../skills/ovm-head-face/references/anime-and-realistic-human.md) / [чиби и маскоты](../../skills/ovm-head-face/references/chibi-toy-and-mascot.md), [объёмные пряди и причёски](../../skills/ovm-head-face/references/hair-craft.md) / [7 пайплайнов волос](../../skills/ovm-head-face/references/hair-pipelines.md), [силуэт затылка и вид сверху](../../skills/ovm-head-face/references/rear-profile.md) |
| [**`ovm-body-wardrobe`**](../../skills/ovm-body-wardrobe/SKILL.md) | Анатомия и Remix тела/конечностей, стыки суставов, кисти/лапы/когти/подушечки/хвост и слоистая одежда | [Анатомия тела и Remix](../../skills/ovm-body-wardrobe/references/body-limb-anatomy-and-remix.md), [двуногое тело и суставы](../../skills/ovm-body-wardrobe/references/body-and-joints.md), [мосты и швы](../../skills/ovm-body-wardrobe/references/bridges-and-seams.md), [кисти, лапы, подушечки и хвост](../../skills/ovm-body-wardrobe/references/hands-feet-paws-tail.md), [слоистая одежда и складки](../../skills/ovm-body-wardrobe/references/wardrobe-and-folds.md), [контактные аксессуары и зазоры](../../skills/ovm-body-wardrobe/references/contacts-and-accessories.md) |
| [**`ovm-lookdev`**](../../skills/ovm-lookdev/SKILL.md) | UV/текстуры, гибрид NPR×PBR, сел-шейдинг / ощущение Live3D и 2D, рендеринг в Blender 5 | [Гибрид NPR×PBR](../../skills/ovm-lookdev/references/lookdev-npr-pbr-hybrid.md), [NPR/Live3D и 2D-эстетика](../../skills/ovm-lookdev/references/npr-live3d-and-2d-feel.md), [мех, кожа и экстремальные цвета](../../skills/ovm-lookdev/references/fur-skin-and-color-extremes.md), [UV и рендер в Blender 5](../../skills/ovm-lookdev/references/uv-textures-and-blender5-render.md) |
| [**`ovm-rig-perform`**](../../skills/ovm-rig-perform/SKILL.md) | Топология суставов, скелет, веса, PSD-корректоры, жёсткие механические констрейнты и двухконтурная мимика | [Топология суставов (4 SVG-схемы)](../../skills/ovm-rig-perform/references/joint-topology.md), [деформации и PSD](../../skills/ovm-rig-perform/references/deformation-and-psd.md), [вспомогательные кости и существа](../../skills/ovm-rig-perform/references/helper-bones-and-creatures.md), [бесцикловые жёсткие риги](../../skills/ovm-rig-perform/references/mechanical-rigid-rigs.md), [мимика и актёрская игра](../../skills/ovm-rig-perform/references/expressions-and-acting.md), 5 вспомогательных скриптов ([`rig_helpers.py`](../../skills/ovm-rig-perform/scripts/rig_helpers.py), [`weight_hygiene.py`](../../skills/ovm-rig-perform/scripts/weight_hygiene.py), [`avatar_prep.py`](../../skills/ovm-rig-perform/scripts/avatar_prep.py) и др.) |
| [**`ovm-fabricate`**](../../skills/ovm-fabricate/SKILL.md) | Подготовка к физическому производству: оболочки под 3D-печать / шарнирные куклы BJD и выкройки 3D→2D для шитья и фурсьютов | [Оболочки для 3D-печати и BJD](../../skills/ovm-fabricate/references/3d-print-shells-and-bjd.md), [построение швейных выкроек 3D→2D](../../skills/ovm-fabricate/references/3d-to-2d-sewing-patterning.md) |

### Двухконтурная приёмка, смежные пайплайны, обучение и вклад в сообщество

| Навык | Триггер и назначение | Ключевые материалы и скрипты |
| :--- | :--- | :--- |
| [**`ovm-review-aesthetic`**](../../skills/ovm-review-aesthetic/SKILL.md) | **Эстетический контур**: многоракурсные рендеры, критика без контекста моделирования, цикл «ревью → правка → ревью» | [Эстетическая критика и вкус](../../skills/ovm-review-aesthetic/references/aesthetic-critique-and-taste.md), [оценка формы и критерии остановки](../../skills/ovm-review-aesthetic/references/judgment-and-stopping.md), [визуальная проверка и перенос пометок](../../skills/ovm-review-aesthetic/references/visual-review.md), [`view_studio.py`](../../skills/ovm-review-aesthetic/scripts/view_studio.py) |
| [**`ovm-review-tech`**](../../skills/ovm-review-tech/SKILL.md) | **Технический контур**: профильный количественный аудит квадов, hard-surface, печати, выкроек, карт и динамики рига | [Проверка и аудит сеток](../../skills/ovm-review-tech/references/mesh-check-and-audit.md), [системный аудит рига и сетки](../../skills/ovm-review-tech/references/systemic-rig-and-wireframe-audit.md), [`check_quad_mesh.py`](../../skills/ovm-review-tech/scripts/check_quad_mesh.py), [`test_quad_mesh.py`](../../skills/ovm-review-tech/scripts/test_quad_mesh.py), [`pose_audit.py`](../../skills/ovm-review-tech/scripts/pose_audit.py), [`check_hardsurface.py`](../../skills/ovm-review-tech/scripts/check_hardsurface.py), [`check_print_mesh.py`](../../skills/ovm-review-tech/scripts/check_print_mesh.py), [`check_pattern_mesh.py`](../../skills/ovm-review-tech/scripts/check_pattern_mesh.py), [`check_maps.py`](../../skills/ovm-review-tech/scripts/check_maps.py), [`rear_profile.py`](../../skills/ovm-review-tech/scripts/rear_profile.py) |
| [**`ovm-live2d`**](../../skills/ovm-live2d/SKILL.md) | **Смежный пайплайн**: нарезка слоёв Live2D, сетки и привязка параметров, программные цепочки и проверка VTS | [Нарезка деталей и риггинг](../../skills/ovm-live2d/references/part-splitting-and-rig-craft.md), [программные маршруты и VTS](../../skills/ovm-live2d/references/programmatic-routes-and-vts.md), [`check_live2d_pack.py`](../../skills/ovm-live2d/scripts/check_live2d_pack.py) |
| [**`ovm-blockbench`**](../../skills/ovm-blockbench/SKILL.md) | **Смежный пайплайн**: Minecraft Bedrock / `.bbmodel` и Yes Steve Model (YSM) | [Ремесло Bedrock и `.bbmodel`](../../skills/ovm-blockbench/references/bedrock-and-bbmodel-craft.md), [YSM и Molang](../../skills/ovm-blockbench/references/ysm-and-molang-craft.md), [`check_bb_ysm.py`](../../skills/ovm-blockbench/scripts/check_bb_ysm.py) |
| [**`ovm-teach`**](../../skills/ovm-teach/SKILL.md) | **Наставник по ручному моделированию** (только по явному запросу): безопасная копия в отдельной учебной папке и разбор работ | Изолированные `MISSION.md` / дневник прогресса / глоссарий, безопасная учебная копия основного файла и мини-песочницы `.blend`, программа по дизайну персонажей |
| [**`ovm-contribute`**](../../skills/ovm-contribute/SKILL.md) | **Возврат опыта в апстрим**: только с явного согласия пользователя — обезличенные черновики Issue/PR по итогам реальной работы | [Обезличивание и красные линии приватности](../../skills/ovm-contribute/references/research-and-sanitization.md), [сценарий подготовки Issue/PR](../../skills/ovm-contribute/references/issue-and-pr-playbook.md) |

> [!NOTE]
> **Текущее покрытие и язык навыков**: наиболее глубокий боевой опыт получен на двуногом кошачьем кемено-персонаже (кейс Snow итеративно доводился с **Astra 6.3** в Blender 5.4.0 Alpha), при моделировании гитары S561 и постановке позы для игры, а также в серии живых правок в открытой сцене, моделирования причёсок и кросс-стилевых тестов. Остальные разделы (другие виды, точное CAD-моделирование, физическое производство и смежные пайплайны) синтезируют открытые первоисточники индустрии и проверку в open-source экосистеме — приветствуем обкатку на реальных проектах и обратную связь. Сами навыки написаны на китайском, но современные мультимодальные агенты уверенно читают их при запросах на русском. Скрипты зависят только от стандартных `bpy`/`bmesh` и стандартной библиотеки Python; сервисов инференса в репозитории нет.

---

## Подборка бесплатных аддонов Blender для моделирования персонажей

> Это справочник бесплатных и open-source аддонов для художников-людей и живого сотворчества — он **не относится к Agent Skills** (навыки OpenVibeModel работают автономно и не требуют установки этих аддонов). На этапе Setup Chore агент проверяет установленные расширения и по таблице аддонов `ovm-core` предлагает полный полезный под задачу набор; после установки он отдаёт приоритет аддонам везде, где они проще и чище ручного `bpy`.

| Этап | Лучшие бесплатные / OSS-комбинации (⭐⭐⭐) |
| :--- | :--- |
| **Моделирование и ретопология** | `PolyTailor` / `PolyQuilt` + `EdgeFlow` + `LoopTools` |
| **Стилизованные волосы и пряди** | `HairMesh` *(5.1+)* + `Mio3 UV` |
| **Риггинг, веса и деформации** | `Rigify` + `EasyWeight` + `Pose Shape Keys` + `Mio3 Copy Weight` + `Robust Weight Transfer` |
| **UV и материалы** | `Mio3 UV` + `Texel Density Checker` + `Node Wrangler` |
| **ARKit и аватары VRChat / VRM** | `Shape Key Helper` + `ARKit Blendshape Helper` + `VRM Add-on` + `MMD Tools` |
| **Hard-surface экипировка и CAD** | `ND` + `Bool Tool` + `CAD Sketcher` + `STEPper Reborn` + `3D Print Toolbox` |

Полная классификация, уровни рекомендаций, инструменты Unity для VRChat и советы по установке (на китайском): 👉 [**Список аддонов Blender для моделирования персонажей (BLENDER_ADDONS.md)**](../../BLENDER_ADDONS.md).

---

## Зачем мы это делаем

Мы верим в **сотворчество человека и ИИ** — пусть инструменты берут на себя однообразную рутину, оставляя больше времени для наблюдательности, вкуса, воображения и творчества.

Мы уважаем и поддерживаем каждого художника-человека. Как сохранить живой взгляд, почему петля рёбер поворачивает именно здесь — эти решения заслуживают быть прозрачными, понятными и передаваемыми дальше. Если в работе вы заметили неловкий перелом формы или нашли более изящный стык, присоединяйтесь — даже один абзац убережёт следующего автора от лишних кругов.

> **Respect all the fantasy works.**

---

## Материалы · Участие · Лицензии

| Раздел | Ссылка и описание |
| :--- | :--- |
| **Список аддонов** | [BLENDER_ADDONS.md](../../BLENDER_ADDONS.md) — подборка бесплатных и open-source аддонов для персонажей в Blender (не Skill, справочник для ручной доводки) |
| **Заметки по моделированию** | [Уши Snow уже приварены — почему они всё ещё выглядят приклеенными?](../../proj/snow/2026-12-15/README.md) · Разбор стыка ушей, короткой морды, шеи с плечами и прядей на затылке с одних и тех же камер. |
| **Разбор ошибок** | [docs/lessons.md](../lessons.md) — реальные грабли проекта Snow и [самые ожидаемые сравнительные кейсы](../lessons.md#下一批最有用的对照) |
| **Индекс источников** | [docs/sources.md](../sources.md) — публичные материалы, использованные при разработке (в повседневной работе навыки полностью офлайн) |
| **Участие** | [CONTRIBUTING.ru.md](CONTRIBUTING.ru.md) или [откройте Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) |
| **Лицензия на код и навыки** | [MIT License](../../LICENSE) (распространяется на `skills/`, `tools/`, `tests/` и документацию репозитория) |
| **Лицензия на иллюстрации и кейсы** | [CC BY-NC-SA 4.0](../../examples/LICENSE) (распространяется на `examples/` и иллюстрации [Дневника рождения Snow](../../proj/snow/README.md); права на персонажа Snow и изображения принадлежат **Gelercatty**) |
