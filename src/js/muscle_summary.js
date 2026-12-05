import { get_exercise_total_weight } from "./functions.js";

export function create_muscle_summary_table(exercises) {
  const summaryByMuscle = new Map();
  for (const exercise of exercises) {
    const musclegroup = exercise.musclegroup || "-";
    if (!summaryByMuscle.has(musclegroup)) {
      summaryByMuscle.set(musclegroup, { sets: 0, weight: 0 });
    }
    const summary = summaryByMuscle.get(musclegroup);
    summary.sets += Number(exercise.solved_sets) || 0;
    summary.weight += get_exercise_total_weight(exercise);
  }

  const rows = Array.from(summaryByMuscle, ([musclegroup, summary]) => ({
    musclegroup,
    ...summary,
  })).sort(
    (a, b) =>
      b.sets - a.sets ||
      b.weight - a.weight ||
      a.musclegroup.localeCompare(b.musclegroup),
  );
  const formatter = new Intl.NumberFormat("de-DE");
  const table = document.createElement("table");
  table.classList.add("muscle-summary-table");

  const headerRow = document.createElement("tr");
  for (const label of ["Muskelgruppe", "Sätze", "Gewicht (Kg)"]) {
    const header = document.createElement("th");
    header.scope = "col";
    header.textContent = label;
    headerRow.appendChild(header);
  }
  table.appendChild(headerRow);

  let totalSets = 0;
  let totalWeight = 0;
  for (const summary of rows) {
    totalSets += summary.sets;
    totalWeight += summary.weight;

    const row = document.createElement("tr");
    for (const value of [
      summary.musclegroup,
      String(summary.sets),
      formatter.format(Math.round(summary.weight)),
    ]) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    }
    table.appendChild(row);
  }

  const totalRow = document.createElement("tr");
  totalRow.classList.add("muscle-summary-total");
  for (const value of [
    "Gesamt",
    String(totalSets),
    formatter.format(Math.round(totalWeight)),
  ]) {
    const cell = document.createElement("td");
    cell.textContent = value;
    totalRow.appendChild(cell);
  }
  table.appendChild(totalRow);
  return table;
}
