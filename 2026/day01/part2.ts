import { parseInput, parseExample } from '../../util';
import { getCounts } from './util';

const example = parseExample(1, 2026);
const input = parseInput(1, 2026);

const counts = getCounts(input);
const l = counts.length;

const ans = Number(counts[l - 1].id) * Number(counts[l - 2].id) * Number(counts[l - 3].id);


// Solution
module.exports = {
  default: ans
}
