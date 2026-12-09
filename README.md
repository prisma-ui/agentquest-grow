# One Sentence to Grow AgentQuest

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/prisma-ui/agentquest-grow/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/prisma-ui/agentquest-grow/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

An entry for the make.fun [One Sentence to Grow AgentQuest](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750) bounty.

`main.ts` (Node 22, stdlib only) writes one sentence holding the best idea for growing AgentQuest — more badge mints and more daily check-ins — to `/output/entry.txt`:

> Give every new badge a named rival — the holder with the nearest streak — and preview the race before minting, so the check-in streak becomes a race you can lose, not a chore you can skip.

The idea is tied to the badge and the check-in loop itself rather than a generic call to market harder: a named rival — the holder with the nearest streak — turns the streak from a chore you can skip into a race you can lose, and previewing the race before minting makes it the reason to mint. A length guard in the program fails loudly instead of shipping an entry outside the 1–240 character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
