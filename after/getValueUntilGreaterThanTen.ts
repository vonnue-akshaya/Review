function getValueUntilGreaterThanTen(fn: number) {
  let val = 1;
  let result = fn;

  if (result > 10) {
    return result;
  }
  for (let i = 0; i < val; i++) {
    result = getValueUntilGreaterThanTen(fetch());
    val++;
  }
  return result;
}

function fetch() {
  const val = Math.floor(Math.random() * 100);
  console.log(Math.floor(Math.random() * 100));

  if (val <= 20) {
    return val;
  }
  return 0;
}
