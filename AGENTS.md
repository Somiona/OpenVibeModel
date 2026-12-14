# OpenVibeModel — Coding Agent Entry

接到按参考图在 Blender 中建模、局部修形或网格质检的任务时，优先从 [ovm-native](skills/ovm-native/SKILL.md) 开始，按当前任务只加载需要的技能与参考文档：

- 总工作流、读图与拓扑基础：[skills/ovm-native/SKILL.md](skills/ovm-native/SKILL.md)
- Blender 原生点边面建模与 `cage.py`：[skills/ovm-native-mesh/SKILL.md](skills/ovm-native-mesh/SKILL.md)
- 头部、五官、耳发与角色面型：[skills/ovm-head-face/SKILL.md](skills/ovm-head-face/SKILL.md)
- 躯干关节、手足尾巴与分层服装：[skills/ovm-body-wardrobe/SKILL.md](skills/ovm-body-wardrobe/SKILL.md)
- 视觉对照批注与 `check_mesh.py` 验收：[skills/ovm-review/SKILL.md](skills/ovm-review/SKILL.md)

## 执行约定

1. 先确认本地 `blender` 可执行、用户已给出参考图和任务边界（新建全身 / 只做头部 / 局部修形 / 仅做网格质检），在用户自己的项目目录中操作。
2. 坚持纯离线原生四边面建模，不导入第三方成品网格，不用体素重构或遮挡掩盖裂缝，保留 `examples/` 仅作范例对照。
3. 每次关键修改后，用同机位视图对照原画，并在副本上运行 `skills/ovm-review/scripts/check_mesh.py` 汇报实测结果与未覆盖限制。

## 维护本仓库

改动技能、文档或脚本前先读 [CONTRIBUTING.md](CONTRIBUTING.md)，修改后在仓库根目录运行：

```sh
python3 tools/check.py
python3 -m unittest discover -s tests
```
