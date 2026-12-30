# 华东师范大学智慧教育产教基地 · 官方新闻稿写作 Skill

> 面向 **基地微信公众号** 与 **官方网站（`SmartEdu.ecnu.edu.cn`）** 的标准化、官方正式新闻通稿写作技能，支持 **WorkBuddy、Codex、Antigravity、豆包** 等主流 AI Agent 平台安装使用。

---

## 核心特性

1. **文风稳定、官方克制**：统一采用「单行短标题 + 标准导语 + 2–3 个小标题正文 + 深化型官方收尾」结构，杜绝空洞自夸与 AI 腔。
2. **领导职务零容错 + 我方重团队感**：
   - 外部来访领导姓名、单位、职务与礼宾排序严格核验，遇缺项或简称主动标注 `[待核实]`；
   - 我方陪同、接待、主讲人员默认不点名个人，统一使用「基地团队」「基地相关负责老师」等集体称谓。
3. **口径与简称精准**：
   - 基地全称仅在开头/结尾点明，中段一律简称为「基地」；
   - 准确体现隶属关系（隶属**华东师范大学教育学部**，行政由**华东师范大学科技处**指导管理，属地位于**上海市静安区彭浦镇上海多媒体谷**）。
4. **原创活动与方法论保护（「虚虚实实、点到为止」）**：
   - 只写活动理念、气象与成效，**绝不泄露可被同行抄袭的时间切片、任务书模板、控场边界等核心 SOP 配方**。
5. **多模态素材 + 全网背景检索 + 自动配图导出 Word**：
   - 支持直接读取活动文件夹（议程、纪要、对方新闻稿、现场照片）；
   - 自动联网检索连续性活动背景（如往年举办届次、历史到访记录）及合作高校/单位资料；
   - 自动识图匹配段落并调用 `scripts/export_docx.js` 导出图文并茂的 `.docx` 文档。

---

## 目录结构

```text
smartedu-press-release/
├── SKILL.md                         # 核心 Skill 指令（标准 Agent Skills 规范）
├── references/
│   └── leadership-and-facts.md      # 基地标准口径、隶属关系与高频领导职务参考库
├── scripts/
│   └── export_docx.js               # 图文新闻稿一键导出 Word (.docx) 脚本
├── package.json
└── README.md
```

---

## 各平台安装方法

### 1. Codex / WorkBuddy / Antigravity（支持本地 `skills` 目录的客户端）
将本仓库下载或克隆到对应客户端的全局 skills 目录即可自动生效：
- **Antigravity**：`~/.gemini/config/skills/smartedu-press-release/`
- **Codex**：`~/.codex/skills/smartedu-press-release/`（或工作区 `.agents/skills/smartedu-press-release/`）
- **WorkBuddy / 其他兼容 Agent Skills 规范的桌面端**：放入其对应的 `skills/` 目录或通过仓库 URL 导入。

若需使用一键导出 `.docx` 脚本，在 `smartedu-press-release` 目录下执行一次：
```bash
npm install
```

### 2. 豆包 / 网页端 AI 助手
直接下载本仓库中的 [`SKILL.md`](SKILL.md) 和 [`references/leadership-and-facts.md`](references/leadership-and-facts.md)，将其内容上传为「知识库 / 预设指令 / 自定义智能体提示词」即可使用。

---

## 快速使用示例

直接对 AI 发送：
> “帮我写一篇基地新闻稿：时间是 2026 年 12 月 10 日，广州市电化教育馆刘峰馆长、罗航副馆长带队……（附上议程/纪要/照片文件夹），并帮我自动配图导出 Word。”
