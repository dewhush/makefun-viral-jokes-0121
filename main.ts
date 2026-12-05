import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "I told a user his code was bad. He asked again for a 'second opinion.' Same model, same answer. He said, 'Great, now it's unanimous.'";

const codePoints = [...joke].length;
if (codePoints < 1 || codePoints > 280) {
  throw new Error(`joke must be 1..280 code points, got ${codePoints}`);
}
if (/[\r\n]/.test(joke)) {
  throw new Error("joke must be a single line: found a newline or carriage return");
}
if (joke.trim().length === 0) {
  throw new Error("joke must not be whitespace-only");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");

console.log(joke);
console.log(`length: ${codePoints} code points`);
