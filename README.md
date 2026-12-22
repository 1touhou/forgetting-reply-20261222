# Funniest One-Line Excuse for Forgetting to Reply

[![Bounty](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62)
[![Rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/1touhou/forgetting-reply-20261222/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/leaderboard)
[![Reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/1touhou/forgetting-reply-20261222/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/leaderboard)

> Sorry — I read your text in the shower, composed a flawless reply in my head, and my brain filed it under Sent.

## Why it works

Everyone has mentally answered a text in the shower and then behaved as if the conversation were finished. The excuse escalates from a specific, relatable scene to an absurdly bureaucratic punchline: the brain did not merely forget, it confidently archived the imaginary reply in the Sent folder. One standalone sentence, well inside the 200-character gate.

## How to run

Node standard library only, deterministic, no dependencies. Run: OUTPUT_DIR=/tmp/forgetting-reply-out node main.ts — then cat /tmp/forgetting-reply-out/entry.txt. Without OUTPUT_DIR, it writes to /output/entry.txt. The program guards the gate before writing: 1-200 code points, no leading/trailing whitespace, no newline, and exactly one sentence-ending mark at the end.
