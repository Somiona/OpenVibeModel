---
name: ovm-head-face
description: 塑造或修复 Blender 角色头部、颅面后脑、眼口环线与眨眼变形、耳根接缝、分层毛束，以及猫科兽人、动漫人脸、长吻兽面、Q 版比例面型（head, face loops, ears, hair, anime/kemono/chibi）。
---

# 头部、五官、耳发与角色面型

本技能覆盖从净头颅面、眼口环线、耳根毛束到不同角色面型的完整头部建模与修形。每次只读当前任务用得上的参考文档，不要一次性全加载。

## 1. 先选面型与比例

| 图中能看到的特征 | 对应参考 | 说明 |
| --- | --- | --- |
| 完整猫科兽面（短吻、吻垫、耳根、颊毛） | [猫科兽人](references/feline-kemono.md) | 实测成熟路径（白虎、猫、豹等） |
| 人的鼻唇颏（含「人脸 + 兽耳」） | [动漫人脸](references/anime-human.md) | 试作指南；兽耳另读耳发文档 |
| 向前延伸的明显吻背与独立下颌 | [长吻兽面](references/long-muzzle.md) | 试作指南（犬、狐等长吻结构） |
| 大头短肢、图形化五官或玩偶 | [Q 版比例](references/chibi.md) | 试作指南；叠加在所选面型上 |

## 2. 按部位搭建或局部修形

| 部位与常见问题 | 主文档 | 细化算例 / 进阶参考 |
| --- | --- | --- |
| 颅面、后脑扁或枕部鼓包、颅底与颈根断层 | [颅顶到颈根](references/cranium.md) | — |
| 眼裂、眼眶、口缝、嘴角、半眨眼穿球、微笑夹痕 | [眼口环线](references/face-loops.md) | [眼口接线与半眨眼修正](references/face-patches.md) |
| 耳根像贴上去、可拆耳接口、后脑发束贴头或俯视显尖 | [耳根与毛发](references/ears-hair.md) | [接口算例与转耳检查](references/ear-seat.md) |

## 3. 推荐推进顺序与配套技能

1. 先隐藏发型、眼镜和描边，在净头上完成颅面大形与横截面（[cranium.md](references/cranium.md)），再从会动的眼口边界铺脸（[face-loops.md](references/face-loops.md)）。
2. 净头在正、斜、侧、顶、斜后视图都站得住之后，再接入耳根与分层毛束（[ears-hair.md](references/ears-hair.md)）。
3. 实际点边面落地、桥接与镜像代码见 [ovm-native-mesh](../ovm-native-mesh/SKILL.md)；坐标提取与造型判断见 [ovm-native](../ovm-native/SKILL.md)；每轮改完后用 [ovm-review](../ovm-review/SKILL.md) 做同机位对照和 `check_mesh.py` 复核。
