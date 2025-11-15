export function romanToInteger(roman: string) {
  const romanInteger = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };
  if (roman === "") return;

  const splitRoman = roman.split("");
  return splitRoman
    .map((roman) => {
      if (roman in romanInteger) {
        return romanInteger.I;
      }
      return 0;
    })
    .reduce((acc, curr) => acc + curr, 0);
}

console.log(romanToInteger("IIX"));
