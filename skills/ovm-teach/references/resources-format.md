# RESOURCES.md（学习资源与社区）格式规范

`RESOURCES.md` 位于 `<learning-dir>/RESOURCES.md`，管理本学习工作区引用过的高可信参考资料与真实交流社区。教学时优先以本仓库的离线生产技能与一手验证资料为依据，不靠模糊记忆编造教程结论。

## 模板

```markdown
# {主题} 学习资源

## 仓库内置教材（优先离线查阅）

- `ovm-core`：前台共创节奏、[环境与双 MCP](../../ovm-core/references/environment-and-mcp.md)、[读图约束](../../ovm-core/references/reference-reading.md)、[视觉词表](../../ovm-core/references/visual-lexicon.md)、[意图→工具编排](../../ovm-core/references/intent-to-tooling.md)与 [scene_probe.py](../../ovm-core/scripts/scene_probe.py)
- `ovm-visual-research`：[生态扫描与符号学](../../ovm-visual-research/references/ecosystem-scouting-and-semiotics.md)、[视觉策展与标杆对标](../../ovm-visual-research/references/visual-curation-and-benchmarking.md)
- `ovm-blockout-sculpt`：[雕刻起形与混切](../../ovm-blockout-sculpt/references/sculpt-blockout-workflow.md)、[体素/SDF 体积块面](../../ovm-blockout-sculpt/references/voxel-sdf-and-volumetric-massing.md)与 [重拓扑交接与底笼桥接](../../ovm-blockout-sculpt/references/retopo-handoff-and-cage-bridge.md)
- `ovm-poly-topology`：[原生点边面与 cage.py](../../ovm-poly-topology/references/native-mesh-and-cage.md)、[拓扑算术与重拓扑](../../ovm-poly-topology/references/topology-arithmetic-and-retopo.md)与 [cage.py](../../ovm-poly-topology/scripts/cage.py)
- `ovm-head-face`：全谱系[颅面与比例](../../ovm-head-face/references/cranium-and-proportions.md)、[头颈部解码与 Remix 推理](../../ovm-head-face/references/head-neck-anatomy.md) / [写实头颈部解剖图谱](../../ovm-head-face/references/realistic-head-neck-anatomy.md)、[眼口环线](../../ovm-head-face/references/face-loops-and-patches.md)、[眼部工艺](../../ovm-head-face/references/eye-craft.md)、[口腔与鼻腔内部](../../ovm-head-face/references/oral-and-nasal-cavities.md)、[耳廓与耳座](../../ovm-head-face/references/ears-and-ear-seat.md)、[毛束发艺心法](../../ovm-head-face/references/hair-craft.md) / [发艺工程产线](../../ovm-head-face/references/hair-pipelines.md)、[后脑轮廓](../../ovm-head-face/references/rear-profile.md)与正交面型（[动漫与写实人脸](../../ovm-head-face/references/anime-and-realistic-human.md) / [短吻](../../ovm-head-face/references/muzzle-short.md) / [长吻](../../ovm-head-face/references/muzzle-long.md) / [非人类特种面构](../../ovm-head-face/references/nonhuman-facial-structures.md) / [Q 版与吉祥物](../../ovm-head-face/references/chibi-toy-and-mascot.md)）
- `ovm-body-wardrobe`：[躯体四肢解剖与 Remix](../../ovm-body-wardrobe/references/body-limb-anatomy-and-remix.md)、[双足身体与关节](../../ovm-body-wardrobe/references/body-and-joints.md)、[桥接接缝](../../ovm-body-wardrobe/references/bridges-and-seams.md)、[手足爪尾与肉球](../../ovm-body-wardrobe/references/hands-feet-paws-tail.md)、[分层服装](../../ovm-body-wardrobe/references/wardrobe-and-folds.md)与[接触配饰](../../ovm-body-wardrobe/references/contacts-and-accessories.md)
- `ovm-lookdev`：[NPR×PBR 混合 LookDev](../../ovm-lookdev/references/lookdev-npr-pbr-hybrid.md)、[毛皮触感与色值极值](../../ovm-lookdev/references/fur-skin-and-color-extremes.md)、[NPR/Live3D 与 2D 观感](../../ovm-lookdev/references/npr-live3d-and-2d-feel.md)与[UV 贴图与 Blender 5 渲染](../../ovm-lookdev/references/uv-textures-and-blender5-render.md)
- `ovm-hardsurface`：[曲面肌甲与布尔](../../ovm-hardsurface/references/carapace-and-booleans.md)、[风格化与巴洛克浮雕](../../ovm-hardsurface/references/stylized-and-ornate-relief.md)、[参数化 CAD 桥接](../../ovm-hardsurface/references/cad-build123d-bridge.md)与 [hardsurface_ops.py](../../ovm-hardsurface/scripts/hardsurface_ops.py)
- `ovm-rig-perform`：[关节折叠布线（含 4 张 SVG）](../../ovm-rig-perform/references/joint-topology.md)、[形变与 PSD/权重](../../ovm-rig-perform/references/deformation-and-psd.md)、[摆姿测试与案例](../../ovm-rig-perform/references/pose-tests-and-cases.md)、[运动设计与证据](../../ovm-rig-perform/references/motion-design-and-evidence.md)、[有机辅助骨与异形生物](../../ovm-rig-perform/references/helper-bones-and-creatures.md)、[刚体机械无环约束](../../ovm-rig-perform/references/mechanical-rigid-rigs.md)、[双轨表情演出](../../ovm-rig-perform/references/expressions-and-acting.md)与[绑骨操作与动态体检](../../ovm-rig-perform/references/blender-rig-ops-and-pose-audit.md)
- `ovm-fabricate`：[3D 打印壳体与 BJD](../../ovm-fabricate/references/3d-print-shells-and-bjd.md)与[3D→2D 缝纫打版](../../ovm-fabricate/references/3d-to-2d-sewing-patterning.md)
- `ovm-review-aesthetic`：[审美批评与品位](../../ovm-review-aesthetic/references/aesthetic-critique-and-taste.md)、[造型判断](../../ovm-review-aesthetic/references/judgment-and-stopping.md)、[视觉复查](../../ovm-review-aesthetic/references/visual-review.md)与 [view_studio.py](../../ovm-review-aesthetic/scripts/view_studio.py)
- `ovm-review-tech`：[网格体检与验收](../../ovm-review-tech/references/mesh-check-and-audit.md)、[系统级绑定与线框审计](../../ovm-review-tech/references/systemic-rig-and-wireframe-audit.md)、[check_quad_mesh.py](../../ovm-review-tech/scripts/check_quad_mesh.py)与 [pose_audit.py](../../ovm-review-tech/scripts/pose_audit.py)
- `ovm-refsheet` / `ovm-board` / `ovm-contribute`：跨比例转译、商业分层设定、白模先行 Paint-Over、本地交互画板与（经用户许可的）脱敏上游经验贡献
- 仓库 `docs/lessons.md`、`docs/sources.md` 与 `BLENDER_ADDONS.md`：**白虎实战复盘**、出处索引与常用免费开源插件

## 延伸一手资料（Knowledge）

- 《资料标题》— 作者 / 机构（链接或出处）
  简短批注：讲清楚了什么问题、适合学到哪一阶段时查阅。

## 真实交流与反馈社区（Wisdom）

- {社区或小组名称}（如 Blender Artists、高质量角色/硬表面建模社群或线下画室）
  简短批注：适合发哪类进度图求专业点评、风气如何。

## 当前资料缺口（Gaps）

- {列出目标方向中目前仍缺高可信对照资料的环节，提醒后续补充}
```

## 维护规则

- **只收高可信来源**：优先官方文档、一线工作室公开讲义、经过实操复核的拆解与可靠解剖/**运动学（kinematics）**/结构资料；筛掉标题党和纯营销课。
- **每条都写“何时用”**：光贴一个标题或链接过三个月就没用，务必写明它解决什么具体困惑。
- **敢于删减**：发现某条资料过时、太浅或偏离 `MISSION.md`，直接删掉，五份硬核资料胜过三十条杂乱收藏。
- **尊重社区偏好**：如果用户明确表示只想自己安静学、不想加社区，记在 `NOTES.md` 里，不要反复推销社区。
