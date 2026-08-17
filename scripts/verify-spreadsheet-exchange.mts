import * as XLSX from "xlsx";
import { importWorkbook } from "../client/src/lib/workbench.ts";

const rows = [
  { Scenario: "Test Base", Category: "OTM", Type: "Benefit", "Driver Name": "Freight optimization", Confidence: "Verified", "Discount Rate": 0.12, Y0: 0, Y1: 1.5, Y2: 2.1, Y3: 2.5, Y4: 2.8, Y5: 3.0 },
  { Scenario: "Test Base", Category: "Custom", Type: "Cost", "Driver Name": "Implementation", Confidence: "To validate", "Discount Rate": 0.12, Y0: 2.1, Y1: 1.2, Y2: 0.6, Y3: 0.5, Y4: 0.5, Y5: 0.5 },
  { Scenario: "Test Upside", Category: "GTM", Type: "Benefit", "Driver Name": "Self-filing coverage", Confidence: "Opportunity", "Discount Rate": 0.1, Y0: 0, Y1: 2.0, Y2: 3.0, Y3: 4.0, Y4: 4.5, Y5: 5.0 },
];
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), "Drivers");
const buffer = XLSX.write(wb, { type: "array", bookType: "xlsx" });
const file = new File([buffer], "verify.xlsx", { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
const scenarios = await importWorkbook(file);
if (scenarios.length !== 2 || scenarios[0].drivers.length !== 2 || scenarios[1].drivers.length !== 1) {
  throw new Error(`Unexpected parsed result: ${JSON.stringify(scenarios)}`);
}
console.log(`Spreadsheet import passed: ${scenarios.length} scenarios, ${scenarios.reduce((sum, item) => sum + item.drivers.length, 0)} drivers.`);
