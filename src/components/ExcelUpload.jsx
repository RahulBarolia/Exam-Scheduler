import { Check, File, Upload } from "lucide-react";
import React, { useRef } from "react";
import * as XLSX from "xlsx";
import { useExamStore } from "../store/examStore";
import { parseExamDates } from "../utils/parseDates";

function normalizeExcelData(rawData) {
  return rawData.map((exam, index) => ({
    id: index + 1,
    examBody:
      exam["Examination Body"] ||
      exam["examination body"] ||
      exam["Examination body"] ||
      exam["examination Body"] ||
      "",
    dates: parseExamDates(
      exam["Exam Date"] ||
        exam["exam date"] ||
        exam["Exam date"] ||
        exam["exam Date"] ||
        ""
    ),
    totalCandidates:
      exam["Total Candidates"] ||
      exam["total candidates"] ||
      exam["Total candidates"] ||
      exam["total Candidates"] ||
      0,
    saleOrder:
      exam["Sale Order"] ||
      exam["sale order"] ||
      exam["Sale Order No."] ||
      exam["sale order no."] ||
      exam["Sale Order No"] ||
      "",
    shifts:
      exam["No. Of Shifts"] ||
      exam["No Of Shifts"] ||
      exam["no. of shifts"] ||
      exam["no of shifts"] ||
      1,
    responsible:
      exam["Person Responsible"] ||
      exam["personresponsible"] ||
      exam["Person responsible"] ||
      exam["person Responsible"] ||
      "",
  }));
}

const ExcelUpload = () => {
  const setExams = useExamStore((state) => state.setExams);
  const exams = useExamStore((state) => state.exams);
  const fileRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(sheet);

      const normalizedData = normalizeExcelData(jsonData);
      setExams(normalizedData);
    };

    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="flex items-center gap-4">
      <div
        onClick={() => fileRef.current.click()}
        className="flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 bg-white text-slate-700 shadow-sm cursor-pointer hover:bg-slate-50 transition"
      >
        <Upload size={20} className="text-indigo-600" />
        <span className="font-medium">Upload Excel</span>

        <input
          type="file"
          ref={fileRef}
          accept=".xlsx, .xls"
          className="hidden"
          onChange={handleFile}
        />
      </div>

      {exams?.length > 0 && (
        <div className="relative flex items-center justify-center w-12 h-12 rounded-lg bg-indigo-50 border border-indigo-200">
          <File size={20} className="text-indigo-600" />
          <Check
            size={16}
            className="absolute -top-2 -right-2 bg-indigo-600 text-white rounded-full p-0.5 shadow"
          />
        </div>
      )}
    </div>
  );
};

export default ExcelUpload;
