export function even(num: number | string) {
  if (num == 0 || num == "") {
    return false;
  }
  if (typeof num === "string") {
    num = Number(num);
  }
  const evenCheck = Math.floor(num / 2);

  const check = num - evenCheck * 2;

  if (check === 0) {
    return true;
  }
  return false;
}
