# OpenVibeModel

给 **Astra 6.3** 和想学角色建模的人用的 Blender 技能库。放入参考图，让助手从标志点、轮廓线和截面开始，逐段铺出可编辑的原生网格。每一步都能回到控制笼，看到哪里改了、为什么改、如何检查。

[直接给 Astra 的入口](skills/workflow/ovm-native/SKILL.md) · [白虎案例](examples/snow/README.md) · [踩坑复盘](docs/lessons.md) · [参与贡献](CONTRIBUTING.md)

## 我们为什么做这件事

我们倡导人机协作。让工具分担重复劳动，解放生产力，把更多时间留给观察、想象和创作，一起创造更美好的作品。

我们尊重和支持人类艺术家，珍视每一位创作者的经验、审美与作品。一个眼神怎么保留下来，一条边为什么在这里转弯，这些判断值得被看见。我们希望让建模更便捷，让学习过程更透明，让更多人有机会理解、试验和改进建模技术。

如果你看到一处不自然的转折，或想到一种更巧的接法，欢迎和我们一起试试。一个好问题、一张你愿意分享的对照图、一次小小的纠正，都能让下一个人少走弯路。

**Respect all the fantasy works.**

## 从一张设定图开始

| 输入 · 白虎设定 | 输出 · 全身 | 输出 · 神态与近景 |
| :---: | :---: | :---: |
| [![白虎角色设定表](examples/snow/input/concept.webp)](examples/snow/input/concept.webp) | [![Blender 插袋全身](examples/snow/output/Full.webp)](examples/snow/output/Full.webp) | [![Blender 面部近景](examples/snow/output/Portrait.webp)](examples/snow/output/Portrait.webp) |

这组图来自整理技能之前的多轮建模和人工反馈。可在[案例页](examples/snow/README.md)对照开毛、净头和表情。示例只展示图像。新角色从自己的参考图起步。

### 头部拓扑

[![白虎头部四边面布线，上排为正面、斜侧和侧面，下排为耳根、眼睑和口周特写](examples/snow/output/Topology.webp)](examples/snow/output/Topology.webp)

蓝线标出眼睑和眼眶，橙线标出唇缘和吻部。点开[高清原图](examples/snow/output/Topology.webp)可以沿着环线看它们怎样接入面颊。

## 让 Astra 直接读

下载[仓库 ZIP](https://github.com/Somiona/OpenVibeModel/archive/refs/heads/main.zip) 后解压，或在建模项目旁边运行以下命令。

```sh
git clone https://github.com/Somiona/OpenVibeModel.git
```

把参考图附在对话里，给有本地文件和 Blender 执行能力的 Astra 6.3 这段话。按实际位置替换第一行的路径。

> 先读 OpenVibeModel/AGENTS.md 和它指向的 ovm-native。看我附的参考图，按角色结构选读需要的技能，离线用 Blender 从点、边、面建模。保留参考里的眼神和轮廓，隐藏部分先作可修改的推断。交付可编辑的 .blend、正斜侧视图和检查结果。

也可以把第一句放入你自己项目的 `AGENTS.md`，以后只发图和本次目标。仅需局部时写「只做头部」或「只修耳根，锁住眼口」。这些技能不需要图库、搜索服务、第三方网格或特定的 Blender 插件。

**只挂一个 Skill**　从仓库根运行 `python3 tools/export.py dist`，将生成的 `dist/ovm-native/` 整个目录交给支持本地 Skill 的客户端，或直接让助手读其中的 `SKILL.md`。包含按需参考和脚本，省去案例图片。导出只用 Python 3.9+ 标准库。直接读仓库可以跳过导出。

## 技能地图

| 类型 | 使用时机 | 入口 |
| --- | --- | --- |
| 流程 `workflow` | 新建、局部修形、按需选读 | [ovm-native](skills/workflow/ovm-native/SKILL.md) |
| 知识 `knowledge` | 从二维证据确定空间约束，规划布线 | [读图与坐标](skills/knowledge/ovm-reference/SKILL.md) · [拓扑和分区](skills/knowledge/ovm-topology/SKILL.md) |
| 常识 `commonsense` | 决定先改体积、遮挡还是边流 | [造型判断](skills/commonsense/ovm-judgment/SKILL.md) |
| 技巧 `techniques` | 从点铺面，按部位操作 | [原生网格](skills/techniques/ovm-native-mesh/SKILL.md) · [颅面与后脑](skills/techniques/ovm-cranium/SKILL.md) · [眼口](skills/techniques/ovm-face-loops/SKILL.md) · [耳根与毛发](skills/techniques/ovm-ears-hair/SKILL.md) · [身体与关节](skills/techniques/ovm-body-joints/SKILL.md) · [手足与尾巴](skills/techniques/ovm-paws-tail/SKILL.md) · [服装](skills/techniques/ovm-wardrobe/SKILL.md) |
| 角色 `characters` | 按鼻口结构选面型，单独叠加比例 | [猫科兽人](skills/characters/ovm-feline-kemono/SKILL.md) · [动漫人脸与兽耳](skills/characters/ovm-anime-human/SKILL.md) · [长吻兽面](skills/characters/ovm-long-muzzle/SKILL.md) · [Q 版](skills/characters/ovm-chibi/SKILL.md) |
| 验收 `review` | 比较同角度造型和局部动作，回读工程 | [视觉与批注](skills/review/ovm-visual-review/SKILL.md) · [网格检查脚本](skills/review/ovm-mesh-check/SKILL.md) |

**首版覆盖范围**　实际制作经验主要来自双足猫科兽人。动漫人脸、长吻和 Q 版是从通用方法推演的试作指南，欢迎用不同角色检验。脚本在 Blender 5.4.0 Alpha 后台验证。不同客户端需要能读到本地文件并调用 Blender。仓库本身不包含模型推理服务。

## 欢迎 PR

可以从[已知缺口](docs/lessons.md#下一批最有用的对照)挑一个小问题，或直接[提 Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose)。[贡献指南](CONTRIBUTING.md)有一个最小例子，也说明了如何验证 Skill、给创作者署名，以及哪些材料适合公开。[学习资料索引](docs/sources.md)保留了方法的出处，使用技能时无需打开外部链接。
