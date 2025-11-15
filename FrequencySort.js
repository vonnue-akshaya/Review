function frequencySort(array) {
    array.sort(function (a, b) { return a - b; });
    // for (let i = 0; i < array.length; i++) {
    // }
    for (var _i = 0, array_1 = array; _i < array_1.length; _i++) {
        var num = array_1[_i];
        console.log(num);
    }
    console.log(array);
}
frequencySort([4, 4, 2, 3, 5, 2]);
