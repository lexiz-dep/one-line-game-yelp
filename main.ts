// One-line Yelp review by a game character rating its player.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ He paused me mid-boss-fight to watch a tutorial, then came back and pressed jump into the lava — twice, confidently.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
