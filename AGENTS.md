# AGENTS.md

This is the standalone personal website repository (`jacory-space`).

Follow the global workflow and Git skills (`dev-main`, `discuss`, `git-rule`) together with the local frontend skill in `.agents/skills/frontend-rule/SKILL.md`; project rules here take precedence.

## Repository

- `jacory-space-frontend/`: Vite + Vue 3 + Tailwind CSS personal website (`src/views/`, `src/router/`).
- `scripts/dev.sh`: local frontend development script.
- Media Parser is introduced on the website, while the actual desktop software and Python media core live in a separate `media-parser` repository.
- Unless the user explicitly requests otherwise, keep the Personal Operating System visual style.
- Follow `.agents/skills/frontend-rule/SKILL.md` for UI styling, typography, and icons (do not use emoji as UI icons; use SVG components or an icon library such as `lucide-vue-next`).
- Website pages, navigation, tool introductions, and public copy must keep three locales in sync: `zh-CN`, `en-US`, and `ja-JP`.

## Commands

在本仓库根目录执行：

```bash
bash scripts/dev.sh start [jacory-space-frontend]
bash scripts/dev.sh stop [jacory-space-frontend]
bash scripts/dev.sh restart [jacory-space-frontend]
bash scripts/dev.sh status [jacory-space-frontend]
bash scripts/dev.sh logs [jacory-space-frontend]
bash scripts/dev.sh list
bash scripts/dev.sh build
bash scripts/dev.sh --help
```

- 前端默认端口 `3001`；启动新服务前先运行 `bash scripts/dev.sh status`，避免抢占用户已手动启动的端口。
- 方括号表示可选参数，不要把方括号输入终端。未指定服务时操作本项目全部服务。
- `build` 在前端目录执行原有 `npm run build`，不启动开发服务；不自动安装依赖。
- 脚本修改后执行 `bash -n scripts/dev.sh`，核验 list、status、logs、帮助和无效参数；不为命令解析验证而重启用户正在使用的服务。
- 前端代码的构建验证为 `cd jacory-space-frontend && npm run build`；修改后检查 IDE diagnostics / linter。
- 统一约定：正式动作使用 `start / stop / restart / status / logs / list`，`ls` 仅作 `list` 的别名。`-h`、`--help`（包括动作后的帮助）只展示帮助，不启停服务；参数错误返回 2，查询到未运行状态仍返回 0。未知动作、未知目标、多余参数必须在操作前拒绝。旧的省略动作写法暂时兼容并输出迁移提示，帮助和示例只推荐正式写法。

## Git

- 本目录是独立仓库，遵循全局 `git-rule`；以下口令发给 Agent，不在终端运行：
  - `site push`：验证、提交已确认任务的改动并推送任务分支；不创建 PR、不合并。
  - `site pr`：验证、提交、推送，创建或更新对应 PR，返回链接后停止；不合并、不切回 `main`。
  - `site merge`：验证、提交、推送，创建或复用对应 PR，squash merge 后切回 `main`，执行 `git pull origin main`。
- 一条口令包含所需前置步骤，无须依次发送 push、pr、merge。完整 merge 口令已授权合并，不在正常流程末尾重复询问；push 和 pr 不授权合并。
- 执行 `site merge` 前，评估网站阶段版本是否需要变更：本站使用 Personal OS 阶段版本（如 `v.01`），而非 SemVer。仅当整体视觉体系、信息架构或公开定位进入新阶段时升级，普通文章、文案、小组件或 bug 修复不升级；若需升级，在提交合并前同步更新可见阶段版本与相关文档。
- 只处理已确认任务或用户指定范围，保留其他任务的工作区及暂存改动；提交前检查 `git status`，确保不提交 `.dev/`、环境变量文件、本地运行数据或个人文档。
- 验证或后续步骤失败未解决前，不进入下一阶段；没有新改动不创建空提交。复用 PR 前核对仓库、源分支、目标分支；恢复流程时检查现状，避免重复提交或重复 PR。
- 批准修改文件不等于授权上传；版本字符串与 Git tag 分开管理，日常 `site merge` 不打 tag。
