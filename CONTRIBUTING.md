# 参与贡献 · 一起把一次建模判断讲清楚

最小的贡献可以只改一段话。比如有人说「眼睛不对」，你发现把眼球固定、只移动上睑峰就能改善——把当时的视角、移了哪里、怎么复核写下来，下一位读者和 Coding Agent 就能直接复现。也欢迎只提 Issue 抛反例或补充多语言润色。

## 选一个地方改

本仓库采用兼容 `npx skills` 的 **5 个平级工作流技能**结构（`skills/<name>/SKILL.md`），按内容归属直接找到对应目录修改：

| 你想补充的内容 | 放在这里 |
| --- | --- |
| 总工作流、读图测量、造型判断、拓扑分区规则 | [`skills/ovm-native/`](skills/ovm-native/SKILL.md)（`SKILL.md` 与 `references/`） |
| 原生点边面建网、BMesh、Python 顶点表与 `cage.py` | [`skills/ovm-native-mesh/`](skills/ovm-native-mesh/SKILL.md)（`SKILL.md` 与 `scripts/`） |
| 颅面后脑、眼口环线、耳根毛发、各类角色面型与比例 | [`skills/ovm-head-face/`](skills/ovm-head-face/SKILL.md)（`SKILL.md` 与 `references/`） |
| 双足躯干关节、手足尾巴、分层服装与接触防穿插 | [`skills/ovm-body-wardrobe/`](skills/ovm-body-wardrobe/SKILL.md)（`SKILL.md` 与 `references/`） |
| 视觉对照与红线批注回溯、`check_mesh.py` 验收脚本 | [`skills/ovm-review/`](skills/ovm-review/SKILL.md)（`SKILL.md`、`references/` 与 `scripts/`） |
| 有权公开的案例图与复盘 | `examples/`（CC BY-NC-SA 4.0）和 [docs/lessons.md](docs/lessons.md) |
| 主 README 文本与多语言翻译 | [README.md](README.md) 与 `docs/i18n/` |

**原则：优先补充到现有技能或其 `references/` 下。** 只有触发场景确实正交且需要独立自动触发时，才新建 `skills/ovm-<英文短名>/SKILL.md`：
- 必须保持平级结构 `skills/<name>/SKILL.md`，不要在 `skills/` 下再套分类子目录（否则 `npx skills` 扁平安装后跨技能相对链接 `../<name>/SKILL.md` 会失效）。
- 开头两行 YAML 元数据保持单行格式，文件夹名与 `name` 一致；详细算例放同目录 `references/`，脚本放 `scripts/`，并从该技能 `SKILL.md` 以及主入口 [ovm-native](skills/ovm-native/SKILL.md) 都能通过相对链接到达。
- 命令行示例不要写死仓库根 `skills/...` 路径，统一用 `<技能名>/scripts/...` 占位，保证通过 `npx skills` 安装到项目或全局目录后也能直接运行。

```markdown
---
name: ovm-example
description: 单行写明自动触发条件与覆盖场景，建议附简短英文关键词（如 Blender quad mesh）。
---

# 这一步要解决的问题

说明适用范围和输入，按观察、操作、复核的顺序写；给出一个失败信号和可逆修正，标明在哪些角色或状态下实测过。
```

## 什么算一条有用的改动？

> 半眨眼时睫线穿过眼表。先关睫线，在侧面比较开眼、半闭和闭合。若只有半程切进眼球，保持端点不动，沿眼表弧线补中间位置，让睑缘内翻的一排一起走。恢复睫线，再看一次斜侧。

这类具体、可执行的判断最值钱。若只在某类角色上验证过，请保留前提条件；还没实测的推演直接写「试作/待实测」，也欢迎直接提交“某条经验在哪种角色上失效”的反例。

## 提交与本地验证

1. Fork 仓库，从最新 `main` 新建分支；一个 PR 解决一个明确问题。纯文档改动也可以直接在 GitHub 网页发起 PR。
2. 写出参考条件、改动和观察。涉及外部资料时记录到 [docs/sources.md](docs/sources.md)，核心步骤写在本地技能里（`skills/` 内禁止放外部 `http/https` 链接）。
3. 提交前在仓库根目录运行本地检查，GitHub Actions 会在 PR 上复跑相同检查：

```sh
python3 tools/check.py
python3 -m unittest discover -s tests
```

4. 如果改动了技能结构或 YAML `description`，顺手跑一次 `npx skills add . --list` 确认能正确发现所有技能。
5. 如果改动了 Blender 脚本或几何逻辑，请在本地临时目录用 Blender 实际跑通，并在 PR 中注明 Blender 版本、测试对象与限制；检查脚本自带[离线合成自测](skills/ovm-review/scripts/test_mesh.py)。CI 不会自动运行 Blender。
6. 向 `Somiona/OpenVibeModel:main` 发起 PR，按模板写清影响与验证范围。打包产物（`dist/`）不要提交。

## 版权、署名与对创作者负责

- **代码与技能文档**按仓库根目录 [MIT License](LICENSE) 开源；**`examples/` 示例目录**下的图片和案例按 [CC BY-NC-SA 4.0](examples/LICENSE) 分享。新增案例请在目录内写清作者署名与版权归属。
- 只分享你有权公开且愿意按上述协议公开的内容。请勿上传他人付费教程、未授权设定、客户工程、第三方成品模型或私人聊天记录；上传截图和脚本前清理私人路径、账号和密钥。
- 本仓库坚持可读、可复核的离线原生建模，请不要让 Agent 自动下载陌生脚本、上传用户参考图或擅自修改用户系统环境。如发现署名遗漏或版权范围问题，请直接开 Issue 指明对应文件。
