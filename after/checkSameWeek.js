function checkSameWeek(date1, date2) {
    var Year1 = new Date(date1).getFullYear();
    console.log(Year1);
    var Year2 = new Date(date2).getFullYear();
    var Month1 = new Date(date1).getMonth();
    var Month2 = new Date(date2).getMonth();
    if (Year1 !== Year2 || Month1 !== Month2) {
        return;
    }
    var YearstartDay = new Date(String(1 - 1 - Year1)).getDay();
    return YearstartDay;
}
console.log(checkSameWeek("2025-01-02", "2025-01-05"));
