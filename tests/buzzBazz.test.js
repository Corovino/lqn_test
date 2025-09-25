import { isEven, isMultipleOf, formatLine, runBuzzBazz } from "../src/runBuzzBazz.js";

describe("Helpers", () => {
  test("isEven should return true for even numbers", () => {
    expect(isEven(2)).toBe(true);
    expect(isEven(0)).toBe(true);
    expect(isEven(3)).toBe(false);
  });

  test("isMultipleOf should return true when divisible", () => {
    const multipleOf5 = isMultipleOf(5);
    expect(multipleOf5(10)).toBe(true);
    expect(multipleOf5(11)).toBe(false);
  });

  test("formatLine should format correctly", () => {
    expect(formatLine(2)).toBe("2 buzz");       // par
    expect(formatLine(5)).toBe("5 bazz");       // múltiplo de 5
    expect(formatLine(10)).toBe("10 buzz bazz");// ambos
    expect(formatLine(7)).toBe("7");            // ninguno
  });
});

describe("runBuzzBazz", () => {
  test("should write correct lines for a small range", () => {
    const output = [];
    runBuzzBazz({ start: 0, end: 5, writer: (msg) => output.push(msg) });

    expect(output).toEqual([
      "0 buzz bazz",
      "1",
      "2 buzz",
      "3",
      "4 buzz",
      "5 bazz",
    ]);
  });
});
