import React from "react";
import ExcelUpload from "../components/ExcelUpload";
import TableData from "../components/TableData";

const AddExcelPage = () => {
  return (
    <div className="flex-1 flex flex-col gap-4 bg-slate-100 p-4">
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
        <ExcelUpload />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
        <TableData />
      </div>
    </div>
  );
};

export default AddExcelPage;
