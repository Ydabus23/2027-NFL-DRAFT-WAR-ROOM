# 2027 NFL Draft & Dynasty Analytics War Room (Universal v2.0)

**[🚀 Launch the Live 2027 NFL Draft War Room →](https://ydabus23.github.io/2027-NFL-DRAFT-WAR-ROOM/)**

An open-source, zero-backend interactive analytics dashboard for evaluating the **2027 NFL Draft offensive skill class (64 prospects across QB, RB, WR, TE)**—updated through the **December 12, 2026 Heisman Trophy Ceremony**.

Built as a single self-contained HTML/Tailwind/Chart.js application so anyone can run it locally or host it directly on **GitHub Pages**.

## What's New in v2.0
- **Universal Architecture:** Stripped of all league-specific hardcoding so any dynasty manager, analyst, or scout can customize scoring rules, draft formats, and prospect tags.
- **64 Prospects (Post-Heisman Update):** Includes 2026 regular-season finals, college career splits, Drafttek measurables (`HT`/`WT`/`Class`), PFF grades & YPRR, NFL.com official underclassmen declarations, and all four 2026 Heisman finalists (**Jeremiah Smith**, **Devon Dampier**, **Gio Lopez**, **Darian Mensah**).
- **Composite Analytics Score (0–100):** Position-normalized scoring blending Draft Capital & Consensus Rank (35%), Dynamic Fantasy PPG Percentile (30%), Position-Native Efficiency Percentile (20%), and PFF Grade (15%)—recalculated live whenever you change scoring settings.
- **Analytics Lab:** Interactive production-vs.-efficiency scatter matrix (clickable nodes open full player dossiers), positional tier depth chart, and dynamic efficiency leaderboards.
- **Head-to-Head Comparator:** 5-axis normalized positional percentile radar chart + side-by-side stat table with presets (e.g., *2026 Heisman 4*, *Top 4 QBs/RBs/WRs/TEs*).
- **Universal Mock Draft Simulator:** Supports 8/10/12/14-team leagues, Superflex or 1QB, Linear or Snake order, 2–4 rounds, AI draft logic, and CSV export.
- **Modular Team Layer (`config/sample_team_overlay.json`):** Export and import custom rankings, tags, notes, and team-specific pick/roster overlays via portable JSON without modifying the core app.

## Quick Start
## Quick Start
1. **Live App (No Setup):** Open the hosted dashboard directly at **[ydabus23.github.io/2027-NFL-DRAFT-WAR-ROOM](https://ydabus23.github.io/2027-NFL-DRAFT-WAR-ROOM/)**.
2. **Run Locally / Fork:** Clone the repo and open `index.html` in any browser, or serve it locally:
   ```bash
   python3 -m http.server 8000
   ```
   then visit `http://localhost:8000`.

## Data Sources
- **2026 Regular Season & Heisman Voting:** Official NCAA/Heisman Trophy final voting & box scores (Dec 12, 2026)
- **Measurables & Big Board:** Drafttek 2027 Big Board & Positional Rankings
- **Advanced Grades:** PFF seasonal grades & Yards Per Route Run (YPRR)
- **Declarations:** NFL.com 2027 Underclassmen Declaration Tracker

## License
MIT License — see [LICENSE](LICENSE).
