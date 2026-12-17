<div align="center">

# 参与贡献

**一起把一次真实的建模判断讲清楚**

**简体中文** &nbsp;·&nbsp; [English](docs/i18n/CONTRIBUTING.en.md) &nbsp;·&nbsp; [日本語](docs/i18n/CONTRIBUTING.ja.md) &nbsp;·&nbsp; [Русский](docs/i18n/CONTRIBUTING.ru.md) &nbsp;·&nbsp; [Français](docs/i18n/CONTRIBUTING.fr.md)

</div>

---

最小的贡献只需要改一段话。

比如有人说「眼睛不对」，你发现把眼球固定、只微调上睑峰就能救回来——把当时的观察角度、具体动了哪里、怎么复核写清楚，下一位创作者和 Coding Agent 就能直接复现。你也可以只提一个 [Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) 分享反例、补充某个角色类型的踩坑记录，或者帮我们润色多语言文档。

> [!TIP]
> **什么算一条特别有价值的改动？**
>
> > 半眨眼时睫线穿过眼表。先关睫线，在侧面比较开眼、半闭和闭合。若只有半程切进眼球，保持端点不动，沿眼表弧线补中间位置，让睑缘内翻的一排一起走。恢复睫线，再看一次斜侧。
>
> 这类**有现象、有隔离动作、有复核角度**的描述最能指导实战。如果某条经验只在特定角色上验证过，请保留前提条件；尚未实测的推演请坦诚写上「试作 / 待实测」；非常欢迎直接提交“某条方法在某类角色上失效”的反例。

---

## 1. 改哪里？目录速查

本仓库采用兼容 `npx skills` 的 **11 个平级工作流技能**架构（`skills/<name>/SKILL.md`），按你想补充的内容直接对应修改：

| 你想贡献的内容 | 对应位置 |
| :--- | :--- |
| 总工作流、读图提取坐标、造型判断、拓扑分区规则 | [`skills/ovm-native/`](skills/ovm-native/SKILL.md)（`SKILL.md` 与 `references/`） |
| 轻量项目目录规范与零依赖本地增量视觉看板（`board.py` 与前端模块） | [`skills/ovm-board/`](skills/ovm-board/SKILL.md)（`SKILL.md`、`references/`、`scripts/` 与 `assets/`） |
| 立绘补全 3D 工程三视图、风格/服饰词表与 3D 白模先行混合路径 | [`skills/ovm-refsheet/`](skills/ovm-refsheet/SKILL.md)（`SKILL.md` 与 `references/`） |
| GPT-Image-2.6 与 Nano Banana 3 底层通用生图/改图提示词工程 | [`skills/ovm-imgen-gpt-image/`](skills/ovm-imgen-gpt-image/SKILL.md) · [`skills/ovm-imgen-nano-banana/`](skills/ovm-imgen-nano-banana/SKILL.md) |
| 编辑模式 / BMesh / Python 建网手法与 `cage.py` | [`skills/ovm-native-mesh/`](skills/ovm-native-mesh/SKILL.md)（`SKILL.md` 与 `scripts/`） |
| 颅面后脑、眼口环线与眨眼、耳根毛发、各角色面型 | [`skills/ovm-head-face/`](skills/ovm-head-face/SKILL.md)（`SKILL.md` 与 `references/`） |
| 躯干关节、手足尾巴、分层服装与接触防穿插 | [`skills/ovm-body-wardrobe/`](skills/ovm-body-wardrobe/SKILL.md)（`SKILL.md` 与 `references/`） |
| 关节折叠布线、局部增减线、绑骨权重、姿势修正与 `pose_audit.py` | [`skills/ovm-rig-deform/`](skills/ovm-rig-deform/SKILL.md)（`SKILL.md`、`references/` 与 `scripts/`） |
| 视觉对照、红线批注回溯与 `check_mesh.py` 质检脚本 | [`skills/ovm-review/`](skills/ovm-review/SKILL.md)（`SKILL.md`、`references/` 与 `scripts/`） |
| 手动建模与角色设计导师模式、练习场方案与学习模板 | [`skills/ovm-teach/`](skills/ovm-teach/SKILL.md)（`SKILL.md` 与 `references/`） |
| 有权公开的角色案例对照图（仅允许 WebP / SVG，位图推荐 WebP `q90`） | `examples/`（[CC BY-NC-SA 4.0](examples/LICENSE)）与 [docs/lessons.md](docs/lessons.md) |
| 外部参考教程或论文出处 | [docs/sources.md](docs/sources.md) |
| README / 贡献指南文案与多语言翻译 | [README.md](README.md)、[CONTRIBUTING.md](CONTRIBUTING.md) 与 `docs/i18n/` |

---

## 2. 编写与修改 Skill 的约定

**优先补充到现有技能或其 `references/` 文档中。** 只有触发场景确实独立、需要单独靠 YAML `description` 自动命中时，才新建 `skills/ovm-<英文短名>/SKILL.md`。

编写技能时请遵守以下规则（本地检查脚本会强制校验）：

1. **保持平级目录**：统一放在 `skills/ovm-<name>/SKILL.md`，不要在 `skills/` 下再套分类目录，确保通过 `npx skills` 扁平安装到项目（`.agents/skills/`）或全局（`~/.agents/skills/`）后，技能间的 `../<name>/SKILL.md` 相对链接 100% 有效。
2. **合法的单行 YAML 元数据**：文件开头保留标准 frontmatter，文件夹名必须与 `name` 一致；`description` 保持单行、不超过 1024 字符，不要包含英文冒号加空格（`: `）、` #` 或 `<>`，建议在中文说明末尾附简短英文关键词以提升多语言自动触发准确度。
3. **链接闭环与纯离线**：同技能的细化算例放 `references/`，脚本放 `scripts/`，并保证从该技能 `SKILL.md` 和总入口 [`ovm-native`](skills/ovm-native/SKILL.md) 都能通过相对链接到达。`skills/` 内**禁止放外部 `http://` / `https://` 链接**，外部出处统一写进 [docs/sources.md](docs/sources.md)。
4. **脚本命令不写死仓库根路径**：在文档中给出 Blender CLI 示例时，统一写成 `--python <技能名>/scripts/<脚本>.py`（例如 `<ovm-review>/scripts/check_mesh.py`），确保不管装在任何目录都能直接替换运行。
5. **图片与大文件**：仓库内图片（含 `examples/`、`proj/`、`skills/` 等）**仅允许 `.webp` 或 `.svg`**——新增位图请先转换为 WebP（推荐 `cwebp -q 90 -m 6`）并删除原图，不要把 `.png`/`.jpg` 等其他格式图片提交到仓库，也不要提交 `.blend`、`.zip` 或 `dist/` 导出产物（`tools/check.py` 会强制校验）。

**最小 Skill 模板：**

```markdown
---
name: ovm-example
description: 单行写明触发条件与能解决的具体建模问题，可附简短英文关键词（Blender quad mesh）。
---

# 这一步要解决的问题

说明适用范围和输入，按「观察 → 操作 → 复核」的顺序组织步骤；给出一个常见失败信号与可逆修正，并标明在哪些角色或状态下验证过。
```

---

## 3. 提交 PR 与本地验证

1. **Fork 并新建分支**：从最新 `main` 拉出分支，一个 PR 聚焦解决一个清晰问题。纯文字纠错或翻译润色也可以直接在 GitHub 网页端编辑发起 PR。
2. **标明证据等级**：在 PR 说明中区分「在 Blender 中实测验证过」「根据通用方法推演的试作」和「尚未覆盖的动作/角色」。
3. **运行本地检查**（仓库根目录执行，仅需 Python 3.9+ 标准库，GitHub Actions 会在 PR 上复跑相同步骤）：

```sh
python3 tools/check.py
python3 -m unittest discover -s tests
```

4. **检查 `npx skills` 识别**（改动技能结构或 frontmatter 时建议运行）：

```sh
npx skills add . --list
```

5. **Blender 实测**（改动 Python 几何逻辑或质检脚本时）：请在本地临时目录实际跑通涉及的步骤，并注明 Blender 版本、测试对象与限制；质检脚本自带离线合成自测 [test_mesh.py](skills/ovm-review/scripts/test_mesh.py)（CI 不会运行 Blender）：

```sh
blender -b --factory-startup --disable-autoexec --python-exit-code 1 \
  --python skills/ovm-review/scripts/test_mesh.py
```

6. **发起 PR**：向 `Somiona/OpenVibeModel:main` 提交 PR，按模板填好复现与验证范围。

---

## 4. 许可协议、署名与对创作者负责

- **双层许可约定**：
  - 技能文档、Python 脚本与工具代码按仓库根目录 [MIT License](LICENSE) 开源。
  - `examples/` 下的全部案例图与展示材料按 [CC BY-NC-SA 4.0](examples/LICENSE) 分享（署名-非商业性使用-相同方式共享）。如果你新增了案例目录，请在对应 `README.md` 和 `examples/LICENSE` 中清晰写明版权归属与署名。
- **只分享你有权公开的内容**：请勿上传他人付费教程、未授权角色设定、客户工程、第三方成品模型或私人聊天记录；提交截图、脚本和元数据前请清理私人本机路径、账号与密钥。
- **坚持安全与离线透明**：不要在技能中引导 Coding Agent 下载未知远端脚本、上传用户参考图或擅自改动用户系统环境。

如果发现任何署名遗漏、来源错误或授权边界疑问，请直接开 [Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) 指出对应文件，我们会第一时间处理。
