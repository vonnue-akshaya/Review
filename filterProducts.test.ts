import { filterProducts } from "./filterProducts";

function testCases() {
  const testCases = [
    {
      input: [
        { name: "Laptop", price: 60000 },
        { name: "Mouse", price: 800 },
        { name: "Monitor", price: 12000 },
      ],
      input2: "Laptop",
      expected: { name: "Laptop", price: 60000 },
    },
    {
      input: [
        { name: "Laptop", price: 60000 },
        { name: "Mouse", price: 800 },
        { name: "Monitor", price: 12000 },
      ],
      input2: 800,
      expected: null,
    },
    {
      input: [
        { name: "Laptop", price: 60000 },
        { name: "Mouse", price: 800 },
        { name: "Monitor", price: 12000 },
      ],
      input2: "laptop",
      expected: null,
    },
  ];

  testCases.forEach((test, index) => {
    const output = filterProducts(test.input1, test.input2);
    const pass = JSON.stringify(output) === JSON.stringify(test.expected);
    console.log(`Test #${index + 1}: ${pass ? "Passed " : "Failed "}`);
    if (!pass) {
      console.log("Expected:", test.expected);
      console.log("Got     :", output);
    }
  });
}

testCases();
