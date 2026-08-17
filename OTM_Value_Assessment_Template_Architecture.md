# 标准 OTM Value Assessment 模板架构

## 1. 模板不是一份文件，而是一套可复用的 Case Kit

标准化的目标不是让每个客户案例看起来一样，而是让团队在每个案例中都能用相同的逻辑回答四个问题：**客户是否适配；价值来自哪里；结论依赖什么；下一步该验证什么。** 因此，建议把当前资产升级为一个版本化的 `OTM Value Assessment Case Kit`。客户项目只复制 Case Kit 的可填写部分；核心方法、价值驱动、公式、数据字典和故事结构由团队统一维护。

| 层级 | 资产 | 复用程度 | 客户可见性 | 目的 |
| --- | --- | --- | --- | --- |
| 0. 方法底座 | Value Assessment Playbook | 全局唯一 | 选择性 | 定义适配、价值、去重、证据和决策原则 |
| 1. 标准内容 | OTM/GTM Driver Library | 全局唯一 | 选择性 | 将产品能力翻译为可讨论、可计算的业务驱动 |
| 2. 客户工作包 | Discovery、Data Request、Master Workbook | 每个案例复制 | 共同使用 | 收集事实、形成情景、保留审计链 |
| 3. 决策叙事 | CEO/CIO PPT 与 Value Command Center | 每个案例生成 | 客户高层 | 把事实压缩为投资建议与下一步 |
| 4. 价值兑现 | Value Realization Plan | 进入实施时启用 | 共同使用 | 将获批驱动、责任人、节奏接到实施 |

## 2. 标准 PPT：客户从零背景到下一步决策的 12 页故事

PPT 不是模型的截图，也不应该一次讲完所有 Oracle 功能。每页只承担一个认知或决策任务，并在第 6 页之前让客户明确“OTM/GTM 是否值得继续评估”。

| 页码 | 标题与一句话主张 | 建议内容 | 主要互动 |
| --- | --- | --- |
| 1 | **从物流复杂性到可验证价值** | 客户名称、范围、会议目标 | 共同确认本次不做最终采购审批 |
| 2 | **OTM/GTM 是什么：把物流执行变成可控决策** | 一张 Oracle Logistics 生态图：OTM、GTM、WMS、AI/Agentic 层 | 确认客户的主要问题落在运输、贸易还是仓储执行 |
| 3 | **OTM 的三段主线** | Order Readiness → Shipment Management & Optimization → Freight Settlement & Financial Management | 让客户标记痛点所在阶段 |
| 4 | **GTM 是独立的跨境价值轨** | 合规、关税/贸易项目、landed cost、贸易运营 | 决定是否激活 GTM 模块 |
| 5 | **AI 是执行能力的演进层，不是无条件的节省承诺** | LECC、Diagnostics Advisor、Rate Inquiry Assistant 的高层说明与先决条件 | 确认是否具备 OTM/WMS 数据与流程基础 |
| 6 | **先判断是否适配，再谈价值** | Fit / Not-yet-fit / No-fit 筛选结果 | 共同认可继续或停止评估的标准 |
| 7 | **价值评估怎样工作** | 发现、基线、驱动、情景、决策、兑现的六步流程 | 确认客户工作组与节奏 |
| 8 | **候选价值池** | OTM、GTM 和可选 AI 价值树；不展示金额或只展示已验证范围 | 选择本案例优先量化的价值池 |
| 9 | **数据与责任人** | 轻量数据请求、数据 owner、使用目的、最低可接受质量 | 确认数据请求和保密/可用性边界 |
| 10 | **Business Case 的计算逻辑** | 基线 × 可寻址比例 × 改善率 × 采纳率 × 实现节奏；成本与风险单列 | 对齐不重复计算、区分 cash 与 capacity 的原则 |
| 11 | **初步价值判断与改变结论的条件** | 三情景、价值桥、主要假设、成功条件 | 确认最重要的不确定性和验证行动 |
| 12 | **本次需要的决定** | 批准价值验证/方案设计工作包、团队、时间与目标产出 | 让客户批准可控的下一阶段，而不是盲目采购 |

## 3. 标准 Spreadsheet：唯一的财务与证据真源

建议继续以现有 One Oracle Master 为基础，但把表单组织改为让新团队成员也能在 30 分钟内理解。默认客户版本不显示不必要的治理术语；审计深度放在工作表说明和检查页，而不是管理层输出页。

| Sheet 组 | 建议工作表 | 作用 | 谁填写/使用 |
| --- | --- | --- | --- |
| A. 入门与范围 | `00_ReadMe`、`01_Case_File`、`02_Fit_Screen` | 说明模板边界、案例目标、模块激活和停止条件 | IBM Lead + 客户 Sponsor |
| B. 发现与数据 | `10_Discovery`、`11_Data_Request`、`12_Baseline_Input`、`13_Data_Lineage` | 把访谈问题、数据来源、基线与质量记录下来 | IBM + 客户 Ops/IT/Finance |
| C. 驱动库 | `20_OTM_Order`、`21_OTM_Shipment`、`22_OTM_Financial`、`23_GTM`、`24_AI_Optional` | 将每项机会映射到公式、owner、证据、双计风险与实现机制 | IBM Value Consultant |
| D. 计算引擎 | `30_Scenarios`、`31_Benefits`、`32_Costs_TCO`、`33_Cash_Flow`、`34_Sensitivity` | 形成三情景、五年现金流、NPV/ROI/IRR/Payback 和压力测试 | IBM + Finance |
| E. 输出与兑现 | `40_Decision_Brief`、`41_Value_Bridge`、`42_Realization_Plan`、`43_Export_Contract` | 输出 PPT、Dashboard、实施价值兑现所需的受控数据 | Sponsor + PMO |
| F. 内部控制 | `90_Assumption_Log`、`91_Overlap_Register`、`99_Checks` | 假设、重叠、公式检查、版本和审阅记录 | IBM Internal + Finance |

### 标准 Driver Card：每一个数字都必须能回到同一张卡

| 字段 | 含义 | 示例说明 |
| --- | --- | --- |
| Driver ID / Value Pool | 唯一编码与价值池 | `OTM-SHP-OPT-01` / Shipment Optimization |
| Customer problem | 客户语言的痛点 | “计划员无法系统识别可合并订单。” |
| OTM/GTM mechanism | 解决机制 | Bulk planning、费率/承运商选择、异常管理 |
| Baseline & source | 当前基线与数据来源 | 年运输支出；TMS/ERP；负责人 |
| Formula | 可复算的计算公式 | `Spend × verified addressable rate × adoption × ramp` |
| Scenario logic | 保守、基准、上行分别如何变化 | 改善率、采纳率、实现速度的来源 |
| Cash / Capacity | 价值性质 | 可避免支出、已释放产能或风险避免 |
| Evidence confidence | 证据强度 | 已验证、待验证、假设；不能用颜色替代说明 |
| Double-count risk | 与哪个驱动重叠 | 与 carrier/routing 优化属于同一 Savings Pool |
| Owner & realization action | 谁验证，谁兑现 | Transportation Planning Lead；重新设计波次与 KPI |

## 4. 标准 Dashboard：两种角色，两种语言，一套数据

Dashboard 应建立在 Spreadsheet 的受控输出之上，而不能变成另一个独立计算器。当前 Value Command Center 已具备这个方向，后续模板化时建议明确保留两种界面。

| 视图 | 核心问题 | 必须呈现 | 必须隐藏或下沉 |
| --- | --- | --- | --- |
| **Investment Decision Brief** | “是否应进入下一阶段？” | 投资建议、净价值/ROI/回收期、价值桥、战略影响、成功条件、Decision Request | 数据表、复杂假设、导入过程、驱动明细 |
| **Case Workspace / Model Workspace** | “如何建立并验证案例？” | 驱动输入、情景、数据质量、Excel 映射、敏感性和模型链接 | 对 CEO/CIO 无关的功能说明与治理词汇 |

### Dashboard 与 Spreadsheet 的数据契约

在导入或导出时，以下字段必须版本化并一致：`case_id`、`case_name`、`currency`、`scenario_id`、`scenario_label`、`driver_id`、`module`、`value_pool`、`benefit_or_cost`、`Y0–Y5`、`discount_rate`、`realization_rate`、`cost_factor`、`confidence`、`data_source`、`last_verified_date`、`owner`。缺失或无法映射的字段必须显示为“待确认”，而不是静默归零或自动归类。

## 5. 标准项目工作流：从不懂产品到可控决定

| 周期 | 客户动作 | IBM 动作 | 关键产出 |
| --- | --- | --- | --- |
| 0.5 周：Align | 确认问题、目标和参与者 | Run Fit Screen；界定 OTM/GTM/AI 模块 | Scope & Fit Note |
| 1–2 周：Discover | 参与访谈和提供可用数据 | 按三段 OTM + GTM 价值树诊断 | Candidate Value Portfolio |
| 1–2 周：Quantify | 校验基线与假设 | 建模、去重、成本、情景、数据谱系 | Draft Business Case |
| 0.5 周：Decide | 审阅结论与成功条件 | 形成 Decision Brief 与验证计划 | Approval for Value Validation / Design |
| 后续：Realize | 指定价值责任人并跟踪 | 将批准驱动接入实施计划 | Value Realization Plan |

## 6. 进入下一版的实施优先级

**P0 — 先完成方法统一。** 统一 OTM 三段、GTM 独立模块、Optimization Savings Pool 去重规则和 AI optional/evidence-gated 规则；这一步优先于美化 PPT 或扩充 UI。

**P1 — 完成可复用客户包。** 建立 12 页标准 PPT、四模块 Driver Library、Fit Screen、Data Request 和 Master Workbook 之间的明确链接。现有 Freight Financial Management 深度内容可直接迁移，但不能再被包装成整个 OTM 的代表。

**P2 — 让 Dashboard 消费同一份输出。** Value Command Center 只读取经确认的 Spreadsheet Export Contract，并在导入后标识数据来源、上次验证日期和未确认假设。

**P3 — 有前提地扩展 AI/Agentic。** 当客户有 OTM+WMS、足够的事件数据、可执行的异常处理流程和明确的人工审核责任时，才激活 LECC/AI 的诊断与价值模块。
