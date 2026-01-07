import React from "react";
import ExcelUpload from "../components/ExcelUpload";
import TableData from "../components/TableData";

const AddExcelPage = () => {
  return (
    <div className="flex-1 flex flex-col gap-2 bg-zinc-800 p-2">
      <ExcelUpload />
      <TableData />
    </div>
  );
};

export default AddExcelPage;
