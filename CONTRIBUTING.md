<div align="center">

# 参与贡献

**一起把一次真实的建模判断讲清楚**

**简体中文** &nbsp;·&nbsp; [English](docs/i18n/CONTRIBUTING.en.md) &nbsp;·&nbsp; [日本語](docs/i18n/CONTRIBUTING.ja.md) &nbsp;·&nbsp; [Русский](docs/i18n/CONTRIBUTING.ru.md) &nbsp;·&nbsp; [Français](docs/i18n/CONTRIBUTING.fr.md)

</div>

---

最小的贡献只需要改一段话。

比如有人说「眼睛不对」，你发现把眼球固定、只微调上睑峰就能救回来——把当时的观察角度、具体动了哪里、怎么复核写清楚，下一位创作者和 Coding Agent 就能直接复现。你也可以直接通过内置的 [`ovm-contribute`](skills/ovm-contribute/SKILL.md) 在实战后脱敏提炼经验草案，或只提一个 [Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) 分享反例、补充某个角色类型的踩坑记录，或者帮我们润色多语言文档。

> [!TIP]
> **什么算一条特别有价值的改动？**
>
> > 半眨眼时睫线穿过眼表。先关睫线，在侧面比较开眼、半闭和闭合。若只有半程切进眼球，保持端点不动，沿眼表弧线补中间位置，让睑缘内翻的一排一起走。恢复睫线，再看一次斜侧。
>
> 这类**有现象、有隔离动作、有复核角度**的描述最能指导实战。如果某条经验只在特定角色上验证过，请保留前提条件；尚未实测的推演请坦诚写上「试作 / 待实测」；非常欢迎直接提交“某条方法在某类角色上失效”的反例。

---

## 1. 改哪里？19 技能正交目录速查

本仓库采用兼容 `npx skills` 的 **19 个平级正交工作流技能**架构（`skills/<name>/SKILL.md`），按你想补充的能力维度直接对应修改：

| 维度 | 你想贡献的内容 | 对应位置 |
| :--- | :--- | :--- |
| **中枢与采风** | 总控「道」、通用开工前置筹备、单活体工作台、开放视觉词表、读图坐标、环境/双 MCP 与 `scene_probe.py` | [`skills/ovm-core/`](skills/ovm-core/SKILL.md) |
| | 联网视觉采风、风格标杆策展、推荐链滚雪球、逐级落盘与动态视频/自适应图矩阵批读 | [`skills/ovm-visual-research/`](skills/ovm-visual-research/SKILL.md) |
| **三大造型引擎** | 快速找形、体积雕塑、OpenVDB/体素/SDF/融球建形与前台 Sculpt 接力 | [`skills/ovm-blockout-sculpt/`](skills/ovm-blockout-sculpt/SKILL.md) |
| | 精密点线面与边流、原生四边控制笼、`cage.py`/BMesh、偶奇配边、重拓与保点序修形 | [`skills/ovm-poly-topology/`](skills/ovm-poly-topology/SKILL.md) |
| | 硬表面装甲、贴身曲面肌甲、武器、布尔/倒角、曲线-SDF 浮雕与 `build123d` CAD | [`skills/ovm-hardsurface/`](skills/ovm-hardsurface/SKILL.md) |
| **部位与表现** | 头颈比较解剖与 Remix、写实头颈图谱、颅面、眼口鼻腔、短/长吻与非人器官、耳座、**立体发型发束**与后脑轮廓 | [`skills/ovm-head-face/`](skills/ovm-head-face/SKILL.md) |
| | 躯干四肢比较解剖与 Remix、五大关节、桥接接缝、手足兽爪肉垫尾巴、分层服装褶皱与接触净空 | [`skills/ovm-body-wardrobe/`](skills/ovm-body-wardrobe/SKILL.md) |
| | 跨品类材质着色、NPR×PBR 非线性融合、Live3D/2D 感、毛皮皮肤极端色、UV、棚拍灯光与 4.2+/5.x 渲染 | [`skills/ovm-lookdev/`](skills/ovm-lookdev/SKILL.md) |
| **动态与制造** | 关节折叠布线、权重/PSD、辅助骨、刚体约束、布发毛物理、表情表演与多引擎交接 | [`skills/ovm-rig-perform/`](skills/ovm-rig-perform/SKILL.md) |
| | 实体 3D 打印（P3a/b/c 兽头/FDM/BJD 公差拆件）与 3D→2D 缝纫电子打版（P4） | [`skills/ovm-fabricate/`](skills/ovm-fabricate/SKILL.md) |
| **双轨独立验收** | 纯视觉非定量审美审查、`审→改→审` 收敛闭环、无建模上下文子 Agent 复核与 `view_studio.py` | [`skills/ovm-review-aesthetic/`](skills/ovm-review-aesthetic/SKILL.md) |
| | 分域定量工程体检脚本（`check_quad_mesh.py`/`pose_audit.py`/`check_hardsurface.py`/`check_maps.py`/`check_print_mesh.py`/`check_pattern_mesh.py`/`rear_profile.py`）与跨动作回归 | [`skills/ovm-review-tech/`](skills/ovm-review-tech/SKILL.md) |
| **前置与协作** | 冷启动设定收敛、规格单、工程三视图与 3D 白模先行混合路径 | [`skills/ovm-refsheet/`](skills/ovm-refsheet/SKILL.md) |
| | GPT Image 与 Nano Banana 底层通用生图/改图提示词工程 | [`skills/ovm-imgen/`](skills/ovm-imgen/SKILL.md) |
| | 任意项目结构兼容与零依赖本地热重载增量视觉看板（`board.py` 与前端模块） | [`skills/ovm-board/`](skills/ovm-board/SKILL.md) |
| | 上游经验脱敏沉淀、反过拟合质量门与社区 Issue/PR 贡献协议 | [`skills/ovm-contribute/`](skills/ovm-contribute/SKILL.md) |
| | 手动建模与角色设计导师模式、安全练习沙盒与学习模板（`disable-model-invocation: true`） | [`skills/ovm-teach/`](skills/ovm-teach/SKILL.md) |
| **被动伴生** | 非 Blender 生态伴生技能（常规 Blender 任务永不唤醒）：Live2D / Blockbench & YSM | [`skills/ovm-live2d/`](skills/ovm-live2d/SKILL.md) · [`skills/ovm-blockbench/`](skills/ovm-blockbench/SKILL.md) |
| **仓库配套** | 有权公开的角色案例对照图（仅允许 WebP / SVG，位图推荐 WebP `q90`） | `examples/`（[CC BY-NC-SA 4.0](examples/LICENSE)）与 [docs/lessons.md](docs/lessons.md) |
| | 外部参考教程、开源项目或论文出处 | [docs/sources.md](docs/sources.md) |
| | README / 贡献指南文案与多语言翻译 | [README.md](README.md)、[CONTRIBUTING.md](CONTRIBUTING.md) 与 `docs/i18n/` |

---

## 2. 核心编写方法论：让 Skill 赋能而不是锁死 Agent

写给现代多模态 Coding Agent 的三维创作 Skill，与纯工程编程规范有本质区别。新增或改写内容时，请始终拿以下 **6 条方法论** 照镜子：

1. **50%「术」× 50%「道」双轨分离、互不冒充**：
   - **「术」要保留硬核精度**：拓扑算术（如 `6×6=24` 偶数差）、物理壁厚、悬垂角、拉伸阈值、Blender 5.x API 实测坑、分域定量校验脚本——不要因为追求简洁而把真正能排雷的定量工程细节删空；
   - **「道」坚决拒绝定量化与封闭清单**：审美审查绝不写伪分数或几何公式；永远先补回人类教材默认省略的**“形体、五官、轮廓本身先看着舒服成立”**前置地基；把审美审查（`ovm-review-aesthetic`）与技术体检（`ovm-review-tech`）彻底分轨，**零报错 = `0%` 审美证明力**。
2. **反过拟合、反封闭菜单与防「Skill 诱导盲视」**：
   - LLM 被后训练强烈对齐到指令遵循——把参考案例写成死板的逻辑映射（如“平亮固有色 ⇒ 清透平涂”）或封闭选单，会锁死模型原本的推理与审美判断力，甚至导致它跟着文档走却背离眼前参考图；
   - 写法应取**开放语境的中间态**：给出高区分度词表、场景语境与常见流派意图线索，但**绝不写死逻辑捆绑**，并在关键处明确提醒**“文档所列皆为举例，绝非边界”**，要求 Agent 调动自身世界知识去发现文档未提及的问题。
3. **写实解剖原型与艺术加工正交解耦**：
   - **物种名 ≠ 解剖底盘**（例如一只 Kemono 猫头鹰完全可能是短吻猫科底盘 + 鸟喙色块，而非写实鸟类长颈与刚性钩喙）；
   - 把客观写实解剖图谱（如 `realistic-head-neck-anatomy.md`）与跨风格推理（`KEEP / SUBTRACT / REMIX` 差分）拆开存放，既给写实提供严谨依据，也不拿写实教条误伤风格化创作。
4. **单活体前台工作台心法（3D 建模 ≠ Git Worktree）**：
   - 不要把写代码的“开分支/存多份副本/后台从头构建”惯性写进三维 Skill。前台当前打开的 `.blend` 是唯一活体工作台；`is_dirty == True` 代表活体已向前推进（重看当前活体直接接着做、顺手原位保存），依托实测验证的 `ed.undo_push`（仅在原子修改末尾 push 1 次，`SCULPT` 先切 `OBJECT`）与 Blender 原生 `.blend1` 兜底；后台并行多变体探索必须收敛回唯一主文件并在前台 `is_dirty == True` 时先征询用户。
5. **分域轻量脚本与脚手架思维（拒绝巨无霸单脚本）**：
   - 不同交付范式（四边动画网 / 硬表面 / 3D 打印 / 缝纫打版 / UV 贴图 / 动态姿势）的验收标准迥异，应拆成各自清晰的零依赖小脚本（而非在一个脚本里堆几十个开关）；同时鼓励 Agent 在项目 `work/` 中沉淀可复用脚手架把高频动作自动化合并。
6. **多模态介质与视觉上下文效能**：
   - 动态内容（360° 转面、表情过渡、动作/物理）**有原生视频能力优先直读动态视频**，无原生视频能力或多图横向对比时拼成**自适应图矩阵（不写死 `4×4` 尺寸）**；
   - 重度采风与外部样模拆解应由子 Agent 按 **L0 总览+图矩阵 → L1 专题文档+专题矩阵 → L2 高清原图** 逐级落盘，兼顾信息厚度与主线程 Token 效能。

---

## 3. 编写与修改 Skill 的工程约定

**优先补充到现有技能或其 `references/` 文档中。** 只有触发场景确实正交独立、需要单独靠 YAML `description` 精准命中时，才新建 `skills/ovm-<英文短名>/SKILL.md`。

编写技能时请遵守以下规则（本地检查脚本会强制校验）：

1. **保持平级目录**：统一放在 `skills/ovm-<name>/SKILL.md`，不要在 `skills/` 下再套分类目录，确保通过 `npx skills` 扁平安装到项目（`.agents/skills/`）或全局（`~/.agents/skills/`）后，技能间的 `../<name>/SKILL.md` 相对链接 100% 有效。
2. **合法的单行 YAML 元数据**：文件开头保留标准 frontmatter（可选声明 `disable-model-invocation: true` 用于仅用户显式调用的技能），文件夹名必须与 `name` 一致；`description` 保持单行、不超过 1024 字符，不要包含英文冒号加空格（`: `）、` #` 或 `<>`，建议在中文说明末尾附简短英文关键词以提升多语言自动触发准确度。
3. **单跳链接闭环与纯离线**：同技能的细化专题放 `references/`（同技能参考间避免互相网状嵌套链接，保持 `SKILL.md` 一跳直达），脚本放 `scripts/`，并保证从该技能 `SKILL.md` 和总入口 [`ovm-core`](skills/ovm-core/SKILL.md) 都能通过相对链接到达。`skills/` 内**禁止放外部 `http://` / `https://` Markdown 链接**，外部出处统一写进 [docs/sources.md](docs/sources.md)。
4. **脚本命令不写死仓库根路径**：在文档中给出 Blender CLI 示例时，统一写成 `--python <技能名>/scripts/<脚本>.py`（例如 `<ovm-review-tech>/scripts/check_quad_mesh.py`），确保不管装在任何目录都能直接替换运行。
5. **图片与大文件**：仓库内图片（含 `examples/`、`proj/`、`skills/` 等）**仅允许 `.webp` 或 `.svg`**——新增位图请先转换为 WebP（推荐 `cwebp -q 90 -m 6`）并删除原图，不要把 `.png`/`.jpg` 等其他格式图片提交到仓库，也不要提交 `.blend`、`.zip` 或 `dist/` 导出产物（`tools/check.py` 会强制校验）。

**最小 Skill 模板：**

```markdown
---
name: ovm-example
description: 单行写明正交触发条件与能解决的具体建模问题，可附简短英文关键词（Blender quad mesh）。
---

# 这一步要解决的问题

先讲清核心判断视角（「道」）与适用边界，再给出可复核的操作与排查路径（「术」）；注明所列案例仅为启发举例、绝非边界，并标明在哪些角色或 Blender 版本下实测验证过。
```

---

## 4. 提交 PR 与本地验证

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

5. **Blender 实测**（改动 Python 几何逻辑或质检脚本时）：请在本地临时目录实际跑通涉及的步骤，并注明 Blender 版本、测试对象与限制；四边面质检脚本自带离线合成自测 [test_quad_mesh.py](skills/ovm-review-tech/scripts/test_quad_mesh.py)（CI 不会运行 Blender）：

```sh
blender -b --factory-startup --disable-autoexec --python-exit-code 1 \
  --python skills/ovm-review-tech/scripts/test_quad_mesh.py
```

6. **发起 PR**：向 `Somiona/OpenVibeModel:main` 提交 PR，按模板填好复现与验证范围（也可以在日常建模结束后借助 [`ovm-contribute`](skills/ovm-contribute/SKILL.md) 脱敏生成 PR/Issue 草案，经你人工预览确认后再提交）。

---

## 5. 许可协议、署名与对创作者负责

- **双层许可约定**：
  - 技能文档、Python 脚本与工具代码按仓库根目录 [MIT License](LICENSE) 开源。
  - `examples/` 下的全部案例图与展示材料按 [CC BY-NC-SA 4.0](examples/LICENSE) 分享（署名-非商业性使用-相同方式共享）。如果你新增了案例目录，请在对应 `README.md` 和 `examples/LICENSE` 中清晰写明版权归属与署名。
- **只分享你有权公开的内容**：请勿上传他人付费教程、未授权角色设定、私人 OC、客户工程、第三方成品模型或私人聊天记录；提交截图、脚本和元数据前请清理私人本机路径、账号与密钥。
- **坚持安全与离线透明**：不要在技能中引导 Coding Agent 下载未知远端脚本、上传用户参考图或擅自改动用户系统环境。

如果发现任何署名遗漏、来源错误或授权边界疑问，请直接开 [Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) 指出对应文件，我们会第一时间处理。
