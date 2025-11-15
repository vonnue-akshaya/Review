import { wordPattern } from "./wordPattern";

function testCases() {
  const testCases = [
    {
      input1: "aabb",
      input2: "cat cat dog dog",
      expected: true,
    },
    {
      input1: "aaba",
      input2: "cat cat dog cat",
      expected: true,
    },
    {
      input1: "aab",
      input2: "cat cat dog dog",
      expected: true,
    },
    {
      input1: "aabb",
      input2: "cat cat dog ",
      expected: true,
    },
    {
      input1: "",
      input2: "cat cat dog dog",
      expected: true,
    },
    {
      input1: "aabb",
      input2: "",
      expected: true,
    },
    {
      input1: "",
      input2: "",
      expected: true,
    },
  ];

  testCases.forEach((test, index) => {
    const output = wordPattern(test.input1, test.input2);
    const pass = JSON.stringify(output) === JSON.stringify(test.expected);
    console.log(`Test #${index + 1}: ${pass ? "Passed " : "Failed "}`);
    if (!pass) {
      console.log("Expected:", test.expected);
      console.log("Got     :", output);
    }
  });
}

testCases();
