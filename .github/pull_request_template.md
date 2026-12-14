## 这次解决了什么问题？ / What does this PR solve?

说明参考条件、角色类型、建模症状、技能触发或文档/多语言改进。关联 Issue 可选。

## 怎么复现和验证？ / How was it verified?

写出改动前后、涉及的 Skill、最小复现步骤与检查视角。标明实测、推演和未覆盖的限制。

## 提交前检查 / Checklist

- [ ] 已在仓库根运行 `python3 tools/check.py` 与 `python3 -m unittest discover -s tests`
- [ ] 改动技能结构或 frontmatter 时，已确认 `npx skills add . --list` 正常识别
- [ ] 脚本或网格方法有改动时，已附上 Blender 版本、步骤与运行结果
- [ ] 新增素材有权公开，署名与许可协议（MIT / `examples/` 为 CC BY-NC-SA 4.0）清晰，已清除敏感信息
