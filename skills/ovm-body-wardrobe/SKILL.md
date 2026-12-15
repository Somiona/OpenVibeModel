---
name: ovm-body-wardrobe
description: 建立或修复双足角色的颈肩过渡、头肩比例、连续躯干与关节、手掌兽爪、足弓、尾巴及分层服装配饰，处理抬臂塌肩、屈髋夹面、握拳夹蹼、尾根穿裤与插袋穿插（body joints, paws, tail, layered wardrobe）。
---

# 躯干关节、手足尾巴与分层服装

本技能覆盖双足角色身体、手足与尾巴、以及独立分层服装配饰的原生四边面构建与修形。每次按任务只读对应文档。

## 按部位选读

| 任务范围与典型问题 | 主文档 | 细化算例 / 接触区参考 |
| --- | --- | --- |
| 连续躯干与四肢、颈肩、腋下、骨盆、肘膝、腕踝、抬臂塌肩、屈髋夹面 | [躯干与关节](references/body-joints.md) | [可复算的接缝与增线实例](references/bridges.md) |
| 手掌、指蹼、兽爪、足底肉垫、尾根与尾弧、握拳夹面、尾根穿裤 | [手足与尾巴](references/paws-tail.md) | [掌缘分四指与嵌垫封尖](references/digits.md) |
| 独立衣层、厚布翻边、插袋姿势、衣领与毛发、鞋脚、肩带包与眼镜 | [分层服装](references/wardrobe.md) | [接触区处理（插袋/领口/鞋/眼镜）](references/contacts.md) |

## 推荐推进顺序与配套技能

1. 先保存可独立检查的净身体（[body-joints.md](references/body-joints.md) → [paws-tail.md](references/paws-tail.md)），再用内层外表面约束外层衣片（[wardrobe.md](references/wardrobe.md)）。
2. 点边面建网与脚本见 [ovm-native-mesh](../ovm-native-mesh/SKILL.md)；坐标约束与造型判断见 [ovm-native](../ovm-native/SKILL.md)。
3. 涉及深层关节折叠布线、局部 3-to-1 增减线、绑骨权重、姿势空间修正（Corrective Shape Keys）或四足/多肢/有翼动态形变时，转入 [ovm-rig-deform](../ovm-rig-deform/SKILL.md)。
4. 关闭身体遮罩和描边外壳，在静止、中间过渡帧与复位状态下用 [ovm-review](../ovm-review/SKILL.md) 检查拓扑与跨层穿插。
