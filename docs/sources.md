# 学习资料与使用范围

这是建模期间查阅过的材料索引。方法已整理到本地技能，外部链接只供追溯。表中的操作建议是项目里的归纳。没有把公开展示图当作内部拓扑证据，也没有把课程目录当成完整学习记录。

| 当时想解决的问题 | 参考材料 | 留在仓库里的做法 |
| --- | --- | --- |
| 从空网格放点，怎样避免重复面和错位 | Blender [BMesh](https://docs.blender.org/api/current/bmesh.html)、[Mesh](https://docs.blender.org/api/current/bpy.types.Mesh.html)、[桥接](https://docs.blender.org/manual/en/latest/modeling/meshes/editing/edge/bridge_edge_loops.html)、[镜像](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/mirror.html) | [原生网格操作](../skills/ovm-native-mesh/SKILL.md)和可运行的局部面带 |
| 眼口从哪里起线，如何连到鼻颊 | [睦奥ミハル的眼口图解](https://note.com/mutsu_miharu/n/n4c595a625327)、[CGbox 口腔示例](https://cgbox.jp/2022/03/05/blender_mouth/)、[Blender Artists 面部拓扑讨论](https://blenderartists.org/t/learning-face-topology/647631) | [眼裂与唇缘接线](../skills/ovm-head-face/references/face-patches.md) |
| 神态与变形如何回到布线 | [CGWORLD 面部造型](https://cgworld.jp/feature/1511-modeling.html)、[Julien Kaspar 的标线方法](https://studio.blender.org/blog/live-retopology-at-bcon22/)、[Blender Studio 面部拓扑规划](https://studio.blender.org/training/stylized-character-workflow/5e5407ec8faf011a381510d7/) | 标注活动范围和锚点，先测半程再改密度。部分课程只参考公开章节信息 |
| 短吻、颊毛和耳根如何一起读 | [人形猫角色制作拆解](https://80.lv/articles/sculpting-and-grooming-a-humanoid-cat-character-with-zbrush-and-xgen)、[Mayu 展示](https://mayu.azuki.tech/)、[虎山展示](https://booth.pm/ja/items/3446962) | 只观察造型、遮挡和层次，按[本项目的兽面方法](../skills/ovm-head-face/references/feline-kemono.md)重新设计几何 |
| 后脑与颈部如何分区 | [OpenStax 颅骨分区](https://openstax.org/books/anatomy-and-physiology/pages/7-2-the-skull)、[Blender Studio 头部重拓扑](https://studio.blender.org/training/stylized-character-workflow/8-retopo-head/) | [枕部和颈根分开调整](../skills/ovm-head-face/references/cranium.md)。人类结构只辅助理解转折 |
| 块面毛为何显得重复 | [80 Level 风格化毛发](https://80.lv/articles/guide-sculpting-stylized-hair-in-zbrush)、左旋葡萄酸的[头部](https://www.bilibili.com/video/BV1aH5a6EE4Q/)与[毛发分集](https://www.bilibili.com/video/BV1kP5e6BEsQ/) | 用[发流和变截面](../skills/ovm-head-face/references/ears-hair.md)控制大小组。视频只核对了分集信息 |
| Coding Agent 实时连接 Blender 窗口编辑模型与查 API | Blender Lab 官方 [MCP Server](https://www.blender.org/lab/mcp-server/)（[源码仓库](https://projects.blender.org/lab/blender_mcp)）、社区 [mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | 整理为 [双 MCP 配置与实时编辑指南](../skills/ovm-native/references/blender-mcp.md)（`blender-official` 端口 9876 + `blender-community` 端口 9877） |

## 其他技能的启发

建模期间还参考了 [Fandhe-AI 的 BMesh 示例](https://github.com/Fandhe-AI/agent-reference-skills/blob/main/skills/blender/samples/bmesh-editing.md)、[remiehneppo 的顶点表](https://github.com/remiehneppo/blender-skills/blob/main/skills/blender-mesh-modeling/SKILL.md)、[colinurbs 的参考图建模](https://github.com/colinurbs/claude-modeling-skills/blob/main/skills/reference-modeling/references/edit-mode-techniques.md)和 [Scenario 的 Blender 技能目录](https://github.com/scenario-labs/skills/tree/main/skills/dcc/blender)。它们帮助梳理了操作粒度、截面桥接与复查角度。本库的技能和脚本可以独立使用，无需下载这些仓库。
