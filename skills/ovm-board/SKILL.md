---
name: ovm-board
description: 面向 3D 建模全周期的开放式项目目录约定与零依赖本地增量式视觉画板看板：维持清爽可读的工程目录，并用单一持久化 board/workspace.json 驱动以中央 Z=0 基准地平线为核心的交互式 HTML 工作台，支持增量补丁更新（board.py patch）、主轴横向演进与叠图对比、自由区纯画板虚拟分区与整组拉线、跨图可拖拽/可删除连线、惰性 SHA-256 路径自愈、色卡校准与用户专属红标批注回传（incremental project workspace, ground-rail infinite visual board, interactive HTML palette & review workbench）。
---

# 建模全周期工程目录与本地增量视觉看板

本技能提供两项全周期基础能力：**保持项目目录清爽有序且不锁死工具链**，以及**用单一持久化、零依赖模块化 HTML 看板承载需要多图可视化的人机协作节点**——Agent 只需维护唯一的 `board/workspace.json`（首次写入，后续每轮调用 `board.py patch` 增量追加）并调用 [board.py](scripts/board.py)，脚本自动将 [shell.html](assets/shell.html)、[theme.css](assets/theme.css)、[core.js](assets/core.js) 与 `assets/modules/*.js` 拼装为交互工作台（**不要把前端源码读进上下文或手动修改 HTML**）。

> **何时上看板 vs 何时直接对话**：纯文字意图澄清（如冷启动摸方向、问目标渲染风格/用途、接手已有工程定范围）**直接在对话里快速过 1–2 轮**，不要杀鸡用牛刀强开看板；**当需要展示多张图对照、原图核色、头身比标尺对齐、底对齐叠图，或让用户做 Draw-Over 涂鸦/红标批注时**（典型如 C0 立绘核色、三视图验收、C1 白模大形、C2/C3 渲染复查），再启动或增量更新本看板。

---

## 一、轻量开放的项目目录约定（不锁死工作流）

3D 制作会穿插修图、反复改模、外部贴图绘制或绑定测试，不做僵化的线性编号瀑布。推荐默认只用以下 **5 个一眼看懂的顶层目录**（**若接手的是已有半成品或杂乱目录，先盘点现状并征得用户同意后再提议整理，绝不擅自搬迁或删改用户原文件**；教学带练仍遵守 [ovm-teach](../ovm-teach/SKILL.md) 独立目录边界）：

```text
<project-root>/
├── design/        # 全部参考与设计素材（原立绘、设定表、spec.md、各版三视图与局部图；用户拖入的新图自动落盘于此）
├── model/         # Blender 主工程与里程碑快照（char_v01.blend、char_v02.blend、白模/绑骨稿）
├── export/        # 最终交付导出物（VRM / FBX / GLB / 贴图包）
├── work/          # Agent 工作代码与临时中间产物（bpy/bmesh 构建脚本、临时裁图/渲染、体检 JSON 等）
└── board/         # 看板系统唯一固定目录（始终仅维护 3 个核心文件，不建 rounds/ 归档子目录！）
    ├── workspace.json   # 单一持久化画板状态（主轴演进、色卡、虚拟分区、便签、连线、当前待核对项）
    ├── feedback.md      # 最新一次用户提交的易读摘要（每次提交覆盖更新）
    └── feedback.json    # 最新一次结构化提交数据（每次提交覆盖更新；仅用户涂鸦时附 sketch_*.png）
```

- **允许按需扩展主题目录**：当项目进入贴图绘制、专门绑定或渲染验收等阶段，Agent 可征得或告知用户后按需增设 `textures/`、`rig/`、`renders/` 等顶层目录；右侧「资产库」会自动动态扫描并生成对应筛选标签，无需修改任何前端代码。
- **Agent 定期整理 + 看板惰性自愈**：跨多轮迭代后，Agent 应定期将淘汰草稿整理进子目录（如 `design/archive/`），**画板绝不在后台替用户搬运或删除真实磁盘文件**。`board/workspace.json` 为每张图记录 `sha256`；日常打开零扫盘，仅当某张图因整理被移动导致原路径缺失时，`board.py` 会自动按 `sha256` 找回新路径并自愈回写 `workspace.json`。

可按需执行一次目录初始化（纯 Python 3.9+ 标准库，不覆盖已有文件；Windows 下若 `python3` 命中微软商店别名，改用 `py -3` 或 `python`，详见 [跨平台环境避坑](../ovm-native/references/environment.md)）：

```sh
python3 <ovm-board>/scripts/board.py init .
```

---

## 二、铁律：单一增量画板与严格双向通道分工

1. **禁止每轮新建一个独立看板**：整个项目只维护 **`board/workspace.json`** 一份画板状态。用户通过直连模式提交后，画布上的色卡、分组、图面排版、旋转、纯画板虚拟分区、便签与连线都会自动回写保存进 `board/workspace.json`；后续按里程碑产出新图（沿 `Z=0` 主轴自然横向演进：`原立绘 → 参考/三视图/SVG 蓝图 → C1 白模正交与 3/4 剪影 → C2 净体清书 → C3 成模对照`）时，**必须调用 `board.py patch` 增量追加到主轴右侧**，完整保留用户已有色卡、分组、分区与布局，绝不推翻重来。
2. **自由区按职责组织参考（按需）**：多参考图协作时，可用纯画板虚拟分区按参考职责归纳（例如「比例与剪影」「脸型块面」「服饰/装备拆解」「材质表现」），并通过分区标题 `🔗` 整组拉线指向目标部位；默认零分区，不强建。
3. **严格区分人机通道（Draw-Over / 赤入れ 闭环，严禁串台）**：
   - **`checks`（Agent → User 专属）**：Agent 发起的读图确认、风格/路线/发型策略抉择、自检疑点或体检摘要（聚焦 3–6 条核心结论，凡涉及画面局部结构**务必附 `anchor: { imageId, x, y }`**，未确认前在图上显示醒目黄点支持悬停与点击就地决策，确认后自动消失）。
   - **`annotations` & `sketches`（User → Agent 专属 Draw-Over 通道）**：红标点/框批注与画笔涂鸦**仅供用户在画板上直接圈改轮廓、比例线与细节反馈给 Agent**。**严禁 Agent 在任何阶段的 JSON 或补丁中往 `annotations` 预填自检红标或大段文字**！每次 `board.py patch` 都会自动清空上一轮已处理完的用户 `annotations` 与 `sketches`，给用户留出干净画布。

---

## 三、标准调用流程（首次启动 + 后续增量 Patch）

完整 JSON 与补丁字段见 [board-schema.md](references/board-schema.md)。将 `<ovm-board>` 替换为本技能实际目录：

### 1. 首次建板与直连启动（直连优先、静态兜底）

写入初始 `board/workspace.json` 后，默认优先启动直连模式（多线程 `ThreadingHTTPServer`，支持拖图 SHA-256 去重落盘至 `design/`、提交自动落盘并回写 `workspace.json`）：

```sh
python3 <ovm-board>/scripts/board.py serve board/workspace.json --project-dir . --open
```

> 仅当本地端口受限或需离线发送单文件时，降级静态打包：`python3 <ovm-board>/scripts/board.py build board/workspace.json -o board/board.html --project-dir . --open`（用户点「一键复制反馈给 Agent」回传）。

### 2. 后续任意一轮增量更新（三视图 v1 / v2、3D 白模对照等）

写出轻量增量补丁 JSON（如临时 `board/patch.json`，只需写本轮新增的 `images`、更新的 `stage` 与新的 `checks`），合并进唯一的 `board/workspace.json` 后重新启动 `serve`：

```sh
python3 <ovm-board>/scripts/board.py patch board/workspace.json board/patch.json --project-dir .
rm -f board/patch.json
python3 <ovm-board>/scripts/board.py serve board/workspace.json --project-dir . --open
```

- `patch` 会自动保留用户的色卡与分组、虚拟分区、自定义便签、已有图片排版与连线；把新 `rail: true` 图追加到基准轨最右侧；将 `checks` 替换为本轮待核对项；并将 `annotations` / `sketches` 清空等待用户新一轮反馈。
- 若本轮整理了项目目录导致旧图路径变更，只需在 `patch.json` 的 `images` 里用相同 `id` 更新 `path`（或直接交给 `board.py` 的 `sha256` 惰性自愈）。

### 3. 告知用户并等待回传

- **直连模式**：把环回地址（`127.0.0.1:<port>`）告知用户；用户点 **「提交反馈给 Agent」** 后，脚本自动覆盖写入 `board/feedback.md`、`board/feedback.json`（及按需写入的 `board/sketch_*.png`）并同步保存 `board/workspace.json` 后退出，Agent 读取反馈继续。
- **静态降级模式**：告知 `board/board.html` 路径，请用户点 **「一键复制反馈给 Agent」** 粘贴回对话。

**Done when**：目录清爽、唯一持久化 `board/workspace.json` 已创建或增量更新并成功启动 `serve`（或不可用时的静态 `build`），且已停下等待用户提交回传。

---

## 四、维护与扩展本看板

修改前端样式、交互或向 `assets/modules/` 新增全周期模块前，先读 [ui-architecture.md](references/ui-architecture.md)。
