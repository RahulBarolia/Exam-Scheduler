import { Check, File, Upload } from "lucide-react";
import React, { useRef, useState } from "react";
import * as XLSX from "xlsx";
import { useExamStore } from "../store/examStore";
import { parseExamDates } from "../utils/parseDates";
import { loadExamsFromDB, saveExamsToDB } from "../db/indexedDB";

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

      // console.log("json data", jsonData);

      const normalizedData = normalizeExcelData(jsonData);

      // console.log("normalizedData:", normalizedData);

      setExams(normalizedData);

      // saveExamsToDB(normalizedData);
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="p-6 max-w-80 flex items-center justify-between">
      <div
        className="p-6 rounded text-gray-200 bg-zinc-700 cursor-pointer"
        onClick={() => fileRef.current.click()}
      >
        <span className="flex space-x-2">
          <Upload size={24} />
          <span>Upload Excel</span>
          <input
            type="file"
            ref={fileRef}
            accept=".xlsx, .xls"
            className="hidden"
            onChange={handleFile}
          />
        </span>
      </div>

      {exams?.length ? (
        <div className="p-6 relative rounded text-gray-200 bg-blue-400">
          <File size={24} />
          <Check
            size={24}
            className="absolute -right-1 -top-1 w-8 h-8 rounded-full shadow-md  bg-blue-500 border-2 border-white"
          />
        </div>
      ) : (
        <span></span>
      )}
    </div>
  );
};

export default ExcelUpload;
