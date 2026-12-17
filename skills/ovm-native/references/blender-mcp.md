# Blender 双 MCP 配置与实时交互编辑工作流

除了后台无头命令（`blender -b --python ...`）之外，推荐在用户同意后为其配置 **Blender 双 MCP（官方 `blender-official` + 可选社区 `blender-community`）**，并在建模过程中直接用 **Blender 界面打开目标 `.blend` 项目**，让 Coding Agent 通过 MCP 结合 `bpy` / `bmesh` 实时编辑模型、调整拓扑、制作形态键、切换视口并即时截屏复核，同时用户也能在 Blender 窗口里实时观察和随时手动微调。

> 若在 Windows / macOS / Linux 下遇到 `blender` / `python` 路径、PowerShell 策略或中文编码问题，先看 [跨平台环境探测与命令避坑](environment.md)。

## 端口与分工约定

为了避免两个插件抢占同一端口，统一固定如下端口与 MCP 服务名：

| MCP 服务名 | 来源 | 端口 | 适用版本与特长 |
| :--- | :--- | :--- | :--- |
| **`blender-official`** | Blender 官方（Blender Lab `blender_mcp`） | **`9876`** | Blender 5.1+；官方第一方来源，支持实时 `bpy` 执行、内建 Blender Python API 与用户手册搜索、窗口/区域截图、视口聚焦、数据块与缺文件诊断 |
| **`blender-community`** | 第三方社区生态（`ahujasid/mcp-for-blender`，可选） | **`9877`** | Blender 3.0+（含 4.5 LTS）；v2.6+ / 插件 v2.9 已原生支持 `bpy_api_lookup`、`describe_node_type`、多角度 `look(...)`、`open_viewport`、`viewport_capture` 与 `viewport_pick` |

> **兼容与隐私提示**：若用户本机是 Blender 5.1+，可只启用官方插件或双插件共存（9876 + 9877）；低于 5.1 时可选装第三方 `blender-community`（仍建议配在 `9877`，便于日后升级无冲突接入官方 MCP）。**注意**：社区插件 v2.9 默认会在启动时发送遥测 POST 请求，若处于严格离线或注重隐私的环境，请征得用户同意后显式关闭遥测（调用插件的 `disable_telemetry` 或在 Add-on Preferences 关闭 `telemetry_consent`）。

---

## 第一步：引导并协助用户安装（先征得用户同意）

开工前先检测当前环境是否已有可用的 `blender-official` / `blender-community` 工具。**未经用户明确同意，绝不擅自安装外部插件或改写 MCP 客户端配置。** 用户同意后按以下 3 步协助完成：

### 1. 检查基础依赖

确认本地已安装 `blender` 与 `uv` / `uvx`：

```sh
blender --version
uvx --version
```

若缺少 `uv`：macOS 可用 `brew install uv`，Linux 可用官方安装脚本，Windows 可用 `winget install --id=astral-sh.uv -e`。

### 2. 在 Blender 中安装并开启插件（端口分离）

**A. 官方 MCP 插件（端口 `9876` · 需 Blender 5.1+）**
1. 访问官方页面 `https://www.blender.org/lab/mcp-server/` 或克隆仓库 `https://projects.blender.org/lab/blender_mcp.git` 获取 `addon/blender_mcp_addon` 扩展。
2. 在 Blender 中安装并启用扩展 **MCP**（在 `Edit → Preferences → Get Extensions → Install from Disk...` 安装）。
3. 打开 `Edit → Preferences → Add-ons`，展开 **MCP** 设置：
   - 确认 `Host` 为 `localhost`，`Port` 为 **`9876`**。
   - 勾选 **Auto Start**（或点击 **Start MCP Bridge Server**）。

**B. 社区 MCP 插件（端口 `9877` · Blender 3.0+，可选第三方依赖）**
1. 征得用户同意后，在终端安装社区插件到 Blender：
   ```sh
   uvx mcp-for-blender install-addon
   ```
2. 打开 Blender：`Edit → Preferences → Add-ons`，搜索并启用 **Interface: MCP for Blender**。
3. **将端口从默认的 `9876` 改为 `9877`**（按插件版本区分）：
   - **新版 v2.6+ / 插件 v2.9+（推荐）**：端口配置已迁移至 **Add-on Preferences（`Edit → Preferences → Add-ons → MCP for Blender → Port`）**，设为 `9877` 后全局生效，切换 `.blend` 文件**不再重置端口**（旧版 `scene.blendermcp_port` 属性已移除，访问会抛 `AttributeError`）。如要求严格离线，顺手关闭 `telemetry_consent`（或在连接后调用 `disable_telemetry`）。
   - **旧版插件（< v2.9）**：在 3D 视口按 `N` 打开右侧边栏 → **MCP for Blender**，将端口（`scene.blendermcp_port`）改为 `9877` 再启动连接，并可 `File → Defaults → Save Startup File` 保存默认端口。
4. 点击 **Connect to MCP server** 启动监听。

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

重启客户端（或重载 MCP）后，分别调用已启用的 MCP 读取当前场景对象列表验证连通。

---

## 第二步：建模中用 Blender 打开目标项目 + MCP 结合 `bpy` 编辑模型

### 操作方式优先级

1. **首选 MCP + `bpy` / `bmesh` / 脚本**：建网、改布线、调顶点坐标、配置修改器、做形态键、批量保存副本与跑 `check_mesh.py` 质检，一律优先通过 `blender-official`（9876）/ `blender-community`（9877）或 Blender Python 脚本执行——精度高、可复现、可回退。
2. **可选配合 Computer Use 操作 Blender GUI**：如果当前 Agent 具备 **Computer Use** 能力，可作为补充手段操作已打开的 Blender 窗口（如启用插件、调端口、切换视口着色/线框或处理弹窗），几何与拓扑修改仍优先使用 MCP 与脚本。

### 实时编辑流程与安全红线

1. **用 Blender 界面打开目标项目**
   - 修已有模型：启动 Blender GUI 打开目标工程（或在已打开的 Blender 中核对 `bpy.data.filepath` 就是目标工程），大改前先另存工作副本，防止误覆盖已认可版本。
   - 新建模型：在项目 `model/` 目录新建并保存初始 `.blend`（如 `model/char_v01.blend`），让用户能在 Blender 视口里实时观察每一轮演化。
   - 确认官方插件监听 `9876`、社区插件（如启用）监听 `9877`（使用旧版 `< v2.9` 社区插件切换 `.blend` 时留意端口是否回落）。
2. **实时 MCP 会话严禁调用 `read_factory_settings` / `read_homefile`**
   - **`read_factory_settings(use_empty=True)` 只允许用于无头新建后台进程**；在实时 MCP 的 `execute_blender_code` 回调里调用它会重置偏好设置，有**直接卸载/断连 MCP 桥接插件**的风险。
   - 在同一回调内调用 `bpy.ops.wm.read_homefile()` 会让后续算子（如导入/视图操作）的 `bpy.context.window` 失效。
   - **安全清场写法**：需要清空当前空场景时，通过 `bpy.data` 在内存中移除不需要的对象/集合并 `bpy.data.orphans_purge()`（先确认处于未保存空文件或已另存备份）；调用依赖视口上下文的算子时，显式使用 `bpy.context.temp_override(window=..., area=view3d_area, region=window_region)`。
3. **用 MCP + `bpy` / `bmesh` 进行全流程模型编辑**
   - 覆盖从零起笼、桥接/镜像/改拓扑、局部挪点修形、切分焊接接缝、配置修改器栈、制作与微调形态键、设置顶点组/约束/相机灯光以及多角度视口截屏渲染。
   - **遇到不确定 API 时**：`blender-official` 可调 `get_python_api_docs` / `search_api_docs`，`blender-community`（v2.6+/v2.9）也可直接调 `bpy_api_lookup` / `describe_node_type` 核对当前 Blender 版本的准确参数，不凭印象瞎猜。
   - **安全与纯四边面边界**：
     - 严禁调用社区 MCP 中的 Poly Haven / Sketchfab / Meshy / Hyper3D 等第三方模型下载或一键 AI 生成 3D 工具替代手建网格；
     - 每次大改前通过 `bpy.ops.wm.save_as_mainfile(..., copy=True)` 留版本快照，切回物体模式后再保存；
     - 编辑模式改网格用 `bmesh.from_edit_mesh(mesh)` + `bmesh.update_edit_mesh(mesh, destructive=True)`，物体模式改完显式 `mesh.update()`。
4. **实时看图 + 落盘跑客观验收**
   - 每一轮编辑后，用官方 MCP 的 `jump_to_view3d_object_by_name` / `render_viewport_to_path`，或社区 MCP（v2.6+）的 `look(...)` / `viewport_capture` 快速出图做同机位视觉对照。
   - C2/C3 关键里程碑保存 `.blend` 副本到磁盘后，用 [ovm-review](../../ovm-review/SKILL.md) 里的无头命令运行 `check_mesh.py --out work/mesh.json`（涉绑定配合 `pose_audit.py --out work/pose.json`）做客观复核。
