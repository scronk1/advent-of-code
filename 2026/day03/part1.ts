import { parseInput, parseExample, getMatrix } from '../../util';

const example = parseExample(3, 2026);
const input = parseInput(3, 2026);

const data = getMatrix(input);
const width = data[0].length;
const height = data.length;
let count = 0


for (let i = 0; i < height; i++) {
  for (let j = 0; j < width; j++) {
    const val = data[i][j];
    if (val === "#") {
      for (let k = 1; k < Math.min(height - i, width - j); k++) {
        if (data[i][j + k] === "#" && data[i + k][j] === "#" && data[i + k][j + k] === "#") {
          count += 1;
        }
      }
    }
  }
}



// Solution
module.exports = {
  default: count
}

