# Snow

> **版权与许可**：本案例的所有角色设定图与渲染展示图版权归 **Gelercatty** 所有，按 [CC BY-NC-SA 4.0](../LICENSE) 协议分享（署名-非商业性使用-相同方式共享）。本案例由 **Astra 6.3** 结合多轮人工观察与局部反馈制作而成，仅作建模方法与阶段成果展示，不作为新角色的底模。

从同一张设定表里，我们分开读四件事：主图看插袋站姿和头肩比例，右上角特写看虹膜与镜框，右下角侧面看鼻底和下颌，表情组看眼口的活动范围。背面、衣下结构和被挡住的手则先作为可修改的推断处理。

![Snow 的输入设定](input/concept.webp)

## Blender 原生模型效果

| 全身 · 插袋站姿 | 近景 · 眼神、短吻与镜架 |
| :---: | :---: |
| ![插袋姿势](output/Full.webp) | ![同姿势近景](output/Portrait.webp) |

## 去掉毛发以后的净头对照

上排看完整发型、眉斑和镜框遮挡，下排看同一个头型的净头体积与耳根接缝。正面接近时一定要转到斜侧看——外眼角退让和鼻口向颊部的过渡在斜侧会暴露得更明显。

![完整外观和净头的正、斜、侧视](output/Face.webp)

## 头部拓扑

[![Snow 头部的正面、斜侧和侧面布线，以及耳根、眼睑、口周的局部特写](output/Topology.webp)](output/Topology.webp)

上排从正面转到侧面，沿蓝线看眼尾怎样绕向太阳穴，沿橙线看短吻怎样接入两颊。下排从左到右依次是[耳根](../../skills/ovm-head-face/references/ears-and-ear-seat.md)、[眨眼中途和张口时的环线](../../skills/ovm-head-face/references/face-loops-and-patches.md)。这张图来自较早的头部修形阶段，后续版本调整了后脑和耳根的轮廓。

## 表情与动态范围

![不同视线、头部倾斜和口型](output/Expressions.webp)

---

想看这套模型背后踩过的坑和每一轮修改依据，可以接着读 [Snow 项目踩坑复盘](../../docs/lessons.md) 或 [短吻面型指南](../../skills/ovm-head-face/references/muzzle-short.md)。本案例记录的是整理技能前多轮迭代的阶段成果，尚未测试以单一提示词从零一次性复现整只角色。
