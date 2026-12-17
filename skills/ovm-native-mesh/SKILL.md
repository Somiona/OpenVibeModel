---
name: ovm-native-mesh
description: 在 Blender 中从空网格逐点建边、挤出面带、按索引桥接与镜像，用编辑模式、BMesh 或 Python 顶点表和 cage.py 落地原生四边面结构（Blender BMesh / Python quad cage building）。
---

# 从第一个顶点到可编辑的面带

按 [参考图](../ovm-native/references/reference.md) 列出解剖标志和对应坐标。先用一套局部坐标。这里取 X 左右、−Y 向前、Z 向上。若草图数组按「横向、垂直、向前」录毫米，导出米制时只换算一次，写成 `(横向, −向前, 垂直) / 1000`。别把深度和高度同时换两次。

## 在编辑模式搭一块面

| 目标 | 动作 | 立即检查 |
| --- | --- | --- |
| 放第一个点 | 空白工作副本中新建平面，编辑模式全选，M 合并到中心，移动到标志点 | 从侧视确认 Y，别让所有点停在同一平面 |
| 画一条线 | 只选末端顶点，逐次 E 挤出并移动。闭环只选首尾两点用 F 连边 | 取消移动后检查是否留下重合挤出。整环 F 会封住开口 |
| 长出一排面 | 选边段挤出，再单独调整各点的转折和深度。沿已有边铺单格可选四个合适的边界点按 F | 查看共边、法线、面宽和折回。先铺短段，转到斜侧复看 |
| 接到另一条线 | 标端点、分配段数，用桥接循环边。闭环检查起始错位和扭转 | 沿一条纵线走到底，找出第一个偏离标志的位置 |
| 补另一半 | 物体原点对准局部对称面，X 镜像启用合并和限位。只将设计中线贴到 X=0 | 中线无双面，唇中和睑缘的开口仍在。保留非对称造型 |

## 用 MCP 结合 `bpy` 在 Blender 中实时编辑模型

建模或修形过程中，推荐直接用 **Blender 界面打开目标 `.blend` 项目**，并通过已配置的 **`blender-official`（9876）** 或 **`blender-community`（9877）** MCP 执行 `bpy` / `bmesh` 代码来实时编辑模型（环境安装与端口配置见 [Blender 双 MCP 指南](../ovm-native/references/blender-mcp.md)）：

- 不仅用于从零铺点起线与改布线，也适用于实时挪点调形、切分/焊接接缝、配置修改器（Mirror / Subdivision / Solidify）、制作与微调形态键（Shape Keys）、调整姿态/相机以及多角度截屏复看。
- 遇到不确定的 Blender Python API 时，优先查 `blender-official`（或 `blender-community` v2.6+ 的 `bpy_api_lookup`）内建文档工具，避免用错版本参数；大改前先另存版本快照，切回物体模式后再保存磁盘文件；**实时 MCP 会话中严禁调用 `bpy.ops.wm.read_factory_settings` / `read_homefile`**（会断连 MCP 或令视口上下文失效，清场请用 `bpy.data` 内存清理 + `temp_override`）。
- 如果 Agent 具备 **Computer Use** 能力，可按需配合操作 Blender GUI（如切换视口着色/线框、启用插件或处理界面弹窗），但几何、拓扑与批量修改一律优先使用 MCP 与脚本保证精度和可复现性。
- 严禁借用社区 MCP 的第三方模型下载或一键 AI 生成 3D 接口来替代原生四边面编辑。

## 用脚本表达同样的动作

[随附脚本](scripts/cage.py) 的 `Cage.row` 返回点索引，`bridge` 连接两排，`mirror_x` 按显式中线生成对侧，`to_object` 创建 Blender 原生网格。开链、闭环、边数不等和共享端点的判断见 [拓扑与分区](../ovm-native/references/topology.md)。

```python
# 把本技能目录的 scripts/ 加入 sys.path 后，在自己的 Blender 构建脚本里执行
from cage import Cage

g = Cage()
rim = g.row([(0, 0, 0), (.010, -.002, .004), (.022, 0, .005), (.032, .005, .002)])
brow = g.row([(0, .001, .008), (.010, 0, .012), (.022, .002, .014), (.033, .008, .009)])
g.bridge(rim, brow)                       # 三格，朝 −Y
pair = g.mirror_x([rim[0], brow[0]])     # 只共享两枚中线点
obj = g.to_object("Brow strip")
```

- 在既有网格上局部续接时用现有点引用。BMesh 用 `bm.verts.new(co)`、`bm.edges.get((a,b))`、`bm.edges.new((a,b))` 和 `bm.faces.new((a,b,c,d))`。遇到重面或退化先停在该段纠正点序。避免吞掉异常后继续铺。
- 独立 BMesh 在 `bm.to_mesh(mesh)` 后更新 Mesh 并释放自建 BMesh。编辑模式取 `bmesh.from_edit_mesh(mesh)`，改拓扑后 `bmesh.update_edit_mesh(mesh, destructive=True)`，由 Blender 管理生命周期。增删后按整数索引前更新对应的 `ensure_lookup_table()`。跨步骤优先保留引用和语义分组。
- `mesh.from_pydata(points, edges, faces)` 可由面推得边，只有导线时显式传入边。写回前确认索引仍对应形态键、权重和接口。局部续接不应重建整件已绑定的网格。

## 离线练习

用新文件名运行（命令里的 `<ovm-native-mesh>` 和 `<ovm-review>` 替换为对应技能所在目录；例如在仓库内是 `skills/ovm-native-mesh`，通过 `npx skills` 安装后在 `.agents/skills/ovm-native-mesh` 或 `~/.agents/skills/ovm-native-mesh`）。脚本只在后台空场景生成一对有厚度的睑缘练习面。四圈依次是内壁、眼裂、眼皮、外眶。按自己的图替换控制点，别把样例比例套到角色上。

```sh
blender -b --factory-startup --disable-autoexec --python-exit-code 1 \
  --python <ovm-native-mesh>/scripts/cage.py -- --out eye.blend
blender -b --factory-startup --disable-autoexec eye.blend --python-exit-code 1 \
  --python <ovm-review>/scripts/check_mesh.py -- --object EyePatch
```

应得到 128 点、224 边、96 个四边面、两片、64 条边界边。两只眼的内壁深处和眶外圈都刻意敞开，需分别接眼窝与脸颊。示例未建眼球或表情。继续建模时先确认方向和眼尾厚度，再按 [眼口接线](../ovm-head-face/references/face-loops.md) 延伸。验收脚本说明见 [ovm-review](../ovm-review/SKILL.md)。
