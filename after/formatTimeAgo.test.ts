import { formatTimeAgo } from "./formatTimeAgo";

function testCases() {
  const testCases = [
    {
      input: "2025-01-02",
      expected: "10 Month ago",
    },
    {
      input: "2025-11-02",
      expected: "11 days ago",
    },
    {
      input: "",
      expected: null,
    },
    {
      input: 0,
      expected: null,
    },
  ];

  testCases.forEach((test, index) => {
    const output = formatTimeAgo(test.input);
    const pass = JSON.stringify(output) === JSON.stringify(test.expected);
    console.log(`Test #${index + 1}: ${pass ? "Passed " : "Failed "}`);
    if (!pass) {
      console.log("Expected:", test.expected);
      console.log("Got     :", output);
    }
  });
}

testCases();
