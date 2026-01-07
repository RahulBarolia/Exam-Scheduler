import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { useRef } from "react";
import { useExamStore } from "../store/examStore";
import { generateCalendarPDF } from "../utils/generateCalendarPdf";

const ExamCalendar = () => {
  const exams = useExamStore((state) => state.exams);
  const calendarRef = useRef(null);

  const downloadPDF = () => {
    const api = calendarRef.current.getApi();
    const currentMonth = api.getDate();
    generateCalendarPDF(exams, currentMonth);
  };

  return (
    <div className="bg-zinc-900 flex-1 p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl text-zinc-200 font-semibold">Exam Calendar</h1>

        <button
          onClick={downloadPDF}
          className="px-4 py-2 border border-zinc-700 rounded text-sm hover:bg-zinc-800"
        >
          Download PDF
        </button>
      </div>

      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        height="auto"
        customButtons={{
          downloadPdf: {
            text: "Download PDF",
            click: downloadPDF,
          },
        }}
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "downloadPdf",
        }}
      />
    </div>
  );
};

export default ExamCalendar;
