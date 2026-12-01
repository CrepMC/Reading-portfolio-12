// Remove 2 from this set and rebuild to show the second semester again.
const hiddenSemesters = new Set([2]);

export function isSemesterVisible(semester) {
  return !hiddenSemesters.has(semester);
}
