function flaternObject(object) {
  const val = String(object).replace("{", ".");
  return val;
}

console.log(flaternObject({ a: { b: { c: 1 } }, d: 2 }));
