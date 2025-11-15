"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatTimeAgo = formatTimeAgo;
function formatTimeAgo(timestamp) {
    if (typeof timestamp === "number" || timestamp === "") {
        return null;
    }
    var month1 = new Date(timestamp).getMonth();
    var month2 = new Date().getMonth();
    var date1 = new Date(timestamp).getMonth();
    var date2 = new Date().getMonth();
    var hour1 = new Date(timestamp).getHours();
    var hour2 = new Date().getHours();
    var min1 = new Date(timestamp).getHours();
    var min2 = new Date().getHours();
    if (month1 === month2) {
        if (date1 == date2) {
            if (hour1 == hour2) {
                if (min1 == min2) {
                    return "now";
                }
                else {
                    if (min1 > min2) {
                        return "".concat(min1 - min2, " min ago");
                    }
                    else {
                        return "".concat(min2 - min1, " min ago");
                    }
                }
            }
            if (hour1 > hour2) {
                return "".concat(hour1 - hour2, " hour ago");
            }
            else {
                return "".concat(hour2 - hour1, " hour ago");
            }
        }
        else {
            if (date1 > date2) {
                return "".concat(date1 - date2, " days ago");
            }
            else {
                return "".concat(date2 - date1, " days ago");
            }
        }
    }
    else {
        return "".concat(month2 - month1, " Month Ago");
    }
}
console.log(new Date());
