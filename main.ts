// One Word for Your Wi-Fi Speed Right Now
// Format: Word. Note of at most 8 words.  (one line, <=180 chars total,
// note <=100 chars, English). Judge: comedy editor, pairwise -- biggest
// instant laugh, vivid imagery, economy of words, clean/shareable.
// The word must be the joke's engine; the note lands a second beat with
// a concrete image. Avoid generic slow/fast and tech jargon.
//
// ---- CHUNK 1: candidate pool (36 pairs, 6 families) ----
//
// Family A -- vivid coinages (portmanteau / invented species):
//  A1. Broadbland. Pigeon outside looks smug and faster.
//  A2. Bufferosaurus. Extinct speed; router fossil still blinking.
//  A3. Snailband. Grandma's walker just overtook the download.
//  A4. Wi-Fizzle. Router blinked twice, then played dead.
//  A5. Bufferfly. It flutters, never actually lands anywhere.
//  A6. Lagoon. Marooned here; buffering wheel is lifeguard.
//
// Family B -- perfectly wrong everyday / academic word:
//  B1. Archaeology. Router digs up emails by era.
//  B2. Coma. Router blinked once in March.
//  B3. Seance. We summon pages; spirits need buffering.
//  B4. Funeral. Buffering wheel wore black for loading.
//  B5. Hostage. Router negotiates; buffering wheel makes demands.
//  B6. Hibernation. Router wakes sometime around spring thaw.
//
// Family C -- obsolete communications:
//  C1. Fax. Even this sentence arrived by pigeon.
//  C2. Morse. Every click taps back three dots.
//  C3. Semaphore. Router waves flags; grandma translates slowly.
//  C4. Postcard. Greetings from loading screen, wish you loaded.
//  C5. Smoke-signal. Router puffs twice for one email.
//  C6. Dialup. Nostalgia screeches; nothing actually arrives tonight.
//
// Family D -- nature / geology at the wrong scale:
//  D1. Glacier. Email calved off sometime last Tuesday.
//  D2. Tectonic. Continents drift faster than this page.
//  D3. Molasses. Pouring uphill through a frozen straw.
//  D4. Quicksand. Click sank; buffering wheel pulled nothing.
//  D5. Permafrost. One photo thawing since last winter.
//  D6. Treacle. Router drips data, one reluctant drop.
//
// Family E -- domestic / human scenes:
//  E1. Grandma. She knits faster than pages load.
//  E2. Waiting-room. Take a number; eternity will call.
//  E3. Elevator-music. Holding forever, tune stuck on loop.
//  E4. Amish. Router rejected electricity on principle today.
//  E5. Ouija. Cursor moves, answers arrive next week.
//  E6. Telepathy. Router knows; refuses to tell anyone.
//
// Family F -- animals / transport losing the race:
//  F1. Pigeon. It circled twice, still beat download.
//  F2. Tortoise. Shell polished, already at finish line.
//  F3. Carrier. Bird unionized, demands weekends off now.
//  F4. Rowboat. Crossing ocean with a teaspoon oar.
//  F5. Unicycle. One wheel, uphill, carrying grandma's photos.
//  F6. Sloth. It yawned, then lapped the router.
//
// Distinctiveness note: A3/A4/A5 are the obvious puns a crowded field
// will also submit, so they carry a duplicate risk in pairwise play.
// B1/B2/B3 and A2 are the least likely to collide with another entry.
//
// ---- CHUNK 2: 5-axis scoring + pairwise tournament ----
// Axes (0-5 each, /25): instant laugh / vivid imagery / economy /
// clean-shareable / distinctiveness in a crowded pairwise field.
// Counts below verified by script before this chunk was written.
//
//  Archaeology. Router excavates one email per era.
//    48 total chars, note 35 chars / 6 words.  5/5/4/5/5 = 24
//    Word alone reframes speed as deep time; note extends the same
//    metaphor (excavates, era) instead of starting a second joke.
//  Coma. Router blinked once in March.
//    35 total chars, note 29 chars / 5 words.  4/4/5/5/4 = 22
//    Economy king and March is a funny specific, but coma reads as
//    dead, not slow -- the speed joke arrives late.
//  Seance. We summon pages; spirits need buffering.
//    48 total chars, note 40 chars / 6 words.  4/5/4/5/4 = 22
//    Strong scene, but "buffering" is the generic word every entry
//    can use, and a seance implies no connection at all.
//  Bufferosaurus. Extinct speed; router fossil still blinking.
//    59 total chars, note 44 chars / 6 words.  5/4/3/4/5 = 21
//    Biggest silly coinage, but extinct + fossil + blinking stacks
//    three images in six words and muddles the beat.
//  Lagoon. Marooned here; buffering wheel is lifeguard.
//    52 total chars, note 44 chars / 6 words.  3/5/3/5/5 = 21
//    Clever lag/marooned pun, yet it needs a decode beat first;
//    instant laugh loses to entries understood on contact.
//  Broadbland. Pigeon outside looks smug and faster.  (cut, 6th)
//    49 total chars, note 37 chars / 6 words.  4/4/4/5/3 = 20
//    Bland means boring, not slow, so the pigeon does the work
//    the word was supposed to do; pun also risks duplicates.
//
// Pairwise tournament (top 5):
//  Play-in:  Bufferosaurus > Lagoon
//            (instant coinage beats a pun that needs decoding)
//  Semi 1:   Archaeology > Bufferosaurus
//            (one clean metaphor, 11 chars shorter, shareable as-is)
//  Semi 2:   Coma > Seance
//            (35 vs 48 chars; March specificity beats generic buffering)
//  Final:    Archaeology > Coma
//            (deep-time reframe lands on the first word and the note
//             pays it off; coma only says the router might be dead)
//
// Three compressions of the winner, script-verified:
//  (i)   Archaeology. Router digs up emails by era.
//        42 total, note 29 chars / 6 words -- shortest, but plural
//        "emails" and vague "by era" blunt the scale joke.
//  (ii)  Archaeology. Router excavates one email per era.
//        48 total, note 35 chars / 6 words -- CHOSEN. "Excavates"
//        matches the word's register and ONE email per era is the
//        concrete absurd quantity; +6 chars buys the laugh.
//  (iii) Archaeology. One email unearthed per geological era.
//        52 total, note 39 chars / 6 words -- drops the router (the
//        concrete object) and "geological" repeats the premise.
// Final entry: (ii), 48 chars total (limit 180), note 6 words
// (limit 8) and 35 chars (limit 100), one line, English, no jargon.
//
// ---- CHUNK 3: validator / writer ----
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "Archaeology. Router excavates one email per era.";

function validate(text: string): { note: string; noteWords: number } {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (text.length === 0 || text.length > 180) {
    throw new Error(`entry must be 1-180 chars, got ${text.length}`);
  }
  const splitAt = text.indexOf(". ");
  if (splitAt <= 0) {
    throw new Error('entry must match format "Word. Note."');
  }
  const word = text.slice(0, splitAt);
  const note = text.slice(splitAt + 2);
  if (/\s/.test(word)) {
    throw new Error(`first part must be one word, got "${word}"`);
  }
  if (!note.endsWith(".")) {
    throw new Error("note must end with a period");
  }
  const noteWords = note.split(/\s+/).filter(Boolean).length;
  if (noteWords > 8) {
    throw new Error(`note must be <=8 words, got ${noteWords}`);
  }
  if (note.length > 100) {
    throw new Error(`note must be <=100 chars, got ${note.length}`);
  }
  return { note, noteWords };
}

const { note, noteWords } = validate(entry);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry + "\n", "utf8");

console.log(entry);
console.log(
  `total=${entry.length} chars (limit 180), ` +
    `note=${note.length} chars (limit 100), ` +
    `noteWords=${noteWords} (limit 8), lines=1`,
);
console.log(`wrote ${outPath}`);
