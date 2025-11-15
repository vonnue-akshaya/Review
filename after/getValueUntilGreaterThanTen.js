function getValueUntilGreaterThanTen(fn) {
    var val = 1;
    var result = fn;
    if (result > 10) {
        return result;
    }
    for (var i = 0; i < val; i++) {
        result = getValueUntilGreaterThanTen(fetch());
        val++;
    }
    return result;
}
function fetch() {
    var val = Math.floor(Math.random() * 100);
    console.log(Math.floor(Math.random() * 100));
    if (val <= 20) {
        return val;
    }
    return 0;
}
