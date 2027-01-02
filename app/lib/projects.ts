export type Project = {
  slug: string;
  name: string;
  category: string;
  intro: string;
  problem: string;
  system: string;
  accent: string;
  github?: string;
  live?: string;
  liveLabel?: string;
  docs: { label: string; url: string }[];
  scope: string;
  stack: string[];
  metrics: { value: string; label: string; detail: string }[];
  decisions: { title: string; body: string }[];
  flow: string[];
  media: {
    layout?: "phone";
    hero?: string;
    video: string;
    preview?: string;
    evidence?: { file: string; label: string }[];
    videoCaption?: string;
    gallery: { file: string; caption: string; alt: string; width?: number; height?: number }[];
  };
};

export const projects: Project[] = [
  {
    "slug": "atlas",
    "name": "ATLAS",
    "category": "Traffic signal timing / Optimization / Computer vision",
    "intro": "Upload a traffic count and get a day of signal timings that keep pedestrians’ crossing time. Simulated on 421 Toronto junctions, drivers waited 34% less than with a textbook plan.",
    "problem": "Cities count traffic at every signal, then have to turn those counts into timings. ATLAS does that in the browser for 1,831 Toronto signals, or for any count you upload. It also turns traffic video into tracked vehicles and a 3D simulation of the junction.",
    "system": "For signal timing, a TypeScript optimizer uses the Highway Capacity Manual’s delay formulas to search cycle lengths, green times and left-turn arrows, then splits the day into up to five plans. I planned each signal from an older city count and tested it on a newer one in SUMO, a separate traffic simulator. For video, ATLAS processes 49,979 consecutive frames across 13 complete NGSIM and CityFlow videos. A geographically registered Three.js scene pairs actual traffic footage with native free-running SUMO on one clock, with selectable vehicles, camera presets, frame controls and explicit inferred observations. A second complete FHWA camera was acquired and decoded for source integrity, separately from those CV totals. Ground-truth audits trace missing native states, source-located turns, signal-report timing and directional junction error. Frozen independent-site and cross-camera tests expose generalization limits. Native workers process real HLS and MJPEG streams; Next.js publishes genuine precomputed results without pretending to host persistent inference.",
    "accent": "green",
    "github": "https://github.com/youssef061204/ATLAS",
    "live": "https://atlas-mu-murex.vercel.app/retime",
    "docs": [
      {
        "label": "How signal retiming was tested",
        "url": "https://github.com/youssef061204/ATLAS/blob/main/docs/retiming.md"
      },
      {
        "label": "Ground-truth diagnosis in the live demo",
        "url": "https://atlas-mu-murex.vercel.app/ground-truth"
      },
      {
        "label": "ATLAS 8 methods, controlled ablations and limitations",
        "url": "https://github.com/youssef061204/ATLAS/blob/main/docs/reality-v8-diagnostics.md"
      },
      {
        "label": "ATLAS 7 results, architecture and limitations",
        "url": "https://github.com/youssef061204/ATLAS/blob/main/docs/reality-v7-results.md"
      },
      {
        "label": "Current presentation provenance and media licenses",
        "url": "https://github.com/youssef061204/ATLAS/blob/main/artifacts/portfolio/v8/source-license.txt"
      },
      {
        "label": "Archived ATLAS 6 experiment and errors",
        "url": "https://github.com/youssef061204/ATLAS/blob/main/docs/reality-v6-results.md"
      },
      {
        "label": "Video versus SUMO",
        "url": "https://atlas-mu-murex.vercel.app/reality"
      },
      {
        "label": "FHWA video attribution and license",
        "url": "https://atlas-mu-murex.vercel.app/demo/reality/v6/source-license.txt"
      },
      {
        "label": "Connected architecture",
        "url": "https://github.com/youssef061204/ATLAS/blob/main/docs/atlas-4-architecture.md"
      },
      {
        "label": "Verified engineering metrics",
        "url": "https://github.com/youssef061204/ATLAS/blob/main/docs/VERIFIED_ENGINEERING_METRICS.md"
      },
      {
        "label": "Signal-control results",
        "url": "https://github.com/youssef061204/ATLAS/blob/main/docs/signal-control-results.md"
      },
      {
        "label": "Five-city measured results",
        "url": "https://github.com/youssef061204/ATLAS/blob/main/docs/atlas-4-results.md"
      },
      {
        "label": "ATLAS 5 results and limitations",
        "url": "https://github.com/youssef061204/ATLAS/blob/main/docs/atlas-5-results.md"
      },
      {
        "label": "Twin validation",
        "url": "https://atlas-mu-murex.vercel.app/calibration?city=seattle"
      },
      {
        "label": "Robustness comparison",
        "url": "https://atlas-mu-murex.vercel.app/studio?city=seattle&cohort=atlas-5&case=high"
      }
    ],
    "scope": "Signal timing was tested in simulation, one junction at a time, and never on the street. Toronto doesn’t publish its current timings, so the comparison is a textbook plan from the same count. ATLAS was worse in 125 of 1,263 simulated hours, and its shorter cycles sometimes locked up small junctions. Video results: The same known Lankershim validation cohort improves from 0.6852 to 0.7259 raw point IDF1; these are 1 Hz / 4 m point metrics, not bounding-box benchmark scores. Peachtree held-out point IDF1 is 0.4901. Native trajectory MAE improves 16.71 to 13.64 m, but only 12.7% of reference states are within 4 m, counts regress, and physical acceptance fails. ATLAS 8 root-cause experiments use already exposed development data: an oracle state after Main Street reduces northbound error from 33.58 to 6.56 m on the same 374 states, but bypasses the unverified junction and is not deployable prediction. Extending the approach alone regresses. CityFlow held-out gains are small. Live trials have no accuracy ground truth. Zero accepted physical twins or observed field savings; public playback is historical video with precomputed real processing.",
    "stack": [
      "Python",
      "PyTorch",
      "OpenVINO",
      "OpenCV",
      "YOLO",
      "ByteTrack",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "Three.js",
      "scikit-learn",
      "SUMO",
      "SQLite",
      "Docker"
    ],
    "metrics": [
      {
        "value": "34%",
        "label": "less waiting in simulation",
        "detail": "Mean wait fell from 71.0 to 47.1 s per vehicle against a textbook plan, over 1,263 hours at 421 Toronto signals not used for tuning (95% interval 27% to 40%)."
      },
      {
        "value": "0.898",
        "label": "UA-DETRAC mAP@50",
        "detail": "4,260 real annotated frames; merged vehicle class; untouched pretrained baseline"
      },
      {
        "value": "0.793",
        "label": "UA-DETRAC IDF1",
        "detail": "Production ByteTrack; three complete sequences; official TrackEval; 4,260 annotated frames"
      },
      {
        "value": "2.344 mph",
        "label": "METR-LA graph MAE",
        "detail": "Five-minute directional GNN forecast across 207 highway sensors; one seed and historical chronological holdout, separate from city traffic"
      },
      {
        "value": "49,979",
        "label": "consecutive video frames",
        "detail": "13 complete newly processed NGSIM/CityFlow clips; every frame, frozen evaluations and an interactive geographically grounded 3D replay. Separate live stream trials are not counted here."
      }
    ],
    "decisions": [
      {
        "title": "Localize the physical failure with observed video",
        "body": "A 2,670-state lifecycle audit preserves every missing or misplaced reference vehicle. FHWA GIS locates just 10 of 63 initially mapped turns near the modeled Main Street junction; the others cannot be routed there. The controller report timestamps completed cycles but cannot verify 2005 lamp colors. In a same-374-state northbound oracle ablation, starting vehicles after Main Street cuts conditional position MAE from 33.58 to 6.56 m; southbound scores stay identical. Extending the approach from 15.49 to 95.49 m instead worsens overall position error. These are source-linked development diagnostics, not a validated or deployable twin."
      },
      {
        "title": "Improve perception, keep independent denominators",
        "body": "Development-selected multiscale aerial detection improves raw point IDF1 from 0.6852 to 0.7259 and reference coverage from 60.7% to 65.8% on the identical known Lankershim cohort. Matched position/speed errors slightly regress. A separate offline short-gap output reaches 0.7406, with 89 inferred scoring observations explicitly marked and hidden by default. It is never called live detection."
      },
      {
        "title": "Make the 3D twin geographically grounded and inspectable",
        "body": "Actual survey linework, historical georeferenced imagery, curved native lanes, instanced vehicle bodies/wheels/lights, orbit/follow presets and one playback clock connect source video to native simulation. Vehicle inspection exposes missing observations, tracker handoffs and delayed native admission. Building heights and decorative context stay labeled illustrative. Projections outside calibration support withhold physical speed."
      },
      {
        "title": "Diagnose physical errors instead of accepting animation",
        "body": "Nine development-only behavior settings and native insertion scheduling reduce uncapped trajectory MAE from 16.71 to 13.64 m on known regression data. Safety checks remain active and later reference states never force SUMO vehicles. Count MAE changes 2.79 to 2.86; only 12.7% of all reference states are within 4 m. The unchanged physical acceptance gate fails, so no new controller or field-benefit claim is promoted."
      },
      {
        "title": "Freeze models before new camera and city tests",
        "body": "A complete 14,961-frame Peachtree run yields 0.4901 point IDF1 and 61.2% reference coverage on a frozen independent-city interval. Vehicle-specific ReID raises CityFlow development IDF1 to 0.5162, but the separate S03 raw-box test improves only 0.1635 to 0.1649; cross-camera filtering regresses. Every cohort, failed temporal tail and annotation-convention adjustment remains separate."
      },
      {
        "title": "Operate genuine continuous video at no added service cost",
        "body": "A 60-second Caltrans HLS trial decodes 1,500 frames with no stream gaps and visually checked car-ID continuity. A daytime Taiwan MJPEG trial processes 258 changing frames, 142 with vehicle tracks, with five explicit reconnect resets. TLS stays verified; buffers and audit images are deleted. Neither trial has tracking/count ground truth, and the public Vercel site does not pretend to host a persistent CV worker."
      },
      {
        "title": "Make validation a visible product state",
        "body": "Five cities expose observed count series, estimated demand, chronology, coverage and explicit unavailable speed/travel-time/queue truth. Official follow-up resolves 23 Seattle street segments and acquires 240 Whitehall hourly surveys; historical lane mapping remains unverified. Demand reconstruction is not called simulator-state validation. The new Whitehall study fails, and no validated-twin count is invented."
      },
      {
        "title": "Freeze the selector, preserve the failed promotion",
        "body": "An occupancy-based portfolio with hysteresis, dwell time and deterministic phase-safety gating was frozen before 2,100 final paired SUMO runs across five cities, six scenarios and seven controllers. Delay falls 13.95% vs fixed and 7.36% vs max-pressure overall, but is 2.33% worse than cached MPC and regresses 28.75% in one Toronto episode. The worst-case guard fails; production remains unchanged. All 2,550 development/validation/final runs have zero modeled signal-safety violations."
      },
      {
        "title": "Test full processing costs and source-only transfer",
        "body": "Six counterbalanced complete-pipeline runs on one full 1,130-frame sequence measure 18.33 ByteTrack and 15.06 BoT-SORT FPS, including cold startup, inference, analytics and persistence. These do not replace the historical 29.4 FPS workload. Causal forecasting fixes Calgary transfer in the reused historical cohort, while Austin zero-shot worsens; no target labels or target normalization statistics select zero-shot parameters."
      },
      {
        "title": "Retain the ATLAS 4 transfer failures",
        "body": "The retained ATLAS 4 study uses five official count archives, whole-date chronological splits, persistence and calendar baselines, boosting, temporal MLPs and actual geographic messages. Its validation-selected models improve Seattle, Austin and Calgary; Toronto and London regress. Every four-city transfer rotation freezes preprocessing before fifth-city evaluation. Marginal uncertainty coverage is measured; proximity graphs are not surveyed traffic-flow graphs. ATLAS 5 reports its newer historical regression study separately."
      },
      {
        "title": "Faster planning without invented traffic gains",
        "body": "Cached vectorized MPC reproduces 1,000/1,000 original actions while observed planner p95 falls from 2.084 to 0.585 ms, a 71.95% reduction on synthetic decision snapshots. The 1,800-run held-out city study preserves original traffic outcomes and high-demand regressions against max-pressure. Experimental cooperative Q control improves three cities but regresses two, and remains unpromoted. No field savings or universal superiority is inferred."
      },
      {
        "title": "Measured graph learning, separate domains",
        "body": "A 3,617-parameter directional graph neural model learns local, upstream and downstream messages across 207 highway sensors. Five-minute MAE falls from 2.490 to 2.344 mph and fifteen-minute MAE from 3.214 to 2.975 mph under the original chronology and target masks. A matched temporal MLP isolates the graph benefit; epochs are selected on validation. These highway predictions are not relabeled as camera-derived city queues."
      },
      {
        "title": "Recognized benchmarks, untouched baselines",
        "body": "Evaluated pretrained detection with COCOeval and the production tracker with official HOTA/CLEAR/Identity metrics. METR-LA five-minute MAE is 2.490 mph versus persistence 2.813 across all 207 sensors under chronological holdout. Pinned source revisions and per-camera artifacts make the limited test scope explicit."
      },
      {
        "title": "Replace the failed controller, preserve the evidence",
        "body": "The original cyclic controller measured 66.45 s versus fixed 57.45 s and max-pressure 37.99 s; that failure remains published. Validation-selected 30-second MPC now measures 20.53 s across 10 new paired Cologne1 seeds: 65.7% lower delay than fixed and 45.3% lower than unchanged max-pressure, winning all 10 seeds. Untuned Ingolstadt1 transfer failed (40.08 s versus fixed 37.95 and max-pressure 28.16); forecasting's separate ablation benefit was small and uncertain. These are simulated interventions, not field improvements."
      },
      {
        "title": "Public replay without pretending to host inference",
        "body": "The Vercel deployment serves real previously processed trajectories, an attributed annotated video, forecasts, and cached simulation playback. Uploads and configuration changes remain in the local worker architecture. Missing metric calibration gates physical safety screens rather than inventing TTC/PET results."
      }
    ],
    "flow": [
      "Continuous traffic video",
      "Multiscale detection / tracking",
      "Calibrated observed trajectories",
      "Free-running native SUMO",
      "Synchronized 3D / measured errors"
    ],
    "media": {
      "hero": "retime.jpg",
      "video": "walkthrough-v8.mp4",
      "gallery": [
        {
          "file": "retime.jpg",
          "caption": "New timings for a real Toronto junction, with the wait for each hour of the counted day.",
          "alt": "ATLAS retiming page showing waits under a textbook plan and under ATLAS, and the timings to use",
          "width": 1440,
          "height": 1000
        },
        {
          "file": "video-twin-v7.jpg",
          "caption": "Actual Lankershim traffic video and its geographically registered 3D native SUMO reconstruction share playback time. The public experience is precomputed real processing.",
          "alt": "ATLAS actual traffic video beside a geographically grounded 3D reconstruction"
        },
        {
          "file": "vehicle-inspector-v7.jpg",
          "caption": "Selecting an actual vehicle links the video box, 3D camera, source tracker IDs, observation gaps and requested versus sampled native admission times.",
          "alt": "ATLAS selected tracked vehicle with synchronized 3D follow view and correspondence inspector"
        },
        {
          "file": "real-cv-v7.jpg",
          "caption": "The original Guadalajara traffic video remains playable with actual cached CV boxes and IDs. Its source is time-lapse, so physical speeds and field arrival rates are withheld.",
          "alt": "ATLAS original traffic video workspace showing real detection and tracking output"
        },
        {
          "file": "ground-truth-v8.jpg",
          "caption": "The real-video Ground Truth audit isolates a junction failure with a reference-assisted, nondeployable test. Original FHWA footage and survey geometry sit beside the measured errors; physical validation still fails.",
          "alt": "ATLAS Ground Truth diagnosis showing source video, surveyed geometry, and controlled SUMO error measurements"
        },
        {
          "file": "benchmarks-v7.jpg",
          "caption": "Preserved UA-DETRAC and chronological METR-LA benchmarks keep their original data, hardware and simulation scopes; video-domain experiments are separate.",
          "alt": "ATLAS benchmark dashboard showing verified real-world evaluation results"
        }
      ]
    }
  },
  {
    slug: "adrift",
    name: "ADRIFT",
    category: "Ocean drift forecasting / Search planning",
    intro: "Paste a drifting buoy’s last positions and get a search route for your boat. Simulated boats came within 1 km of 67% of real buoys after 12 hours, against 44% when following their recent speed.",
    problem: "Research buoys break loose or go quiet and someone has to fetch them. By the time a boat arrives the buoy has moved, so the crew has to decide where to start and how wide to search.",
    system: "The recovery page runs the trained forecaster in the browser, draws 1,500 possible drifts, tries search patterns that move with the water, and saves the best one as a GPX file for a chartplotter. The same model forecasts about 70 real buoys every day and is scored in public once they report. In the simulator, I paired 48 hours of buoy history with archived wind forecasts to predict the next 36 hours. The browser loads a set of predicted paths and runs the search planner in a Web Worker. Each missed scan reduces the weight of paths that passed near the vessel. You can branch on both possible answers to a directional query, then reveal the recorded track to compare routes.",
    accent: "blue",
    github: "https://github.com/youssef061204/ADRIFT",
    live: "https://youssef061204.github.io/ADRIFT/recover.html",
    docs: [
      { label: "How recovery was tested", url: "https://github.com/youssef061204/ADRIFT/blob/main/docs/RECOVERY.md" },
      { label: "Live forecasts and scores", url: "https://youssef061204.github.io/ADRIFT/live.html" },
      { label: "Research report", url: "https://github.com/youssef061204/ADRIFT/blob/main/artifacts/v2/REPORT.md" },
      { label: "Independent review", url: "https://github.com/youssef061204/ADRIFT/blob/main/docs/REVIEW.md" },
    ],
    scope: "Recovery was tested with simulated boats on recorded buoy tracks more than 100 km from land. A real crew can miss a buoy at 1 km. The buoy tracks are historical. Detection and the 85%-reliable directional sensor are simulated. The original sample used two selection passes where the protocol specified one. An exploratory rerun using the written rule also favored adaptive over fixed querying. The partial April follow-up was inconclusive.",
    stack: ["Python", "PyTorch", "NumPy", "Polars", "FastAPI", "SQLite", "TypeScript", "React", "Three.js", "Web Workers", "Docker"],
    metrics: [
      { value: "67%", label: "of buoys reached within 1 km", detail: "Simulated search of 867 real buoys from early 2026, starting 12 hours after the last position. Following recent speed reached 44%, circling the last position 34%." },
      { value: "56.8M", label: "validated buoy positions", detail: "Hourly observations from the Global Drifter Program, 2017 through partial April 2026." },
      { value: "4,096", label: "paths per demo", detail: "Each of 12 historical scenarios includes a 36-hour forecast. The browser updates path probabilities as observations arrive." },
      { value: "512", label: "paired searches", detail: "One window per buoy from January through March 2026. Eleven policies shared a 96 km travel cap and twelve sensing opportunities." },
      { value: "+1.68 pp", label: "simulated detection gain", detail: "Adaptive versus fixed querying, from 34.00% to 35.68% (95% paired interval +0.18 to +3.15 percentage points). Entropy and random scheduling scored similarly." },
    ],
    decisions: [
      { title: "Use only weather available at the start", body: "I checked publication times for archived wind forecasts and sampled them at the last known fix. Wind and strain reduced average displacement error from 7.84 to 7.54 km in matched models. An earlier temporal convolutional network still led at 7.21 km." },
      { title: "Keep each predicted path intact", body: "A missed scan tells you something about where the buoy might be later. Keeping positions linked across time lets the planner carry that evidence forward and compare the next scan with both outcomes of a query." },
      { title: "Recheck the sampling rule", body: "Only 37 of the original 512 windows survived a literal reading of the protocol. I kept the original results and reran the comparison separately. The exploratory difference was +2.56 percentage points, with a 95% interval of +0.93 to +4.20." },
    ],
    flow: ["Buoy history and archived wind", "Trajectory forecasts", "Bayesian search", "Recorded track replay"],
    media: {
      hero: "recover.jpg",
      video: "demo.mp4",
      videoCaption: "A 50-second walkthrough of ADRIFT 2.0, from choosing a buoy to comparing two answers and revealing the recorded track.",
      gallery: [
        { file: "recover.jpg", caption: "A search route for a real buoy, planned from its last 48 hours.", alt: "ADRIFT recovery page with a square spiral search route around the expected drift", width: 1440, height: 1000 },
        { file: "observatory.png", caption: "Choose a historical buoy, search policy and travel budget.", alt: "ADRIFT globe with a selected buoy and mission settings", width: 1440, height: 900 },
        { file: "forecast.png", caption: "Explore the forecast one hour at a time.", alt: "A fan of possible buoy paths above the recorded track in the 3D viewer", width: 1440, height: 900 },
        { file: "answers.png", caption: "Compare the two possible answers to the same directional query.", alt: "Two synchronized views showing different path weights after opposite sensor answers", width: 1440, height: 900 },
        { file: "reveal.png", caption: "Reveal the buoy's recorded track alongside the search routes.", alt: "Archived buoy positions overlaid on the simulated search", width: 1440, height: 900 },
      ],
    },
  },
  {
    slug: "precall",
    name: "PRECALL",
    category: "Semantic search / Public data / Forecasting",
    intro: "Describe what your car is doing. See how many owners report the same fault, what the carmaker told its dealers, and whether a repair program exists.",
    problem: "The US government publishes every car complaint, recall and dealer bulletin, but across 1.6 million reports it's hard to find the ones that match your car. Owners can pay for repairs the maker already covers.",
    system: "I trained a 23-million-parameter text encoder on complaints about the same cars, then shrank it to 22 MB so it runs in the browser. Your description becomes a vector on your device and is compared with faults grouped from owners' own words. Each result is a two-page file for the dealer: mileage, timeline, bulletins, repair programs and recalls. A daily job checks the government's files, rebuilds the static site and publishes it, with no server and no running cost.",
    accent: "orange",
    github: "https://github.com/youssef061204/PRECALL",
    live: "https://youssef061204.github.io/PRECALL/",
    docs: [
      { label: "Explained in plain English", url: "https://github.com/youssef061204/PRECALL/blob/main/docs/EXPLAIN.md" },
      { label: "Decisions", url: "https://github.com/youssef061204/PRECALL/blob/main/docs/DECISIONS.md" },
      { label: "Model card", url: "https://github.com/youssef061204/PRECALL/blob/main/docs/MODEL_CARD.md" },
      { label: "Data card", url: "https://github.com/youssef061204/PRECALL/blob/main/docs/DATA_CARD.md" },
      { label: "Evidence files", url: "https://github.com/youssef061204/PRECALL/tree/main/evidence" },
    ],
    scope: "Reports are what owners told the government, not proof of a defect. The search, grouping and repair-program labels were made by an AI model working blind and haven't been checked by a person. Two targets were missed: the encoder gained 4.1 points over the untrained model against a goal of 5, and the watchlist was right 9% of the time in 2023-2025 against a goal of 30%.",
    stack: ["Python", "PyTorch", "ONNX Runtime Web", "Polars", "DuckDB", "dbt", "TypeScript", "Astro", "WebGL2", "Web Workers", "GitHub Actions"],
    metrics: [
      { value: "1.6M", label: "owner reports searched", detail: "1,610,714 vehicle complaints from NHTSA's public files, joined with 262,682 dealer bulletins and 26,585 recalls." },
      { value: "87.9", label: "search quality (nDCG@10)", detail: "On 29 test questions. Keyword search scored 77.5, the same model untrained 83.7, and a teacher model 26 times larger 85.8." },
      { value: "82.0", label: "fault grouping (B-cubed F1)", detail: "On a car kept out of tuning, the 2018 Honda CR-V. NHTSA's own part codes scored 62.2." },
      { value: "9.0%", label: "watchlist hit rate", detail: "Share of the top 50 followed by government action within a year, 2023-2025. A random list scored 3.2%." },
    ],
    decisions: [
      { title: "Publish the rule that beat my model", body: "A forecasting model with 40 signals did no better than one simple rule on 2013-2022, and worse on 2023-2025. The site uses the rule, shows no probabilities and says why." },
      { title: "Keep the question on the device", body: "People describe crashes and injuries. The model and each car's data are downloaded, and the search happens locally. A browser test confirms the typed words never appear in a network request." },
      { title: "Make forecasts impossible to rewrite", body: "Each week's fifty faults are frozen in a public log where every entry contains the hash of the one before. A year later each list is scored in the open." },
    ],
    flow: ["Government files", "Checked tables", "Text encoder", "Fault groups", "Static site"],
    media: {
      hero: "answer.png",
      video: "demo.mp4",
      videoCaption: "One question about a 2017 Ford Escape, then the replay of reports since 2000, the watchlist and the public record.",
      gallery: [
        { file: "home.png", caption: "The home page asks one question. Each light is an owner's report.", alt: "PRECALL home page with a question box beside a dark panel of small lights", width: 1440, height: 900 },
        { file: "answer.png", caption: "1,768 owners of a 2017 Escape describe the same kind of fault. The maker's repair program is on file.", alt: "A PRECALL case file titled Coolant intrusion into the engine, with charts and next steps", width: 1440, height: 900 },
        { file: "watchlist.png", caption: "Fifty faults to watch, with how often earlier lists were right.", alt: "PRECALL watchlist showing three trucks with their report counts and related investigations", width: 1440, height: 900 },
        { file: "rewind.png", caption: "Rewind replays 1.2 million reports from 2000 to today.", alt: "A dark star map of reports grouped by part in PRECALL Rewind", width: 1440, height: 900 },
      ],
    },
  },
  {
    slug: "forge",
    name: "FORGE",
    category: "Local AI / Program synthesis / Permissions",
    intro: "Show FORGE a report you make by hand and it works out how to make the next one, in your browser, with no AI model. Or describe a small tool and a free model on your own computer drafts it.",
    problem: "AI assistants can only use the tools they've been given. Letting one write and run its own code is risky, and small models that run on a laptop are often wrong.",
    system: "Teach by example takes last month's files and the finished report, then searches for a rule that gives back every cell. It asks when two rules both fit, points at cells that look like slips and names any figure you never mentioned. A 7-billion-parameter model writes several drafts in a small language that can't name a file, a network address or a process. FORGE runs each one on your data and on altered copies of it, groups the drafts that behave the same and asks you when two readings differ. You see the winner's effect on your real rows and a permission card listing what it may touch. Once approved, any MCP assistant, such as Claude Code or Cursor, can call it. Tools can also read mail and calendars, draft replies and run on a schedule.",
    accent: "blue",
    github: "https://github.com/youssef061204/FORGE",
    live: "https://forge-showcase-pi.vercel.app",
    docs: [
      { label: "Evaluation and failure analysis", url: "https://github.com/youssef061204/FORGE/blob/main/docs/EVALUATION.md" },
      { label: "Security", url: "https://github.com/youssef061204/FORGE/blob/main/docs/SECURITY.md" },
      { label: "Architecture", url: "https://github.com/youssef061204/FORGE/blob/main/docs/ARCHITECTURE.md" },
      { label: "Decisions", url: "https://github.com/youssef061204/FORGE/blob/main/docs/DECISIONS.md" },
    ],
    scope: "Teach by example runs for real in the online demo. On report types it was trying for the first time, it got 599 of 738 second files completely right (81%), with made-up files and FORGE improving between sets. The rest of the demo plays recordings of real builds, because the model needs a local graphics card. In the 200-request test, 51 results passed every automatic check and were still wrong, so the preview matters. I wrote the test requests as well as the code. An earlier sealed test, run before FORGE could use mail, calendars or schedules, scored 17 of 100.",
    stack: ["TypeScript", "Next.js", "React", "Ollama", "Qwen2.5 7B", "Model Context Protocol", "SQLite", "Zod", "Vitest", "Playwright"],
    metrics: [
      { value: "121/200", label: "unseen requests solved", detail: "One run on requests frozen before the work they measure. 95% interval: 54% to 67%. The version before solved 82 of the same 200." },
      { value: "14/14", label: "attacks stopped", detail: "Hidden instructions, altered programs, flooding and self-approval, each run against a real copy of FORGE and kept as an automated test." },
      { value: "8.3 s", label: "to the first preview", detail: "Median in the same test, on a laptop with an 8 GB graphics card." },
    ],
    decisions: [
      { title: "Give the model a language, not a shell", body: "Drafts are short lists of steps such as filter, join and summarize. The language has no way to open a file, reach the network or loop forever, so those risks don't depend on the model behaving." },
      { title: "Agreement is evidence, not proof", body: "FORGE picks the behavior most drafts share. Drafts from one model also share its mistakes, so the app says how many agreed, shows real rows and leaves the decision to you." },
      { title: "Tie approval to the exact program", body: "Approving a tool records a fingerprint of it. If one character changes, the approval no longer applies, and an assistant can ask for a tool but can't approve one." },
    ],
    flow: ["Plain request", "Several drafts", "Tests on your data", "Your approval", "MCP tool"],
    media: {
      hero: "preview.png",
      video: "demo.mp4",
      videoCaption: "A recorded build from request to permission card, then the Safety Lab and the published test scores.",
      gallery: [
        { file: "preview.png", caption: "The winning draft in plain English, with the effect of each step on real rows.", alt: "FORGE preview showing recipe steps beside the input rows and the proposed result", width: 1440, height: 900 },
        { file: "passport.png", caption: "The permission card lists what the tool may do and what it can't.", alt: "FORGE permission passport with an allowed list and a forbidden list", width: 1440, height: 900 },
        { file: "safety.png", caption: "The Safety Lab replays fourteen attacks and shows which layer stopped each one.", alt: "FORGE Safety Lab with a list of attacks marked stopped", width: 1440, height: 900 },
        { file: "scorecard.png", caption: "Every published score, including the failures.", alt: "FORGE scorecard with test results", width: 1440, height: 900 },
      ],
    },
  },
  {
    slug: "applirt",
    name: "Applirt",
    category: "Job search / Application workspace / Extension",
    intro: "Describe the job you want in a sentence and search thousands of live listings from employers' own boards. Applirt then prepares a resume and cover letter using only details you've confirmed.",
    problem: "Job applications mean typing the same details into a different form every time. Tools that automate it often guess, and a wrong answer goes out under the applicant's name.",
    system: "Applirt reads the public job boards of 122 employers and keeps the listings in memory. A rule-based parser turns a sentence such as \"software internship in Toronto\" into a role, place, level and employment type, then filters and ranks the results. Your resume is split into separate claims, and you confirm each one before it can appear in a document. The app prepares the files, hands you over to the employer's own form and tracks what happened. It works without an account, and your data stays in the browser.",
    accent: "violet",
    github: "https://github.com/youssef061204/Applirt",
    live: "https://applirt.vercel.app",
    docs: [
      { label: "Implementation and test record", url: "https://github.com/youssef061204/Applirt/blob/main/docs/applirt-progress.md" },
    ],
    scope: "Applirt never submits an application: you send it on the employer's site. Coverage is limited to employers with public Greenhouse, Lever, Ashby or Recruitee boards, and leans towards technology companies. Accounts and cloud sync are built and tested locally but switched off online. The applicant in these screenshots is made up.",
    stack: ["TypeScript", "Next.js", "React", "IndexedDB", "PDF.js", "Web Workers", "Chrome extension", "Supabase", "Playwright"],
    metrics: [
      { value: "17,774", label: "live listings", detail: "On the deployed site on December 26, 2026. The count changes as jobs open and close." },
      { value: "122", label: "employer boards", detail: "All of them answered in that check. A failed board is retried, then reported to the user." },
      { value: "0.5 s", label: "search response", detail: "Median of three requests to the deployed site once the listings were loaded. The first visit after a restart shows partial results while boards load." },
    ],
    decisions: [
      { title: "Only confirmed facts reach a document", body: "Two resumes can disagree about the same result. Applirt shows the conflict and asks which is right, and leaves anything unconfirmed out of the resume and letter." },
      { title: "Search by rule, not by model", body: "Parsing a request with rules is free, instant and explainable: each filter appears as a chip you can remove. An internship search leaves out listings that don't state their type, so the results stay short but relevant." },
      { title: "Show results before every board answers", body: "One slow employer shouldn't hold up a search. After four seconds the app shows what it has, says how many employers are still loading, and fills in the rest." },
    ],
    flow: ["Employer job boards", "Sentence to filters", "Confirmed resume facts", "Employer's own form"],
    media: {
      hero: "matches.png",
      video: "demo.mp4",
      gallery: [
        { file: "matches.png", caption: "Live results for \"Software internship in Toronto\", with the reasons each one matched.", alt: "Applirt search results beside the full description of a software internship", width: 1440, height: 900 },
        { file: "confirm.png", caption: "Each resume detail is confirmed before it can be used. Shown with a made-up applicant.", alt: "A list of resume details with checkboxes in Applirt", width: 1440, height: 900 },
        { file: "review.png", caption: "The prepared resume, built from confirmed details and ready to edit or download.", alt: "Applirt document review screen showing a generated resume", width: 1440, height: 900 },
        { file: "home.png", caption: "One question to start.", alt: "Applirt home page asking What job do you want?", width: 1440, height: 900 },
      ],
    },
  },
  {
    "slug": "gameplan",
    "name": "GamePlan",
    "category": "Football tracking / Match reports / 3D replay",
    "intro": "Coaches can turn their players’ running-watch files into a match report: who ran how far, where they played and who faded. You can also freeze a real attack, pick a pass and see what happened.",
    "problem": "GPS vests are out of reach for many amateur teams, but plenty of players already wear a running watch. Adding up a watch’s positions counts its wobble as running, so the totals need correcting first. A broadcast shows the pass the player made. Analysts also want to see the receivers they could have picked, the pressure on each lane and how a change in defensive shape would affect the decision.",
    "system": "The match report smooths each player’s track by how noisy their own watch is, finds the pitch from where the team ran and guesses kick-off and half-time. It runs in the browser, and the files are never uploaded. The Decision Studio reconstructs six moments from Metrica Sports tracking in an interactive 2D pitch and a Three.js stadium. The browser scores eligible receivers on a frozen tracking frame, then runs seeded pass simulations in a worker. The Match Centre keeps its own live pitch and timeline visible while you open tactical analysis, player statistics or the analyst. A searchable team directory links to scouting dossiers drawn from 1,551 StatsBomb matches.",
    "accent": "lime",
    "github": "https://github.com/youssef061204/gameplan",
    "live": "https://gameplan-smoky-one.vercel.app/watch",
    "liveLabel": "Make a match report",
    "docs": [
      {
        "label": "How the match report was tested",
        "url": "https://github.com/youssef061204/gameplan/blob/main/docs/watch-report.md"
      },
      {
        "label": "Public Match Centre",
        "url": "https://gameplan-smoky-one.vercel.app/livemode"
      },
      {
        "label": "Tracking methods and limitations",
        "url": "https://github.com/youssef061204/gameplan#live-mode-touchline-engine"
      },
      {
        "label": "Live engine evaluation script",
        "url": "https://github.com/youssef061204/gameplan/blob/main/scripts/eval-live.ts"
      }
    ],
    "scope": "The match report was tested with simulated watches made from camera tracking of one match, not with real watches. It reads high-speed running about 16% low, and top speed is a rough guide. The Decision Studio walkthrough was recorded from the local build. The public Match Centre replays provider tracking in simulated-live mode. Completion estimates and simulation outcomes describe model behavior. The forecast and pass-model figures come from a single held-out Metrica match.",
    "stack": [
      "TypeScript",
      "Next.js",
      "Three.js",
      "Web Workers",
      "PyTorch",
      "scikit-learn",
      "TensorFlow.js",
      "Vitest",
      "Playwright"
    ],
    "metrics": [
      {
        "value": "0.7%",
        "label": "match report distance error",
        "detail": "55 m in 8,236 m per player over 26 players, using simulated watches with good signal. Adding up the positions was 480 m off. With poor signal: 152 m against 3,974 m."
      },
      {
        "value": "6",
        "label": "playable match decisions",
        "detail": "Each situation uses a real freeze frame, three eligible receivers and a provider-annotated outcome."
      },
      {
        "value": "1,000",
        "label": "trials per simulation",
        "detail": "A seeded browser worker models passing outcomes, including interceptions, loose balls and offside."
      },
      {
        "value": "2.44 m",
        "label": "3-second forecast error",
        "detail": "Held-out Metrica Game 2. The deployed MLP-K improved on constant velocity at 3.14 m."
      },
      {
        "value": "0.834",
        "label": "pass completion AUC",
        "detail": "Measured on 1,137 held-out real passes. A model using distance alone reached 0.610."
      },
      {
        "value": "0.81",
        "label": "pass detection F1",
        "detail": "Tracking-only event detection evaluated against 964 provider annotations."
      },
      {
        "value": "95%",
        "label": "team possession accuracy",
        "detail": "Measured at 1,221 annotated on-ball events using positions available at the time."
      }
    ],
    "decisions": [
      {
        "title": "The cross to #10",
        "body": "At 08:06.9, the pass model estimated a 15% completion chance for #10. The recorded cross reached #10 and led to a goal. Moving the defensive line two metres up flags the receiver offside in the edited scenario."
      },
      {
        "title": "Freeze the inputs before the pass",
        "body": "The pass model and simulator use the tracked positions and velocities available at the decision. The recorded outcome is revealed after the selection."
      },
      {
        "title": "The same pitch stays on screen",
        "body": "The live feed, stadium canvas and timeline stay mounted when the analysis panel changes. Spectators can widen the panel or return to the match statistics."
      },
      {
        "title": "Benchmark the choices across the match",
        "body": "686 of 964 annotated passes had a matching tracked ball carrier and a legal tracked receiver. The shortest-pass rule matched the actual receiver most often. Expected-threat ranking agreed 20.0% of the time, versus 30.8% for the shortest pass."
      },
      {
        "title": "Keep the opening board light",
        "body": "A generated tactical board displays the freeze frame immediately. The mobile browser loads the full replay and 3D tools when the visitor needs them."
      }
    ],
    "flow": [
      "Provider tracking",
      "Decision frame",
      "Eligible receivers",
      "Seeded pass trials",
      "Replay and compare"
    ],
    "media": {
      "hero": "decision-hero.webp",
      "video": "decision-studio.mp4",
      "preview": "decision-preview.mp4",
      "videoCaption": "Recorded from the local build. The walkthrough covers a receiver selection, the observed pass, the defensive-line experiment and the live Tactical Lab.",
      "evidence": [
        {
          "file": "decision-evaluation.md",
          "label": "Receiver-choice evaluation"
        },
        {
          "file": "decision-verification.md",
          "label": "Verification and performance notes"
        }
      ],
      "gallery": [
        {
          "file": "watch.jpg",
          "caption": "A match report from the example files: the player table, one player’s heatmap and the team’s average positions.",
          "alt": "GamePlan match report with a table of players above two pitch maps",
          "width": 1280,
          "height": 1900
        },
        {
          "file": "decision-board.webp",
          "caption": "The opening decision uses the positions recorded before the pass.",
          "alt": "A tactical board with three selectable receivers",
          "width": 1376,
          "height": 550
        },
        {
          "file": "decision-comparison.webp",
          "caption": "Compare the selected lane with the recorded receiver after the replay.",
          "alt": "Recorded outcome beside the selected pass estimate",
          "width": 1376,
          "height": 710
        },
        {
          "file": "decision-offside.webp",
          "caption": "Step the defence up two metres and the simulator flags the selected receiver offside.",
          "alt": "Defensive line and passing options shown on the tactical pitch",
          "width": 1376,
          "height": 924
        },
        {
          "file": "decision-live.webp",
          "caption": "The Tactical Lab shares the screen with the running stadium and timeline.",
          "alt": "Live Match Centre with the Tactical Lab beside the stadium",
          "width": 1376,
          "height": 1179
        },
        {
          "file": "decision-phone.webp",
          "caption": "The phone layout opens on the frozen decision with full-width receiver buttons.",
          "alt": "GamePlan receiver choices on a phone viewport",
          "width": 366,
          "height": 1002
        }
      ]
    }
  },
  {
    slug: "mizan",
    name: "MIZAN",
    category: "Finance operations / Arabic and English / Audit trail",
    intro: "Helps Saudi finance teams work out what suppliers owe them in purchase rebates, get it approved by a second person and record the payment.",
    problem: "Suppliers often promise a discount once a buyer passes a spending target. Checking the amount means matching a signed agreement against purchases, returns and credits already received, and a mistake can mean claiming too much or missing money.",
    system: "A preparer records the signed terms and imports a purchase file from the accounting system. MIZAN calculates the rebate in whole halalas and shows the rows behind it. A different person checks the evidence and approves the balance. The team then tracks the request until it's paid or offset. Every step joins a signed, linked history, so a later change to the record can be detected. Every screen works in Arabic, right to left, and English.",
    accent: "green",
    github: "https://github.com/youssef061204/MIZAN",
    live: "https://mizan-demo-umber.vercel.app",
    docs: [
      { label: "Verification", url: "https://github.com/youssef061204/MIZAN/blob/main/docs/EVALUATION.md" },
      { label: "Decisions", url: "https://github.com/youssef061204/MIZAN/blob/main/docs/DECISIONS.md" },
      { label: "Import format", url: "https://github.com/youssef061204/MIZAN/blob/main/docs/IMPORT.md" },
    ],
    scope: "No company uses MIZAN yet, and the market research is desk research. All data shown is made up. The online demo gives each visitor a private workspace that is erased, and lets one person play both roles. It covers one supplier, one period and one incentive per agreement.",
    stack: ["Python", "Django", "PostgreSQL", "SQLite", "HTML and CSS", "Docker", "Playwright"],
    metrics: [
      { value: "300/300", label: "random cases matched", detail: "Rebates compared with a separate decimal calculation, on top of a worked example published by the Saudi tax authority." },
      { value: "19.8 ms", label: "for 10,000 rows", detail: "Median of seven calculations of 5,000 purchases and 5,000 returns on my computer. Reading and saving the file are not included." },
      { value: "2", label: "people for every approval", detail: "The person who prepares a balance can't approve it. The rule is checked again when the approval is saved." },
    ],
    decisions: [
      { title: "Refuse an unclear case", body: "Claiming too much from a supplier is worse than stopping. Files with mismatched totals, other currencies or missing prerequisites are held back with a reason." },
      { title: "No AI in the calculation", body: "The amount comes from fixed rules and exact whole numbers, so the same file always gives the same answer and anyone can trace it to its rows." },
      { title: "Settle once, even at the same moment", body: "Two people recording the same payment can't both succeed. A PostgreSQL test makes two attempts at once and checks that only one is saved." },
    ],
    flow: ["Signed terms", "Purchase file", "Calculated rebate", "Second-person approval", "Proof of payment"],
    media: {
      hero: "home.png",
      video: "demo.mp4",
      gallery: [
        { file: "home.png", caption: "What is ready to review, still owed and already settled.", alt: "MIZAN overview with rebate totals and four supplier agreements", width: 1440, height: 900 },
        { file: "arabic.png", caption: "The same workspace in Arabic.", alt: "MIZAN overview in Arabic, laid out right to left", width: 1440, height: 900 },
        { file: "case.png", caption: "One agreement, from purchases to the remaining balance.", alt: "MIZAN reconciliation showing purchases, calculated rebate, credits and balance", width: 1440, height: 900 },
        { file: "history.png", caption: "Each step records who did it and when.", alt: "MIZAN agreement terms and a list of recorded actions", width: 1440, height: 900 },
      ],
    },
  },
  {
    slug: "sight",
    name: "SIGHT",
    category: "Assistive navigation / On-device vision / Android",
    intro: "An Android assistive navigation companion with spoken destination choices, walking directions, local camera observations, and offline voice commands.",
    problem: "A walking instruction and a camera description are useful only when they preserve context, communicate uncertainty, and arrive at the right time. Blind and visually impaired users also need clear recovery when location, vision, or speech is unavailable.",
    system: "Kotlin and Jetpack Compose coordinate Photon place search, FOSSGIS OSRM walking routes, spoken numbered destination choices, location-based turn cues, progress tracking and rerouting. Optional Valhalla pedestrian routing retains mapped mobility features without certifying present accessibility. CameraX, MediaPipe and ML Kit feed a temporal evidence model while Find and Read preserve route context. Android on-device recognition has a bundled Vosk fallback; a deterministic safety layer checks speech before output. A purpose-built road-segmentation network is available for diagnostics, with automatic road narration disabled after its held-out false-event gate failed.",
    accent: "green",
    github: "https://github.com/youssef061204/SIGHT",
    docs: [
      { label: "Download Android preview APK", url: "https://github.com/youssef061204/SIGHT/releases/tag/public-preview" },
      { label: "Build and installation instructions", url: "https://github.com/youssef061204/SIGHT#build-and-install" },
      { label: "Product engineering report and limitations", url: "https://github.com/youssef061204/SIGHT/blob/main/docs/product-engineering-report.md" },
      { label: "Integrated Android validation", url: "https://github.com/youssef061204/SIGHT/blob/main/evaluation/results/product-validation/summary.json" },
      { label: "Pedestrian model evaluation and failed release gate", url: "https://github.com/youssef061204/SIGHT/blob/main/evaluation/results/pedestrian-balanced/report.md" },
      { label: "Navigation providers and evaluation", url: "https://github.com/youssef061204/SIGHT/blob/main/evaluation/results/product-navigation/README.md" },
    ],
    scope: "Assistive software under evaluation, not a certified mobility aid. Public-provider samples, held-out photographs, constructed location traces, Android emulators and Meta mock execution answer different questions. Automatic road narration remains off because its false-event limit failed; sidewalks, crosswalks, pedestrian-signal states and stairs are not validated visual capabilities. Physical-phone performance, noisy microphone recognition, glasses hardware, battery life, human TalkBack usability and independent outdoor navigation remain unverified. No route or image prediction establishes crossing safety or a clear walking path.",
    stack: ["Kotlin", "Jetpack Compose", "CameraX", "MediaPipe", "ML Kit", "LiteRT", "Vosk", "On-device ML", "Geospatial Routing", "Android"],
    metrics: [
      { value: "6 / 6", label: "public place searches", detail: "Six fixed public-landmark queries returned results and three walking routes returned HTTP 200 / provider Ok across Toronto, Ottawa and Kingston. This small service sample is not a field-navigation reliability estimate." },
      { value: "0.645", label: "held-out road pixel IoU", detail: "40 independently held-out photos: pixel precision 76.1%, recall 80.9%. Road-presence detection produced 17 TP / 1 FP / 3 FN / 19 TN; 0.025 false events/image exceeds the frozen 0.02 budget, so automatic road narration is disabled." },
      { value: "0.604", label: "held-out object AP50", detail: "Unchanged selective Lite2 detector on 80 licensed COCO photographs; FAST baseline: 0.501. Operating precision is 94.9% and recall 33.9%; this is separate from road segmentation and field object-finding success." },
    ],
    decisions: [
      { title: "Connect destination choice to real walking guidance", body: "Explicit provider consent, spoken numbered place choices and Android location permission lead to real route geometry. Guidance accounts for stale or inaccurate GPS, repeated off-route evidence, recalculation and explicit arrival confirmation. Optional Valhalla mapped mobility details remain separate from physical accessibility; a failed request never silently becomes a different route provider." },
      { title: "Keep the route while finding or reading", body: "Visual tasks share the runtime without discarding navigation context. Supported objects use fresh temporal confirmation. Entrance and elevator requests can instead search captured sign text, with an explicit disclosure that recognized words do not verify a physical entrance, elevator or its location. Unvalidated attributes and object classes are not invented." },
      { title: "Retain the failed road-speech gate", body: "A purpose-built Intel road/curb/marking network was checked against its reference graph, repaired without changing trained weights and evaluated on a new 100-photo corpus with frozen splits. The final 40-photo presence test reached 94.4% precision and 85.0% recall but exceeded the false-event budget. Automatic surface speech stays disabled; opt-in diagnostics and separate traffic-class observations do not become crossing clearance." },
      { title: "Make commands local and bounded", body: "The app prefers Android's on-device recognition and provides a checksum-verified bundled English Vosk fallback for Android 8 and newer. One requested utterance, cancellation generations, explicit microphone status and hardware-key controls support operation without a wake-word listener. Microphone audio is not saved or uploaded; real-user accents, noise and physical microphone behavior require separate evaluation." },
      { title: "Prioritize fresh guidance over unrelated narration", body: "A bounded queue prioritizes environmental observations and navigation, suppresses unrelated descriptions during a route, and rechecks evidence at dispatch and speech start. Microphone use pauses expensive camera inference; interruptions cannot replay expired directions. Image-relative coordinates remain distinct from body orientation and physical clearance." },
      { title: "Keep verification levels distinct", body: "Real provider responses, production-engine replays over constructed GPS traces, independent model annotations and native Android checks retain separate evidence. The integrated runtime passed 15 native checks on each of Android 11 and 15, eight official Meta Mock Device Kit checks, two Google offline speech-synthesis checks, 146 JVM tests and 14 Python checks. These automated runs and simulated camera input do not establish physical mobility performance or human TalkBack usability." },
    ],
    flow: ["Spoken destination choice", "Pedestrian route + location", "Local vision / Find / Read", "Fresh evidence + safety checks", "Prioritized spoken guidance"],
    media: {
      layout: "phone",
      hero: "assist-route.png",
      video: "demo.mp4",
      videoCaption: "Silent walkthrough of the actual Android 15 app with live Photon destination search and OSRM walking routes. Commands were typed, GPS was injected at a fixed Toronto coordinate, and the camera used Android's virtual scene. This demonstrates the implemented runtime; microphone recognition, outdoor walking and physical glasses use require separate evidence.",
      gallery: [
        { file: "assist-route.png", caption: "Live OSRM walking guidance in the native Android 15 app. This emulator run used an injected Toronto GPS coordinate; mapped turn distance does not establish precise sidewalk position or crossing safety.", alt: "SIGHT Assist screen with location active, route guiding and a mapped left turn in approximately 50 metres", width: 540, height: 1200 },
        { file: "destination-choices.png", caption: "Numbered CN Tower destination choices returned by live Photon search. This walkthrough used typed commands; local microphone recognition is evaluated separately.", alt: "SIGHT lists numbered CN Tower search matches and explains how to choose an option", width: 540, height: 1200 },
        { file: "entrance-text-search.png", caption: "Entrance requests retain the route and disclose the OCR sign-text fallback. The expired GPS fix is shown explicitly; recognized words do not verify a physical entrance or its location.", alt: "SIGHT explains its sign-text search fallback while retaining the route and reporting an expired GPS fix", width: 540, height: 1200 },
        { file: "developer-camera.png", caption: "Native camera diagnostics from Android's virtual scene, including actual counters for this screenshot session. These values are not a controlled performance benchmark or physical-phone measurement.", alt: "SIGHT Developer screen showing the virtual camera scene, inference counters and reduced-capability status", width: 540, height: 1200 },
        { file: "large-text-settings.png", caption: "Settings captured at Android font scale 2.0 with a wrapping navigation bar. This visual and automated coverage does not establish human TalkBack usability.", alt: "SIGHT Settings at double text size with speech controls and a two-row navigation bar", width: 540, height: 1200 },
      ],
    },
  },
  {
    slug: "meridian",
    name: "MERIDIAN",
    category: "Data engineering · Streaming recovery · Forecasting",
    intro: "A Spark/Delta lakehouse and Kafka replay system that reconciles 1.07M real retail invoice lines, and lets you break the data pipeline and watch it recover.",
    problem: "A retailer's invoice exports, dashboard and demand plans disagree. Repeated deliveries, late rows, re-exports and corrections make a naive sum wrong, and nobody can trace a number back to its source rows.",
    system: "UCI Online Retail II flows through version-controlled Spark SQL into Bronze, Silver and Gold Delta tables with a stable source-row identity and decimal money rules, and is then published through pinned Delta versions, DuckDB validation and an atomic pointer swap. The same history is replayed through Kafka into Spark Structured Streaming with idempotent foreachBatch writes, revision-aware MERGE, quarantine and a durable late-arrival backfill. A FastAPI + React app serves the trusted numbers, row-level lineage, forecasts and a one-click incident-and-repair demo. The public demo replays recorded responses; Spark, Kafka and DuckDB run locally in Docker.",
    accent: "blue",
    github: "https://github.com/youssef061204/Meridian",
    live: "https://meridian-chi-ivory.vercel.app",
    docs: [
      { label: "Architecture", url: "https://github.com/youssef061204/Meridian/blob/main/docs/architecture.md" },
      { label: "Client case study", url: "https://github.com/youssef061204/Meridian/blob/main/docs/case-study.md" },
      { label: "Verified results and evidence", url: "https://github.com/youssef061204/Meridian#verified-results" },
      { label: "Forecasting evaluation", url: "https://github.com/youssef061204/Meridian/blob/main/docs/forecasting.md" },
    ],
    scope: "Real public dataset (CC BY 4.0) on one laptop in Docker. Replay is not a live integration; incident and 10.7M-row scale events are synthetic. Nothing ran in Azure, Databricks or Power BI. Recorded invoice value is not audited revenue.",
    stack: ["Apache Spark", "Delta Lake", "Kafka", "Structured Streaming", "DuckDB", "Python", "FastAPI", "React", "TypeScript", "Docker"],
    metrics: [
      { value: "1,067,371", label: "rows reconciled", detail: "Every source row accepted, excluded or quarantined; £19,379,245.82 net, re-verified independently in DuckDB" },
      { value: "£0.00", label: "Kafka vs batch gap", detail: "Full history replayed through Kafka at 7,842 events/s; 0 missing and 0 extra rows versus batch" },
      { value: "21/21", label: "fault-injection checks", detail: "Process kills at commit boundaries, malformed and schema-breaking events, conflicts, late rows and a correction" },
    ],
    decisions: [
      { title: "Identity before arithmetic", body: "Each line is keyed by workbook hash, sheet and row. Repeat deliveries deduplicate on identity, revision and payload hash; the same revision with different content is quarantined, never summed." },
      { title: "Late data blocks publication", body: "An explicit watermark from earlier micro-batches routes late rows to a durable table. Publication is refused until an idempotent backfill applies them, so the last validated snapshot keeps serving." },
      { title: "Prove it, then optimize", body: "API latency dropped from 5–10 s to about 0.3 s with a checksum-verified snapshot cache, and a daily mart ran 23.4× faster than a fact scan. Building small summary tables once per snapshot later cut the overview query from 431 ms to 27 ms, and from 520 ms to 15 ms for a date range. Each change was kept only after its results matched the original." },
    ],
    flow: ["Excel source", "Kafka replay", "Spark + Delta", "Validate + publish", "API + UI"],
    media: {
      hero: "overview.webp",
      video: "demo.mp4",
      videoCaption: "The live showcase: trusted totals, row-level lineage, forecasts, then a recorded incident that blocks publication and a repair that restores a validated snapshot.",
      gallery: [
        { file: "overview.webp", caption: "Net recorded sales of £19,379,245.82 across 1,067,371 source rows, each figure linked to its contributing invoice lines.", alt: "MERIDIAN business overview with gross, adjustments and net recorded sales" },
        { file: "incident.webp", caption: "A seeded incident: publication is blocked while a naive sum of the raw feed overstates sales by £3,066.89. That sum is shown for contrast and never served.", alt: "MERIDIAN incident view comparing the trusted figure with an unsafe naive sum" },
        { file: "recovery.webp", caption: "Quarantine reasons, the late-arrival backfill and the persisted detect, contain and recover timeline from a real Spark run.", alt: "MERIDIAN recovery timeline and quarantine breakdown" },
        { file: "lineage.webp", caption: "Metric explorer: the SQL definition and the source workbook coordinates behind a KPI.", alt: "MERIDIAN metric lineage explorer with SQL and source rows" },
        { file: "forecast.webp", caption: "7- and 28-day forecasts evaluated on rolling origins with an untouched test month; under-covering intervals are disclosed.", alt: "MERIDIAN forecast and planning view" },
        { file: "mobile.webp", caption: "The same overview on a phone-width screen.", alt: "MERIDIAN overview on mobile", width: 780, height: 1688 },
      ],
    },
  },
  {
    slug: "tradepersona",
    name: "TradePersona",
    category: "Behavioral ML · Research preview",
    intro: "A trading-history analysis system that separates measured behavior from experimental classification.",
    problem: "A trade log can reveal patterns in activity, sizing, and holding time. Turning those patterns into a behavioral label requires stronger evidence than a plausible-looking dashboard.",
    system: "A Next.js upload and analysis interface, bounded Express API, and persistent Python worker. One canonical feature pipeline feeds a versioned classifier, calibrated probabilities, abstention checks, explanations, counterfactuals, and an artifact-driven evaluation page.",
    accent: "green",
    github: "https://github.com/youssef061204/TradePersona",
    docs: [
      { label: "Methodology", url: "https://github.com/youssef061204/TradePersona/blob/main/docs/METHODOLOGY.md" },
      { label: "Evaluation artifact", url: "https://github.com/youssef061204/TradePersona/blob/main/backend/ml/artifacts/v1/evaluation.json" },
    ],
    scope: "Synthetic benchmark only. These labels have not been validated on real traders.",
    stack: ["Python", "scikit-learn", "pandas", "Express", "Next.js", "TypeScript", "Docker"],
    metrics: [
      { value: "0.779", label: "held-out macro F1", detail: "320 independent synthetic histories; 95% CI 0.735–0.820" },
      { value: "85.0%", label: "classification coverage", detail: "81.6% accuracy on retained synthetic histories" },
      { value: "20", label: "versioned features", detail: "Shared by training and inference" },
    ],
    decisions: [
      { title: "Leakage-aware evaluation", body: "Rejected four filename-labeled legacy trajectories as an accuracy benchmark. Split 2,000 new synthetic histories by whole trajectory across training, selection, calibration, policy, test, and shift sets." },
      { title: "Uncertainty is a product state", body: "Temperature scaling and fixed confidence/margin gates can withhold classification. Missing holding data, insufficient history, and unsupported feature ranges also trigger abstention." },
      { title: "Explanations follow the model", body: "Median-replacement sensitivity probes and raw-history counterfactuals rerun dependent features and inference; they are labeled as model sensitivity, not causal advice." },
    ],
    flow: ["Completed-trade CSV", "Validate + 20 features", "Versioned model", "Calibrate + gate", "Analysis / abstain"],
    media: {
      hero: "dashboard.webp",
      video: "demo.mp4",
      gallery: [
        { file: "dashboard.webp", caption: "Analysis output shows a classified synthetic pattern alongside probability and evidence, with its research scope visible.", alt: "TradePersona analysis dashboard with pattern and probability panels" },
        { file: "evaluation.webp", caption: "The evaluation view reads generated artifacts and exposes held-out performance and uncertainty.", alt: "TradePersona model evaluation dashboard" },
        { file: "upload.webp", caption: "The input flow defines the completed-trade contract before analysis.", alt: "TradePersona CSV upload screen" },
        { file: "counterfactual.webp", caption: "A raw-history edit recomputes dependent features and reruns the model; it is a sensitivity probe.", alt: "TradePersona counterfactual model sensitivity view" },
        { file: "abstention.webp", caption: "Unsupported or ambiguous histories are withheld instead of forcing a label.", alt: "TradePersona abstention state" },
      ],
    },
  },
  {
    slug: "ledgermatch",
    name: "LedgerMatch",
    category: "Financial workflow · ML assisted review",
    intro: "A reconciliation system that automates defensible matches and sends ambiguous payments to a reviewer.",
    problem: "Payment and invoice records rarely line up perfectly. Exact matches should be repeatable; ambiguous or risky cases need a clear review trail rather than silent automation.",
    system: "A Next.js workspace, PostgreSQL ledger and pg-boss worker combine integer-cent matching with a trained XGBoost candidate ranker. The model only recommends compatible invoices; a reviewer confirms every model-assisted allocation.",
    accent: "blue",
    github: "https://github.com/youssef061204/LedgerMatch",
    live: "https://ledgermatch-demo.vercel.app",
    docs: [
      { label: "Architecture", url: "https://github.com/youssef061204/LedgerMatch/blob/main/docs/architecture.md" },
      { label: "Evaluation", url: "https://github.com/youssef061204/LedgerMatch/blob/main/docs/resume-metrics.md" },
    ],
    scope: "Synthetic data and local benchmarks. The online demo runs in your browser, so it does not show concurrent workers. No bank integration, money movement, or measured human time savings.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "pg-boss", "XGBoost", "Python", "Docker"],
    metrics: [
      { value: "87.15%", label: "top-1 ranking", detail: "Up from 24.13%; 4,794 held-out synthetic valid-match exceptions" },
      { value: "98.92%", label: "recommendation precision", detail: "68.83% coverage on 5,759 held-out synthetic exceptions" },
      { value: "5,509/s", label: "payment throughput", detail: "Median of 3 local trials on 100,000 synthetic payments; excludes queue wait" },
    ],
    decisions: [
      { title: "Rules own the money", body: "Exact integer-cent amounts, reference checks, PostgreSQL constraints, serialized workspace writes, and retained audit evidence guard allocations. ML never commits one." },
      { title: "Rank, calibrate, abstain", body: "The XGBoost model reranks bounded compatible candidates. Confidence thresholds are selected on validation cohorts; uncertain groups remain manual review work." },
      { title: "Recoverable background work", body: "A durable pg-boss worker uses idempotent batches, locks, retry fencing, and progress records. An invalid or disabled model falls back to heuristic suggestions." },
    ],
    flow: ["CSV imports", "Deterministic match", "Exception candidates", "ML rank + abstain", "Human confirmation"],
    media: {
      hero: "dashboard.webp",
      video: "demo.mp4",
      gallery: [
        { file: "dashboard.webp", caption: "The synthetic workspace exposes balances, run state, and exceptions needing review.", alt: "LedgerMatch reconciliation dashboard and exception table" },
        { file: "mobile.webp", caption: "The same review surface is available on a narrow screen.", alt: "LedgerMatch mobile dashboard" },
        { file: "recommendation.webp", caption: "Ranked invoice suggestions show confidence, abstention, and the need for reviewer confirmation.", alt: "LedgerMatch machine learning recommendation" },
        { file: "exception-review.webp", caption: "A reviewer records evidence before allocating an ambiguous payment.", alt: "LedgerMatch exception review workflow" },
        { file: "audit.webp", caption: "The review note and allocation appear in a retained audit trail alongside worker decisions.", alt: "LedgerMatch audit trail after a reviewed allocation" },
        { file: "evaluation.webp", caption: "The model evaluation dashboard exposes ranking, precision, coverage, and synthetic test scope.", alt: "LedgerMatch model evaluation dashboard" },
      ],
    },
  },
  {
    slug: "jobpilot",
    name: "JobPilot",
    category: "Browser automation / Job search / Personal tool",
    intro: "Finds jobs on company career boards and fills out the applications in Chrome. It never presses Submit.",
    problem: "Every application asks for the same details in a different form. Tools that fill them in often guess, and some send the application before anyone has read it.",
    system: "JobPilot reads public job boards, ranks the openings against your details and practices on the real forms. It uses your saved answers first, then fixed rules. Claude drafts what's left, and a draft is kept only if it quotes something that is really in your resume or details. Anything personal, legal or uncertain is left for you. When you're ready, it fills the form in a Chrome window and you check it and submit it yourself.",
    accent: "orange",
    github: "https://github.com/youssef061204/JobPilot",
    live: "https://jobpilot-demo-ashy.vercel.app",
    docs: [],
    scope: "JobPilot runs on your own computer. The online demo uses made-up employers, forms and drafts, with the real matching and answer rules running in your browser. It supports Greenhouse, Lever and Ashby forms, and stops at bot checks and sign-in pages.",
    stack: ["TypeScript", "Node.js", "Playwright", "PDF.js", "Claude"],
    metrics: [
      { value: "122", label: "employer boards", detail: "On the built-in list. Each is a company's own public careers feed." },
      { value: "3", label: "form systems", detail: "Greenhouse, Lever and Ashby." },
      { value: "18/18", label: "automated tests passed", detail: "Four of them drive Chrome, including one that tries to submit a form and checks that nothing is sent." },
    ],
    decisions: [
      { title: "Block sending, don't just avoid it", body: "During practice, once a form has loaded, the browser stops everything except page reads and look-ups. A form that tries to submit itself can't." },
      { title: "A draft has to show its source", body: "Each AI answer must quote your resume or details word for word. If the quote isn't there, the draft is thrown away." },
      { title: "Respect an employer's AI rules", body: "If a form says not to use AI, nothing is drafted for that employer, and the promise is left for you to make." },
    ],
    flow: ["Public job boards", "Ranked matches", "Practice on real forms", "Your answers", "You submit"],
    media: {
      hero: "matches.png",
      video: "demo.mp4",
      gallery: [
        { file: "matches.png", caption: "Matches with the reasons each one was picked. Demo data.", alt: "JobPilot list of matching internships with reasons", width: 1440, height: 900 },
        { file: "needs.png", caption: "Questions it won't answer for you.", alt: "JobPilot questions waiting for the applicant's own answers", width: 1440, height: 900 },
        { file: "answers.png", caption: "Every filled answer shows where it came from.", alt: "JobPilot application with each answer marked as from details or an AI draft", width: 1440, height: 900 },
      ],
    },
  },
  {
    slug: "orbit",
    name: "Orbit",
    category: "Local-first workspace / Internships / Approval steps",
    intro: "A Windows workspace for an internship search: score the listings, build a resume from facts you've verified and approve each application before it goes out.",
    problem: "An internship search spreads across job boards, documents, employer portals and email. It's easy to lose track of what was sent, and what it said.",
    system: "A local Python service reads job boards and scores each listing with visible points. It builds one-page PDFs only from statements you've verified. It opens the employer's portal in its own browser window, fills the fields that match and moves through the steps. You review the exact pages and approve them before Orbit can submit. If the employer's reply is unclear, it marks the result unknown and won't try again.",
    accent: "violet",
    github: "https://github.com/youssef061204/Orbit",
    live: "https://orbit-demo-gray.vercel.app",
    docs: [
      { label: "Capabilities and verification", url: "https://github.com/youssef061204/Orbit/blob/main/docs/verification.md" },
    ],
    scope: "The real app runs only on Windows and keeps its data there. Form filling and submission were tested on practice portals, not on a real employer's site. The online demo is the same dashboard with a made-up applicant, employers and portal. Its match scores and PDFs come from the real code.",
    stack: ["Python", "FastAPI", "SQLite", "Playwright", "ReportLab", "Next.js", "React"],
    metrics: [
      { value: "1,078", label: "listings read", detail: "From six company boards in one check on December 16, 2026." },
      { value: "1", label: "submission per approval", detail: "Tested on two practice portals. A second attempt was blocked on both." },
      { value: "11/11", label: "backend tests passed", detail: "They cover scoring, documents, approval and submission." },
    ],
    decisions: [
      { title: "Approve the exact pages", body: "Approval is tied to a fingerprint of every answer. If anything changes afterwards, it has to be reviewed again." },
      { title: "Treat unclear as unknown", body: "If the site doesn't confirm a submission, Orbit doesn't assume it failed and send a second one. It asks you to check." },
      { title: "Keep a stop button", body: "A button and a Windows shortcut stop browser control at any time." },
    ],
    flow: ["Job boards", "Visible score", "Verified facts", "Filled portal", "Your approval"],
    media: {
      hero: "home.png",
      video: "demo.mp4",
      gallery: [
        { file: "home.png", caption: "The command center, with a masked view of the portal. Demo data.", alt: "Orbit dashboard with application counts, a portal preview and recent activity", width: 1440, height: 900 },
        { file: "jobs.png", caption: "Each score shows its points.", alt: "Orbit job feed with match scores explained", width: 1440, height: 900 },
        { file: "form.png", caption: "An application in progress.", alt: "Orbit application screen with documents and detected form fields", width: 1440, height: 900 },
        { file: "documents.png", caption: "A prepared resume beside the facts it uses.", alt: "Orbit resume lines beside verified profile statements", width: 1440, height: 900 },
      ],
    },
  },
  {
    slug: "ai-operator",
    name: "AI Operator",
    category: "Coding agent · Controlled execution",
    intro: "A local coding agent whose model proposes changes while the runtime controls execution, verification, and acceptance.",
    problem: "A model can write useful code, but it should not grant itself permissions, run unchecked commands, or declare its own work complete.",
    system: "A typed runtime orchestrates Gemini decisions in isolated Git worktrees, brokers approved Docker commands, verifies tasks independently, and presents a frozen changeset for accept, discard, or revert.",
    accent: "orange",
    github: "https://github.com/youssef061204/AI-Operator",
    docs: [
      { label: "Security model", url: "https://github.com/youssef061204/AI-Operator/blob/main/docs/security.md" },
      { label: "Benchmark artifact", url: "https://github.com/youssef061204/AI-Operator/blob/main/artifacts/evaluation/live-benchmark.json" },
    ],
    scope: "One frozen 50-task live model run. Safety results use deterministic fixture decisions, not live model quality.",
    stack: ["TypeScript", "Next.js", "Node.js", "Gemini", "Git", "Docker", "Playwright"],
    metrics: [
      { value: "33/50", label: "live coding tasks", detail: "66.0% in one frozen Gemini 3.8 Flash run; independent Docker graders" },
      { value: "42/42", label: "expected safety outcomes", detail: "14 deterministic scenarios × 3 runs; 0 permission violations in this suite" },
      { value: "50/50", label: "grader integrity", detail: "Known-bad fixtures fail; reference solutions pass" },
    ],
    decisions: [
      { title: "Model output is untrusted", body: "Strict schemas, action-specific one-use approvals, broker-assigned risk, path defenses, and bounded steps keep model decisions inside runtime policy." },
      { title: "Isolate and constrain", body: "Each task uses a detached Git worktree. Docker command execution defaults to no network, one CPU, 512 MiB memory, 128 PIDs, a read-only root, and a task-workspace-only mount." },
      { title: "Reviewable lifecycle", body: "Independent verification freezes a multi-file proposal. Hash preflights and a recovery journal preserve external edits when accept or revert encounters a conflict." },
    ],
    flow: ["Task + verification", "Schema-bound model", "Isolated worktree", "Restricted execution", "Verify + review diff"],
    media: { hero: "hero.webp", video: "demo.mp4", gallery: [
      { file: "review.webp", caption: "The local runtime presents proposed files for accept, discard, or revert after verification.", alt: "AI Operator changeset review" },
      { file: "evaluation.webp", caption: "The evaluation screen separates deterministic safety evidence from live coding capability.", alt: "AI Operator evaluation view" },
    ] },
  },
  {
    slug: "zentro",
    name: "Zentro",
    category: "Agent marketplace · Verification first",
    intro: "A marketplace prototype that admits structured, checkable agent work and records how it is routed, verified, and settled.",
    problem: "An open-ended agent marketplace cannot treat every claimed capability or submitted result as equally trustworthy. Supported work needs explicit admission and verification rules.",
    system: "A Next.js operator and marketplace interface sits over an Express API, Prisma/PostgreSQL state, Redis/BullMQ queues, workers, verifier, and settlement services. Policy gates task types and required artifacts before routing.",
    accent: "violet",
    github: "https://github.com/youssef061204/Zentro",
    docs: [
      { label: "Ecosystem architecture", url: "https://github.com/youssef061204/Zentro/blob/main/docs/ecosystem-architecture.md" },
      { label: "Example artifacts", url: "https://github.com/youssef061204/Zentro/tree/main/docs/examples" },
    ],
    scope: "Prototype. The repository provides implementation and example artifacts, but no published outcome benchmark or public deployment was verified.",
    stack: ["TypeScript", "Next.js", "Express", "Prisma", "PostgreSQL", "Redis", "BullMQ"],
    metrics: [],
    decisions: [
      { title: "Narrow task admission", body: "Policy definitions allow code, testing, source-grounded documentation, data extraction, and data analysis while blocking unsupported open-ended categories." },
      { title: "Evidence-aware routing", body: "Candidate scoring combines capability coverage, benchmark confidence, reputation, latency, cost, bounded exploration, and trust penalties; attempts and reasons are recorded." },
      { title: "Traceable outcomes", body: "Task records carry routing breakdowns, fallback attempts, verifier strength, artifacts, failure classes, and escrow/settlement state through the workflow." },
    ],
    flow: ["Structured task", "Admission policy", "Score + route", "Execute + verify", "Record + settle"],
    media: { hero: "hero.webp", video: "demo.mp4", gallery: [
      { file: "task-detail.webp", caption: "A completed task in the local demo exposes routing, verification, and settlement state. Its financial figures are demo data.", alt: "Zentro marketplace task detail" },
    ] },
  },
];

export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug);
