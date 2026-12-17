/**
 * Scenario metadata for the demo walkthrough.
 *
 * Each scenario has:
 *   id - matches the tab data-scenario attribute
 *   title - scenario display name
 *   textFirst - if true, a small screen starts with the whole caption text, for a reel to read rather than to look at
 *   slides[] - ordered array of slide objects:
 *     image - path to image (relative to demo/)
 *     title - caption title
 *     description - caption description text
 *     group - optional group tag (e.g., "OVERVIEW", "TECHNIQUE")
 *     disclaimer - optional disclaimer text (for LLM slides)
 *     placeholder - if true, shows a placeholder instead of an image
 *     markdown - if set, renders markdown content instead of an image
 */

const LLM_DISCLAIMER = 'LLM analysis uses a third-party service of your choice, only data you upload is sent to them. Their terms apply.';

const WELCOME_SLIDE = {
    markdown: '<p><strong>PyFy Telemetry F1</strong> is fully compatible with EA Sports F1 25*, including the 2026 Season Pack (F1 26* DLC).<br/>Capture sim racing telemetry and turn it into practical, corner-by-corner coaching insights you can use right away to find lap time.</p><p class="welcome-slide-beta">Available on Windows 10/11. Turn-by-turn analysis supported at <a href="?s=supported-tracks/1" class="slide-link">24 tracks</a>, more added regularly!<br/>Keyboard-friendly CLI with a built-in menu and a polished UX.</p><p class="welcome-slide-cta">Get the app, free in the <a href="https://apps.microsoft.com/detail/9P60JSFXGLG0" target="_blank" rel="noopener" class="slide-link welcome-store-link">Microsoft Store</a>, or see the <a href="?s=highlights/1" class="slide-link">top features</a> in the <a href="#" class="slide-open-drawer">menu</a>, including a <a href="?s=install/1" class="slide-link">quick setup guide</a> (PC or Console).</p><p class="welcome-slide-fine-print">No ads or in-app purchases, no account or cloud services, no data collection.</p>',
    title: 'PyFy Telemetry: F1 Performance Analysis',
    description: 'Capture sim racing telemetry and turn it into practical, turn-by-turn/corner-by-corner insights you can use right away to gain lap time.',
    group: 'WELCOME'
};

const SCENARIOS = {
    highlights: {
        title: 'Top Features',
        description: 'Find lap time, improve your technique',
        intro: 'Find lap time, improve your technique',
        slides: [
            {
                markdown: '<ol class="flow"><li class="flow-card"><div class="flow-art"><div class="flow-shot flow-shot-1" role="img" aria-label="The app just started, waiting for telemetry from the game"></div></div><div class="flow-text"><h3><svg class="flow-step" viewBox="0 0 24 24" role="img" aria-label="Step 1"><circle cx="12" cy="12" r="12"/><text x="12" y="16.7" text-anchor="middle">1</text></svg>Start the app</h3><p>Open PyFy Telemetry F1 on your PC. It waits for the game to start.</p></div></li><li class="flow-card"><div class="flow-art"><div class="flow-shot flow-shot-2" role="img" aria-label="A blue Formula car on a wet track, throwing up spray"></div></div><div class="flow-text"><h3><svg class="flow-step" viewBox="0 0 24 24" role="img" aria-label="Step 2"><circle cx="12" cy="12" r="12"/><text x="12" y="16.7" text-anchor="middle">2</text></svg>Start the game and drive</h3><p>Race in F1 25* on PC or Console, as you usually would.<br>Just starting out? Complete the one-time in-game <a href="?s=install/5" class="slide-link">telemetry setup</a>.</p></div></li><li class="flow-card"><div class="flow-art"><div class="flow-shot flow-shot-3" role="img" aria-label="The app recording lap 3 of an Abu Dhabi race, with position, gap and lap times"></div></div><div class="flow-text"><h3><svg class="flow-step" viewBox="0 0 24 24" role="img" aria-label="Step 3"><circle cx="12" cy="12" r="12"/><text x="12" y="16.7" text-anchor="middle">3</text></svg>The app captures telemetry automatically</h3><p>Data for every lap and every corner is recorded locally while you drive.</p></div></li><li class="flow-card"><div class="flow-art"><div class="flow-shot flow-shot-4" role="img" aria-label="The app after the race, with Latest Race: Charts and Analysis selected"></div><div class="flow-chart" role="img" aria-label="The Time Left on Table chart, with the top three corners in red"></div></div><div class="flow-text"><h3><svg class="flow-step" viewBox="0 0 24 24" role="img" aria-label="Step 4"><circle cx="12" cy="12" r="12"/><text x="12" y="16.7" text-anchor="middle">4</text></svg>Get insights immediately after the race</h3><p>After the chequered flag, select <a href="?s=highlights/2" class="slide-link"><strong>Latest Race: Charts &amp; Analysis</strong></a> and see exactly where to find lap time on your next drive.</p></div></li></ol><a class="flow-next slide-link" href="?s=highlights/2"><svg class="flow-bars" viewBox="0 0 30 26" aria-hidden="true"><rect x="0" y="1" width="6" height="24" rx="1"/><rect x="8" y="8" width="6" height="17" rx="1"/><rect class="flow-teal" x="16" y="13" width="6" height="12" rx="1"/><rect class="flow-teal" x="24" y="18" width="6" height="7" rx="1"/></svg><span>See examples of the most useful charts from our own races. After your session, you get the same charts for your own laps.</span><span class="flow-arrow" aria-hidden="true"></span></a>',
                title: 'How the PyFy Telemetry App Works',
                description: 'Start the app, race as usual, then immediately see your priority corners and opportunities, and improve your pace in the very next race. No telemetry know-how needed.',
                group: 'START HERE'
            },
            {
                image: 'images/highlights/turn_time_delta.png',
                title: 'Example Chart: Time Left on Table',
                description: 'First, get back lap time right away: execute consistently closer to your best in the top three corners or complexes identified on this chart.\nEach bar represents the gap between your median and your best through the turn - pace you already have.',
                group: 'FIND LAP TIME / TURN ANALYSIS'
            },
            {
                image: 'images/highlights/turn_time_delta_reference.png',
                title: 'Example Chart: Time Gained / Lost per Turn vs Reference',
                description: 'Then, find more pace: turn by turn against the track’s built-in reference.\nRed is where you’re slower, green is where you’re faster. Focus on the named corners that are worth the most.',
                group: 'FIND MORE PACE / TURN ANALYSIS'
            },
            {
                image: 'images/highlights/braking_consistency.png',
                title: 'Example Chart: Braking Consistency',
                description: 'Next, fix your technique, starting with braking points at every priority corner, lap by lap. This chart compares your median (in orange) to the reference (dashed purple).\nWide spreads away from the reference mean you’re leaving lap time on the table.',
                group: 'TECHNIQUE / CONSISTENCY'
            },
            {
                image: 'images/highlights/throttle_consistency.png',
                title: 'Example Chart: Throttle Consistency',
                description: 'Where you commit to throttle on exit, lap by lap. The purple dash is the reference.\nLate or scattered commitment is exit speed left on the table.',
                group: 'TECHNIQUE / CONSISTENCY'
            },
            {
                image: 'images/highlights/racing_line_t12_t13_t14.png',
                title: 'Example Chart: Racing Line - T12+T13+T14',
                description: 'Improve racing lines where needed. One line per lap for each priority corner, vs the purple dashed reference.\nThe footnote points out divergences worth correcting.',
                group: 'TECHNIQUE / RACING LINE'
            },
            {
                image: 'images/highlights/brake_traces_gear.png',
                title: 'Example Chart: Brake Traces & Gear Overlay - T1',
                description: 'Brake pressure, pedal release, and gear downshifts through a specific turn/corner. Priority turns are detected automatically.\nThe fastest lap is highlighted vs the dashed purple reference. See whether you\'re correctly trail braking to the apex.',
                group: 'TECHNIQUE / TRAIL BRAKING'
            },
            {
                image: 'images/highlights/throttle_traces_t1.png',
                title: 'Example Chart: Throttle Traces - T1',
                description: 'Throttle application and modulation past the apex of a specific turn/corner. Priority turns are detected automatically.\nThe fastest lap is highlighted vs the dashed purple reference. See whether you\'re getting back on throttle early enough.',
                group: 'TECHNIQUE / THROTTLE APPLICATION'
            },
            {
                image: 'images/highlights/standing_start.png',
                title: 'Example Chart: Standing Start Analysis at Lights Out',
                description: 'Reaction time, traction, throttle application and wheel spin off the line, two races side by side, plus places gained or lost into Turn 1.',
                group: 'TECHNIQUE / RACE START'
            },
            {
                image: 'images/highlights/ers_deployment.png',
                title: 'Example Chart: ERS Deployment Pattern',
                description: 'Finally, optimize ERS. How much battery you deploy on the run to each corner, lap by lap, against the reference pattern (dashed purple).\nThe straights where the reference spends more are the straights where you leave time on the table.',
                group: 'ENERGY / ERS MANAGEMENT'
            },
            {
                image: 'images/highlights/ers_harvesting.png',
                title: 'Example Chart: ERS Harvesting Pattern',
                description: 'The other half of ERS: battery recovered into each corner, lap by lap, against the reference (dashed purple).\nOver-harvesting where the reference does not is speed scrubbed on entry.',
                group: 'ENERGY / ERS MANAGEMENT'
            },
            {
                image: 'images/highlights/llm_report.png',
                title: 'External AI Coaching (Optional)',
                description: 'The built-in chart analysis already tells you exactly what to fix and where to find pace. But for a plain-English debrief in the style of a Race Engineer,\ndrag and drop the analysis ZIP into your preferred external LLM, or open your browser-based AI/LLM straight from the app’s menu.',
                group: 'EXTERNAL AI COACHING',
                disclaimer: LLM_DISCLAIMER
            },
            {
                image: 'images/highlights/lap_times_progression.png',
                title: 'Example Chart: Lap Times Progression',
                description: 'Every clean lap in order, with median vs the reference. Outlier laps are detected and annotated.',
                group: 'RACE PACE'
            },
            {
                image: 'images/highlights/scorecard.png',
                title: 'Example Scorecard',
                description: 'The whole session on one card: context, race start, technique scores, consistency scores, plus the two\nbiggest opportunities (identified per turn/corner) to gain lap time or find extra pace right now.',
                group: 'SESSION OVERVIEW'
            },
            {
                image: 'images/highlights/fastest_lap_track_map.png',
                title: 'Example Chart: Lap Heat Map vs Reference',
                description: 'Your fastest lap drawn on the circuit, comparing speed deltas vs. the reference through each turn. For example: T5 is faster in, slower out; the reverse should be true.\nShows where to find more speed next, at a glance.',
                group: 'TRACK MAP'
            }
        ]
    },
    'full-reel': {
        title: 'Race vs Reference',
        description: 'Compare your race with the built-in reference',
        intro: 'Compare your race with the built-in reference',
        slides: [
            {
                image: 'images/full-reel/01_overview_lap_times_progression.png',
                title: 'Example Chart: Clean Lap Times Progression',
                description: 'Every clean lap in order, with median vs the reference. Outlier laps are detected and annotated.',
                group: 'RACE PACE'
            },
            {
                image: 'images/full-reel/02_comparison_turn_time_delta.png',
                title: 'Example Chart: Time Gained / Lost per Turn vs Reference',
                description: 'Find more pace: turn by turn against the track’s built-in reference.\nRed is where you’re slower, green is where you’re faster. The footnote names the corners worth the most.',
                group: 'FIND MORE PACE / TURN ANALYSIS'
            },
            {
                image: 'images/full-reel/03_technique_braking_point_consistency.png',
                title: 'Example Chart: Braking Point Consistency',
                description: 'Next, fix your technique, starting with braking points at every priority corner, lap by lap. This chart compares your median (in orange) to the reference (dashed purple).\nWide spreads away from the reference mean you’re leaving lap time on the table.',
                group: 'TECHNIQUE / CONSISTENCY'
            },
            {
                image: 'images/full-reel/04_technique_throttle_committed_consistency.png',
                title: 'Example Chart: Throttle Committed Consistency',
                description: 'Where you commit to throttle on exit, lap by lap. The purple dash is the reference.\nLate or scattered commitment is exit speed left on the table.',
                group: 'TECHNIQUE / CONSISTENCY'
            },
            {
                image: 'images/full-reel/05_start_standing_start_analysis.png',
                title: 'Example Chart: Standing Start Analysis',
                description: 'Reaction time, traction, throttle application and wheel spin off the line, plus places gained or lost into Turn 1.',
                group: 'TECHNIQUE / RACE START'
            },
            {
                image: 'images/full-reel/06_lines_T5_racing_line.png',
                title: 'Example Chart: Racing Line - T5',
                description: 'Improve racing lines where needed. One line per lap for each priority corner, vs the purple dashed reference.\nThe footnote points out divergences worth correcting.',
                group: 'TECHNIQUE / RACING LINE'
            },
            {
                image: 'images/full-reel/07_technique_T5_brake_traces_gear_overlay.png',
                title: 'Example Chart: Brake Traces & Gear Overlay - T5',
                description: 'Brake pressure, pedal release, and gear downshifts through a specific turn/corner. Priority turns are detected automatically.\nThe fastest lap is highlighted vs the dashed purple reference. See whether you\'re correctly trail braking to the apex.',
                group: 'TECHNIQUE / TRAIL BRAKING'
            },
            {
                image: 'images/full-reel/08_technique_T5_throttle_traces.png',
                title: 'Example Chart: Throttle Traces - T5',
                description: 'Throttle application and modulation past the apex of a specific turn/corner. Priority turns are detected automatically.\nThe fastest lap is highlighted vs the dashed purple reference. See whether you\'re getting back on throttle early enough.',
                group: 'TECHNIQUE / THROTTLE APPLICATION'
            },
            {
                image: 'images/full-reel/09_technique_T5_speed_traces.png',
                title: 'Example Chart: Speed Traces - T5',
                description: 'Entry, minimum and exit speed through T5, lap by lap, vs the dashed purple reference.',
                group: 'TECHNIQUE / SPEED TRACES'
            },
            {
                image: 'images/full-reel/10_lines_T12_T13_T14_racing_line.png',
                title: 'Example Chart: Racing Line - T12+T13+T14',
                description: 'Improve racing lines where needed. One line per lap for each priority corner, vs the purple dashed reference.\nThe footnote points out divergences worth correcting.',
                group: 'TECHNIQUE / RACING LINE'
            },
            {
                image: 'images/full-reel/11_technique_T12_T13_T14_brake_traces_gear_overlay.png',
                title: 'Example Chart: Brake Traces & Gear Overlay - T12+T13+T14',
                description: 'Brake pressure, pedal release, and gear downshifts through the T12-T13-T14 complex. Corner boundaries and each corner\'s apex are marked.\nThe fastest lap is highlighted vs the dashed purple reference. See whether you\'re correctly trail braking to each apex.',
                group: 'TECHNIQUE / TRAIL BRAKING'
            },
            {
                image: 'images/full-reel/12_technique_T12_T13_T14_speed_traces.png',
                title: 'Example Chart: Speed Traces - T12+T13+T14',
                description: 'Speed through the T12-T13-T14 complex, lap by lap, vs the dashed purple reference.\nSee where your minimum speed sits, and how much speed you carry out of each corner.',
                group: 'TECHNIQUE / SPEED TRACES'
            },
            {
                image: 'images/full-reel/13_energy_ers_deployment_pattern.png',
                title: 'Example Chart: ERS Deployment Pattern',
                description: 'Finally, optimize ERS. How much battery you deploy on the run to each corner, lap by lap, against the reference pattern (dashed purple).\nThe straights where the reference spends more are the straights where you leave time on the table.',
                group: 'ENERGY / ERS MANAGEMENT'
            },
            {
                image: 'images/full-reel/14_energy_ers_harvesting_pattern.png',
                title: 'Example Chart: ERS Harvesting Pattern',
                description: 'The other half of ERS: battery recovered into each corner, lap by lap, against the reference (dashed purple).\nOver-harvesting where the reference does not is speed scrubbed on entry.',
                group: 'ENERGY / ERS MANAGEMENT'
            },
            {
                image: 'images/full-reel/15_overview_scorecard.png',
                title: 'Example Scorecard',
                description: 'The whole session on one card: context, race start, technique scores, consistency scores, plus the two\nbiggest opportunities (identified per turn/corner) to gain lap time or find extra pace right now.',
                group: 'SESSION OVERVIEW'
            },
            {
                image: 'images/full-reel/16_comparison_turn_time_delta_two_races.png',
                title: 'Example Chart: Time Gained / Lost per Turn vs Another Selected Race',
                description: 'The reference lap is the target to chase, but you can also compare two of your own races, turn by turn, and see what improved or regressed.\nPick your strongest session as the baseline, or the one you want to learn from.',
                group: 'PROGRESSION / RACE VS RACE'
            },
            {
                image: 'images/full-reel/17_overview_lap_times_per_stint.png',
                title: 'Example Chart: Clean Lap Times Per Stint',
                description: 'Pace within each tyre stint: fastest, slowest and the trend.\nSee whether you’re extracting performance from each tyre compound you used.',
                group: 'RACE PACE'
            },
            {
                image: 'images/full-reel/18_overview_lap_times_vs_tyre_age.png',
                title: 'Example Chart: Tyre Degradation',
                description: 'Added cost per lap as tyres age: fuel-normalized lap times per stint, with compound degradation in ms/lap.\nSteeper than expected means you\'re overdriving the tyre or not handling loss of grip efficiently.',
                group: 'RACE PACE'
            },
            {
                image: 'images/full-reel/19_overview_tyre_management.png',
                title: 'Example Chart: Tyre Management',
                description: 'Tyre surface and carcass temperatures versus their optimal windows, lap by lap and stint by stint.',
                group: 'TYRE MANAGEMENT'
            },
            {
                image: 'images/full-reel/20_overview_fastest_lap_telemetry.png',
                title: 'Example Chart: Fastest Lap Telemetry',
                description: 'Your fastest lap plotted at high resolution: brake, throttle, steering, lateral G, speed and gear with the turn zones marked.',
                group: 'ADVANCED / FULL LAP TELEMETRY'
            },
            {
                image: 'images/full-reel/21_overview_fastest_lap_track_map.png',
                title: 'Example Chart: Lap Heat Map vs Reference',
                description: 'Your fastest lap drawn on the circuit, comparing speed deltas vs. the reference through each turn. For example: T5 is faster in, slower out; the reverse should be true.\nShows where to find more speed next, at a glance.',
                group: 'ADVANCED / FULL LAP TELEMETRY'
            }
        ]
    },
    llm: {
        title: 'External AI Coaching (Optional)',
        description: 'A plain-English debrief from your own AI/LLM',
        intro: 'A plain-English debrief from your own AI/LLM',
        slides: [
            {
                image: 'images/llm/abudhabi_01_priorities.png',
                title: 'Top 3 Priorities - Abu Dhabi',
                description: 'The built-in chart analysis already tells you exactly what to fix and where to find pace, but for a plain-English debrief in the style of a Race Engineer, drag and drop the analysis ZIP into your preferred AI/LLM, or open your browser-based LLM straight from the app’s menu.\nThe LLM will explain your Top 3 Priorities for improving, what\'s going wrong, the estimated time you could claw back, and what to fix.',
                group: 'TOP 3 PRIORITIES',
                disclaimer: LLM_DISCLAIMER
            },
            {
                image: 'images/llm/abudhabi_03_turns.png',
                title: 'Technique Analysis for Priority Corners',
                description: 'Zoom in on exactly what to fix for priority corners: racing line, braking point, trail brake, lockups, apex speed, throttle application, or strategically sacrificing speed through one corner of a complex, to win the exit to the next one. Estimates how much time you\'d get back.',
                group: 'TECHNIQUE / DEEP DIVE',
                disclaimer: LLM_DISCLAIMER
            },
            {
                image: 'images/llm/abudhabi_04_race_mgmt.png',
                title: 'ERS and Tyre Management',
                description: 'ERS deployment and harvesting tips, tyre temperature management, and race start analysis.',
                group: 'ERS / RACE MANAGEMENT',
                disclaimer: LLM_DISCLAIMER
            },
            {
                image: 'images/llm/abudhabi_06_assessment.png',
                title: 'Driver Assessment & Summary',
                description: 'For offline races, assess driver progression toward a new AI level target, and potential assists to remove.\nFor online races, assess racecraft in wheel-to-wheel action, avoiding incidents, and pure pace against the human field.',
                group: 'DRIVER LEVEL ASSESSMENT',
                disclaimer: LLM_DISCLAIMER
            }
        ]
    },
    'supported-tracks': {
        title: 'Supported Tracks',
        description: '24 tracks with per-corner analysis',
        intro: '24 tracks with per-corner analysis',
        slides: [
            {
                markdown: '<p>PyFy Telemetry F1 currently supports detailed turn-level/corner-level analysis at <strong>24 tracks</strong>:</p><ul class="supported-tracks-list"><li><a href="?s=supported-tracks/2" class="slide-link"><strong>Imola</strong></a> (Emilia-Romagna) - Autodromo Internazionale Enzo e Dino Ferrari <strong>NEW</strong></li><li><a href="?s=supported-tracks/3" class="slide-link"><strong>Melbourne</strong></a> (Australia) - Albert Park Circuit</li><li><a href="?s=supported-tracks/4" class="slide-link"><strong>Shanghai</strong></a> (China) - Shanghai International Circuit</li><li><a href="?s=supported-tracks/5" class="slide-link"><strong>Suzuka</strong></a> (Japan) - Suzuka International Racing Course</li><li><a href="?s=supported-tracks/6" class="slide-link"><strong>Bahrain</strong></a> - Bahrain International Circuit</li><li><a href="?s=supported-tracks/7" class="slide-link"><strong>Miami</strong></a> - Miami International Autodrome</li><li><a href="?s=supported-tracks/8" class="slide-link"><strong>Monaco</strong></a> - Circuit de Monaco</li><li><a href="?s=supported-tracks/9" class="slide-link"><strong>Barcelona</strong></a> (Catalunya) - Circuit de Barcelona-Catalunya</li><li><a href="?s=supported-tracks/10" class="slide-link"><strong>Montreal</strong></a> (Canada) - Circuit Gilles Villeneuve</li><li><a href="?s=supported-tracks/11" class="slide-link"><strong>Austria</strong></a> - Red Bull Ring</li><li><a href="?s=supported-tracks/12" class="slide-link"><strong>Silverstone</strong></a> (Great Britain) - Silverstone Circuit</li><li><a href="?s=supported-tracks/13" class="slide-link"><strong>Spa</strong></a> (Belgium) - Circuit de Spa-Francorchamps</li><li><a href="?s=supported-tracks/14" class="slide-link"><strong>Hungary</strong></a> - Hungaroring</li><li><a href="?s=supported-tracks/15" class="slide-link"><strong>Zandvoort</strong></a> (Netherlands) - Circuit Zandvoort</li><li><a href="?s=supported-tracks/16" class="slide-link"><strong>Monza</strong></a> (Italy) - Autodromo Nazionale di Monza</li><li><a href="?s=supported-tracks/17" class="slide-link"><strong>Madrid</strong></a> - Circuito de Madring</li><li><a href="?s=supported-tracks/18" class="slide-link"><strong>Baku</strong></a> (Azerbaijan) - Baku City Circuit</li><li><a href="?s=supported-tracks/19" class="slide-link"><strong>Singapore</strong></a> - Marina Bay Street Circuit</li><li><a href="?s=supported-tracks/20" class="slide-link"><strong>United States</strong></a> (COTA) - Circuit of the Americas</li><li><a href="?s=supported-tracks/21" class="slide-link"><strong>Mexico</strong></a> - Autódromo Hermanos Rodríguez</li><li><a href="?s=supported-tracks/22" class="slide-link"><strong>Brazil</strong></a> (Interlagos) - Autódromo José Carlos Pace</li><li><a href="?s=supported-tracks/23" class="slide-link"><strong>Las Vegas</strong></a> - Las Vegas Strip Circuit</li><li><a href="?s=supported-tracks/24" class="slide-link"><strong>Qatar</strong></a> (Losail) - Lusail International Circuit</li><li><a href="?s=supported-tracks/25" class="slide-link"><strong>Abu Dhabi</strong></a> - Yas Marina Circuit</li></ul>',
                alt: 'List of the 24 tracks supported by PyFy Telemetry F1 for corner-by-corner analysis.',
                title: 'Supported Tracks',
                description: 'Get the top 3 coaching insights, prioritized and tailored to your driving style corner by corner, at 24 supported tracks.\nFind more lap time and progress toward higher AI levels and higher online divisions in F1 25* and the 2026 Season Pack DLC*.',
                group: 'OVERVIEW'
            },
            {
                image: 'images/tracks/Imola.png',
                alt: 'Imola (Autodromo Internazionale Enzo e Dino Ferrari) track map: the 19 corners (labeled T1 to T19) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 2 (Tamburello), Turn 7 (Tosa), Turn 13 (Acque Minerali), Turn 14 (Variante Alta). Examples of corner complexes: Turns 2-4 (Tamburello), Turns 5-6 (Villeneuve), Turns 11-13 (Acque Minerali), Turns 14-15 (Variante Alta), Turns 17-18 (Rivazza).',
                title: 'Imola (Autodromo Internazionale Enzo e Dino Ferrari): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 2 (Tamburello) and Turn 14 (Variante Alta), or a faster commit to throttle at the exit of Turn 7 (Tosa) and Turn 13 (Acque Minerali).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Melbourne.png',
                alt: 'Melbourne (Albert Park Circuit) track map: the 14 corners (labeled T1 to T14) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 3 (Sharp Chicane), Turn 9 (Fast Chicane), Turn 11 (Ascari), Turn 14 (Prost). Examples of corner complexes: Turns 1-2 (Jones-Brabham), Turns 3-4 (Sharp Chicane), Turns 7-8 (Marina-Lauda), Turns 9-10 (Fast Chicane), Turns 13-14 (Senna-Prost).',
                title: 'Melbourne (Albert Park Circuit): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 3 (Sharp Chicane) and Turn 9 (Fast Chicane), or a faster commit to throttle at the exit of Turn 11 (Ascari) and Turn 14 (Prost).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Shanghai.png',
                alt: 'Shanghai (Shanghai International Circuit) track map: the 16 corners (labeled T1 to T16) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 6 (First Hairpin), Turn 10, Turn 11 (Snail 2), Turn 15. Examples of corner complexes: Turns 1-4 (The Snail), Turns 7-8 (High-Speed Chicane), Turns 9-10, Turns 11-12 (Snail 2), Turns 14-15.',
                title: 'Shanghai (Shanghai International Circuit): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 6 (First Hairpin) and Turn 11 (Snail 2), or a faster commit to throttle at the exit of Turn 10 and Turn 15.\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Suzuka.png',
                alt: 'Suzuka (Suzuka International Racing Course) track map: the 18 corners (labeled T1 to T18) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 2 (Second Curve), Turn 8 (Degner 1), Turn 13 (Spoon Curve 1), Turn 17 (Casio Triangle). Examples of corner complexes: Turns 1-2 (First and Second Curves), Turns 3-7 (S Curves), Turns 8-9 (Degner Curves), Turns 13-14 (Spoon Curve), Turns 16-18 (Casio Triangle).',
                title: 'Suzuka (Suzuka International Racing Course): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 8 (Degner 1) and Turn 13 (Spoon Curve 1), or a faster commit to throttle at the exit of Turn 2 (Second Curve) and Turn 17 (Casio Triangle).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Bahrain.png',
                alt: 'Bahrain (Bahrain International Circuit) track map: the 15 corners (labeled T1 to T15) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 1 (Michael Schumacher), Turn 4, Turn 11, Turn 14. Examples of corner complexes: Turns 1-3 (Michael Schumacher Corner), Turns 5-7 (High-Speed Sweepers), Turns 9-10, Turns 11-12, Turns 14-15 (Final Corners).',
                title: 'Bahrain (Bahrain International Circuit): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 1 (Michael Schumacher) and Turn 14, or a faster commit to throttle at the exit of Turn 4 and Turn 11.\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Miami.png',
                alt: 'Miami (Miami International Autodrome) track map: the 19 corners (labeled T1 to T19) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 3, Turn 8 (Marina Complex), Turn 11, Turn 17. Examples of corner complexes: Turns 1-3, Turns 4-6, Turns 7-8 (Marina Complex), Turns 11-13, Turns 14-16, Turns 17-18.',
                title: 'Miami (Miami International Autodrome): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 11 and Turn 17, or a faster commit to throttle at the exit of Turn 3 and Turn 8 (Marina Complex).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Monaco.png',
                alt: 'Monaco (Circuit de Monaco) track map: the 19 corners (labeled T1 to T19) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 1 (Sainte Devote), Turn 10 (Nouvelle Chicane), Turn 16 (Piscine Chicane 2), Turn 19 (Antony Noghes). Examples of corner complexes: Turns 6-8 (Grand Hotel Complex), Turns 10-11 (Nouvelle Chicane), Turns 13-14 (Piscine Chicane 1), Turns 15-16 (Piscine Chicane 2), Turns 18-19 (Rascasse-Noghes).',
                title: 'Monaco (Circuit de Monaco): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 1 (Sainte Devote) and Turn 10 (Nouvelle Chicane), or a faster commit to throttle at the exit of Turn 16 (Piscine Chicane 2) and Turn 19 (Antony Noghes).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Catalunya.png',
                alt: 'Barcelona (Circuit de Barcelona-Catalunya) track map: the 14 corners (labeled T1 to T14) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 4 (Repsol), Turn 5, Turn 7 (Medium-speed Chicane), Turn 10 (La Caixa). Examples of corner complexes: Turns 1-2 (Elf), Turns 7-8 (Medium-speed Chicane), Turns 10-11 (La Caixa).',
                title: 'Barcelona (Circuit de Barcelona-Catalunya): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 7 (Medium-speed Chicane) and Turn 10 (La Caixa), or a faster commit to throttle at the exit of Turn 4 (Repsol) and Turn 5.\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Montreal.png',
                alt: 'Montreal (Circuit Gilles Villeneuve) track map: the 14 corners (labeled T1 to T14) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 1 (Senna S), Turn 7 (Chicane 2), Turn 10 (The Hairpin), Turn 14 (Wall of Champions). Examples of corner complexes: Turns 1-2 (Senna S), Turns 3-4 (Chicane 1), Turns 6-7 (Chicane 2), Turns 8-9 (Pont de la Concorde), Turns 10-11 (Hairpin Complex), Turns 13-14 (Wall of Champions Chicane).',
                title: 'Montreal (Circuit Gilles Villeneuve): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 1 (Senna S) and Turn 10 (The Hairpin), or a faster commit to throttle at the exit of Turn 7 (Chicane 2) and Turn 14 (Wall of Champions).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Austria.png',
                alt: 'Austria (Red Bull Ring) track map: the 10 corners (labeled T1 to T10) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 1 (Niki Lauda), Turn 3 (Ams Ag), Turn 4 (Rauch), Turn 6. Examples of corner complexes: Turns 4-5 (Rauch), Turns 7-8.',
                title: 'Austria (Red Bull Ring): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 1 (Niki Lauda) and Turn 6, or a faster commit to throttle at the exit of Turn 3 (Ams Ag) and Turn 4 (Rauch).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Silverstone.png',
                alt: 'Silverstone (Silverstone Circuit) track map: the 18 corners (labeled T1 to T18) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 3 (Village), Turn 7 (Luffield), Turn 15 (Stowe), Turn 17 (Vale Chicane). Examples of corner complexes: Turns 3-4 (Village-Loop Complex), Turns 6-7 (Brooklands-Luffield), Turns 10-11 (Maggotts and Becketts 1), Turns 12-13 (Maggotts and Becketts 2), Turns 16-17 (Vale Chicane).',
                title: 'Silverstone (Silverstone Circuit): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 3 (Village) and Turn 15 (Stowe), or a faster commit to throttle at the exit of Turn 7 (Luffield) and Turn 17 (Vale Chicane).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Spa.png',
                alt: 'Spa (Circuit de Spa-Francorchamps) track map: the 19 corners (labeled T1 to T19) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 5 (Les Combes Chicane), Turn 8 (Bruxelles/Rivage), Turn 13 (Fagnes 2), Turn 19 (Bus Stop 2). Examples of corner complexes: Turns 2-4 (Raidillon Complex), Turns 5-6 (Les Combes Chicane), Turns 12-13 (Fagnes Chicane), Turns 18-19 (Bus Stop Chicane).',
                title: 'Spa (Circuit de Spa-Francorchamps): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 5 (Les Combes Chicane) and Turn 8 (Bruxelles/Rivage), or a faster commit to throttle at the exit of Turn 13 (Fagnes 2) and Turn 19 (Bus Stop 2).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Hungaroring.png',
                alt: 'Hungary (Hungaroring) track map: the 14 corners (labeled T1 to T14) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 1 (Hairpin), Turn 4 (Mansell), Turn 7 (Chicane 1), Turn 13. Examples of corner complexes: Turns 6-7 (Chicane 1), Turns 8-9 (Chicane 2).',
                title: 'Hungary (Hungaroring): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 1 (Hairpin) and Turn 4 (Mansell), or a faster commit to throttle at the exit of Turn 7 (Chicane 1) and Turn 13.\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Zandvoort.png',
                alt: 'Zandvoort (Circuit Zandvoort) track map: the 14 corners (labeled T1 to T14) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 1 (Tarzan Hairpin), Turn 3 (Hugenholtz), Turn 9, Turn 11 (Hans Ernst 1). Examples of corner complexes: Turns 2-3 (Gerlach-Hugenholtz), Turns 11-12 (Hans Ernst Sequence).',
                title: 'Zandvoort (Circuit Zandvoort): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 9 and Turn 11 (Hans Ernst 1), or a faster commit to throttle at the exit of Turn 1 (Tarzan Hairpin) and Turn 3 (Hugenholtz).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Monza.png',
                alt: 'Monza (Autodromo Nazionale di Monza) track map: the 11 corners (labeled T1 to T11) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 1 (Rettifilo 1), Turn 5 (Roggia 2), Turn 6 (Lesmo 1), Turn 11 (Parabolica). Examples of corner complexes: Turns 1-2 (Rettifilo Chicane), Turns 4-5 (Roggia Chicane), Turns 8-10 (Ascari Complex).',
                title: 'Monza (Autodromo Nazionale di Monza): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 1 (Rettifilo 1) and Turn 11 (Parabolica), or a faster commit to throttle at the exit of Turn 5 (Roggia 2) and Turn 6 (Lesmo 1).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Madrid.png',
                alt: 'Madrid (Circuito de Madring) track map: the 22 corners (labeled T1 to T22) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 9, Turn 13, Turn 20, Turn 22 (El Parque). Examples of corner complexes: Turns 1-2 (Chicane 1), Turns 5-6 (Chicane 2), Turns 8-9, Turns 10-11 (La Chicane), Turns 14-16 (Las Enlazadas de Valdebebas), Turns 18-19.',
                title: 'Madrid (Circuito de Madring): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 13 and Turn 20, or a faster commit to throttle at the exit of Turn 9 and Turn 22 (El Parque).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Baku.png',
                alt: 'Baku (Baku City Circuit) track map: the 20 corners (labeled T1 to T20) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 4, Turn 7, Turn 10 (Castle Section 1), Turn 16. Examples of corner complexes: Turns 5-6 (Chicane), Turns 8-10 (Castle Section 1), Turns 11-12 (Castle Section 2), Turns 18-19.',
                title: 'Baku (Baku City Circuit): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 7 and Turn 16, or a faster commit to throttle at the exit of Turn 4 and Turn 10 (Castle Section 1).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Singapore.png',
                alt: 'Singapore (Marina Bay Street Circuit) track map: the 19 corners (labeled T1 to T19) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 1 (Sheares), Turn 5, Turn 7 (Memorial), Turn 17 (Chicane 2). Examples of corner complexes: Turns 1-3 (Sheares Complex), Turns 11-12 (Chicane 1), Turns 16-17 (Chicane 2), Turns 18-19 (Final Corners).',
                title: 'Singapore (Marina Bay Street Circuit): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 1 (Sheares) and Turn 5, or a faster commit to throttle at the exit of Turn 7 (Memorial) and Turn 17 (Chicane 2).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Texas.png',
                alt: 'United States (Circuit of the Americas) track map: the 20 corners (labeled T1 to T20) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 1 (Big Red), Turn 5, Turn 9, Turn 12. Examples of corner complexes: Turns 3-5 (The Esses), Turns 7-9, Turns 13-14, Turns 16-18 (Carousel).',
                title: 'United States (Circuit of the Americas): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 1 (Big Red) and Turn 12, or a faster commit to throttle at the exit of Turn 5 and Turn 9.\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Mexico.png',
                alt: 'Mexico (Autódromo Hermanos Rodríguez) track map: the 17 corners (labeled T1 to T17) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 1, Turn 4, Turn 6, Turn 14 (Foro Sol). Examples of corner complexes: Turns 1-3, Turns 4-5, Turns 7-9 (Esses 1), Turns 10-11 (Esses 2), Turns 13-15 (Foro Sol).',
                title: 'Mexico (Autódromo Hermanos Rodríguez): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 1 and Turn 4, or a faster commit to throttle at the exit of Turn 6 and Turn 14 (Foro Sol).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Brazil.png',
                alt: 'Brazil (Autódromo José Carlos Pace) track map: the 15 corners (labeled T1 to T15) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 2 (Senna S), Turn 4 (Descida do Lago), Turn 10 (Bico de Pato), Turn 12 (Junção). Examples of corner complexes: Turns 1-2 (Senna S), Turns 4-5 (Descida do Lago), Turns 6-7 (Ferradura), Turns 8-9, Turns 13-14 (Subida dos Boxes).',
                title: 'Brazil (Autódromo José Carlos Pace): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 4 (Descida do Lago) and Turn 12 (Junção), or a faster commit to throttle at the exit of Turn 2 (Senna S) and Turn 10 (Bico de Pato).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/LasVegas.png',
                alt: 'Las Vegas (Las Vegas Strip Circuit) track map: the 17 corners (labeled T1 to T17) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 2, Turn 5 (Westchester), Turn 12 (Sands), Turn 14 (Harmon). Examples of corner complexes: Turns 1-2, Turns 3-4, Turns 7-9 (Sphere), Turns 14-15 (Harmon).',
                title: 'Las Vegas (Las Vegas Strip Circuit): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 12 (Sands) and Turn 14 (Harmon), or a faster commit to throttle at the exit of Turn 2 and Turn 5 (Westchester).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/Losail.png',
                alt: 'Qatar (Lusail International Circuit) track map: the 16 corners (labeled T1 to T16) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 1 (First Corner), Turn 4, Turn 6 (Hairpin), Turn 16 (Final Corner). Examples of corner complexes: Turns 9-10.',
                title: 'Qatar (Lusail International Circuit): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 1 (First Corner) and Turn 16 (Final Corner), or a faster commit to throttle at the exit of Turn 4 and Turn 6 (Hairpin).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            },
            {
                image: 'images/tracks/AbuDhabi.png',
                alt: 'Abu Dhabi (Yas Marina Circuit) track map: the 16 corners (labeled T1 to T16) that PyFy Telemetry F1 analyzes, highlighted from entry to the apex to exit. Examples of priority corners to analyze: Turn 5 (The Hairpin), Turn 7 (Chicane), Turn 9 (Marsa Corner), Turn 14 (Hotel Section). Examples of corner complexes: Turns 2-4, Turns 6-7 (Chicane), Turns 10-11, Turns 12-14 (Hotel Section).',
                title: 'Abu Dhabi (Yas Marina Circuit): top 3 coaching insights',
                description: 'For example: the quickest braking and gearshift sequence for Turn 5 (The Hairpin) and Turn 9 (Marsa Corner), or a faster commit to throttle at the exit of Turn 7 (Chicane) and Turn 14 (Hotel Section).\nUse the best app for turn-by-turn telemetry analysis to pinpoint technique and consistency improvements you can use right away to gain lap time.',
                group: 'TRACK MAP'
            }
        ]
    },
    'whats-new': {
        title: 'What\'s New',
        description: 'What\'s new in each 0.3.x release',
        intro: 'What\'s new in each 0.3.x release',
        slides: [
            {
                markdown: window.WHATS_NEW,
                title: 'New in 0.3.x',
                description: 'PyFy Telemetry F1 0.3.x adds new key features: support for 2026 regulations and 2026 UDP telemetry format, support for Madrid & 5 new tracks, built-in reference laps and circuit minimap on every relevant chart, online race analysis, redesigned scorecard, a ~3-4x smaller capture format, significant performance boost, and more.',
                group: 'NEW IN 0.3.x'
            }
        ]
    },
    install: {
        title: 'Quick Setup',
        description: 'How to install & run on PC or Console',
        intro: 'How to install & run on PC or Console',
        textFirst: true,
        slides: [
            {
                image: 'images/install/01_store_listing.png',
                link: 'https://apps.microsoft.com/detail/9P60JSFXGLG0',
                callout: { text: 'Playing on Console? See here', state: 'install/9' },
                title: 'Install from the Microsoft Store',
                description: '<a href="https://apps.microsoft.com/detail/9P60JSFXGLG0" target="_blank" rel="noopener" class="slide-link caption-store-link">Get the app free from the Store</a>, or open the Store on your Windows PC and search for "PyFy Telemetry".\nClick "Get" to download. No account or cloud services, no ads or in-app purchases, no data collection.',
                group: 'STEP 1'
            },
            {
                image: 'images/install/03_store_installed.png',
                title: 'Installation Complete',
                description: 'Once installed, click Open to launch the app for the first time.',
                group: 'STEP 1'
            },
            {
                image: 'images/install/04_first_start.png',
                title: 'First Start',
                description: 'On first launch, the app creates a default configuration and starts listening for in-game telemetry right away.\nOptional: change ports and capture options or add a Desktop shortcut in <a href="?s=install/8" class="slide-link">Listener settings</a>.',
                group: 'STEP 2'
            },
            {
                image: 'images/install/07_f1_settings_menu.png',
                title: 'F1 25 - Telemetry Settings',
                description: 'Then, confirm/adjust your game settings. In F1 25, go to Settings and select "Telemetry Settings".',
                group: 'STEP 3'
            },
            {
                image: 'images/install/08_f1_udp_settings.png',
                title: 'F1 25 - UDP Telemetry Configuration',
                description: 'Set UDP Telemetry to <strong>On</strong>, Send rate to <strong>60Hz</strong>, and the UDP Port to match the app\'s listen port (<strong>20774</strong> by default). Set UDP Format to <strong>2026</strong> if you\'ve purchased the DLC, or <strong>2025</strong> otherwise.\nIP Address remains the default (127.0.0.1).',
                group: 'STEP 3'
            },
            {
                image: 'images/install/06_app_ready.png',
                title: 'Ready to Start',
                description: 'That\'s it, the one-time setup is complete. Optional: change ports in <a href="?s=install/8" class="slide-link">Listener settings</a>.\nStart the F1 game and drive a race to capture and analyze your first session: see <a href="?s=highlights/1" class="slide-link">how it works</a>.',
                group: 'STEP 4'
            },
            {
                image: 'images/install/09_simpro_manager.png',
                title: 'SimPro Manager (Optional)',
                description: 'If you use Simagic SimPro Manager, or other sim racing software, set its own UDP Listen Port to match the app\'s forwarding port (20775).',
                group: 'OPTIONAL'
            },
            {
                image: 'images/install/05_first_run_settings.png',
                title: 'Listener Settings (Optional)',
                description: 'Defaults should work out-of-the-box. To change them, open "Telemetry & Settings > Listener settings" in the app.\nIt is recommended to keep "Record raw telemetry" on.',
                group: 'OPTIONAL'
            },
            {
                image: 'images/install/07_f1_settings_menu.png',
                title: 'Console Setup - Install the App',
                description: 'Playing on console? First, install the app on a separate Windows device (e.g. on a laptop). See how in <a href="?s=install/1" class="slide-link">PC setup</a>.\nThen, tweak the <a href="?s=install/10" class="slide-link">Listener settings</a> to enable console support.',
                group: 'CONSOLE SETUP (Step 1)'
            },
            {
                image: 'images/install/10_console_app_settings.png',
                title: 'Console Setup - App Settings',
                description: 'In "Telemetry & Settings > Listener settings", enable [Console support] Allow broadcast IP - this lets the app receive telemetry from your console. You\'ll be prompted to allow a Windows Firewall exception.',
                group: 'CONSOLE SETUP (Step 2)'
            },
            {
                image: 'images/install/11_console_f1_settings.png',
                title: 'Console Setup - Game Settings',
                description: 'Finally, in F1 25 Telemetry Settings, set UDP Broadcast Mode to On. This broadcasts telemetry to all devices on your local network, including the Windows device running the app.\nAll other settings remain the same as the PC setup.',
                group: 'CONSOLE SETUP (Step 3)'
            }
        ]
    },
    capture: {
        title: 'Capture Your First Session',
        description: 'How to record, review & analyze',
        intro: 'How to record, review & analyze',
        slides: [
            {
                image: 'images/capture/01_live_capture.png',
                title: 'Live Capture',
                description: 'Start the app. Then, start your F1 25 race. The companion app runs in the background; it automatically detects sessions and records telemetry.',
                group: 'STEP 1'
            },
            {
                image: 'images/capture/02_main_menu.png',
                title: 'Session Complete',
                description: 'After the race, the "Latest Race: Charts & Analysis" quick action will be displayed. Use that to browse through a reel of selected charts that show exactly where and how you can improve your lap times.\nYou can also browse through all your sessions in the "Telemetry & Settings" menu.',
                group: 'STEP 2'
            },
            {
                image: 'images/capture/05_generate_charts.png',
                title: 'Analysis Charts - Coaching Insights',
                description: 'Select "View analysis charts" from the menu.\nOptionally, select "Prepare LLM-debrief package" to get a bundled ZIP file that you can drag & drop directly into an external LLM for analysis.',
                group: 'STEP 3'
            },
            {
                image: 'images/capture/06_session_picker.png',
                title: 'Choose a track and session',
                description: 'Every track you\'ve driven is listed on one screen. Pick a track, then a specific session, and get prioritized coaching insights instantly.\nThe charts reel opens automatically.',
                group: 'STEP 4'
            }
        ]
    }
};

// Append the welcome/CTA slide to the end of every scenario
Object.keys(SCENARIOS).forEach(function (id) {
    var slides = SCENARIOS[id].slides;
    if (slides[slides.length - 1] !== WELCOME_SLIDE) {
        slides.push(WELCOME_SLIDE);
    }
});

/**
 * Stable entry points from app links (Help menu). 
 * one app-link-N/ redirect page per entry. Do not renumber or reuse app links, 
 * shipped builds keep pointing at them. Add a new number for new content.
 */
const APP_LINKS = {
    'app-link-1': 'supported-tracks/1',   // supported tracks
    'app-link-2': 'install/5',            // in-game UDP telemetry settings
    'app-link-3': 'whats-new/1'           // what's new
};
