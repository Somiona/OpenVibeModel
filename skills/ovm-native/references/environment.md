# 跨平台环境探测与命令避坑（Windows / macOS / Linux）

仅在首次开工、`blender` / `python` 命令找不到、或 Windows 终端遇到编码/策略报错时按需阅读本文件。双 MCP 安装与实时编辑安全红线见 [Blender 双 MCP 指南](blender-mcp.md)。

## 1. 先查 Blender 与 Python 解释器

| 平台 | Blender 常见路径（不在 `PATH` 时） | Python 3.9+ 调用建议 | 编码与路径提示 |
| :--- | :--- | :--- | :--- |
| **Windows（PowerShell 5.1 / 7 / cmd）** | `C:\Program Files\Blender Foundation\Blender *\blender.exe`（可按版本降序取最新） | 优先依次探测 **`py -3`** → **`python`**，避开默认触发微软商店的 `WindowsApps\python3.exe` 别名 | 执行前设 `PYTHONUTF8=1`（PowerShell：`$env:PYTHONUTF8=1`），含空格/中文路径务必加双引号 |
| **macOS** | `which blender` 或 `/Applications/Blender.app/Contents/MacOS/Blender` | `python3` | 默认 UTF-8 |
| **Linux** | `which blender`、`/usr/bin/blender`、Snap 或 Flatpak 入口 | `python3` | 默认 UTF-8 |

- **Windows PowerShell 5.1 安装技能**：默认 `Restricted` 策略会拦截裸 `npx`（`npx.ps1`），改用 **`npx.cmd skills add Somiona/OpenVibeModel`** 即可正常执行。

## 2. Shell 免疫工作法（治本，胜过在终端里切来切去）

不同系统的默认 Shell（PowerShell 5.1 / PowerShell 7 `pwsh` / `cmd` / `zsh` / `bash` / Git Bash）在续行符、引号转义和默认编码上差异很大。遵循两条习惯即可**完全免疫 Shell 差异**：

1. **复杂代码写进 `work/*.py` 再执行**：不要在命令行里硬拼多行 `--python-expr` 或嵌套引号，直接写脚本文件到项目 `work/` 目录，再传 `--python work/<script>.py`。
2. **检查结果一律 `--out work/*.json` 落盘再读**：运行 `check_mesh.py`、`pose_audit.py`、`rear_profile.py` 时统一传 `--out work/<report>.json`，不要依赖 Shell 重定向或管道解析 `stdout`（避免 Blender 启动横幅、插件日志和 PowerShell 5.1 默认非 UTF-8 重定向污染 JSON）。

## 3. Windows Shell 感知边界（不要从 PowerShell 套娃调 Git Bash）

- **PowerShell 7（`pwsh`）**：若当前处于旧版 PowerShell 5.1 且本机已装 `pwsh`，可在需要完整 UTF-8 交互时优先选用 `pwsh`；否则保持当前 Shell 并设 `$env:PYTHONUTF8=1` 即可。
- **Git Bash / MinGW**：**不要**让 Agent 主动从 PowerShell 里嵌套调用 `bash.exe -c "..."`（极易引入双层引号转义与 MSYS2 路径转换问题）。只有当 Agent 自身**已经运行在 Git Bash 环境下**时，注意给 `blender.exe` 传标准 Windows/相对路径，并在参数含斜杠被错误改写时设置 `MSYS_NO_PATHCONV=1`。
