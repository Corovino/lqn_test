

const range = function* (start = 0, end = 100) {
  for (let i = start; i <= end; i += 1) yield i;
};

const isEven = (n) => n % 2 === 0;

const isMultipleOf = (d) => (n) => n % d === 0;

const formatLine = (n) => {
  const labels = [];
  if (isEven(n)) labels.push("buzz");
  if (isMultipleOf(5)(n)) labels.push("bazz");
  return [n, ...labels].join(" ");
};

const runBuzzBazz = ({ start = 0, end = 100, writer = console.log } = {}) => {
  for (const n of range(start, end)) {
    writer(formatLine(n));
  }
};


export { isEven, isMultipleOf, formatLine, runBuzzBazz };
