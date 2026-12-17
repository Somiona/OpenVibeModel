# OpenVibeModel — Coding Agent Entry

接到按参考图在 Blender 中建模、局部修形或网格质检的任务时，优先从 [ovm-native](skills/ovm-native/SKILL.md) 开始，按当前任务只加载需要的技能与参考文档：

- 总工作流、读图、拓扑基础与双 MCP 联动：[skills/ovm-native/SKILL.md](skills/ovm-native/SKILL.md)（MCP 配置见 [blender-mcp.md](skills/ovm-native/references/blender-mcp.md)）
- 轻量项目目录与全周期本地增量视觉看板（`board.py`）：[skills/ovm-board/SKILL.md](skills/ovm-board/SKILL.md)
- 从立绘补全 3D 工程三视图与 3D 白模先行混合路径：[skills/ovm-refsheet/SKILL.md](skills/ovm-refsheet/SKILL.md)（底层通用生图提示词技能：[ovm-imgen-gpt-image](skills/ovm-imgen-gpt-image/SKILL.md) / [ovm-imgen-nano-banana](skills/ovm-imgen-nano-banana/SKILL.md)）
- Blender 原生点边面建模与 `cage.py`：[skills/ovm-native-mesh/SKILL.md](skills/ovm-native-mesh/SKILL.md)
- 头部、五官、耳发与角色面型：[skills/ovm-head-face/SKILL.md](skills/ovm-head-face/SKILL.md)
- 躯干关节、手足尾巴与分层服装：[skills/ovm-body-wardrobe/SKILL.md](skills/ovm-body-wardrobe/SKILL.md)
- 关节布线、绑骨权重与动态形变（含 `pose_audit.py`）：[skills/ovm-rig-deform/SKILL.md](skills/ovm-rig-deform/SKILL.md)
- 视觉对照批注与 `check_mesh.py` 验收：[skills/ovm-review/SKILL.md](skills/ovm-review/SKILL.md)
- 手动建模与角色设计带练（导师模式）：[skills/ovm-teach/SKILL.md](skills/ovm-teach/SKILL.md)

## 执行约定

1. **环境与双 MCP 引导**：先确认本地 `blender` 可执行、用户已给出参考图和任务边界（新建全身 / 只做头部 / 局部修形 / 仅做网格质检），在用户自己的项目目录中操作。若尚未配置 Blender MCP 且用户希望实时交互建模，按 [blender-mcp.md](skills/ovm-native/references/blender-mcp.md) 征得用户同意后协助安装：
   - **官方 MCP**（Blender 5.1+）：Blender 端端口开到 **`9876`**，MCP 客户端配置名为 **`blender-official`**（`BLENDER_MCP_PORT=9876`）。
   - **社区 MCP**（`mcp-for-blender`）：Blender 端端口调到 **`9877`**，MCP 客户端配置名为 **`blender-community`**（`--port 9877` / `BLENDER_PORT=9877`）。
   - **若用户拒绝安装 MCP**：不要强求或重复安装，直接使用本地 Blender 内置的 `bpy`、`bmesh`、修改器、形态键与 `cage.py` 等**无需额外下载**的方式继续完成建模、编辑与出图。
2. **模型编辑方式（优先 MCP/脚本，可选配合 Computer Use）**：已启用 MCP 时，优先用 Blender GUI 打开目标 `.blend` 工程，通过 MCP 结合 `bpy`、`bmesh`、修改器、形态键与 `cage.py` 实时编辑模型、调整拓扑与视口出图（不只是铺线，覆盖全流程模型编辑）；如果当前 Agent 具备 **Computer Use** 能力，也可按需配合操作 Blender 界面（如启用插件、调整视口显示、处理界面交互）；若未安装或用户拒绝安装 MCP，则全程使用本地 Blender 自带的 `bpy` / `bmesh` 脚本（无需下载任何外部组件）完成。
3. **坚持原生四边面底线**：不导入第三方成品网格，不调用社区 MCP 里的一键 AI 生成 3D 或外部资产库下载来替代手建模型，不用体素重构或遮挡掩盖裂缝，保留 `examples/` 仅作范例对照。
4. **双验收交付**：每次关键修改后保存 `.blend` 副本，用同机位视图（或 MCP 视口截屏/渲染）对照原画，并运行 `skills/ovm-review/scripts/check_mesh.py`（涉及绑定/权重/动态形变时配合 `skills/ovm-rig-deform/scripts/pose_audit.py`）汇报实测结果与未覆盖限制。
5. **教学带练安全边界**：当用户明确提出想学习手动 Blender 建模或角色/模型设计知识时，切入 [ovm-teach](skills/ovm-teach/SKILL.md) 在独立学习目录中操作，优先复制主工程安全副本或生成微型练习 `.blend` 供用户亲手练习并客观批改，绝不直接覆写主工程。

## 维护本仓库

- 改动技能、文档或脚本前先读 [CONTRIBUTING.md](CONTRIBUTING.md)。
- **图片资源规范**：向仓库（含 `examples/`、`proj/`、`skills/` 等目录）新增或更新图片时，必须先将位图转换为 `.webp`（推荐 `cwebp -q 90 -m 6 input.png -o output.webp`）或使用 `.svg` 矢量图，并删除原始 `.png`/`.jpg` 等文件，不要把其他格式的图片提交到仓库（`tools/check.py` 会自动拦截）。
- **维护本地交互看板（`ovm-board`）的 UI/UX 与工程约定**：
  - **零依赖单一增量工作台**：严禁引入 `venv` / `pip` / `npm` 或外部 CDN；由纯 Python 3.9+ 标准库脚本（多线程 `ThreadingHTTPServer`）拼装 `shell.html`、`theme.css`、`core.js` 与 `modules/*.js`（新功能以独立模块注册接入）。全周期仅维护开放目录（`design/ model/ export/ work/ board/`）与唯一持久化 `board/workspace.json`（固定 3 文件 `workspace.json / feedback.md / feedback.json`，严禁 `rounds/` 爆炸）；后续迭代一律用 `board.py patch` 沿 `Z=0` 主轴横向追加；画板绝不搬删磁盘文件，仅在原路径缺失时按 `sha256` 惰性自愈；默认优先 `serve`，仅端口受限或离线场景降级 `build`。
  - **双向通道隔离与空间控制权**：`checks` 仅供 Agent → User（聚焦 3–6 条，局部项必带 `anchor` 供图面悬停预览与点击就地决策），`annotations` / `sketches` 仅供 User → Agent（严禁 Agent 预填红标）。全视口三块圆角气泡卡片自适应；左侧为平滑零阻力 `Z=0` 主轴区画板（默认开启左边缘中文头身比标尺、8 点等比缩放+旋转与旋转感知坐标、柔和粉彩绿/灰阴影区分主轴与自由区、纯画板非嵌套不重叠虚拟分区且支持标题 `🔗` 整组拉线、可点击 `Delete` 删除且端点锚柄可拖拽的跨图连线、空白框选 + `Shift` 多选、触控板原生平移/缩放且禁重复快捷键、拖图 SHA-256 去重落盘至 `design/`、全局 `Cmd/Ctrl+Z` 撤销重做与 `localStorage` 草稿保护）；节点动作统一通过 `OVMBoard.registerContextAction` 注册到智能上下文胶囊，左侧底部悬浮栏**只控制画布渲染表现与视口整理**，右侧采用动态顶层目录资产库与底部导航栏切换编辑上下文。
  - **统一控件语义与去冗余**：浮动胶囊菜单由 `OVMUI.createFloatingPillMenu` 统一提供（显式声明 `radio` / `toggle-radio` / `multi` 三态），禁止冗余宏按钮与原生 `window.prompt`；条件动作仅在状态改脏时显示；列表新增统一放底部虚线加号卡片；批注须显式点击「+ 新增批注」武装后点/框落点，色卡初始不默认选中；界面文案统一使用标准图形学术语，禁用第三方软件商标名。
  - **交互与 DOM 避坑**：跨区关联统一通过顶层 SVG 导引线连接侧边栏/弹出核对卡边缘与图面锚点；图面拖拽必须在 `mousedown` 首行锁定活体坐标系，拖拽期间严禁触发整页画布重绘（留到 `mouseup` 同步）；改动前端后须用 `node --check` 校验全部 JS 并实测 `init / serve / patch / build` 与 `sha256` 路径自愈。

修改后在仓库根目录运行：

```sh
python3 tools/check.py
python3 -m unittest discover -s tests
```
