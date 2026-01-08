import jsPDF from "jspdf";
import dayjs from "dayjs";
import { buildDateMap } from "./calendarMapper";

/* ================= HEADER DRAW ================= */
function drawHeader(pdf, monthStart, pageWidth, margin) {
  let y = margin;

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(15);
  pdf.text(
    `Upcoming Exams to be held in – ${monthStart.format("MMMM YYYY")}`,
    pageWidth / 2,
    y,
    { align: "center" }
  );

  y += 16;

  pdf.setFontSize(10);
  const cols = 7;
  const cellWidth = (pageWidth - margin * 2) / cols;

  ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((day, i) => {
    const x = margin + i * cellWidth + cellWidth / 2;
    pdf.text(day, x, y, { align: "center" });
  });

  return y + 8;
}

/* ================= MAIN PDF ================= */
export function generateCalendarPDF(exams, monthDate) {
  const pdf = new jsPDF("landscape", "mm", "a4");

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const margin = 12;
  const cols = 7;
  const lineHeight = 4;
  const cellPadding = 2;

  const monthStart = dayjs(monthDate).startOf("month");
  const startDay = monthStart.day();
  const daysInMonth = monthStart.daysInMonth();

  const dateMap = buildDateMap(exams);

  let cursorY = drawHeader(pdf, monthStart, pageWidth, margin);

  const cellWidth = (pageWidth - margin * 2) / cols;
  let day = 1;

  while (day <= daysInMonth) {
    const rowDays = [];
    const rowHeights = [];

    /* ========= CALCULATE ROW HEIGHT ========= */
    for (let c = 0; c < cols; c++) {
      if ((day === 1 && c < startDay) || day > daysInMonth) {
        rowDays.push(null);
        rowHeights.push(10);
      } else {
        const dateStr = monthStart.date(day).format("YYYY-MM-DD");
        const examsForDate = dateMap[dateStr] || [];

        let height = 10;

        examsForDate.forEach((ex) => {
          const text = `${ex.examBody}, ${ex.shifts}, ${ex.totalCandidates}`;
          const wrapped = pdf.splitTextToSize(
            text,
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

    /* ========= PAGE BREAK ========= */
    if (cursorY + maxRowHeight > pageHeight - margin) {
      pdf.addPage();
      cursorY = drawHeader(pdf, monthStart, pageWidth, margin);
    }

    /* ========= DRAW CELLS ========= */
    for (let c = 0; c < cols; c++) {
      const x = margin + c * cellWidth;
      let y = cursorY;

      pdf.rect(x, y, cellWidth, maxRowHeight);

      const currentDay = rowDays[c];
      if (!currentDay) continue;

      const dateStr = monthStart.date(currentDay).format("YYYY-MM-DD");
      const examsForDate = dateMap[dateStr] || [];

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(8);
      pdf.text(String(currentDay), x + cellPadding, y + 6);

      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(6);

      let textY = y + 10;

      examsForDate.forEach((ex) => {
        const text = `${ex.examBody}, ${ex.shifts}, ${ex.totalCandidates}`;
        const wrapped = pdf.splitTextToSize(text, cellWidth - cellPadding * 2);

        wrapped.forEach((line) => {
          if (textY + lineHeight > pageHeight - margin) {
            pdf.addPage();
            cursorY = drawHeader(pdf, monthStart, pageWidth, margin);

            pdf.rect(x, cursorY, cellWidth, maxRowHeight);
            textY = cursorY + 10;
          }

          pdf.text(line, x + cellPadding, textY);
          textY += lineHeight;
        });
      });
    }

    cursorY += maxRowHeight;
  }

  pdf.save(`exam-calendar-${monthStart.format("MM-YYYY")}.pdf`);
}
