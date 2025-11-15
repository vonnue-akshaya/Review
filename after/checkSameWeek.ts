function checkSameWeek(date1: string, date2: string) {
  const Year1 = new Date(date1).getFullYear();
  console.log(Year1);

  const Year2 = new Date(date2).getFullYear();
  const Month1 = new Date(date1).getMonth();
  const Month2 = new Date(date2).getMonth();
  if (Year1 !== Year2 || Month1 !== Month2) {
    return;
  }
  const YearstartDay = new Date(String(1 - 1 - Year1)).getDay();
  return YearstartDay;
}
console.log(checkSameWeek("2025-01-02", "2025-01-05"));
