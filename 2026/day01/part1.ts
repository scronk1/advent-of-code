import { parseInput, parseExample } from "../../util";
import { getCounts } from "./util";

const example = parseExample(1, 2026);
const input = parseInput(1, 2026);

const counts = getCounts(input);

const ans = Number(counts[0].id) * Number(counts[1].id) * Number(counts[2].id);

// Solution
module.exports = {
  default: ans,
};
