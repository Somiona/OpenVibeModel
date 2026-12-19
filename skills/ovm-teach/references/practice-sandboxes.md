# Blender 练习场搭建与作业批改指南

学 3D 建模最怕两件事：**怕把正在做的主模型改坏不敢下手**，以及**练完不知道自己做得对不对**。本指南给出两类安全练习场的标准准备方式，以及 Agent 作为助教的客观批改闭环。

## 一、模式 A：从主工程派生安全练习副本

适用场景：用户正在用 OpenVibeModel 或自己做一个角色、机娘、武器或打印件 `.blend`，想亲手操练其中某一块（例如手动补耳根、手动铺眼睑、手动调整后脑轮廓、Sculpt 推形、做贴身肌甲法线、重刷肩部权重或调 NPR 阴影节点）。

### 准备步骤

1. **绝不覆盖原文件**：把主工程复制为 `<learning-dir>/practice/NNNN-<slug>.blend`（如 `0003-ear-root-bridge.blend`）。若通过 MCP 操作已打开的主工程，先执行 `bpy.ops.wm.save_as_mainfile(filepath=..., copy=True)` 导出副本，再让用户在 Blender 中打开该**副本**练习（确认窗口标题栏已切换为副本文件名！）。
2. **用集合做视觉隔离与保护**：
   - 新建 `Practice_Target` 集合放用户需要手改的网格或骨架；
   - 新建 `Guide_Context` 集合放参照物（如眼球、参考图空物体、只读身体底模、未切曲面参考壳），关闭其可选状态（`hide_select = True`）避免误选误挪；
   - 非相关层（如外衣、头发、描边壳、复杂副件）统一收入 `Hidden_Layers` 并关闭视口显示，让用户专注在净形与核心边流/问题上；
   - 只有用户明确要求“给我一小段参考示范”时，才把半成品示范放进默认隐藏的 `Demo_Reference` 集合，方便用户卡壳时瞄一眼再关掉自己做。
3. **制造清晰的“微练习入口”**：
   - **补洞 / 桥接练手**：例如在副本头壳上预留好干净的 **32 边耳洞**、把原耳朵移到隐藏参考集合，请用户自己从耳洞起第一排并理顺太阳穴切线；或在机甲素体上预留一片选区请用户亲手抽壳加倒角与法线传递。
   - **找茬 / 诊断练手**：给一个保留了 1–2 处真实问题的旧版本副本（如耳根硬折、半眨眼穿球、曲面布尔黑斑、腋下权重串到对侧、皮肤阴影发灰），先让用户用白模/灰模、线框、斜侧视角或高光球自己找出病因，再动手修。

---

## 二、模式 B：从零生成微型专项练习场

适用场景：用户还没有主项目，或想在低干扰环境里 10 分钟吃透一个核心概念。Agent 用 Blender `bpy` / `bmesh`（或复用 [cage.py](../../ovm-poly-topology/scripts/cage.py)）在 `practice/` 中生成轻量练习 `.blend`（只含当前课必需的参考平面、练习网格或两根测试骨）：

| 专项课题 | 微型 `.blend` 场景内容 | 核心教学目标 | 对接的本库参考 |
| :--- | :--- | :--- | :--- |
| **1. 三维读图与大形体块** | 正/侧两张参考平面 + 简易中线引导折线 + 低模基础块 | 建立正交对齐、比例尺、剪影与负空间观察习惯 | [读图约束](../../ovm-core/references/reference-reading.md)、[造型判断](../../ovm-review-aesthetic/references/judgment-and-stopping.md)、[ovm-refsheet](../../ovm-refsheet/SKILL.md) |
| **2. 点边面基础与面带** | 空网格 / 单条 4 点眼睑开链 + 半球眼表参考 | 亲手体验 `E` 挤出、`F` 补面、面绕序与 X 镜像，做出可编辑四边面带 | [原生网格与 cage.py](../../ovm-poly-topology/references/native-mesh-and-cage.md) |
| **3. 3-to-1 局部增减线** | 平面或微曲网格上留出「上 3 格 / 下 1 格 / 左右各 1 格」的六段边界缺口 | 理解偶数边界定理，亲手放内部点 M 铺出 3 个凸四边面并辨认三价/五价点 | [拓扑算术与重拓扑](../../ovm-poly-topology/references/topology-arithmetic-and-retopo.md)、[局部增减线](../../ovm-rig-perform/references/joint-topology.md#局部增减线) |
| **4. 关节折叠与权重交接** | 半径 0.5、周向 16 点、五排顶点（A/F/B）的双骨圆筒（0°→90° 关键帧） | 亲手对比「等距布线 → 滑点 → 分列权重 → **Preserve Volume** / 辅助骨」四阶段差异 | [动手验证对照](../../ovm-rig-perform/references/joint-topology.md#动手验证) |
| **5. 眼口开口与半眨眼** | 独立眼球 + 预留眼眶开口的简化半脸 + 睁眼/闭眼基础形态键 | 学会围眼裂、翻出内壁厚度，并发现与修正半眨眼穿球 | [眼口环线与半眨眼修正](../../ovm-head-face/references/face-loops-and-patches.md)、[眼部工艺](../../ovm-head-face/references/eye-craft.md) |
| **6. 拓扑与权重“找茬”** | 刻意埋入 3 处缺陷（重合未焊开边、单边三面内盖、左右权重泄漏）的练习网 | 学会不用盲目乱点，靠线框、面朝向和检查脚本精准定位问题边 | [网格验收](../../ovm-review-tech/references/mesh-check-and-audit.md)、[check_quad_mesh.py](../../ovm-review-tech/scripts/check_quad_mesh.py)、[pose_audit.py](../../ovm-review-tech/scripts/pose_audit.py) |
| **7. 体积雕刻×边流混切** | 干净低模四边脸/发块 + 预设 85mm 与 300mm 对比相机 | 体验 Sculpt `Grab` / `Elastic Deform` 在不破坏四边拓扑下丝滑调轮廓，并对比不同焦距畸变 | [雕刻起形与混切](../../ovm-blockout-sculpt/references/sculpt-blockout-workflow.md)、[视觉复查](../../ovm-review-aesthetic/references/visual-review.md)、[view_studio.py](../../ovm-review-aesthetic/scripts/view_studio.py) |
| **8. 硬表面倒角与曲面验光** | 曲面护甲片 + 未切参考球壳 + 简明盒形武器件 + 高光红漆验光材质 | 亲手对比 1% vs 20% 倒角心理材质，以及曲面开槽下 `WeightedNormal` 折痕 vs `DataTransfer` 消除 | [曲面肌甲与布尔](../../ovm-hardsurface/references/carapace-and-booleans.md) |
| **9. Live3D 着色与双轨表情** | 简化头模 + 可调三色带 NPR 节点 + 闭眼几何键 + 高光熄灭/腮红开关 | 掌握「粉彩暗部+暖交界」防脏逻辑，体验 4:6 几何形变与材质/贴片开关分工 | [LookDev 与材质光影](../../ovm-lookdev/references/lookdev-npr-pbr-hybrid.md)、[NPR/Live3D 2D 感](../../ovm-lookdev/references/npr-live3d-and-2d-feel.md)、[表情与表演](../../ovm-rig-perform/references/expressions-and-acting.md) |

---

## 三、作业批改闭环（给反馈，不替写答案）

用户完成一轮手动操作并告知「帮我检查作业」时，按以下 4 步批改：

1. **确认对象与版本**：
   - 有双 MCP（见 [environment-and-mcp.md](../../ovm-core/references/environment-and-mcp.md)）时，先只读确认 Blender 当前打开的是练习副本 `practice/NNNN-*.blend`，提醒用户切回物体模式（或先保存副本）；严禁在前台 MCP 中调用 `read_factory_settings`。
   - 无 MCP 时，直接读取用户保存好的练习 `.blend`。
2. **视觉 + 数值双体检（按课型选用）**：
   - **看图**：固定正/斜/侧或问题视角（可按需用 [view_studio.py](../../ovm-review-aesthetic/scripts/view_studio.py)），按课型比较灰模（看轮廓与曲率）、线框（看边流与极点位置）、高光 MatCap（硬表面折痕）或实光视口（NPR 阴影色温与材质反差）。
   - **跑脚本**（仅对应课型需要时运行）：
     - 建模/布线课运行 [check_quad_mesh.py](../../ovm-review-tech/scripts/check_quad_mesh.py)（检查三角面/多边面、意外开边、非流形、绕序翻转、**凹角四边面**与同跨岛自交）；
     - 绑骨/权重/关节形变课运行 [pose_audit.py](../../ovm-review-tech/scripts/pose_audit.py)（检查权重归一、未绑点、镜像误差、左右组泄漏、**多帧边长应变比**、刚体漂移或依赖环）。
3. **结构化导师反馈（先肯定、再聚焦 1–2 个要点）**：
   - **做对的地方**：明确说出哪一处轮廓、边流、反光或检查指标已经达标。
   - **最值得改的 1 处**：指出具体视角、具体边排、极点位置、修改器顺序或节点参数，并解释**为什么它会带来问题**（例如“这两条边在侧面看还不错，但转到斜侧后五价点正好压在眼睑折线上，细分时会出现小夹坑”或“曲面装甲末尾放了 `Weighted Normal` 把连续法线掰折了”）。
   - **给可逆的下一步动作**：例如“先别删整圈线，试着在编辑模式用 `G G`（**Edge Slide**）把外排往后挪半格，再转回 3/4 视角看一次”，或“把 `DataTransfer` 挪到 `Bevel` 之后并限定 `Shell` 顶点组再看高光球”。
4. **过关确认**：
   - 让用户复述一句核心判断（例如“为什么这里偶数边才能全四边面封口？”“**为什么半眨眼只修两端点不够？**”或“为什么曲面开槽不能盲套 `Weighted Normal`？”），再更新 `learning-records/` 与 `GLOSSARY.md`。
   - 切回生产项目时，提醒用户把在练习副本中验证成熟的做法手动应用（或明确授权由 Agent 合并）到主工程。
