const ROUTES = {
  baker: {
    name: "Mount Baker · Coleman–Deming",
    label: "MOUNT BAKER · COLEMAN–DEMING",
    camp: "Hogsback Camp",
    summit: "Mount Baker summit",
    campElevation: 1830,
    summitElevation: 3286,
    distance: 4.8,
    gain: 1460,
    descentDistance: 4.8,
    loss: 1460,
    character: "Glacier travel",
    note: "Approximate Hogsback-to-summit profile. Seasonal routing changes the distance.",
    source: "https://www.alpineinstitute.com/articles/summit-mt-baker-your-guide-to-the-easton-squak-and-coleman-deming-routes/",
    coordinates: [48.7768, -121.8144],
    country: "US",
    conditions: [
      ["Official weather", "NWAC mountain weather", "https://nwac.us/weather/forecast", "Regional mountain forecast; not a summit forecast."],
      ["Official observations", "Mt. Baker telemetry", "https://nwac.us/weather/stations/mt-baker-ski-area", "Lower-elevation station data that may not represent the climbing route."],
      ["Route reports", "Coleman–Deming reports", "https://routes.caniclimbit.com/?route=baker-coleman", "Dated route references and activity reports; verify every observation."],
    ],
  },
  bakerEaston: {
    name: "Mount Baker · Easton Glacier",
    label: "MOUNT BAKER · EASTON GLACIER",
    camp: "Easton Glacier high camp",
    summit: "Mount Baker summit",
    campElevation: 1890,
    summitElevation: 3286,
    distance: 4.8,
    gain: 1400,
    descentDistance: 4.8,
    loss: 1400,
    character: "Glacier + Roman Wall",
    note: "Approximate 6,200-foot high-camp profile; the glacier line and camp location vary.",
    source: "https://www.northwestalpineguides.com/northwest-climbs/mount-baker-intro-mountaineering/",
    coordinates: [48.7768, -121.8144],
    country: "US",
    conditions: [
      ["Official weather", "NWAC mountain weather", "https://nwac.us/weather/forecast", "Regional mountain forecast; not a summit forecast."],
      ["Official observations", "Mt. Baker telemetry", "https://nwac.us/weather/stations/mt-baker-ski-area", "Lower-elevation station context for the broader Baker area."],
      ["Community reports", "Recent Baker trip reports", "https://www.reddit.com/r/Mountaineering/search/?q=%22Easton%20Glacier%22&sort=new&restrict_sr=1", "Unverified posts sorted by recency; read the original dates and route details."],
    ],
  },
  rainierDc: {
    name: "Mount Rainier · Disappointment Cleaver",
    label: "MOUNT RAINIER · DISAPPOINTMENT CLEAVER",
    camp: "Camp Muir",
    summit: "Mount Rainier summit area",
    campElevation: 3072,
    summitElevation: 4389,
    distance: 6.4,
    gain: 1400,
    descentDistance: 6.4,
    loss: 1400,
    character: "Glacier + cleaver",
    note: "Approximate Camp Muir profile. The maintained upper route can move substantially.",
    source: "https://www.nps.gov/mora/planyourvisit/upload/Disappointment-Cleaver-Routebrief-2017_FINAL.pdf",
    coordinates: [46.8523, -121.7603],
    country: "US",
    conditions: [
      ["Official reports", "Rainier climbing rangers blog", "https://mountrainierclimbing.blogspot.com/", "NPS climbing-ranger updates and route context."],
      ["Official access", "NPS climbing and permits", "https://www.nps.gov/mora/planyourvisit/climbing.htm", "Current permits, registration, alerts, and ranger contacts."],
      ["Guide reports", "Cascades conditions reports", "https://www.alpineascents.com/cybercast/mount_rainier_cascades_blog/", "Guide observations; dates and exact routes must be checked."],
    ],
  },
  rainierEmmons: {
    name: "Mount Rainier · Emmons–Winthrop",
    label: "MOUNT RAINIER · EMMONS–WINTHROP",
    camp: "Camp Schurman",
    summit: "Mount Rainier summit area",
    campElevation: 2883,
    summitElevation: 4389,
    distance: 7.2,
    gain: 1600,
    descentDistance: 7.2,
    loss: 1600,
    character: "Long glacier route",
    note: "Approximate Schurman-to-summit profile. Crevasse navigation changes the distance.",
    source: "https://www.nps.gov/mora/planyourvisit/upload/Emmons-Winthrop-Routebrief-2017_FINAL.pdf",
    coordinates: [46.8523, -121.7603],
    country: "US",
    conditions: [
      ["Official reports", "Rainier climbing rangers blog", "https://mountrainierclimbing.blogspot.com/", "NPS climbing-ranger updates; confirm the route named in each post."],
      ["Official access", "NPS climbing and permits", "https://www.nps.gov/mora/planyourvisit/climbing.htm", "Registration, permits, access notices, and ranger contacts."],
      ["Community reports", "Recent Emmons reports", "https://www.reddit.com/r/Mountaineering/search/?q=%22Emmons%22%20Rainier&sort=new&restrict_sr=1", "Unverified posts sorted by recency."],
    ],
  },
  adamsSouth: {
    name: "Mount Adams · South Climb",
    label: "MOUNT ADAMS · SOUTH CLIMB",
    camp: "Lunch Counter",
    summit: "Mount Adams summit",
    campElevation: 2865,
    summitElevation: 3742,
    distance: 4.8,
    gain: 900,
    descentDistance: 4.8,
    loss: 900,
    character: "Snow climb + volcanic scree",
    note: "Approximate Lunch Counter profile; camps are dispersed and seasonal snow changes travel.",
    source: "https://www.wta.org/go-hiking/hikes/mount-adams-south-climb",
    coordinates: [46.2024, -121.4909],
    country: "US",
    conditions: [
      ["Official update", "USFS South Climb update", "https://www.fs.usda.gov/media/246900", "Check the publication date; updates may be seasonal."],
      ["Trip reports", "WTA Mount Adams reports", "https://www.wta.org/go-hiking/hikes/mount-adams-south-climb", "Scroll to dated trip reports and verify the exact route."],
      ["Route reports", "South Climb reports", "https://routes.caniclimbit.com/?route=adams-south", "Dated access and activity references; independently verify."],
    ],
  },
  shuksanSulphide: {
    name: "Mount Shuksan · Sulphide Glacier",
    label: "MOUNT SHUKSAN · SULPHIDE GLACIER",
    camp: "Sulphide Glacier high camp",
    summit: "Mount Shuksan summit",
    campElevation: 1890,
    summitElevation: 2783,
    distance: 3.8,
    gain: 950,
    descentDistance: 3.8,
    loss: 950,
    character: "Glacier + summit pyramid",
    note: "Approximate high-camp profile; summit-pyramid line and snow coverage vary.",
    source: "https://www.northwestalpineguides.com/northwest-climbs/mount-shuksan-sulphide-glacier/",
    coordinates: [48.8314, -121.6022],
    country: "US",
    conditions: [
      ["Official reports", "NPS North Cascades conditions", "https://www.nps.gov/noca/planyourvisit/climbing-conditions.htm", "Ranger reports include dated Shuksan-area observations when available."],
      ["Trip reports", "WTA Shuksan reports", "https://www.wta.org/go-hiking/hikes/mt-shuksan", "Community reports; confirm route, date, and author context."],
      ["Guide reports", "Cascades conditions reports", "https://www.alpineascents.com/cybercast/mount_rainier_cascades_blog/", "Guide observations may include Shuksan; verify publication date."],
    ],
  },
  eldoradoEast: {
    name: "Eldorado Peak · East Ridge",
    label: "ELDORADO PEAK · EAST RIDGE",
    camp: "East Ridge high camp",
    summit: "Eldorado Peak summit",
    campElevation: 2377,
    summitElevation: 2703,
    distance: 2.0,
    gain: 350,
    descentDistance: 2.0,
    loss: 350,
    character: "Glacier + snow arête",
    note: "Uses the high camp near 7,800 feet; lower camps add substantial distance and gain.",
    source: "https://ncmountainguides.com/routes/climbing-routes/eldorado-peak-east-ridge",
    coordinates: [48.5362, -121.1354],
    country: "US",
    conditions: [
      ["Official reports", "NPS Eldorado conditions", "https://www.nps.gov/noca/planyourvisit/climbing-conditions.htm", "Dated ranger observations when parties report them."],
      ["Official access", "North Cascades conditions", "https://www.nps.gov/noca/planyourvisit/trail-conditions.htm", "Trail, road, fire, and closure context."],
      ["Community reports", "Recent Eldorado reports", "https://www.reddit.com/r/Mountaineering/search/?q=%22Eldorado%20Peak%22&sort=new&restrict_sr=1", "Unverified posts sorted by recency."],
    ],
  },
  forbiddenWest: {
    name: "Forbidden Peak · West Ridge",
    label: "FORBIDDEN PEAK · WEST RIDGE",
    camp: "Boston Basin high camp",
    summit: "Forbidden Peak summit",
    campElevation: 1890,
    summitElevation: 2687,
    distance: 3.2,
    gain: 700,
    descentDistance: 3.2,
    loss: 700,
    character: "Glacier + alpine rock",
    note: "Approximate Boston Basin profile; couloir, moat, rappels, and traffic can dominate time.",
    source: "https://www.rmiguides.com/programs/north-cascades-forbidden-peak",
    coordinates: [48.5126, -121.0588],
    country: "US",
    conditions: [
      ["Official reports", "NPS North Cascades conditions", "https://www.nps.gov/noca/planyourvisit/climbing-conditions.htm", "Dated Boston Basin and Forbidden observations when available."],
      ["Official access", "North Cascades conditions", "https://www.nps.gov/noca/planyourvisit/trail-conditions.htm", "Road, trail, fire, and closure context."],
      ["Community reports", "Recent Forbidden reports", "https://www.reddit.com/r/alpinism/search/?q=%22Forbidden%20Peak%22&sort=new&restrict_sr=1", "Unverified posts sorted by recency."],
    ],
  },
  garibaldi: {
    name: "Mount Garibaldi · Brohm Ridge / NE Face",
    label: "MOUNT GARIBALDI · BROHM RIDGE / NE FACE",
    camp: "Warren Glacier high camp",
    summit: "Mount Garibaldi summit",
    campElevation: 2020,
    summitElevation: 2678,
    distance: 5.0,
    gain: 800,
    descentDistance: 5.0,
    loss: 800,
    character: "Glacier + steep snow",
    note: "Approximate high-camp profile with extra gain. Access and glacier routing are variable.",
    source: "https://mountainwagon.com/the-blog/mount-garibaldi-took-long-enough-dammit",
    coordinates: [49.8503, -122.9944],
    country: "CA",
    conditions: [
      ["Official access", "BC Parks Garibaldi advisories", "https://bcparks.ca/garibaldi-park/", "Closures, reservations, wilderness-camping rules, and park notices."],
      ["Official avalanche", "Avalanche Canada map", "https://avalanche.ca/map", "Broad-area forecast; conditions can vary within a forecast area."],
      ["Community reports", "Recent Garibaldi reports", "https://www.reddit.com/r/vancouverhiking/search/?q=%22Mount%20Garibaldi%22&sort=new&restrict_sr=1", "Unverified posts sorted by recency."],
    ],
  },
  wedgeArete: {
    name: "Wedge Mountain · NE Arête",
    label: "WEDGE MOUNTAIN · NE ARÊTE",
    camp: "Wedgemount Lake camp",
    summit: "Wedge Mountain summit",
    campElevation: 1920,
    summitElevation: 2895,
    distance: 4.0,
    gain: 1000,
    descentDistance: 4.0,
    loss: 1000,
    character: "Glacier + exposed snow ridge",
    note: "Approximate lake-to-summit profile; glacier access and arête conditions vary.",
    source: "https://www.ubc-voc.com/trips/details/1160/",
    coordinates: [50.1448, -122.7938],
    country: "CA",
    conditions: [
      ["Official access", "BC Parks Wedgemount area", "https://bcparks.ca/garibaldi-park/", "Park advisories, camping requirements, and access context."],
      ["Official avalanche", "Avalanche Canada map", "https://avalanche.ca/map", "Broad-area forecast; verify the exact terrain and forecast date."],
      ["Community reports", "Recent Wedge reports", "https://www.reddit.com/r/vancouverhiking/search/?q=%22Wedge%20Mountain%22&sort=new&restrict_sr=1", "Unverified posts sorted by recency."],
    ],
  },
};

const state = {
  activities: [],
  models: { ascent: null, descent: null },
  backtest: { records: [] },
  isSynthetic: false,
};
let conditionsRequest = 0;
const $ = (selector) => document.querySelector(selector);
const median = (values) => {
  const sorted = values.filter(Number.isFinite).slice().sort((a, b) => a - b);
  if (!sorted.length) return NaN;
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};

function mean(values) {
  const finite = values.filter(Number.isFinite);
  return finite.length ? finite.reduce((sum, value) => sum + value, 0) / finite.length : NaN;
}

function conformalQuantile(values, coverage = 0.8) {
  const sorted = values.filter(Number.isFinite).slice().sort((a, b) => a - b);
  if (!sorted.length) return NaN;
  const rank = Math.min(sorted.length, Math.ceil((sorted.length + 1) * coverage));
  return sorted[rank - 1];
}

function haversine(a, b) {
  const radians = (value) => value * Math.PI / 180;
  const dLat = radians(b.lat - a.lat);
  const dLon = radians(b.lon - a.lon);
  const lat1 = radians(a.lat);
  const lat2 = radians(b.lat);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 6371.0088 * 2 * Math.asin(Math.sqrt(h));
}

function parseGpx(text, name) {
  const documentNode = new DOMParser().parseFromString(text, "application/xml");
  if (documentNode.querySelector("parsererror")) throw new Error(`${name}: invalid GPX XML`);
  const nodes = [...documentNode.getElementsByTagNameNS("*", "trkpt")];
  const points = nodes.map((node) => {
    const child = (tag) => node.getElementsByTagNameNS("*", tag)[0]?.textContent;
    return {
      lat: Number(node.getAttribute("lat")),
      lon: Number(node.getAttribute("lon")),
      ele: Number(child("ele")),
      time: new Date(child("time")),
    };
  }).filter((point) => Number.isFinite(point.lat) && Number.isFinite(point.lon)
    && Number.isFinite(point.ele) && Number.isFinite(point.time.getTime()))
    .sort((a, b) => a.time - b.time);
  if (points.length < 10) throw new Error(`${name}: fewer than 10 timestamped elevation points`);
  return points;
}

function summarizeLeg(points, direction) {
  let distanceKm = 0;
  let verticalM = 0;
  for (let index = 1; index < points.length; index += 1) {
    distanceKm += haversine(points[index - 1], points[index]);
    const delta = points[index].ele - points[index - 1].ele;
    verticalM += direction === "ascent" ? Math.max(0, delta) : Math.max(0, -delta);
  }
  const minutes = (points.at(-1).time - points[0].time) / 60000;
  if (!(minutes > 1) || !(distanceKm > 0.05) || !(verticalM > 5)) return null;
  const effortKm = distanceKm + verticalM / 100;
  return {
    direction,
    distanceKm,
    verticalM,
    minutes,
    effortKm,
    pace: minutes / effortKm,
    gradePct: verticalM / Math.max(distanceKm * 1000, 1) * 100,
    verticalRate: verticalM / (minutes / 60),
    startElevation: points[0].ele,
  };
}

function summarizeActivity(points, name) {
  let summitIndex = 0;
  points.forEach((point, index) => { if (point.ele > points[summitIndex].ele) summitIndex = index; });
  if (summitIndex < 5 || summitIndex > points.length - 6) {
    throw new Error(`${name}: highest point does not leave both a usable ascent and descent`);
  }
  const ascent = summarizeLeg(points.slice(0, summitIndex + 1), "ascent");
  const descent = summarizeLeg(points.slice(summitIndex), "descent");
  if (!ascent || !descent) throw new Error(`${name}: ascent or descent is too short to use`);
  return {
    name,
    activityDate: points[0].time,
    ascent,
    descent,
    summitElevation: points[summitIndex].ele,
  };
}

function seededRandom(seed = 42) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function variance(rows) {
  if (!rows.length) return 0;
  const mean = rows.reduce((sum, row) => sum + row.y, 0) / rows.length;
  return rows.reduce((sum, row) => sum + (row.y - mean) ** 2, 0) / rows.length;
}

function buildTree(rows, random, depth = 0, maxDepth = 4) {
  const prediction = rows.reduce((sum, row) => sum + row.y, 0) / rows.length;
  if (depth >= maxDepth || rows.length < 3 || variance(rows) < 0.002) return { prediction };
  const featureCount = rows[0].x.length;
  const features = [...Array(featureCount).keys()].sort(() => random() - .5).slice(0, 2);
  let best = null;
  features.forEach((feature) => {
    const values = [...new Set(rows.map((row) => row.x[feature]))].sort((a, b) => a - b);
    for (let index = 1; index < values.length; index += 1) {
      const threshold = (values[index - 1] + values[index]) / 2;
      const left = rows.filter((row) => row.x[feature] <= threshold);
      const right = rows.filter((row) => row.x[feature] > threshold);
      if (!left.length || !right.length) continue;
      const loss = variance(left) * left.length + variance(right) * right.length;
      if (!best || loss < best.loss) best = { feature, threshold, left, right, loss };
    }
  });
  if (!best) return { prediction };
  return {
    prediction,
    feature: best.feature,
    threshold: best.threshold,
    left: buildTree(best.left, random, depth + 1, maxDepth),
    right: buildTree(best.right, random, depth + 1, maxDepth),
  };
}

function predictTree(tree, features) {
  if (tree.feature === undefined) return tree.prediction;
  return predictTree(features[tree.feature] <= tree.threshold ? tree.left : tree.right, features);
}

function fitForest(legs, seed = 42, treeCount = 120) {
  if (legs.length < 5) return null;
  const random = seededRandom(seed);
  const rows = legs.map((leg) => ({
    x: [leg.distanceKm, leg.verticalM, leg.gradePct, leg.startElevation],
    y: leg.pace,
  }));
  const trees = [...Array(treeCount)].map(() => {
    const sample = [...Array(rows.length)].map(() => rows[Math.floor(random() * rows.length)]);
    return buildTree(sample, random);
  });
  return { trees, sampleCount: legs.length };
}

function forestPrediction(model, features) {
  const values = model.trees.map((tree) => predictTree(tree, features)).sort((a, b) => a - b);
  return {
    value: values.reduce((sum, value) => sum + value, 0) / values.length,
    low: values[Math.floor(values.length * .1)],
    high: values[Math.floor(values.length * .9)],
  };
}

function legFeatures(leg) {
  return [leg.distanceKm, leg.verticalM, leg.gradePct, leg.startElevation];
}

function chronologicalBacktest(activities) {
  const ordered = activities.slice().sort((a, b) => a.activityDate - b.activityDate);
  const records = [];
  ["ascent", "descent"].forEach((direction) => {
    for (let index = 2; index < ordered.length; index += 1) {
      const trainingLegs = ordered.slice(0, index).map((activity) => activity[direction]);
      const target = ordered[index][direction];
      const baselinePace = median(trainingLegs.map((leg) => leg.pace));
      records.push({
        direction,
        method: "baseline",
        activity: ordered[index].name,
        actualMinutes: target.minutes,
        predictedMinutes: baselinePace * target.effortKm,
        paceError: target.pace - baselinePace,
      });
      const model = fitForest(trainingLegs, direction === "ascent" ? 42 : 84);
      if (model) {
        const prediction = forestPrediction(model, legFeatures(target));
        records.push({
          direction,
          method: "forest",
          activity: ordered[index].name,
          actualMinutes: target.minutes,
          predictedMinutes: prediction.value * target.effortKm,
          paceError: target.pace - prediction.value,
        });
      }
    }
  });
  return { records };
}

function backtestSummary(backtest) {
  const forestRecords = backtest.records.filter((record) => record.method === "forest");
  const matchedKeys = new Set(forestRecords.map((record) => `${record.direction}::${record.activity}`));
  const summarize = (method) => {
    let records = backtest.records.filter((record) => record.method === method);
    if (method === "baseline" && forestRecords.length) {
      records = records.filter((record) => matchedKeys.has(`${record.direction}::${record.activity}`));
    }
    return {
      count: records.length,
      mae: mean(records.map((record) => Math.abs(record.actualMinutes - record.predictedMinutes))),
      medianAbsoluteError: median(records.map((record) => Math.abs(record.actualMinutes - record.predictedMinutes))),
    };
  };
  return { baseline: summarize("baseline"), forest: summarize("forest") };
}

function calibratedRange(direction, method, pointMinutes, effortKm, coverage = 0.8) {
  const errors = state.backtest.records
    .filter((record) => record.direction === direction && record.method === method)
    .map((record) => Math.abs(record.paceError));
  if (errors.length < 3) return null;
  const radius = conformalQuantile(errors, coverage) * effortKm;
  return {
    coverage,
    calibrationCount: errors.length,
    low: Math.max(0, pointMinutes - radius),
    high: pointMinutes + radius,
  };
}

function routeEstimate(direction, distanceKm, verticalM, startElevation) {
  const legs = state.activities.map((activity) => activity[direction]);
  const effortKm = distanceKm + verticalM / 100;
  const grade = verticalM / Math.max(distanceKm * 1000, 1) * 100;
  const baselinePace = median(legs.map((leg) => leg.pace));
  const model = state.models[direction];
  if (!model) {
    const minutes = baselinePace * effortKm;
    return {
      minutes,
      method: "Personal median baseline",
      methodKey: "baseline",
      baselinePace,
      range: calibratedRange(direction, "baseline", minutes, effortKm),
    };
  }
  const prediction = forestPrediction(model, [distanceKm, verticalM, grade, startElevation]);
  const minutes = prediction.value * effortKm;
  return {
    minutes,
    method: `Random forest · ${model.sampleCount} ${direction} legs`,
    methodKey: "forest",
    baselinePace,
    range: calibratedRange(direction, "forest", minutes, effortKm),
  };
}

function formatDuration(minutes) {
  if (!Number.isFinite(minutes)) return "—";
  const hours = Math.floor(minutes / 60);
  const remainder = Math.round(minutes % 60);
  return `${hours}h ${String(remainder).padStart(2, "0")}m`;
}

function formatClock(date) {
  return new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(date);
}

function formatDate(date) {
  return new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" }).format(date);
}

function formatWeekday(date) {
  return new Intl.DateTimeFormat(undefined, { weekday: "short" }).format(date);
}

function populateRoutes() {
  const select = $("#route-select");
  select.innerHTML = Object.entries(ROUTES)
    .map(([key, route]) => `<option value="${key}">${escapeHtml(route.name)}</option>`)
    .join("");
}

function renderConditionLinks(route) {
  $("#condition-links").innerHTML = route.conditions.map(([kind, title, href, description]) => {
    const community = !kind.startsWith("Official");
    return `<article class="${community ? "community" : "official"}">
      <span>${escapeHtml(kind.toUpperCase())}</span>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(description)}</p>
      <a href="${href}" target="_blank" rel="noreferrer">Open original source ↗</a>
    </article>`;
  }).join("");
}

async function updateConditions(route) {
  const request = ++conditionsRequest;
  $("#conditions-route-name").textContent = route.name;
  $("#conditions-updated").textContent = "";
  renderConditionLinks(route);
  const container = $("#live-forecast");
  if (route.country !== "US") {
    container.innerHTML = `<div class="forecast-period"><span>Official regional context</span><strong>Avalanche Canada + BC Parks</strong><small>Open the original sources below for current, dated information.</small></div>
      <div class="forecast-period"><span>Embedded preview unavailable</span><strong>No condition score</strong><small>The static page does not infer glacier or climbing conditions.</small></div>`;
    return;
  }
  container.innerHTML = "<p>Loading the official National Weather Service point forecast…</p>";
  try {
    const [latitude, longitude] = route.coordinates;
    const pointResponse = await fetch(`https://api.weather.gov/points/${latitude},${longitude}`);
    if (!pointResponse.ok) throw new Error("Point forecast lookup failed");
    const point = await pointResponse.json();
    const forecastResponse = await fetch(point.properties.forecastHourly);
    if (!forecastResponse.ok) throw new Error("Hourly forecast lookup failed");
    const forecast = await forecastResponse.json();
    if (request !== conditionsRequest) return;
    const periods = forecast.properties.periods.slice(0, 3);
    container.innerHTML = periods.map((period) => `<div class="forecast-period">
      <span>${escapeHtml(period.name)}</span>
      <strong>${period.temperature}°${period.temperatureUnit} · ${escapeHtml(period.shortForecast)}</strong>
      <small>Wind ${escapeHtml(period.windSpeed)} ${escapeHtml(period.windDirection)}</small>
    </div>`).join("");
    const updated = new Date(forecast.properties.updateTime);
    $("#conditions-updated").textContent = `NWS grid forecast updated ${updated.toLocaleString()}`;
  } catch (error) {
    if (request !== conditionsRequest) return;
    const [latitude, longitude] = route.coordinates;
    const href = `https://forecast.weather.gov/MapClick.php?lat=${latitude}&lon=${longitude}`;
    container.innerHTML = `<div class="forecast-period"><span>Official forecast</span><strong>Preview unavailable</strong><small><a href="${href}" target="_blank" rel="noreferrer" style="color:white">Open the NWS point forecast ↗</a></small></div>
      <div class="forecast-period"><span>Important</span><strong>Grid ≠ summit conditions</strong><small>Elevation, exposure, and local weather can differ sharply.</small></div>`;
  }
}

function updateRoute() {
  const route = ROUTES[$("#route-select").value];
  $("#route-distance").value = route.distance;
  $("#route-gain").value = route.gain;
  $("#route-descent-distance").value = route.descentDistance;
  $("#route-loss").value = route.loss;
  $("#route-camp").textContent = route.camp;
  $("#route-summit").textContent = route.summit;
  $("#route-label").textContent = route.label;
  $("#fact-camp-elevation").textContent = `≈ ${route.campElevation.toLocaleString()} m`;
  $("#fact-summit-elevation").textContent = `${route.summitElevation.toLocaleString()} m`;
  $("#fact-character").textContent = route.character;
  $("#route-note").textContent = route.note;
  $("#route-source").href = route.source;
  updateConditions(route);
}

function renderChart() {
  const container = $("#pace-chart");
  if (!state.activities.length) {
    container.className = "chart-placeholder";
    container.textContent = "Your activity comparison will appear here.";
    return;
  }
  const values = state.activities.flatMap((activity) => [activity.ascent.verticalRate, activity.descent.verticalRate]);
  const maximum = Math.max(...values) * 1.15;
  const width = 920;
  const height = Math.max(260, state.activities.length * 48 + 65);
  const x = (value) => 170 + value / maximum * 700;
  const rows = state.activities.map((activity, index) => {
    const y = 45 + index * 48;
    const label = activity.name.length > 22 ? `${activity.name.slice(0, 20)}…` : activity.name;
    return `<text x="160" y="${y + 4}" text-anchor="end" fill="#516965" font-size="12">${escapeHtml(label)}</text>
      <line x1="170" y1="${y - 7}" x2="${x(activity.ascent.verticalRate)}" y2="${y - 7}" stroke="#1f6b60" stroke-width="10" stroke-linecap="round"/>
      <line x1="170" y1="${y + 9}" x2="${x(activity.descent.verticalRate)}" y2="${y + 9}" stroke="#e6b55a" stroke-width="10" stroke-linecap="round"/>
      <text x="${Math.min(890, x(activity.ascent.verticalRate) + 7)}" y="${y - 3}" fill="#1f6b60" font-size="11">${Math.round(activity.ascent.verticalRate)}</text>
      <text x="${Math.min(890, x(activity.descent.verticalRate) + 7)}" y="${y + 13}" fill="#876620" font-size="11">${Math.round(activity.descent.verticalRate)}</text>`;
  }).join("");
  container.className = "";
  container.innerHTML = `<svg class="pace-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Vertical pace by uploaded activity">${rows}<text x="520" y="${height - 8}" text-anchor="middle" fill="#667875" font-size="12">vertical metres per hour (recorded elapsed time)</text></svg>`;
}

function renderBacktest() {
  const summary = backtestSummary(state.backtest);
  const baselineReady = summary.baseline.count > 0;
  const forestReady = summary.forest.count > 0;
  $("#backtest-baseline").textContent = baselineReady ? formatDuration(summary.baseline.mae) : "—";
  $("#backtest-baseline-note").textContent = baselineReady
    ? `${summary.baseline.count} forward predictions`
    : "needs at least 3 activities";
  $("#backtest-forest").textContent = forestReady ? formatDuration(summary.forest.mae) : "—";
  $("#backtest-forest-note").textContent = forestReady
    ? `${summary.forest.count} forward predictions`
    : "needs at least 6 activities";
  const activeMethod = state.models.ascent && state.models.descent ? "forest" : "baseline";
  const ascentCount = state.backtest.records.filter((record) => record.direction === "ascent" && record.method === activeMethod).length;
  const descentCount = state.backtest.records.filter((record) => record.direction === "descent" && record.method === activeMethod).length;
  const calibrated = ascentCount >= 3 && descentCount >= 3;
  $("#backtest-calibration").textContent = calibrated ? "80% range ready" : "Not ready";
  $("#backtest-calibration-note").textContent = calibrated
    ? `${ascentCount} ascent + ${descentCount} descent errors`
    : `${Math.max(0, 3 - Math.min(ascentCount, descentCount))} more forward test(s) needed`;

  let comparison = "Upload at least six timestamped activities to compare the forest with the median baseline.";
  if (forestReady) {
    const difference = summary.baseline.mae - summary.forest.mae;
    if (Math.abs(difference) < 0.5) {
      comparison = "The forest and median baseline performed similarly in this rolling backtest (less than one minute MAE difference).";
    } else {
      comparison = difference > 0
        ? `In this rolling backtest, the forest reduced MAE by ${formatDuration(difference)} versus the median baseline.`
        : `In this rolling backtest, the median baseline beat the forest by ${formatDuration(Math.abs(difference))}. Simpler is better on this history.`;
    }
  } else if (baselineReady) {
    comparison = "Baseline results are available; the forest comparison begins after five earlier activities are available for training.";
  }
  $("#backtest-note").innerHTML = `${state.isSynthetic ? "<strong>Synthetic demonstration only — these are not claimed model results.</strong> " : ""}${comparison} Activities are ordered by their GPX start timestamps, and each prediction uses only earlier activities.`;
}

function escapeHtml(value) {
  const node = document.createElement("div");
  node.textContent = value;
  return node.innerHTML;
}

function renderHistory(errors = []) {
  const count = state.activities.length;
  const status = $("#upload-status");
  if (!count) {
    status.className = errors.length ? "status-card error" : "status-card empty";
    status.innerHTML = `<strong>${errors.length ? "No usable files" : "No history loaded yet"}</strong><span>${errors.length ? escapeHtml(errors.join(" · ")) : "Choose at least two complete out-and-back GPX files. Five or more is preferable."}</span>`;
  } else {
    status.className = "status-card success";
    const detail = state.isSynthetic
      ? "Synthetic demonstration only — replace it with your own GPX history."
      : errors.length
        ? `${errors.length} file(s) skipped: ${escapeHtml(errors.join(" · "))}`
        : "All selected files produced usable ascent and descent legs.";
    status.innerHTML = `<strong>${count} activities ready</strong><span>${detail}</span>`;
  }
  $("#metric-activities").textContent = count;
  $("#metric-ascent").textContent = count ? `${Math.round(median(state.activities.map((a) => a.ascent.verticalRate)))} m/h` : "—";
  $("#metric-descent").textContent = count ? `${Math.round(median(state.activities.map((a) => a.descent.verticalRate)))} m/h` : "—";
  const ready = count >= 5;
  $("#metric-readiness").textContent = ready ? "Forest active" : count ? "Baseline only" : "Not ready";
  $("#metric-readiness-note").textContent = ready ? `${count} ascent + ${count} descent legs` : `${Math.max(0, 5 - count)} more complete activities recommended`;
  const tbody = $("#activity-table tbody");
  tbody.innerHTML = count ? state.activities.map((activity) => `<tr><td>${escapeHtml(activity.name)}</td><td>${activity.ascent.distanceKm.toFixed(1)} km</td><td>${Math.round(activity.ascent.verticalM)} m</td><td>${formatDuration(activity.ascent.minutes)}</td><td>${activity.descent.distanceKm.toFixed(1)} km</td><td>${Math.round(activity.descent.verticalM)} m</td><td>${formatDuration(activity.descent.minutes)}</td></tr>`).join("") : '<tr class="empty-row"><td colspan="7">No files loaded</td></tr>';
  state.models.ascent = fitForest(state.activities.map((activity) => activity.ascent), 42);
  state.models.descent = fitForest(state.activities.map((activity) => activity.descent), 84);
  state.backtest = chronologicalBacktest(state.activities);
  renderChart();
  renderBacktest();
}

async function handleFiles(files) {
  const errors = [];
  const parsed = [];
  for (const file of files) {
    try {
      parsed.push(summarizeActivity(parseGpx(await file.text(), file.name), file.name.replace(/\.gpx$/i, "")));
    } catch (error) {
      errors.push(error.message);
    }
  }
  state.activities = parsed.sort((a, b) => a.activityDate - b.activityDate);
  state.isSynthetic = false;
  renderHistory(errors);
}

function totalWithBreaks(minutes, buffer, workMinutes, breakMinutes) {
  const buffered = minutes * (1 + buffer);
  const breaks = Math.max(0, Math.floor((buffered - 1) / workMinutes));
  return buffered + breaks * breakMinutes;
}

function buildPlan() {
  if (!state.activities.length) {
    $("#plan-empty").className = "status-card error";
    $("#plan-empty").innerHTML = "<strong>Load GPX history first</strong><span>A route estimate needs at least one usable personal activity; five or more activates the forest.</span>";
    return;
  }
  const route = ROUTES[$("#route-select").value];
  const target = new Date($("#summit-time").value);
  if (!Number.isFinite(target.getTime())) return;
  const distance = Number($("#route-distance").value);
  const gain = Number($("#route-gain").value);
  const descentDistance = Number($("#route-descent-distance").value);
  const loss = Number($("#route-loss").value);
  const workMinutes = Number($("#work-minutes").value);
  const breakMinutes = Number($("#break-minutes").value);
  const buffer = Number($("#planning-buffer").value) / 100;
  const ascent = routeEstimate("ascent", distance, gain, route.campElevation);
  const descent = routeEstimate("descent", descentDistance, loss, route.summitElevation);
  const bufferedMoving = ascent.minutes * (1 + buffer);
  const breakCount = Math.max(0, Math.floor((bufferedMoving - 1) / workMinutes));
  const totalAscent = totalWithBreaks(ascent.minutes, buffer, workMinutes, breakMinutes);
  const departure = new Date(target.getTime() - totalAscent * 60000);
  const totalDescent = totalWithBreaks(descent.minutes, buffer, workMinutes, breakMinutes);
  const returnTime = new Date(target.getTime() + totalDescent * 60000);

  $("#plan-empty").hidden = true;
  $("#plan-results").hidden = false;
  $("#result-departure").textContent = formatClock(departure);
  $("#result-departure-date").textContent = formatDate(departure);
  $("#result-ascent").textContent = formatDuration(totalAscent);
  $("#result-ascent-method").textContent = `${ascent.method} + breaks/buffer`;
  $("#result-descent").textContent = formatDuration(totalDescent);
  $("#result-descent-method").textContent = `${descent.method} + breaks/buffer`;
  $("#result-return").textContent = formatClock(returnTime);
  if (ascent.range) {
    const low = totalWithBreaks(ascent.range.low, buffer, workMinutes, breakMinutes);
    const high = totalWithBreaks(ascent.range.high, buffer, workMinutes, breakMinutes);
    const earliest = new Date(target.getTime() - high * 60000);
    const latest = new Date(target.getTime() - low * 60000);
    $("#result-range").textContent = `${formatDuration(low)}–${formatDuration(high)}`;
    $("#result-range-note").textContent = `80% empirical range · ${ascent.range.calibrationCount} forward errors`;
    $("#result-window").textContent = `${formatClock(earliest)} ${formatWeekday(earliest)}–${formatClock(latest)} ${formatWeekday(latest)}`;
    $("#result-window-note").textContent = "earliest–latest departure for the target";
  } else {
    $("#result-range").textContent = "Not ready";
    $("#result-range-note").textContent = "needs 3 forward errors for the active method";
    $("#result-window").textContent = "—";
    $("#result-window-note").textContent = "point departure remains available";
  }
  const calibrationText = ascent.range
    ? ` The 80% range uses ${ascent.range.calibrationCount} chronological, out-of-sample pace errors; it is empirical rather than a guarantee.`
    : " A calibrated range is withheld until the active method has at least three chronological, out-of-sample errors.";
  $("#model-note").textContent = `${ascent.method}. Personal median baseline: ${ascent.baselinePace.toFixed(1)} minutes per effort-km.${calibrationText} The ${Math.round(buffer * 100)}% buffer is your planning choice, not a conditions adjustment.`;

  const events = [{ date: departure, label: `Leave ${route.camp}` }];
  let cursor = new Date(departure);
  for (let index = 0; index < breakCount; index += 1) {
    cursor = new Date(cursor.getTime() + workMinutes * 60000);
    events.push({ date: cursor, label: `Planned break ${index + 1}` });
    cursor = new Date(cursor.getTime() + breakMinutes * 60000);
    events.push({ date: cursor, label: "Resume moving" });
  }
  events.push({ date: target, label: `Target ${route.summit}` });
  $("#timeline").innerHTML = events.map((event) => `<li><span></span><time>${formatClock(event.date)}</time><strong>${escapeHtml(event.label)}</strong></li>`).join("");
}

function loadDemo() {
  const profiles = [
    ["Serrated Ridge", 5.2, 920, 245, 5.5, 910, 170],
    ["Snowfield Practice", 4.4, 760, 214, 4.7, 740, 154],
    ["Glacier Training", 6.1, 1050, 302, 6.0, 1020, 201],
    ["Alpine Traverse", 7.0, 1180, 355, 7.4, 1160, 236],
    ["Spring Objective", 5.8, 980, 278, 6.2, 970, 193],
    ["High Camp Day", 4.9, 890, 240, 5.0, 870, 168],
    ["Late Spring Snow", 5.4, 940, 266, 5.6, 930, 184],
    ["Volcano Camp", 6.3, 1100, 319, 6.4, 1080, 211],
    ["Glacier Approach", 5.6, 1010, 287, 5.8, 990, 198],
    ["Summit Practice", 4.7, 830, 226, 4.9, 820, 163],
  ];
  state.activities = profiles.map(([name, ad, ag, at, dd, dl, dt], index) => ({
    name,
    activityDate: new Date(Date.UTC(2025, index, 1)),
    ascent: { direction: "ascent", distanceKm: ad, verticalM: ag, minutes: at, effortKm: ad + ag / 100, pace: at / (ad + ag / 100), gradePct: ag / (ad * 10), verticalRate: ag / (at / 60), startElevation: 1200 },
    descent: { direction: "descent", distanceKm: dd, verticalM: dl, minutes: dt, effortKm: dd + dl / 100, pace: dt / (dd + dl / 100), gradePct: dl / (dd * 10), verticalRate: dl / (dt / 60), startElevation: 2400 },
  }));
  state.isSynthetic = true;
  renderHistory(["Synthetic demonstration only — replace with your GPX files"]);
}

function setDefaultTime() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(8, 0, 0, 0);
  const local = new Date(tomorrow.getTime() - tomorrow.getTimezoneOffset() * 60000);
  $("#summit-time").value = local.toISOString().slice(0, 16);
}

populateRoutes();
$("#gpx-files").addEventListener("change", (event) => handleFiles([...event.target.files]));
$("#load-demo").addEventListener("click", loadDemo);
$("#route-select").addEventListener("change", updateRoute);
$("#calculate-plan").addEventListener("click", buildPlan);
$("#planning-buffer").addEventListener("input", (event) => { $("#buffer-output").textContent = `${event.target.value}%`; });
updateRoute();
setDefaultTime();
renderHistory();

export {
  ROUTES,
  backtestSummary,
  buildTree,
  conformalQuantile,
  chronologicalBacktest,
  fitForest,
  forestPrediction,
  haversine,
  median,
  predictTree,
  summarizeLeg,
};

