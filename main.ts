// One-line Yelp review by a game character rating its player.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ He calls me the chosen one, then walks me into the same trap eleven times and blames my hitbox.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
