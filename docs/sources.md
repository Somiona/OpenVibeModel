# 参考资料索引

做这套技能和模型时翻过的文档、图解、讲义和开源项目都记在这里，方便想追根溯源的人顺藤摸瓜。核心实操步骤已经全部揉进本地的 `skills/` 里，日常让 Agent 跑建模完全离线，不需要专门点开这些外链。

---

## 按问题整理的参考清单

| 当时卡住的问题 | 翻过的靠谱资料 | 落到仓库里的技能 |
| --- | --- | --- |
| 从空网格用代码放点，怎么防止重面和索引错乱 | Blender 官方 [BMesh](https://docs.blender.org/api/current/bmesh.html)、[Mesh](https://docs.blender.org/api/current/bpy.types.Mesh.html)、[桥接循环边](https://docs.blender.org/manual/en/latest/modeling/meshes/editing/edge/bridge_edge_loops.html)、[镜像修改器](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/mirror.html) | [多边形拓扑建网](../skills/ovm-poly-topology/SKILL.md) 与可离线跑通的 `cage.py` |
| 眼眶和嘴唇从哪起第一圈线，怎么顺进鼻子和脸颊 | [睦奥ミハル的眼口图解](https://note.com/mutsu_miharu/n/n4c595a625327)、[CGbox 口腔拓扑示例](https://cgbox.jp/2022/03/05/blender_mouth/)、[Blender Artists 面部拓扑讨论](https://blenderartists.org/t/learning-face-topology/647631) | [眼裂与唇缘接线](../skills/ovm-head-face/references/face-loops-and-patches.md) 与 [口腔与鼻腔内部](../skills/ovm-head-face/references/oral-and-nasal-cavities.md) |
| 怎么把神态和表情变形提前想进布线里 | [CGWORLD 面部造型专访](https://cgworld.jp/feature/1511-modeling.html)、[Julien Kaspar 实时重拓扑分享](https://studio.blender.org/blog/live-retopology-at-bcon22/)、[Blender Studio 风格化面部拓扑](https://studio.blender.org/training/stylized-character-workflow/5e5407ec8faf011a381510d7/) | 先标活动范围与保护区，半程帧验证后再决定加不加线（见 [眼部工艺](../skills/ovm-head-face/references/eye-craft.md) 与 [双轨表情演出](../skills/ovm-rig-perform/references/expressions-and-acting.md)） |
| 猫科短吻、颊毛和耳根怎么一起看才协调 | [人形猫角色制作拆解](https://80.lv/articles/sculpting-and-grooming-a-humanoid-cat-character-with-zbrush-and-xgen)、[Mayu 成品展示](https://mayu.azuki.tech/)、[虎山展示](https://booth.pm/ja/items/3446962) | 观察造型层次与遮挡关系，重新搭出[短吻面型方法](../skills/ovm-head-face/references/muzzle-short.md)与[耳廓耳座](../skills/ovm-head-face/references/ears-and-ear-seat.md) |
| 后脑勺和脖子怎么分区，才不会上面扁、下面鼓 | [OpenStax 颅骨解剖](https://openstax.org/books/anatomy-and-physiology/pages/7-2-the-skull)、[Blender Studio 头部重拓扑](https://studio.blender.org/training/stylized-character-workflow/8-retopo-head/) | 把上枕部和颈根拆开调，整理进[颅面与比例](../skills/ovm-head-face/references/cranium-and-proportions.md)与[头颈部解剖](../skills/ovm-head-face/references/head-neck-anatomy.md) |
| 块面毛束怎么做出主次节奏、多流派头发与雕塑保脊重拓 | [80 Level 风格化毛发指南](https://80.lv/articles/guide-sculpting-stylized-hair-in-zbrush)、左旋葡萄酸的[头部](https://www.bilibili.com/video/BV1aH5a6EE4Q/) / [毛发](https://www.bilibili.com/video/BV1kP5e6BEsQ/) / [毛发骨骼教程](https://www.bilibili.com/video/BV1vV5a69EUH/)、[Furry 雕刻毛发自动重拓扑与手动优化轮廓](https://www.bilibili.com/video/BV1ro2eYRE2P/)、[毛发雕刻思路](https://www.bilibili.com/video/BV1hmARegE95/)、[ZBrush 毛发雕刻与造型提升](https://www.bilibili.com/video/BV1Ku411h7X2/)、[手办头发常见制作方法合集](https://www.bilibili.com/video/BV11eNQzUE8w/)、[EEVEE 风格化毛发和头发](https://www.bilibili.com/video/BV1oGXnBJEj3/)、[Blender 5.2 HairMesh 风格化动漫头发指南](https://www.bilibili.com/video/BV1jKy7zMEaz/) 与开源插件 [riel-gab/hairmesh](https://github.com/riel-gab/hairmesh) | 拆分为[毛束发艺心法](../skills/ovm-head-face/references/hair-craft.md)与[7 条发艺工程产线](../skills/ovm-head-face/references/hair-pipelines.md)，并联动[雕刻重拓扑交接](../skills/ovm-blockout-sculpt/references/retopo-handoff-and-cage-bridge.md)、[辅助骨与毛发枢纽链](../skills/ovm-rig-perform/references/helper-bones-and-creatures.md)及[EEVEE 风格化毛发着色](../skills/ovm-lookdev/references/fur-skin-and-color-extremes.md) |
| NURBS 曲线怎么避免折角吞点，以及如何在 Blender 5.x 无极点放样光滑曲面 | [一分钟让 NURBS 曲线变好用](https://www.bilibili.com/video/BV1XKZFBaEXR/)、Blender Extensions 可选工业曲面插件 [SurfacePsycho](https://extensions.blender.org/add-ons/surfacepsycho/) | [环境与 5.x NURBS/GN 避坑](../skills/ovm-core/references/environment-and-mcp.md)、[发艺工程产线](../skills/ovm-head-face/references/hair-pipelines.md)、[曲面装甲与多曲线放样](../skills/ovm-hardsurface/references/carapace-and-booleans.md) 与 `hardsurface_ops.py` 的 `build_nurbs_loft` |
| 让 Coding Agent 直接连上 Blender 窗口改模型、查 API | Blender Lab 官方 [MCP Server](https://www.blender.org/lab/mcp-server/)（[源码仓库](https://projects.blender.org/lab/blender_mcp)）、社区 [mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | [环境与双 MCP 指南](../skills/ovm-core/references/environment-and-mcp.md)（官方 9876 + 社区 9877，含单活体前台画布与 `ed.undo_push` 实测） |
| 关节弯曲怎么排折痕、怎么做 3-to-1 局部增减线 | Blender 手册 [网格结构与环线](https://docs.blender.org/manual/en/5.2/modeling/meshes/structure.html)与 [Edge Slide](https://docs.blender.org/manual/en/latest/modeling/meshes/editing/edge/edge_slide.html)、Arc System Works [蒙皮与建模讲义](https://www.docswell.com/s/ASW_Academy/56JDMV-GG-Skinning)与[骨骼配置讲义](https://www.docswell.com/s/ASW_Academy/KMVEWW-GG-BonePlacement) | [关节布线设计与验证](../skills/ovm-rig-perform/references/joint-topology.md)（带 4 张 SVG 示意与双骨屈曲对照） |
| 权重面板、保体积蒙皮、形态键与 Rigify 怎么稳妥配合 | Blender 手册 [顶点组](https://docs.blender.org/manual/en/latest/modeling/meshes/properties/vertex_groups/vertex_groups.html)、[Armature](https://docs.blender.org/manual/en/5.0/modeling/modifiers/deform/armature.html)、[Corrective Smooth](https://docs.blender.org/manual/en/4.4/modeling/modifiers/deform/corrective_smooth.html)、[相对形态键](https://docs.blender.org/manual/en/4.5/animation/shape_keys/workflow.html)、[Rigify](https://docs.blender.org/manual/en/5.3/addons/rigify/basics.html)、Autodesk [下肢蒙皮示例](https://help.autodesk.com/cloudhelp/2017/CHS/3DSMax-Tutorial/files/GUID-4F676CAA-1C0A-465F-BD0E-19AF4B1F0B14.htm) | [Blender 绑骨操作与动态体检](../skills/ovm-rig-perform/references/blender-rig-ops-and-pose-audit.md)、[形变与 PSD/权重](../skills/ovm-rig-perform/references/deformation-and-psd.md) 与 [pose_audit.py](../skills/ovm-review-tech/scripts/pose_audit.py) |
| 肩胛、拇指对掌、四足动物前肢和柔性翼到底怎么动 | [抬臂肩胛运动综述](https://pmc.ncbi.nlm.nih.gov/articles/PMC12398250/)、[拇指对掌三维运动](https://pubmed.ncbi.nlm.nih.gov/28888568/)、[比格犬走跑前肢研究](https://pubmed.ncbi.nlm.nih.gov/28650238/)、[蝴蝶起飞柔性翼实验](https://pmc.ncbi.nlm.nih.gov/articles/PMC7879755/) | [从角色设定推到运动链](../skills/ovm-rig-perform/references/motion-design-and-evidence.md) 与 [摆姿测试与案例](../skills/ovm-rig-perform/references/pose-tests-and-cases.md) |

---

## 开源 Blender Agent Skill 项目的启发

搭这套技能目录和脚本写法时，也翻过几个同行开源仓库，吸收了它们在操作粒度、顶点表表达和复查视角上的好点子：

- [Fandhe-AI 的 BMesh 示例](https://github.com/Fandhe-AI/agent-reference-skills/blob/main/skills/blender/samples/bmesh-editing.md)
- [remiehneppo 的顶点表建模技能](https://github.com/remiehneppo/blender-skills/blob/main/skills/blender-mesh-modeling/SKILL.md)
- [colinurbs 的参考图建模技能](https://github.com/colinurbs/claude-modeling-skills/blob/main/skills/reference-modeling/references/edit-mode-techniques.md)
- [Scenario 的 Blender 技能目录](https://github.com/scenario-labs/skills/tree/main/skills/dcc/blender)

以上仅作灵感与出处致谢，使用 OpenVibeModel 时不需要下载这些仓库，如果对你有帮助也请给他们点个赞。
