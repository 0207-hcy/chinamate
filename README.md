# 华伴 ChinaMate

ChinaMate helps international students plan their first steps in China, starting 30 days before arrival.

华伴帮助即将来中国的国际学生安排抵达前 30 天的准备工作。学生填写已知信息，首页就能告诉他们今天先做哪件事、为什么要做，以及办完以后还有哪些安排。

例如，Alex 已经收到录取通知，但还没订机票。他可以先核对报到材料、检查护照。等到航班和住宿信息明确后，再安排从机场到住处的交通。日期还没定时，首页保留可以推进的任务，暂不显示倒计时。

![华伴首页、任务、探索、我的四个主页面设计](design/chinamate-glass/overview.png)

展板包含 15 个业务画面和 7 张补充场景图。下方路径展示设计阶段的预期交互。

## 工程实现与本地体验

团队主分支包含华伴 v1.1 的网页应用、API 服务和任务规则引擎。华为 ICT 参赛版单独保存在[团队参赛分支](https://github.com/ccccongggg/chinamate/tree/ict/2026-huawei-submit)。

[网页应用](apps/web) · [API 服务](apps/api) · [共享模块](packages) · [技术说明](README.engineering.md)

工程代码由技术团队提供，取自 [ccccongggg/chinamate · 4bb76e3](https://github.com/ccccongggg/chinamate/tree/4bb76e3f195338725807304ced0d9423fe6808b3)。此处保留了原有产品文档与设计稿，工程配置中的个人路径和账号信息已改为示例或环境变量。

安装依赖后用演示数据查看来华任务计划、任务详情和助手页面，无需配置数据库。

```sh
pnpm install
pnpm demo
```


## 在本地查看视觉稿

1. 在 GitHub 仓库首页选择 **Code → Download ZIP**，完整解压，保留原目录结构。
2. 用浏览器打开 [design/chinamate-glass/index.html](design/chinamate-glass/index.html)，点击「查看单页」放大画面。浏览展板无需安装依赖。

## 从哪一页开始看

| 用户想做什么 | 按顺序查看对应画面 |
| --- | --- |
| 第一次做计划 | [首次首页](design/chinamate-glass/screens/17-welcome.png) → [语言](design/chinamate-glass/screens/02-language.png) → [个人情况](design/chinamate-glass/screens/03-origin.png) → [目的地与日期](design/chinamate-glass/screens/04-arrival.png) → [今天的下一步](design/chinamate-glass/screens/01-home.png) |
| 核对入学要求 | [任务列表](design/chinamate-glass/screens/05-tasks.png) → [步骤与材料](design/chinamate-glass/screens/06-task-detail.png) → [办理方式预览](design/chinamate-glass/screens/18-handoff.png) → [本人确认完成](design/chinamate-glass/screens/21-complete.png) |
| 有一步看不懂 | [任务详情](design/chinamate-glass/screens/06-task-detail.png) → [唤醒华伴](design/chinamate-glass/screens/07-assistant.png) → [查看依据](design/chinamate-glass/screens/14-evidence.png) → 回到刚才的步骤 |
| 看不懂餐馆菜单 | [探索中国](design/chinamate-glass/screens/12-explore.png) → [看图选餐](design/chinamate-glass/screens/13-food.png) → [学一句中文](design/chinamate-glass/screens/15-chinese.png) → [把沟通卡给店员看](design/chinamate-glass/screens/20-communication.png) |
| 准备出行 | [手选城市和目的地](design/chinamate-glass/screens/16-travel.png) → 查看目的地卡，练习问路 |
| 修改行程和提醒 | [我的](design/chinamate-glass/screens/08-me.png) → [更新资料](design/chinamate-glass/screens/09-profile.png) → [设置提醒偏好](design/chinamate-glass/screens/10-settings.png) → [查看通知](design/chinamate-glass/screens/11-notifications.png) |
| 遇到信息缺口或断网 | [待确认](design/chinamate-glass/screens/19-needs-confirmation.png)引导补资料或核对来源。[建档断网](design/chinamate-glass/screens/22-offline.png)保留输入，支持重试。 |

## 从早期方案到页面冻结 v0.4

PRD V1.0 记录早期产品方向和任务设计。后续确认的页面范围和业务流程以 [页面冻结与详细用户路径 v0.4](docs/02-page-freeze.md) 为准。

首版面向手机浏览器，默认显示英文，可切换中文。底部导航固定为 **首页、任务、探索、我的**。右下角的绿色星芒按钮独立唤醒 AI 助手，保留任务步骤或文章上下文。用户返回时，应回到原页面和原来的阅读位置。

| 早期设想 | 本轮设计约定 |
| --- | --- |
| 主动制定来华准备计划 | 三步建档后按适用条件推荐下一步。学校或日期暂缺时，先做能确定的事。 |
| 每个任务都能带用户去办理 | 点卡片看步骤，点「去办理」看机构、条件和交接预览。预览保留原状态，用户确认完成后再更新进度。 |
| 探索中国提供文化内容 | 将内容放进点餐、中文沟通和出行场景。中文课提供汉字、拼音和释义，有已校对的本地音频时才开放播放。 |
| 主动提醒并提供智能问答 | 站内通知跟随任务状态更新。问答采用标明示例的预置内容，资料不足时说明还缺什么。 |

外部网页及 App 跳转、真实模型与联网检索、定位导航、在线语音与翻译、系统推送、云同步等入口统一标注 **未来实现功能 / Planned**。首版设计保留用途说明和站内替代操作。

## 11 个任务模板如何生成个人计划

规则判断适用性、前置条件和优先级，助手解释原因和步骤。每位学生看到的任务数量取决于个人情况。

| 任务 | 何时推进 |
| --- | --- |
| T01 入学要求、T02 护照有效性 | 有学校信息时核对入学安排。学校未定时也可以先检查护照。 |
| T03 签证与入境、T04 申请材料、T05 办理进度 | 先核对适用要求与依据，再整理材料和跟进申请。缺少适用的官方来源或核验记录时，保持待确认。 |
| T06 住宿、T07 航班、T08 抵达交通 | 住宿和航班可并行准备，等抵达地点和目的地明确后再规划交通。 |
| T09 通信、T10 支付、T11 出发检查 | 提前准备通信和支付方式，临行前汇总个人适用事项，由用户确认最终检查结果。 |

核心指标是**有效任务完成数**。例如有 9 项适用任务，其中完成 3 项，另有 2 项待确认，首页应显示「已完成 3/9，待确认 2 项」。打开办理预览、提问或勾选单个步骤都不增加完成数。用户确认完成后，首页、任务列表和我的同步更新，相关后续提醒取消。

## 团队交付索引

- [产品需求文档 V1.0（Word）](docs/华伴_ChinaMate_PRD_V1.0.docx) 记录早期用户定位、任务模板和规则。
- [页面冻结与详细用户路径 v0.4](docs/02-page-freeze.md) 定义页面入口、出口、操作与异常恢复。
- [页面视觉稿](design/chinamate-glass/README.md) 说明展板、单页图片和示例素材的使用方式。[视觉稿 V1（Word）](design/华伴%20ChinaMate%20页面视觉稿%20V1.docx) 按编号展示 22 个画面。
- [技术交付解析 V1](docs/03-技术交付解析.md) · [Word 版](docs/华伴%20ChinaMate%20技术交付解析%20V1.docx) 第 5 节说明任务状态与统计，第 8 节列出视觉稿需补齐的内容，第 11 节提供 30 项验收用例。验收结果以实际运行记录为准。
