"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getValueByPath = getValueByPath;
function getValueByPath(obj, path) {
    console.log(obj);
    var result = obj;
    var split = path.split(".");
    console.log(split);
    split.map(function (s) {
        console.log(obj.s, s);
        return (result = result.a);
    });
}
console.log(getValueByPath({ a: { b: { c: 42 } } }, "a.b.c"));
