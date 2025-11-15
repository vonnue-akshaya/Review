export function wordPattern(pattern: string, str: string) {
  const splitPattern = pattern.split("").sort();
  const splitStr = str.split(" ").sort();

  if (splitStr.length !== splitPattern.length || pattern === "" || str === "") {
    return false;
  }
  const patternfreq = frequency(splitPattern);
  const strfreq = frequency(splitStr);
  if (patternfreq === strfreq) {
    return true;
  }
  return false;
}

function frequency(string: string[]) {
  const freq = [];
  for (let char of string) {
    freq[char] = (freq[char] || 0) + 1;
  }
}
