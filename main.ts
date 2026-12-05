import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The poem: the last message I never sent — typed at 2 a.m., deleted
// one letter at a time, still living in the drafts.
const POEM = `I wrote it at 2 a.m., thumb hovering over send —
three lines, an apology folded into a question —
then watched the cursor blink like a heartbeat
and deleted it one letter at a time,
as if unsaying it slowly would hurt less.

It lives in my drafts now, that message,
a small ghost with my name on it.
Every time I open the thread it is still there,
patient as a held breath,
waiting for a braver version of me.

You moved on. I saw it happen
in photographs, in the way your name stopped lighting up.
But some nights the phone glows in my hand
and the words come back, word for word,
like a song I never finished learning.

So here it is, at last, in the only place it will ever arrive:
I miss you. I'm sorry. I should have said it then.
The send button was never the hard part.
Letting go of the person I was when I typed it — that was.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: the entry must be 1–1000 characters of non-blank UTF-8 text.
// Fail loudly here rather than silently writing an invalid entry.
if (POEM.length < 1 || POEM.length > 1000 || POEM.trim().length === 0) {
  throw new Error(`Poem is ${POEM.length} characters; gate requires 1–1000.`);
}
writeFileSync(join(outDir, "entry.txt"), POEM, "utf8");
