---
name: ovm-board
description: 面向 3D 建模全周期的开放式项目目录兼容方案与零依赖本地增量式视觉画板看板：兼容任意已有用户目录结构（最小仅挂载 board/），并用单一持久化 board/workspace.json 驱动以中央 Z=0 基准地平线为核心的交互式 HTML 工作台，支持磁盘热重载、增量补丁更新（board.py patch）、主轴横向演进与叠图对比、自由区纯画板虚拟分区与风格标杆整组拉线、绑定文档卡片 CoW 自动保存、惰性 SHA-256 路径自愈、色卡校准与用户专属红标批注 / Draw-Over 回传；启动服务后将本地链接输出在对话中由用户自行点击打开，不强弹浏览器（incremental project workspace, layout-agnostic minimal board, hot-reload visual workbench, palette & draw-over review）。
---

# 建模全周期项目结构兼容与本地增量视觉看板（`ovm-board`）

本技能提供两项全周期基础能力：**兼容任意用户项目目录的最小化工作区接入**，以及**用单一持久化、零依赖模块化 HTML 看板承载多图对照、核色、记忆文档协作与 Draw-Over 反馈**——Agent 只需维护唯一的 `board/workspace.json` 并运行 [board.py](scripts/board.py)，脚本会自动将 [shell.html](assets/shell.html)、[theme.css](assets/theme.css)、[core.js](assets/core.js) 与 `assets/modules/*.js` 即时拼装为交互工作台（**不要把前端源码读进上下文或手动修改 HTML**）。

---

## 一、核心架构不变量与通用对账流程（兼容一切新旧环境）

> **唯一不变量：`board/workspace.json` 是纯声明式数据状态；当前已安装技能里的 `board.py` + `assets/` 是无状态渲染引擎。**

不要为“没用过本技能 / 还没建画板 / 旧版画板 / 旧进程仍在运行 / 用户目录五花八门”各自打零散补丁，一律用同一套**三步通用对账**让画板在任何项目里即刻工作：

1. **只读摸排**：查看项目根目录是否有 `board/workspace.json`、旧静态 `board.html`、正在运行的 `board.py` 进程，以及用户现有参考图、白模渲染和项目文档分别在什么路径。
2. **原地数据对账（绝不擅自搬删用户文件）**：
   - **尚无 `board/workspace.json`**：原地索引用户已有的关键参考图与现状图创建初始 `board/workspace.json`（所有 `path` 直接写相对项目根目录的真实原路径，无需挪动文件）；若用户保留原有目录且没有 `design/`，可设 `"uploadDir"` 指向用户指定的参考目录（未设且无 `design/` 时自动落入 `board/uploads/`）。
   - **已有 `board/workspace.json`（无论多旧或字段缺失）**：`board.py` 读取时自动补齐缺失字段、按 `sha256` 惰性自愈被移动的图片路径，随后直接用 `board.py patch` 增量追加本轮图与 `checks`，完整保留用户色卡、分组、分区、卡片与排版。
3. **运行时对账（不自动弹浏览器！）**：
   - 若已有旧版技能或其他路径的 `board.py` 进程占用旧状态，或仅有过时的静态 `board.html`，切换为当前技能目录的 `board.py serve` 接管；
   - **`board.py serve` 已支持磁盘热重载**：后续只需执行 `board.py patch` 更新 `board/workspace.json`，运行中的服务会在下一次访问和前端轮询（`/api/version`）自动感知新补丁并亮出轻量「↻ 有新补丁 · 刷新」按钮——**无需杀进程重启，更不要重复弹窗**；
   - **严禁默认自动弹浏览器**：启动 `serve` 时**不要加 `--open`**，把 `http://127.0.0.1:<port>/` 直接输出到对话中，让用户在自己习惯的浏览器里点开即可。

---

## 二、何时主动启用或增量更新看板

工具服务于反馈带宽，在三类协作通道间自然配合（前台活体 Blender 负责三维实时旋看与推形，看板负责多图同屏对照与空间批注，二者并行互补而非互斥）。**纯文字意图澄清**（如冷启动摸方向、问目标渲染风格/用途、接手已有工程定范围）直接在对话里快速过 1–2 轮即可，不要杀鸡用牛刀强开看板。

- **主动启用/更新的典型场景**：
  - 项目里已经存在 `board/workspace.json`，或本次任务涉及**对照设定图/参考图修改局部或整体造型**；
  - 需要**改前/改后多角度并排对照、底对齐叠图、原图 `(x, y)` 精准核色、头身比标尺校验**，或在自由区挂载 `ovm-visual-research` 风格标杆并连线对照；
  - 需要展示或让用户直接双击编辑外置项目记忆（`spec.md` / `checklist.md` 或用户既有项目文档）；
  - 走到需要用户看图拍板或圈改的路口（用户在图上随手画的一笔 Draw-Over 或红标锚点，信息密度胜过五百字拉扯）。
- **Draw-Over 回流审形闭环**：用户提交回传的 `board/feedback.md`、`board/feedback.json` 与 `board/sketch_*.png` 是**最高优先级的一手审美实证**——直接送入 [ovm-review-aesthetic](../ovm-review-aesthetic/SKILL.md) 锁定下一轮保护区与修形方向，改完经内部审改闭环达标后再以 `board.py patch` 横向追加验证。

---

## 三、目录兼容策略：尊重用户现状，提供最小可行结构

不要假设用户项目符合固定的五目录结构。开工筹备阶段（见 [ovm-core](../ovm-core/SKILL.md)）先摸排现状并询问用户是否愿意整理：

- **用户同意整理 / 空白新项目**：可运行标准初始化（纯 Python 3.9+ 标准库，绝不覆盖已有文件）：
  ```sh
  python3 <ovm-board>/scripts/board.py init .
  ```
  生成开放透明的 5 个顶层目录：`design/`（参考图、三视图与记忆文档）、`model/`（`.blend` 工程与快照）、`export/`（交付物）、`work/`（脚本与临时渲染/体检 JSON）、`board/`（仅维护 `workspace.json` / `feedback.md` / `feedback.json`，不建 `rounds/` 子目录）。
  - **按需扩展与淘汰归档**：后期进入贴图绘制、专门绑定或渲染验收阶段时，可征得/告知用户后按需增设 `textures/`、`rig/`、`renders/` 等顶层目录（资产库自动识别）；跨多轮迭代后，可定期将淘汰草稿整理进子目录（如 `design/archive/`）——`board/workspace.json` 为每张图记录 `sha256`，日常打开**零扫盘**，仅当原路径缺失时自动按 `sha256` 惰性找回新路径并回写。教学带练仍严守 `ovm-teach` 独立学习目录边界。
- **用户选择保留原有目录结构（如已有散乱目录、Unity/VRChat 资产仓等）**：运行最小化初始化，**只创建 `board/` 一个目录**，零侵入用户原文件树：
  ```sh
  python3 <ovm-board>/scripts/board.py init . --minimal
  ```
  - 右侧「资产库」会自动动态扫描项目全部非隐藏顶层目录并生成筛选标签，无需改任何代码；
  - 把实际目录映射与临时文件/记忆文档路径记录到项目地图（`AGENTS.md` 专属区或回退 `board/project-map.md`），看板中所有 `images[].path` 与 `cards[].filePath` 直接使用用户原路径。

> Windows 下若 `python3` 命中微软商店别名，改用 `py -3` 或 `python` 并设 `PYTHONUTF8=1`，详见 [跨平台环境与 MCP 避坑](../ovm-core/references/environment-and-mcp.md)。

---

## 四、铁律：单一增量画板、双向通道隔离与排板卫生

1. **禁止每轮新建独立看板**：整个项目只维护唯一的 **`board/workspace.json`**，后续每轮一律走 `board.py patch` 增量更新，沿 `Z=0` 主轴自然横向演进：`原立绘 → 参考/三视图/SVG 蓝图 → C1 白模正交与 3/4 剪影 → C2 净体清书 → C3 成模对照`。
2. **自由区管理记忆文档与参考关系**：将项目的慢变宪法（如 `design/spec.md` 或用户现有设定摘要）与快变检查板（`checklist.md`）挂为 `filePath` 卡片，并用可选自由区虚拟分区（`zones`，默认零分区、不强建；参考图较多时可按职责归组如「比例与剪影」「脸型块面」「服饰/装备拆解」「材质表现」）与可拖拽连线（`links`）指向目标部位。
   - **失焦 + 30 秒 Copy-on-Write 自动保存**：用户在画板双击编辑绑定 `filePath` 的 `.md` 卡片后，点击出编辑框立即保存 + 编辑期间每 30 秒自动尝试保存（`POST /api/save-card`，同目录临时文件 `fsync + os.replace` 原子写盘并按 `baseSha256` 校验乐观锁）。若磁盘已被外部修改则返回 `409` 且绝不覆盖磁盘，前端弹出内联冲突条供用户二选一（重新加载磁盘版本 / 覆盖写入磁盘 / 展开预览磁盘最新版）。
3. **严格区分人机通道（严禁串台）**：
   - **`checks`（Agent → User 专属）**：发起 2–6 条聚焦核对/抉择项，凡涉及画面局部结构**务必附 `anchor: { imageId, x, y }`**；要用户看图决策时不要交空 `checks`！
   - **`annotations` & `sketches`（User → Agent 专属）**：红标点/框批注与画笔涂鸦仅供用户反馈，**严禁 Agent 预填 `annotations`**！每次 `board.py patch` 自动清空上轮已处理完的 `annotations` 与 `sketches`。
4. **排板与比例标尺卫生**：
   - `Z=0` 主轴（`rail: true`）默认按全身站姿头身比等高对齐；如果本轮只对比**局部特写**（如头部/发型/手爪改前改后），请将不相关的全身历史图与局部特写清晰区分（参考局部放自由区 `rail: false` 或新建 `zones` 分组，或设置 `"showGuides": false` 关闭全身头身比标尺），避免大全身与小头像在身高轨上比例打架。

---

## 五、标准调用流程（不自动弹浏览器，热重载零重启）

完整字段与补丁格式见 [board-schema.md](references/board-schema.md)。将 `<ovm-board>` 替换为本技能实际目录：

### 1. 首次启动直连服务（不加 `--open`，把链接给用户自行点开）

写入初始 `board/workspace.json` 后启动多线程 `ThreadingHTTPServer`（直连优先；仅端口受限或离线发送时降级 `build`）：

```sh
python3 -u <ovm-board>/scripts/board.py serve board/workspace.json --project-dir .
```

> 启动后会打印 `Serving OVM Board at http://127.0.0.1:<port>/`——**直接把该链接发在对话里让用户自行点开，不要传 `--open` 自动弹浏览器窗口**。若需离线单文件降级：`python3 <ovm-board>/scripts/board.py build board/workspace.json -o board/board.html --project-dir .`（告知文件路径即可，同样不强弹浏览器）。

### 2. 后续任意一轮增量更新（直接 `patch`，无需重启正在运行的 `serve`）

写出轻量增量补丁 JSON（放在项目工作目录如 `work/patch.json` 或 `board/.patch.json`，用完删除），合并进唯一的 `board/workspace.json`：

```sh
python3 <ovm-board>/scripts/board.py patch board/workspace.json work/patch.json --project-dir .
rm -f work/patch.json
```

- **若先前启动的 `board.py serve` 仍在运行**：服务会在用户刷新页面（或点击右上角自动出现的「↻ 有新补丁 · 刷新」按钮）时**自动热重载磁盘最新的 `workspace.json` 与图片**，无需 `kill` 和重启服务，直接把现有链接发给用户提示刷新即可！
- **若服务已在上轮用户提交后自动退出或尚未启动**：执行一次 `board.py serve board/workspace.json --project-dir .`（不加 `--open`），把新链接发给用户。

### 3. 等待回传

- **直连模式**：用户点「提交反馈给 Agent」后，脚本原子写入 `board/feedback.md`、`board/feedback.json`（及按需写入的 `board/sketch_*.png`）并回写 `board/workspace.json` 后退出；
- **静态降级模式**：请用户点「一键复制反馈给 Agent」粘贴回对话。

**Done when**：`board/workspace.json` 已完成原地对账或增量补丁、直连服务运行中（或离线单文件已生成），且已在对话中给出清晰可点击的本地链接（未擅自弹浏览器）。

---

## 六、维护与扩展本看板

修改前端样式、交互或向 `assets/modules/` 新增全周期模块前，先读 [ui-architecture.md](references/ui-architecture.md)。
