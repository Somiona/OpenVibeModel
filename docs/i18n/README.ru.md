<div align="center">

# OpenVibeModel

**Научите AI Coding Agent строить чистые, редактируемые 3D-модели персонажей в Blender — вершина за вершиной, ребро за ребром, квад за квадом.**

<sub>Полностью офлайн нативный квад-пайплайн · Совместим с Claude Code / Codex / Cursor / Antigravity / Astra 6.3 · Установка через <code>npx skills</code></sub>

<br />

[![Code & Skills: MIT](https://img.shields.io/badge/Code%20%26%20Skills-MIT-2563eb?style=flat-square)](../../LICENSE)
[![Examples: CC BY-NC-SA 4.0](https://img.shields.io/badge/Examples-CC%20BY--NC--SA%204.0-64748b?style=flat-square)](../../examples/LICENSE)
[![npx skills](https://img.shields.io/badge/npx%20skills-11%20skills-10b981?style=flat-square)](#быстрый-старт)
[![CI](https://img.shields.io/github/actions/workflow/status/Somiona/OpenVibeModel/check.yml?style=flat-square&label=CI)](https://github.com/Somiona/OpenVibeModel/actions/workflows/check.yml)

<br />

[简体中文](../../README.md) &nbsp;·&nbsp; [English](README.en.md) &nbsp;·&nbsp; [日本語](README.ja.md) &nbsp;·&nbsp; **Русский** &nbsp;·&nbsp; [Français](README.fr.md)

<br />

[Быстрый старт](#быстрый-старт) &nbsp;·&nbsp; [11 навыков](#11-навыков-рабочего-процесса) &nbsp;·&nbsp; [Аддоны Blender](../../BLENDER_ADDONS.md) &nbsp;·&nbsp; [Кейс Snow](../../examples/snow/README.md) &nbsp;·&nbsp; [Разбор ошибок](../../docs/lessons.md) &nbsp;·&nbsp; [Участие](CONTRIBUTING.ru.md)

</div>

<br />

<table>
  <tr>
    <td width="47%" align="center">
      <a href="../../examples/snow/input/concept.webp"><img src="../../examples/snow/input/concept.webp" alt="2D-концепт персонажа Snow" width="100%" /></a><br />
      <sub><b>Вход</b> · 2D-концепт персонажа</sub>
    </td>
    <td width="23%" align="center">
      <a href="../../examples/snow/output/Full.webp"><img src="../../examples/snow/output/Full.webp" alt="Blender полный рост" width="100%" /></a><br />
      <sub><b>Выход</b> · Полный рост (квады)</sub>
    </td>
    <td width="30%" align="center">
      <a href="../../examples/snow/output/Portrait.webp"><img src="../../examples/snow/output/Portrait.webp" alt="Blender лицо крупным планом" width="100%" /></a><br />
      <sub><b>Выход</b> · Взгляд и морда крупно</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td align="center">
      <a href="../../examples/snow/output/Topology.webp"><img src="../../examples/snow/output/Topology.webp" alt="Шестипанельная квад-топология головы: сверху фас, 3/4 и профиль; снизу крупный план основания уха, век и рта" width="100%" /></a><br />
      <sub><b>Нативная квад-топология головы</b> · Синим отмечены петли век и глазниц, оранжевым — губ и морды; снизу стык уха, веки и рот крупно · <a href="../../examples/snow/output/Topology.webp">Открыть в полном разрешении</a></sub>
    </td>
  </tr>
</table>

<p align="center">
  <sub>Демо-кейс <b>Snow</b> создан с помощью <b>Astra 6.3</b> и нескольких итераций ручной проверки (© Gelercatty · <a href="../../examples/LICENSE">CC BY-NC-SA 4.0</a>). Только для демонстрации методики, не используется как база для новых персонажей.</sub>
</p>

<details>
<summary><b>Показать больше: голова без волос с трёх ракурсов и диапазон мимики</b></summary>
<br />

| Сравнение с волосами и без волос (фас / 3/4 / профиль) |
| :---: |
| [![Сравнение головы с волосами и без](../../examples/snow/output/Face.webp)](../../examples/snow/output/Face.webp) |

| Диапазон взгляда, наклона головы и мимики рта |
| :---: |
| [![Диапазон мимики](../../examples/snow/output/Expressions.webp)](../../examples/snow/output/Expressions.webp) |

Подробный разбор см. в [кейсе Snow](../../examples/snow/README.md) и [разборе ошибок](../../docs/lessons.md).

</details>

<br />

> [!IMPORTANT]
> **🤖 Если вы Coding Agent (Claude Code / Codex / Cursor / Antigravity / Astra 6.3 и др.) — прочтите это сначала**
>
> При получении задачи на моделирование, правку или проверку персонажа в Blender соблюдайте 4 шага:
>
> 1. **Установите или откройте входной навык**: выполните `npx skills add Somiona/OpenVibeModel` (в Windows PowerShell 5.1 — `npx.cmd skills add Somiona/OpenVibeModel`) для установки 11 плоских навыков; если вы уже в этом репозитории, начните с [`AGENTS.md`](../../AGENTS.md) и [`skills/ovm-native/SKILL.md`](../../skills/ovm-native/SKILL.md) (если пользователь хочет учиться ручному моделированию — переходите в [`ovm-teach`](../../skills/ovm-teach/SKILL.md)).
> 2. **Проверьте окружение, объём и настройте двойной Blender MCP**: запустите `blender --version` и уточните референсы с границами задачи. Если Blender MCP ещё не настроен, с согласия пользователя помогите установить оба сервера по [`blender-mcp.md`](../../skills/ovm-native/references/blender-mcp.md): **официальный MCP** на порту **`9876`** под именем **`blender-official`** и **комьюнити-MCP** (`mcp-for-blender`) на порту **`9877`** под именем **`blender-community`**.
> 3. **Откройте целевой `.blend` в Blender и соблюдайте нативные квады**: во время работы открывайте целевой проект в Blender и **в приоритете используйте MCP + `bpy` / `bmesh` или скрипты** для полноценного редактирования модели (сетка, топология, модификаторы, shape keys, позы и рендеры; без MCP всё также работает через CLI); при наличии **Computer Use** его можно подключать как дополнение для GUI-операций Blender (включение аддонов, переключение режимов вьюпорта). **Запрещено** импортировать готовые сторонние модели, использовать генераторы 3D или библиотеки ассетов внутри комьюнити-MCP вместо нативного моделирования, делать воксельный ремеш или прикрывать щели аксессуарами.
> 4. **Двойная проверка на каждом этапе**: сверяйте рендеры фас / 3/4 / профиль с концептом и запускайте `check_mesh.py` из [`ovm-review`](../../skills/ovm-review/SKILL.md) на копии `.blend` (при работе с ригом/весами/позами добавляйте `pose_audit.py` из [`ovm-rig-deform`](../../skills/ovm-rig-deform/SKILL.md)). Отдельно отчитывайтесь по топологии, визуальному сходству и непроверенным позам.

---

## Быстрый старт

Убедитесь, что локально установлен **Blender** (команда `blender` в `PATH` или укажите путь агенту), и установите навыки одной командой:

```sh
npx skills add Somiona/OpenVibeModel
# Windows PowerShell 5.1 (политика по умолчанию блокирует npx.ps1):
npx.cmd skills add Somiona/OpenVibeModel
```

Установятся **11 плоских навыков по этапам работы**. Благодаря YAML-описанию `description` агент сам подхватывает нужный навык под конкретный запрос, не перегружая контекст.

<details>
<summary><b>Рекомендуется: настройка двух Blender MCP (официальный <code>9876</code> + комьюнити <code>9877</code>) для живого редактирования</b></summary>
<br />

Разнесите два аддона по разным портам, чтобы агент подключался к открытому `.blend`, редактировал модель через MCP + `bpy`/`bmesh`, искал по официальной документации Python API и делал скриншоты вьюпорта (подробная инструкция и команды для Claude Code / Codex — в [blender-mcp.md](../../skills/ovm-native/references/blender-mcp.md)):

- **Официальный MCP (Blender 5.1+)**: установите официальное расширение Blender Lab `MCP` на порт **`9876`** с именем **`blender-official`**.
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

</details>

<details>
<summary>Другие способы (один навык / <code>git clone</code> / офлайн-экспорт)</summary>
<br />

```sh
# Установить только навык аудита и визуального ревью (как универсальный QA-инструмент для Blender)
npx skills add Somiona/OpenVibeModel --skill ovm-review

# Без npx: клонируйте репозиторий и передайте путь агенту
git clone https://github.com/Somiona/OpenVibeModel.git

# Или экспортируйте 11 чистых папок навыков (только стандартная библиотека Python 3.9+)
python3 tools/export.py dist/
# Windows PowerShell:
py -3 tools/export.py dist/
```

</details>

### Готовые промпты (приложите референс и скопируйте)

**Моделирование с нуля (голова или всё тело)**

```text
Посмотри на приложенный концепт-лист и по рабочему процессу ovm-native из OpenVibeModel построй в локальном Blender редактируемую сетку головы (или всего тела) из вершин, рёбер и квадов. Сохрани взгляд и силуэт; невидимую спину оформи как обратимое предположение. Выдай редактируемый .blend, рендеры фас/3-4/профиль и отчёт check_mesh.py.
```

**Точечная правка существующего `.blend`**

```text
Открой character.blend в текущей папке. По приложенному референсу и пометкам поправь только стык ушей и профиль затылка, зафиксировав глаза, рот и направление взгляда. Пришли сравнение «до/после» и отчёт проверки сетки.
```

**Только аудит топологии**

```text
Запусти ovm-review для model.blend, покажи открытые границы, non-manifold геометрию, перевёрнутые нормали и различия между контрольной сеткой и результатом модификаторов, и подскажи, что править в первую очередь.
```

**Научиться ручному моделированию и дизайну персонажей (режим наставника)**

```text
Я хочу сам научиться вручную прокладывать петли глаз и стык ушей, не правя основной проект. Используй ovm-teach, чтобы сделать безопасную учебную копию character.blend (или собрать мини-песочницу), дай упражнение на 15 минут и проверь мою работу после завершения.
```

---

## Почему не «однокликовые» AI-генераторы 3D?

Инструменты вроде Tripo и Meshy хороши для быстрых эскизов, но дают плотную хаотичную сетку треугольников, которую тяжело править и риггить. **OpenVibeModel решает задачу иначе** — упаковывает методику моделирования, правила топологии и QA-скрипты в офлайн-навыки, чтобы Coding Agent строил настоящую редактируемую геометрию в Blender:

| Критерий | AI-генераторы 3D в один клик | OpenVibeModel (Agent + нативный Blender) |
| :--- | :--- | :--- |
| **Качество сетки** | Плотные треугольники или ремеш, тяжело править | **Чистая квад-сетка (Quad Cage)**, редактируемая на любом шаге |
| **Точечные правки** | Перегенерация «вслепую» ломает всё лицо | **Фиксация защищённых зон** (*«поправь уши, не трогая взгляд»*) |
| **Диагностика** | Чёрный ящик: непонятно, откуда клиппинг и заломы | [`check_mesh.py`](../../skills/ovm-review/scripts/check_mesh.py) и чек-листы с точностью до конкретных рёбер |
| **Зависимости** | Облачные GPU и платные API | **100% офлайн** — локальный Blender + любой Coding Agent |

---

## 11 навыков рабочего процесса

Подготовка референсов (включая 2 базовых навыка промптинга изображений) и локальная инкрементальная визуальная доска дополняют 6 навыков моделирования, риггинга и QA, а [`ovm-teach`](../../skills/ovm-teach/SKILL.md) переводит агента в режим наставника:

```mermaid
flowchart LR
    R["ovm-refsheet · Референсы"] --> A["ovm-native · План и вехи"]
    IG["ovm-imgen-gpt-image / nano-banana"] -. Промптинг .-> R
    A --> B["ovm-native-mesh · Нативные квады"]
    B --> C["ovm-head-face · Голова и типажи"]
    B --> D["ovm-body-wardrobe · Тело и одежда"]
    B --> F["ovm-rig-deform · Суставы, риг и деформации"]
    C --> E["ovm-review · Ревью и check_mesh.py"]
    D --> E
    F --> E
    W["ovm-board · Визуальная доска"] -. Палитра / Наложение / Draw-Over .-> R
    W -. Контроль вех .-> E
    T["ovm-teach · Наставник по моделированию и дизайну"] -. Учебная копия / Проверка .-> E
```

| Навык | Авто-триггер | Что внутри |
| :--- | :--- | :--- |
| [**`ovm-board`**](../../skills/ovm-board/SKILL.md) | Структура проекта, сверка палитры, наложение видов, виртуальные зоны и Draw-Over правки | Открытые папки (`design/ model/ export/ work/ board/`), единый `board/workspace.json` + `board.py patch`, офлайн HTML-доска без зависимостей и самовосстановление путей по `sha256` |
| [**`ovm-refsheet`**](../../skills/ovm-refsheet/SKILL.md) | Холодный старт концепта, один арт без ортографики, смена пропорций, 3D-блокаут → Paint-Over | Открытые лексиконы стилей и одежды, выбор глубины L1/L2, опциональные SVG-чертежи силуэта/узоров и цикл Paint-Over от 3D-блокаута |
| [**`ovm-imgen-gpt-image`**](../../skills/ovm-imgen-gpt-image/SKILL.md) | Составление промптов и параметров API для GPT-Image-2.6 (Flare / Sunburst) | Матрица параметров, генерация/SVG/GIF, `markup`-правки, мультиреференс-композитинг и QA |
| [**`ovm-imgen-nano-banana`**](../../skills/ovm-imgen-nano-banana/SKILL.md) | Составление промптов и настроек для Nano Banana 3 | Приёмы промптинга и матрица режимов, правки по скетчу/маске, прозрачные вырезки и слоистые PNG/SVG, точные HEX-цвета и 4K/8K |
| [**`ovm-native`**](../../skills/ovm-native/SKILL.md) | Старт по референсу/WIP/идее, кроссплатформенная среда, настройка двух MCP, вехи C0–C3 | Главный пайплайн, [кроссплатформенная среда](../../skills/ovm-native/references/environment.md), [гайд по двум Blender MCP](../../skills/ovm-native/references/blender-mcp.md), измерение референсов, диагностика формы, топология |
| [**`ovm-native-mesh`**](../../skills/ovm-native-mesh/SKILL.md) | Построение квадов в Edit Mode, BMesh или Python | Практика нативного построения + офлайн [`cage.py`](../../skills/ovm-native-mesh/scripts/cage.py) |
| [**`ovm-head-face`**](../../skills/ovm-head-face/SKILL.md) | Голова/лицо, моргание, стык ушей, пряди, типажи | Череп, петли лица и полузакрытые веки, уши/волосы, гайды: кемено / аниме / длинная морда / чиби |
| [**`ovm-body-wardrobe`**](../../skills/ovm-body-wardrobe/SKILL.md) | Двуногое тело, суставы, лапы/хвост, слои одежды | Мосты суставов и плотность, лапы и хвост, одежда и контактные зоны |
| [**`ovm-rig-deform`**](../../skills/ovm-rig-deform/SKILL.md) | Топология сгибов суставов, переходы 3-к-1, риг, веса, corrective shape keys | Топология суставов (4 SVG-схемы), кинематика (двуногие/четвероногие/крылатые), скининг и коррекция поз, скрипт [`pose_audit.py`](../../skills/ovm-rig-deform/scripts/pose_audit.py) |
| [**`ovm-review`**](../../skills/ovm-review/SKILL.md) | Сверка с концептом, 2D-пометки на cage, аудит `.blend` | Визуальный ревью, перенос пометок, [`check_mesh.py`](../../skills/ovm-review/scripts/check_mesh.py) и [`test_mesh.py`](../../skills/ovm-review/scripts/test_mesh.py) |
| [**`ovm-teach`**](../../skills/ovm-teach/SKILL.md) | Обучение ручному моделированию в Blender, топологии/ригу и дизайну персонажей | Изолированная папка обучения (`MISSION.md`, записи прогресса, глоссарий), безопасные копии `.blend` и мини-песочницы, Markdown-уроки, программа дизайна и проверка через MCP/скрипты |

> [!NOTE]
> **Покрытие и язык навыков**: Практический опыт первой версии собран в основном на двуногом кошачьем кемено-персонаже (кейс Snow проверен с **Astra 6.3** и Blender 5.4.0 Alpha). Разделы для аниме-лиц, длинной морды и чиби — рабочие черновики, открытые для реальных PR. Сами навыки написаны на китайском, и современные мультимодальные агенты уверенно читают их при запросах на русском. Сервисов инференса в репозитории нет.

---

## Подборка бесплатных аддонов Blender для моделирования персонажей

> Это справочник для художников и **не Agent Skill** (навыки OpenVibeModel работают автономно и не требуют установки этих аддонов). Если нужные аддоны уже установлены у пользователя — или пользователь согласился установить их после обсуждения с Coding Agent — агент может напрямую вызывать их операторы или переиспользовать их код для быстрого редактирования (симметрия, работа и проверка весов, проверка ключей мимики и поз и т. д.).

| Этап | Лучшие бесплатные / OSS-инструменты (⭐⭐⭐) |
| :--- | :--- |
| **Моделирование и ретопология** | `PolyTailor` / `PolyQuilt` + `EdgeFlow` + `LoopTools` |
| **Риггинг, веса и деформации** | `Rigify` + `EasyWeight` + `Pose Shape Keys` + `Mio3 Copy Weight` |
| **UV и материалы** | `Mio3 UV` + `Texel Density Checker` + `Node Wrangler` |
| **ARKit и аватары VRChat / VRM** | `Shape Key Helper` + `ARKit Blendshape Helper` + `VRM Add-on` / `Cats` |
| **Hard-surface экипировка и CAD** | `CAD Sketcher` + `Bool Tool` + `STEPper Reborn` + `3D Print Toolbox` |

Полный список по категориям (на китайском, включая Unity-инструменты для VRChat и советы по установке): 👉 [**BLENDER_ADDONS.md**](../../BLENDER_ADDONS.md).

---

## Зачем мы это делаем

Мы верим в **сотворчество человека и ИИ** — пусть инструменты берут на себя механическую рутину, оставляя больше времени для наблюдательности, вкуса, воображения и творчества.

Мы уважаем художников-людей. То, как сохраняется живой взгляд или почему ребро поворачивает именно здесь, заслуживает быть прозрачным и доступным каждому. Даже один абзац с удачным приёмом поможет следующим участникам.

> **Respect all the fantasy works.**

---

## Ссылки · Участие · Лицензия

| Раздел | Подробности |
| :--- | :--- |
| **Аддоны Blender** | [BLENDER_ADDONS.md](../../BLENDER_ADDONS.md) — подборка бесплатных и open-source аддонов для персонажей (не Skill) |
| **Разбор ошибок** | [docs/lessons.md](../../docs/lessons.md) — реальные кейсы из Snow и [самые востребованные примеры](../../docs/lessons.md#下一批最有用的对照) |
| **Источники** | [docs/sources.md](../../docs/sources.md) — использованные материалы (навыки работают 100% офлайн) |
| **Участие** | [CONTRIBUTING.ru.md](CONTRIBUTING.ru.md) или [откройте Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) |
| **Код и навыки** | [MIT License](../../LICENSE) (`skills/`, `tools/`, `tests/` и документация) |
| **Каталог `examples/`** | [CC BY-NC-SA 4.0](../../examples/LICENSE) (весь каталог `examples/`; авторские права на [`examples/snow/`](../../examples/snow/README.md) принадлежат **Gelercatty**) |
