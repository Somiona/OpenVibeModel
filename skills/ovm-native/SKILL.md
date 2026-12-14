---
name: ovm-native
description: 根据角色参考图在 Blender 中用原生点、边、面从零建模或做局部修形的总工作流。负责读图定坐标、造型判断、拓扑规划，并按部位调度建网、头部、身体与验收技能（Blender native quad character modeling workflow）。
---

# 从参考图到可编辑控制笼

能看图、读本地文件、运行 Blender 即可开工。下列链接都相对本技能目录（通过 `npx skills` 安装到 `.agents/skills/` 或 `~/.agents/skills/` 后同样有效）。只读当前部位用得上的内容——例如只做单眼时跳过口型、全身和无关配件。使用随附资料完成建模，默认离线。示例角色不作为底模。

## 技能分工与调度

| 阶段 / 任务 | 对应技能或文档 | 什么时候读 |
| --- | --- | --- |
| Blender 双 MCP 配置与实时编辑 | [blender-mcp.md](references/blender-mcp.md) | 引导用户安装 `blender-official`（9876）与 `blender-community`（9877），用 Blender 打开目标项目结合 MCP + `bpy` 实时编辑模型 |
| 读图与坐标约束 | [reference.md](references/reference.md) | 从单图、设定表或多视图提取锚点、深度线索与不确定区 |
| 造型判断与隔离 | [judgment.md](references/judgment.md) | 判断失真来自视角、比例、体积、拓扑还是附件 |
| 拓扑与分区规则 | [topology.md](references/topology.md) | 规划开口、面带、桥接、镜像、极点与封口 |
| 原生网格操作与脚本 | [ovm-native-mesh](../ovm-native-mesh/SKILL.md) | 从空网格放点、连线、铺面、桥接、镜像或用 `cage.py` 落地 |
| 头部、五官与角色面型 | [ovm-head-face](../ovm-head-face/SKILL.md) | 颅面后脑、眼口环线、耳根毛发，以及猫科/动漫/长吻/Q 版面型 |
| 身体、手足尾与服装 | [ovm-body-wardrobe](../ovm-body-wardrobe/SKILL.md) | 双足躯干与关节、手掌兽爪、尾巴、分层衣物与接触防穿插 |
| 关节布线、绑骨权重与动态形变 | [ovm-rig-deform](../ovm-rig-deform/SKILL.md) | 深层关节折叠布线、局部增减线与极点、骨轴与蒙皮权重、姿势修正（含四足/多肢/有翼）与 `pose_audit.py` 动态体检 |
| 视觉对照与网格验收 | [ovm-review](../ovm-review/SKILL.md) | 同机位对照、红线批注回控制笼、`check_mesh.py` 自动质检 |
| 手动建模与角色设计导师 | [ovm-teach](../ovm-teach/SKILL.md) | 用户明确想自己学手动建模、拓扑/绑骨或角色设计原理时，用主工程安全副本或微型练习场跨会话带练 |

## 先确认该做什么

- **准备 Blender 与 MCP（推荐实时联动）**　优先检查 `blender --version` 以及是否已连通 `blender-official`（端口 `9876`）和 `blender-community`（端口 `9877`）。尚未配置且用户希望实时查看/协作时，按 [Blender 双 MCP 指南](references/blender-mcp.md) 征得同意后协助安装配置。开工时用 Blender 打开目标 `.blend` 项目，**优先通过 MCP 结合 `bpy`/`bmesh` 或脚本实时编辑模型**（建网、布线、调形、修改器、形态键、姿态与出图）；若 Agent 具备 **Computer Use** 能力，也可配合操作 Blender GUI 处理插件启用、端口设置、视口切换等界面交互；未启用 MCP 时也可全程用后台 CLI 离线完成。
- **教学与带练**　若用户明确表示想自己动手学手动建模、理解布线/绑骨原理或学习角色与模型设计，而不是让 Agent 直接代建/代修，转入 [ovm-teach](../ovm-teach/SKILL.md)，在独立学习目录中通过主工程安全副本或微型练习场引导练习（绝不直接破坏主生产文件）。
- **新建**　看用户给的图。按 [读图与测量](references/reference.md) 确定主视图、姿态、保留特征和看不见的部分。多张图按用途分工。手绘中有冲突的点保留各自的证据。
- **修形**　先查当前工作副本、视角和已认可版本。对照 [视觉复查与批注](../ovm-review/references/visual-review.md) 圈定改动区与保护区。保留手改和原文件。只要求分析时停在观察与建议。
- 只有单张图时，把深度、背面和被遮挡的结构写成可回退的假设。先试最小改动，在转面中检查。可逆的取舍自行推进。看不到参考图时明确缺了哪一张。没有 Blender 时可以交付构建脚本并写清未经运行。
- 把决定记在工作笔记里即可，例如「头部，保留上睑和视线，推测后脑深度，净头斜后与侧视验证」。用户要求模型时，继续做到实际几何。

## 选面型，再选比例

| 图中能看到的结构 | 本轮读什么 |
| --- | --- |
| 人的鼻唇颏，包括只有兽耳的人脸 | [动漫人脸](../ovm-head-face/references/anime-human.md) |
| 鼻下分成两瓣，短吻融入双颊，完整猫科兽面 | [猫科兽人](../ovm-head-face/references/feline-kemono.md) |
| 口鼻向前延伸，有明显吻背、侧壁和下颌底 | [长吻兽面](../ovm-head-face/references/long-muzzle.md) |
| 大头短肢、图形化五官或玩偶 | 在所选面型上叠加 [Q 版比例](../ovm-head-face/references/chibi.md) |
| 看不清面型或混合设计 | 用 [造型判断](references/judgment.md) 先做两条低密度侧线，按可见证据选。局部可分别处理 |

## 按任务往下走

1. **定大形**　先画重心、头胸骨盆朝向和负形。头部任务直接从颅面开始。把剪影转折落成少量空间点，标出中线和横截面。见 [造型判断](references/judgment.md)、[颅顶到颈根](../ovm-head-face/references/cranium.md)。
2. **从点起线**　用 [原生网格操作](../ovm-native-mesh/SKILL.md) 放点、连开链和闭环。正面给宽高，侧面给深度，斜侧检查遮挡。边界和端点先命名，标出带运动的开口、需共享的接口和独立附件。
3. **从线铺面与实时编辑**　按 [拓扑与分区](references/topology.md) 配段、复用索引、桥接和封面。可直接用 Blender 打开目标 `.blend`，优先通过 `blender-official`（9876）/ `blender-community`（9877）结合 `bpy`、`bmesh`、修改器、形态键或顶点表实时编辑模型（有 Computer Use 能力时可按需配合操作 Blender GUI，无 MCP 时也可退回后台脚本离线构建）。镜像、引导曲线和细分辅助编辑。保留可编辑的基础网格。避免导入成品、自动生成三维网格、体素重构或用遮挡盖住断面。
4. **分部位与动态形变**　头部转入 [头部与面型](../ovm-head-face/SKILL.md)（眼口环线接入颅面，净头成立后再加耳根和毛发）。全身转入 [身体与服装](../ovm-body-wardrobe/SKILL.md)（躯干关节 → 手足尾巴 → 衣服配件）。涉及深层关节折叠布线、局部增减线、绑骨权重、姿势空间修正（Corrective Shape Keys）或四足/多肢/有翼角色动态形变时，转入 [关节布线与绑骨形变](../ovm-rig-deform/SKILL.md)。只建用户要求的范围。
5. **每个关键版本回看**　用 [视觉复查与批注](../ovm-review/references/visual-review.md) 对照同一机位的原画、净形、开层和线框。把最影响相似度的问题先改一次，再看斜侧、背面和局部动作。大形偏差回到截面，只有细分后夹痕才查邻排，只有遮挡时变样就先改对应层。
6. **另存并回读**　用 [验收与网格质检](../ovm-review/SKILL.md) 区分底笼、求值和设计开口；已绑定角色结合 [ovm-rig-deform](../ovm-rig-deform/SKILL.md) 里的 `pose_audit.py` 检查蒙皮权重、镜像对称与多帧动态形变。交付请求的工程、便于判断的实际视图和简短结论。说明哪些结构是推断、哪些状态已测，未覆盖的保留为限制。材质生产、成片与引擎流程按另外的需求处理。
