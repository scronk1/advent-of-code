import { parseInput, parseExample } from "../../util";

const example = parseExample(2, 2026);
const input = parseInput(2, 2026);

const data = ["r", ...input[0].split("")];

// the ideal order, given starting r, is the reverse of the array
// so r->v->b->g->y->o
// so just need to collate those in that order
const letters = ["r", "v", "b", "g", "y", "o"];
let newData = "";
for (let letter of letters) {
  let n = data.filter((x) => x == letter).length;
  if (n > 0) {
    newData += letter.repeat(n);
  }
}

let splitData = newData.split("");
const originalLetters = ["r", "o", "y", "g", "b", "v"];

// part 1 copied
const count = splitData.reduce((count, val, index) => {
  const a = originalLetters.indexOf(val);
  const b = originalLetters.indexOf(splitData[index + 1]);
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
