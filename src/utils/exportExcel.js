import * as XLSX from "xlsx";

/**
 * Exports an array of student objects to a styled .xlsx file.
 * @param {Array}  students  - rows to export
 * @param {string} filename  - e.g. "students-filtered.xlsx"
 */
export const exportToExcel = (students, filename = "students.xlsx") => {
  // Build rows with friendly column headers
  const rows = students.map((s, i) => ({
    "#": i + 1,
    "Full Name": s.name,
    "Email Address": s.email,
    Age: s.age,
  }));

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(rows);

  // Column widths
  ws["!cols"] = [
    { wch: 5 },   // #
    { wch: 24 },  // Full Name
    { wch: 32 },  // Email Address
    { wch: 8 },   // Age
  ];

  XLSX.utils.book_append_sheet(wb, ws, "Students");
  XLSX.writeFile(wb, filename);
};
