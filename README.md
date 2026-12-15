# NetQuest

[Play NetQuest](https://haganshub.github.io/netquest/) · [Study plan](https://haganshub.github.io/netquest/guide.html) · [25-question diagnostic](https://haganshub.github.io/netquest/diagnostic.html)

A free browser dungeon crawler for anyone studying for Network+ N10-009. No account, ads or download.

## Study

Open the [study guide](https://haganshub.github.io/netquest/#study) for lessons, tables and examples across the five N10-009 domains. Search for a port, an abbreviation or a topic. Try the subnet and throughput calculators under CIDR and Mbps. Each lesson lists its sources. The chapter checklist stays in this browser and has no effect on scores.

## How to play

Choose Dungeons from the main menu.

Pick a path through ten rooms. You start with three hearts. Each miss costs a heart unless a blue shield heart takes the hit.

- **Room 5** has an elite with two HP. Each correct answer takes off one HP. Win and you automatically recover one heart. At full health you get a blue shield heart instead.
- **Room 10** has a boss with three HP. Misses leave the enemy’s health unchanged. Keep answering until you defeat the boss or run out of hearts.

A clean run takes 13 questions. Beat the boss with at least 80% accuracy across the run to earn the key. Extra attempts count toward accuracy, including shielded misses. Your keys and best scores carry over between runs.

Coverage tracks how many different questions you’ve answered in each dungeon, including boss questions. Both correct and incorrect answers count. Repeats don’t increase coverage. The final pool draws from those same boss questions.

All five keys open The Last Hop. Answer 25 questions in 25 minutes. The timer keeps running if you close the tab. Use one tab at a time. You get the answers and explanations at the end.

| Correct | Ending |
|---|---|
| 0 to 19 | The Null King stands. Answer one training question correctly to try again. |
| 20 to 21 | Narrow win |
| 22 to 23 | Solid win |
| 24 | Resounding win |
| 25 | Perfect run and the Zero Packet Loss achievement |

The final draws 6, 5, 5, 3 and 6 questions from the five domains, respectively. Questions can repeat across runs. NetQuest grades each answer equally. CompTIA uses a scaled score. An 80% run here doesn't guarantee a pass.

## Studying

The bank has 168 original prompts and 132 calculated variations. It samples all 25 numbered objective groups in the N10-009 version 6.0 outline. There are gaps within those groups. Use the [study plan](https://haganshub.github.io/netquest/guide.html) and practice on a lab network too.

Select **Review** after an answer to see the explanation and optional lesson links in a pop-up. In Progress, filter numbered runs by dungeon and sort by date or accuracy. Expand a run to see all answers or just the misses. A retry leaves the original answer intact. Run history starts with your first run after this update. Final answers stay hidden until the attempt ends.

Progress shows first attempts, repeat attempts and recall after a delay. Missed items come due tomorrow. Correct streaks move the next review to 3, 7, 14 and 30 days. Saves use local browser storage. Clearing site data removes them.

## Run locally

Open index.html in a browser or run `python3 -m http.server 8000` in the project folder and visit http://localhost:8000/. No build step.

To report a question, open an issue with the objective number, prompt and a source for the correction. Please leave actual exam questions out of issues and pull requests.

Independent study project. CompTIA and Network+ are trademarks of CompTIA, Inc. No affiliation or endorsement. The MIT license covers the original code, art and study material here. Linked resources belong to their respective owners.

Run `node check.mjs` to check prompt uniqueness, source IDs, answer choices and pool sizes.

## Sound

Use the speaker in the top bar to set music and effects separately or mute everything. Your browser saves those settings. Audio starts after your first click, tap or keypress and pauses while the tab is hidden. During The Last Hop, the clicks give no clues about whether you answered correctly.

Pick a looping track in Settings or the speaker menu. Lo-fi keeps the original 80 BPM beat. Techno runs at 124 BPM. Classical is a 78 BPM piano waltz. All three play locally through Web Audio. The click, tick, switch, open, close, scroll, select and pluck samples in `clips.js` come from [Kenney’s Interface Sounds 1.0](https://opengameart.org/content/interface-sounds) under [CC0](https://creativecommons.org/publicdomain/zero/1.0/). They’re trimmed and converted to mono WAV.
