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
  },
};

const state = { activities: [], models: { ascent: null, descent: null } };
const $ = (selector) => document.querySelector(selector);
const median = (values) => {
  const sorted = values.filter(Number.isFinite).slice().sort((a, b) => a - b);
  if (!sorted.length) return NaN;
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};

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
  return { name, ascent, descent, summitElevation: points[summitIndex].ele };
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

function routeEstimate(direction, distanceKm, verticalM, startElevation) {
  const legs = state.activities.map((activity) => activity[direction]);
  const effortKm = distanceKm + verticalM / 100;
  const grade = verticalM / Math.max(distanceKm * 1000, 1) * 100;
  const baselinePace = median(legs.map((leg) => leg.pace));
  const model = state.models[direction];
  if (!model) {
    return { minutes: baselinePace * effortKm, method: "Personal median baseline", baselinePace };
  }
  const prediction = forestPrediction(model, [distanceKm, verticalM, grade, startElevation]);
  return {
    minutes: prediction.value * effortKm,
    low: prediction.low * effortKm,
    high: prediction.high * effortKm,
    method: `Random forest · ${model.sampleCount} ${direction} legs`,
    baselinePace,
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
    status.innerHTML = `<strong>${count} activities ready</strong><span>${errors.length ? `${errors.length} file(s) skipped: ${escapeHtml(errors.join(" · "))}` : "All selected files produced usable ascent and descent legs."}</span>`;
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
  renderChart();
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
  state.activities = parsed;
  renderHistory(errors);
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
  const totalAscent = bufferedMoving + breakCount * breakMinutes;
  const departure = new Date(target.getTime() - totalAscent * 60000);
  const descentBreaks = Math.max(0, Math.floor((descent.minutes * (1 + buffer) - 1) / workMinutes));
  const totalDescent = descent.minutes * (1 + buffer) + descentBreaks * breakMinutes;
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
  const spread = ascent.low ? ` Forest tree spread before breaks: ${formatDuration(ascent.low)}–${formatDuration(ascent.high)}; this is not a confidence interval.` : "";
  $("#model-note").textContent = `${ascent.method}. Personal median baseline: ${ascent.baselinePace.toFixed(1)} minutes per effort-km.${spread} The ${Math.round(buffer * 100)}% buffer is your planning choice, not a conditions adjustment.`;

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
  ];
  state.activities = profiles.map(([name, ad, ag, at, dd, dl, dt]) => ({
    name,
    ascent: { direction: "ascent", distanceKm: ad, verticalM: ag, minutes: at, effortKm: ad + ag / 100, pace: at / (ad + ag / 100), gradePct: ag / (ad * 10), verticalRate: ag / (at / 60), startElevation: 1200 },
    descent: { direction: "descent", distanceKm: dd, verticalM: dl, minutes: dt, effortKm: dd + dl / 100, pace: dt / (dd + dl / 100), gradePct: dl / (dd * 10), verticalRate: dl / (dt / 60), startElevation: 2400 },
  }));
  renderHistory(["Synthetic demonstration only — replace with your GPX files"]);
}

function setDefaultTime() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(8, 0, 0, 0);
  const local = new Date(tomorrow.getTime() - tomorrow.getTimezoneOffset() * 60000);
  $("#summit-time").value = local.toISOString().slice(0, 16);
}

$("#gpx-files").addEventListener("change", (event) => handleFiles([...event.target.files]));
$("#load-demo").addEventListener("click", loadDemo);
$("#route-select").addEventListener("change", updateRoute);
$("#calculate-plan").addEventListener("click", buildPlan);
$("#planning-buffer").addEventListener("input", (event) => { $("#buffer-output").textContent = `${event.target.value}%`; });
updateRoute();
setDefaultTime();
renderHistory();

export { buildTree, fitForest, forestPrediction, haversine, median, predictTree, summarizeLeg };

