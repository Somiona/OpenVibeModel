# 参考资料索引

做这套技能和模型时翻过的文档、图解、讲义和开源项目都记在这里，方便想追根溯源的人顺藤摸瓜。核心实操步骤已经全部揉进本地的 `skills/` 里，日常让 Agent 跑建模完全离线，不需要专门点开这些外链。

---

## 按问题整理的参考清单

| 当时卡住的问题 | 翻过的靠谱资料 | 落到仓库里的技能 |
| --- | --- | --- |
| 从空网格用代码放点，怎么防止重面和索引错乱 | Blender 官方 [BMesh](https://docs.blender.org/api/current/bmesh.html)、[Mesh](https://docs.blender.org/api/current/bpy.types.Mesh.html)、[桥接循环边](https://docs.blender.org/manual/en/latest/modeling/meshes/editing/edge/bridge_edge_loops.html)、[镜像修改器](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/mirror.html) | [原生网格操作](../skills/ovm-native-mesh/SKILL.md) 与可离线跑通的 `cage.py` |
| 眼眶和嘴唇从哪起第一圈线，怎么顺进鼻子和脸颊 | [睦奥ミハル的眼口图解](https://note.com/mutsu_miharu/n/n4c595a625327)、[CGbox 口腔拓扑示例](https://cgbox.jp/2022/03/05/blender_mouth/)、[Blender Artists 面部拓扑讨论](https://blenderartists.org/t/learning-face-topology/647631) | [眼裂与唇缘接线](../skills/ovm-head-face/references/face-patches.md) |
| 怎么把神态和表情变形提前想进布线里 | [CGWORLD 面部造型专访](https://cgworld.jp/feature/1511-modeling.html)、[Julien Kaspar 实时重拓扑分享](https://studio.blender.org/blog/live-retopology-at-bcon22/)、[Blender Studio 风格化面部拓扑](https://studio.blender.org/training/stylized-character-workflow/5e5407ec8faf011a381510d7/) | 先标活动范围与保护区，半程帧验证后再决定加不加线 |
| 猫科短吻、颊毛和耳根怎么一起看才协调 | [人形猫角色制作拆解](https://80.lv/articles/sculpting-and-grooming-a-humanoid-cat-character-with-zbrush-and-xgen)、[Mayu 成品展示](https://mayu.azuki.tech/)、[虎山展示](https://booth.pm/ja/items/3446962) | 观察造型层次与遮挡关系，重新搭出[猫科兽面方法](../skills/ovm-head-face/references/feline-kemono.md) |
| 后脑勺和脖子怎么分区，才不会上面扁、下面鼓 | [OpenStax 颅骨解剖](https://openstax.org/books/anatomy-and-physiology/pages/7-2-the-skull)、[Blender Studio 头部重拓扑](https://studio.blender.org/training/stylized-character-workflow/8-retopo-head/) | 把上枕部和颈根拆开调，整理进[颅面与后脑](../skills/ovm-head-face/references/cranium.md) |
| 块面毛束怎么做出主次节奏、不像复制粘贴的叶子 | [80 Level 风格化毛发指南](https://80.lv/articles/guide-sculpting-stylized-hair-in-zbrush)、左旋葡萄酸的[头部](https://www.bilibili.com/video/BV1aH5a6EE4Q/)与[毛发教程](https://www.bilibili.com/video/BV1kP5e6BEsQ/) | 用发流分组与变截面控制大中小发束，见[耳根与毛发](../skills/ovm-head-face/references/ears-hair.md) |
| 让 Coding Agent 直接连上 Blender 窗口改模型、查 API | Blender Lab 官方 [MCP Server](https://www.blender.org/lab/mcp-server/)（[源码仓库](https://projects.blender.org/lab/blender_mcp)）、社区 [mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | [双 MCP 配置与实时编辑指南](../skills/ovm-native/references/blender-mcp.md)（官方 9876 + 社区 9877） |
| 关节弯曲怎么排折痕、怎么做 3-to-1 局部增减线 | Blender 手册 [网格结构与环线](https://docs.blender.org/manual/en/5.2/modeling/meshes/structure.html)与 [Edge Slide](https://docs.blender.org/manual/en/latest/modeling/meshes/editing/edge/edge_slide.html)、Arc System Works [蒙皮与建模讲义](https://www.docswell.com/s/ASW_Academy/56JDMV-GG-Skinning)与[骨骼配置讲义](https://www.docswell.com/s/ASW_Academy/KMVEWW-GG-BonePlacement) | [关节布线设计与验证](../skills/ovm-rig-deform/references/joint-topology.md)（带 4 张 SVG 示意与双骨屈曲对照） |
| 权重面板、保体积蒙皮、形态键与 Rigify 怎么稳妥配合 | Blender 手册 [顶点组](https://docs.blender.org/manual/en/latest/modeling/meshes/properties/vertex_groups/vertex_groups.html)、[Armature](https://docs.blender.org/manual/en/5.0/modeling/modifiers/deform/armature.html)、[Corrective Smooth](https://docs.blender.org/manual/en/4.4/modeling/modifiers/deform/corrective_smooth.html)、[相对形态键](https://docs.blender.org/manual/en/4.5/animation/shape_keys/workflow.html)、[Rigify](https://docs.blender.org/manual/en/5.3/addons/rigify/basics.html)、Autodesk [下肢蒙皮示例](https://help.autodesk.com/cloudhelp/2017/CHS/3DSMax-Tutorial/files/GUID-4F676CAA-1C0A-465F-BD0E-19AF4B1F0B14.htm) | [Blender 操作与恢复](../skills/ovm-rig-deform/references/blender.md)、[形变诊断](../skills/ovm-rig-deform/references/deformation.md) 与 [pose_audit.py](../skills/ovm-rig-deform/scripts/pose_audit.py) |
| 肩胛、拇指对掌、四足动物前肢和柔性翼到底怎么动 | [抬臂肩胛运动综述](https://pmc.ncbi.nlm.nih.gov/articles/PMC12398250/)、[拇指对掌三维运动](https://pubmed.ncbi.nlm.nih.gov/28888568/)、[比格犬走跑前肢研究](https://pubmed.ncbi.nlm.nih.gov/28650238/)、[蝴蝶起飞柔性翼实验](https://pmc.ncbi.nlm.nih.gov/articles/PMC7879755/) | [从角色设定推到运动链](../skills/ovm-rig-deform/references/motion-design.md) 与 [动作与验收矩阵](../skills/ovm-rig-deform/references/pose-tests.md) |

---

## 开源 Blender Agent Skill 项目的启发

搭这套技能目录和脚本写法时，也翻过几个同行开源仓库，吸收了它们在操作粒度、顶点表表达和复查视角上的好点子：

- [Fandhe-AI 的 BMesh 示例](https://github.com/Fandhe-AI/agent-reference-skills/blob/main/skills/blender/samples/bmesh-editing.md)
- [remiehneppo 的顶点表建模技能](https://github.com/remiehneppo/blender-skills/blob/main/skills/blender-mesh-modeling/SKILL.md)
- [colinurbs 的参考图建模技能](https://github.com/colinurbs/claude-modeling-skills/blob/main/skills/reference-modeling/references/edit-mode-techniques.md)
- [Scenario 的 Blender 技能目录](https://github.com/scenario-labs/skills/tree/main/skills/dcc/blender)

以上仅作灵感与出处致谢，使用 OpenVibeModel 时不需要下载这些仓库，如果对你有帮助也请给他们点个赞。
