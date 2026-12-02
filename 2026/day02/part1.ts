import { parseInput, parseExample } from "../../util";

const example = parseExample(2, 2026);
const input = parseInput(2, 2026);

// add starting position
const data = ["r", ...input[0].split("")];

const letters = ["r", "o", "y", "g", "b", "v"];

const count = data.reduce((count, val, index) => {
  const a = letters.indexOf(val);
  const b = letters.indexOf(data[index + 1]);
  if (b < 0) {
    return count;
  }
  const diff = b - a + (a >= b ? 6 : 0);
  return count + diff;
}, 0);

// Solution
module.exports = {
  default: count,
};
