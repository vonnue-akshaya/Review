export function groupAnagram(words: string[]) {
  let val = words.map((s) => s.split("").sort().join(""));
  const result = [[words[0]]];
  let index = 0;

  for (let i = 0; i < words.length; i++) {
    for (let j = 1; j < val.length; j++) {
      if (val[i] == val[j]) {
        result[index].push(words[j]);
      }
    }
    val = val.filter((v) => v !== val[i]);
    index++;
  }
  return result;
}
