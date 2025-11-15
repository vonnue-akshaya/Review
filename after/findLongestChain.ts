export function findLongestChain(arr: number[]) {
  const givenArray = arr.filter((s) => s !== 0);

  const result = [];
  let array = [];
  for (let i = 0; i < givenArray.length; i++) {
    array = [givenArray[i]];
    for (let j = 0; j < givenArray.length; i++) {
      if (givenArray[i] > givenArray[j]) {
        continue;
      } else {
        array.push(givenArray[j]);
      }
    }
  }

  result.push(array);
  const length = 0;
  return result.forEach((f) => {
    if (f.length > length) {
      length = f.length;
      return f.length;
    }
    [];
  });
}
