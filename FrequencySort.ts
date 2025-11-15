export function frequencySort(array: number[]) {
  array.sort((a, b) => a - b);
  for (let i = 0; i < array.length; i++) {}
  console.log(array);
}

frequencySort([4, 4, 2, 3, 5, 2]);
