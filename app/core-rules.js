var CORE_RULES = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  var stdin_exports = {};
  __export(stdin_exports, {
    DRESSING_BODY_HALF: () => DRESSING_BODY_HALF,
    DRESSING_CROWN: () => DRESSING_CROWN,
    DRESSING_DEFAULT_HEAD_Y: () => DRESSING_DEFAULT_HEAD_Y,
    DRESSING_FACE_RISE: () => DRESSING_FACE_RISE,
    DRESSING_FACE_ZOOM: () => DRESSING_FACE_ZOOM,
    DRESSING_FEET_Y: () => DRESSING_FEET_Y,
    DRESSING_FEET_ZOOM: () => DRESSING_FEET_ZOOM,
    DRESSING_FLOOR_Y: () => DRESSING_FLOOR_Y,
    DRESSING_FOCUSES: () => DRESSING_FOCUSES,
    DRESSING_FULL_Y: () => DRESSING_FULL_Y,
    DRESSING_HEADROOM: () => DRESSING_HEADROOM,
    DRESSING_LEGS_SHARE: () => DRESSING_LEGS_SHARE,
    DRESSING_LEGS_ZOOM: () => DRESSING_LEGS_ZOOM,
    DRESSING_PAN_X: () => DRESSING_PAN_X,
    DRESSING_PET_MARGIN: () => DRESSING_PET_MARGIN,
    DRESSING_PET_ZOOM_MAX: () => DRESSING_PET_ZOOM_MAX,
    DRESSING_PET_ZOOM_MIN: () => DRESSING_PET_ZOOM_MIN,
    DRESSING_SLOT_FOCUS: () => DRESSING_SLOT_FOCUS,
    DRESSING_SOLE: () => DRESSING_SOLE,
    DRESSING_TAB_FOCUS: () => DRESSING_TAB_FOCUS,
    DRESSING_UPPER_DROP: () => DRESSING_UPPER_DROP,
    DRESSING_UPPER_ZOOM: () => DRESSING_UPPER_ZOOM,
    DRESSING_VIEW_HALF: () => DRESSING_VIEW_HALF,
    DRESSING_WHEEL_RATE: () => DRESSING_WHEEL_RATE,
    DRESSING_ZOOM_MAX: () => DRESSING_ZOOM_MAX,
    DRESSING_ZOOM_MIN: () => DRESSING_ZOOM_MIN,
    GATE_MIN_COMPREHENSION: () => GATE_MIN_COMPREHENSION,
    ISLAND_APPROACH_SECONDS: () => ISLAND_APPROACH_SECONDS,
    ISLAND_FOCUS_FADE: () => ISLAND_FOCUS_FADE,
    ISLAND_LEAVE_SECONDS: () => ISLAND_LEAVE_SECONDS,
    ISLAND_ORBIT_CLEARANCE: () => ISLAND_ORBIT_CLEARANCE,
    ISLAND_ORBIT_HEIGHT: () => ISLAND_ORBIT_HEIGHT,
    ISLAND_ORBIT_LAP_SECONDS: () => ISLAND_ORBIT_LAP_SECONDS,
    ISLAND_ORBIT_LAP_SECONDS_CALM: () => ISLAND_ORBIT_LAP_SECONDS_CALM,
    ISLAND_ORBIT_RADIUS: () => ISLAND_ORBIT_RADIUS,
    ISLAND_VISIT_ACTIONS: () => ISLAND_VISIT_ACTIONS,
    ISLAND_VISIT_EVENTS: () => ISLAND_VISIT_EVENTS,
    ISLAND_VISIT_KINDS: () => ISLAND_VISIT_KINDS,
    ISLAND_VISIT_STATES: () => ISLAND_VISIT_STATES,
    RENDER_FAST_FRAME_MS: () => RENDER_FAST_FRAME_MS,
    RENDER_FRAME_MS_CEILING: () => RENDER_FRAME_MS_CEILING,
    RENDER_SAMPLE_FRAMES: () => RENDER_SAMPLE_FRAMES,
    RENDER_SCALE_DOWN: () => RENDER_SCALE_DOWN,
    RENDER_SCALE_MAX: () => RENDER_SCALE_MAX,
    RENDER_SCALE_MIN: () => RENDER_SCALE_MIN,
    RENDER_SCALE_UP: () => RENDER_SCALE_UP,
    RENDER_SLOW_FRAME_MS: () => RENDER_SLOW_FRAME_MS,
    SKY_FULL_ASPECT: () => SKY_FULL_ASPECT,
    SKY_TAN_HALF_FOV: () => SKY_TAN_HALF_FOV,
    SPEED_TEST_SKIM_WPM: () => SPEED_TEST_SKIM_WPM,
    bestWpmAfter: () => bestWpmAfter,
    clampDressingFrame: () => clampDressingFrame,
    describePathLevel: () => describePathLevel,
    dressingFocusFor: () => dressingFocusFor,
    dressingFrame: () => dressingFrame,
    dressingViewHalf: () => dressingViewHalf,
    easeDressingFrame: () => easeDressingFrame,
    frameSampleAdd: () => frameSampleAdd,
    frameSampleAverage: () => frameSampleAverage,
    gateResult: () => gateResult,
    gateWpm: () => gateWpm,
    isIslandLevel: () => isIslandLevel,
    islandFocusBias: () => islandFocusBias,
    islandGateKey: () => islandGateKey,
    islandKindOf: () => islandKindOf,
    islandOrbitAngle: () => islandOrbitAngle,
    islandOrbitPose: () => islandOrbitPose,
    islandOrbitUnwind: () => islandOrbitUnwind,
    islandSpeedTest: () => islandSpeedTest,
    islandVisitActions: () => islandVisitActions,
    islandVisitAllowed: () => islandVisitAllowed,
    islandVisitCircles: () => islandVisitCircles,
    islandVisitKind: () => islandVisitKind,
    islandVisitNext: () => islandVisitNext,
    levelAfterIsland: () => levelAfterIsland,
    orbitNeighbourScale: () => orbitNeighbourScale,
    panDressingFrame: () => panDressingFrame,
    pathCameraX: () => pathCameraX,
    pinchZoom: () => pinchZoom,
    renderScaleCeiling: () => renderScaleCeiling,
    renderScaleNext: () => renderScaleNext,
    seaRay: () => seaRay,
    skyPan: () => skyPan,
    skyPanPerRadian: () => skyPanPerRadian,
    speedTestBookIndex: () => speedTestBookIndex,
    wheelZoom: () => wheelZoom
  });

  var DRESSING_FOCUSES = ["full", "face", "upper", "legs", "feet", "pet"];
  var DRESSING_TAB_FOCUS = {
    body: "full",
    face: "face",
    hair: "face",
    hat: "face",
    top: "upper",
    legs: "legs",
    feet: "feet",
    held: "full",
    extra: "full",
    companion: "pet",
    ember: "full"
  };
  var DRESSING_SLOT_FOCUS = {
    mask: "face",
    hat: "face",
    top: "upper",
    legs: "legs",
    feet: "feet",
    companion: "pet"
  };
  var DRESSING_ZOOM_MIN = 1;
  var DRESSING_ZOOM_MAX = 5;
  var DRESSING_FULL_Y = 1.03;
  var DRESSING_VIEW_HALF = 1.25;
  var DRESSING_FACE_ZOOM = 3.4;
  var DRESSING_FACE_RISE = 0.12;
  var DRESSING_UPPER_ZOOM = 1.9;
  var DRESSING_UPPER_DROP = 0.24;
  var DRESSING_LEGS_ZOOM = 1.8;
  var DRESSING_LEGS_SHARE = 0.36;
  var DRESSING_FEET_ZOOM = 2.8;
  var DRESSING_FEET_Y = 0.16;
  var DRESSING_PET_ZOOM_MIN = 1.2;
  var DRESSING_PET_ZOOM_MAX = 3;
  var DRESSING_PET_MARGIN = 1.7;
  var DRESSING_PAN_X = 0.95;
  var DRESSING_FLOOR_Y = -0.3;
  var DRESSING_HEADROOM = 0.55;
  var DRESSING_BODY_HALF = 0.4;
  var DRESSING_CROWN = 0.25;
  var DRESSING_SOLE = 0.05;
  var DRESSING_WHEEL_RATE = 22e-4;
  var DRESSING_DEFAULT_HEAD_Y = 1.45;
  var finite = (value, fallback) => typeof value === "number" && Number.isFinite(value) ? value : fallback;
  var clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  function dressingFocusFor(tab, slot) {
    if (typeof slot === "string" && Object.hasOwn(DRESSING_SLOT_FOCUS, slot)) return DRESSING_SLOT_FOCUS[slot] ?? "full";
    if (typeof tab === "string" && Object.hasOwn(DRESSING_TAB_FOCUS, tab)) return DRESSING_TAB_FOCUS[tab] ?? "full";
    return "full";
  }
  function dressingViewHalf(aspect) {
    const ratio = finite(aspect, 1);
    return ratio > 0 ? Math.max(DRESSING_VIEW_HALF, 1 / ratio) : DRESSING_VIEW_HALF;
  }
  function headY(anchors) {
    const y = finite(anchors?.headY, DRESSING_DEFAULT_HEAD_Y);
    return y > 0 ? y : DRESSING_DEFAULT_HEAD_Y;
  }
  function petBox(anchors) {
    const pet = anchors?.pet;
    if (!pet) return null;
    const width = finite(pet.width, 0);
    const height = finite(pet.height, 0);
    if (width <= 0 || height <= 0) return null;
    return { x: finite(pet.x, 0), y: finite(pet.y, 0), width, height };
  }
  function dressingFrame(focus, anchors, aspect = 1) {
    const head = headY(anchors);
    if (focus === "face") return { zoom: DRESSING_FACE_ZOOM, x: 0, y: head + DRESSING_FACE_RISE };
    if (focus === "upper") return { zoom: DRESSING_UPPER_ZOOM, x: 0, y: head - DRESSING_UPPER_DROP };
    if (focus === "legs") return { zoom: DRESSING_LEGS_ZOOM, x: 0, y: head * DRESSING_LEGS_SHARE };
    if (focus === "feet") return { zoom: DRESSING_FEET_ZOOM, x: 0, y: DRESSING_FEET_Y };
    if (focus === "pet") {
      const pet = petBox(anchors);
      if (!pet) return { zoom: DRESSING_ZOOM_MIN, x: 0, y: DRESSING_FULL_Y };
      const half = dressingViewHalf(aspect);
      const ratio = Math.max(0.1, finite(aspect, 1));
      const fitHeight = half * 2 / (pet.height * DRESSING_PET_MARGIN);
      const fitWidth = half * 2 * ratio / (pet.width * DRESSING_PET_MARGIN);
      const zoom = clamp(Math.min(fitHeight, fitWidth), DRESSING_PET_ZOOM_MIN, DRESSING_PET_ZOOM_MAX);
      return clampDressingFrame({ zoom, x: pet.x, y: pet.y }, anchors);
    }
    return { zoom: DRESSING_ZOOM_MIN, x: 0, y: DRESSING_FULL_Y };
  }
  function clampDressingFrame(frame, anchors) {
    const zoom = clamp(finite(frame?.zoom, DRESSING_ZOOM_MIN), DRESSING_ZOOM_MIN, DRESSING_ZOOM_MAX);
    if (zoom <= DRESSING_ZOOM_MIN + 1e-3) return { zoom, x: 0, y: DRESSING_FULL_Y };
    const reach = DRESSING_VIEW_HALF / zoom;
    const head = headY(anchors);
    const pet = petBox(anchors);
    const top = Math.max(head + DRESSING_CROWN, pet ? pet.y : 0);
    const side = Math.max(DRESSING_BODY_HALF, pet ? Math.abs(pet.x) : 0);
    const yLow = Math.min(DRESSING_FULL_Y, Math.max(DRESSING_FLOOR_Y + reach, DRESSING_SOLE));
    const yHigh = Math.max(DRESSING_FULL_Y, Math.min(head + DRESSING_HEADROOM - reach, top));
    const xSpan = Math.min(DRESSING_PAN_X * (1 - 1 / zoom), side);
    return {
      zoom,
      x: clamp(finite(frame?.x, 0), -xSpan, xSpan),
      y: clamp(finite(frame?.y, DRESSING_FULL_Y), yLow, yHigh)
    };
  }
  function pinchZoom(startZoom, startSpan, span) {
    const zoom = clamp(finite(startZoom, DRESSING_ZOOM_MIN), DRESSING_ZOOM_MIN, DRESSING_ZOOM_MAX);
    const from = finite(startSpan, 0);
    const to = finite(span, 0);
    if (from <= 0 || to <= 0) return zoom;
    return clamp(zoom * to / from, DRESSING_ZOOM_MIN, DRESSING_ZOOM_MAX);
  }
  function wheelZoom(zoom, deltaY) {
    const from = clamp(finite(zoom, DRESSING_ZOOM_MIN), DRESSING_ZOOM_MIN, DRESSING_ZOOM_MAX);
    const delta = clamp(finite(deltaY, 0), -400, 400);
    return clamp(from * Math.exp(-delta * DRESSING_WHEEL_RATE), DRESSING_ZOOM_MIN, DRESSING_ZOOM_MAX);
  }
  function panDressingFrame(frame, dxPixels, dyPixels, viewHeightPixels, aspect, anchors) {
    const height = finite(viewHeightPixels, 0);
    if (height <= 0) return clampDressingFrame(frame, anchors);
    const perPixel = dressingViewHalf(aspect) * 2 / clampDressingFrame(frame, anchors).zoom / height;
    return clampDressingFrame(
      {
        zoom: frame.zoom,
        x: finite(frame.x, 0) - finite(dxPixels, 0) * perPixel,
        y: finite(frame.y, DRESSING_FULL_Y) + finite(dyPixels, 0) * perPixel
      },
      anchors
    );
  }
  function easeDressingFrame(from, to, dtSeconds, rate = 7) {
    const dt = clamp(finite(dtSeconds, 0), 0, 0.25);
    const k = 1 - Math.exp(-dt * rate);
    const zoom = Math.exp(Math.log(from.zoom) + (Math.log(to.zoom) - Math.log(from.zoom)) * k);
    return { zoom, x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k };
  }

  var CIRCLE_PUSH_FRESH_MS = 3 * 6e4;

  var LIBRARY_WINGS = [
    { id: "stacks", name: "the Genre Stacks" },
    { id: "fire", name: "the Fireplace lounge" },
    { id: "music", name: "the Music room" },
    { id: "kitchen", name: "the Kitchen" },
    { id: "cellar", name: "the hidden reading cellar" },
    { id: "cata", name: "the catacomb archive" },
    { id: "curators", name: "the Curators' Gallery" }
  ];
  var CARD_ROOMS = [
    "the Grand Hall",
    "the Fireplace lounge",
    "the Music room",
    "the Genre Stacks",
    "the Kitchen",
    "the Reading nooks",
    "the Curators' Gallery",
    "the Map room",
    "the Overlook",
    "the Observatory",
    "the hidden reading cellar",
    "the catacomb archive",
    "the Whispering gallery",
    "the Hedge Garden"
  ];
  var CARD_SECRETS = ["red-book", "fire-case", "cookbook", "piano", "stacks-case", "sconce", "stuck-book", "green-book", "vault"];
  var WING_IDS = LIBRARY_WINGS.map((w) => w.id);
  function stampId(kind, key) {
    return kind + ":" + key;
  }
  function cardCatalogue() {
    return [
      ...CARD_ROOMS.map((key) => ({ id: stampId("room", key), kind: "room", key })),
      ...CARD_SECRETS.map((key) => ({ id: stampId("secret", key), kind: "secret", key })),
      ...WING_IDS.map((key) => ({ id: stampId("wing", key), kind: "wing", key }))
    ];
  }
  var CATALOGUE_IDS = cardCatalogue().map((c) => c.id);

  var WPM_MILESTONE_MIN_COMPREHENSION = 70;

  var VOYAGE_LENGTH = 100;
  var ISLAND_EVERY = 5;
  var MAX_PATH_LEVEL = 1e7;
  var SHIP_CLASSES = [
    { id: "raft", name: "Raft", belowSlot: 5 },
    { id: "rowboat", name: "Rowing boat", belowSlot: 10 },
    { id: "sloop", name: "Sloop", belowSlot: 15 },
    { id: "schooner", name: "Schooner", belowSlot: 25 },
    { id: "brig", name: "Brig", belowSlot: 40 },
    { id: "galleon", name: "Galleon", belowSlot: 60 },
    { id: "man-of-war", name: "Man-of-war", belowSlot: 80 },
    { id: "flagship", name: "Flagship", belowSlot: 101 }
  ];
  var ISLAND_KINDS = [
    "giant-tree",
    "doodle-park",
    "lighthouse",
    "volcano",
    "temple-ruins",
    "stone-fort",
    "jungle-waterfall",
    "rock-arch",
    "shipwreck",
    "twin-peaks",
    "observatory",
    "windmill",
    "pagoda",
    "skull-rock",
    "ice",
    "library-tower",
    "colossus",
    "market-harbour",
    "stone-circle",
    "treasure"
  ];
  var VOYAGE_PALETTES = [
    "Ivory and gold",
    "Crimson and black",
    "Jade and brass",
    "Indigo and silver",
    "Ochre and plum",
    "Ash and teal",
    "Rust and sage"
  ];
  var ORDINAL_WORDS = [
    "First",
    "Second",
    "Third",
    "Fourth",
    "Fifth",
    "Sixth",
    "Seventh",
    "Eighth",
    "Ninth",
    "Tenth",
    "Eleventh",
    "Twelfth"
  ];
  var VOYAGE_SCALE_STEP = 0.05;
  var VOYAGE_SCALE_CAP = 1.25;
  var LEVEL_SCALE_JITTER = 0.06;
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a = a + 1831565813 >>> 0;
      let t = a;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function parsePathLevel(input, fallback = 1) {
    const n = typeof input === "number" ? input : typeof input === "string" && input.trim() !== "" ? Number(input) : Number.NaN;
    if (!Number.isFinite(n)) return fallback;
    return Math.max(1, Math.min(MAX_PATH_LEVEL, Math.floor(n)));
  }
  function voyageOf(level) {
    return Math.floor((parsePathLevel(level) - 1) / VOYAGE_LENGTH);
  }
  function slotOf(level) {
    return (parsePathLevel(level) - 1) % VOYAGE_LENGTH + 1;
  }
  function isIslandLevel(level) {
    return parsePathLevel(level) % ISLAND_EVERY === 0;
  }
  function shipClassOf(slot) {
    const last = SHIP_CLASSES[SHIP_CLASSES.length - 1];
    return SHIP_CLASSES.find((c) => slot < c.belowSlot) ?? last;
  }
  function islandOrder(voyage) {
    if (voyage <= 0) return ISLAND_KINDS;
    const order = [...ISLAND_KINDS];
    const random = mulberry32(Math.imul(voyage % 2147483647, 7919) + 17);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      const a = order[i];
      order[i] = order[j];
      order[j] = a;
    }
    return order;
  }
  function islandKindOf(level) {
    const lv = parsePathLevel(level);
    if (!isIslandLevel(lv)) return null;
    const index = slotOf(lv) / ISLAND_EVERY - 1;
    return islandOrder(voyageOf(lv))[index] ?? null;
  }
  function paletteOf(voyage) {
    const v = Math.max(0, Math.floor(voyage));
    const name = VOYAGE_PALETTES[v % VOYAGE_PALETTES.length];
    return { name, tint: Math.floor(v / VOYAGE_PALETTES.length) % VOYAGE_PALETTES.length };
  }
  function levelScale(level) {
    const lv = parsePathLevel(level);
    const voyage = voyageOf(lv);
    if (voyage === 0) return 1;
    const growth = Math.min(VOYAGE_SCALE_CAP, 1 + VOYAGE_SCALE_STEP * voyage);
    const jitter = (mulberry32(lv)() - 0.5) * LEVEL_SCALE_JITTER;
    return growth * (1 + jitter);
  }
  function voyageName(voyage) {
    const n = Math.max(0, Math.floor(voyage)) + 1;
    const word = ORDINAL_WORDS[n - 1];
    if (word) return `${word} voyage`;
    const tens = n % 100;
    const ones = n % 10;
    const suffix = tens > 10 && tens < 14 ? "th" : ones === 1 ? "st" : ones === 2 ? "nd" : ones === 3 ? "rd" : "th";
    return `${n}${suffix} voyage`;
  }
  function describePathLevel(input) {
    const level = parsePathLevel(input);
    const voyage = voyageOf(level);
    const slot = slotOf(level);
    const island = isIslandLevel(level);
    return {
      level,
      voyage,
      voyageName: voyageName(voyage),
      slot,
      kind: island ? "island" : "ship",
      shipClass: island ? null : shipClassOf(slot).id,
      islandKind: island ? islandKindOf(level) : null,
      palette: paletteOf(voyage),
      scale: levelScale(level)
    };
  }

  var RAID_LEVEL_CAP = 200;
  var GATE_WPM_FLOOR = 150;
  var GATE_WPM_CEILING = 450;
  var GATE_MIN_COMPREHENSION = WPM_MILESTONE_MIN_COMPREHENSION;
  var GATE_BEST_SHARE = 0.9;
  function count(n) {
    return typeof n === "number" && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  }
  function raidLevel(pathLevel) {
    return Math.min(RAID_LEVEL_CAP, parsePathLevel(pathLevel));
  }
  function positive(n) {
    return typeof n === "number" && Number.isFinite(n) && n > 0 ? n : 0;
  }
  function gateWpm(pathLevel, personalBestWpm) {
    const level = raidLevel(pathLevel);
    const rule = Math.min(GATE_WPM_CEILING, Math.round(GATE_WPM_FLOOR + Math.max(0, level - 5) * 1.5));
    const best = positive(personalBestWpm);
    if (best === 0) return rule;
    return Math.max(GATE_WPM_FLOOR, Math.min(rule, Math.round(best * GATE_BEST_SHARE)));
  }
  function bestWpmAfter(previousBest, wpm, comprehension) {
    const before = Math.round(positive(previousBest));
    return comprehension >= GATE_MIN_COMPREHENSION ? Math.max(before, Math.round(positive(wpm))) : before;
  }
  function gateResult(pathLevel, attempt, personalBestWpm) {
    const words = count(attempt.words);
    const seconds = typeof attempt.seconds === "number" && Number.isFinite(attempt.seconds) && attempt.seconds > 0 ? attempt.seconds : 0;
    const questions = count(attempt.questions);
    const correct = Math.min(count(attempt.correct), questions);
    const wpm = seconds > 0 ? Math.round(words / seconds * 60) : 0;
    const comprehension = questions > 0 ? Math.round(correct / questions * 100) : 0;
    const best = bestWpmAfter(personalBestWpm, wpm, comprehension);
    const needWpm = gateWpm(pathLevel, best);
    return { wpm, comprehension, needWpm, best, passed: wpm > 0 && wpm >= needWpm && comprehension >= GATE_MIN_COMPREHENSION };
  }

  var RUN_RELOAD_SECONDS = 1.2;
  var RUN_SKIM_WPM = 1200;
  var W = (o) => ({ hopper: 5, gap: 0.25, reload: RUN_RELOAD_SECONDS, breaks: 1, speed: 30, gravity: 5, knock: 2.6, size: 1, spread: 1, life: 1.6, pierce: false, blast: 0, pool: 0, spinUp: 0, returnAt: 0, ...o });
  var RUN_WEAPON_STATS = {
    launcher: W({}),
    long: W({ hopper: 4, gap: 0.9, reload: 1.6, breaks: 3, speed: 70, gravity: 0, knock: 3, size: 0.8, pierce: true }),
    dictionary: W({ hopper: 3, gap: 0.8, reload: 1.8, breaks: 3, speed: 18, gravity: 6, knock: 9, size: 2.2 }),
    minigun: W({ hopper: 40, gap: 0.07, reload: 2.6, speed: 34, gravity: 2, knock: 1.2, size: 0.6, spinUp: 0.6 }),
    rocket: W({ hopper: 2, gap: 1.1, reload: 2.2, breaks: 2, speed: 22, gravity: 1, knock: 7, size: 1.5, blast: 3.5 }),
    popup: W({ hopper: 4, gap: 0.7, reload: 1.6, breaks: 2, speed: 14, gravity: 14, knock: 5, size: 1.3, blast: 3 }),
    boomerang: W({ hopper: 0, gap: 0.2, reload: 0, speed: 20, gravity: 0, knock: 3, size: 1.2, life: 3, pierce: true, returnAt: 14 }),
    volley: W({ hopper: 6, gap: 0.45, reload: 1.4, speed: 26, knock: 3, size: 0.8, spread: 5, life: 0.4 }),
    inkwell: W({ hopper: 5, gap: 0.6, reload: 1.4, speed: 16, gravity: 12, knock: 1, size: 1, pool: 2.5 })
  };

  var ISLAND_VISIT_STATES = [
    "sailing",
    "approach",
    "circling",
    "reading",
    "questions",
    "passed",
    "failed",
    "leaving"
  ];
  var ISLAND_VISIT_EVENTS = [
    "tap-island",
    "arrived",
    "start-test",
    "done-reading",
    "test-passed",
    "test-failed",
    "retry",
    "close",
    "left"
  ];
  var TRANSITIONS = {
    sailing: { "tap-island": "approach" },
    approach: { arrived: "circling", close: "leaving" },
    circling: { "start-test": "reading", close: "leaving" },
    reading: { "done-reading": "questions", close: "circling" },
    questions: { "test-passed": "passed", "test-failed": "failed", close: "circling" },
    passed: { retry: "reading", close: "leaving" },
    failed: { retry: "reading", close: "leaving" },
    leaving: { left: "sailing", "tap-island": "approach" }
  };
  function islandVisitNext(state, event) {
    const row = TRANSITIONS[state];
    return row && row[event] || state;
  }
  function islandVisitCircles(state) {
    return state !== "sailing" && state !== "leaving";
  }
  var ISLAND_VISIT_KINDS = ["current", "done", "ahead"];
  function islandVisitKind(level, currentLevel) {
    const raw = typeof level === "string" && level.trim() !== "" ? Number(level) : level;
    if (typeof raw !== "number" || !Number.isFinite(raw) || raw < 1 || raw > MAX_PATH_LEVEL) return null;
    const lv = parsePathLevel(raw, 0);
    const cur = parsePathLevel(currentLevel, 1);
    if (lv < ISLAND_EVERY || lv % ISLAND_EVERY !== 0) return null;
    if (lv === cur) return "current";
    return lv < cur ? "done" : "ahead";
  }
  function islandVisitAllowed(level, currentLevel, testing = false) {
    const kind = islandVisitKind(level, currentLevel);
    if (kind === null) return false;
    return testing || kind !== "ahead";
  }
  var ISLAND_VISIT_ACTIONS = ["start-test", "go-ashore", "sail-on", "retry", "back"];
  function islandVisitActions(state, context) {
    if (state === "circling") {
      if (context.kind === "done") return ["go-ashore", "back"];
      if (context.landedBefore) return ["go-ashore", "sail-on", "back"];
      return ["start-test", "back"];
    }
    if (state === "passed") return context.kind === "done" ? ["go-ashore", "back"] : ["go-ashore", "sail-on"];
    if (state === "failed") return ["retry", "back"];
    return [];
  }
  function islandGateKey(kind, level) {
    return `${typeof kind === "string" ? kind : ""}:${raidLevel(level)}`;
  }
  var SPEED_TEST_SKIM_WPM = RUN_SKIM_WPM;
  function islandSpeedTest(level, attempt, personalBestWpm) {
    const result = gateResult(level, attempt, personalBestWpm);
    if (result.wpm <= SPEED_TEST_SKIM_WPM) return { ...result, skimmed: false };
    const before = gateResult(level, { words: 0, seconds: 0, correct: 0, questions: attempt.questions }, personalBestWpm);
    return { ...result, best: before.best, needWpm: before.needWpm, passed: false, skimmed: true };
  }
  var ISLAND_FOCUS_FADE = 45;
  function islandFocusBias(islandX, laneX, distanceFromHome) {
    const away = Math.abs(num(distanceFromHome, ISLAND_FOCUS_FADE));
    return (num(islandX, 0) - num(laneX, 0)) * Math.max(0, 1 - away / ISLAND_FOCUS_FADE);
  }
  function levelAfterIsland(level) {
    return parsePathLevel(level, 1) + 1;
  }
  function speedTestBookIndex(level, attempt, bookCount) {
    const count2 = typeof bookCount === "number" && Number.isFinite(bookCount) ? Math.floor(bookCount) : 0;
    if (count2 <= 0) return -1;
    const island = Math.floor(parsePathLevel(level, ISLAND_EVERY) / ISLAND_EVERY);
    const tries = typeof attempt === "number" && Number.isFinite(attempt) ? Math.max(0, Math.floor(attempt)) : 0;
    return (island + tries) % count2;
  }
  var ISLAND_ORBIT_RADIUS = 28;
  var ISLAND_ORBIT_HEIGHT = 5.5;
  var ISLAND_ORBIT_LAP_SECONDS = 50;
  var ISLAND_ORBIT_LAP_SECONDS_CALM = 150;
  var ISLAND_APPROACH_SECONDS = 2.2;
  var ISLAND_LEAVE_SECONDS = 1.6;
  var num = (value, fallback) => typeof value === "number" && Number.isFinite(value) ? value : fallback;
  var smooth = (value) => {
    const k = Math.max(0, Math.min(1, value));
    return k * k * (3 - 2 * k);
  };
  function islandOrbitAngle(secondsCircling, calm = false) {
    const seconds = Math.max(0, num(secondsCircling, 0));
    return seconds / (calm ? ISLAND_ORBIT_LAP_SECONDS_CALM : ISLAND_ORBIT_LAP_SECONDS) * Math.PI * 2;
  }
  function islandOrbitUnwind(angle) {
    const lap = Math.PI * 2;
    const a = num(angle, 0);
    return a - Math.round(a / lap) * lap;
  }
  function islandOrbitPose(home, island, blend, angle) {
    const k = smooth(num(blend, 0));
    const hx = num(home.x, 0);
    const hy = num(home.y, ISLAND_ORBIT_HEIGHT);
    const hz = num(home.z, 0);
    const ix = num(island.x, 0);
    const iz = num(island.z, hz - ISLAND_ORBIT_RADIUS);
    const yaw = num(angle, 0) * k;
    const reach = Math.max(ISLAND_ORBIT_RADIUS, hz - iz);
    const radius = reach + (ISLAND_ORBIT_RADIUS - reach) * k;
    const cx = hx + (ix - hx) * k;
    return {
      x: cx + Math.sin(yaw) * radius,
      y: hy + (ISLAND_ORBIT_HEIGHT - hy) * k,
      z: iz + Math.cos(yaw) * radius,
      yaw
    };
  }
  var ISLAND_ORBIT_CLEARANCE = 10;
  function orbitNeighbourScale(distanceFromIsland, blend) {
    const distance = Math.abs(num(distanceFromIsland, Infinity));
    if (distance >= ISLAND_ORBIT_RADIUS + ISLAND_ORBIT_CLEARANCE) return 1;
    return 1 - smooth(num(blend, 0));
  }
  function seaRay(right, forward, yaw) {
    const a = num(yaw, 0);
    const c = Math.cos(a);
    const s = Math.sin(a);
    return { x: right * c - forward * s, forward: right * s + forward * c };
  }
  var SKY_FULL_ASPECT = 0.462;
  var SKY_TAN_HALF_FOV = 0.41421;
  function skyPanPerRadian(aspect) {
    const raw = num(aspect, SKY_FULL_ASPECT);
    const ratio = raw > 0 ? raw : SKY_FULL_ASPECT;
    const widths = Math.min(1, ratio / SKY_FULL_ASPECT) / (2 * Math.atan(SKY_TAN_HALF_FOV * ratio));
    return Math.max(1, Math.round(Math.PI * widths)) / Math.PI;
  }
  function skyPan(yaw, aspect) {
    return num(yaw, 0) * skyPanPerRadian(aspect);
  }
  function pathCameraX(laneX, currentIsIsland, islandX, shipBias) {
    const lane = num(laneX, 0);
    if (currentIsIsland) return num(islandX, lane);
    return lane + num(shipBias, 0);
  }

  var RENDER_SCALE_MIN = 0.75;
  var RENDER_SCALE_MAX = 2;
  var RENDER_SLOW_FRAME_MS = 21;
  var RENDER_FAST_FRAME_MS = 13;
  var RENDER_SCALE_DOWN = 0.8;
  var RENDER_SCALE_UP = 1.1;
  var RENDER_SAMPLE_FRAMES = 40;
  var RENDER_FRAME_MS_CEILING = 250;
  var finite2 = (value, fallback) => typeof value === "number" && Number.isFinite(value) ? value : fallback;
  function renderScaleCeiling(devicePixelRatio) {
    return Math.max(1, Math.min(RENDER_SCALE_MAX, finite2(devicePixelRatio, 1)));
  }
  function renderScaleNext(scale, averageFrameMs, devicePixelRatio) {
    const ceiling = renderScaleCeiling(devicePixelRatio);
    const floor = Math.min(RENDER_SCALE_MIN, ceiling);
    const current = Math.max(floor, Math.min(ceiling, finite2(scale, ceiling)));
    const ms = finite2(averageFrameMs, 0);
    if (ms <= 0) return current;
    if (ms > RENDER_SLOW_FRAME_MS) return Math.max(floor, Math.round(current * RENDER_SCALE_DOWN * 100) / 100);
    if (ms < RENDER_FAST_FRAME_MS) return Math.min(ceiling, Math.round(current * RENDER_SCALE_UP * 100) / 100);
    return current;
  }
  function frameSampleAdd(sample, frameMs) {
    const ms = finite2(frameMs, 0);
    const frames = Math.max(0, Math.floor(finite2(sample?.frames, 0)));
    const totalMs = Math.max(0, finite2(sample?.totalMs, 0));
    if (ms <= 0 || ms > RENDER_FRAME_MS_CEILING) return { frames, totalMs };
    return { frames: frames + 1, totalMs: totalMs + ms };
  }
  function frameSampleAverage(sample) {
    const frames = finite2(sample?.frames, 0);
    if (frames < RENDER_SAMPLE_FRAMES) return 0;
    return finite2(sample?.totalMs, 0) / frames;
  }
  return __toCommonJS(stdin_exports);
})();
