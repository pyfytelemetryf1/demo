# User Guide

## 1. Quick Start

Install the app from the Microsoft Store and launch it. The first start creates a default configuration (network ports, capture preferences) and shows a short installation note. You can change the settings, and create a Desktop shortcut, from **Telemetry & Settings > Listener settings**.

The main screen shows a status bar confirming the app is active. Press the indicated keys to open the menu for analysis, settings, and more.

For a map of every menu and screen, see [13. App menus at a glance](#13-app-menus-at-a-glance).

### How the PyFy Telemetry App Works

1. **Start the app**: Open PyFy Telemetry F1 on your PC. It waits for the game to start.
2. **Start the game and drive**: Race in F1 25 on PC or Console, as you usually would. Just starting out? Complete the one-time in-game [telemetry setup](#2-setting-up-f1-25-and-your-sim-racing-software).
3. **The app captures telemetry automatically**: Data for every lap and every corner is recorded locally while you drive.
4. **Get insights immediately after the race**: After the chequered flag, select **Latest Race: Charts & Analysis** and see exactly where to find lap time on your next drive.

## 2. Setting Up F1 25 and Your Sim Racing Software

The app sits between your game and your sim racing software (e.g., Simagic SimPro Manager, Simhub, or similar). The game sends telemetry data to the app, and the app forwards it to your sim software - so your wheel display, dashboard, and other peripherals continue to work normally.

### In-game setup (F1 25)

1. Open the **Settings** menu in F1 25, then find the **Telemetry** settings
2. Set **UDP Telemetry** to **On**
3. Set **UDP Port** to **20774** (the app's default listen port)
4. Set **UDP Send Rate** to **60Hz** for best accuracy
5. Set **UDP Format** to **2026** or **2025** - both are supported. The app follows either format depending on what the game sends, and picks up a change of format with every new (race) session.
   **Note:** Use the 2026 UDP format when driving 2026 regulations cars, as that enables capturing new 2026 fields such as Boost mode and SMode. The 2026 UDP format fully supports 2025 regulations cars, so it allows driving both regulation years. 

### Sim racing software setup

In your sim racing software, set the telemetry input port to **20775** (the app's default forward port). The app receives on 20774 and forwards to 20775 - your software reads from 20775 as if the game were sending directly.

If your software already uses a different port, consider changing it to `20775` or change the app's forward port in Settings to match.

If another program already uses the app's listen port, the app shows a critical message naming that port. Change the listen port in **Telemetry & Settings > Listener settings** (and the game's **UDP Port** to match), or close the other program.

### If you don't use sim racing software

The app works fine on its own - it captures and analyzes telemetry regardless of whether forwarding is active. The forward port setting can be left default.

### Console setup

If you play F1 25 on a console, run the app on a separate Windows device on the same local network (e.g. on a laptop). Two additional settings are required:

1. **In the app**: enable **[Console support] Allow broadcast IP** in **Telemetry & Settings > Listener settings**. You'll be prompted to allow a Windows Firewall exception - accept it so the app can receive data from other devices on your network.
2. **In F1 25**: go to Telemetry Settings and set **UDP Broadcast Mode** to **On**. This broadcasts telemetry to all devices on your local network.

All other settings (ports, capture preferences, etc.) remain the same as the PC setup above.

## 3. Capture Your First Telemetry

Start the app before launching a session in F1 25. The app auto-detects when a session begins and starts recording. When the session ends (or you exit), it saves the data automatically.

Once a race is completed, the app will display an action on the bottom bar `Latest Race: Charts & Analysis` which you can use to generate analysis charts and prepare an LLM-debrief package to drag & drop into your preferred LLM. You can also use the app menu at any point to view analysis charts or prepare the LLM-debrief package - see the sections below. 

After your session, you can also find output files in your `telemetry_logs/` folder which you can open from the app menu:

- **`{Date}_{Track}_{Session}_laps.csv`** - one row per lap
- **`{Date}_{Track}_{Session}_turns.csv`** - one row per turn per lap (only for tracks with corner-level support)

The app refers to these files as processed telemetry files or CSV telemetry files.

### Raw telemetry capture (recommended)

By default, the app also saves a raw binary capture file in `telemetry_logs/raw_telemetry/`. This is the complete telemetry stream from your session.

**Why keep raw captures:** These allow you to regenerate your session telemetry data at any point in the future using newer features (and potentially fixes) from newer versions of the app (useful when corner-level support improves or new features are added). They also enable generating lap plots (5-panel telemetry charts with brake/throttle, steering and lateral G, speed, gear shifts).

Every other chart in the chart analysis will still work without these, including the feature that bundles the data for third-party LLM analysis. 

**Disk space:** A raw capture is about 0.2 GB for a 15-lap race. If disk space is tight, you can disable raw capture in Settings - but you'll lose the ability to regenerate sessions later or to generate lap plots.

## 4. View Analysis Charts

Once you've recorded your session, the best way to analyze the data and get actionable insights/coaching tips is to either generate analysis charts from the data, or prepare an LLM-debrief package for your preferred LLM. From the menu, select **View analysis charts**. This creates a curated set of actionable performance charts from your session data, which focus on concrete turns or turn complexes to improve, and **how** to improve them (by looking at consistency, pace, technique, and race management).

The app identifies four categories of immediately actionable improvements: 

1. **Consistency** improvements for specific turns/complexes (this is race pace recoverable **right now**) - *Time Left on Table* chart. 
2. **Pure pace** improvements compared to a reference (this is where you can find more over a single lap) - *Time Gained/Lost per Turn vs. reference* chart. 
3. **Race management** improvements (race start, ERS management, tyre management, traffic & incidents handling). 
4. **Technique** improvements (which are the key to improving turns/complexes identified in #1 and #2) via specific drill-downs into braking points, braking modulation, throttle application points, throttle modulation, gear shifts, racing lines, entry/apex/exit speeds per turn. 

### Quick start

1. The Charts sub-menu starts by showing your available tracks and sessions - pick one (using arrow keys or by typing a number; `B` goes back a step). Every track you have driven is listed; sessions on tracks without corner-level support cannot be analyzed yet.
2. Charts are then generated and placed into your `telemetry_logs/analysis/` folder. The app auto-selects clean laps and highest yield turns based on your specific measurements, driving style, and results within that particular session
3. The chart reel opens automatically in your browser when ready - page through with the left and right arrow keys
4. Switch back to the app to compare with a baseline session, change the highlighted turns and generate again, open the charts folder, or return to the main menu.

### Single-session vs. comparison mode

- **Single session (recommended)**: Analyzes one session against the coaching categories above (consistency, pace, race management, technique). Additionally compares your session data with established reference lap times, so you can see where you're behind, where you're ahead, and what needs changing. 
- **Reference lap**: when available (depending on track and session type), overlays the track's shipped reference lap on your charts as guidance. See [Reference laps](#reference-laps) below for details.
- **Comparison** (two sessions on the same track): Adds cross-race delta charts showing exactly where you gained or lost time between sessions. Use this mode to track your own progression between sessions. Choose **Compare to a baseline session** after the charts are generated, then pick a session, or let the app pick the fastest one (lowest median lap), or the next-fastest when this session is already your fastest.

### Reference laps

The app ships a reference lap for each supported track and session type (Qualifying and Race): a clean lap driven in dry conditions on Soft tyres with a light fuel load (1-4 laps' worth of fuel). It is drawn on your charts as a purple dashed line.

The reference is meant to be an achievable but challenging target. Aim for a session's median lap to be at or below the reference, not for every lap to beat it. A median at that level should be enough to win against AI difficulty ~95-100 offline, and to potentially be competitive in the Gold and lower half of Elite divisions of Ranked multiplayer. The `Time Gained/Lost per Turn` chart highlights the top 3 corners where your delta to the reference is largest; this is different from the `Time Left on Table` chart, which highlights the top 3 where you lose the most to your own best.

The **Clean Lap Times Progression** and **Time Gained/Lost per Turn** charts adjust the reference's time to the fuel load and compound of your median lap, so the reference stays a fair target in longer races on Mediums or Hards.
The technique, consistency and battery charts compare your braking points, brake modulation, gear shifts, throttle, racing lines, corner speeds, ERS deployment and harvesting with the reference's own data. However, the reference points on these charts are not adjusted for a heavy fuel load or other compounds. When you ran a different compound, these charts label the reference with "soft tyres" as a reminder.

Always expect a gap to remain on a wet track, with a damaged car, or occasionally with assists on.

### Menu options explained

- **Highlighted turns**: The turns that get detailed technique charts (brake traces, throttle traces, speed, racing lines). The app picks the highest-impact turns, where you lose the most time. After the charts are generated, choose **Change the highlighted turns** to pick others: enter e.g. `1,5,6+7` (use `+` for chicanes treated as one complex), or press Enter to keep the highest-impact turns. The charts are then generated again.
- **Laps included**: Chosen for you. Inlaps, outlaps, standing start laps and safety car laps are excluded so only representative laps are analyzed; they are still shown and analyzed in separate charts. 

### Highest-value charts

- **Time left on table** - Shows how much time you're losing per turn compared to your own best. This is race pace recoverable right now. The biggest bars are your highest-priority improvement areas.
- **Time Gained/Lost vs reference/vs second race** - Waterfall chart showing where you gained or lost time against the reference lap (or against another one of your own sessions), turn by turn.
- **Braking/throttle consistency** - Scatter plots of your braking point vs reference and throttle commitment distances vs reference. Tight clusters mean consistent execution; wide spread means you're losing time to variability.
- **Standing start analysis** (Race/Sprint) - Reaction time, traction, throttle application, and position changes off the line.
- **Lap time progression, lap times per stint, fuel-normalized lap time** - shows your lap time medians, slowest/fastest per stint, and normalizes lap time with fuel load (especially useful when comparing raw pace between 2 sessions that had different number of total laps (e.g. Medium vs Long races)).
- **Racing line** (per focus turn) - Spatial view of your line through the turn, with all clean laps overlaid, drawn from the driver's view (entry at the bottom heading up). Shows apex consistency and exit trajectory. With a reference lap selected, the reference line is drawn purple and dashed over your laps.
- **Technique traces** (per focus turn) - Overlaid brake, throttle, speed, and gear traces for all clean laps. Shows exactly how your inputs vary lap-to-lap. With a reference lap selected, its trace is drawn purple and dashed on the same distance-into-the-corner axis. A dotted vertical line marks the corner's apex, the same point on every lap.
- **ERS deployment, harvesting, and battery lifecycle** analyzed per straight/run down to each turn vs the reference, and lap-over-lap. Shows battery deployment and recharge/recuperation patterns, and provides insights into single lap tactics (deployment vs harvesting zones) and race-level strategy (battery drain patterns lap over lap).
- **Scorecard** - The first chart in the set: a summary card with session context (AI difficulty, assists, weather, positions), your technique and consistency scores, and two opportunities - the corner(s) or complexes where you lose most time against your own best lap, and the corner(s) or complexes with the biggest gap to the reference. Scores measured per corner are shown as a percentage of corners inside the band, with the corner most worth working on named. Can be used for an at-a-glance overview of your strengths and opportunities within the session.

The full chart set also includes: tyre degradation vs. tyre age (where at least one stint has five eligible laps; lap 1, in-laps, out-laps, or safety car laps aren't eligible), tyre temperature window scoring, and full-lap telemetry overlays (fastest vs. slowest). The LLM-debrief package additionally contains advanced physics charts (yaw rate and longitudinal G traces) per highlighted turn, for the model's incident analysis.

## 5. Prepare an LLM-Debrief Package

From the menu, select **Prepare LLM-debrief package**. This generates all the analysis charts and bundles them with your CSV data and an analysis skill file into a single ZIP file, ready to upload to an AI for a coaching report. 

Use this option when you prefer an LLM's help to pinpoint and interpret the data for you - directly from the charts produced by the app. The LLM will identify three precise actionable insights you can apply right away in your next session, and it will also pinpoint precise technique changes you will need to correct and an estimated time you will recover by implementing each change. 

The skill file is specifically designed to extract repeatable, consistent, high-value coaching tips from the LLM, by providing it a precise framework for analysis and how to evaluate and explain it step by step, together with accurate, machine-consumable telemetry analysis (the app pre-generates and prepares the relevant telemetry analysis and charts, including metadata that helps LLMs precisely read the data). The embedded LLM skill is designed to ensure that the LLMs produce meaningful advice and analysis, with the most accurate in-depth understanding of the data possible. 

**Note:** The app does not use any LLM and does not connect or send data to any LLM. The prepared zip file is a package that can be drag & dropped by users into their preferred web-based LLM (or the LLMs suggested by the app, since those have been tested to work with the analysis skill). Interactions with the LLM happen outside the scope of the app and are subject to the particular LLM terms of service. 
The app will help as much as possible by opening two windows for you side by side: the web-based LLM of your choice, and the File Explorer with the zip selected, ready for dragging and dropping. 

### Quick start

1. Pick your track and session - same flow as chart generation
2. The app creates the ZIP in its own subfolder per session under `telemetry_logs/llm_debrief_packages/`
3. Choose how to send it: if you pick Claude or ChatGPT directly from the menu, the app helps as much as possible by opening the LLM web page with a short message prompt ready, and also opening the file explorer with the zip file selected and ready for dragging and dropping into the prompt window. 
    Alternatively, choose **Open the ZIP folder to drag & drop** so you can drag & drop the zip file into any other LLM web service you typically use. The app provides you a suggestion for a prompt message to write. 
    **Note:** This requires you to already have an account/subscription with the LLM service, and for you to already be logged into your account in your default web browser. 
4. Drag and drop the zip file, and send it together with the prefilled prompt message. You are now on the web platform of the specific LLM, no longer in the app. 
5. The LLM will produce a written coaching report with actionable tips. The file can be downloaded or read directly in the browser. 
6. You can ask the LLM follow-up questions of any kind based on your session and data. 
7. Return to the app to compare with a baseline session, change the highlighted turns and prepare the package again, or return to the main menu.

### How to use the ZIP

1. Open **Claude Opus 5+**, **ChatGPT 6+**, or a model of the same category
2. Drag and drop the ZIP file into the chat
3. Ask: *"Please follow the instructions in the zip file to help me analyze my F1 telemetry, thanks!"*
4. Review the analysis, then follow up with any questions, for example: *"Can you show me charts from the zip file that support the key priorities you've identified?"*

**Tip for ChatGPT users:** Use stronger wording to get the full structured analysis: *"Please follow the instructions in the zip file to analyze my F1 telemetry. Please systematically go through the thinking phase and output phase exactly as instructed to produce the precise intended structure, thanks!"*

The ZIP contains:

- **`F1_DEBRIEF_SKILL.md`** - the LLM telemetry analysis skill (the AI reads this first)
- **`charts/`** - all generated chart PNGs plus an LLM-specific summary of the data and chart manifest
- **`data/`** - laps and turns CSVs plus field/schema documentation
- **`reference/`** - the reference lap's own telemetry, if available (see [Reference laps](#reference-laps))

### Providing additional context

You can also provide the LLM additional context (e.g. `It was the first time I raced without assists at this track. Braking felt off at a few key corners.` or `In the first race, I was just getting oriented on this new track so I was using racing line, in the second race I disabled racing line and I was pushing hard to find the limits of grip, therefore I crashed out on Lap 7.`), or ask it for specific follow-ups: `I'm not comfortable with my braking point at turn T3, how does it look from the data, and what should I focus on to improve my confidence at that turn?`). 

## 6. Generate a Per-Lap Telemetry Plot

From the menu, select **Generate per-lap telemetry plots** and pick a session from the list. The app plots your telemetry and automatically opens the reel. Each lap produces a high-resolution 5-panel chart showing the full telemetry trace across the lap distance (brake and throttle inputs, steering angle, lateral G-force, speed in km/h, gear), with colored bands marking the turn zones from entry to exit. Additionally, each lap gets a heat track map drawn against the reference lap, showing where it was either faster or slower than the reference. On tracks without corner-level support, the plot has no turn zones and the track map no reference.

**Requires a raw capture file** (`.bin`). Once the plots are ready, you can change the plotted laps (either a single lap, e.g. 3, or a range of laps, e.g. 1-5) or the selected car.

A recording isn't showing in the list? Select **Regenerate session data with the latest features** from the main menu.

## 7. Review Your Telemetry Data

From the menu, select **Open telemetry logs folder** to browse your output files.

### What to look for in the laps CSV

Open a `_laps.csv` file in any spreadsheet app (Excel, Google Sheets) for a quick at-a-glance review of your session. The most useful columns to scan:

- **lap_time** / **sector times** - your pace progression across the session
- **session type, track info** - track and whether this was a FP/Quali/race session
- **session_mode** - `ONLINE` or `LOCAL`. Empty values, or sessions recorded before this column existed, should be read as unknown
- **ai_difficulty** - the AI level you raced against. Not meaningful in an ONLINE session
- **position** - where you finished each lap
- **total_participants** - number of cars on the grid at the start of the session (the denominator for `position`)
- **ai_participants** / **player_participants** - how many of those were AI, and how many were human players
- **gap_behind**, **gap_ahead** - the gaps to the car behind and in front. 
- **tyre_compound** / **tyre_age_laps** - stint strategy and tyre age
- **assists_any** - whether any assists were active (you can find the exact assists that were used in further columns)
- **damage_any** - whether you picked up damage (you can find the exact damage and severity in further columns)
- **weather and time of day** - session conditions
- **lap type** - whether this was an inlap, outlap, safety car lap, standing start lap etc. 
- **flashback used/enabled** - whether flashbacks were enabled and whether they were actually used on a particular lap. 
- **lockups_count** / **spins_count** - how clean your driving was
- **traffic conditions** - whether you were stuck in traffic for a particular lap, whether DRS was used, whether the car behind had DRS activated
- **track_limits_violations** - rule infringements

See [CSV_OUTPUT_FORMAT.md](CSV_OUTPUT_FORMAT.md) for the complete field reference.

### Which laps are recorded

When raw capture is enabled (the default), the app stores every telemetry packet the game sends, so regenerating a session with a newer version of the app can add bug fixes, corrections, and features to the rebuilt CSVs, charts, and optionally the external LLM analysis. 

Starting in 0.3.3, raw captures for new sessions are stored in a much more efficient format, saving about 3-4x the previously required disk space from versions 0.1.0 - 0.3.2 (for example, a 5-lap race that required ~200 MB of disk space should now only require ~60 MB). Captures recorded by older versions of the app can be converted to the latest format using **Compress older captures** in the main menu (it will only appear while there are still older raw capture files on disk that have not yet been converted).

The laps CSV keeps a row for every lap you drive, including an incomplete lap which you didn't finish either because you retired, quit to the menu or closed the app. There are a few edge cases in which a lap is excluded:

- a lap where you chose `Return to the garage` in the game menu (for example in Practice sessions)
- a lap in which no sector was completed, unless the car was damaged, so an early crash is still captured for analysis purposes
- the cool-down lap after a race's final lap
- the part of a lap undone by a flashback that rewinds into the previous lap: the lap you drive again replaces it

However, the turns CSV keeps corner data also for unfinished laps (including laps not stored in laps CSV), unless the specific track you are driving currently has no corner-level support (see [Turn-level telemetry support](#10-turn-level-telemetry-support)). There are a few edge cases in which a turn is excluded:

- the corner you are in when the session ends or you quit
- corners undone by a flashback: the ones you drive again replace them, marked `retried_with_flashback`
- corners for a Practice or Time Trial lap where you chose `Restart lap` in the game menu

### The turns CSV

The `_turns.csv` contains per-turn detail: braking points, apex speeds, throttle commitment, racing line coordinates, tyre temperatures, and more. This data is dense - it's most useful when consumed through the analysis charts rather than viewed directly.

A few fields worth checking directly:

- **position_entry** / **position_exit** - position changes through corners (useful for reviewing race battles)
- **time_at_entry_ms** on the **RaceStart** row - your standing start reaction time in milliseconds
- **basic setup per turn** - differential, brake bias. 
- **max throttle, max brake** - throttle and brake profile through the turn. 
- **lockups and spins severity per axle** - lockup and wheelspin profile through the turn. 

## 8. Regenerate Session Data

From the menu, select **Regenerate session data with the latest features**. This regenerates every session from its raw capture with the current version of the app, so all your sessions get the latest fixes, features and corner-level analysis support.

The screen shows how many sessions will be regenerated and an estimate of how long it takes. Choose **Confirm** to start.

When it finishes, the previous versions of your session files are in the `old/` subfolder of the telemetry logs folder. Nothing is deleted. Sessions without a raw capture are left as they are.

Regenerating needs raw captures, which the app records by default. Keep **Record raw telemetry** on in **Listener settings** to be able to regenerate your sessions with future versions of the app. This allows you, for example, to drive on a track that doesn't yet have corner-level analysis support, and later regenerate the session with a newer version of the app to analyze it.

## 9. Changing Listener Settings

From the menu, select **Listener settings**. Up/Down moves through the values on the right and Enter changes the selected one: a setting that is on or off flips, a port or address is typed in place (Esc cancels). Changed values stay yellow until you select **Save and restart app**, which saves them all and restarts the app with them. **Back** with unsaved changes asks whether to keep editing or discard them.

- **Listen port** - the port the game sends telemetry to (default: 20774). Change this if the game is configured to send on a different port.
- **Forward port** - the port your sim software reads from (default: 20775). Match this to your software's input port.
- **Record raw telemetry** - records every packet the game sends. On by default (recommended).
- **Dash patch: gap behind on the fuel gauge** - replaces the fuel display on your dash (e.g. Simagic FX Pro) with gap-behind data, so you can see the gap behind at a glance. Off by default.
- **[Console support] Allow broadcast IP** - enable if you run the game on a different machine than the app. Off by default (localhost only).
- **[Console support] Forwarding IP address** - the IP address of the device running the dash or sim software that should receive telemetry packets from this app (127.0.0.1, this PC, by default).
- **Desktop shortcut** - **Create/Repair** creates the desktop shortcut, or repairs one that lost its icon, at once (Microsoft Store version).

## 10. Turn-level telemetry support

The app includes turn-level analysis and reference data (see [Reference laps](#reference-laps)) for 24 tracks: Abu Dhabi, Austria (Red Bull Ring), Bahrain, Baku (Azerbaijan), Barcelona (Catalunya), Brazil (Interlagos), Hungary (Hungaroring), Imola (Emilia-Romagna), Las Vegas, Madrid (Madring), Melbourne (Australia), Mexico, Miami, Monaco, Montreal (Canada), Monza (Italy), Qatar (Losail), Shanghai (China), Silverstone (Great Britain), Singapore, Spa (Belgium), Suzuka (Japan), United States (Texas, COTA) and Zandvoort (Netherlands).

More tracks and refinements to existing tracks are added with each release. 

For tracks without that data, the app still records lap-level telemetry (lap times, tyre data, etc.), but turn-by-turn analysis is not available until a future version adds support; at that point, you can regenerate your sessions to add turn-level analysis (see [8. Regenerate Session Data](#8-regenerate-session-data)).

## 11. Output Files Reference

All output goes to your `telemetry_logs/` folder.

| Location | Contents |
|----------|----------|
| `telemetry_logs/` | Per-session `_laps.csv` and `_turns.csv` files |
| `telemetry_logs/raw_telemetry/` | Raw binary capture files (`.bin`) |
| `telemetry_logs/analysis/` | Analysis chart sets, one folder per session, a numbered subfolder per set of highlighted turns or baseline, each with a `reel.html`. A set is drawn once and shown again while nothing it depends on changed |
| `telemetry_logs/llm_debrief_packages/` | LLM-debrief packages (ZIP), laid out like `analysis/` |
| `telemetry_logs/plots/` | optional, high-resolution lap telemetry plots: one folder per session, a subfolder per car and laps, each with a `reel.html`; plots made before 0.3.4 are in `plots/old/` |
| `telemetry_logs/old/` | Previous versions of session files, moved there when you regenerate |
| `telemetry_logs/cache/` | The app's index of your sessions and captures. It's rebuilt automatically if deleted. |

File naming follows the pattern: `{YYYY}_{MM}_{Mon}_{DD}_{Track}_{Session}` (e.g., `2026_01_Jan_30_AbuDhabi_Race_laps.csv`).

For complete CSV field documentation, see [CSV_OUTPUT_FORMAT.md](CSV_OUTPUT_FORMAT.md).

## 12. Coaching/Analysis Chart descriptions

**Scorecard.** At-a-glance session overview. Session context and stats, difficulty and assists, high-level outcomes, race start scores, aggregated technique scores, aggregated consistency scores, biggest opportunities to improve next.

**Lap times progression.** Lap time vs lap number, with your median and the reference lap. The median is always a lap you drove, so it can be used as the target to improve on (with the reference as the goal). When a race has more than one stint, each stint is highlighted and labelled with its tyre compound. In-laps, out-laps and safety car laps are excluded. Metrics: fastest, median, slowest, range.

**Lap times per stint.** One panel per stint showing lap times progression on each compound. Metrics: fastest, median, slowest per stint.

**Lap times vs tyre age.** Fuel-normalized lap time against tyre age, one trendline per stint fitted to its eligible laps (lap 1, in-laps, out-laps, or safety car laps aren't eligible). Indicates the tyre degradation rate.

**Fuel normalized pace.** Every lap corrected to the lightest fuel load seen across both races, using a known per-circuit rate. Metrics: fuel-adjusted fastest/median/slowest, and the correction applied in ms/kg.

**Excluded lap times.** The laps excluded from the clean set and why: first lap, in-lap, out-lap, safety car, damage, invalid. Each bar is labelled with its gap to your median lap (dashed line).

**Standing start analysis.** Composite: speed+gear overlay, throttle application, rear wheel slip, reaction time bar. Metrics below: traction apex, T1 approach, position delta, wheelspin count.

**Time left on table.** Bar chart showing median time lost vs personal best per turn, sorted by potential. The biggest bars are where the most time is lost to inconsistency. One per race.

**Time Gained/Lost per Turn vs the reference (or vs another session).** Waterfall showing where the session lost or gained time against the reference lap (or against another baseline session), per turn. Sorted by biggest opportunities.

**Braking consistency.** Braking point consistency: where you start braking in each highlighted turn, lap after lap, against the reference (or the other session). A tight cluster at the reference's point is the goal; timed arrows tell you what braking early costs per lap.

**Throttle consistency.** Throttle committed consistency: where you commit to the throttle in each highlighted turn, lap after lap, against the reference (or the other session). A tight cluster at the reference's point is the goal; timed arrows tell you what committing late costs per lap.

**Brake traces with gear shifts overlay.** Brake pressure (20-point series) overlaid for all clean laps vs the reference (purple dashed line). The lap with the median time in the turn and the lap with the fastest time in the turn are highlighted separately. Gear shifts vs the reference in a companion panel. Look for: pressure modulation, trail-braking, brake release before the apex and near the reference point, downshift timing relative to braking onset.

**Throttle traces.** Throttle application overlaid for all clean laps vs the reference (purple dashed line). The lap with the median time in the turn and the lap with the fastest time in the turn are highlighted separately. Look for: throttle pickup point vs the reference, hesitation (lifting), getting onto throttle too late past the apex vs the reference.

**Speed traces.** Speed through the turn overlaid, vs the reference. The lap with the median time in the turn and the lap with the fastest time in the turn are highlighted separately. Look for: entry speed consistency, minimum speed (apex), exit speed vs the reference.

**Racing line.** Spatial trajectory through a turn, all clean laps overlaid, drawn from the driver's view: the entry, marked (0), sits at the bottom heading up. Look for: line consistency and proximity to the reference, exit trajectory spread.

**ERS deployment pattern.** Battery deployed (%) per straight (turn-to-turn) vs the reference. Shows where energy is being spent and whether the pattern is close to optimal.

**ERS harvesting pattern.** Battery recovered (%) per straight vs the reference. The counterpart to deployment. Shows where energy is harvested and whether the pattern is close to the reference.

**Battery lifecycle.** Battery charge level (start/end) across laps. Shows drain/recovery balance over the race.

**Tyre management.** Surface temperature window score, optimal window score, and carcass temperature score lap-over-lap.

**Fastest lap telemetry.** Brake and throttle, steering, lateral G, speed and gear plotted at high resolution over a full lap distance, with turn zone markers, for the fastest lap.

**Slowest lap telemetry.** Brake and throttle, steering, lateral G, speed and gear plotted at high resolution over a full lap distance, with turn zone markers, for the slowest lap.

**Fastest lap track map.** The fastest lap drawn on the circuit, showing speed deltas versus the reference lap at each corner. The line's color is a gradient based on the delta. Speeds mentioned under each turn label are the lowest speed through each turn.

**Slowest lap track map.** The slowest lap drawn on the circuit, similarly to the fastest lap's track map.

**Yaw rate.** Rotational velocity through the turn. High variance = inconsistent rotation/stability.

**Longitudinal g.** Acceleration/deceleration forces. Shows braking intensity and traction utilization.

## 13. App menus at a glance

### Start screen
The app starts recording as soon as it opens.
- **Top line**: app version, listen port (20774) and forward port (20775), both by default.
- **Status line**: recording status, the session and lap being recorded, and the game's UDP format (2025 or 2026).
- **"Waiting for telemetry. Start the F1 game and launch a session."**: shown until the game sends telemetry. If it stays while you drive, the game's telemetry settings do not match the app's (see **Listener settings**).
- **"F1 game started. Launch a session to begin capturing."**: shown once the game sends telemetry, until a session starts.
- **Tracks without corner-level support**: a warning that corner analysis will not be recorded. Lap data is still recorded.
- **Bar** (left/right arrows, Enter):
  - **Telemetry & Settings**: the main menu.
  - **Listener settings**: shown on the first starts, until the game sends telemetry. Opens **Listener settings**.
  - **Supported Tracks & Help**: shown until a session starts. Opens **User guide & help**.
  - **Latest Race: Charts & Analysis**: shown once a race has run to its final lap. Generates its charts and analysis.
  - **Exit**: closes the app.

### Telemetry & Settings (main menu)
Up/Down to navigate, Enter to select, Esc to go back. Recording continues while the menu is open.
- **View analysis charts**: charts that pinpoint the corners where you lose time and how to improve them (see below).
- **Prepare LLM-debrief package** (optional): the same charts plus your session data in a ZIP, for an LLM to analyze (see below).
- **Generate per-lap telemetry plots**: the classic full-lap telemetry plot used across motorsport, at full resolution, for chosen laps of a raw capture. Five panels (brake and throttle, steering, lateral G, speed, gear) with the turn zones marked, plus a track map of each lap against the reference lap.
- **Regenerate session data with the latest features**: regenerates every session from its raw capture.
- **Compress older captures**: shown only while captures in the older, larger format exist. Migrates them to the current format.
- **Listener settings**: ports, raw capture and other settings.
- **User guide & help**: supported tracks, what's new, in-game telemetry settings and the online guides.
- **Open telemetry logs folder**: the folder with your session files.
- **Back**: returns to the start screen.

### View analysis charts
1. Pick a track, then a session type (if you drove more than one there), then a session. The newest are listed first, a page at a time; **[M]** shows the next page. Tracks without corner-level support are listed, but their sessions cannot be analyzed.
2. The charts open in a reel; use the left and right arrows to page through them. The track's reference lap is included.
3. Then:
   - **Open the charts folder**
   - **Compare to a baseline session**: another session of the same track and type to compare with, or **[F]** the fastest one (lowest median), or the next-fastest when this session is already your fastest.
   - **Change the highlighted turns**: type the turns to focus on (e.g. 1,5,6+7), or press Enter for the highest-impact turns.
   - **Return to main menu**

### Prepare LLM-debrief package (optional)
1. Pick a session, like for the charts.
2. The app builds a ZIP with the charts, your session data and analysis instructions for the LLM, carefully designed to guide it through a precise methodology. The screen lists what the ZIP contains. The app does not upload anything; you choose whether to share the ZIP.
3. Send it:
   - **Open claude.ai and the ZIP folder side by side** or **Open chatgpt.com and the ZIP folder side by side**: opens the chat with the request message ready, next to the folder. Drag the ZIP into the chat.
   - **Open the ZIP folder to drag & drop**: for any other LLM.

   Use Claude Opus 5+, ChatGPT 6+, or a model of the same category. Once you have the analysis, ask follow-up questions that you're interested in, for example: "Can you show me charts from the zip file that support the key priorities you've identified?" or "Why did I spin at T13 on L5?"
4. **Compare to a baseline session**, **Change the highlighted turns** and **Return to main menu** work like for the charts.

### Generate per-lap telemetry plots
1. Pick a track, then a session type (if you drove more than one there), then a session. Only sessions with a raw capture are listed.
2. The first five laps are plotted and open in a reel. Each lap gets a 5-panel plot (brake and throttle, steering, lateral G, speed, gear) with the turn zones marked, and a track map against the reference lap. On tracks without corner-level support, the plot has no turn zones and the track map no reference.
3. Then:
   - **Open the telemetry plots**
   - **Change the car**: another car, by its position at the chequered flag (e.g. P3). Not offered in Time Trial.
   - **Change the laps**: a lap or a range (e.g. 3 or 2-5).
   - **Return to main menu**

### Regenerate session data with the latest features
Regenerates every session from its raw capture with this version of the app, so every session gets the latest fixes, features and corner-level analysis support. The screen shows how many sessions there are and an estimate of how long it takes. **Confirm** starts the regeneration process. The previous versions of the files are moved to the `old/` subfolder.

### Compress older captures
Shown only while raw captures from versions before 0.3.3 exist. Migrates them to the current format, which is about 3-4x smaller. The screen shows how many captures there are and an estimate of how long it takes; choose **Compress N captures**, then **Confirm**.

### Listener settings
Up/Down to a value, Enter to change it. **Save and restart app** applies your changes.
- **Listen port**: 20774. Set the game's UDP Port to this, not to the game's default of 20777.
- **Forward port**: 20775. Set your sim racing software (e.g. SimHub or Simagic SimPro Manager) to read from this port.
- **Record raw telemetry**: on. Needed to regenerate sessions and to plot laps.
- **Dash patch: gap behind on the fuel gauge**: off. Shows the gap to the car behind in place of the fuel display on wheel dashboards.
- **[Console support] Allow broadcast IP**: off. Turn it on when the game runs on another device, such as a console.
- **[Console support] Forwarding IP address**: 127.0.0.1 (this PC). The IP address of the device running the dash or sim software that should receive telemetry packets from this app.
- **Desktop shortcut**: **Create/Repair** creates it, or repairs one that lost its icon. Microsoft Store version only.
- **Help with settings**: opens the guide to the game's UDP telemetry settings in your browser.

### User guide & help
- **Supported tracks**: the tracks that support corner-level analysis.
- **New features in 0.3.x**: what changed in recent versions.
- **In-game telemetry settings**: the game's telemetry settings for the app, step by step.
- **Online demos & user guides**: the demo site with guided walkthroughs and this guide.
- **Local user guide folder**: this guide and the CSV format reference, installed with the app on your computer.
- **Back**

## 14. What's new in this version

**PyFy Telemetry F1 versions 0.3.x** add multiple new features:

- **0.3.5:** Sharper, more insightful brake/throttle consistency and tyre degradation charts.
- **0.3.5:** Clearer lap time charts with one shared time axis in m:ss format. Console forwarding is fixed.
- **0.3.4:** Menus and session pickers open instantly; charts, plots and LLM-debrief packages that were already generated once reopen immediately. Chart analysis is ~33% faster.
- **0.3.4:** Sharper coaching analytics: new model for estimating time lost to early braking or late throttle commitment, more precise scorecard metrics, and UX improvements on key charts.
- **0.3.3:** Added support for Las Vegas and Imola - 24 tracks supported in total.
- **0.3.3:** New capture format that is ~3-4x smaller, and a migration option for older captures.
- **0.3.2:** Added support for United States (COTA), Mexico and Brazil (Interlagos).
- **0.3.1:** Reference laps adjusted to your fuel load and tyre compound.
- **0.3.1:** Improved built-in Qualifying & Race reference laps for all tracks.
- **0.3.1:** Braking point and throttle consistency charts mark time lost directly on the chart.
- 2026-regulations support: S-Mode (Active Aero), Boost/Overtake mode, 24-car grids, etc.
- 2026 UDP telemetry format (in addition to 2025).
- Madrid as the newest 2026 track.
- Built-in reference laps for Race & Qualifying on relevant charts to aim for an achievable, challenging target.
- Circuit minimap on each chart to more easily see where on track a finding applies.
- Online race support (coaching pace reproducibility and racecraft) in addition to offline races.
- UX of CLI menus: turn-key app starts, one-keypress analysis, charts open as a reel with set defaults, etc.
- Performance boost for chart rendering and analysis.
- Battery harvesting chart and analysis against the reference.
- Racing-line analysis directly on the chart.
- Scorecard redesigned for a high-level overview and opportunities/coaching insights.

[F1 Telemetry CSV Output Format](CSV_OUTPUT_FORMAT.md)
