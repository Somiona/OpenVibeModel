# 俯视时，后脑的轮廓是谁画出来的？

从正上方看，后脑中间尖，左右两边收得很快。先把头发关掉。若净头也尖，检查[枕部截面](../../ovm-head-face/references/cranium.md)。若只在开毛后出现，留下同机位的修前图，用下面的办法找到实际挡在轮廓上的几束毛。

## 用三条线定位

在俯视图上沿前后方向画三条平行线。一条过后脑中线，另两条穿过最想撑起来的斜边。记录每条线上头壳和头发各自最后一个交点，以及是哪束毛形成发缘。转到斜后方确认发根位置。轮廓上的点可能是一束从更远处伸过来的毛尖。

需要量化时，在同姿态的保存副本上运行 [rear_profile.py](../scripts/rear_profile.py)。限定角色朝世界 −Y、头顶朝 +Z，俯视取世界 +Y 最大值。示例假定中线在 X = 0，单位比例为 1，两条旁线距中线 80 mm。按实际尺寸、位置和集合名替换。

```sh
blender -b --factory-startup --disable-autoexec before.blend \
  --python-exit-code 1 --python <ovm-review>/scripts/rear_profile.py \
  -- --skin "Head" --hair "Crown" --hair "Nape" --x -0.08 0 0.08 --out work/rear_before.json

# 扁平场景（头壳与发束同处根 Scene Collection，无需修改原集合层级）：改用可重复的 --hair-object
blender -b --factory-startup --disable-autoexec flat.blend \
  --python-exit-code 1 --python <ovm-review>/scripts/rear_profile.py \
  -- --skin "InnerCap" --hair-object "Hair_UpperHood" --x -0.08 0 0.08 --out work/rear_flat.json
```

- `--skin` 指定一个可见网格；`--hair` 指定发束集合（含子集合，支持匹配不含皮肤的根集合），扁平结构场景可直接用可重复的 `--hair-object` 指定具体发束网格名（两者至少传一个）。先在副本中确认它们全部可见，剔除衣领、描边和其他无关表面。未转为网格的曲线、独立实例和粒子毛发不在此检查范围。
- `--x` 和输出坐标都是 Blender 世界单位，已计入物体变换。脚本按当前帧和视口修改器求值，沿三角形边插值。`viewport_subsurf_levels` 列出所选物体启用的视口细分级别，实际求值还受场景简化设置影响。采样位置排序去重。没有交点记为 `null`，相同 Y 并列时取名称排序最前者。省略 `--out` 时只打印结果，指定的文件须尚不存在。
- 换成修后副本和新的输出文件名，保持相同世界坐标、视图层、姿态、发束集合、细分级别和单位。每个 X 对比两次 `hair.y`，再核对 `skin.y`。同一份报告里的 `hair_minus_skin_y` 是两层投影差，允许为负。它们可能来自不同高度，不能当作发根离头皮的距离。连着肩背的网格也要先确认到底是哪一段皮肤形成后缘。

## 读结果，再决定动哪里

- 中线基本不变、两边的发缘向后，且净头没动，符合「仅把两边撑圆」的目标。正面再量含毛总宽，防止横向膨胀。
- `hair.object` 变了，说明这一列改由另一束发决定轮廓，别把前后差当成同一个顶点的位移。回到[发束根部与中段](../../ovm-head-face/references/ears-hair.md)查遮挡和层间空隙。
- 三条线都合适，斜后方仍有缺口，在缺口两侧加采样线并转到侧后角度看内层。轮廓只记录最远点，无法检查内部缝隙、附着和穿插。
