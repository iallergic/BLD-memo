# BLD Memo — a mobile-first 3BLD memory trainer

## Google Sheets dictionary sync

The Google Sheet is the master dictionary. The app reads `sheet-dictionary.json` from the same GitHub Pages site when it opens or when you tap **Refresh Sheet** (Matrix or Stats). A GitHub Actions workflow (`.github/workflows/sync-sheet.yml`) checks the spreadsheet hourly and updates the JSON only when one or more of the 576 associations change. There is also a manual **Run workflow** action in GitHub Actions.

**One-time setup:** In the Google Sheet, select **Share → General access → Anyone with the link → Viewer → Done**. This is required because GitHub Actions cannot access the owner's private Google Drive credentials. Do not grant editing permission. The app's dictionary snapshot is already in this public repository, so dictionary words are public regardless of the original Sheet sharing.

**Phone edits are never pushed to the Sheet.** Local overrides and practice progress stay in browser storage and take priority over refreshed Sheet words. Stats → Google Sheet shows the snapshot timestamp, differing pairs, and possible conflicts when a pair has been changed both locally and in the Sheet. **Export differences CSV** downloads the pair, Sheet value, app value, and conflict indicator for manual review. A full JSON backup still includes training history, overrides, and the last cached Sheet snapshot. Offline use falls back to the cached snapshot or bundled starter dictionary.

## Learning Path (frequency-first full coverage)

Open **Cards → Learning Path** for a structured, persistent walk through all **576** letter pairs. Six consecutive 96-pair tiers keep coverage understandable without restricting the dictionary. Choose **12, 24, or 48** associations for each study session; you can change that size at any time, and the next session resumes exactly where the previous one stopped. Sessions stop at tier boundaries rather than silently spilling into the next tier.

The path first shows the associations in the chosen sub-batch, then quizzes each distinct pair once (Again / Hard / Got it). Missed or hard pairs appear again at the end of the same session. You can pause and resume, revisit weak/due pairs without advancing the coverage cursor, or start another full cycle after reaching 576/576. The coverage counter counts first attempts; it is separate from the existing spaced-repetition mastery statistics. Ratings and images are shared with the existing Guided and Unlimited modes, and all Learning Path state is saved locally and included in JSON backup import/export.

**Frequency ranking:** The active dataset records full counts for every one of the 576 pair combinations from **1,000,000 seeded, randomly generated 30-move scrambles**. Each scramble is applied to a solved cube and traced separately with DF/M2 edge and UFR/Orozco corner buffers, using alphabetical cycle breaks. The learning path ranks pairs by equally weighted, normalized edge and corner memo-target frequencies. **44 pairs were not observed in either memo stream** and appear last with alphabetical ties; zero observations do not by themselves prove impossibility. The distribution is random-move, not exact uniform random-state sampling. Source and tests: `scripts/simulate_scramble_frequency.js`. The complete ranked tiers and measured counts are published in [`frequency-ranking.csv`](frequency-ranking.csv), which can be inspected or downloaded.

## Features
- **Guided cold retrieval:** no previews. Choose Learned / practiced, Due, Weak, All dictionary, or Mixed; optionally focus on a first letter. Sessions contain 6, 12, or 24 distinct pairs, without frequency cutoffs. Both directions (default) tests every pair as pair → image and image → pair in separate shuffled passes; either direction can also be practiced alone. Rate yourself after revealing. The weaker result schedules each pair once, so immediate reverse recognition cannot inflate mastery. No immediate retries; missed pairs return through the review schedule. Pause/resume, backups, and cloud sync retain the session. Older saved guided sessions can resume their pairs without previews. Learning Path remains the place for previewing new images. Duplicate words may correspond to several pairs; compare against the intended pair when rating.
- **Matrix reading lists:** choose Top 24/48 M2 edges, Top 24/48 UFR corners, or the deduplicated combined Top 48 set from the Matrix dropdown. In Browse, see all selected letter-pair associations together in frequency order, with no first-letter row switching; tap any association to edit it. The My Memo frequency list is available there too. The selected matrix filter persists locally.
- **Unobserved pairs on the matrix:** the complete 1,000,000-scramble simulation includes zero-observation flags for all 576 pairs (125 edge-zero, 184 corner-zero, 44 zero in both events). Browse and full matrix support separate filters. A zero count in this finite simulation is not automatically proof of impossibility.
- **Combined Top 48** deduplicates overlapping edge and UFR corner pair labels, for a total of 76 unique associations.
- **Realistic 3BLD frequency:** precomputed ranks from 1,000,000 seeded random 30-move scrambles, physically applied then traced using Speffz lettering, DF (U) for M2 edges and UFR (C/J/M) for Orozco / 3-style corners, with alphabetical break-ins. Top 24/48 lists in Cards, Memo, and Stats use the refreshed measured counts. These are random-move scrambles (not WCA uniform random-state samples). M2 even-target execution adjustments do not change memo targets.
- The frequency data was generated offline, not by storing your own memo or uploading any practice history. Your custom word edits and existing review progress remain local.

### Simulation basis
Uses the same Speffz face-letter layout and memo tracing convention as [blindcube](https://github.com/lukacslacko/blindcube) (MIT-licensed reference); cycle breaks always select the alphabetically earliest unsolved piece. Simulated percentages are share of complete memo pairs (not probability per solve); trailing odd targets are not paired. Ranking is not a guarantee of mathematical impossibility for unobserved or lower-ranked pairs.

- **Letter groups:** focus on one first-letter group (A through X; 24 pairs each) in Cards and Memo.
- **Most encountered:** log pairs from actual cube memos in Stats to build a personal top-48 practice set (not an unverified universal frequency list).
- All 576 Speffz-style A–X letter pairs, each with a **short, distinct, one-word starter image**. The suggestions are curated and rule-based, not AI-generated on the fly, and they're meant to be replaced when you have a better idea.
- Row-by-row mobile dictionary and scrollable complete 24 × 24 matrix.
- Edit any association and add optional visual detail.
- Weighted flashcard practice with Again / Hard / Got it feedback.
- Visual-sequence memorization and letter-pair recall drills.
- Progress dashboard, editable trouble pairs, JSON export/import, and device-local storage.
- Installable PWA, offline after initial hosted visit.

## Publish using GitHub Pages (no build system)
1. Make a GitHub repository, such as `bld-memo`.
2. Put the **files in this folder** in the repository root: `index.html`, `manifest.webmanifest`, `sw.js`, and three PNG icons. (README.md is optional.)
3. In GitHub, visit **Settings → Pages**, select **Deploy from a branch**, `main`, `/(root)`, and save.
4. When your site's URL is active, open it in **Safari** on your iPhone. Choose **Share → Add to Home Screen**, enable **Open as Web App**, and tap **Add**.

Notes:
- This download is the ready-to-publish website, not a hosted URL. GitHub Pages or another static host is needed for installation, reliable browser storage, and offline caching.
- Saved associations and review scores remain in the browser on the device, **not on GitHub**. Export a backup periodically. Installing the app in a separate browser context may result in separate storage; export/import is provided for migration.
- Do not use private/incognito browsing if you need data preserved.
- The short suggestions are just mnemonic starting points; for blind memo, personal and vivid imagery beats any universal word list.## UFR corner buffer

Corner observation labels, frequency rankings, Guided corner pools, CEEC corner pools, and newly generated corner sequences use UFR (Speffz C/J/M). Edges remain DF (U/K). All 576 dictionary entries and saved pair ratings are retained. A zero label means unobserved with this buffer and tracing convention, not a universal impossibility; same-piece twist memo may produce pairs outside ordinary 3-cycle cases.

Regenerate the active data with `node scripts/simulate_scramble_frequency.js 1000000 20261024`, then `node scripts/export_frequency_ranking.cjs`. Run `node scripts/test-ufr.cjs` and `node scripts/test-guided.cjs`.
