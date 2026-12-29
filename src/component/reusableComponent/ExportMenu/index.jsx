import Button from "../Button";
import { exportData } from "../../../utils/exportCsv";

// Reusable export buttons for CSV, PDF, and Word (.doc)
const ExportMenu = ({ rows = [], fileName = "export_data", columns = null, disabled = false }) => {
  const isDisabled = disabled || !rows || rows.length === 0;

  return (
    <div className="grid grid-cols-3  items-center gap-2">
      <Button
        label="CSV"
        icon="Download"
        variant="outline"
        size="sm"
        disabled={isDisabled}
        onClick={() => exportData(rows, fileName, "csv", columns)}
      />
      <Button
        label="PDF"
        icon="FileText"
        variant="outline"
        size="sm"
        disabled={isDisabled}
        onClick={() => exportData(rows, fileName, "pdf", columns)}
      />
      <Button
        label="Word"
        icon="FileSpreadsheet"
        variant="outline"
        size="sm"
        disabled={isDisabled}
        onClick={() => exportData(rows, fileName, "word", columns)}
      />
    </div>
  );
};

export default ExportMenu;
