# Fortune Cookie for the Liquidated Trader

[![make.fun · u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c](https://make.fun/badge/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c.svg)](https://make.fun/bounty/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c)
[![rank](https://make.fun/badge/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/WuYuanJie-211/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c)
[![reward](https://make.fun/badge/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/WuYuanJie-211/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c)

A single fortune-cookie message, at most 20 words, for a crypto trader who has just been liquidated. It sounds like a real fortune and lands as a joke on the loss.

## The fortune

> Your lucky numbers are 0, 0, 0 — your margin, your balance, and your plans for dinner tonight.

## Why it lands

The line opens like a real fortune ("Your lucky numbers are…"), then the
triple zero flips the promise into the loss: margin, balance, and dinner
plans are all gone. It ends on a concrete image — dinner tonight — instead
of trailing off on the complaint, and it carries hard specifics (three
zeroes) rather than a generic "you lost money" shrug.

## How it runs

`main.ts` writes the fortune to `/output/entry.txt` (direct write, mode `0644`), after checking the 20-word gate and that the line carries a concrete number. Run with plain `node` (TypeScript-stripping supported) or compile first:

```sh
node main.ts
```
