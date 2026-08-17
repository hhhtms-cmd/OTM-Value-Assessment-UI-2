# 标准 OTM Value Assessment / Business Case Builder 战略蓝图

**适用对象：** IBM OTM/GTM 售前与价值咨询团队，以及尚不了解 OTM/GTM 的客户决策者、业务负责人、物流负责人和 IT 负责人。  
**版本：** v1.0 框架稿  
**资料基准日：** 2026-08-17

## 一、先把概念讲清楚：这不是产品推销，也不是一张 ROI 表

> **Value Assessment 是一个共同判断过程：先确认客户的问题是否适合由 OTM/GTM 解决，再以可验证的数据把可能的业务价值、所需投入、关键条件和下一步决策说清楚。**

客户不需要先懂 OTM，更不应被要求一开始就填写复杂的模型。客户真正需要回答的是：我的物流或跨境贸易问题是什么；这个问题是否值得被解决；OTM/GTM 是否是合适的解决路径；如果是，价值可能来自哪里；为验证这件事，我需要批准什么下一步。由此，**Business Case** 不是“替客户承诺节省多少钱”的销售文件，而是一组可审计的假设：收益、成本、实现节奏、风险、数据来源与决策条件。

**Business Case Builder** 则是团队复用的工作系统，而不是单独某个页面：它把客户访谈、数据请求、价值驱动、情景计算、财务核验、管理层故事与后续实施路线连接起来。PPT 用于解释和共同决策，Spreadsheet 用于明细和审计，Dashboard 用于管理层快速阅读；三者必须使用同一套驱动定义、情景和计算口径。

| 概念 | 它回答的问题 | 不应被误解为 |
| --- | --- | --- |
| **OTM Value Assessment** | 客户是否适配 OTM；价值在哪里；什么条件会改变判断？ | 只做一次性的成本节省估算 |
| **Business Case** | 在明确范围、前提、投入和不确定性下，是否值得进入下一阶段？ | 产品承诺或最终采购审批书 |
| **Business Case Builder** | 团队如何重复、审计、迭代地建立这些判断？ | 只是一张 Excel 或一个 Dashboard |

## 二、从上帝视角看：客户旅程与 IBM 咨询旅程必须同时成立

客户与 IBM 不在同一页上做同一件事。客户需要降低认知与决策风险；IBM 需要提高诊断质量、避免错配，并把价值假设沉淀为可执行的下一阶段计划。标准模板的核心不是“展示所有功能”，而是让这两条旅程在关键节点汇合。

| 阶段 | 客户此刻在想什么 | IBM 团队此刻必须完成什么 | 共同产出 |
| --- | --- | --- | --- |
| 1. 理解 | “OTM/GTM 到底解决什么？” | 用业务语言解释产品生态，不从模块名开始 | 物流业务问题与目标结果 |
| 2. 适配 | “这是否适合我，而不是适合别人？” | 快速判断复杂度、数据、组织与变革前提 | Fit / Not-yet-fit / No-fit 判断 |
| 3. 诊断 | “问题到底在哪里，证据是什么？” | 把痛点映射到价值驱动、数据与负责人 | 经确认的候选价值池 |
| 4. 量化 | “价值能否大于投入和风险？” | 建立去重后的收益、成本、情景与爬坡 | 可审计 Business Case |
| 5. 决策 | “我现在需要批准什么？” | 将不确定性转为可验证的下一步工作包 | Decision Brief 与验证计划 |
| 6. 兑现 | “价值如何真正发生？” | 将驱动、责任人、数据和波次接入实施治理 | Value Realization Plan |

**底线规则：不适配，就不强推。** 这不是放弃机会，而是建立可信度。若运输网络简单、承运商和运输方式极少、价值驱动无法形成可验证基线、客户不具备主数据与集成投入意愿，或者核心问题事实上属于仓储、订单管理、网络设计或外部 3PL 合同重谈，则应明确标注为 **No-fit** 或 **Not-yet-fit**，给出更合适的下一步，而不是硬套 OTM ROI。

## 三、客户应如何理解 Oracle 物流生态

对没有背景的客户，首要信息不是产品模块列表，而是一句业务定义：**Oracle Fusion Cloud Logistics 帮企业更好地计划、执行和优化货物移动、跨境贸易与履约协同。** Oracle 将运输、全球贸易与配送放在同一物流产品家族中，并强调内置 AI 和 agentic 应用可帮助团队更快响应执行扰动。[1]

### 1. OTM：一条从运输需求到结算的主线

Oracle 的官方材料将 OTM 描述为全球供应链中的运输编排能力，涵盖运营规划、运输执行和运输活动管理。[2] 为了让客户看得懂，标准模板应使用下面三个连续的业务阶段。它们是**价值诊断结构**，不是声称 OTM 拥有或替代企业所有订单管理能力。

| 客户业务阶段 | 客户能听懂的解释 | OTM 的相关能力证据 | 主要价值问题 |
| --- | --- | --- | --- |
| **A. Order Management：运输需求是否准备好？** | 从 ERP、WMS、OMS 等来源来的运输需求，是否完整、准确、及时地进入运输计划？ | OTM Order Manager 接收运输需求；订单通常由外部 ERP/订单管理系统传入，并转化为可计划、可执行的 order release。[3] | 人工修正、数据缺失、释放周期、无法识别合并窗口 |
| **B. Shipment Management & Optimization：如何把订单变成更好的货运？** | 系统如何把多个订单组合成货运，并在成本、服务、承运商、方式、路线和时间之间做更好的选择？ | Oracle 文档说明运输计划用于构建和修改 shipment；Bulk Planning 可以把两个或多个订单合并为一个或多个 shipment。[4] | 运费、空载/低装载、方式与承运商选择、计划人工、expedite、准时率与异常处理 |
| **C. Freight Settlement & Financial Management：是否准确、及时地结算？** | 运费账单是否与货运相符，异常、争议与索赔能否被及时处理？ | Oracle 的结算文档明确包含 invoice 与 shipment 的匹配、自动/人工匹配、审批、拒绝与 buy/sell settlement 状态。[5] | 泄漏、附加费、审计/匹配人工、争议、索赔和第三方服务费用 |

**关键去重原则：** Shipment Optimization 的“合并、承运商/费率、路线”不是三笔独立可相加的节省。它们通常属于同一个运输优化价值池，应在模型中以**单一 Optimization Savings Pool** 计量，再用驱动卡片分别解释来源与证据，避免重复计算。Order 阶段的“合并可预见性”通常是 Shipment Optimization 的前置条件，而不是第二笔节省。

### 2. GTM：独立、相连、不可被缩小的全球贸易价值轨

GTM 不是 OTM 的一个“可选小模块”。Oracle 将其定位为跨境贸易业务流程与全球合规的解决方案，涵盖关税节省机会、贸易激励计划、总到岸成本、受限方筛查、分类、许可证、报关与贸易单证。[6] 在客户故事中，GTM 应作为与 OTM 主线相连但独立的第四条价值轨：**从“能否安全、合规、经济地跨境流动”来判断价值。**

| GTM 价值域 | 客户问题 | 可评估价值方向 | 常见证据与负责人 |
| --- | --- | --- | --- |
| 合规与交易风险 | 受限方、许可、分类、单证错误会不会阻断或处罚？ | 风险规避、加速通关、降低人工检查与更正 | Trade Compliance、Legal、Customs Broker |
| 关税与贸易计划 | 是否错过 FTA、drawback、保税或其他项目？ | 已实现或可验证的关税/项目节省 | Trade、Tax、Finance、Procurement |
| Landed Cost | 是否真正看清运输、保险、关税、税费和处理费？ | 更好的采购、定价与网络决策；不直接把“可见性”当作现金收益 | Finance、Sourcing、Supply Chain |
| 贸易运营效率 | 文件、报关、证书和合作方沟通是否过度手工？ | 人工效率、延误与罚金规避 | Trade Operations、Brokers、Shared Services |

## 四、AI 和 Agentic 生态：要讲清方向，但不能把“未来能力”直接写成已实现 ROI

Oracle 已在 Fusion Cloud Logistics 中列出 AI 驱动的执行监控、规划诊断和费率查询能力；其公开材料还列出 Logistics Execution Command Center、Transportation Diagnostics Advisor 和 Transportation Rate Inquiry Assistant 等场景。[1] 这为标准 PPT 的开场提供了一个有价值但必须克制的生态页：客户需要知道 OTM/GTM 并不是静态的传统 TMS，而是处于更广泛的物流智能执行平台中。

> **建议叙事：先用 OTM/GTM 建立可用、可信、可量化的运输与贸易执行数据基础；当客户同时具备 OTM 与 WMS 的执行数据、流程和访问前提时，再讨论跨系统 agentic coordination 的潜在价值。**

Oracle 的 26B readiness note 将 Logistics Execution Command Center 描述为面向同时使用 WMS 和 OTM 的客户的 Agentic App：它在单一 Command Summary 中汇集紧急问题，把 OTM 跟踪信息与 WMS 执行数据放入一个可行动视图，并给出跨系统异常的建议行动。[7] 官方演示显示，系统可标记风险订单、建议运行仓库波次、支持自然语言检索缺失预约，并由用户选择月台完成后续操作。[8]

因此，标准 Value Assessment 中对 AI 的正确处理是：

| 应放入高层生态页的内容 | 不能直接承诺为 ROI 的内容 | 必须先验证的前提 |
| --- | --- | --- |
| 从被动查找问题转向主动发现风险；跨 OTM/WMS 的执行协调；自然语言查询和建议行动 | 自动提升库存准确率；自动保证预约成功；自动缩短物理作业时间；不经验证的“AI 节省” | OTM+WMS 数据完整性与时效、关键事件标准、用户权限、波次/预约等工作流、人工确认边界 |

## 五、标准 Value Assessment 的价值树：先选择价值池，再进入计算

模板必须先识别候选价值池，再以数据可得性和双重计算风险决定是否量化。任何驱动若没有合格的数据源、负责人、计算公式和实现机制，最多只能作为**假设或待验证机会**，不能进入管理层净价值。

| 价值池 | 典型驱动 | 计量逻辑 | 高风险重叠或边界 |
| --- | --- | --- | --- |
| Order Readiness | 订单数据修正人工、订单到可计划周期 | 订单量 × 手工比例 × 单次耗时 × 全成本时薪 | 不将“更快释放”与后续运输节省重复相加 |
| Shipment Optimization | 合并、方式、承运商、费率、路线 | 可寻址运输支出 × 经验证的优化率 × 采纳率 × 实现爬坡 | 三类优化合并为一个 Savings Pool |
| Planning & Execution Productivity | 计划人工、状态查询、异常处置 | 基线工时 × 减少比例 × 人力价值实现率 | 区分计划阶段与在途监控阶段；避免把 capacity release 误报为 cash savings |
| Service & Disruption | Expedite、延误、服务失败、罚款 | 基线事件数 × 事件成本 × 可避免比例 | 不把客户满意度等软收益直接货币化，除非客户提供认可的成本依据 |
| Freight Financial Management | 账单泄漏、附加费、审计、争议、claims | 付款支出或事件池 × 经审计的错误/回收率 | 区分一次性追溯回收与经常性避免成本 |
| GTM | 关税/优惠、罚金风险、单证与合规人工、landed-cost 决策 | 可验证的节税、风险调整的损失避免、可实现人力效率 | 不把“总到岸成本可见性”直接等同于现金节省 |
| AI / Agentic（可选） | 异常发现、跨域协调、人工查询 | 必须先测量异常发现时间、处置工时、可避免 expedite/SLA 成本 | 只在数据、流程和 WMS+OTM 集成前提成立后量化 |

## 六、标准 PPT：12 页以内的客户理解与共同评估路径

PPT 的任务不是展示每个配置功能，而是把客户从“不懂产品”带到“知道是否值得继续验证”。标准版应控制在 12 页，保证高层可阅读、售前可复用。

| 页码 | 标题 | 客户应获得的答案 | IBM 团队的使用目的 |
| --- | --- | --- | --- |
| 1 | 从物流复杂性到可验证的价值 | 为什么现在要谈这件事？ | 建立议题，不做产品轰炸 |
| 2 | OTM/GTM 到底是什么 | OTM 管运输；GTM 管跨境合规与成本；两者连接但不混同 | 用一张生态图建立共同语言 |
| 3 | OTM 的三段业务主线 | 运输需求、货运优化与执行、结算各解决什么？ | 锁定客户问题属于哪一段 |
| 4 | GTM 的独立价值轨 | 跨境合规、关税、单证、landed cost 为什么需要单独评估？ | 判断是否应激活 GTM 模块 |
| 5 | Oracle Logistics 的 AI 演进图 | AI/Agent 如何在 OTM/WMS 数据基础上支持主动执行？ | 介绍未来生态，不承诺未经验证价值 |
| 6 | 客户适配筛选 | 什么情形值得继续，什么情形不宜强推？ | 建立可信 No-fit / Not-yet-fit 出口 |
| 7 | 价值评估如何进行 | 从业务问题、数据到情景和决策的工作方式是什么？ | 解释 Value Assessment，不让客户误以为是销售报价 |
| 8 | 候选价值树 | 客户的价值可能来自哪里？ | 共创并选择要验证的价值池 |
| 9 | 需要哪些数据与谁负责 | 需要什么、为什么、由谁提供？ | 发出轻量、可执行的数据请求 |
| 10 | Business Case 如何计算 | 收益、投入、风险、情景与实现爬坡如何相连？ | 解释审计原则与去重规则 |
| 11 | 当前初步判断与下一步 | 目前适配度、价值范围、主要待验证项是什么？ | 提出共同验证工作包 |
| 12 | 决策请求与验证路线图 | 今天需要批准什么，而不是批准什么？ | 将下一步定义为可控的价值验证阶段 |

## 七、三件套如何标准化：PPT、Spreadsheet、Dashboard 的边界

| 资产 | 主用户 | 它负责什么 | 它绝不负责什么 |
| --- | --- | --- | --- |
| **PPT / Decision Story** | 客户高层、发起人、IBM 合伙人 | 产品理解、适配判断、价值逻辑、决策请求 | 明细建模与客户数据录入 |
| **Spreadsheet / Master Workbook** | Value Consultant、Finance、客户工作组 | 驱动字典、基线、证据、公式、去重、三情景、TCO、输出合同 | 取代管理层叙事 |
| **Dashboard / Value Command Center** | CEO/CIO 与项目负责人 | 投资建议、当前情景、价值桥、成功条件、决策摘要 | 任意 Excel 黑箱解析或完整财务建模 |
| **Driver Library** | IBM 团队 | 可复用的价值假设、公式、数据字段、负责人、证据等级和重叠规则 | 直接替代客户基线数据 |

## 八、建议的团队执行方式

第一步应把现有 Freight Audit 深度资产保留为 Financial Management 的强模块，同时补齐 Order Readiness 与 Shipment Optimization 的完整 Driver Library；不要反向把 Freight Audit 和 Visibility 误包装成 OTM 全貌。第二步，新增 GTM 独立模块并由跨境贸易适配问题触发。第三步，加入 AI/Agent 生态页及其前提检查表，但把 AI 价值驱动标为 optional and evidence-gated。第四步，任何客户案例都从 Fit Screen 开始，再按 OTM-only、GTM-only、OTM+GTM 和 OTM+WMS/Agentic 四种路径激活相应模块。

最终，这个模板应帮助客户得出三个同样有价值的结论之一：**适合，进入价值验证；暂不适合，先补齐基础；不适合，选择其他路径。** 这才是可信的咨询型 Value Assessment。

## References

[1]: [Oracle Fusion Cloud Logistics](https://www.oracle.com/scm/logistics/)
[2]: [Oracle Transportation Management](https://www.oracle.com/scm/logistics/transportation-management/)
[3]: [Oracle OTM Order Base documentation](https://docs.oracle.com/en/cloud/saas/transportation/25c/otmol/planning/order_manager/create_base_order.htm)
[4]: [Oracle OTM Transport Planning documentation](https://docs.oracle.com/en/cloud/saas/transportation/26c/otmol/configuration/setting_up_otm/transport_planning.htm)
[5]: [Oracle OTM Invoice Status documentation](https://docs.oracle.com/en/cloud/saas/transportation/26c/otmol/settlement/25_payment_manager/invoice_stat_types.htm)
[6]: [Oracle Global Trade Management](https://www.oracle.com/scm/logistics/global-trade-management/)
[7]: [Oracle 26B Logistics Execution Command Center readiness note](https://docs.oracle.com/en/cloud/saas/readiness/logistics/26b/otm26b/26B-otm-wn-f43787.htm)
[8]: [Oracle Logistics Execution Command Center Agentic App demo](https://www.youtube.com/watch?v=HDLhQx-AvmA)
