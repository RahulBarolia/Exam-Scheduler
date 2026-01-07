import jsPDF from "jspdf";
import dayjs from "dayjs";
import { buildDateMap } from "./calendarMapper";

export function generateCalendarPDF(exams, monthDate) {
  const pdf = new jsPDF("landscape", "mm", "a4");

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const margin = 12;
  const headerHeight = 16;
  const weekRowHeight = 8;

  const cols = 7;
  const lineHeight = 4;
  const cellPadding = 2;

  const monthStart = dayjs(monthDate).startOf("month");
  const startDay = monthStart.day();
  const daysInMonth = monthStart.daysInMonth();

  const dateMap = buildDateMap(exams);

  let cursorY = margin;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(15);
  pdf.text(
    `Upcoming Exams to be held in – ${monthStart.format("MMMM YYYY")}`,
    pageWidth / 2,
    cursorY,
    { align: "center" }
  );

  cursorY += headerHeight;

  pdf.setFontSize(10);
  ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((day, i) => {
    const x =
      margin +
      i * ((pageWidth - margin * 2) / cols) +
      (pageWidth - margin * 2) / cols / 2;
    pdf.text(day, x, cursorY, { align: "center" });
  });

  cursorY += weekRowHeight;

  const cellWidth = (pageWidth - margin * 2) / cols;
  let day = 1;

  while (day <= daysInMonth) {
    const rowDays = [];
    const rowHeights = [];

    for (let c = 0; c < cols; c++) {
      if ((day === 1 && c < startDay) || day > daysInMonth) {
        rowDays.push(null);
        rowHeights.push(10);
      } else {
        const dateStr = monthStart.date(day).format("YYYY-MM-DD");
        const examsForDate = dateMap[dateStr] || [];

        let height = 8 + cellPadding;
        examsForDate.forEach((ex) => {
          const wrapped = pdf.splitTextToSize(
            ex.examBody,
            cellWidth - cellPadding * 2
          );
          height += wrapped.length * lineHeight;
        });

        rowDays.push(day);
        rowHeights.push(height);
        day++;
      }
    }

    const maxRowHeight = Math.max(...rowHeights);

    if (cursorY + maxRowHeight > pageHeight - margin) {
      pdf.addPage();
      cursorY = margin;
    }

    for (let c = 0; c < cols; c++) {
      const x = margin + c * cellWidth;
      const y = cursorY;

      pdf.rect(x, y, cellWidth, maxRowHeight);

      const currentDay = rowDays[c];
      if (!currentDay) continue;

      const dateStr = monthStart.date(currentDay).format("YYYY-MM-DD");
      const examsForDate = dateMap[dateStr] || [];

      pdf.setFont("helvetica", "bold");
      pdf.text(String(currentDay), x + cellPadding, y + 6);

      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(8);
      let textY = y + 10;

      examsForDate.forEach((ex) => {
        const wrapped = pdf.splitTextToSize(
          ex.examBody,
          cellWidth - cellPadding * 2
        );

        wrapped.forEach((w) => {
          pdf.text(w, x + cellPadding, textY);
          textY += lineHeight;
        });
      });
    }

    cursorY += maxRowHeight;
  }

  pdf.save(`exam-calendar-${monthStart.format("MM-YYYY")}.pdf`);
}
