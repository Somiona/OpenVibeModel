# Blender 双 MCP 配置与实时交互编辑工作流

除了后台无头命令（`blender -b --python ...`）之外，推荐在用户同意后为其配置 **Blender 双 MCP（官方 `blender-official` + 社区 `blender-community`）**，并在建模过程中直接用 **Blender 界面打开目标 `.blend` 项目**，让 Coding Agent 通过 MCP 结合 `bpy` / `bmesh` 实时编辑模型、调整拓扑、制作形态键、切换视口并即时截屏复核，同时用户也能在 Blender 窗口里实时观察和随时手动微调。

## 端口与分工约定

为了避免两个插件抢占同一端口，统一固定如下端口与 MCP 服务名：

| MCP 服务名 | 来源 | 端口 | 适用版本与特长 |
| :--- | :--- | :--- | :--- |
| **`blender-official`** | Blender 官方（Blender Lab `blender_mcp`） | **`9876`** | Blender 5.1+；实时 `bpy` 执行、内建 Blender Python API 与用户手册搜索、窗口/区域截图、视口聚焦、数据块与缺文件诊断 |
| **`blender-community`** | 社区生态（`ahujasid/mcp-for-blender`） | **`9877`** | Blender 3.0+；兼容旧版 Blender、提供社区常用场景/视口交互工具，作为官方 MCP 的补充与备选 |

> **兼容提示**：若用户本机是 Blender 5.1+，建议两个插件共存（9876 + 9877）；若低于 5.1，可先只启用 `blender-community`（仍建议配在 `9877`，便于日后升级 Blender 后无缝接入 `blender-official`）。

---

## 第一步：引导并协助用户安装（先征得用户同意）

开工前先检测当前环境是否已有可用的 `blender-official` / `blender-community` 工具。若未配置且用户希望实时交互建模，按以下 3 步协助完成：

### 1. 检查基础依赖

确认本地已安装 `blender` 与 `uv` / `uvx`：

```sh
blender --version
uvx --version
```

若缺少 `uv`：macOS 可用 `brew install uv`，Linux 可用官方脚本安装，Windows 可用 `winget install --id=astral-sh.uv -e`。

### 2. 在 Blender 中安装并开启两个插件（端口分离）

**A. 官方 MCP 插件（端口 `9876` · 需 Blender 5.1+）**
1. 访问官方页面 `https://www.blender.org/lab/mcp-server/` 或克隆仓库 `https://projects.blender.org/lab/blender_mcp.git` 获取 `addon/blender_mcp_addon` 扩展。
2. 在 Blender 中安装并启用扩展 **MCP**（可直接拖放官方扩展安装链接两次，或在 `Edit → Preferences → Get Extensions → Install from Disk...` 安装）。
3. 打开 `Edit → Preferences → Add-ons`，展开 **MCP** 设置：
   - 确认 `Host` 为 `localhost`，`Port` 为 **`9876`**。
   - 勾选 **Auto Start**（或点击 **Start MCP Bridge Server**）。

**B. 社区 MCP 插件（端口 `9877` · Blender 3.0+）**
1. 在终端一键注入社区插件到 Blender：
   ```sh
   uvx mcp-for-blender install-addon
   ```
2. 打开 Blender：`Edit → Preferences → Add-ons`，搜索并启用 **Interface: MCP for Blender**。
3. 在 3D 视口按 `N` 打开右侧边栏 → 切到 **MCP for Blender** 标签页：
   - **先将端口（Port / `scene.blendermcp_port`）从默认的 `9876` 改为 `9877`**，避免和官方 MCP 冲突。
   - 点击 **Connect to MCP server** 启动监听（若此前曾自动连到 9876，先点 Disconnect，改为 `9877` 再启动，或顺手 `File → Defaults → Save Startup File` 保存默认端口）。

### 3. 配置 Coding Agent 的 MCP 客户端

根据用户使用的客户端写入对应配置（修改配置文件前先告知用户并备份原文件）：

**通用 JSON（Cursor / Antigravity / Claude Desktop / Windsurf 等）：**

```json
{
  "mcpServers": {
    "blender-official": {
      "command": "uvx",
      "args": [
        "--from",
        "git+https://projects.blender.org/lab/blender_mcp.git#subdirectory=mcp",
        "blender-mcp"
      ],
      "env": {
        "BLENDER_MCP_HOST": "localhost",
        "BLENDER_MCP_PORT": "9876"
      }
    },
    "blender-community": {
      "command": "uvx",
      "args": [
        "mcp-for-blender",
        "--port",
        "9877"
      ],
      "env": {
        "BLENDER_HOST": "localhost",
        "BLENDER_PORT": "9877"
      }
    }
  }
}
```

**Claude Code CLI：**

```sh
claude mcp add blender-official \
  -e BLENDER_MCP_HOST=localhost \
  -e BLENDER_MCP_PORT=9876 \
  -- uvx --from "git+https://projects.blender.org/lab/blender_mcp.git#subdirectory=mcp" blender-mcp

claude mcp add blender-community \
  -e BLENDER_HOST=localhost \
  -e BLENDER_PORT=9877 \
  -- uvx mcp-for-blender --port 9877
```

**Codex（`~/.codex/config.toml`）：**

```toml
[mcp_servers.blender-official]
command = "uvx"
args = ["--from", "git+https://projects.blender.org/lab/blender_mcp.git#subdirectory=mcp", "blender-mcp"]
env = { BLENDER_MCP_HOST = "localhost", BLENDER_MCP_PORT = "9876" }

[mcp_servers.blender-community]
command = "uvx"
args = ["mcp-for-blender", "--port", "9877"]
env = { BLENDER_HOST = "localhost", BLENDER_PORT = "9877" }
```

重启客户端（或重载 MCP）后，分别调用 `blender-official` 和 `blender-community` 读取当前场景对象列表验证双通道连通。

---

## 第二步：建模中用 Blender 打开目标项目 + MCP 结合 `bpy` 编辑模型

### 操作方式优先级

1. **首选 MCP + `bpy` / `bmesh` / 脚本**：建网、改布线、调顶点坐标、配置修改器、做形态键、批量保存副本与跑 `check_mesh.py` 质检，一律优先通过 `blender-official`（9876）/ `blender-community`（9877）或 Blender Python 脚本执行——精度高、可复现、可回退。
2. **可选配合 Computer Use 操作 Blender GUI**：如果当前 Agent 具备 **Computer Use**（桌面/窗口 GUI 控制）能力，可作为补充手段操作已打开的 Blender 窗口，例如：
   - 协助在 `Edit → Preferences → Add-ons` 中启用插件、把社区 MCP 端口改为 `9877` 并点击启动服务；
   - 在 3D 视口中切换着色/线框/透视显示、旋转角度实时观察模型、或处理只能通过界面交互完成的弹窗与操作；
   - 遇到可通过 MCP/`bpy` 或脚本精确完成的几何编辑时，仍优先回到 MCP 与脚本。

1. **用 Blender 界面打开目标项目**
   - 修已有模型：启动 Blender GUI 打开目标工程（例如 `blender path/to/target.blend &`），或在已打开的 Blender 中确认当前文件路径就是目标工程（可先另存一个工作副本，防止误覆盖已认可版本）。
   - 新建模型：在用户指定项目目录新建并保存初始 `.blend`（如 `character_v01.blend`），让用户能在 Blender 视口里实时看到每一轮模型演化。
   - 确认官方插件正在监听 `9876`、社区插件（如启用）正在监听 `9877`；如果刚切换 `.blend` 导致社区插件端口回落成 `9876`，先在 Blender 中将 `scene.blendermcp_port` 切回 `9877` 再重启连接。
2. **用 MCP + `bpy` / `bmesh` 进行全流程模型编辑**
   - **不只是铺线和布线**：可通过 MCP 的代码执行工具（优先用 `blender-official` 的 `execute_blender_code`，兼容 `blender-community`）结合 `bpy`、`bmesh`、`mathutils` 以及本仓库的 `cage.py`，完成各类建模与编辑任务——包括从零建点边面起笼、桥接/镜像/改拓扑、局部挪点修形、切分与焊接接缝、调整修改器栈（Mirror / Subdivision / Solidify 等）、创建与微调形态键（Shape Keys）和表情中间态、设置顶点组/约束/相机灯光、以及多角度视口截屏与快速渲染。
   - **写 `bpy` 遇到不确定 API 时**：直接调用 `blender-official` 内建的 `get_python_api_docs` / `search_api_docs` 核对当前 Blender 版本的准确 API，不要凭印象瞎猜已废弃参数。
   - **编辑模型时的安全边界**：
     - 保持纯原生四边面建模纪律——**不要**调用社区 MCP 中的 Poly Haven / Sketchfab / Meshy / Hyper3D 等第三方模型下载或一键 AI 生成 3D 工具替代手建网格；
     - 每次大改前通过 `bpy.ops.wm.save_as_mainfile(..., copy=True)` 留一份版本快照，并确保切换物体模式后再保存；
     - 在编辑模式修改网格时，用 `bmesh.from_edit_mesh(mesh)` + `bmesh.update_edit_mesh(mesh, destructive=True)`，或在物体模式操作后显式 `mesh.update()`，避免索引失效或状态不同步。
3. **实时看图 + 落盘跑客观验收**
   - 每一轮编辑后，用 `blender-official` 的 `jump_to_view3d_object_by_name`、`render_viewport_to_path` 或窗口/区域截图工具快速出图，与参考图做同机位视觉对照。
   - 关键里程碑保存 `.blend` 副本到磁盘后，依然用 [ovm-review](../../ovm-review/SKILL.md) 里的无头命令运行 `check_mesh.py` 做客观、可复现的拓扑体检，确认底笼与求值结果一致。
