# Design notes — news-image-20261126

## What the page is

A newspaper front page, 1024×1024, cream paper with a dark navy masthead
band, ink black with a single red accent and a gold rule. Masthead
"THE WORLD TODAY", the date THURSDAY · 26 NOVEMBER 2026 as the second-loudest
fact, a lead story with a drawn drone-over-skyline illustration, six boxed
stories in two rows of three, a UTC timeline strip, an "Also today" strip of
18 briefs in three columns, and a sources footer. Every illustration is
hand-drawn SVG geometry — no photographs, no copied artwork.

## Story list and sourcing (all verified by live web search, 27 Nov ~06:00 WIB)

Story count: 1 lead + 6 panels + 18 briefs = **25 stories**.
Regions: North America, South America/Caribbean (Puerto Rico), Europe,
Middle East, Africa, Asia, Pacific, plus space = **8**.
Fields: politics, conflict, trade, health, climate/weather, science, tech,
sport, culture.

1. **Lead — Drones kill two in Kuwait.** Thu 26 Nov: two Rheinmetall Italia
   technicians killed at an air-defence surveillance station; Italy and
   Kuwait blame Iranian drones; Iran denies any operation and offers a joint
   inquiry. A Kuwaiti officer and a Pakistani worker also hurt. The card
   hedges the attribution exactly as the sources do. Sources: Reuters
   (DUBAI/ROME dispatch, 26 Nov), AFP, Kuwait Defence Ministry, Italian FM
   Tajani — verified against 8 independent reprints of the same dispatch.
2. **Tariffs are back.** USTR proposed duties on 14 trading partners
   (announced Wed 25 Nov); Thu 26 Nov Asia and Europe stocks bounced as the
   duties will not stack on July's and likely start Feb–Mar. Sources: Reuters
   markets wires, Euronews.
3. **Thanksgiving, with an edge.** Thu 26 Nov Truth Social post (461 words)
   from Mar-a-Lago: Trump attacks liberals, immigrants and Somalis, and
   accuses his own Commerce Dept of "fake economic numbers" after Q3 GDP was
   revised to 4.3%; no evidence offered. Sources: Reuters, CBS News.
4. **A night of strikes.** Russia fired ballistic missiles + 113 drones
   overnight into 26 Nov; 7 hurt in Kyiv, 10 killed across Ukraine in a day.
   Ukraine struck a Transneft facility in Bashkortostan, Slavyansk-ECO
   refinery and Marinovka airfield; HUR says North Korea paused arms aid to
   Russia. Sources: Ukraine Air Force, General Staff, Kyiv Independent.
5. **Ebola passes 12,000.** DR Congo government data Thu 26 Nov: confirmed
   cases top 12,000 in the east, second-largest outbreak on record; fighting
   disrupts containment. Sources: government data, Reuters, WHO.
6. **A million satellites.** FCC authorised up to 1m SpaceX Starmind orbital
   data-centre satellites (announced 25 Nov); ESO statement 26 Nov warns
   astronomers. Hera's first close views of Dimorphos show DART's scar.
   Sources: FCC, ESO press release eso2614, ESA.
7. **Bears 39, Lions 35.** Caleb Williams to Rome Odunze, 6-yard TD with 3
   seconds left, Thanksgiving in Detroit; Bears 9–2, first in the NFC North;
   Gibbs 205 yards, 3 TDs. Rams beat Packers 26–13 Wed night. Sources: AP,
   Sky Sports.

Briefs (all dated 26 Nov unless noted):
- Gaza: Israeli strikes kill 9 incl. Hamas officials, third night running.
- ECB: Spain's Pablo Hernandez de Cos picked to succeed Christine Lagarde.
- Macy's Thanksgiving Day Parade postponed to Sat 28 Nov by a coastal
  storm — first postponement in its 100-year history.
- UK net migration falls to 77,000 in the year to June 2026, lowest since
  1997 outside the pandemic.
- Solomon Islands signs a treaty naming Australia its main security partner
  (Canberra, Wed 25 Nov, reported 26 Nov).
- Netanyahu trial: judges suggest prosecutors drop the only bribery charge
  (Case 4000).
- North Korea: Kim Jong Un urges wider tactical nuclear deployment.
- Puerto Rico Supreme Court cancels Luma Energy's grid contract.
- Judge blocks the FCC's early review of eight ABC licences.
- Nvidia: S&P puts the credit rating on watch; shares $149.30, down 3.9% Wed.
- Markets: Brent near $94; Bitcoin back above $60,000.
- Ibiza: diesel tanker Med Emre capsizes, one crewman dies.
- Germany arrests two Iraqi suspects over a synagogue-attack plot.
- Bogor, Indonesia: illegal gold-mine flood, 13 dead, 13 missing.
- Shenzhou-24 docks at Tiangong with Pakistan's Muhammad Zeeshan Ali, the
  station's first foreign visitor (launched 25 Nov, docked/reported 26 Nov).
- Nor'easter brings heavy rain, damaging winds and coastal flooding up the
  US East Coast.
- Strait of Hormuz: Iran's IRGC claims a supertanker was hit by a mine near
  Khasab (reports say).
- EU summit deadlocked on the ~€2tn budget; €45bn Ukraine loan debated.

## Timing caveat

This build ran at ~06:00 WIB on 27 Nov (23:00 UTC 26 Nov), so the day was
over everywhere. The content reflects news verified as of ~06:00 WIB 27 Nov.
Two items are dated by first report rather than by the event itself: the
Cairo tanker fire (crash Wed evening, death toll and driver arrest confirmed
Thu 26 Nov) is NOT on the image — it was cut for space and the briefs carry
the day's other disasters instead. The tariff proposal (announced Wed 25 Nov)
is on the image because the 26 Nov news is the market reaction to it, and the
panel says so. The timeline strip uses approximate UTC hours from reporting
times; the Bears game is labelled "Evening US" rather than a false precise
UTC hour.

## Verification

- Capture: `node scripts/capture.mjs` (Playwright + Chromium, headless).
  `entry.png` 1024x1024, 244,261 bytes (limit 1,048,576), PNG signature OK.
- Viewed at full size and at 300 px: masthead, date line, lead headline and
  all six panel headlines still read at 300 px; all 18 briefs, the timeline
  strip and the footer fit inside the 1024x1024 frame (first capture ran long
  and cut the footer off; layout was tightened and re-captured).
- Determinism: two runs of main.ts write byte-identical output
  (sha256 0e84c39bbba460cae10b6904d5374e6ef25ec136d6e0eaf97a3cce8e06a7f5f8).
