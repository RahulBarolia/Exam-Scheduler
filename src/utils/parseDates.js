import dayjs from "dayjs";

// function getTodayComparable() {
//   const t = new Date();
//   const d = String(t.getDate()).padStart(2, "0");
//   const m = String(t.getMonth() + 1).padStart(2, "0");
//   const y = t.getFullYear();
//   return `${y}-${m}-${d}`;
// }

// export function parseExamDates(raw) {
//   if (!raw) return [];

//   raw = raw.trim();
//   const dates = [];

//   const yearMatch = raw.match(/(\d{4})$/);
//   const monthMatch = raw.match(/\.(\d{2})\./);

//   if (!yearMatch || !monthMatch) return [];

//   const year = yearMatch[1];
//   const month = monthMatch[1];

//   const format = (d) =>
//     dayjs(`${year}-${month}-${String(d).padStart(2, "0")}`).format(
//       "YYYY-MM-DD"
//     );

//   if (/\bto\b|-/.test(raw)) {
//     const rangeMatch = raw.match(/(\d{1,2})\s*(to|-)\s*(\d{1,2})/);
//     if (rangeMatch) {
//       const start = Number(rangeMatch[1]);
//       const end = Number(rangeMatch[3]);

//       for (let d = start; d <= end; d++) {
//         dates.push(format(d));
//       }
//     }
//   }

//   else if (raw.includes(",") || raw.includes("&")) {
//     const dayPart = raw.split(".")[0];
//     const days = dayPart.match(/\d{1,2}/g) || [];

//     days.forEach((d) => dates.push(format(d)));1
//   }

//   else {
//     const m = raw.match(/(\d{2})\.(\d{2})\.(\d{4})/);
//     if (m) {
//       dates.push(dayjs(`${m[3]}-${m[2]}-${m[1]}`).format("YYYY-MM-DD"));
//     }
//   }

//   const today = getTodayComparable();
//   return dates.map((dateStr) => {
//     let status = "upcoming";
//     if (dateStr === today) status = "ongoing";
//     else if (dayjs(dateStr, "YYYY-MM-DD").isBefore(dayjs(today, "YYYY-MM-DD")))
//       status = "completed";

//     return { date: dateStr, status };
//   });
// }

// import dayjs from "dayjs";

function getTodayComparable() {
  const t = new Date();
  const d = String(t.getDate()).padStart(2, "0");
  const m = String(t.getMonth() + 1).padStart(2, "0");
  const y = t.getFullYear();
  return `${y}-${m}-${d}`;
}

export function parseExamDates(raw) {
  if (!raw) return [];

  raw = raw.trim();
  const dates = [];

  const groups = raw.split("&").map((g) => g.trim());

  groups.forEach((group) => {
    const fullDateMatches = group.match(/\d{2}\.\d{2}\.\d{4}/g) || [];

    let year, month;

    if (fullDateMatches.length > 0) {
      fullDateMatches.forEach((fd) => {
        const [day, mon, yr] = fd.split(".");
        dates.push(dayjs(`${yr}-${mon}-${day}`).format("YYYY-MM-DD"));
      });

      [, month, year] = fullDateMatches[0].split(".");
    } else {
      const yearMatch = group.match(/(\d{4})$/);
      const monthMatch = group.match(/\.(\d{2})\./);
      if (yearMatch && monthMatch) {
        year = yearMatch[1];
        month = monthMatch[1];
      }
    }

    const rangeRegex = /(\d{1,2})\s*(to|-)\s*(\d{1,2})/g;
    let rangeMatch;
    while ((rangeMatch = rangeRegex.exec(group)) !== null) {
      const start = Number(rangeMatch[1]);
      const end = Number(rangeMatch[3]);
      for (let d = start; d <= end; d++) {
        if (year && month) {
          const formatted = dayjs(
            `${year}-${month}-${String(d).padStart(2, "0")}`
          ).format("YYYY-MM-DD");
          if (!dates.includes(formatted)) dates.push(formatted);
        }
      }
    }

    let cleanedGroup = group
      .replace(/\d{2}\.\d{2}\.\d{4}/g, " ")
      .replace(/(\d{1,2})\s*(to|-)\s*(\d{1,2})/g, " ");

    const dayMatches = cleanedGroup.match(/\b\d{1,2}\b/g) || [];

    dayMatches.forEach((d) => {
      if (year && month) {
        const formatted = dayjs(
          `${year}-${month}-${String(d).padStart(2, "0")}`
        ).format("YYYY-MM-DD");
        if (!dates.includes(formatted)) dates.push(formatted);
      }
    });
  });

  const uniqueDates = [...new Set(dates)].sort();

  const today = getTodayComparable();

  return uniqueDates.map((dateStr) => {
    let status = "upcoming";
    if (dateStr === today) status = "ongoing";
    else if (dayjs(dateStr, "YYYY-MM-DD").isBefore(dayjs(today, "YYYY-MM-DD")))
      status = "completed";

    return { date: dateStr, status };
  });
}
