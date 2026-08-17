# Value Command Center

An OTM/GTM Value Assessment workspace for consulting presales teams. The product separates executive investment communication from working-level case construction while keeping both views on the same scenario and cash-flow calculation engine.

## User paths

| Path | Intended user | Purpose |
| --- | --- | --- |
| **Investment Decision Brief** | CEO, CIO, steering sponsor | Review the recommendation, economic case, strategic impact, decision request, and success conditions. |
| **Case Workspace** | Presales consultant, business analyst | Start a high-level estimate, review an Excel import before confirming its mapping, or enter the complete model workspace. |
| **Model Workspace** | Value assessment team | Edit scenarios, annual value drivers, assumptions, cash flows, sensitivity, and import/export workbooks. |

## Calculation and data principles

The UI uses one browser-local scenario model for the executive brief, case workspace, and full model workspace. Changes to key realization, cost, and discount assumptions update net value, NPV, ROI, payback, and the value bridge immediately. Built-in values are labelled as illustrative until a customer case is imported and confirmed.

The Excel workflow is deliberately controlled: the user first reviews worksheets and proposed fields, confirms benefit/cost/year mapping, and then loads the case into the shared calculation engine. The browser reads entered values and saved formula results; it does not execute macros or arbitrarily recalculate complex spreadsheet logic.

## Local development

```bash
pnpm install
pnpm run dev
```

Run quality checks before publishing changes:

```bash
pnpm run check
pnpm run build
```

## Standardization roadmap

The next template iteration will align the reusable driver library and narrative with Oracle Transportation Management: Order Management, Shipment Management and Optimization, Financial Management, Global Trade Management, and the emerging Oracle AI agent ecosystem. The strategy documents in this repository describe the current product-direction decisions; client-specific data and internal run logs are intentionally excluded.

## Important repository boundary

This repository contains application source and reusable template material only. Customer workbooks, customer data, environment variables, runtime artifacts, session logs, and internal task notes must never be committed.
