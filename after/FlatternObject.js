function flaternObject(object) {
    // const regex=["/^{/"]
    //   console.log(Array(object));
    var val = String(object).replace("{", ".");
    console.log(val);
}
console.log(flaternObject({ a: { b: { c: 1 } }, d: 2 }));
