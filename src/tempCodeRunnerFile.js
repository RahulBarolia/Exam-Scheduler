  if (raw.includes("to") || raw.includes("-")) {
    const rangeMatch = raw.match(/(\d{1,2})\s*(to|-)\s*(\d{1,2})/);
    if (rangeMatch && month && year) {
      const start = parseInt(rangeMatch[1]);
      const end = parseInt(rangeMatch[3]);

      for (let d = start; d <= end; d++) {
        dates.push(new Date(`${year}-${month}-${String(d).padStart(2, "0")}`));
      }
    }
  }

  // 2. MULTIPLE: 05 & 07.01.2026
  else if (raw.includes("&")) {
    const dayMatches = raw.match(/\d{1,2}/g);
    if (dayMatches && month && year) {
      dayMatches.forEach((d) => {
        dates.push(new Date(`${year}-${month}-${String(d).padStart(2, "0")}`));
      });
    }
  }

  // 3. SINGLE DATE
  else {
    const singleMatch = raw.match(/(\d{2})\.(\d{2})\.(\d{4})/);
    if (singleMatch) {
      const [_, d, m, y] = singleMatch;
      dates.push(new Date(`${y}-${m}-${d}`));
    }
  }

  return dates;
}

const exams = [
  { subject: "Maths", date: "02 to 07.01.2026" },
  { subject: "Physics", date: "03.01.2026" },
  { subject: "Chemistry", date: "05 & 07.01.2026" },
];

// console.log(