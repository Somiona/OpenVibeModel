---
name: ovm-review
description: 验收与诊断 Blender 角色模型：按里程碑（C1 白模大形 / C2 净体清书 / C3 服饰与动态）分级验收，承接本地看板的 Draw-Over 涂鸦与红标批注落回控制笼，从俯视轮廓区分头壳与发束变化，并运行 check_mesh.py 检查控制笼与视口求值的开边、非流形、孤立点、翻面和变形质量（visual review, Draw-Over & Blender mesh QA）。
---

# 视觉对照、分级验收与网格体检

本技能负责两件相互独立但必须成对匹配的检查：**视觉相似度 / Draw-Over 红线回溯** 与 **网格拓扑自动体检**。技术检查通过、参考相似度合格、用户认可三件事必须分开报告，不能互相替代。

## 一、按建模节点分级验收（避免错阶段死扣细节）

| 所处节点 | 视觉验收重点 | 客观脚本要求 |
| --- | --- | --- |
| **C1 · 形体与比例锁定**（低模 Blockout 或初版控制笼） | 只审**头身比、纯黑剪影可读性、正/侧/背体量与对齐原画的 3/4 主视角魅力**；确认头发占位与净头是否分离、有无透视木偶感 | **不对临时 Blockout 白模强卡 `check_mesh.py` 拓扑红线**；若走直接渐进控制笼路线，可顺手做轻量自检 |
| **C2 · 净体拓扑定型**（清书全四边面） | 净头/净身正、斜、侧、顶、斜后多机位 + 线框对照原画与锁定的白模模具，检查眼口、耳根、后脑发缘与关节走向 | 另存 `.blend` 副本，**必跑 `check_mesh.py`** 清零非流形、翻面、退化与非法接缝 |
| **C3 · 服饰分层与动态** | 关闭遮罩与描边检查跨层穿插、接触区（领口/插袋/尾孔/鞋脚）以及静止与极限动作剪影 | **必跑 `check_mesh.py`**；涉及绑骨/权重/动态形变时配合 [ovm-rig-deform](../ovm-rig-deform/SKILL.md) 跑 **`pose_audit.py`** |

## 二、按场景直达

| 你现在要做什么 | 读这份文档 | 配套脚本 |
| --- | --- | --- |
| 对照参考图、多角度白模和 Draw-Over 红线批注定位失真，映射回底笼 | [视觉复查与批注](references/visual-review.md) · [本地视觉看板](../ovm-board/SKILL.md) | — |
| 后脑显尖、发型贴头或调蓬后头宽改变，定位形成轮廓的发束 | [俯视轮廓分层对照](references/rear-profile.md) | [rear_profile.py](scripts/rear_profile.py) |
| 检查 `.blend` 的开边、非流形、孤立点、翻面、退化与求值差异 | [网格验收指南](references/mesh-check.md) | [check_mesh.py](scripts/check_mesh.py) · [test_mesh.py](scripts/test_mesh.py) |

## 三、Blender 正交出图与看板 Draw-Over 闭环

向 [ovm-board](../ovm-board/SKILL.md) 主轴挂载 Blender 对照图（`board.py patch`）时，保持以下轻量口径，可让用户在浏览器里直接与原画一键「底对齐叠图」：
- **同机位正交对照图**：使用纯正交相机渲染正/侧/背视图（脚底统一落于画面下沿固定极小留白，中性浅灰无强投影），并附 **1 张对齐原画视角的 3/4 透视主图**（可按需补纯黑剪影图）防正交失神韵。
- **承接用户 Draw-Over / 赤入れ**：用户在看板上画笔涂鸦轮廓（`board/sketch_*.png`）或打红标批注（`board/feedback.md` / `feedback.json`）后，直接将 2D 涂改落回对应底笼顶点/截面，并在改后用同一机位回看验证。

## 四、快速执行网格体检

将当前工程以物体模式另存副本，把 `<ovm-review>` 替换为本 `SKILL.md` 所在目录，`model.blend` 替换为副本路径。脚本只读场景，不会改动原工程：

```sh
blender -b --factory-startup --disable-autoexec model.blend \
  --python-exit-code 1 --python <ovm-review>/scripts/check_mesh.py \
  -- --out work/mesh.json
```

- 仅测指定物体可追加 `--object "Head"`（可重复）；统一推荐用 `--out work/<report>.json` 落盘再读，避免 Blender 启动日志污染 stdout（省略 `--out` 时直接打印摘要）；体检前确认待检对象在当前视图层可见。
- 详细字段含义、常见异常信号修复表与测试边界见 [references/mesh-check.md](references/mesh-check.md)。
- 维护脚本时可运行离线合成自测（无需角色文件）：
  `blender -b --factory-startup --disable-autoexec --python-exit-code 1 --python <ovm-review>/scripts/test_mesh.py`

## 五、验收底线

1. **实时截图与落盘体检配合使用**：若已通过 `blender-official`（9876）或 `blender-community`（9877）连接正在打开目标项目的 Blender（见 [Blender 双 MCP 指南](../ovm-native/references/blender-mcp.md)），可直接用 MCP 聚焦对象、截取视口或渲染同机位对比图；但 C2/C3 关键版本仍须另存副本到磁盘，再运行无头 `check_mesh.py` 做客观复核。
2. **禁止把求值三角面号直接当控制笼面号**：细分/修改器后的网格索引只在当次求值有效，必须通过同姿态低模、空间位置和解剖标志回到控制笼。
3. **脚本不覆盖所有问题**：`check_mesh.py` 不检测自交、跨物体穿插、参考图相似度或连续运动质量；需要分别看同机位截图、中间姿势和跨层相交。若需检查**蒙皮权重归一/孤岛、镜像权重泄漏、多帧边长应变比、滑步锚点或单网自交候选**，请配合 [ovm-rig-deform](../ovm-rig-deform/SKILL.md) 中的 `scripts/pose_audit.py`。
4. 发现局部需要大改几何时，回到 [ovm-head-face](../ovm-head-face/SKILL.md)、[ovm-body-wardrobe](../ovm-body-wardrobe/SKILL.md)、[ovm-rig-deform](../ovm-rig-deform/SKILL.md) 或 [ovm-native-mesh](../ovm-native-mesh/SKILL.md) 处理。
