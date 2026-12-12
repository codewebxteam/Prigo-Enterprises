"use client";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  ErpAccountEntry,
  ErpSaleItem,
  ErpPurchaseItem,
  ErpInventoryItem,
  RegisteredCustomer,
  CrmLead,
  ItTeamCase,
  ServiceTicket,
  AmcTicket,
} from "./adminStore";

function addBrandHeader(doc: jsPDF, reportTitle: string) {
  doc.setFillColor(12, 35, 64);
  doc.rect(0, 0, 210, 28, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("MK JANTABAZAR EQUIPMENT PVT. LTD. (PRIGO)", 14, 12);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(reportTitle, 14, 19);
  doc.text(
    `Generated: ${new Date().toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })}`,
    14,
    24
  );
  doc.setTextColor(20, 20, 20);
}

export function downloadErpPdfReport(params: {
  accounts: ErpAccountEntry[];
  sales: ErpSaleItem[];
  purchases: ErpPurchaseItem[];
  inventory: ErpInventoryItem[];
}) {
  const { accounts, sales, purchases, inventory } = params;
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  addBrandHeader(doc, "ERP Financial, Sales, Purchase & Inventory Report");

  const totalCredit = accounts
    .filter((a) => a.type === "Credit")
    .reduce((s, a) => s + a.amount, 0);
  const totalDebit = accounts
    .filter((a) => a.type === "Debit")
    .reduce((s, a) => s + a.amount, 0);
  const totalSales = sales.reduce((s, x) => s + x.amount, 0);
  const totalPurchases = purchases.reduce((s, x) => s + x.amount, 0);
  const stockValue = inventory.reduce((s, i) => s + i.stockQty * i.unitPrice, 0);

  autoTable(doc, {
    startY: 34,
    head: [["ERP Metric", "Value"]],
    body: [
      ["Total Credit (Accounts)", `Rs. ${totalCredit.toLocaleString("en-IN")}`],
      ["Total Debit (Accounts)", `Rs. ${totalDebit.toLocaleString("en-IN")}`],
      ["Net Cashflow", `Rs. ${(totalCredit - totalDebit).toLocaleString("en-IN")}`],
      ["Total Invoiced Sales", `Rs. ${totalSales.toLocaleString("en-IN")}`],
      ["Total Purchases", `Rs. ${totalPurchases.toLocaleString("en-IN")}`],
      ["Current Inventory Valuation", `Rs. ${stockValue.toLocaleString("en-IN")}`],
    ],
    theme: "grid",
    headStyles: { fillColor: [0, 94, 166] },
    styles: { fontSize: 9 },
  });

  const afterSummaryY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 90;

  if (sales.length > 0) {
    autoTable(doc, {
      startY: afterSummaryY + 8,
      head: [["Invoice", "Customer", "Vertical", "Item", "Amount (Rs.)", "Status"]],
      body: sales.map((s) => [
        s.invoiceNo,
        s.customerName,
        s.vertical,
        s.itemName,
        s.amount.toLocaleString("en-IN"),
        s.paymentStatus,
      ]),
      theme: "striped",
      headStyles: { fillColor: [12, 35, 64] },
      styles: { fontSize: 8 },
    });
  }

  const afterSalesY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 150;

  if (inventory.length > 0) {
    autoTable(doc, {
      startY: afterSalesY + 8,
      head: [["SKU", "Inventory Item", "Category", "Stock Qty", "Unit Price (Rs.)"]],
      body: inventory.map((i) => [
        i.sku,
        i.name,
        i.category,
        `${i.stockQty}${i.stockQty <= i.minStock ? " (LOW)" : ""}`,
        i.unitPrice.toLocaleString("en-IN"),
      ]),
      theme: "striped",
      headStyles: { fillColor: [244, 119, 33] },
      styles: { fontSize: 8 },
    });
  }

  doc.save(`Prigo_ERP_Report_${new Date().toISOString().split("T")[0]}.pdf`);
}

export function downloadClientsPdfReport(customers: RegisteredCustomer[]) {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  addBrandHeader(doc, `Clients & Project Work Status Directory (${customers.length} Clients)`);

  autoTable(doc, {
    startY: 34,
    head: [
      [
        "Client ID",
        "Name",
        "Phone",
        "Vertical",
        "Project / System",
        "Amount (Rs.)",
        "Work Status",
        "AMC",
      ],
    ],
    body: customers.map((c) => [
      c.customerId,
      c.name,
      c.phone,
      c.vertical,
      c.registeredProduct,
      c.totalAmount.toLocaleString("en-IN"),
      c.workStatus || "Work Started",
      c.amcStatus,
    ]),
    theme: "grid",
    headStyles: { fillColor: [0, 94, 166] },
    styles: { fontSize: 8 },
  });

  doc.save(`Prigo_Clients_Report_${new Date().toISOString().split("T")[0]}.pdf`);
}

export function downloadOperationsPdfReport(params: {
  leads: CrmLead[];
  customers: RegisteredCustomer[];
  itCases: ItTeamCase[];
  serviceTickets: ServiceTicket[];
  amcTickets: AmcTicket[];
}) {
  const { leads, customers, itCases, serviceTickets, amcTickets } = params;
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  addBrandHeader(doc, "Executive Operations & Pipeline Summary Report");

  autoTable(doc, {
    startY: 34,
    head: [["Department / Module", "Total Records", "Key Highlight"]],
    body: [
      ["1. CRM Leads", String(leads.length), `Solar: ${leads.filter((l) => l.vertical === "Solar").length} | RO: ${leads.filter((l) => l.vertical === "RO & Water").length}`],
      ["3. Service Tickets", String(serviceTickets.length), `Completed: ${serviceTickets.filter((s) => s.stage === "Complete").length}`],
      ["4. IT Team Queue", String(itCases.length), `Subsidy Stage: ${itCases.filter((i) => i.stage === "Subsidy").length}`],
      ["6. AMC Schedule", String(amcTickets.length), `Resolved: ${amcTickets.filter((a) => a.stage === "Resolve").length}`],
      ["8. Customers / Clients", String(customers.length), `Ongoing: ${customers.filter((c) => c.workStatus === "Ongoing").length} | Completed: ${customers.filter((c) => c.workStatus === "Completed").length}`],
    ],
    theme: "grid",
    headStyles: { fillColor: [12, 35, 64] },
    styles: { fontSize: 9 },
  });

  doc.save(`Prigo_Operations_Report_${new Date().toISOString().split("T")[0]}.pdf`);
}
