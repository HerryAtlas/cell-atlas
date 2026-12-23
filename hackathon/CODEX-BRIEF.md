# PAYATHON 2026 · Codex 交接简报

> 更新时间：2026-11-22  
> 项目目录：`D:\AI\cell-atlas`  
> Jarvis 目录：`D:\AI\jarvis`  
> 约束：不要占用 C 盘；不要修改生成物 `docs/`、`client.js` 的手写内容；先读 `AGENTS.md`。

---

## 1. 一句话产品

> **一个有记忆的细胞生物学 AI 家教：课程免费试学，Jarvis 根据当前课和错题给提示，9.9 元购买 AI 诊断报告，下一次课继续记得你。**

不是通用聊天机器人，也不是用 AI 取代课程。

课程完成由确定性课程引擎判定；Jarvis 只负责讲解、追问、提示和生成报告，不判分、不改成绩。

---

## 2. 已有什么

### Cell Atlas

- 16 章 / 44 节教材内容已存在
- 2 节完整互动课：
  - 跨膜运输：通道与泵
  - 膜的流动性 / FRAP
- 14 个可探索 3D 模型
- 独立站 + DSH 插件
- 已有真实浏览器演示素材
- 当前没有：支付、账号、权益、Jarvis 接入

### Jarvis

- 本机版本：`1.1.11`
- 最近回归：95 项全部通过
- 已实测：
  - 网页对话
  - 联网搜索（真实返回 5 条结果）
  - 写代码 / 检查语法 / 确认执行
  - 报错后自动修复（每轮最多两次）
  - 脚本改动后重新运行
  - 定时提醒
- 已修：
  - 误杀其他 Python 进程
  - 网页接口令牌、Host、Origin、请求格式
  - 密钥使用 Windows DPAPI
  - 搜索 20 秒总截止、响应大小限制
- 仍有高风险：
  - 计划审批没有绑定计划 ID
  - 更新包没有签名校验，失败不回滚
  - 确认执行后的 Python/命令仍拥有当前 Windows 用户权限
  - 文件工具按字符串判断目录，未校验 symlink / junction 的真实路径
- 中风险：
  - 搜索正文抓取未显式限制本机、内网和重定向目标
  - 对话日志明文；用户画像/长期记忆会随请求发给 DeepSeek
  - 提醒只对连续且完全相同的文字去重，换一种说法会重复

### 结论

Jarvis 已经“能用”，但还不能“公开用”。

**不能把当前完整 Jarvis 直接暴露到公网。**

---

## 3. 黑客松约束

- 报名：已完成
- 作品提交截止：2026-12-01
- 线下决赛：2026-12-26
- 推荐赛道：**应用 + Vibe Pay**
- 评审重点：产品完整度、技术实现、商业化、真实用户付费
- 当前最大缺口：**支付闭环、Cell Atlas ↔ Jarvis 接入、真实订单**

### 建议 SKU

只做一个：

> **9.9 元：AI 学习诊断报告**

不要同时做订阅、班级版、Token 包。

---

## 4. 演示形态决策

### 推荐：公网 Tutor-only + 本机代码执行录屏

- 公网只开放**只读 AI 家教**
- 禁止代码执行、文件读写、命令工具、自动更新、定时任务
- 代码执行/自动修复作为**本地录屏素材**，不作为公网入口
- 这样风险最低，也符合“AI 家教”的叙事

### 不推荐

- 把完整 Jarvis 暴露公网
- 让评委在公网点击代码执行
- 赛前接腾讯记忆
- 赛前补 42 节互动课

---

## 5. 目标架构

```text
Cell Atlas 静态课程
   │
   │ 当前课 / 步骤 / 上次错题 / 实验记录
   ▼
/api/tutor  （新增，Node 服务端或 serverless）
   │  auth + rate limit + 只读上下文
   ▼
Jarvis Tutor-only  （仅对话/搜索/课程上下文）
   │
   ├── DeepSeek
   └── 课程状态

支付：
Cell Atlas
   │
   ▼
POST /api/orders  ──► 支付宝 AI 付 / Vibe Pay
   │
   ▼
POST /api/payment/notify  ──► orders / entitlements
```

### 最小数据表

- `users`
- `orders`
- `entitlements`
- `tutor_sessions`
- `payment_events`（幂等）

### 支付要求

- 订单 ID
- 支付回调验签
- 重复回调不重复发货
- 支付成功自动开通权益
- 退款/查询
- 前端不保存密钥

---

## 6. Jarvis Tutor-only 要求

新增运行档：

```text
JARVIS_MODE=tutor
```

只允许：

- 对话
- 联网搜索（限制内网/本机/危险重定向）
- 读取课程上下文
- 可选长期记忆（默认关闭）

禁止：

- Python / 命令执行
- 文件读写
- 自动更新
- 定时任务
- 计划审批

### Tutor 输出协议

```json
{
  "hint": "一句提示",
  "question": "一个追问",
  "memory": ["学生把 ATP 结合和磷酸化混淆了"],
  "sources": []
}
```

约束：

- 不直接给最终答案
- 不判断课程是否完成
- 不修改成绩
- 失败时课程继续可用
- 2–3 秒内返回
- 记录最小上下文，不存完整对话

---

## 7. 9 天计划

| 日期 | 目标 |
|---|---|
| 11/22–11/23 | 冻结 Jarvis 1.1.11；加 Tutor-only；关闭执行/文件/更新/提醒 |
| 11/23–11/24 | Cell Atlas 增加 `/api/tutor`；跑通“课中提示” |
| 11/24–11/26 | 订单、权益、mock 支付、9.9 SKU |
| 11/26–11/27 | 接真实支付宝；3 分钟演示路径 |
| 11/28–11/29 | 30 个种子用户；10 个真实订单 |
| 11/30 | 3 分钟视频、Pitch、彩排、提交 |
| 12/01 | 截止 |

### 9 天内不修

- 更新包签名/回滚（直接禁用更新器）
- 完整代码沙箱
- 提醒去重
- 日志加密
- 腾讯记忆
- 42 节课程
- HarmonyOS 签名/上架

### 如果现场要演示代码执行

只修两项，约 2 天：

1. 计划卡片绑定 `plan_id`，确认接口只接受该 ID
2. 文件路径 `realpath` 后再判断 workspace，拒绝 symlink / junction 逃逸

否则公网模式不要开放代码执行。

---

## 8. Codex 的第一个任务

**先不要改课程引擎，不要扩课程。**

第一步只做：

1. 在 Jarvis 增加 `tutor` 模式，禁用代码/文件/更新/提醒
2. 在 Cell Atlas 增加 `/api/tutor` 适配层
3. 用一条真实课程上下文跑通：

> 学生在跨膜运输“认识结构”步骤连续答错 →
> Jarvis 返回一句提示 + 一个追问 →
> 课程继续，不由 Jarvis 判分

验收：

- 浏览器无控制台错误
- 不暴露 Jarvis 代码执行端口
- 不把 API Key 写进前端
- 无 C 盘写入
- 原有 95 项回归不退化

---

## 9. 需要确认

1. 报名最终选的是哪个赛道？
2. 支付宝 AI 付：已有商户号 / 只有沙箱 / 还没申请？
3. 公网 Demo 有没有可用的 HTTPS 域名和部署位置？
4. 团队几个人，谁负责后端/支付？
5. 现场演示用公网 Tutor-only，还是本机完整 Jarvis？

---

## 10. 证据索引

- Jarvis 启动实测：`C:/Users/len/Documents/Codex/2026-11-16/https-chatgpt-com-s-cx-6afaefa0a4dc8191b4da590fcbcb47d0/outputs/启动实测结果.md`
- 完整编程流程：`C:/Users/len/Documents/Codex/2026-11-16/https-chatgpt-com-s-cx-6afaefa0a4dc8191b4da590fcbcb47d0/outputs/完整编程流程验收.md`
- 重启接续：`C:/Users/len/Documents/Codex/2026-11-16/https-chatgpt-com-s-cx-6afaefa0a4dc8191b4da590fcbcb47d0/outputs/reboot-live-evidence.json`
- 语法重复运行：`C:/Users/len/Documents/Codex/2026-11-16/https-chatgpt-com-s-cx-6afaefa0a4dc8191b4da590fcbcb47d0/outputs/syntax-repeat-final.json`
- 定时提醒首屏：`C:/Users/len/Documents/Codex/2026-11-16/https-chatgpt-com-s-cx-6afaefa0a4dc8191b4da590fcbcb47d0/outputs/jarvis-no-restart-verified-open.jpg`
- 定时提醒检查：`C:/Users/len/Documents/Codex/2026-11-16/https-chatgpt-com-s-cx-6afaefa0a4dc8191b4da590fcbcb47d0/outputs/jarvis-no-restart-verified-tick.jpg`
- 安全修复：`C:/Users/len/Documents/Codex/2026-11-16/https-chatgpt-com-s-cx-6afaefa0a4dc8191b4da590fcbcb47d0/outputs/修复结果.md`
- Jarvis 说明：`D:/AI/jarvis/README.md`
- Jarvis 安全：`D:/AI/jarvis/SECURITY.md`
- 审批卡片：`D:/AI/jarvis/web/index.html:338`
- 确认接口：`D:/AI/jarvis/brain.py:2265`
- 更新入口：`D:/AI/jarvis/brain.py:1567`
- 覆盖逻辑：`D:/AI/jarvis/updater.py:29`
- 脚本执行：`D:/AI/jarvis/brain.py:1051`
- 文件路径检查：`D:/AI/jarvis/brain.py:1321`
- 搜索抓取：`D:/AI/jarvis/demo_agents.py:58`
- 提醒入队：`D:/AI/jarvis/brain.py:835`

---

## 11. 给 Codex 的硬约束

- 不要读取/输出任何密钥
- 不要把 Jarvis 代码执行暴露公网
- 不要改 `docs/`、`client.js` 的手写内容；改源文件后构建
- 不要重构课程引擎；只加适配层
- 所有构建/依赖/临时文件放 D 盘
- 每次改动必须跑：
  - `node build.mjs`
  - `node build-demo.mjs`
  - 原有测试
- 任何支付回调必须幂等
- 任何 AI 输出都不能改变课程完成状态
