export function buildDateMap(exams) {
  const map = {};

  exams.forEach((exam) => {
    exam.dates.forEach((d) => {
      const date = d.date;

      if (!map[date]) {
        map[date] = [];
      }

      map[date].push({
        examBody: exam.examBody,
        status: d.status,
        totalCandidates: exam.totalCandidates,
        shifts: exam.shifts,
        responsible: exam.responsible,
        saleOrder: exam.saleOrder,
      });
    });
  });

  return map;
}
