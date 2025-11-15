export function getValueByPath(obj: object, path: string) {
  let result = obj;
  const split = path.split(".");

  split.forEach((s: string) => {
    return (result = result.s);
  });
}

console.log(getValueByPath({ a: { b: { c: 42 } } }, "a.b.c"));
