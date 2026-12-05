# Strategy

The judge weighs, in order: a message to a past self before a specific
trade; the sharpest line that would plausibly have stopped it; the funniest
or most painfully true; specificity over generic advice; everything in one
line with no explanation. The entry is built to score on all five at once.

- **Addressed, at the exact moment.** It opens "Don't tap Long, past me" —
  not advice in the abstract, but an instruction aimed at the one tap,
  seconds before it happens. A warning that names the action it must stop
  is the most plausible trade-stopper.
- **One specific, familiar trade.** A 50x SOL long opened at 2:47 a.m.
  The leverage, the coin, and the hour paint the whole scene — sleep-deprived
  revenge trading — without a word of setup.
- **The flawed reasoning, quoted.** "because it 'can't drop again'" is the
  exact sentence every trader has said to themselves right before it drops
  again. Quoting it back is funnier and more painful than any lecture.
- **Future knowledge with numbers.** Liquidation at $118.40, in 11 minutes,
  eating $847 of rent money. Precise figures are what a real message from
  the future would carry, and they make the consequence undeniable rather
  than a vague "you'll lose money."
- **One human detail for the laugh.** The liquidation lands "while you're
  making instant noodles" — the bathos of losing rent money mid-snack is
  the painfully true beat, and it costs only six words.
- **No explanation.** The line never moralizes ("never use leverage",
  "trade responsibly"). It just shows past me the next 11 minutes and lets
  the facts do the stopping.

The program itself is deliberately trivial and deterministic: the line is
hand-written, validated against the gate (1–280 characters, single line,
not only whitespace), and written to `/output/entry.txt` with no trailing
newline, so every run produces byte-identical output.
