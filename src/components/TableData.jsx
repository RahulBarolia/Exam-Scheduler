import React from "react";
import { useExamStore } from "../store/examStore";
import { ClipboardList } from "lucide-react";

function TableData() {
  const exams = useExamStore((state) => state.exams);

  return (
    <>
      {exams.length ? (
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold text-slate-800">Exams Table</h1>

          <div className="w-full bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="max-h-[65vh] rounded-xl overflow-y-auto no-scrollbar">
              <table className="w-full border-collapse">
                <thead className="bg-slate-100 sticky top-0 z-10">
                  <tr>
                    {[
                      "S No.",
                      "Examination Body",
                      "Exam Date",
                      "Total Candidates",
                      "Sale Order No.",
                      "No. Of Shifts",
                      "Person Responsible",
                    ].map((head) => (
                      <th
                        key={head}
                        className="px-4 py-3 text-sm font-semibold text-slate-600 text-center border-b border-slate-200"
                      >
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {exams.map((exam, idx) => (
                    <tr
                      key={exam.id ?? idx}
                      className="hover:bg-slate-50 transition"
                    >
                      <td className="px-4 py-3 text-center text-slate-700 border-b border-b-slate-100">
                        {exam.id ?? idx + 1}
                      </td>

                      <td className="px-4 py-3 text-center text-slate-700 border-b border-b-slate-100">
                        {exam.examBody}
                      </td>

                      <td className="px-4 py-3 text-slate-700 border-b text-center border-b-slate-100">
                        {exam.dates?.length > 0 && (
                          <span className="underline decoration-dotted cursor-default">
                            {exam.dates[0].date}
                            {exam.dates.length > 1 && (
                              <span className="ml-1 text-slate-400">
                                +{exam.dates.length - 1}
                              </span>
                            )}
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-3 text-center text-slate-700 border-b border-b-slate-100">
                        {exam.totalCandidates}
                      </td>

                      <td className="px-4 py-3 text-center text-slate-700 border-b border-b-slate-100">
                        {exam.saleOrder}
                      </td>

                      <td className="px-4 py-3 text-center text-slate-700 border-b border-b-slate-100">
                        {exam.shifts}
                      </td>

                      <td className="px-4 py-3 text-center text-slate-700 border-b border-b-slate-100">
                        {exam.responsible}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full h-[60vh] flex flex-col items-center justify-center text-center space-y-3">
          <ClipboardList className="w-16 h-16 text-slate-300" />

          <h2 className="text-xl font-semibold text-slate-700">
            No Exams Available
          </h2>

          <p className="text-sm text-slate-500 max-w-sm">
            There are currently no exams to display. Please upload an Excel file
            to see the data here.
          </p>
        </div>
      )}
    </>
  );
}

export default TableData;
