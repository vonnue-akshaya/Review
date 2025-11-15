export function primeNUmber(number: number | null | undefined) {
  if (typeof number === "string" && number !== "") {
    number = Number(number);
  }
  if (number === 0 && number === null) {
    return null;
  }
  let result = [2,3];
  let limit = 4;
  for (let i = 3; i <= limit; i + 2) {
    if (i % 2 !== 0) {
      result.push(i);
    }
    if (number !== result.length) {
      limit++;
    }
  }

  return result[number - 1];
}
console.log(primeNUmber(6));
