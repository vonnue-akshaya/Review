"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.even = even;
function even(num) {
    if (num == 0 || num == "") {
        return false;
    }
    if (typeof num === "string") {
        num = Number(num);
    }
    var evenCheck = Math.floor(num / 2);
    var check = num - evenCheck * 2;
    if (check === 0) {
        return true;
    }
    return false;
}
