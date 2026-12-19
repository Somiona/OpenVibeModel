<div align="center">

# Blender 角色建模常用插件推荐

**免费、开源、覆盖完整角色制作工作流的 Blender 插件清单**

<sub>适用于角色建模 · 二次元角色 · 兽人及生物造型 · VRChat Avatar · ARKit 面捕 · 骨骼绑定 · UV 材质 · 装备硬表面与参数化 CAD</sub>

<br />

[返回 README](README.md) &nbsp;·&nbsp; [建模与重拓扑](#一角色建模与重拓扑) &nbsp;·&nbsp; [绑骨与权重](#二骨骼绑定权重与关节形变) &nbsp;·&nbsp; [VRChat / VRM](#三vrchatvrm-与二次元-avatar-制作) &nbsp;·&nbsp; [ARKit 面捕](#四arkit面捕与面部表情制作) &nbsp;·&nbsp; [UV 材质](#五uv-与材质制作) &nbsp;·&nbsp; [硬表面与 CAD](#六硬表面与参数化-cad-建模) &nbsp;·&nbsp; [精简组合](#八按场景精简安装清单) &nbsp;·&nbsp; [安装方式](#安装方式)

</div>

---

> [!NOTE]
> **这份清单不是 Agent Skill。**
> 使用 OpenVibeModel 的 AI Coding Agent 技能本身不强制依赖任何第三方插件。本清单整理给**在 Blender 中亲自参与建模、拓扑精修、绑骨权重、拆 UV、做面捕与发布 Avatar 的人类创作者**，以**免费、开源、实用性与工作流完整性**为筛选标准。
>
> **给 Coding Agent 的提示**：开工筹备阶段应先探测用户已装扩展，并结合 `skills/ovm-core/references/environment-and-mcp.md` 的插件表，向用户主动提议当前任务能用上的**整套免费开源插件**（不做硬性数量上限）；只要用户已装或同意安装的插件能让造型、发艺、顺边、UV、布尔或权重操作更简单干净，就优先调用插件配合前台共创，仅在拒绝安装或受限离线时无缝回退到原生 `bpy` / `bmesh` 方案。

### 推荐等级说明

- `⭐⭐⭐` **核心推荐** — 角色建模高频刚需，几乎每个项目都能用上
- `⭐⭐` **推荐安装** — 显著提升特定环节效率或精度
- `⭐` **按需安装** — 有明确专项需求时再装，保持界面清爽

---

## 一、角色建模与重拓扑

适合人体、面部、手脚、关节、肌肉结构以及兽人、生物等需要精细控制轮廓与边流的角色建模。

| 插件 | 推荐 | 核心功能 |
| :--- | :---: | :--- |
| **EdgeFlow** | ⭐⭐⭐ | 根据周围曲率自动调整边环，显著改善曲面连续性 |
| **LoopTools** | ⭐⭐⭐ | 圆环、桥接、曲线、平滑、均匀间距等基础高频工具 |
| **PolyTailor** | ⭐⭐⭐ | 手工重拓扑、四边面构建、补面与表面松弛 |
| **PolyQuilt** | ⭐⭐⭐ | 交互式重拓扑，快速在复杂曲面上拉出干净四边面 |
| **EdgeFlowDraw** | ⭐⭐ | 沿预期边流直接绘制四边面 |
| **Loopkut** | ⭐⭐ | 实时预览并精确插入环切 |
| **F2** | ⭐⭐ | 增强 Blender 原生补面效率 |
| **Mio3 Flex** | ⭐⭐ | 通过路径平滑调整模型曲线与整体形态 |
| **HairMesh** *(5.1+)* | ⭐⭐⭐ | 风格化体块头发/兽毛边界曲线放样（GPL-3.0，支持人类 `Shift+Alt+H` 交互与 Agent `.hairmesh` JSON 导入；默认零 UV，推荐与 `Mio3 UV` 成套安装） |

> [!TIP]
> **黄金组合：`PolyTailor` / `PolyQuilt` + `EdgeFlow` + `LoopTools`（涉发艺再配 `HairMesh` + `Mio3 UV`）**
> 尤其适合需要精细控制关节折叠、肌肉走向、面部表情环线、体块发束与柔和轮廓的角色模型。*注：旧版 `Bsurfaces` 在 Blender 5.x 已损坏，多截面放样请改用原生 Geometry Nodes 放样、`HairMesh` 或 `SurfacePsycho`。*

---

## 二、骨骼绑定、权重与关节形变

适合人形、兽人、四足动物以及其他需要复杂运动控制与自然形变的角色。

| 插件 | 推荐 | 核心功能 |
| :--- | :---: | :--- |
| **Rigify** | ⭐⭐⭐ | Blender 内置模块化自动绑定系统 |
| **EasyWeight** | ⭐⭐⭐ | 权重绘制辅助、异常权重检查、权重孤岛检测 |
| **Pose Shape Keys** | ⭐⭐⭐ | 姿势空间雕刻、关节形变修正、权重修改后的修正维护 |
| **Mio3 Copy Weight** | ⭐⭐⭐ | 跨物体逐顶点复制权重 |
| **Vertex Group Assistant** | ⭐⭐⭐ | 骨架关联、顶点组批量管理、服装权重转移 |
| **Auto Pose Tool** | ⭐⭐ | 快速摆骨与测试角色姿势 |
| **Pose Library** | ⭐⭐ | Blender 姿势资产库，保存和复用测试动作 |
| **Import Export Skin Weights** | ⭐⭐ | 蒙皮权重导入、导出与备份 |

> [!TIP]
> **特别推荐：EasyWeight**（[Blender Extensions](https://extensions.blender.org/add-ons/easyweight/) · [Blender Studio 使用文档](https://studio.blender.org/pipeline/addons/easy_weight)）
>
> 非常适合快速排查这些高频权重问题：
> - 左右肢体权重串联；
> - 手指之间的错误影响；
> - 肩膀、腋窝和腹股沟的权重异常；
> - 尾巴、耳朵、翅膀等附肢的权重泄漏；
> - 重拓扑之后残留的零散孤岛权重。

> [!TIP]
> **特别推荐：Pose Shape Keys**（[Blender Extensions](https://extensions.blender.org/add-ons/pose-shape-keys/) · [Blender Studio 使用文档](https://studio.blender.org/pipeline/addons/pose_shape_keys)）
>
> 非常适合制作高质量的 **Corrective Shape Keys**，支持在目标姿势下直接雕刻修正形态，并在后续改权重或约束后重新计算修正：
> - 肩膀抬起时的肌肉与腋窝形变；
> - 屈肘和握拳时的体积保持；
> - 髋关节外展和屈曲；
> - 深蹲时的臀腿、膝盖与小腿挤压；
> - 踝关节、跗关节和趾根折叠；
> - 表情组合与面部局部修正。

---

## 三、VRChat、VRM 与二次元 Avatar 制作

| 插件 | 推荐 | 核心功能 |
| :--- | :---: | :--- |
| **Cats Blender Plugin** | ⭐⭐⭐ | VRChat 模型整理、骨架修复、口型生成与模型优化 |
| **VRM Add-on for Blender** | ⭐⭐⭐ | VRM 0.x / 1.0 导入导出、Humanoid 映射与表情管理 |
| **MMD Tools** | ⭐⭐⭐ | PMX、PMD、VMD、VPD 模型与动作导入导出 |
| **Vertex Group Assistant** | ⭐⭐⭐ | VRChat 服装、鞋子与配件权重绑定 |
| **Mio3 Copy Weight** | ⭐⭐⭐ | 换装与局部权重精确修复 |
| **Shape Key Helper** | ⭐⭐⭐ | 表情键镜像、修复与 VRM 表情辅助 |
| **Mio3 UV** | ⭐⭐⭐ | 日系角色与服装 UV 快速整理 |

> [!WARNING]
> **Cats 版本提醒**：Cats 的 **NeoNeko 分支**已宣布停止维护，最终版本支持到 **Blender 5.2 和 5.3**。使用前请先核对自己的 Blender 版本并选择对应分支。

---

## 四、ARKit、面捕与面部表情制作

适用于虚拟主播、iPhone 面捕、VRChat 面捕、Perfect Sync 以及精细的多表情系统。

| 插件 | 推荐 | 核心功能 |
| :--- | :---: | :--- |
| **Shape Key Helper** | ⭐⭐⭐ | ARKit 52 补全、镜像、修复、保留形态键应用修改器 |
| **ARKit Blendshape Helper · SummonAngelus** | ⭐⭐⭐ | ARKit 52 管理、左右表情拆分、多网格驱动关联 |
| **ARKit Blendshape Helper · Elijah Atkins** | ⭐⭐ | 通过已有面部骨架快速生成 ARKit 表情形态 |
| **Shape Keys+** | ⭐⭐⭐ | 大量形态键的分组、排序、筛选与批量管理 |
| **Shape Key Mirror Plus** | ⭐⭐ | 精确镜像形态键顶点位移 |
| **Pose Shape Keys** | ⭐⭐⭐ | 面部骨骼驱动与复合表情修正 |
| **Bake Shape Keys** | ⭐⭐ | 形态键与相关动画烘焙 |
| **Apply Modifier with Shape Keys** | ⭐⭐ | 保留现有形态键的修改器应用工作流 |

### 推荐同步了解的面部表情标准

- **ARKit 52** — Apple 经典 52 项面部捕捉标准
- **Unified Expressions** — VRCFaceTracking 与 VRChat 原生采用的统一面部表情体系
- **VRChat Visemes** — VRChat 音频驱动口型标准
- **VRM Expressions** — VRM 规范的表情控制体系

**延伸参考资料：**
- [ARKit 52 表情制作图解（Hinzka）](https://hinzka.hatenablog.com/entry/2020/06/15/072929)
- [VRCFaceTracking 官方文档](https://docs.vrcft.io/)
- [ARKit 与 Unified Expressions 对照表](https://docs.vrcft.io/docs/tutorial-avatars/tutorial-avatars-extras/compatibility/arkit)
- [VRChat 官方文档（Face Tracking）](https://creators.vrchat.com/avatars/face-tracking/)

---

## 五、UV 与材质制作

| 插件 | 推荐 | 核心功能 |
| :--- | :---: | :--- |
| **Mio3 UV** | ⭐⭐⭐ | UV 对称、拉直、对齐、整齐排列与角色 UV 整理 |
| **Texel Density Checker** | ⭐⭐⭐ | 检查并统一各部件贴图像素密度（Texel Density） |
| **Magic UV** | ⭐⭐ | UV 复制、粘贴与进阶辅助编辑 |
| **Node Wrangler** | ⭐⭐⭐ | Blender 内置着色器节点编辑效率工具 |

> [!TIP]
> 做二次元角色和兽人角色时非常推荐 **Mio3 UV**——处理左右对称贴图、发束条带、衣服褶边和规整 UV 岛能省下大量手工拉点时间。

---

## 六、硬表面与参数化 CAD 建模

适合角色所需的机械义肢、机械结构、装甲、武器与装备配件、鞋底、饰品、扣件，以及工业设计和精密零件。

| 插件 | 推荐 | 核心功能 |
| :--- | :---: | :--- |
| **CAD Sketcher** | ⭐⭐⭐ | 参数化草图、尺寸约束、几何约束、拉伸与旋转体 |
| **Wanderer CAD** | ⭐⭐⭐ | 类似 Rhino / AutoCAD 的精确绘图、捕捉与命令行 |
| **STEPper Reborn** | ⭐⭐⭐ | 导入工业标准 STEP 等 CAD 文件 |
| **Sverchok** | ⭐⭐⭐ | 节点式参数化几何与程序化建模 |
| **ND (Non-Destructive)** | ⭐⭐⭐ | 免费开源的非破坏硬表面布尔/倒角/镜像工作流（免费 `Hard Ops` 平替） |
| **Bool Tool** | ⭐⭐⭐ | 快速布尔运算、切割与硬表面建模 |
| **SurfacePsycho** | ⭐ | 可选，面向需要工业级 Class-A NURBS 曲面放样的场景 |
| **3D Print Toolbox** | ⭐⭐⭐ | 非流形、几何质量、体积与打印前检查 |
| **Dimensions** | ⭐⭐ | 持久化尺寸标注、测量与辅助线 |
| **Mesh Align Plus** | ⭐⭐ | 按几何基准精确定位与对齐部件 |
| **tinyCAD Mesh Tools** | ⭐⭐ | 边线求交、延伸与精确几何辅助 |
| **Precision Drawing Tools** | ⭐⭐ | 精确坐标、定位与绘制 |
| **MeasureIt** | ⭐ | 视口尺寸测量与标注 |

> [!TIP]
> **特别推荐：CAD Sketcher**
> 支持平行、垂直、相切、重合等几何约束，长度/距离/角度/直径等尺寸约束，以及参数化拉伸、旋转体、线性阵列、布尔建模和基于现有几何体建草图。

### 推荐搭配的免费外部 CAD 工具

| 工具 | 核心定位 |
| :--- | :--- |
| [**FreeCAD**](https://www.freecad.org/) | 完整的开源参数化 CAD 软件 |
| [**CadQuery**](https://github.com/CadQuery/cadquery) | Python 驱动的参数化实体建模库 |
| [**build123d**](https://github.com/gumyr/build123d) | 现代 Python 代码驱动的精确 CAD 建模框架 |

推荐工作流：**参数化实体设计 → 导出 STEP 导入 Blender → 角色装备重拓扑 → UV 与材质制作**。

---

## 七、VRChat 配套 Unity 工具

以下工具安装在 Unity / VRChat 项目环境中，建议与上面的 Blender 角色插件配合使用：

| 工具 | 推荐 | 核心功能 |
| :--- | :---: | :--- |
| **VRChat Creator Companion** | ⭐⭐⭐ | 官方 SDK 与项目依赖管理 |
| **Modular Avatar** | ⭐⭐⭐ | 非破坏式换装、骨架自动合并、菜单与参数管理 |
| **VRCFury** | ⭐⭐⭐ | 服装切换、物件交互、动画与功能组件 |
| **Avatar Optimizer** | ⭐⭐⭐ | Avatar 发布前网格、材质与 BlendShape 自动优化 |
| **VRCFaceTracking** | ⭐⭐⭐ | VR 面部追踪与 Unified Expressions 完整支持 |

---

## 八、按场景精简安装清单

不想一次装太多插件的话，按自己的目标方向挑这一组就够用：

| 使用方向 | 精简推荐组合 |
| :--- | :--- |
| **角色建模与重拓扑** | `EdgeFlow`、`LoopTools`、`PolyTailor`、`PolyQuilt` |
| **风格化发艺与毛簇** | `HairMesh` *(5.1+)*、`Mio3 UV` |
| **绑骨与权重** | `Rigify`、`EasyWeight`、`Mio3 Copy Weight`、`Robust Weight Transfer` |
| **高质量关节形变** | `Pose Shape Keys`、`Auto Pose Tool`、`Pose Library` |
| **VRChat Avatar** | `VRM Add-on`、`Vertex Group Assistant`、`Mio3 Copy Weight` *(Cats 5.3+ 已停更，Agent 改用内置 `avatar_prep.py`)* |
| **ARKit 面捕表情** | `Shape Key Helper`、`ARKit Blendshape Helper`、`Shape Keys+` |
| **UV 与材质** | `Mio3 UV`、`Texel Density Checker`、`Node Wrangler` |
| **装备硬表面** | `ND`、`Bool Tool`、`EdgeFlow`、`Mesh Align Plus` |
| **参数化 CAD / 工业曲面** | `CAD Sketcher`、`Wanderer CAD`、`STEPper Reborn`、`SurfacePsycho`、`Sverchok` |
| **模型质量检查** | `3D Print Toolbox`、`EasyWeight` |

---

## 安装方式

大部分插件都可以直接在 Blender 内搜索安装：

```text
编辑 (Edit) → 偏好设置 (Preferences) → 获取扩展 (Get Extensions)
```

直接搜索对应插件的英文名称即可一键安装；托管在 GitHub 上的插件则通常下载对应的 Release `.zip` 包，在扩展界面右上角选择 **「从磁盘安装（Install from Disk）」** 导入。

- 官方扩展仓库：[Blender Extensions](https://extensions.blender.org/)

> [!NOTE]
> 安装前请核对 **Blender 版本、操作系统和 CPU 架构**。功能相近的插件（尤其是重拓扑和 UV 类）偶尔存在快捷键冲突，按实际需求精简启用即可。
