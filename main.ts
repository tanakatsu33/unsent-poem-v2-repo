import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const poem = `I typed it in the kitchen, standing up,
in a doorway I already meant to leave:

Dad. The truck finally died on Route 9.
You would have known by the sound alone.
I stood there, a tourist in my own life,
waiting on a man silent for three years.

Delete. Too much like asking.

Dad — truck's gone. 214,000 miles.
You kept it alive on spite and Saturdays.
I kept none of it. Sorry.

Delete. Sorry was the whole message.

Hey. Thinking of you.

Delete. A lie in both directions:
too small for what I meant,
too large for what we'd become.

Then just your name above an empty box,
the cursor blinking where a son should be,
patient as a porch light left on
for someone who won't take the way home.

I pressed nothing. Somewhere it still lives,
perfect, because it never had to survive
your reading it, or mine the morning after.

It says everything, forever, in the one voice
that never reaches you: mine, at 2 a.m.,
still rehearsing the word father
like a language I used to speak at home.`;

if (!poem.trim()) throw new Error("The poem must not be empty or whitespace.");
// Count Unicode code points rather than UTF-16 code units.
const characterCount = Array.from(poem).length;
if (characterCount > 1000) throw new Error("The poem exceeds 1000 characters.");
if (/[\r\n]$/.test(poem)) throw new Error("The poem must not have a trailing newline.");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), poem, "utf8");
