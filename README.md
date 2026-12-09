# SWITCH MCQ 标注台

在同一网页切换查看 [SWITCH-full](https://huggingface.co/datasets/BAAI-Agents/SWITCH) 的 1,500 条公开 MCQ 与 [SWITCH-Basic v1 公开子集](https://huggingface.co/datasets/BAAI-Agents/SWITCH-Basic-v1-open) 的 1,105 条 MCQ。媒体由网站服务端从 Hugging Face 数据集读取；评分和备注保存在 Sites D1 数据库，不同数据集使用独立记录 ID。

## 在线入口

- [GitHub Pages 入口](https://wanyuezhang-ai.github.io/switch-mcq-site/)
- [实际运行的标注网页](https://switch-mcq-review-wanyue.poisedbead8.chatgpt.site/)

GitHub Pages 入口会跳转到实际运行的网页，以支持跨设备保存评分和备注。

## 权限设置

| 操作 | 权限 |
| --- | --- |
| 查看 MCQ、图像、视频、评分、备注及统计；筛选和导出 CSV | 任何持有链接的人，无需登录 |
| 修改评分和备注 | 网站所有者及 `2374927490@qq.com` 用户 |

获授权的编辑者在网页点击“获授权用户登录后编辑”，其他访客只能查看；保存接口在服务端核对登录身份。评分和备注对所有访客可见。

## 数据与功能

- SWITCH-full 的大类别使用原始字段 `task_family`，子类使用 `target_form`；SWITCH-Basic 的大类别是任务目录，子类是输入输出形式（如 `img2txt`）。
- SWITCH-Basic 的题目、选项和官方答案来自 19 个任务目录的 `vqa.json`。`data/basic.jsonl` 是公开标注的规范化快照；可运行 `node scripts/update-basic-data.mjs` 刷新。
- 官方 Ground Truth 取自 SWITCH 的 [恢复答案文件](https://huggingface.co/datasets/BAAI-Agents/SWITCH/tree/main/restored_answers/mcq_public_test_1500_20260829)，按 MCQ ID 对齐并显示单选或多选标签及对应选项。页面校验 1,500 条答案与选项一致；官方清单标记其中 186 条待复核。
- 评分范围 0–5（含边界值），支持小数；备注最多 2,000 字。分数变更或备注失焦时自动保存。
- 筛选统计基于当前数据集的筛选结果；导出 CSV 包含所选数据集的全部记录、官方答案、评分和备注。
- 并发编辑采用最后写入生效。

## 部署

构建：`bash scripts/build.sh`；验证：`node scripts/validate-artifact.mjs`。数据库迁移位于 `drizzle/0000_reviews.sql`。

在 Sites 中将 `EDITOR_USER_ID` 设为所有者的 ChatGPT Site 用户 ID、`EDITOR_EMAILS` 设为额外获授权编辑者的邮箱（多个用逗号分隔），并将两者标记为 secret。不要把这些环境变量的值提交到 GitHub。
