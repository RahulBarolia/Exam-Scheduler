import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import dayjs from "dayjs";
import { useMemo, useRef } from "react";
import { useExamStore } from "../store/examStore";
import { buildDateMap } from "../utils/calendarMapper";
import { generateCalendarPDF } from "../utils/generateCalendarPdf";

const ExamCalendar = () => {
  const exams = useExamStore((state) => state.exams);
  const calendarRef = useRef(null);

  const dateMap = useMemo(() => buildDateMap(exams), [exams]);

  const downloadPDF = () => {
    const api = calendarRef.current.getApi();
    const currentMonth = api.getDate();
    generateCalendarPDF(exams, currentMonth);
  };

  return (
    <div className="bg-white p-4 h-full w-full rounded-xl shadow-sm border border-slate-200">
      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        height="auto"
        dayHeaderClassNames="text-slate-600 font-medium"
        dayCellClassNames="hover:bg-slate-50 transition"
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
        dayCellDidMount={(info) => {
          const date = dayjs(info.date).format("YYYY-MM-DD");
          const data = dateMap[date];
          if (!data) return;

          const dotWrap = document.createElement("div");
          dotWrap.className = "flex justify-center gap-1";

          data.forEach(() => {
            const dot = document.createElement("span");
            dot.className = "w-2 h-2 rounded-full bg-indigo-400";
            dotWrap.appendChild(dot);
          });

          info.el.appendChild(dotWrap);

          let tooltip;

          info.el.onmouseenter = (e) => {
            tooltip = document.createElement("div");
            tooltip.className =
              "fixed z-50 bg-white border border-slate-200 rounded-xl shadow-2xl text-xs text-slate-700";

            tooltip.innerHTML = `
              <div class="px-4 py-2 border-b border-slate-200 font-semibold text-slate-800 bg-slate-50 rounded-t-xl">
                ${date} • ${data.length} Exams
              </div>

              <table class="w-full border-collapse">
                <thead class="bg-slate-100 text-slate-600">
                  <tr>
                    <th class="px-2 py-1 text-left">Exam</th>
                    <th class="px-2 py-1 text-left">SO</th>
                    <th class="px-2 py-1 text-left">Resp</th>
                    <th class="px-2 py-1 text-center">Shifts</th>
                    <th class="px-2 py-1 text-center">Candidates</th>
                  </tr>
                </thead>
                <tbody>
                  ${data
                    .map(
                      (ex) => `
                      <tr class="hover:bg-slate-50 transition">
                        <td class="px-2 py-1 border-b border-b-slate-100">${ex.examBody}</td>
                        <td class="px-2 py-1 border-b border-b-slate-100">${ex.saleOrder}</td>
                        <td class="px-2 py-1 border-b border-b-slate-100">${ex.responsible}</td>
                        <td class="px-2 py-1 text-center border-b border-b-slate-100">${ex.shifts}</td>
                        <td class="px-2 py-1 text-center border-b border-b-slate-100">${ex.totalCandidates}</td>
                      </tr>
                    `
                    )
                    .join("")}
                </tbody>
              </table>
            `;

            document.body.appendChild(tooltip);

            const updateTooltipPosition = (event) => {
              const padding = 12;
              const rect = tooltip.getBoundingClientRect();

              let top = event.clientY + padding;
              let left = event.clientX + padding;

              if (left + rect.width > window.innerWidth) {
                left = event.clientX - rect.width - padding;
              }

              if (top + rect.height > window.innerHeight) {
                top = event.clientY - rect.height - padding;
              }

              tooltip.style.top = `${top}px`;
              tooltip.style.left = `${left}px`;
            };

            info.el.onmousemove = updateTooltipPosition;
            updateTooltipPosition(e);
          };

          info.el.onmouseleave = () => {
            tooltip?.remove();
            tooltip = null;
            info.el.onmousemove = null;
          };
        }}
      />
    </div>
  );
};

export default ExamCalendar;
