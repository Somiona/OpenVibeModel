---
name: ovm-native
description: 根据参考图、已有半成品工程或模糊想法在 Blender 中用原生点、边、面从零建模或做局部修形的总工作流。负责上下文自主推断分流、可验证里程碑节点（C0–C3）、读图定坐标、造型判断、拓扑规划，并按需调度前置参考、视觉看板、建网、头部、身体、绑骨与验收技能（Blender native quad character modeling workflow）。
---

# 从想法或参考图到可编辑控制笼

能看图、读本地文件、运行 Blender 即可开工。下列链接都相对本技能目录（通过 `npx skills` 安装到 `.agents/skills/` 或 `~/.agents/skills/` 后同样有效）。只读当前部位用得上的内容——例如只做单眼时跳过口型、全身和无关配件。使用随附资料完成建模，默认离线。示例角色不作为底模。

> **总原则**：**锁死可验收节点（C0–C3）与原生四边面底线，不把中间战术写死**。根据上下文已有材料与用户意图灵活推进；简单文字澄清直接在对话里快速过 1–2 轮，涉及多图可视化对照、固有色校准、叠图或涂鸦批注时再启用 [ovm-board](../ovm-board/SKILL.md)。

## 技能分工与调度

| 阶段 / 任务 | 对应技能或文档 | 什么时候读 |
| --- | --- | --- |
| 项目整理与本地增量看板（按需视觉协作） | [ovm-board](../ovm-board/SKILL.md) | 需整理项目目录（`design/ model/ export/ work/ board/`），或需在浏览器里核色、多图等高叠图、纯黑剪影/白模 Draw-Over 涂鸦与红标批注时启用 |
| 冷启动收敛与工程参考图（可选前置） | [ovm-refsheet](../ovm-refsheet/SKILL.md) | 只有模糊想法/零散参考图需探索收敛，或只有单张立绘、缺少正/侧/背工程视图、需跨风格/头身比转译、或需白模渲染反哺 Paint-Over 时启用 |
| 跨平台环境探测与命令避坑（按需） | [environment.md](references/environment.md) | 首次配置、`blender` / `python` 找不到、Windows PowerShell 5.1 编码/策略报错或 Git Bash 路径异常时查阅 |
| Blender 双 MCP 配置与实时编辑 | [blender-mcp.md](references/blender-mcp.md) | 引导用户安装 `blender-official`（9876）与 `blender-community`（9877），用 Blender 打开目标项目结合 MCP + `bpy` 实时编辑模型 |
| 读图与坐标约束 | [reference.md](references/reference.md) | 从单图、设定表或多视图提取锚点、深度线索与不确定区 |
| 造型判断与隔离 | [judgment.md](references/judgment.md) | 判断失真来自视角、比例、体积、拓扑还是附件 |
| 拓扑与分区规则 | [topology.md](references/topology.md) | 规划开口、面带、桥接、镜像、极点与封口 |
| 原生网格操作与脚本 | [ovm-native-mesh](../ovm-native-mesh/SKILL.md) | 从空网格放点、连线、铺面、桥接、镜像或用 `cage.py` 落地 |
| 头部、五官与角色面型 | [ovm-head-face](../ovm-head-face/SKILL.md) | 颅面后脑、眼口环线、耳根毛发，以及猫科/动漫/长吻/Q 版面型 |
| 身体、手足尾与服装 | [ovm-body-wardrobe](../ovm-body-wardrobe/SKILL.md) | 双足躯干与关节、手掌兽爪、尾巴、分层衣物与接触防穿插 |
| 关节布线、绑骨权重与动态形变 | [ovm-rig-deform](../ovm-rig-deform/SKILL.md) | 深层关节折叠布线、局部增减线与极点、骨轴与蒙皮权重、姿势修正（含四足/多肢/有翼）与 `pose_audit.py` 动态体检 |
| 视觉对照与分级验收 | [ovm-review](../ovm-review/SKILL.md) | 按 C1–C3 分级验收、Draw-Over 涂鸦/红标回控制笼、`check_mesh.py` 自动质检 |
| 手动建模与角色设计导师 | [ovm-teach](../ovm-teach/SKILL.md) | 用户明确想自己学手动建模、拓扑/绑骨或角色设计原理时，用主工程安全副本或微型练习场跨会话带练 |

---

## 一、先静默推断上下文，再按现状自然分流

不要机械照本宣科盘问。先观察对话与当前目录里**已经有什么**，只问最关键的缺口（默认先在对话里轻快确认，不必一开始就启动看板）：

1. **环境与模式确认**：
   - 确认本地 `blender` 与 Python/双 MCP（`blender-official` 9876 / `blender-community` 9877）可用情况（遇到 Windows/Unix 路径或 Shell 兼容问题查 [environment.md](references/environment.md)）；尚未配置且用户希望实时交互时，按 [Blender 双 MCP 指南](references/blender-mcp.md) 征得同意后协助安装；未启用 MCP 时也可全程用本地 `bpy`/`bmesh` 离线脚本完成。
   - 若用户明确想自己动手学建模或角色设计，直接转入 [ovm-teach](../ovm-teach/SKILL.md) 在独立学习目录中带练。
2. **若目录里已有工程或半成品素材**：
   - 先梳理现有 `.blend`、参考图与渲染现状；**若文件较散乱，主动询问是否需要先整理目录**（征得同意后再整理，绝不擅自搬删用户原文件）。
   - 与用户决策下一步是**接着做、局部修形（锁保护区）、局部回退重锁大形，还是仅做质检**，直接切入对应里程碑节点（无需从头走 C0）。
3. **若为新建任务，按参考材料清晰度自然漏斗分流**：
   - **目标用途与渲染风格前置**：哪怕材质/UV/Shader 生产放在 C3 之后，也应在开建前在对话里确认**目标渲染风格（如三渲二 NPR / 半写实 PBR / 风格化）与最终用途（直播实时面捕 / 游戏引擎 / 静态渲染 / 3D 打印）**——它们会直接决定脸部曲面、头发分片、关节与面数策略。
   - **有可直接照建的完整三视图**（且不改风格/头身比）：无需绕路补图或强制重做低模，确认用途与盲区假设后，直接推荐走**原生低密控制笼渐进细化**（直接从 C1 推进到 C2/C3）。
   - **没有完整三视图，但有单张立绘（或需跨风格/改头身比）**：转入 [ovm-refsheet](../ovm-refsheet/SKILL.md)，让用户决定是打磨完整三视图、白模够用即放行，还是走混合白模先行（多参考解耦 / SVG 轮廓与硬边花纹蓝图 / 白模渲染反哺 Paint-Over）。
   - **连立绘也没有（只有零散参考或纯模糊想法）**：转入 [ovm-refsheet](../ovm-refsheet/SKILL.md) 的冷启动收敛流程——先在对话里快速澄清，描述很模糊时主动结合搜索、识图或草图给出 **2–3 个具象方向**让用户挑改，收敛出 `design/spec.md` 与参考板后再进建模。

---

## 二、可验证节点（C0–C3）与双路径推进

每个节点内部由 Agent **自主闭环迭代**（写脚本/MCP 编辑 → 多机位渲染自检 → 修正，2–3 轮后再汇报，避免每改几个点就打断用户），**只在关键节点停下来请用户拍板**（涉及多图对照、核色、叠图或涂鸦时推上同一个 [ovm-board](../ovm-board/SKILL.md)）：

| 节点 | 过关标准（只锁出口，不锁死手段） | 开放战术与对应技能 |
| --- | --- | --- |
| **C0 · 设定与路线对齐** | 目标渲染风格/用途、`design/spec.md`、盲区处理、冲突时「以谁为正」清晰 | 对话快速确认；多图/核色时挂 [ovm-board](../ovm-board/SKILL.md)；缺图或冷启动走 [ovm-refsheet](../ovm-refsheet/SKILL.md) |
| **C1 · 形体与比例锁定** | 正/侧/背正交 + 对齐原画的 3/4 主视角 + 纯黑剪影站得住，经用户叠图/Draw-Over 认可 | **路线 A（已有清晰三视图）**：直接用 [ovm-native-mesh](../ovm-native-mesh/SKILL.md) 起低密度原生四边面控制笼渐进细化，无需推倒重做；<br>**路线 B（无三视图 / 跨画风 / 强试错）**：先用低模 Blockout（可配 SVG 剪影/硬边花纹对齐）快速迭代锁形，定型后冻结为 `*_Blockout_Ref` 模具（可按需导出白模图反哺 Paint-Over），再沿模具清书四边面 |
| **C2 · 净体拓扑过检** | 净头与净身体全四边面底笼成立、眼口/耳根/关节接缝干净、`check_mesh.py` 无致命几何问题 | [ovm-head-face](../ovm-head-face/SKILL.md) + [ovm-body-wardrobe](../ovm-body-wardrobe/SKILL.md) + [ovm-review](../ovm-review/SKILL.md) |
| **C3 · 服饰分层与动态过检** | 独立分层衣物、发束与装备无穿插；若需动起来，极限姿、`check_mesh.py` 与 `pose_audit.py` 通过 | [ovm-body-wardrobe](../ovm-body-wardrobe/SKILL.md) + [ovm-rig-deform](../ovm-rig-deform/SKILL.md) + [ovm-review](../ovm-review/SKILL.md) |

### 关键中途变更处理规则（防低模被逼成高模、防大改牵连全局）

- **低模期发型/局部表现分歧（如发片 vs 集合体块）**：C1 白模期将头发与净头物理分离，头发仅作轻量轮廓占位并显式告知用户；若用户对发型做法有明确关切，**不要把整套低模提前拖进高模**，而是单独把「发型策略（整块体量 / 独立发片 / 混合分层）」拎出来决策，必要时只对一撮代表性刘海/后脑做 1 个极简局部切片试样确认方向，其余部位继续低模快跑。
- **中途调整脸型或身体轮廓（按改动半径隔离）**：
  - 尚在 C1 阶段：直接接收看板 Draw-Over 涂鸦大刀阔斧调截面重过 C1；
  - 已进 C2/C3 精拓扑或穿衣后：**微调**则锁保护区（保留眼口环线与拓扑流）局部拉点或 Lattice 联动外层；**大幅改头身比或换脸型**则另存备份，仅将受影响的局部（如仅头部，不动躯干）退回 C1 级重锁形体后再续接。

---

## 三、选面型与实操主线

| 图中能看到的结构 | 本轮读什么 |
| --- | --- |
| 人的鼻唇颏，包括只有兽耳的人脸 | [动漫人脸](../ovm-head-face/references/anime-human.md) |
| 鼻下分成两瓣，短吻融入双颊，完整猫科兽面 | [猫科兽人](../ovm-head-face/references/feline-kemono.md) |
| 口鼻向前延伸，有明显吻背、侧壁和下颌底 | [长吻兽面](../ovm-head-face/references/long-muzzle.md) |
| 大头短肢、图形化五官或玩偶 | 在所选面型上叠加 [Q 版比例](../ovm-head-face/references/chibi.md) |
| 看不清面型或混合设计 | 用 [造型判断](references/judgment.md) 先做两条低密度侧线，按可见证据选。局部可分别处理 |

具体建网与迭代纪律：

1. **定大形与参考约束**　按 [造型判断](references/judgment.md)、[读图与测量](references/reference.md) 与 [颅顶到颈根](../ovm-head-face/references/cranium.md) 确立重心、头胸骨盆朝向、负形与横截面；单图缺失的深度与背面写成可回退假设。
2. **原生建网与实时编辑**　用 [原生网格操作](../ovm-native-mesh/SKILL.md) 与 [拓扑与分区](references/topology.md) 放点、连链、铺面、桥接与镜像（走路线 B 时，以锁定的 `*_Blockout_Ref` 为空间体积参考清书四边面）。优先通过 `blender-official`（9876）/ `blender-community`（9877）结合 `bpy`/`bmesh`、修改器、形态键实时编辑（有 Computer Use 能力时按需配合 GUI，无 MCP 时退回离线脚本）。严禁导入成品、一键 AI 生成 3D、体素重构或用遮挡掩盖裂缝。
3. **分部位推进**　头部先净头成立再加耳根与分层毛束（[ovm-head-face](../ovm-head-face/SKILL.md)）；全身先净身体再做分层服装与接触区（[ovm-body-wardrobe](../ovm-body-wardrobe/SKILL.md)）；涉及深层关节折叠、绑骨权重、姿势修正或非人运动链转入 [ovm-rig-deform](../ovm-rig-deform/SKILL.md)。只建用户要求的范围。
4. **另存副本与分级验收**　每个关键节点另存 `.blend` 副本，按 [ovm-review](../ovm-review/SKILL.md) 回看同机位正/斜/侧/背/纯黑剪影与线框并执行对应级别质检（C2/C3 跑 `check_mesh.py`，涉绑定跑 `pose_audit.py`），清晰说明哪些结构是推断、哪些状态已测。**UV、贴图绘制、Shader 材质生产与引擎成片流程留在 C3 之后按另外需求处理。**
