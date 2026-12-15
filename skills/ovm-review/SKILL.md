---
name: ovm-review
description: 验收与诊断 Blender 角色模型：对照原画、转面图与红线批注把二维修改落回控制笼，从俯视轮廓区分头壳与发束的变化，并运行 check_mesh.py 检查控制笼与视口求值的开边、非流形、孤立点、翻面和变形质量（visual review & Blender mesh QA）。
---

# 视觉对照与网格验收

本技能负责两件相互独立但必须成对完成的检查：**视觉相似度 / 红线批注回溯** 与 **网格拓扑自动体检**。技术检查通过、参考相似度合格、用户认可三件事必须分开报告，不能互相替代。

## 按场景直达

| 你现在要做什么 | 读这份文档 | 配套脚本 |
| --- | --- | --- |
| 对照参考图、多角度白模和红线批注定位失真，映射回底笼 | [视觉复查与批注](references/visual-review.md) | — |
| 后脑显尖、发型贴头或调蓬后头宽改变，定位形成轮廓的发束 | [俯视轮廓分层对照](references/rear-profile.md) | [rear_profile.py](scripts/rear_profile.py) |
| 检查 `.blend` 的开边、非流形、孤立点、翻面、退化与求值差异 | [网格验收指南](references/mesh-check.md) | [check_mesh.py](scripts/check_mesh.py) · [test_mesh.py](scripts/test_mesh.py) |

## 快速执行网格体检

将当前工程以物体模式另存副本，把 `<ovm-review>` 替换为本 `SKILL.md` 所在目录，`model.blend` 替换为副本路径。脚本只读场景，不会改动原工程：

```sh
blender -b --factory-startup --disable-autoexec model.blend \
  --python-exit-code 1 --python <ovm-review>/scripts/check_mesh.py \
  -- --out mesh.json
```

- 仅测指定物体可追加 `--object "Head"`（可重复）；省略 `--out mesh.json` 时直接打印摘要。
- 详细字段含义、常见异常信号修复表与测试边界见 [references/mesh-check.md](references/mesh-check.md)。
- 维护脚本时可运行离线合成自测（无需角色文件）：
  `blender -b --factory-startup --disable-autoexec --python-exit-code 1 --python <ovm-review>/scripts/test_mesh.py`

## 验收底线

1. **实时截图与落盘体检配合使用**：若已通过 `blender-official`（9876）或 `blender-community`（9877）连接正在打开目标项目的 Blender（见 [Blender 双 MCP 指南](../ovm-native/references/blender-mcp.md)），可直接用 MCP 聚焦对象、截取视口或渲染同机位对比图；但关键版本仍须另存副本到磁盘，再运行无头 `check_mesh.py` 做客观复核。
2. **禁止把求值三角面号直接当控制笼面号**：细分/修改器后的网格索引只在当次求值有效，必须通过同姿态低模、空间位置和解剖标志回到控制笼。
3. **脚本不覆盖所有问题**：`check_mesh.py` 不检测自交、跨物体穿插、参考图相似度或连续运动质量；需要分别看同机位截图、中间姿势和跨层相交。若需检查**蒙皮权重归一/孤岛、镜像权重泄漏、多帧边长应变比、滑步锚点或单网自交候选**，请配合 [ovm-rig-deform](../ovm-rig-deform/SKILL.md) 中的 `scripts/pose_audit.py`。
4. 发现局部需要大改几何时，回到 [ovm-head-face](../ovm-head-face/SKILL.md)、[ovm-body-wardrobe](../ovm-body-wardrobe/SKILL.md)、[ovm-rig-deform](../ovm-rig-deform/SKILL.md) 或 [ovm-native-mesh](../ovm-native-mesh/SKILL.md) 处理。
