# 角色设计与手动建模课程地图

本课程地图把「**为什么这样设计角色与资产**（审美眼光、视觉感觉与结构逻辑）」与「**在 Blender 里怎么亲手做出来**（有机拓扑、雕刻找形、硬表面、绑骨表情与 Live3D 表现）」打通。不要按部就班一口气塞给用户，而是根据 `MISSION.md` 和 `learning-records/` 挑出用户当前最卡壳、最想突破的 1 课。

---

## 一、角色与三维造型设计原理（眼光与取舍）

适合觉得“我照着教程会按快捷键，但做出来的角色就是呆板、发塑料、不像、缺魅力”的用户：

| 课题 | 核心设计概念 | 实战练习与提问方式 | 关联本库一手参考 |
| :--- | :--- | :--- | :--- |
| **1. 剪影、体块、负空间与 70/20/10 留白** | 远看先认剪影，再认内部细节；**头肩比、臂腰空隙、腿间与尾巴围出的负形**决定角色辨识度；60–70% 舒展大面衬托 10% 高密锚点，避免“处处雕满显匠气” | 把参考图缩到拇指大小，让用户先口头指出 3 个决定辨识度的剪影转折和 2 处关键负形，再在 Blender 用极简低模摆出同样剪影 | [造型判断](../../ovm-review-aesthetic/references/judgment-and-stopping.md)、[审美批评与品位](../../ovm-review-aesthetic/references/aesthetic-critique-and-taste.md) |
| **2. 从 2D 插画推导 3D 深度与降噪** | 单张插画没有唯一深度；区分**「可见投影」「遮挡次序」「暂定假设」**与「不可妥协的神韵锚点 / 2D 透视作弊与 AI 糊状碎线」，**避免把透视歪头烘进对称底笼** | 拿一张单图设定，让用户先标出“确定/受约束/需推测（或需降噪）”三类点区，再在同正面投影下试两条不同深度的侧线比较 3/4 视角 | [读图与约束](../../ovm-core/references/reference-reading.md)、[视觉策展与标杆对标](../../ovm-visual-research/references/visual-curation-and-benchmarking.md)、[ovm-refsheet](../../ovm-refsheet/SKILL.md) |
| **3. 风格化与解剖/细节取舍** | 风格化不是“乱画”，而是先辨明实际底盘、再对照写实解剖做保留/减法/跨物种 Remix 推理；色块/描边/腮红不等同于几何凹槽 | 对比同一角色的净头灰模与带毛/带贴图外观，让用户判断“眉斑/虎纹/鸟喙色块/腮红/赛博接缝哪些该做成面起伏或真实几何，哪些留给贴图或悬浮薄片” | [头颈解码与 Remix 推理](../../ovm-head-face/references/head-neck-anatomy.md)、[写实头颈解剖图谱](../../ovm-head-face/references/realistic-head-neck-anatomy.md)、[颅面与比例](../../ovm-head-face/references/cranium-and-proportions.md)、[动态形变与 PSD](../../ovm-rig-perform/references/deformation-and-psd.md) |
| **4. 眼神、神态与保护区** | “神态”由上睑截断虹膜高度、内外露白比例、视线偏心与头姿倾角共同构成，往往不是单纯瞳距问题 | 在练习副本里固定眼球，让用户每次只调一项（睑峰 / 露白 / 头倾角），直观体会神态变化并学会先划定保护区 | [短吻面部结构](../../ovm-head-face/references/muzzle-short.md)、[眼部工艺](../../ovm-head-face/references/eye-craft.md)、[视觉复查](../../ovm-review-aesthetic/references/visual-review.md) |
| **5. 面型结构与比例分层** | 先按鼻口结构定面型（**动漫人脸 / 强风格化短吻 / 尊重面骨的长吻 / 非人类特种面构 / 混合结构**），再独立叠加头身比与 Q 版简化规则，不按物种标签硬套 | 给用户 **2–3 种不同设定的侧面轮廓**，让用户判断该走哪套鼻口纵线、下颌如何向颈部收束 | [动漫与写实人脸](../../ovm-head-face/references/anime-and-realistic-human.md)、[短吻](../../ovm-head-face/references/muzzle-short.md)、[长吻](../../ovm-head-face/references/muzzle-long.md)、[非人类特种结构](../../ovm-head-face/references/nonhuman-facial-structures.md)、[Q 版与吉祥物](../../ovm-head-face/references/chibi-toy-and-mascot.md) |
| **6. 视觉感觉连续光谱与跨题材混搭** | 同一固有色搭不同边缘/倒角/粗糙度会滑向完全不同的气场；面部与装备可分区混搭，再用发束与色温桥接 | 对比同轮廓模型在「锋利微倒角+金属」vs「宽肉感圆角+哑光」或「纯黑毛防糊黑」下的视觉体感，体会维度交汇 | [视觉词表](../../ovm-core/references/visual-lexicon.md)、[毛皮触感与色值极值](../../ovm-lookdev/references/fur-skin-and-color-extremes.md)、[LookDev 与材质光影](../../ovm-lookdev/references/lookdev-npr-pbr-hybrid.md)、[ovm-hardsurface](../../ovm-hardsurface/SKILL.md) |
| **7. 造型服务于运动、穿戴与交付** | 设计阶段就要预留关节折痕、低头与抬臂的颈肩空间、厚衣厚度、角耳错位、插袋与尾根孔洞或 3D 打印实体壁厚，避免“静态好看、一动全穿” | 选一个目标动作或交付目标（插袋、抬手摸后脑、蹲坐、换弹、实体打印），先画接触与受力路径，再决定哪里需要连续共享边、哪里应该独立分件 | [分层服装](../../ovm-body-wardrobe/references/wardrobe-and-folds.md)、[接触与配饰](../../ovm-body-wardrobe/references/contacts-and-accessories.md)、[动态形变与 PSD](../../ovm-rig-perform/references/deformation-and-psd.md)、[3D 打印与 BJD](../../ovm-fabricate/references/3d-print-shells-and-bjd.md)、[ovm-hardsurface](../../ovm-hardsurface/SKILL.md) |

---

## 二、Blender 核心实操进阶路径（主线 6 阶 + 专项 3 选修）

每一步都可搭配 `practice/` 中的微型练习场或用户主工程安全副本，完全支持由浅入深、自由跳级或直奔选修：

### 主线：有机网格与绑定基础（6 阶）

| 阶段 | 聚焦主题 | 典型 10 分钟微课任务 | 通关检验标准 | 对接参考 |
| :--- | :--- | :--- | :--- | :--- |
| **阶段 1 · 点边面手感** | 坐标系、挤出建链、四点补面、X 镜像与中线焊接 | 从 1 个点手动拉出 4 格眉弓/睑缘面带并正确 X 镜像，不留重合挤出与中心双面 | 跑 [check_quad_mesh.py](../../ovm-review-tech/scripts/check_quad_mesh.py) 无孤立点/重面/翻面，斜侧看有立体曲率而非平面 | [原生网格与 cage.py](../../ovm-poly-topology/references/native-mesh-and-cage.md) |
| **阶段 2 · 拓扑算术** | 共享索引、偶数边界封口、3-to-1 全四边面增减线、三价/五价极点落点 | 在六段边界缺口上亲手放点 M 铺出 3 个凸四边面，并把五价点挪离主折线 | 零三角/多边面，一次细分后灰模无五星暗斑与尖角 | [拓扑算术与重拓扑](../../ovm-poly-topology/references/topology-arithmetic-and-retopo.md)、[局部增减线](../../ovm-rig-perform/references/joint-topology.md#局部增减线) |
| **阶段 3 · 颅面与眼口** | 矢状中线与横截面、净头后脑体积、眼裂/口缝开口、口鼻内腔与半眨眼弧线 | 隐藏毛发单独调整后脑上枕与颅底折回；或在眼睑练习场修好半眨眼穿球，或补齐口鼻内翻厚度 | 正/斜/侧/顶/斜后五视角净头连贯，开/半闭/全闭不穿眼球，张口与仰视鼻孔不穿帮 | [后脑轮廓](../../ovm-head-face/references/rear-profile.md)、[头颈部解剖](../../ovm-head-face/references/head-neck-anatomy.md)、[眼口环线与半眨眼](../../ovm-head-face/references/face-loops-and-patches.md)、[口腔与鼻腔内部](../../ovm-head-face/references/oral-and-nasal-cavities.md) |
| **阶段 4 · 耳根与立体毛束** | 头壳开窗接连续耳根、变截面立体块面毛束与主次分组 | 在头壳围出匹配环长出耳根首排并消除硬折；做 1 组大-中-小错落发束 | 接缝两侧无明显折痕，发根有明确承托，不呈等宽等距叶片/面条状 | [耳廓与耳座](../../ovm-head-face/references/ears-and-ear-seat.md)、[发束工艺](../../ovm-head-face/references/hair-craft.md) |
| **阶段 5 · 躯干、手足与分层服装** | 颈肩/腋下/骨盆分叉、掌缘指蹼与尾弧、先内层后外层的衣片拟合 | 手动接通 **24 边肩口**或做带翻边的袖口/尾根裤孔，关闭遮罩查跨层穿插 | 中立与目标姿势下无漏接裂缝，**取消身体遮罩后**内外层关系清晰 | [躯干与关节](../../ovm-body-wardrobe/references/body-and-joints.md)、[桥接与接缝](../../ovm-body-wardrobe/references/bridges-and-seams.md)、[手足爪尾](../../ovm-body-wardrobe/references/hands-feet-paws-tail.md)、[分层服装](../../ovm-body-wardrobe/references/wardrobe-and-folds.md) |
| **阶段 6 · 关节形变、绑骨与验收** | 短弧/长弧分工、分列权重交接、Corrective Shape Keys / 辅助骨、多帧动态排查 | 用双骨圆筒亲手复现 90° 屈曲四组对照；用 [pose_audit.py](../../ovm-review-tech/scripts/pose_audit.py) 抓出并修复权重泄漏 | 理解“骨轴 → 网格 → 权重 → 姿势修正”隔离顺序，能独立解读两份脚本报告 | [关节布线](../../ovm-rig-perform/references/joint-topology.md)、[摆姿测试与案例](../../ovm-rig-perform/references/pose-tests-and-cases.md) |

### 专项选修（按需随时切入）

| 选修轨道 | 聚焦主题 | 典型 10–15 分钟微课任务 | 通关检验标准 | 对接参考 |
| :--- | :--- | :--- | :--- | :--- |
| **选修 A · 体积雕刻与边流混切** | Sculpt `Grab` / `Elastic Deform` 零破拓扑调形、块面粗雕到 `Shrinkwrap` 清书、不同焦距（85mm vs 300mm）审形 | 在干净四边脸/体块上用 `Elastic Deform` 调整轮廓与脸颊弧度，对比正交与 50–85mm 透视下的体积差 | 拓扑完整零破坏，多角度轮廓与透视体感同步提升 | [雕刻起形与混切](../../ovm-blockout-sculpt/references/sculpt-blockout-workflow.md)、[重拓扑交接与底笼桥接](../../ovm-blockout-sculpt/references/retopo-handoff-and-cage-bridge.md) |
| **选修 B · 硬表面、肌甲与武器** | 倒角宽度控制心理材质、贴身曲面肌甲（`Shrinkwrap + Solidify + DataTransfer` 消折痕）、非破坏布尔外探与刚体分件 | 对比同一零件 1% 锋利倒角 vs 20% 肉感倒角；用未切参考体 `DataTransfer` 消除曲面开槽后的高光折痕 | 红漆高光材质球下曲面反射顺滑无畸变，分件缝隙干净 | [曲面肌甲与布尔](../../ovm-hardsurface/references/carapace-and-booleans.md) |
| **选修 C · Live3D / NPR LookDev 与表演** | 淡基色 + 暖交界 + 粉彩冷暗部防脏、哑亮粗糙度反差、4:6 几何形变与着色/面片开关表情、刚体机械无环约束 | 在简化头上调出“清透不发灰”的三色带光影，配 1 个闭眼几何键 + 1 个高光熄灭/腮红开关 | 转面无脏灰死黑块、头身受光同频、表情开关直观灵动 | [LookDev 与材质光影](../../ovm-lookdev/references/lookdev-npr-pbr-hybrid.md)、[NPR/Live3D 2D 感](../../ovm-lookdev/references/npr-live3d-and-2d-feel.md)、[表情与表演](../../ovm-rig-perform/references/expressions-and-acting.md) |

---

## 三、因材施教的快速分流

- **完全零基础（刚装好 Blender）**：先用 1 课熟悉视口导航、正交视图切换、编辑模式（`Tab` / `1-2-3` / `G` / `E` / `F` / `Ctrl+R` / `G G` 滑边），立刻做「阶段 1 的 4 格面带」，第一天就做出能转着看的 3D 局部，避免枯燥背快捷键。
- **会画画 / 有审美但怕拓扑**：从「设计原理 1–2 + 选修 A 零破拓扑推形 / 阶段 3 净头与眼口」切入，用他们自己的 OC 设定图做安全练习副本，把“画画的线感”直接翻译成“三维体块与边环”。
- **已有模型想学修形 / 绑骨**：直接用「模式 A · 主工程安全副本」从用户最痛的一个具体问题开课（如“耳根硬折”“抬手塌肩”或“权重泄漏”），边修边补背后的原理，成就感最强。
- **主攻机娘 / 武器 / 3D 打印 / Live3D 演出**：跳过冗长基础，直切「设计原理 6–7 + 选修 B / 选修 C」，用微型练习场直击倒角、曲面法线、刚体约束或着色防脏核心手感。
