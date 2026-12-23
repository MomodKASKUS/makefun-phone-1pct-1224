// Phone at 1%: the funniest excuse.
// The tragedy is not the battery. The tragedy is the charger,
// sitting in the bag, fully aware of what it could have done.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = { line: string; drama: number; honesty: number; sting: number };

const candidates: Candidate[] = [
  { line: "My phone is at 1%, so this message is being sent by pure optimism.", drama: 3, honesty: 3, sting: 2 },
  { line: "My phone is at 1%, so if I vanish, tell the group chat I died as I lived: ignoring the charger in my bag.", drama: 5, honesty: 5, sting: 5 },
  { line: "Battery at 1%: I have chosen chaos and a power bank I forgot at home.", drama: 4, honesty: 4, sting: 3 },
  { line: "If this cuts off, blame the 1% and not my life choices.", drama: 3, honesty: 2, sting: 3 },
];

const score = (c: Candidate): number => c.drama * 3 + c.honesty * 3 + c.sting * 2;

function check(line: string): string {
  if (line.includes("\n")) throw new Error("at 1% there is no battery for a second line");
  if (!line.includes("1%")) throw new Error("state the battery, state the stakes");
  if (!line.includes("charger in my bag")) throw new Error("the charger must witness this");
  if (!line.includes("group chat")) throw new Error("someone must receive the farewell");
  if (line.length > 125) throw new Error("the phone will die mid-excuse");
  return line;
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
if (score(ranked[0]) - score(ranked[1]) < 4) throw new Error("no clear winner");
const entry = check(ranked[0].line);

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
