import { config } from "dotenv";
import { dayExists, formatDay, setupDay } from "./util";
config();

const envDay = Number(process.env.DAY);
const envYear = Number(process.env.YEAR);

const part = process.argv[2];

const now = new Date();
const currentDay = now.getDate();
const currentYear = now.getFullYear();

const day = envDay === 0 ? currentDay : envDay;
const year = envYear === 0 ? currentYear : envYear;

if (dayExists(day, year)) {
  console.log(
    `Day ${day} | Part ${part} - Solution: ${
      require(`./${year}/day${formatDay(day)}/part${part}.js`).default
    }`,
  );
} else {
  setupDay(day, year);
}
