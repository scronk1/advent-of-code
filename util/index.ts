import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";

//
// Useful methods
//

export const arraysEqual = (a: number[], b: number[]) => {
  for (var i = 0; i < a.length; ++i) {
    if (a[i] !== b[i]) return false;
  }
  return true;
};

export const getMatrix = (input: string[]) => {
  return input.map((row) => row.split(""));
};

//
// Data parsing
//

export const parseInput = (day: number, year: number) => {
  return parseData("input", day, year);
};

export const parseExample = (day: number, year: number) => {
  return parseData("example", day, year);
};

export const parseAny = (fileName: string, day: number, year: number) => {
  return parseData(fileName, day, year);
};

export const parseData = (
  fileName: string,
  day: number,
  year: number,
): any[] => {
  const input = readFileSync(`${getDir(day, year)}/${fileName}.txt`, {
    encoding: "utf-8",
  });
  const unsani = input.split("\n");
  let sani = [];
  for (let row of unsani) {
    if (row.includes("\r")) {
      sani.push(row.substring(0, row.length - 1));
    } else {
      sani.push(row);
    }
  }
  return sani;
};

//
// Day Setup
//

export const dayExists = (day: number, year: number): boolean =>
  existsSync(getDir(day, year) + "/part1.ts");

export const formatDay = (day: number | string) =>
  day.toString().padStart(2, "0");

export const getTemplate = (
  part: 1 | 2,
  day: number,
  year: number,
) => `import { parseInput, parseExample } from '../../util';

const example = parseExample(${day}, ${year});
const input = parseInput(${day}, ${year});

// TODO: Complete Part ${part}


// Solution
module.exports = {
  default: 0
}
`;

export const setupDay = (day: number, year: number) => {
  const dir = getDir(day, year);
  console.log(`Setting up ${dir}`);
  mkdirSync(dir);
  writeFileSync(`${dir}/example.txt`, "");
  writeFileSync(`${dir}/input.txt`, "");
  writeFileSync(`${dir}/part1.ts`, getTemplate(1, day, year));
  writeFileSync(`${dir}/part2.ts`, getTemplate(2, day, year));
};

export const getDir = (day: number, year: number) => {
  return `./${year}/day${formatDay(day)}`;
};
