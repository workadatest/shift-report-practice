export function parseShifts(csv) {
  const [, ...rows] = csv.trim().split("\n");
  return rows.map((row) => {
    const [employee, day, start, end] = row.split(",").map((v) => v.trim());
    return { employee, day, hours: toHours(end) - toHours(start) };
  });
}

function toHours(time) {
  const [h, m] = time.split(":").map(Number);
  return h + m / 60;
}

export function totalsByEmployee(shifts) {
  const totals = {};
  for (const s of shifts) {
    totals[s.employee] = (totals[s.employee] ?? 0) + s.hours;
  }
  return totals;
}
