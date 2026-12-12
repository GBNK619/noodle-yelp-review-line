# Strategy

The brief asks for one Yelp-style line spoken by a single pack of instant
noodles about the person who keeps boiling it at 2 a.m. instead of going to
bed, judged head to head on voice, specificity, wit, and how cleanly the joke
lands inside 199 characters.

Choices made for this entry:

- **Rating first.** The line opens with a two-star verdict in glyphs, the way
  a review platform shows the score before the complaint, so the Yelp frame
  is established in the first five characters and the rest of the budget can
  go to detail.
- **One particular night, not a generic habit.** Instead of a stock grumble
  about late-night snacking, the complaint stacks three concrete facts from
  the scene: it is already the third packet this week, the meal happens
  standing over the kitchen sink, and the eater searches the health question
  while the noodles are still in front of him. Each detail is the kind of
  thing a judge can picture, and together they sketch a whole life pattern
  without naming it.
- **The packet talks back.** The middle beat gives the noodles a wounded,
  present-tense reaction to being researched like a hazard, which keeps the
  voice inside the packet rather than sliding into a human narrator
  describing a snack.
- **Payoff as a condition, not a pile-up.** The closing clause withholds the
  full five stars over one small missing piece of crockery. That turns the
  rating into the punchline: the low score is not about taste or nutrition,
  it is about being eaten out of the pot, and the condition is so modest
  that it reads as both a joke and a genuine reviewer's terms for returning.
- **Length discipline.** At 182 of 199 characters the line leaves a small
  margin under the gate while still carrying a setup, a turn, and a payoff,
  rather than padding to the limit.

The program itself is deliberately plain: fixed copy, a gate check (UTF-8,
1 to 199 characters counted per code point so each star counts once, exactly
one line, not only white space, exact expected length), a write to
`MAKEFUN_OUTPUT_DIR/entry.txt`, and a read-back comparison so a silent write
problem fails loudly instead of entering the wrong text.

## Validation

Ran main.ts twice from a foreign working directory; output byte-identical, 182 characters, one line, within the 1-199 gate.
