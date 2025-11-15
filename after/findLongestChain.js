"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findLongestChain = findLongestChain;
function findLongestChain(arr) {
    var givenArray = arr.filter(function (s) { return s !== 0; });
    var result = [];
    var array = [];
    for (var i = 0; i < givenArray.length; i++) {
        array = [givenArray[i]];
        for (var j = 0; j < givenArray.length; i++) {
            if (givenArray[i] > givenArray[j]) {
                continue;
            }
            else {
                array.push(givenArray[j]);
            }
        }
    }
    result.push(array);
    console.log(result);
}
console.log(findLongestChain([5, 1, 2, 3, 0, 4, 6]));
