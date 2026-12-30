// Reusable table component with primary-light header and horizontal scroll on small screens
// Props: columns ([{ key, label, align, render }]), rows, emptyText
export default function Table({
  columns = [],
  rows = [],
  emptyText = "No records found",
  onRowClick,

}) {


  console.log("col", rows[0].commissionValue)
  return (
    <div className="w-full overflow-x-auto hide-scrollbar">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-primary-light/85 h-[36px]">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-3 text-[12px] font-bold text-heading whitespace-nowrap first:rounded-l-md last:rounded-r-md ${col.align === "center"
                  ? "text-center"
                  : col.align === "right"
                    ? "text-right"
                    : "text-left"
                  }`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="py-10 text-center text-[13px] text-muted border-b border-line"
              >
                {emptyText}
              </td>
            </tr>
          ) : (
            rows.map((row, rowIndex) => (
              <tr
                key={row.id || rowIndex}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={`border-b border-line/80 hover:bg-page/40 transition-colors min-h-[44px] ${onRowClick ? "cursor-pointer" : ""
                  }`}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`px-3 py-2.5 text-[12.5px] text-heading whitespace-nowrap ${col.align === "center"
                      ? "text-center"
                      : col.align === "right"
                        ? "text-right"
                        : "text-left"
                      }`}
                  >
                    {/* {col.render ? col.render(row, rowIndex) : commissionType === "percentage" ? `${row[col.key].commissionValue} %` : `₹ ${row[col.key].commissionValue}`} */}
                    {col.render ? col.render(row, rowIndex) : commissionType === "percentage" ? `${row[col.key].commissionValue} %` : `₹ ${row[col.key].commissionValue}`}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
