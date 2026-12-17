<div align="center">

# OpenVibeModel

**让 AI Coding Agent 在 Blender 里从点、边、面做真正可编辑的 3D 角色模型**

<sub>纯离线原生四边面工作流 · 兼容 Claude Code / Codex / Cursor / Antigravity / Astra 6.3 · 支持 <code>npx skills</code> 一键安装</sub>

<br />

[![Code & Skills: MIT](https://img.shields.io/badge/Code%20%26%20Skills-MIT-2563eb?style=flat-square)](LICENSE)
[![Examples: CC BY-NC-SA 4.0](https://img.shields.io/badge/Examples-CC%20BY--NC--SA%204.0-64748b?style=flat-square)](examples/LICENSE)
[![npx skills](https://img.shields.io/badge/npx%20skills-11%20skills-10b981?style=flat-square)](#快速开始)
[![CI](https://img.shields.io/github/actions/workflow/status/Somiona/OpenVibeModel/check.yml?style=flat-square&label=CI)](https://github.com/Somiona/OpenVibeModel/actions/workflows/check.yml)

<br />

**简体中文** &nbsp;·&nbsp; [English](docs/i18n/README.en.md) &nbsp;·&nbsp; [日本語](docs/i18n/README.ja.md) &nbsp;·&nbsp; [Русский](docs/i18n/README.ru.md) &nbsp;·&nbsp; [Français](docs/i18n/README.fr.md)

<br />

[快速开始](#快速开始) &nbsp;·&nbsp; [工作流与技能](#11-个工作流技能) &nbsp;·&nbsp; [常用插件](BLENDER_ADDONS.md) &nbsp;·&nbsp; [Snow 案例](examples/snow/README.md) &nbsp;·&nbsp; [Snow 的诞生日记](#snow-的诞生日记) &nbsp;·&nbsp; [踩坑复盘](docs/lessons.md) &nbsp;·&nbsp; [参与贡献](CONTRIBUTING.md)

</div>

<br />

<table>
  <tr>
    <td width="47%" align="center">
      <a href="examples/snow/input/concept.webp"><img src="examples/snow/input/concept.webp" alt="Snow 设定表" width="100%" /></a><br />
      <sub><b>输入</b> · 2D 角色设定图</sub>
    </td>
    <td width="23%" align="center">
      <a href="examples/snow/output/Full.webp"><img src="examples/snow/output/Full.webp" alt="Blender 插袋全身" width="100%" /></a><br />
      <sub><b>输出</b> · 原生全身网格</sub>
    </td>
    <td width="30%" align="center">
      <a href="examples/snow/output/Portrait.webp"><img src="examples/snow/output/Portrait.webp" alt="Blender 面部近景" width="100%" /></a><br />
      <sub><b>输出</b> · 眼神与短吻近景</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td align="center">
      <a href="examples/snow/output/Topology.webp"><img src="examples/snow/output/Topology.webp" alt="Snow 头部四边面布线，上排为正面、斜侧和侧面，下排为耳根、眼睑和口周特写" width="100%" /></a><br />
      <sub><b>原生四边面头部拓扑</b> · 蓝线标出眼睑与眼眶，橙线标出唇缘与吻部；下排为耳根、眼睑与口周特写 · <a href="examples/snow/output/Topology.webp">查看高清大图</a></sub>
    </td>
  </tr>
</table>

<p align="center">
  <sub>示例「<b>Snow</b>」由 <b>Astra 6.3</b> 配合多轮人工反馈制作（© Gelercatty · <a href="examples/LICENSE">CC BY-NC-SA 4.0</a>），仅作方法展示，不作为新角色底模。</sub>
</p>

<details>
<summary><b>展开查看更多实拍：去毛净头三视图 &amp; 表情动态范围</b></summary>
<br />

| 完整外观与净头对比（正 / 斜 / 侧） |
| :---: |
| [![完整外观与净头对比](examples/snow/output/Face.webp)](examples/snow/output/Face.webp) |

| 视线、歪头与口型表情范围 |
| :---: |
| [![表情动态范围](examples/snow/output/Expressions.webp)](examples/snow/output/Expressions.webp) |

完整拆解见 [Snow 案例页](examples/snow/README.md) 与 [踩坑复盘](docs/lessons.md)。

</details>

## Snow 的诞生日记！

Snow 是怎么从设定图里走出来的？我们把每天给 Snow 改过的细节、试过又推翻的想法，连同建模时最有用的几张图，都记在这里。

**[2026-12-17 · Snow 只想踮个脚，怎么就蹲下了？](proj/snow/2026-12-17/README.md)**

上回镜头停在衣领，这回终于能看见 Snow 从耳尖到脚底的样子。我们把前掌留在原地，重新安排膝盖和飞节的位置。最后给大腿添了些弧度，一抬腿，运动短裤又提了个意见。

[翻阅全部日记 →](proj/snow/README.md)

<br />

> [!IMPORTANT]
> **🤖 如果你是 Coding Agent（Claude Code / Codex / Cursor / Antigravity / Astra 6.3 等），请先读这里**
>
> 接到用户的 Blender 角色建模、局部修形或网格体检请求后，请严格按以下 4 步执行：
>
> 1. **装技能或直读入口**：运行 `npx skills add Somiona/OpenVibeModel` 安装全部 11 个平级工作流技能；若已在本仓库目录内，先读 [`AGENTS.md`](AGENTS.md) 与 [`skills/ovm-native/SKILL.md`](skills/ovm-native/SKILL.md)（若用户想自己学手动建模或角色设计，切入 [`ovm-teach`](skills/ovm-teach/SKILL.md)）。
> 2. **开工前验环境并引导配置双 MCP**：运行 `blender --version` 确认本地 Blender 可执行，并确认参考图与任务范围（新建全身 / 只做头部 / 局部修形 / 仅做质检）。若未配置 Blender MCP，按 [`blender-mcp.md`](skills/ovm-native/references/blender-mcp.md) 征得同意后协助用户安装：**官方 MCP** 端口开到 **`9876`**、配置名为 **`blender-official`**；**社区 MCP**（`mcp-for-blender`）端口调到 **`9877`**、配置名为 **`blender-community`**。
> 3. **打开目标项目实时编辑，严守原生四边面底线**：建模过程中用 Blender 界面打开目标 `.blend` 工程，**优先通过 MCP 结合 `bpy` / `bmesh` 或脚本**实时编辑模型（建网、布线、调形、修改器、形态键、姿态与截屏，无 MCP 时也可退回纯离线 CLI）；若具备 **Computer Use** 能力，可按需配合操作 Blender GUI（如启用插件、调端口或视口交互）。**禁止**导入现成第三方模型、调用社区 MCP 内的一键 3D 生成或外部素材库下载、体素重构（Remesh）或拿饰品遮盖裂缝。
> 4. **每轮必做双验收**：渲染同机位正/斜/侧视图与原画对照，并在 `.blend` 副本上跑 [`ovm-review`](skills/ovm-review/SKILL.md) 里的 `check_mesh.py`（涉及绑定/权重/动态形变时配合 [`ovm-rig-deform`](skills/ovm-rig-deform/SKILL.md) 里的 `pose_audit.py`），分开汇报拓扑统计、视觉相似度与未测试姿势。

---

## 快速开始

确保本地已安装 **Blender**（命令行能跑 `blender`，或告知 Agent 安装路径），然后一行安装技能：

```sh
npx skills add Somiona/OpenVibeModel
# Windows PowerShell 5.1 默认执行策略会拦截 npx.ps1，改用：
npx.cmd skills add Somiona/OpenVibeModel
```

这会安装 **11 个按工作流拆分的平级技能**。每个技能自带清晰的 YAML `description` 触发条件——日常聊天直接提建模、补齐角色三视图、写 GPT-Image / Nano Banana 生图提示词、开本地视觉看板核色批注、修耳根、调关节绑骨权重、检查 `.blend` 拓扑，或者想让 Agent 教你自己手动建模与角色设计时，Agent 会按需自动加载，不会把整套文档硬塞进上下文。

<details>
<summary><b>推荐联动：配置 Blender 双 MCP（官方 <code>9876</code> + 社区 <code>9877</code>，打开目标项目实时编辑模型）</b></summary>
<br />

在 Blender 中同时开启两个插件并错开端口，Agent 就能直接连上你打开的 `.blend` 窗口，用 MCP 结合 `bpy` / `bmesh` 实时编辑模型、查 Blender Python API 文档并多角度截屏（完整安装与 Claude Code / Codex 命令见 [blender-mcp.md](skills/ovm-native/references/blender-mcp.md)）：

- **官方 MCP（Blender 5.1+）**：安装 Blender Lab 官方 `MCP` 扩展，端口设为 **`9876`**，MCP 配置名 **`blender-official`**。
- **社区 MCP（Blender 3.0+）**：运行 `uvx mcp-for-blender install-addon` 安装并在 3D 视口 `N` 面板将端口改为 **`9877`**，MCP 配置名 **`blender-community`**。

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

> 也可以直接对 Agent 说：“按 OpenVibeModel 的 `blender-mcp.md` 帮我配置好 `blender-official`（9876）和 `blender-community`（9877）。”

</details>

<details>
<summary>更多安装方式（单技能安装 / <code>git clone</code> / 离线导出包）</summary>
<br />

```sh
# 只安装网格验收与视觉复查技能（可当作通用 Blender 模型体检工具）
npx skills add Somiona/OpenVibeModel --skill ovm-review

# 不用 npx：直接克隆仓库，把路径告诉 Agent
git clone https://github.com/Somiona/OpenVibeModel.git

# 或导出干净的 11 个技能目录（纯 Python 3.9+ 标准库，无任何外部依赖；Windows 下用 py -3 或 python）
python3 tools/export.py dist/
# Windows PowerShell:
py -3 tools/export.py dist/
```

</details>

### 选一句直接发给 Agent（附上你的参考图）

**从零建角色 / 建头部**

```text
看我附的参考图，按 OpenVibeModel 的 ovm-native 工作流，在本地用 Blender 从点、边、面建一个可编辑的头部模型（如做全身就改为“全身模型”）。先保留参考图里的眼神和剪影，看不见的背面先写成可修改的假设。交付可编辑的 .blend、正斜侧视图和 check_mesh.py 检查结果。
```

**在已有 `.blend` 上精准修形**

```text
打开当前目录下的 character.blend，对照我附的参考图/红线批注，只修耳根接缝和后脑轮廓，锁住眼口和视线不要动。改完给我对比图和网格质检报告。
```

**只对现有模型做网格体检**

```text
用 ovm-review 检查 model.blend 的网格质量，列出开边、非流形、翻面和细分求值差异，并告诉我要优先修哪里。
```

**想自己学手动建模或角色设计（导师带练模式）**

```text
我想自己学手动拉眼眶环线和耳根接缝，别直接帮我改主工程——用 ovm-teach 从当前 character.blend 复制一个安全练习副本（或帮我建个从零练习场），出个 15 分钟的小练习，我手改完再帮我批改。
```

---

## 为什么不用 AI 一键生成 3D？

Tripo、Meshy 这类一键 3D 生成工具适合快速看概念草模，但输出通常是密密麻麻、难以二次编辑的三角面。**OpenVibeModel 走的是另一条路**——把角色建模判断、布线方法和质检脚本封装成离线 Agent Skills，让 Coding Agent 直接在 Blender 里建出真正可编辑的原生网格：

| 对比项 | AI 一键生成 3D | OpenVibeModel（Agent + Blender 原生网格） |
| :--- | :--- | :--- |
| **网格质量** | 密集三角面或体素重构，后期难改 | **干净的四边面控制笼**，随时回到任意一步调点 |
| **局部精修** | “抽卡式”重生成，调眼神容易毁整张脸 | **锁住保护区定点修改**（如只修耳根、不动眼口和视线） |
| **问题定位** | 黑盒输出，看不出穿模或夹痕原因 | 附带 [`check_mesh.py`](skills/ovm-review/scripts/check_mesh.py) 与视角清单，定位到具体边和面 |
| **运行方式** | 依赖云端 GPU 或付费 API | **100% 离线**，只需本地 Blender + 任意 Coding Agent |

---

## 11 个工作流技能

前置补图（含 2 个底层通用生图提示词技能）与全周期增量看板配合 6 个生产与验收技能组成闭环，另配 1 个跨会话交互导师技能 [`ovm-teach`](skills/ovm-teach/SKILL.md) 支持随时转入手工带练：

```mermaid
flowchart LR
    R["ovm-refsheet · 工程参考图"] --> A["ovm-native · 读图与规划"]
    IG["ovm-imgen-gpt-image / nano-banana"] -. 底层提示词编译 .-> R
    A --> B["ovm-native-mesh · 点边面建网"]
    B --> C["ovm-head-face · 头部与面型"]
    B --> D["ovm-body-wardrobe · 躯干与服装"]
    B --> F["ovm-rig-deform · 关节布线与绑骨形变"]
    C --> E["ovm-review · 视觉对照与质检"]
    D --> E
    F --> E
    W["ovm-board · 全周期本地视觉看板"] -. 核色 / 虚拟分区 / 叠图 / 批注 .-> R
    W -. 同机位对照与批注 .-> E
    T["ovm-teach · 手动建模与设计导师"] -. 安全副本 / 练习场批改 .-> E
```

| 技能 | 自动触发场景 | 核心内容 |
| :--- | :--- | :--- |
| [**`ovm-board`**](skills/ovm-board/SKILL.md) | 工程目录初始化、色卡校准、多图等高叠图对照、虚拟分区整理与红标/涂鸦批注 | 轻量开放目录（`design/ model/ export/ work/ board/`）、唯一增量 `board/workspace.json` + `board.py patch`、零依赖交互 HTML 无限画板与 `sha256` 路径自愈 |
| [**`ovm-refsheet`**](skills/ovm-refsheet/SKILL.md) | 只有单张立绘、缺少正/侧/背工程视图、需跨风格/头身比转译或 3D 白模反哺生图 | 开放 3D 风格与服饰/装备词表、读图盲区核对、一步直出与两步降级、以及「参考图职责解耦 + 3D 白模先行 → 渲染反哺 Paint-Over」混合路径 |
| [**`ovm-imgen-gpt-image`**](skills/ovm-imgen-gpt-image/SKILL.md) | 为 GPT-Image-2.6（Flare / Sunburst）编写或调试生图/改图提示词与 API 参数 | 模型与参数矩阵、文生图/SVG/GIF 模板、`markup` 叠加局部改图、多图参考融合、多轮一致性与故障排查 |
| [**`ovm-imgen-nano-banana`**](skills/ovm-imgen-nano-banana/SKILL.md) | 为 Nano Banana 3 编写或调试生图/改图提示词与调用参数 | 核心写词习惯与模式矩阵、涂鸦/蒙版局部编辑、透明抠图与分层 PNG/SVG、精确 HEX 品牌色控、检索/媒体锚定与 4K/8K 放大 |
| [**`ovm-native`**](skills/ovm-native/SKILL.md) | 拿到参考图或想法规划建模、配双 MCP、跨平台排障、定坐标与整体修形 | 总工作流、[跨平台环境避坑](skills/ovm-native/references/environment.md)、[Blender 双 MCP 实时编辑指南](skills/ovm-native/references/blender-mcp.md)、读图约束、造型判断与拓扑规则 |
| [**`ovm-native-mesh`**](skills/ovm-native-mesh/SKILL.md) | 用编辑模式 / BMesh / Python 铺面、桥接与镜像 | 原生建网实操指南、可离线运行的 [`cage.py`](skills/ovm-native-mesh/scripts/cage.py) |
| [**`ovm-head-face`**](skills/ovm-head-face/SKILL.md) | 建头、修脸、眨眼穿模、耳根折痕、毛束与面型 | 颅面后脑、眼口环线与半眨眼修正、耳根毛束、猫科 / 动漫 / 长吻 / Q 版面型 |
| [**`ovm-body-wardrobe`**](skills/ovm-body-wardrobe/SKILL.md) | 建双足躯干四肢、关节夹面、手爪尾巴、服装穿插 | 关节桥接与增线算例、手足肉垫与尾巴、分层衣物与接触区处理 |
| [**`ovm-rig-deform`**](skills/ovm-rig-deform/SKILL.md) | 关节折叠布线、局部增减线与极点、绑骨权重、姿势修正与动态形变 | 3-to-1 全四边面收线（含 4 张 SVG 示意）、跨物种运动链（双足/四足/多肢/有翼）、权重与 Corrective Shape Keys、多帧动态诊断脚本 [`pose_audit.py`](skills/ovm-rig-deform/scripts/pose_audit.py) |
| [**`ovm-review`**](skills/ovm-review/SKILL.md) | 对照原画与红线批注修形、对 `.blend` 做网格体检 | 同机位视觉复查、[俯视发缘测量](skills/ovm-review/references/rear-profile.md)、批注回映射底笼、[`check_mesh.py`](skills/ovm-review/scripts/check_mesh.py) 与 [`test_mesh.py`](skills/ovm-review/scripts/test_mesh.py) |
| [**`ovm-teach`**](skills/ovm-teach/SKILL.md) | 用户明确想学手动建模、拓扑/绑骨或角色与模型设计原理 | 独立学习工作区（`MISSION.md` / 学习记录 / 术语表）、主工程安全练习副本与微型 `.blend` 练习场、Markdown 课单、角色设计课程地图与 MCP/脚本作业批改 |

> [!NOTE]
> **当前覆盖范围**：一线实测经验主要来自双足猫科兽人（Snow 案例由 **Astra 6.3** 在 Blender 5.4.0 Alpha 下迭代打磨）；动漫人脸、长吻兽面与 Q 版为通用方法推演出的试作指南，欢迎用更多角色来验证和补充。脚本只依赖标准 `bpy`/`bmesh` API，仓库本身不包含模型推理服务。

---

## Blender 角色建模常用插件精选

> 本栏为面向人类建模师整理的免费 / 开源插件精选，**不属于 Agent Skill**（运行 OpenVibeModel 技能本身不要求安装这些插件）。如果用户已经安装，或在与 Coding Agent 沟通后有意安装，Agent 也可以直接调用插件功能或复用其代码来快捷完成对称、刷权重与查权重、检查表情/姿势键等编辑。

| 环节 | 精选组合（⭐⭐⭐ 核心推荐） |
| :--- | :--- |
| **角色建模与重拓扑** | `PolyTailor` / `PolyQuilt` + `EdgeFlow` + `LoopTools` |
| **绑骨、权重与关节形变** | `Rigify` + `EasyWeight` + `Pose Shape Keys` + `Mio3 Copy Weight` |
| **UV 与材质** | `Mio3 UV` + `Texel Density Checker` + `Node Wrangler` |
| **ARKit 面捕与 Avatar** | `Shape Key Helper` + `ARKit Blendshape Helper` + `VRM Add-on` / `Cats` |
| **装备硬表面与 CAD** | `CAD Sketcher` + `Bool Tool` + `STEPper Reborn` + `3D Print Toolbox` |

完整分类、推荐等级、VRChat Unity 配套工具与安装说明见 👉 [**Blender 角色建模常用插件推荐清单（BLENDER_ADDONS.md）**](BLENDER_ADDONS.md)。

---

## 我们的初心

我们相信**人机协作**——让工具分担枯燥的重复劳动，把更多时间留给观察、审美、想象和创作。

我们尊重并支持每一位人类艺术家。一个眼神怎么留住、一条布线为什么在这里转弯，这些判断值得被清晰地看见、理解和传递。如果你在建模里发现一处别扭的转折，或想到一种更巧的接法，欢迎一起来改——哪怕只补一段话，也能帮下一个人少走弯路。

> **Respect all the fantasy works.**

---

## 延伸阅读 · 贡献 · 许可

| 栏目 | 入口与说明 |
| :--- | :--- |
| **常用插件清单** | [BLENDER_ADDONS.md](BLENDER_ADDONS.md) — Blender 角色建模免费/开源常用插件推荐（非 Skill，供人工精修参考） |
| **建模手记** | [Snow 的耳朵已经焊好了，为什么还像贴上去的？](proj/snow/2026-12-15/README.md) · 用同机位看耳根、短吻、颈肩和后脑发束。 |
| **踩坑复盘** | [docs/lessons.md](docs/lessons.md) — Snow 项目真实踩坑记录与[最期待补充的对照案例](docs/lessons.md#下一批最有用的对照) |
| **参考索引** | [docs/sources.md](docs/sources.md) — 制作期间查阅的公开资料出处（日常使用技能完全离线） |
| **参与贡献** | [CONTRIBUTING.md](CONTRIBUTING.md) 或直接 [提交 Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) |
| **代码与技能许可** | [MIT License](LICENSE)（覆盖 `skills/`、`tools/`、`tests/` 与仓库文档） |
| **示例素材许可** | [CC BY-NC-SA 4.0](examples/LICENSE)（覆盖 `examples/` 和 [Snow 的诞生日记](proj/snow/README.md)的配图，Snow 角色与图像版权归 **Gelercatty** 所有） |
