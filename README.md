# FanPulse

A finished project from the 2026 FIFA World Cup. FanPulse showed an AI's estimate of how each nation's fans might be feeling after every match.

**The moods are AI estimates, not measurements.** The AI worked from match scores and a small number of emoji reactions clicked on the site. It did not read fan posts or comments.

[Open FanPulse](https://fanpulse-blush.vercel.app)

## How it worked during the tournament

1. A scheduled job ran every 30 minutes and picked the matches that had kicked off in the past 24 hours.
2. It fetched each match's score from football-data.org.
3. It sent the score and any emoji reactions to an AI model (Llama 3.3 70B, run by Groq), which returned a mood, a score from -100 to 100 and a short comment for each team.
4. The results were saved in a Supabase database and shown on the dashboard and nation pages.
5. In the two hours before kick-off, the AI also estimated each team's mood in advance. The nation pages show the estimates from before and after a match side by side. Both come from the AI, so this does not measure accuracy.

![Diagram of how data moved through FanPulse during the tournament](fanpulse_architecture_flow.png)

## How it works now

The tournament is over, so the site reads a saved copy of the results in `src/data`. It no longer needs the database, the AI service or the football data service. The routes that collected new results are still in the code but switched off.

`data-backup` holds the complete export taken on 28 December 2026, including results the site does not show.

## Known gaps

- **17 of the 104 matches have no usable mood result, and 2 have a result for one team only.** For 8 matches between 12 and 14 June nothing was saved.
- For some knockout matches the team names were still blank when the AI ran, so results were saved under the name "null". For the semi-finals, third-place match and final, the AI was not given the score either. The site does not show any of these results.
- **Some estimates used an out-of-date score**, so a comment may not match the final result.
- **Four knockout matches were decided on penalties.** The data service added the shoot-out goals to the score, and the AI saw that total. The site now shows the correct scores, but the AI's comments are unchanged.
- **Eight predictions were made after kick-off.** They are in the backup but not on the site.

## Run it on your computer

You need [Node.js](https://nodejs.org). No accounts or keys are needed.

```bash
npm ci
npm run dev
```

Then open http://localhost:3000.

## Built with

Next.js, TypeScript, Tailwind CSS, Recharts, Supabase, Groq, football-data.org and Vercel.

`FanPulse_PRD_original_plan.docx` is the plan written before the build. The finished project differs from it: for example, it never used Reddit posts or Claude.
