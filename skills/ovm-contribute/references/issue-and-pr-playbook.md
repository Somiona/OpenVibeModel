# Issue 与上游 PR 实战手册（含本仓库硬门禁）

本文覆盖向 `Somiona/OpenVibeModel` 提交社区贡献的完整执行路径：
1. 何时提 Issue vs 何时提 PR（含无 `gh` / 离线环境的纯 Markdown 草案交付）
2. 四类高信噪比 Issue 草案模板（全部内置隐私脱敏与证据等级自检）
3. 上游 PR 提交全流程与本仓库硬门禁（精确对齐 `CONTRIBUTING.md` 与 `tools/check.py`）
4. 常见贡献反模式警报（一票否决清单）

> **跨全流程铁律**：无论 Issue 还是 PR，**绝不在未经用户明确确认前执行 `git push`、`gh issue create`、`gh pr create` 或任何远端写入**；必须先在本地完成脱敏并把完整正文或完整 `git diff` 呈现给用户拍板。

---

## 一、何时提 Issue vs 何时提 PR（与离线纯草案降级）

### 1. 选轨决策表

| 当前情形 | 推荐路径 | 理由 |
| :--- | :--- | :--- |
| 复盘“不满意 → 满意”的审美盲区或跨风格/跨物种 Remix，尚未决定具体改哪个文件 | **GitHub Issue** | 先对齐正交归位与反锚定写法，避免白改或塞错 Skill |
| 发现某条既有 Skill 过拟合、教条化或跨 Skill 冲突，提供实证反例 | **GitHub Issue**（或小切口 PR） | 反例本身极有价值；若删改方案无争议可直接走小 PR |
| 踩到 Blender 5.x/6.x 暗坑或 `scripts/` 误报/漏报，已有匿名最小复现，暂未写补丁 | **GitHub Issue** | 最小合成复现脚本即可让维护者快速复现并修复 |
| 改动小而清晰（补充一段“现象→隔离动作→复核”、修错别字/翻译、修脚本 Bug 并附合成自测、消除一处冲突），且本地有仓库克隆能跑全套本地校验 | **上游 PR** | 一个 PR 只解决一个清晰问题，直接经 `tools/check.py` 与单元测试验证 |
| 仅想在本地通过 `npx skills` 使用技能，未克隆或未 Fork 上游仓库 | **本地 Markdown 草案**（或经授权走 `gh issue create`） | 零环境摩擦，用户随时可复制到 GitHub 网页端提交 |

### 2. 环境静默探测与无 `gh` / 离线降级方案

开始起草前，先只读探测环境，**绝不强行安装 CLI、索要 Token 或改动用户全局 git 配置**：
- 若拟发 PR：检查当前目录是否为 `OpenVibeModel` 仓库克隆（`git remote -v`）以及工作树是否干净（`git status --short`）；
- 若拟命令行直提：只读运行 `gh auth status` 探测是否已登录 GitHub CLI。

按探测结果自然分流：
- **通道 A（`gh` 已登录且用户明确授权代提）**：展示完整脱敏正文 / `git diff` 并获明确放行后，再执行 `gh issue create --repo Somiona/OpenVibeModel ...` 或推送个人 Fork 分支并 `gh pr create`。
- **通道 B（无 `gh` / 未登录 / 离线 / 未克隆上游 / 用户更愿亲自提交）**：
  - 将脱敏后的完整内容输出到对话，或应用户同意写入本地临时草稿文件（如 `work/ovm-contribution-<slug>.md`）；
  - 包含**现成标题、建议归属 Skill/标签、复制即用的完整 Markdown 正文**（如涉及代码修改，同时附完整统一 `diff` 补丁块）；
  - 提示用户在 GitHub `Somiona/OpenVibeModel` 仓库的 Issues 或网页端直接粘贴提交即可。

---

## 二、四类高信噪比 Issue 草案模板

所有模板均要求先通过 `research-and-sanitization.md` 的**脱敏红线扫描**与**反过拟合五问**。

### 模板 1 · 审美 / 造型盲区与「不满意 → 满意」跃迁复盘 Issue

```markdown
## 标题建议
[Aesthetic] <简明现象与核心杠杆，例：半眨眼斜侧睫线穿球与眼睑内翻排联动修正>

## 建议归属 Skill
- 目标 Skill：`ovm-<name>`（例：`ovm-head-face` / `ovm-review-aesthetic` / `ovm-lookdev`）
- 建议落点：`references/<topic>.md`

## 1. 初始“不满意”现象（含观察条件）
- 技术状态：（例：全四边面、体检脚本 0 报错，但视觉仍显廉价/僵硬/出戏）
- 暴露角度与模式：（例：120mm 透视 3/4 斜侧、中性灰泥特写 / 目标 NPR 着色）
- 具体违和描述：（只写可客观观察的结构或光学现象，不含私人 OC 名称）

## 2. 曾排除的假根因（少走弯路）
- 曾尝试改动 <X>，结果 <为什么无效或反而破坏整体>。

## 3. 真正让画面成立的隔离动作与根因层级
- 根因层级：（读图假设 / 大形比例 / 块面转折 / 倒角尺度 / 拓扑环流 / 材质反差）
- 隔离操作：保持 <边界/锚点> 不动，仅调整 <具体结构或光学关系>。
- 复核视角与回归：改完后在 <正/侧/3/4/仰俯/动态极限> 下确认整体协调且未破坏邻区。

## 4. 提炼出的可迁移原则（反过拟合）
- 适用前提：<适用哪类风格/造型目标>
- 不适用边界：<明确哪些风格不该套用此条，绝不写魔法数值>

## 5. 证据等级与脱敏自检
- 证据等级：[ ] Blender 实测隔离验证  [ ] 单案例前提已验  [ ] 试作推演待复核
- [ ] 已确认零私人 OC 图、零付费创作者资产截图、零社媒抓取原图、零本机路径与水印
```

### 模板 2 · 新技法 / 新风格效果 / 跨物种 Remix 补充 Issue

```markdown
## 标题建议
[Technique/Remix] <简明主题，例：NPR 扁平皮肤 × PBR 金属皮革服饰的明度与边缘反差协调>

## 建议归属 Skill 与载体重心
- 目标 Skill：`ovm-<name>`
- 内容重心：[ ] 「术」可验证实操工艺  [ ] 「道」开放对比极点与解耦思路  [ ] 二者结合

## 1. 要解决的真实创作命题
- 场景描述：（例：短吻哺乳底盘嫁接鸟喙色块 / 毛绒玩具感海洋生物 / Live3D 面法线与动态额影）
- 现有文档盲区：当前 `<skill>/references/<file>.md` 尚未覆盖该跨界维度。

## 2. 核心解耦思路（对比极点写法，非封闭菜单）
- 底层结构支撑：<形体与体积如何成立>
- 表面符号与光学契约：<极端两端对比：A 极点 ↔ B 极点，允许连续混搭>
- 常见翻车信号与直接纠偏：<症状 → 根因 → 最小修正>

## 3. 合法原创示意（可选）
- 纯文本截面 / ASCII 简图，或作者原创 `.svg`（无任何第三方版权素材）。

## 4. 实测环境与脱敏自检
- Blender 版本 / 渲染器 / 目标交付（P1 实时 / P2 离线 / P3 打印 / P4 打版）：<填写>
- 证据等级：[ ] Blender 实测已验  [ ] 单风格前提已验  [ ] 试作待实测
- [ ] 已确认零私有素材、零付费工程截图/参数搬运、零本机路径与个人标识
```

### 模板 3 · Blender 新版本暗坑 / 脚本缺陷最小复现 Issue

````markdown
## 标题建议
[Bug/Blender-5.x] <脚本名或 API 现象，例：check_quad_mesh.py 在嵌套开放内腔上误报翻面>

## 1. 影响对象与脱敏环境
- 涉及文件或脚本：`skills/ovm-<name>/scripts/<script>.py`（或具体 `references/`）
- 环境：Blender `<精确版本号>` · OS `<macOS/Windows/Linux>` · Python `<版本号>` · 模式 `<无头 -b / 前台 MCP>`

## 2. 匿名合成最小复现（严禁附私人 .blend）
用纯原生原语构造的 10–30 行复现脚本或复现命令：
```python
import bpy, bmesh
# 极简球/柱/控制笼/两骨复现代码，不含任何私人路径或资产名
```
执行命令（占位路径）：
```sh
blender -b --factory-startup --disable-autoexec --python-exit-code 1 --python work/repro.py
```

## 3. 实际结果 vs 预期结果
- 实际结果：（贴出脱敏后的关键报错行或精简 JSON 字段）
- 预期结果：（应返回的具体状态或行为）

## 4. 初步根因与修复想法（可选）
- <简要说明，保持零外部依赖原则>

## 5. 脱敏自检
- [ ] 已清除 `/Users/`、`C:\Users\`、私人资产名与完整项目日志，复现完全基于合成原语
````

### 模板 4 · Skill 过拟合 / 教条化 / 指令冲突纠偏 Issue

```markdown
## 标题建议
[Anti-Overfit] <涉及 Skill 与具体问题，例：解除某条写实解剖条款对 Q 版/短吻风格的过度限制>

## 1. 问题定位
- 仓库相对路径与小节：`skills/ovm-<name>/references/<file>.md`（或 `SKILL.md`）对应条目
- 问题类型：[ ] 单案例过拟合  [ ] 封闭菜单/IP 锚定  [ ] 写实规则误泛化  [ ] 跨 Skill 规则冲突  [ ] 冗余或强硬措辞引发过度自检

## 2. 实证反例（匿名）
- 合法创作场景：<描述换了什么合法风格/角色/交付目标>
- 照原条款执行导致的负效果：<具体如何拉偏造型、制造冲突或浪费步数>

## 3. 建议纠偏方向
- 建议删除或改写的原句：<引用仓库原句>
- 建议改为：<症状驱动条件 / 对比极点 / 显式保留适用边界，不新增冗余篇幅>

## 4. 脱敏自检
- [ ] 反例已完全匿名化，未包含私人 OC、委托内容或第三方受版权保护素材
```

---

## 三、上游 PR 提交全流程与本仓库硬门禁

以下规则直接对齐仓库根目录 `CONTRIBUTING.md` 与 `tools/check.py` 源码实测逻辑；CI 会在 PR 上自动复跑同样校验。

### Step 1 · 从最新 `main` 拉出干净语义分支
- 一个 PR 只解决一个清晰问题（不要把多个无关 Skill 改动或格式化顺手揉进同一 PR）。
- 动笔前先跑 `git status`，确保工作区干净；绝不顺手改动或暂存 `temp/`、`work/`、`dist/` 或用户私有目录。
- 分支命名简洁清晰，例如 `docs/head-face-beak-remix`、`fix/review-tech-cavity-check`。

### Step 2 · 编码与撰文硬门禁（`tools/check.py` 强制拦截项）
1. **平级技能目录结构**：
   - 统一保持 `skills/ovm-<name>/SKILL.md` 扁平两层，严禁在 `skills/` 下再套子分类目录，确保通过 `npx skills` 扁平安装到 `.agents/skills/` 或 `~/.agents/skills/` 后，跨技能相对链接 `../<name>/SKILL.md` 100% 有效。
   - 优先补充到现有技能的 `references/` 或 `scripts/`，不要轻易新建 Skill。
2. **合法单行 YAML Frontmatter**：
   - 开头严格保持标准两行字段（`name` 与单行 `description`），文件夹名必须与 `name` 完全一致（`< 64` 字符，仅小写字母、数字与连字符）。
   - `description` 必须单行、`≤ 1024` 字符（推荐控制在 **180–350 字符** 内防 L1 常驻膨胀），**严禁出现英文冒号加空格（`: `）、空格加井号（` #`）或尖括号（`<` / `>`）**；中文说明末尾建议附简短英文关键词提升多语言触发精度。
3. **严格 1 跳披露、链接闭环与零外链**：
   - `SKILL.md` 保持精悍聚焦（黄金区间 **60–180 行**），细化工艺放 `references/`，确定性逻辑放 `scripts/`。
   - 技能内每一个 `.md` 和 `.py` 文件都必须能从该技能 `SKILL.md` 及总入口技能经相对链接到达（孤立文件会被 `tools/check.py` 直接拒绝）。
   - **`references/` 内禁止 `ref→ref` 硬链接**（统一用纯反引号文件名互指，防多跳漏读与断链）。
   - **`skills/` 内严禁任何 `http://` / `https://` 外部链接**（包括代码块与模板里的 markdown 链接语法）；外部参考出处统一写入仓库根的 `docs/sources.md`。
4. **脚本命令不写死仓库根路径**：
   - 文档中的 Blender / Python CLI 调用统一写成占位路径格式（例如 `--python <技能名>/scripts/<脚本>.py`），确保无论技能装在哪个目录都可直接替换运行；且 `tools/check.py` 会自动校验所有形如 `<ovm-...>/...py` 的引用脚本是否真实存在。
5. **图片格式与大文件红线**：
   - 仓库内全部图片（含 `examples/`、`proj/`、`skills/`）**仅允许 `.webp` 或 `.svg`**。
   - 新增位图必须先转换为 WebP（推荐命令：`cwebp -q 90 -m 6 input.png -o output.webp`）并**删除原始 `.png`/`.jpg`/`.gif`/`.bmp`/`.tif`/`.psd`/`.exr` 等文件**。
   - 严禁提交 `.blend`、`.zip` 或 `dist/` 打包产物。
6. **零外部依赖与离线安全透明**：
   - 仓内工具、体检脚本与看板一律坚持**纯 Python 3.9+ 标准库 / Blender 原生 `bpy`/`bmesh`**，严禁引入 `venv`、`pip`、`npm` 或外部 CDN。
   - 技能文档中严禁引导 Agent 下载未知远端脚本、向外上传用户参考图或擅自改动用户系统环境。
7. **双层开源许可与署名清晰**：
   - 技能文档、Python 脚本与工具代码按仓库根 `LICENSE`（MIT）贡献；
   - `examples/` 下的公开案例对照图按 `examples/LICENSE`（CC BY-NC-SA 4.0）分享，须在对应目录 `README.md` 与 `examples/LICENSE` 写明版权归属与署名。

### Step 3 · 必跑的本地验证命令

在仓库根目录执行（与 GitHub Actions CI 完全一致）：

```sh
python3 tools/check.py
python3 -m unittest discover -s tests
```

按改动类型追加针对性实测：
- **改动技能结构或 frontmatter**：检查 `npx skills` 扁平识别：
  ```sh
  npx skills add . --list
  ```
- **改动 Blender 几何逻辑或体检脚本**（CI 不运行 Blender，本地必须实测）：用离线无头干净环境实跑对应合成自测脚本（如仓内 `skills/ovm-review-tech/scripts/test_quad_mesh.py`）以及新增的匿名合成回归用例：
  ```sh
  blender -b --factory-startup --disable-autoexec --python-exit-code 1 \
    --python <测试脚本路径>
  ```
  在 PR 说明中如实注明实测的 **Blender 版本、测试对象与未覆盖限制**。
- **改动 `ovm-board` 前端模块**：对修改到的全部 JS 执行 `node --check`，并实测 `init / serve / patch / build` 与 `sha256` 惰性路径自愈。

### Step 4 · 完整脱敏预览 → 用户显式批准 → 推送并建 PR
1. 运行 `git status` 与 `git diff`，再次对照 `research-and-sanitization.md` 跑 15 秒脱敏关键字扫描，确认零私有资产、零未转化图片、零 `temp/` 临时文件。
2. 向用户完整呈现：
   - 修改文件清单与完整 `git diff`（改动大时先给清晰摘要并附完整 diff 供审阅）；
   - 本地验证命令的真实实测输出（绝不伪造“已通过”）；
   - 拟提交的 PR 标题与完整正文（清晰标明**证据等级：实测验证 / 推演试作 / 未覆盖范围**）。
3. **等待用户明确回复“同意提交 / 可以 push”后**，再逐文件 `git add`（绝不盲目 `git add -A`）、`git commit`、`git push`，并向 `Somiona/OpenVibeModel:main` 发起 PR。

---

## 四、常见贡献反模式警报（出现任意一条立即叫停）

| 反模式 | 后果 | 正确做法 |
| :--- | :--- | :--- |
| **未经用户同意静默执行 `gh issue create` / `git push` / `gh pr create`** | 严重越权，可能直接公开用户的隐私资产或未成熟观点 | 铁律锁死：任何对外网络写操作前必经全文/全 diff 预览 + 用户明确放行 |
| **顺手用 `git add -A` 把 `temp/` 草稿、私人 `.blend`、`.png` 截图或测试缓存一起提交** | 污染 git 历史、泄露隐私并直接触发 `tools/check.py` 拦截 | 永远先查 `git status`，按路径显式 `git add` 目标文件 |
| **把整段几十轮会话流水账直接粘贴进 Issue 或 `references/`** | 信噪比极低，直接制造 Context Rot | 只抽 1–3 条具迁移价值的因果跃迁，按模板精炼成“现象→根因→隔离动作→复核” |
| **把单个 OC 的一次调参巧合固化成全风格魔法公式或新开 Skill** | 制造注意力锚定与多 Skill 触发碰撞，反而拉低模型能力 | 过一遍反过拟合五问；单案例留本地笔记，通用规律归入现有最正交 Skill |
| **凭肉眼“应该没问题”跳过 `tools/check.py`、单元测试或 Blender 无头实测** | 引入非法 YAML（如 `: `）、`skills/` 外链、孤立文件、未删原图或语法错误 | 提交前仓库根目录必跑全套本地门禁，并将真实结果展示给用户 |
| **把未经隔离或仅推演的思路包装成“实测结论”** | 误导后续创作者与 Agent 踩坑 | 严格按 `CONTRIBUTING.md` 诚实标注「实测验证 / 单前提已验 / 试作待实测 / 未覆盖项」 |
