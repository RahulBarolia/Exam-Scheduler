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
    <div className="bg-zinc-900 p-2 h-full w-full rounded">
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
        dayCellDidMount={(info) => {
          const date = dayjs(info.date).format("YYYY-MM-DD");
          const data = dateMap[date];
          if (!data) return;

          const dotWrap = document.createElement("div");
          dotWrap.className = "flex justify-center gap-1 mt-1";

          data.forEach(() => {
            const dot = document.createElement("span");
            dot.className = "w-2 h-2 rounded-full bg-zinc-400";
            dotWrap.appendChild(dot);
          });

          info.el.appendChild(dotWrap);

          let tooltip;

          info.el.onmouseenter = (e) => {
            tooltip = document.createElement("div");
            tooltip.className =
              "fixed z-50 bg-black border border-zinc-700 rounded-lg shadow-xl text-xs";

            tooltip.innerHTML = `
              <div class="px-3 py-2 border-b border-zinc-700 font-semibold text-zinc-200">
                ${date} • ${data.length} Exams
              </div>

              <table class="w-full border-collapse text-zinc-300">
                <thead class="bg-zinc-900">
                  <tr>
                    <th class="px-2 py-1 text-left border-b border-zinc-800">Exam</th>
                    <th class="px-2 py-1 text-left border-b border-zinc-800">SO</th>
                    <th class="px-2 py-1 text-left border-b border-zinc-800">Resp</th>
                    <th class="px-2 py-1 text-center border-b border-zinc-800">Shifts</th>
                    <th class="px-2 py-1 text-center border-b border-zinc-800">Candidates</th>
                  </tr>
                </thead>
                <tbody>
                  ${data
                    .map(
                      (ex) => `
                      <tr class="hover:bg-zinc-900">
                        <td class="px-2 py-1 border-b border-zinc-800">${ex.examBody}</td>
                        <td class="px-2 py-1 border-b border-zinc-800">${ex.saleOrder}</td>
                        <td class="px-2 py-1 border-b border-zinc-800">${ex.responsible}</td>
                        <td class="px-2 py-1 text-center border-b border-zinc-800">${ex.shifts}</td>
                        <td class="px-2 py-1 text-center border-b border-zinc-800">${ex.totalCandidates}</td>
                      </tr>
                    `
                    )
                    .join("")}
                </tbody>
              </table>
            `;

            document.body.appendChild(tooltip);

            const updateTooltipPosition = (event) => {
              const padding = 10;
              const tooltipRect = tooltip.getBoundingClientRect();

              let top = event.clientY + padding;
              let left = event.clientX + padding;

              if (left + tooltipRect.width > window.innerWidth) {
                left = event.clientX - tooltipRect.width - padding;
              }

              if (top + tooltipRect.height > window.innerHeight) {
                top = event.clientY - tooltipRect.height - padding;
              }

              tooltip.style.top = top + "px";
              tooltip.style.left = left + "px";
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
