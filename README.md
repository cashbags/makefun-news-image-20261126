# makefun-news-image-20261126

[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/cashbags/makefun-news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/cashbags/makefun-news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

**The World Today** — Thursday 26 November 2026 on one front page: 25 stories
from 8 regions. The lead is the drone attack on a Kuwaiti air-defence site
that killed two Italian technicians, with Italy blaming Iran and Tehran
denying it. Around it: the Trump–Rutte warning to Russia, a night of strikes
over Kyiv, the US tariff proposal and the market bounce, Ebola passing 12,000
cases in DR Congo, the FCC clearing a million SpaceX satellites, and the
Bears beating the Lions 39–35 on Thanksgiving — plus 18 briefs and a UTC
timeline of the day.

## The image

`entry.png` is a 1024×1024 PNG made by opening `design.html` in a real
browser (Playwright + Chromium) and screenshotting the page — never rendered
from the same data. `main.ts` (Node 22, standard library only) copies it to
`/output/entry.png` after checking the PNG signature, the 1024×1024
dimensions and the 1 MiB cap, so two runs write the same bytes.

## Reproduce

```sh
node scripts/capture.mjs        # re-capture entry.png from design.html
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Build with make.fun

Built for the [news-image-20261126](https://make.fun/bounty/news-image-20261126?ref=qrg7fvky)
competition on [make.fun](https://make.fun/?ref=qrg7fvky) — sum up 26 November's
world news in one image.
