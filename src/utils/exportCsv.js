import { showErrorToast, showSuccessToast } from "../component/reusableComponent/toastMessage/toast";

// Download a Blob as a file in the browser
const triggerDownload = (blob, filename) => {
  if (typeof window === "undefined") return;
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.style.display = "none";
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }, 150);
};

// Escape HTML special characters for safe Word/PDF rendering
const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// Normalize rows using either explicit columns [{ key, label }] or object keys
const normalizeRows = (rows, columns) => {
  if (Array.isArray(columns) && columns.length > 0) {
    const headers = columns.map((col) => col.label || col.key);
    const body = rows.map((row) =>
      columns.map((col) => (row[col.key] !== null && row[col.key] !== undefined ? String(row[col.key]) : ""))
    );
    return { headers, body };
  }

  const keys = Object.keys(rows[0] || {});
  const body = rows.map((row) =>
    keys.map((key) => (row[key] !== null && row[key] !== undefined ? String(row[key]) : ""))
  );
  return { headers: keys, body };
};

// Build an HTML table string used by both Word (.doc) and PDF print export
const buildHtmlDocument = (title, headers, body) => `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; color: #1e293b; }
    h2 { margin: 0 0 4px; color: #8b1e3f; font-size: 18px; }
    p { margin: 0 0 16px; color: #64748b; font-size: 12px; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }
    th { background: #8b1e3f; color: #ffffff; font-weight: 600; }
    tr:nth-child(even) td { background: #f8fafc; }
  </style>
</head>
<body>
  <h2>${escapeHtml(title)}</h2>
  <p>Exported on ${escapeHtml(new Date().toLocaleString())}</p>
  <table>
    <thead>
      <tr>${headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
    </thead>
    <tbody>
      ${body
        .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
        .join("")}
    </tbody>
  </table>
</body>
</html>`;

// Legacy helper: downloads rows as a .csv file. columns = [{ key, label }]
const exportCsv = (fileName, columns, rows) => {
  const escape = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const header = columns.map((col) => escape(col.label)).join(",");
  const body = rows
    .map((row) => columns.map((col) => escape(row[col.key])).join(","))
    .join("\n");

  const blob = new Blob([`${header}\n${body}`], { type: "text/csv;charset=utf-8;" });
  triggerDownload(blob, fileName);
};

/**
 * Reusable export helper for CSV, Word (.doc), and PDF.
 * @param {Array} rows - Array of row objects to export
 * @param {String} fileName - Desired file name without extension
 * @param {String} fileType - 'csv' | 'word' | 'pdf'
 * @param {Array} columns - Optional [{ key, label }] column definitions
 */
export const exportData = (rows, fileName = "export_data", fileType = "csv", columns = null) => {
  if (!rows || rows.length === 0) {
    showErrorToast("No data available to export.");
    return;
  }

  try {
    const { headers, body } = normalizeRows(rows, columns);
    const title = fileName.replace(/[_-]/g, " ").toUpperCase();

    if (fileType === "csv") {
      const escape = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
      const csvHeader = headers.map(escape).join(",");
      const csvBody = body.map((row) => row.map(escape).join(",")).join("\n");
      const blob = new Blob([`${csvHeader}\n${csvBody}`], { type: "text/csv;charset=utf-8;" });
      triggerDownload(blob, `${fileName}.csv`);
      showSuccessToast(`CSV file "${fileName}.csv" downloaded.`);
      return;
    }

    if (fileType === "word") {
      const html = buildHtmlDocument(title, headers, body);
      const blob = new Blob(["\ufeff", html], { type: "application/msword;charset=utf-8;" });
      triggerDownload(blob, `${fileName}.doc`);
      showSuccessToast(`Word file "${fileName}.doc" downloaded.`);
      return;
    }

    if (fileType === "pdf") {
      const html = buildHtmlDocument(title, headers, body);
      const printWindow = window.open("", "_blank", "width=1000,height=700");
      if (!printWindow) {
        showErrorToast("Please allow popups to export PDF.");
        return;
      }
      printWindow.document.open();
      printWindow.document.write(html);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
      }, 250);
      showSuccessToast("PDF print dialog opened.");
    }
  } catch (err) {
    console.error("Export error:", err);
    showErrorToast("File download failed. Please try again.");
  }
};

export default exportCsv;
