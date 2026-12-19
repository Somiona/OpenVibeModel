# OpenVibeModel — Repository Maintenance Guide for Coding Agents

本文件面向**维护和开发 OpenVibeModel 仓库本身**的 Coding Agent（修订技能、脚本、看板、文档、多语言翻译、单测与发布校验）。

> 若用户是直接克隆本仓库后要求**执行实际 3D 建模 / 改模 / 质检 / 带练任务**，不要把本文件当建模手册：直接读取总控技能 [skills/ovm-core/SKILL.md](skills/ovm-core/SKILL.md)（手动带练切入 [skills/ovm-teach/SKILL.md](skills/ovm-teach/SKILL.md)），并在用户自己的项目目录中操作，不要把 `.blend` 或过程文件写进本仓库源码目录。

---

## 仓库结构速览

| 路径 | 职责 |
| :--- | :--- |
| `skills/ovm-*/` | **19 个平级正交工作流技能**（总控入口 [skills/ovm-core/SKILL.md](skills/ovm-core/SKILL.md)），是 `npx skills` 与 `tools/export.py` 的唯一分发单元 |
| `skills/ovm-board/` | 纯 Python 3.9+ 标准库 + 零依赖前端实现的本地交互视觉看板（`scripts/board.py` + `assets/`） |
| `tools/` | 离线导出 [export.py](tools/export.py) 与全仓一致性校验 [check.py](tools/check.py)（含图谱可达性、图片格式与 zip 导出往返校验） |
| `tests/` | 单元测试（覆盖 `board.py`、`cage.py`、`check.py`、`pose_audit.py`、`rear_profile.py`） |
| `docs/` & `docs/i18n/` | [lessons.md](docs/lessons.md)（实战踩坑）、[sources.md](docs/sources.md)（公开外链出处）及 `README` / `CONTRIBUTING` 的英、法、日、俄四语同步版本 |
| `examples/` & `proj/` | Snow 范例与诞生日记（配图属 CC BY-NC-SA 4.0，© Gelercatty，仅作展示，不作新角色底模） |
| `temp/` | 本地 `.gitignore` 归档的调研参考库与历史实测快照（索引见 `temp/README.md`），**严禁提交入仓或复制未脱敏/非开源素材进 `skills/`** |

---

## 维护技能与文档的核心原则

改动任何技能、脚本或文档前，先读 [CONTRIBUTING.md](CONTRIBUTING.md)（特别是其中的技能编写方法论），并守住以下仓内红线：

1. **保持「术与道分离」与反过拟合**：
   - `SKILL.md` 只承载职责边界、核心心法（「道」）、关键路由与审改原则，保持精炼；具体工艺、解剖、工具细节按正交维度拆到 `references/`，不写巨型合订本，也不过度压缩丢掉实操细节。
   - **绝不把案例、词表或检查项写成封闭枚举或硬编码映射**——文档所列永远只是启发坐标与防盲视雷达，避免前沿模型在指令遵循下丧失视觉判断与世界知识推理能力。
   - **写实结构与风格化 Remix 解耦**：基础解剖/几何规律与艺术风格化/跨物种改编分文件或分层表述，不把某一特定画风绑定成通用建模前提。
2. **维持跨技能口径一致**：
   - 涉及 Blender 编辑的技能与脚本须统一遵循**通用开工前 Setup Chore**（兼容任意用户目录、检查 Blender 5.1+ 与双 MCP、按 `ovm-core` 插件表主动提议当前任务整套免费开源插件并优先调用已装插件、不静默退化无头脚本）、**单活体前台画布**（不在常规迭代中另存 `-02.blend` 副本、原子修改末尾单次 `ed.undo_push`、`is_dirty == True` 原位承接、后台仅限只读/并行多方案探索后收敛）及**双轨验收**（独立无上下文审美审改闭环 + 分域技术体检）。
   - 动态与多图分析文案不固化联系表行列尺寸（支持原生视频时直读视频，否则自适应拼矩阵）；重度采风或拆模类子 Agent 约定 `L0 → L1 → L2` 逐级落盘。
3. **平级结构、离线边界与连通性契约**（`tools/check.py` 强制校验）：
   - 所有技能必须平铺于 `skills/ovm-<name>/SKILL.md`，frontmatter 仅用单行 `name:`、`description:`（仅限用户显式触发的技能如 `ovm-teach` 可附 `disable-model-invocation: true`），`description` 中禁用 `: `、` #` 与 `<>`。
   - 每个技能目录下的所有 `.md` 和 `.py` 必须能从该技能自身 `SKILL.md` 及总入口 [skills/ovm-core/SKILL.md](skills/ovm-core/SKILL.md) 通过相对路径链接到达；`SKILL.md` 内 CLI 示例的 `<ovm-...>/scripts/*.py` 必须真实存在。
   - `skills/` 内部**严禁出现 `http://` / `https://` 外链**（确保打包分发完全离线），公开参考来源统一登记在 [docs/sources.md](docs/sources.md)。
4. **脚本零外部依赖与按域拆分**：
   - `skills/*/scripts/` 与 `tools/` 仅依赖 Python 3.9+ 标准库和 Blender 原生 `bpy`/`bmesh`，不强绑定 `uv` 或第三方包，兼容 Windows（`py -3` / `npx.cmd`）。
   - 按资产范式与职责拆分单一用途脚本（如 `check_quad_mesh.py`、`check_hardsurface.py`、`check_print_mesh.py`、`check_pattern_mesh.py`、`pose_audit.py`），不把异构检查硬塞进单脚本靠大量 flag 切换。
5. **图片资源与多语言文档同步**：
   - **图片格式红线**：向仓库（含 `examples/`、`proj/`、`skills/` 等）新增或更新图片时，必须先将位图转为 `.webp`（推荐 `cwebp -q 90 -m 6 input.png -o output.webp`）或使用 `.svg` 矢量图，并删除原 `.png`/`.jpg` 文件（`tools/check.py` 会自动拦截）。
   - 增删或重命名技能、变更入口/脚本路径、或修订 [README.md](README.md) / [CONTRIBUTING.md](CONTRIBUTING.md) 核心内容时，须同步检查并更新 `docs/i18n/` 下全部 8 份英/法/日/俄文档，以及 `docs/lessons.md`、`docs/sources.md`、`examples/`、`proj/`、`tools/export.py` 和 `tests/` 中的路径引用。
   - 新增/修改技能或引用资料时严守版权与脱敏边界：绝不把第三方付费模型/贴图或未授权个人图集纳入仓库。

---

## 维护 `ovm-board` 的 UI/UX 与工程约定

修改 [skills/ovm-board/](skills/ovm-board/SKILL.md) 时必须严格遵守以下实现与交互红线：

- **零依赖单一增量工作台**：严禁引入 `venv` / `pip` / `npm` 或外部 CDN；由纯 Python 3.9+ 标准库脚本（多线程 `ThreadingHTTPServer`）拼装 `shell.html`、`theme.css`、`core.js` 与 `modules/*.js`（新功能以独立模块注册接入）。同时支持标准五目录（`design/ model/ export/ work/ board/`）与兼容任意用户结构的 `--minimal`（仅建 `board/`、`uploadDir` 可配置并回退 `board/uploads/`）；全周期仅维护唯一持久化 `board/workspace.json`（固定 3 文件 `workspace.json / feedback.md / feedback.json`，严禁 `rounds/` 爆炸）；后续迭代一律用 `board.py patch` 沿 `Z=0` 主轴横向追加；`serve` 支持磁盘热重载（`GET /` 与 `GET /api/version` 检测 `workspace.json` 变更并展示轻量刷新提示条），**默认不传 `--open` 自动弹浏览器**而是由 Agent 在对话输出链接；绑定 `filePath` 的 `.md` 文档卡片支持失焦 + 30 秒 Copy-on-Write 自动保存（`POST /api/save-card` 乐观锁 `baseSha256`，外部改动返回 `409` 并弹出内联冲突条，严禁静默覆写磁盘或写入 `board/feedback.md`）；画板绝不搬删磁盘文件，仅在原路径缺失时按 `sha256` 惰性自愈；默认优先 `serve`，仅端口受限或离线场景降级 `build`。
- **双向通道隔离与空间控制权**：`checks` 仅供 Agent → User（聚焦 2–6 条，局部项必带 `anchor` 供图面悬停预览与点击就地决策），`annotations` / `sketches` 仅供 User → Agent（严禁 Agent 预填红标）。全视口三块圆角气泡卡片自适应；左侧为平滑零阻力 `Z=0` 主轴区画板（默认开启左边缘中文头身比标尺且支持 `patch` 切换 `showGuides`、8 点等比缩放+旋转与旋转感知坐标、柔和粉彩绿/灰阴影区分主轴与自由区、纯画板非嵌套不重叠虚拟分区且支持标题 `🔗` 整组拉线、可点击 `Delete` 删除且端点锚柄可拖拽的跨图连线、空白框选 + `Shift` 多选、触控板原生平移/缩放且禁重复快捷键、拖图 SHA-256 去重落盘、全局 `Cmd/Ctrl+Z` 撤销重做与 `localStorage` 草稿保护）；节点动作统一通过 `OVMBoard.registerContextAction` 注册到智能上下文胶囊，左侧底部悬浮栏**只控制画布渲染表现与视口整理**，右侧采用动态顶层目录资产库与底部导航栏切换编辑上下文。
- **统一控件语义与去冗余**：浮动胶囊菜单由 `OVMUI.createFloatingPillMenu` 统一提供（显式声明 `radio` / `toggle-radio` / `multi` 三态），禁止冗余宏按钮与原生 `window.prompt`；条件动作仅在状态改脏时显示；列表新增统一放底部虚线加号卡片；批注须显式点击「+ 新增批注」武装后点/框落点，色卡初始不默认选中；界面文案统一使用标准图形学术语，禁用第三方软件商标名。
- **交互与 DOM 避坑**：跨区关联统一通过顶层 SVG 导引线连接侧边栏/弹出核对卡边缘与图面锚点；图面拖拽必须在 `mousedown` 首行锁定活体坐标系，拖拽期间严禁触发整页画布重绘（留到 `mouseup` 同步）；改动前端后须用 `node --check` 校验全部 JS 并实测 `init (--minimal) / serve / patch 热重载 / build / save-card 409 冲突` 与 `sha256` 路径自愈。

---

## 改动后必跑校验

在仓库根目录执行：

```sh
python3 tools/check.py
python3 -m unittest discover -s tests
```

- 改动 `skills/ovm-board/assets/` 前端 JS 时，补跑全部 JS 的 `node --check` 并实测看板核心链路。
- 改动 `skills/ovm-review-tech/scripts/check_quad_mesh.py` 时，补跑 Blender 无头校准自测：
  ```sh
  blender -b --factory-startup --disable-autoexec --python-exit-code 1 \
    --python skills/ovm-review-tech/scripts/test_quad_mesh.py
  ```
