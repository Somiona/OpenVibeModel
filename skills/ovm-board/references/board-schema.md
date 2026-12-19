# `ovm-board` JSON 与增量补丁数据契约

`board.py` 会将唯一的 `board/workspace.json` 与本地图片拼装进零依赖模块化工作台。**只填当前阶段需要的字段即可，未填数组自动留空。**

> **双向通道铁律**：`checks` 仅供 **Agent → User** 发起待核对/自检项；`annotations` 与 `sketches` 仅供 **User → Agent** 主动打红标和涂鸦。**Agent 严禁在 `workspace.json` 或 `patch.json` 中预填 `annotations`**！

---

## 一、`board/workspace.json` 核心字段速查

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `title` | string | 看板主标题（如 `角色 A · 3D 建模工作台`） |
| `stage` | string | 当前阶段徽章（如 `立绘读图与核色` / `三视图 v1 验收` / `3D 白模对照`） |
| `subtitle` | string | 可选简短说明（通常留空保持界面清爽） |
| `defaultTab` | string | 右侧默认激活页：`palette` / `checks` / `notes` / `files` |
| `showGuides` | boolean | 主轴头身比标尺开关（默认开启 `core5`；局部特写对比可设为 `false`，`board.py patch` 支持增量覆盖） |
| `uploadDir` | string | 可选拖图落盘相对目录（默认：项目存在 `design/` 时落入 `design/`；保留原目录未建 `design/` 的最小模式落入 `board/uploads/`） |
| `images` | array | `[{ "id": "src", "label": "原立绘", "path": "design/concept.jpg", "rail": true }]` — `rail: true`（默认）放入中央 `Z=0` 主轴区，后续补丁新图沿主轴横向往右排开；`rail: false` 放入自由区（装备/局部/风格参考）。`sha256` 与 `wx`/`wy`/`wDisp`/`hDisp`/`rot` 由脚本和前端自动维护（用于路径惰性自愈与排版保留） |
| `zones` | array | 可选纯画板自由区逻辑分区（默认空数组 `[]`）：`[{ "id": "z_gear", "title": "右臂机械参考", "wx": -40, "wy": -860, "wDisp": 420, "hDisp": 280 }]` — 不可嵌套、不可重叠、不改动磁盘文件；分区标题栏右侧 `🔗` 可直接把整组参考连线标到图中具体部位 |
| `cards` | array | 自由区 Markdown 便签与项目记忆卡片：`[{ "id": "spec", "title": "spec.md", "filePath": "design/spec.md" }, { "id": "checklist", "title": "checklist.md", "filePath": "design/checklist.md" }]`（填 `filePath` 时 `board.py` 每次加载自动读取最新磁盘 `.md` 并附 `baseSha256`；直连模式下用户在画板编辑后支持**失焦立即保存 + 每 30 秒自动尝试保存**，走 `POST /api/save-card` Copy-on-Write 原子写盘，遇外部磁盘修改返 `409` 并提示用户选择「重新加载磁盘版本 / 覆盖写入磁盘」）或直接写 `"markdown": "..."` 临时便签 |
| `links` | array | 跨元素关联连线：`[{ "from": { "kind": "zone", "id": "z_gear" }, "to": { "kind": "image", "id": "src", "x": 0.34, "y": 0.45 }, "label": "机械臂参考组" }]` — `kind` 支持 `"image" \| "card" \| "zone"`；指向图片时附归一化 `(x, y)` 精准锚点。用户在画板上可拖拽圆点重定位，点线后按 `Delete` 删除 |
| `swatches` | array | `[{ "group": "本体毛色", "label": "主橘毛", "imageId": "src", "x": 0.42, "y": 0.58, "hex": "auto" }]` — `x`/`y` 以图片左上角为 `(0, 0)`、右下角为 `(1, 1)`；`"auto"` 自动用 Canvas 实采 5×5 中值像素 |
| `swatchGroups` | array | 可选色卡分组顺序（前端新建/重命名分组后自动回写保留） |
| `checks` | array | **Agent → User 专属**，聚焦 3–6 条关键核对/自检项。凡涉及画面局部结构**务必附 `anchor: { "imageId": "src", "x": 0.30, "y": 0.22 }`**（未确认前在图上显示醒目黄点，悬停预览、点击就地确认/纠偏，确认后退场）；仅全局决策省略 `anchor`（由右上角「N 项待核对」统一承接）。带 `choices` 呈现选择卡，无 `choices` 呈现「准确 / 纠偏/补充」核对卡 |
| `annotations` | array | **User → Agent 专属**，Agent 始终留空或省略；仅由用户在画板中主动点标/框选提交 |

> **外部拖图落盘与去重**：用户拖入或粘贴图片时，前端先计算 `SHA-256` 调 `POST /api/check-hash` 比对全项目；项目内已有相同文件直接复用原路径，仅新文件才 `POST /api/upload` 落盘到 `uploadDir`（默认有 `design/` 时进 `design/`，最小模式进 `board/uploads/`）。
> **热重载与不强弹浏览器**：`board.py serve` 默认不传 `--open`，由 Agent 将 `http://127.0.0.1:<port>/` 输出到对话供用户自行点开；后续对 `board/workspace.json` 执行 `board.py patch` 后，运行中的服务会自动通过 `GET /api/version` 与 `GET /` 检测磁盘变化并提示页面刷新，无需重启进程。

---

## 二、首次建板示例（`board/workspace.json`）

```json
{
  "title": "角色 A · 3D 建模工作台",
  "stage": "立绘读图与核色",
  "defaultTab": "palette",
  "images": [
    { "id": "src", "label": "原立绘", "path": "design/concept.jpg", "rail": true }
  ],
  "swatches": [
    { "group": "本体毛色", "label": "主橘毛", "imageId": "src", "x": 0.48, "y": 0.62, "hex": "auto" },
    { "group": "本体毛色", "label": "奶白口吻", "imageId": "src", "x": 0.49, "y": 0.25, "hex": "auto" },
    { "group": "头发与瞳色", "label": "深绿发色", "imageId": "src", "x": 0.46, "y": 0.16, "hex": "auto" },
    { "group": "嵌合机械", "label": "发光绿核心", "imageId": "src", "x": 0.34, "y": 0.45, "hex": "auto" }
  ],
  "checks": [
    {
      "title": "目标 3D 风格、头身比与推进路线",
      "value": "默认按原画约 6 头身清线平涂工程视图；若后续生图在兽人/跨风格上易漂移，也可切「参考图解耦 + 3D 白模先行」",
      "choices": ["按原画约 6H 出工程三视图", "转 VRChat 萌系 4.5–5H", "直接先建 3D 白模再反哺参考图"],
      "selectedChoice": "按原画约 6H 出工程三视图",
      "status": "review"
    },
    {
      "title": "后脑发型结构",
      "value": "从原图读取为正后方单扎丸子头（如不对请点「纠偏/补充」）",
      "status": "review",
      "anchor": { "imageId": "src", "x": 0.49, "y": 0.16 }
    },
    {
      "title": "手脚计数与非对称左右",
      "value": "双手 4 指带掌垫、双脚 4 趾；机械义肢在角色右前臂，左耳佩羽饰",
      "status": "review",
      "anchor": { "imageId": "src", "x": 0.34, "y": 0.45 }
    },
    {
      "title": "生图执行方式",
      "choices": ["自动调当前环境生图（一步直出，每版停顿确认）", "只输出 Prompt 由我自己跑"],
      "selectedChoice": "自动调当前环境生图（一步直出，每版停顿确认）",
      "status": "review"
    }
  ]
}
```

---

## 三、增量补丁示例（`board.py patch board/workspace.json work/patch.json`）

后续产出三视图 v1、v2 或 3D 白模同机位渲染图时，**只写增量补丁**——不重复抄已有色卡与原立绘，`board.py patch` 会自动把新主轴图横向排在现有主轴图右侧、保留用户的色卡/分组/分区/连线、替换 `checks` 并清空上轮 `annotations`：

```json
{
  "stage": "三视图 v1 验收",
  "defaultTab": "checks",
  "images": [
    { "id": "v1", "label": "三视图 v1", "path": "design/turnaround_v1.png", "rail": true }
  ],
  "cards": [
    { "id": "spec", "title": "spec.md", "filePath": "design/spec.md" }
  ],
  "checks": [
    {
      "title": "侧视手部指节计数自检",
      "value": "Agent 自检发现侧视右手疑似多出 1 指，请确认是否需定向修正为 4 指",
      "status": "review",
      "anchor": { "imageId": "v1", "x": 0.50, "y": 0.56 }
    },
    {
      "title": "解剖左右与背视尾根",
      "value": "机械右臂在正/侧/背已核对一致；请确认背视腰包与尾环细节是否符合预期",
      "status": "review",
      "anchor": { "imageId": "v1", "x": 0.80, "y": 0.52 }
    }
  ]
}
```

> 若自由区有多张局部参考图（如某组武器/五官参考），也可在补丁中提供可选 `zones`（纯画板逻辑框）并通过 `links` 的 `from: { "kind": "zone", "id": "..." }` 一次性连线标注到目标部位；不需要时省略即可。
