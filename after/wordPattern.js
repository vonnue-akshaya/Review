"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.wordPattern = wordPattern;
function wordPattern(pattern, str) {
    var splitPattern = pattern.split("").sort();
    var splitStr = str.split(" ").sort();
    if (splitStr.length !== splitPattern.length || pattern === "" || str === "") {
        return false;
    }
    var patternfreq = frequency(splitPattern);
    var strfreq = frequency(splitStr);
    if (patternfreq === strfreq) {
        return true;
    }
    return false;
}
function frequency(string) {
    var freq = [];
    for (var _i = 0, string_1 = string; _i < string_1.length; _i++) {
        var char = string_1[_i];
        freq[char] = (freq[char] || 0) + 1;
    }
}
