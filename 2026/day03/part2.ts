import { parseInput, parseExample, getMatrix } from "../../util";

type Tree = { x: number; y: number };

const example = parseExample(3, 2026);
const input = parseInput(3, 2026);

const data = getMatrix(input);
const width = data[0].length;
const height = data.length;
const trees: Tree[] = [];

for (let i = 0; i < height; i++) {
  for (let j = 0; j < width; j++) {
    const val = data[i][j];
    if (val === "#") {
      trees.push({ x: j, y: i });
    }
  }
}

let count = 0;
trees.forEach((tree, index) => {
  for (let k = 1; k < trees.length - index; k++) {
    const nextTree = trees[index + k];
    if (nextTree.x > tree.x && nextTree.y >= tree.y) {
      const xDiff = Math.abs(nextTree.x - tree.x);
      const yDiff = Math.abs(nextTree.y - tree.y);
      const p1: Tree = { x: tree.x - yDiff, y: tree.y + xDiff };
      const p2: Tree = {
        x: tree.x + xDiff - yDiff,
        y: tree.y + xDiff + yDiff,
      };
      if (
        trees.filter(
          (t) => (t.x == p1.x && t.y == p1.y) || (t.x == p2.x && t.y == p2.y),
        ).length == 2
      ) {
        count += 1;
      }
    }
  }
});

// Solution
module.exports = {
  default: count,
};
