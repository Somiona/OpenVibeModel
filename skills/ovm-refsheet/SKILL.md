---
name: ovm-refsheet
description: 面向 3D 建模前置的冷启动探索与工程参考图编排技能：当用户只有模糊想法、零散参考图，或只有单张角色/装备立绘缺少三视图时，协助收敛目标渲染风格、头身比与规格单，并由用户与 Agent 灵活选择完整打磨三视图、白模够用即放行，或混合白模先行（多参考解耦、SVG 轮廓与硬边花纹蓝图、3D 白模渲染反哺 Paint-Over）路线（3D modeling turnaround, cold-start concept discovery, orthographic reference sheet, SVG blueprint & 3D-first paint-over）。
---

# 从模糊想法或单张立绘到可建模参考包

本技能负责把用户的**模糊创意、零散参考图，或单张角色/服饰/装备立绘**，收敛成足以支撑 [ovm-native](../ovm-native/SKILL.md) 开工的规格单（`design/spec.md`）与参考图包。本技能是开放式编排层：**不写死单一流水线，也不把强模型的观察与搜索/绘图能力锁死在固定表单里**——只守住 3D 建模底线与可验收节点，将具体生图提示词编译按需委托给底层通用 prompting skill（如 [ovm-imgen-gpt-image](../ovm-imgen-gpt-image/SKILL.md)、[ovm-imgen-nano-banana](../ovm-imgen-nano-banana/SKILL.md) 或环境中的其他生图/矢量工具）。

## 核心不变量（硬底线）

1. **按需对话，视觉上板**：纯文字意图澄清、冷启动摸方向、确认用途与目标渲染风格时，**直接在对话里快速过 1–2 轮**，不必事事开看板；一旦涉及原图核色、多图并排对比、头身比对齐或需要用户在图上打红标/涂鸦，再启用 [ovm-board](../ovm-board/SKILL.md)。
2. **默认工程视图口径与「最优先之正」**：生成工程视图时默认正交无透视、中性站姿（A-Pose 或展开姿态）、平光无强影、清晰轮廓与固有色边界。开工前必须明确**冲突优先级（Source of Truth）**——常见约定为「五官神态与魅力以原立绘为正，比例、厚度与背面挂接以正交图/素体为辅」。
3. **把打磨深度与路线交回用户判断（不强迫死磕精绘三视图）**：完整精绘三视图并非进 Blender 的唯一前提，按素材清晰度与用户偏好在三类路线间自由选择：
   - **路线 1 · 完整工程三视图定稿（L2）**：适合需要完整 2D 设定存档、或立绘清晰易一次直出的场景。
   - **路线 2 · 白模够用即放行（L1，建模推荐默认）**：三视图只要**头身比、正/侧/背大剪影、背面盲区结构与解剖左右**成立即刻进 Blender 起白模；像侧视多一根手指、腰包少一条带子等原立绘已画清的小错，直接写进 `design/spec.md` 以原立绘为正，不再反复抽卡死磕。
   - **路线 3 · 混合白模先行（Blockout-First）**：当原立绘为强透视/兽人/跨画风转译或 2D 生图连续漂移时，由 Agent 自主组合手段——按职责解耦多张参考图（体形/脸型/服饰/花纹各司其职）、**直接用 SVG 画出精准正/侧轮廓与硬边花纹色块蓝图**（尤其适合二次元/兽人硬边花纹与装备剪影，快速找形找花纹），先在 Blender 搭白模锁形，再拿白模正交渲染图反哺生图做 Paint-Over 细化。
4. **补盲区，不擅自重设计**：立绘已清晰表达的身份 DNA 保持锁定；看不清或未画出的结构（背面、遮挡层、厚度、接缝、对称性）必须显式化并交用户拍板或标为可改推断。跨比例/跨风格转译时显式写明「保留哪些锚点、简化哪些细节」。
5. **单一增量看板、通道隔离与双确认门禁**：全程仅维护唯一的 `board/workspace.json`（后续轮次用 `board.py patch` 沿主轴横向往右追加）；**`checks` 仅用于 Agent → User，`annotations` / `sketches` 仅留给 User → Agent（严禁 Agent 预填红标）**；首次调用生图前与每轮修改重绘前均须获用户确认。

## 按需查阅的参考文档（非封闭参考，按任务加载）

| 何时查阅 | 文档 | 用途 |
| :--- | :--- | :--- |
| 项目整理、原图核色、多图等高对比与 Draw-Over 验收看板 | [ovm-board](../ovm-board/SKILL.md) | 维护开放目录（`design/ model/ export/ work/ board/`）与唯一 `board/workspace.json`，按需用 `serve` / `patch` 视觉协作 |
| 需确定目标 3D 美术风格、渲染取向、头身比或跨比例转译 | [style-and-proportion-lexicon.md](references/style-and-proportion-lexicon.md) | 非封闭的 3D 风格谱系（二游细分/兽人细分/PBR/Q版）、头身比梯度与跨比例转译原则 |
| 角色含复杂服装分层、铠甲、冷热兵器、现代机能或科幻硬表面装备 | [garment-gear-lexicon.md](references/garment-gear-lexicon.md) | 非封闭的服饰/装备/武器词表与 2D 立绘常隐藏的 3D 挂载结构透镜 |
| 固化 `design/spec.md`、选择 L1/L2/混合路线（含 SVG 蓝图与 3D 反哺）或做建模验收 | [ref-spec-and-qa.md](references/ref-spec-and-qa.md) | 规格单结构、L1/L2 分级放行、SVG 轮廓与硬边花纹战术、3D 白模 Paint-Over 闭环与自检清单 |

> 以上词表均为 **non-closure（开放非封闭）坐标系**。不要机械背诵套用——遇到混合风格或未收录题材时，直接组合或用可肉眼核验的视觉语言描述。

---

## 工作流（上下文自主判断 + 可验证收敛）

### 1. 静默观察上下文，按「冷启动 / 单立绘 / 多参考」自然对齐（C0）

不要抛机械问卷。先推断对话和目录里已有哪些素材，只针对缺口一次性推进：

- **分支 A · 冷启动（只有模糊想法或零散参考图）**：
  1. 先在对话里快速确认大方向：**用途与目标渲染风格**（三渲二 NPR / 半写实 PBR / 直播 / 游戏 / 3D 打印）、大致物种/气质与手头有无任何喜欢的参考图。
  2. 若用户形容得很模糊，**主动结合搜索、识图或风格词表**帮用户锚定具象视觉特征，整理出 **2–3 个清晰可对比的方向**（含风格、头身比、核心识别点，必要时附极简 SVG 剪影/花纹草图或生图概念锚图）让用户圈选或魔改——**不要连续多轮抛空白开放问题让用户写作文**。
  3. 方向收敛、出现可视化图片后，再按需启动 `ovm-board` 核色并固化 `design/spec.md`。
- **分支 B · 已有单张立绘（或有图但需转风格/补盲区）**：
  1. 静默勘察环境里可用的生图/矢量能力（[ovm-imgen-gpt-image](../ovm-imgen-gpt-image/SKILL.md)、[ovm-imgen-nano-banana](../ovm-imgen-nano-banana/SKILL.md)、本地生图、SVG 绘图等）与立绘的 3–5 个最要紧建模盲区（背面与穿出接口、遮挡层、侧面深度、解剖左右、末端计数与嵌合/独立装备）。
  2. 先在对话或直接通过 `ovm-board`（立绘核色 + 3–6 条带 `anchor` 的 `checks`，**`annotations` 留空**）确认四件事：**① 读图理解与固有色**、**② 目标渲染风格/用途与头身比**、**③ 手头是否还有额外体形/脸型/装备参考图**、**④ 想走哪档路线**（完整打磨三视图 L2 / 白模够用即放行 L1 / 混合白模先行 + 可选 SVG 蓝图与 Paint-Over）以及生图执行方式。

**Done when（C0 前置对齐）**：已摸清环境能力，用户已认可核心设定（或方向）、目标渲染风格/头身比、冲突优先级与推进路线。**未获确认前，严禁擅自调用付费生图工具。**

---

### 2. 冻结轻量规格单（`design/spec.md`）

按 [ref-spec-and-qa.md](references/ref-spec-and-qa.md) 在 `design/spec.md` 写入可核验的轻量规格单：
- **Locked Identity**：物种/神态、配色层级（附核定 HEX）、关键花纹分区、关键计数（发髻/指/趾）、特殊肢体与嵌合接口、核心服饰/武器重点。
- **Target 3D Style, Rendering & Proportion**：目标渲染风格与用途、头身比、体型/站姿；跨风格/跨比例转译的保留项与简化项。
- **Resolved Gaps, Source of Truth & Reference Roles**：盲区决定、冲突时「以谁为正」，以及多参考图各自的职责分工（谁控比例/脸型、谁控花纹/服饰）。
- **Route & Sheet Contract**：用户选定的路线（L2 完整三视图 / L1 白模够用 / 混合白模先行）与正交/姿态约定。

> 若选定 **混合白模先行（路线 3）**，冻结 `design/spec.md`（并可选先出 SVG 剪影/硬边花纹蓝图）后即可直接转入 [ovm-native](../ovm-native/SKILL.md) 搭 C1 白模；待白模锁形后按需回到第 3 步用白模渲染图反哺 Paint-Over。

---

### 3. 按选定战术产出参考图（生图 / SVG 蓝图 / 白模反哺）

1. **走生图路线时**：读取对应下层 prompting skill（如 [ovm-imgen-gpt-image](../ovm-imgen-gpt-image/SKILL.md) 或 [ovm-imgen-nano-banana](../ovm-imgen-nano-banana/SKILL.md)），严格遵守其原生语法、参数矩阵与 Checklist，结合「原立绘视觉细节 + 聊天结论 + `design/spec.md`」编译 Prompt；默认一步直出三视图，结构崩坏再切两步法（若为白模反哺阶段，以 Blender 正/侧/背白模图锁死比例做 Paint-Over）。仅输出 Prompt 模式直接交付后结束；自动生图模式保存到 `design/` 进入第 4 步。
2. **走 SVG 混合路线时**（Agent 自主按需采用）：对需要精准比例包络、硬边毛色/花纹分区或硬表面装备/衣片剪影的对象，直接生成干净正交 SVG 蓝图存入 `design/`（必要时叠在原立绘/参考图上自检校准），既可直接挂 `ovm-board` 确认，也可直接辅助白模起形与花纹对齐。

---

### 4. 按选定档位自检、增量看板验收与早止损（自动生图/出图模式）

结合「原立绘 + 聊天上下文 + `design/spec.md`」综合核查身份/花纹/服饰装备、正交水平对齐、解剖左右与指趾/接口硬伤（细则见 [ref-spec-and-qa.md](references/ref-spec-and-qa.md)），然后按用户选定的档位严格把关：

- **增量更新同一看板并停下确认**：用 `board.py patch board/workspace.json board/patch.json --project-dir .` 将本版视图追加到主轴右侧，把最关键的 3–6 条自检发现写入带 `anchor` 的 `checks`（**严禁预填 `annotations`**），启动 `serve` 等用户确认。
- **L1（白模够用）快速放行**：只要大形、头身比、背面盲区与解剖左右成立，主动建议把原图已清晰的局部细节小错记入 `design/spec.md` 直接进 Blender 搭白模，避免陷入无意义的 2D 重抽内耗。
- **修改前必复述 + 2 轮止损**：用户提出修改意见后先复述改动清单再重绘；若 2D 生图连续 2 轮仍漂移越修越糊，果断建议切 **混合白模先行（先 3D 锁形再反哺 Paint-Over）**。

**Done when**：当前参考包已满足选定路线的开工门槛并获用户认可（可顺畅转入 [ovm-native](../ovm-native/SKILL.md)），或用户决定中止并已记录剩余假设。
