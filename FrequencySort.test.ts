import { frequencySort } from "./FrequencySort";

function testCases() {
  const testCases = [
    {
      input: [4, 4, 3, 2, 3, 5],
      expected: [3, 3, 4, 4, 2, 5],
    },
    {
      input: [4, 4.4],
      expected: [4, 4, 4],
    },
    {
      input: [],
      expected: [],
    },
  ];

  testCases.forEach((test, index) => {
    const output = frequencySort(test.input);
    const pass = JSON.stringify(output) === JSON.stringify(test.expected);
    console.log(`Test #${index + 1}: ${pass ? "Passed " : "Failed "}`);
    if (!pass) {
      console.log("Expected:", test.expected);
      console.log("Got     :", output);
    }
  });
}

testCases();
