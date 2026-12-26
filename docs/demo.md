# Product demo

Fill this in at stage 12. Link the video here and in the **Demo** section at the top of the README.

| | |
|---|---|
| Demo video | _not recorded yet_ (YouTube unlisted or Loom link) |
| Live app | _URL, or "local setup" with a link to the operator guide_ |
| Length | _3 to 5 minutes_ |
| Recorded on | _date_ |
| Data shown | _which dataset or documents, and confirm the audience has not seen them_ |
| Real vs simulated | _what is implemented, what is simulated, what is only proposed_ |

## What the demo is for

The demo shows **the value your product gives one real user**, not the list of things it can do. A viewer
should finish it able to say: *who* it helps, *what job* got easier, *how much* better, and *why they can
trust it*.

A feature tour ("here is the dashboard, here are the settings, you can also export…") shows effort, not
value. Every second on screen should move one user from their problem to an outcome they can act on.

## Structure (about 5 minutes)

| Time | Part | What to show |
|---|---|---|
| 0:00 to 0:30 | **The user and the pain** | Who they are, what they do today, and what it costs them in hours, money, errors or missed opportunities. Use one number from the brief or your research. |
| 0:30 to 1:00 | **Before** | A few seconds of the current way: the spreadsheet, the inbox, the manual check. Make the pain visible. |
| 1:00 to 3:00 | **One job, end to end** | Play the user doing one real task with your product, on data the audience has not seen, from input to a decision or output they would actually use. Narrate *why* each step matters, not which button you are clicking. |
| 3:00 to 3:45 | **Proof** | Your measured result against the baseline from `eval/results/`: accuracy, time saved, errors caught. Held-out data only. |
| 3:45 to 4:15 | **Trust** | Show one failure or uncertain case honestly and what the product does about it: abstains, flags for review, asks for approval, cites its evidence. |
| 4:15 to 4:45 | **Cost and reality** | Running cost per month from `docs/cost.md`, and what is real vs simulated. |
| 4:45 to 5:00 | **Next step** | What you would build next, or what a client would need to adopt it. |

## Do

- Pick **one persona and one scenario** from the brief and stay with them the whole time.
- Start with the outcome: say what the user will have at the end before you show how.
- Use real or realistic data. Name the source.
- Speak over the screen. Add captions (YouTube auto-captions are fine once checked).
- Show numbers on screen when you claim an improvement.
- Keep it under 5 minutes. Cut setup, loading and login.

## Don't

- Tour menus, settings pages or every screen.
- Say "and you can also…". If it does not serve the one job, leave it out.
- Use lorem ipsum, toy data or the data you tuned on.
- Use slides beyond one title card. The product is the slide.
- Hide failures or present simulated parts as working.

## Hosting the video

1. **Recommended:** upload to **YouTube as Unlisted**, or to **Loom**. Paste the link in the table above
   and in the README **Demo** section.
2. **Optional preview:** a short GIF of the key moment (under 10 MB) in `docs/media/demo.gif`, shown
   in the README.
3. **Do not commit video files** (`.mp4`, `.mov`) to the repository. They are large and bloat the
   history for everyone. `.gitignore` already blocks them.
4. Add the same video link to **stage 12** in your progress tracker so your peer reviewer and mentor can
   review it.

## Self-check before you submit

- [ ] A stranger can say who the user is and what job got easier, after watching once.
- [ ] One scenario, end to end, on unseen data.
- [ ] At least one measured result compared with a baseline.
- [ ] One honest failure or limitation shown.
- [ ] Cost and real-vs-simulated stated.
- [ ] Under 5 minutes, with voice-over, and the link works in a private window.
