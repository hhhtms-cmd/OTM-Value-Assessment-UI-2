# OTM Value Driver Library v1.0

**目的：** 为 IBM OTM/GTM 售前团队提供可复用、但不预设客户收益的价值驱动卡。每张卡都必须在客户数据、Owner 和实现机制确认后，才可进入 Business Case。  
**范围：** 新增 Order Management 与 Shipment Management & Optimization；Financial Management 和 GTM 维持既有深度资产，但统一到同一字段和去重规则。

## 1. 通用字段与建模规则

| 必填字段 | 定义 | 规则 |
| --- | --- | --- |
| Driver ID / Module / Value Pool | 唯一编码、所属业务域、可计量价值池 | 一个 Value Pool 只能在净价值中计算一次 |
| Customer problem | 客户语言描述的业务问题 | 禁止只写产品功能或 Oracle 术语 |
| OTM/GTM mechanism | 价值如何产生 | 必须可映射到流程、配置或运营改变 |
| Baseline & data source | 计算起点及其系统/报表/访谈来源 | 不可用则标记为 `TBD`，不以默认数字填充 |
| Formula | 可复算的收益或成本逻辑 | 不使用未说明来源的行业百分比作为最终结论 |
| Data owner / realization owner | 谁提供数据、谁兑现价值 | 两者可以不同，必须显式记录 |
| Evidence confidence | `Verified`、`To validate`、`Hypothesis` | 只有 `Verified` 或经 Sponsor 批准的 `To validate` 进入基准情景 |
| Cash / Capacity / Risk | 价值类型 | Capacity 不能自动作为现金收益计入 ROI |
| Double-count rule | 与其他驱动的重叠关系 | 在 `Overlap Register` 中明确控制 |
| Implementation conditions | 成立的前提与实现动作 | 没有可执行改变时，不能承诺收益 |

## 2. Order Management：运输需求是否准备好

Oracle 把 OTM Order Manager 描述为运输需求的存储与接入点：订单常来自外部 ERP 或订单管理系统，随后成为可计划、可执行的 order release。[1] 因此本模块的重点是**运输需求的质量、准备度和节奏**，不是把 OTM 错当作企业全域订单管理系统。

### OTM-ORD-01：运输订单数据质量与人工修正

| 字段 | 标准内容 |
| --- | --- |
| **Value Pool** | Order Readiness Productivity |
| **客户问题** | 运输订单来自 ERP、WMS、OMS 或人工文件时，字段缺失、格式不一致或主数据错误，需要人工修正后才能进入计划。 |
| **OTM 机制** | 统一的订单接入、字段校验、参考数据和处理规则，降低可避免的人工补齐与返工。 |
| **基线数据** | 年订单/Order Release 数量；需人工修正比例；每次修正分钟数；全成本时薪；错误类型与来源系统。 |
| **公式** | `年订单量 × 可避免的人工修正比例 × 每次修正小时数 × 全成本时薪 × 采纳率 × 实现率` |
| **数据 Owner / 兑现 Owner** | Transport Operations / OTM Process Owner；IT Integration Lead。 |
| **价值类型** | 默认 Capacity Release；只有岗位缩减、外包减少或可验证避免增员时才转为 Cashable。 |
| **证据** | 优先使用工单、人工队列、订单拒绝日志、抽样时间研究。 |
| **重叠规则** | 不得与 Shipment Planning Productivity 使用同一段工时；订单接入与计划构建必须按工作活动切分。 |
| **实现条件** | 订单接口、地址/地点/物料主数据、例外处理责任与培训到位。 |

### OTM-ORD-02：从订单到“可计划”运输需求的周期与质量

| 字段 | 标准内容 |
| --- | --- |
| **Value Pool** | Order Readiness / Service Risk Avoidance |
| **客户问题** | 订单从产生到可进入运输计划的周期过长，导致错过承运商 cut-off、合并窗口或触发加急。 |
| **OTM 机制** | 订单状态、优先级、release 条件与计划处理逻辑，使运输需求在正确时点进入后续计划。 |
| **基线数据** | 订单创建到可计划的中位周期；延误订单比例；cut-off miss 数量；可归因的 expedite 或服务失败成本。 |
| **公式** | 只有明确存在归因的硬成本时，使用 `可避免的延误事件数 × 经确认的单次事件成本 × 可避免比例`。若只减少周期，则作为运营 KPI 或风险指标，不直接转为现金。 |
| **数据 Owner / 兑现 Owner** | Customer Service、Transport Operations / Order-to-Plan Process Owner。 |
| **价值类型** | Risk Avoidance 或 Service KPI；现金收益须单独证据。 |
| **重叠规则** | 不与 OTM-SHP-04 Expedite Avoidance 重复；货币化结果应放入唯一的 Expedite/Service Failure Pool。 |
| **实现条件** | 源系统状态及时、release 规则达成共识、优先级治理、业务例外处理。 |

### OTM-ORD-03：合并机会可见性（诊断卡，不单独计钱）

| 字段 | 标准内容 |
| --- | --- |
| **Value Pool** | Shipment Optimization Enabler |
| **客户问题** | 订单在进入计划前无法识别等待、合并或协同线路的机会，导致后续优化窗口变窄。 |
| **OTM 机制** | 订单 release、时间窗与可计划需求信息为 Bulk Planning/Consolidation 提供输入。 |
| **基线数据** | 单独发运订单比例；理论可合并订单比例；订单 lead time 与窗口分布。 |
| **公式** | **无独立货币公式。** 相关收益只在 `OTM-SHP-01 Transportation Optimization Savings Pool` 计算。 |
| **Owner** | Transportation Planning。 |
| **价值类型** | Enabler / Diagnostic。 |
| **重叠规则** | 100% 归入 OTM-SHP-01，不允许二次计价。 |

## 3. Shipment Management & Optimization：如何把订单变成更好的货运

Oracle 文档明确将 transport planning 定义为构建与修改 shipment、处理 order movement 的工作；Bulk Planning 将两个或多个订单合并到一个或多个 shipment。[2] 此模块通常拥有最大的直接经济价值，但也是最容易重复计算的区域。

### OTM-SHP-01：运输优化节省池（唯一的货运成本节省计算入口）

| 字段 | 标准内容 |
| --- | --- |
| **Value Pool** | Transportation Optimization Savings Pool |
| **客户问题** | 货运计划依赖个人经验、有限比价或分散工具，无法系统性在合并、方式、承运商、费率、路线和服务约束间选择更优组合。 |
| **OTM 机制** | Shipment building、Bulk Planning、设备/方式/承运商/路线/费率规则与运输计划逻辑。 |
| **基线数据** | 年度可寻址运输支出；按方式/承运商/线路的费用与数量；装载率；空驶/低装载；合同费率与实际费率；网络与服务约束。 |
| **公式** | `可寻址年度运输支出 × 经验证的净优化率 × 采纳率 × 实现爬坡`。净优化率必须来自客户历史、试点、已批准基准或明确标记的待验证假设。 |
| **数据 Owner / 兑现 Owner** | Transportation Planning、Logistics Procurement / Head of Transportation。 |
| **价值类型** | Cashable Cost Avoidance（经 Finance 确认时）。 |
| **证据** | 路线/承运商/费率数据、历史计划结果、试运行/模拟、合同与运费明细。 |
| **重叠规则** | **将 load consolidation、mode optimization、carrier/rate selection、route/network optimization 统一为同一 Savings Pool。** 四张子卡只用于诊断与证据，不分别相加。 |
| **实现条件** | 费率与承运商数据、地点/设备/服务时间窗、计划参数、承运商协作、业务采纳与例外流程。 |

#### OTM-SHP-01 的四张诊断子卡

| 子卡 | 客户问题 | 关键数据 | 在模型中的处理 |
| --- | --- | --- | --- |
| `01A Load Consolidation` | 可合并订单被逐单发运，装载率和合并窗口未被系统利用 | shipment 数、重量/体积/装载率、订单时间窗 | 解释 SHP-01 的一部分，不独立计价 |
| `01B Mode Optimization` | 运输方式选择缺乏成本、服务和约束的系统权衡 | 方式结构、单价、服务目标、expedite | 解释 SHP-01 的一部分，不独立计价 |
| `01C Carrier & Rate Selection` | 承运商/费率选择依赖经验或有限比价 | 合同/实际费率、承运商表现、tender 结果 | 解释 SHP-01 的一部分，不独立计价 |
| `01D Route & Network Optimization` | 多段、多点、越库或跨国路线未被系统性优化 | 路线、停靠、距离、成本、服务约束 | 解释 SHP-01 的一部分，不独立计价 |

### OTM-SHP-02：运输计划与 tender 生产率

| 字段 | 标准内容 |
| --- | --- |
| **Value Pool** | Planning Productivity |
| **客户问题** | 计划员花费大量时间手工建载、比较方案、创建 tender、追踪承运商接受与处理计划例外。 |
| **OTM 机制** | 自动或半自动计划、tender 流程、规则驱动的异常管理和工作台。 |
| **基线数据** | FTE；按活动分解的工时；年度 shipment/plan/tender 数；全成本时薪；外包或增员成本。 |
| **公式** | `年度可减少计划工时 × 全成本时薪 × 实现率`。除非客户确认减少外包、避免新增或重分配到可量化增值任务，否则标为 Capacity Release。 |
| **Owner** | Transportation Planning Manager。 |
| **重叠规则** | 不包含在途状态查询与客户服务沟通工时；该部分归 SHP-03。 |
| **实现条件** | 规划参数、费率、承运商/设备/地点数据、例外策略与培训。 |

### OTM-SHP-03：货运可视化与异常处置效率

| 字段 | 标准内容 |
| --- | --- |
| **Value Pool** | Execution Visibility & Productivity |
| **客户问题** | 运输状态需要在承运商门户、邮件、电话和表格之间反复查询，异常发现晚、处置慢、客户服务和计划人员重复工作。 |
| **OTM 机制** | 里程碑事件、状态更新、异常监控、工作流与协同。Oracle 将 AI 驱动的里程碑监控描述为支持订单与货运生命周期的实时可视化与跟踪。[3] |
| **基线数据** | 状态查询/异常工单数量；每件工时；重复联系人数量；异常发现到行动的时间。 |
| **公式** | `可减少的状态查询/异常处置工时 × 全成本时薪 × 实现率`；如能验证可避免 expedite/SLA 事件，则放入唯一的 SHP-04 Pool。 |
| **Owner** | Transport Operations、Customer Service。 |
| **价值类型** | 默认 Capacity Release；可经验证后转 Risk Avoidance / Cashable。 |
| **重叠规则** | 不计入计划构建工时；不直接与 SHP-04 的硬成本相加。 |
| **实现条件** | 承运商事件数据、里程碑标准、异常责任、客户服务流程。 |

### OTM-SHP-04：Expedite 与可避免服务失败成本

| 字段 | 标准内容 |
| --- | --- |
| **Value Pool** | Expedite & Service Failure Avoidance |
| **客户问题** | 由于计划不足、订单释放晚、缺失可视化或异常发现迟，企业反复支付加急、罚款、额外仓储、改派或客户服务补救成本。 |
| **OTM 机制** | 计划优化、状态监控、异常处置与协同流程共同贡献。 |
| **基线数据** | 历史 expedite、罚款、重派、额外仓储和可归因服务失败事件；每类事件成本；根因；可避免比例。 |
| **公式** | `基线可归因事件成本 × 经验证的可避免比例 × 实现爬坡`。 |
| **Owner** | Transport Operations、Customer Service、Finance。 |
| **价值类型** | Cashable Cost Avoidance 或 Risk Avoidance。 |
| **重叠规则** | 订单周期、可视化、计划优化均可作为根因证据，但节省只在此 Pool 计一次。 |
| **实现条件** | 根因分类、事件成本可追溯、运营闭环与执行责任。 |

### OTM-SHP-05：准时与服务可靠性（默认非货币化）

| 字段 | 标准内容 |
| --- | --- |
| **Value Pool** | Service Reliability |
| **客户问题** | 取货/交付可靠性不足，影响客户承诺、库存计划和销售协同。 |
| **OTM 机制** | 更优计划、可视化、异常管理和绩效分析。 |
| **基线数据** | On-time pickup/delivery、服务失败事件、客户投诉、合同 SLA。 |
| **公式** | 默认作为 KPI：`目标 OTIF - 当前 OTIF`。只有客户认可且可追溯的罚款、退货、补偿或营收影响，才可在 SHP-04 合并货币化。 |
| **重叠规则** | 不与 expedite、罚款、客户服务补救成本重复。 |

## 4. Financial、GTM 和 AI Optional 的字段统一

| 模块 | 现有/建议 Value Pool | 统一字段要求 | 必须避免的误算 |
| --- | --- | --- | --- |
| **Freight Financial Management** | Invoice/Billing Leakage、Accessorial、Audit Labor、Dispute/Claim Recovery、Third-party Audit Fee | 每张卡都记录可审计支出、匹配/错误率、一次性/经常性、Finance owner、回收或避免机制 | 一次性历史回收不能与每年避免成本重复；不同审计机制不能对同一发票错误重复计价 |
| **GTM** | Tariff/Program Savings、Compliance Risk、Trade Operations Productivity、Landed Cost Decision Support | 记录贸易流向、HS/原产地/许可数据、关税或处罚基础、Trade/Tax owner、法规与项目适用条件 | 可见性不等于现金；潜在 FTA/drawback 必须先经过贸易与税务验证 |
| **AI Optional** | Cross-system Exception Discovery、Decision Support、Guided Resolution | 记录 OTM/WMS 范围、事件质量、用户权限、人工确认点、异常基线与避免成本 | 不将“有 AI”视为独立收益；仅在数据、工作流和责任闭环证明后量化 |

## References

[1]: [Oracle OTM Order Base documentation](https://docs.oracle.com/en/cloud/saas/transportation/25c/otmol/planning/order_manager/create_base_order.htm)
[2]: [Oracle OTM Transport Planning documentation](https://docs.oracle.com/en/cloud/saas/transportation/26c/otmol/configuration/setting_up_otm/transport_planning.htm)
[3]: [Oracle Fusion Cloud Logistics](https://www.oracle.com/scm/logistics/)
