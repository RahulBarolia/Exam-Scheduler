import React from "react";
import { useExamStore } from "../store/examStore";
import { ClipboardList } from "lucide-react";

function TableData() {
  const exams = useExamStore((state) => state.exams);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "upcoming":
        return "text-blue-400";
      case "ongoing":
        return "text-green-400";
      case "completed":
        return "text-gray-400";
      default:
        return "text-red-400";
    }
  };

  return (
    <>
      {exams.length ? (
        <div className="p-6 space-y-4">
          <h1 className="text-2xl font-semibold text-gray-200">Exams Table</h1>

          <div className="w-full bg-zinc-900 rounded border border-zinc-700">
            <div className="max-h-[65vh] overflow-y-auto no-scrollbar">
              <table className="w-full border-collapse">
                <thead className="bg-zinc-800 sticky top-0 z-10">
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
                        className="text-sm font-medium text-white px-4 py-3 text-center border-b border-zinc-700"
                      >
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {exams?.map((exam, idx) => (
                    <tr
                      key={exam.id ?? idx}
                      className="hover:bg-zinc-800 transition"
                    >
                      <td className="td">{exam.id ?? idx + 1}</td>
                      <td className="td">{exam.examBody}</td>

                      <td className="td relative">
                        {exam.dates?.length > 0 && (
                          <div className="group inline-block">
                            <span className="underline decoration-dotted">
                              {exam.dates[0].date}
                              {exam.dates.length > 1 && (
                                <span className="ml-1 text-gray-400">
                                  +{exam.dates.length - 1}
                                </span>
                              )}
                            </span>
                          </div>
                        )}
                      </td>

                      <td className="td">{exam.totalCandidates}</td>
                      <td className="td">{exam.saleOrder}</td>
                      <td className="td">{exam.shifts}</td>
                      <td className="td">{exam.responsible}</td>
                    </tr>
                  ))}

                  {!exams?.length && (
                    <tr>
                      <td
                        colSpan={7}
                        className="text-center text-gray-400 py-10"
                      >
                        No data available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full h-[60vh] flex flex-col items-center justify-center text-center space-y-3">
          <ClipboardList className="text-6xl text-zinc-600" />

          <h2 className="text-xl font-semibold text-gray-300">
            No Exams Available
          </h2>

          <p className="text-sm text-gray-500 max-w-sm">
            There are currently no exams to display. Please add an exam to see
            it listed here.
          </p>
        </div>
      )}
    </>
  );
}

export default TableData;
