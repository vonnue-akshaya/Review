"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.groupAnagram = groupAnagram;
function groupAnagram(words) {
    var val = words.map(function (s) { return s.split("").sort().join(""); });
    var result = [words[0]];
    var demo = val;
    var _loop_1 = function (i) {
        for (var j = 1; j < val.length; j++) {
            if (demo[i] == demo[j]) {
                var index = val.indexOf(val[j]);
                result.push(words[index]);
            }
        }
        demo = val.filter(function (v) { return v !== val[i]; });
    };
    for (var i = 0; i < words.length; i++) {
        _loop_1(i);
    }
    return result;
}
console.log(groupAnagram(["eat", "tea", "tan", "ate", "nat", "bat"]));
