// Native SVG translation of the editable isometric stations used in the Figma lesson.
const SVG_NS = "http://www.w3.org/2000/svg";
const ink = "#272449";
const quiet = "#77729a";
const requestColor = "#A71A71";
const responseColor = "#007261";
const returnTags = new Set([
  "DNS answer",
  "Domain result",
  "Cache miss",
  "Query result",
  "Commit / Invalidate",
  "DTO",
  "HTTP response",
  "Render",
  "Pending state",
]);

const palettes = {
  client: ["#FFA5E3", "#F17BD1", "#BB58AF"],
  network: ["#86EAFF", "#61CBEF", "#568EDC"],
  service: ["#B8BAFF", "#9286FF", "#7568CE"],
  data: ["#F4B9FF", "#D797F5", "#A981D4"],
  async: ["#CCFBA0", "#9BDD8C", "#66B79C"],
};
const groups = {
  user: "client",
  browser: "client",
  screen: "client",
  form: "client",
  key: "network",
  shield: "network",
  route: "network",
  globe: "network",
  code: "service",
  server: "service",
  db: "data",
  cache: "data",
  queue: "async",
  worker: "async",
  mail: "async",
  chart: "async",
};

const path = (d, fill = "none", stroke = ink, width = 1.8) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ellipse = (cx, cy, rx, ry, fill, stroke = ink, width = 1.8) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const poly = (points, fill, stroke = ink, width = 1.8) =>
  path(
    "M" + points.map((point) => point.join(" ")).join(" L") + " Z",
    fill,
    stroke,
    width,
  );

function equipment(n, active, accent) {
  const kind = n.icon,
    pal = palettes[groups[kind] || "service"];
  const [top, side, shadow] = pal;
  // Low extruded platforms share one projection. Equipment is drawn upright.
  const rim = active ? accent : "#7770A2";
  const deck =
    poly(
      [
        [9, 68],
        [53, 43],
        [118, 64],
        [73, 93],
      ],
      "#FBF9FF",
      rim,
      1.6,
    ) +
    poly(
      [
        [9, 68],
        [73, 93],
        [73, 100],
        [9, 75],
      ],
      "#DFDAFA",
      rim,
      1.6,
    ) +
    poly(
      [
        [73, 93],
        [118, 64],
        [118, 71],
        [73, 100],
      ],
      "#C0BCE4",
      rim,
      1.6,
    );
  const slab = (cx, y, half = 27, depth = 14, h = 10) =>
    poly(
      [
        [cx - half, y],
        [cx, y - depth],
        [cx + half, y - 1],
        [cx, y + depth],
      ],
      top,
    ) +
    poly(
      [
        [cx - half, y],
        [cx, y + depth],
        [cx, y + depth + h],
        [cx - half, y + h],
      ],
      side,
    ) +
    poly(
      [
        [cx, y + depth],
        [cx + half, y - 1],
        [cx + half, y + h - 1],
        [cx, y + depth + h],
      ],
      shadow,
    );
  const glint = (cx, cy) => ellipse(cx, cy, 1.45, 1.45, "#30745B", "none", 0);
  let art = "";
  if (kind === "browser" || kind === "screen") {
    art =
      poly(
        [
          [35, 64],
          [34, 25],
          [79, 8],
          [83, 10],
          [83, 51],
        ],
        side,
      ) +
      poly(
        [
          [38, 61],
          [38, 26],
          [81, 11],
          [82, 49],
        ],
        "#FFFDF7",
      ) +
      poly(
        [
          [42, 30],
          [78, 18],
          [78, 43],
          [42, 56],
        ],
        "#D6F4FF",
      ) +
      path("M42 33L78 21", "#FFFFFF", ink, 1) +
      poly(
        [
          [35, 64],
          [82, 49],
          [99, 60],
          [52, 79],
        ],
        top,
      ) +
      poly(
        [
          [52, 79],
          [99, 60],
          [99, 63],
          [52, 82],
          [35, 68],
          [35, 64],
        ],
        side,
      ) +
      path("M49 64L78 54 M53 67L82 57 M63 71L74 67", "none", quiet, 1.1);
    if (kind === "screen")
      art += path("M49 41L54 45L66 31", "none", "#37725E", 2.7);
    else art += path("M47 40L70 32 M47 46L63 40", "none", "#648F9B", 2);
  } else if (kind === "user") {
    art =
      path("M39 35L82 21L87 24V60L44 76L39 73Z", side) +
      path("M44 38L87 24V60L44 76Z", top) +
      ellipse(57, 48, 4.7, 5, "#FFFFFF", ink, 1.4) +
      path("M49 62Q56 50 65 56", "none", ink, 1.7) +
      path("M69 43L81 39 M69 49L79 46", "none", ink, 1.6);
  } else if (kind === "db" || kind === "cache") {
    if (kind === "cache") art += slab(66, 68, 31, 14, 5);
    const cfill = kind === "cache" ? "#D8EBDF" : top,
      mid = kind === "cache" ? "#ABD1BB" : side;
    art +=
      path("M40 31C40 24 87 24 87 31V62C87 76 40 76 40 62Z", mid) +
      ellipse(63.5, 31, 23.5, 8.5, cfill) +
      path(
        "M40 42C40 54 87 54 87 42 M40 52C40 64 87 64 87 52",
        "none",
        ink,
        1.4,
      ) +
      path("M47 39V43 M47 51V54", "none", "#FFFDF5", 1.6);
    if (kind === "cache")
      art += path("M68 22L59 31H65L61 37L72 28H65Z", "#477D66", ink, 1);
  } else if (kind === "server" || kind === "worker") {
    art =
      slab(64, 59, 29, 14, 8) +
      slab(64, 47, 29, 14, 8) +
      slab(64, 35, 29, 14, 8);
    [39, 51, 63].forEach((y) => {
      art += path("M40 " + y + "l10 5", "none", ink, 1.25) + glint(55, y + 6);
    });
    if (kind === "worker")
      art +=
        ellipse(64, 34, 7, 4, "#D5EBDB", ink, 1.2) +
        path(
          "M52 35L57 35 M70 31L76 30 M61 27L63 30 M65 38L68 40",
          "none",
          ink,
          1.7,
        );
  } else if (
    kind === "form" ||
    kind === "mail" ||
    kind === "queue" ||
    kind === "code" ||
    kind === "chart"
  ) {
    if (kind === "queue") {
      [
        [16, -7],
        [8, -3],
        [0, 2],
      ].forEach(([dx, dy], i) => {
        art +=
          '<g transform="translate(' +
          dx +
          " " +
          dy +
          ')">' +
          poly(
            [
              [34, 38],
              [72, 24],
              [72, 54],
              [34, 69],
            ],
            i === 2 ? top : side,
          ) +
          path("M42 44L65 35 M42 50L59 44", "none", ink, 1.35) +
          "</g>";
      });
    } else if (kind === "mail") {
      art =
        poly(
          [
            [33, 39],
            [89, 23],
            [89, 59],
            [33, 75],
          ],
          top,
        ) +
        path("M33 39L60 53L89 23 M34 73L52 50 M89 58L69 46", "none", ink, 1.8);
    } else {
      art =
        poly(
          [
            [40, 30],
            [77, 17],
            [82, 19],
            [82, 61],
            [44, 76],
            [40, 73],
          ],
          side,
        ) +
        poly(
          [
            [44, 31],
            [82, 19],
            [82, 61],
            [44, 76],
          ],
          top,
        );
      if (kind === "code")
        art += path(
          "M55 44L49 51L55 54 M70 39L76 41L70 49 M65 40L60 54",
          "none",
          ink,
          2.15,
        );
      else if (kind === "chart")
        art += path(
          "M50 63L50 58L57 55L57 59 M60 60L60 46L67 44L67 57 M69 56L69 37L75 35L75 54",
          "none",
          ink,
          2.3,
        );
      else
        art += path(
          "M49 40L53 42L58 34 M62 36L75 31 M49 49L53 51L58 43 M62 45L75 41 M50 62L71 55",
          "none",
          ink,
          1.65,
        );
    }
  } else if (kind === "globe") {
    art =
      slab(64, 67, 18, 8, 3) +
      path("M65 61V53 M51 21Q31 55 63 59Q81 60 90 40", "none", ink, 2.7) +
      ellipse(64, 36, 22, 22, top) +
      ellipse(64, 36, 10, 22, "none", ink, 1.5) +
      path("M42 36H86 M46 25Q64 31 82 25 M46 47Q64 41 82 47", "none", ink, 1.4);
  } else if (kind === "shield" || kind === "key") {
    art =
      slab(66, 69, 23, 10, 3) +
      path("M43 26Q52 24 60 16L84 22V40Q82 58 64 68Q46 60 43 45Z", top) +
      path("M61 22L78 26V40Q76 53 65 60", "none", shadow, 3.4) +
      path("M51 40L59 47L73 30", "none", ink, 2.9);
  } else {
    art =
      slab(64, 53, 33, 17, 13) +
      path(
        "M51 48L61 53L72 47 M61 53L62 59 M72 47L67 47 M72 47L72 51",
        "none",
        ink,
        2.1,
      ) +
      path("M38 58L46 62 M49 63L57 67", "none", ink, 1.4) +
      glint(70, 70);
  }
  return deck + art;
}

// A narrow viewport folds the route into rows while keeping every station in view.
const compactLayouts = {
  client: [
    [86, 91],
    [343, 72],
    [324, 264],
    [91, 269],
  ],
  edge: [
    [88, 85],
    [342, 66],
    [123, 223],
    [349, 239],
    [201, 409],
  ],
  logic: [
    [84, 83],
    [347, 75],
    [314, 262],
    [87, 267],
  ],
  data: [
    [89, 95],
    [342, 73],
    [113, 266],
    [342, 264],
  ],
  render: [
    [88, 83],
    [344, 72],
    [318, 263],
    [89, 267],
  ],
  worker: [
    [86, 75],
    [341, 73],
    [219, 238],
    [351, 404],
    [89, 406],
  ],
};
const layoutByFirstNode = {
  person: "client",
  browser: "edge",
  api: "logic",
  repo: "data",
  service: "render",
  app: "worker",
};

function diagramLayout(topic, compact) {
  if (compact) {
    const positions = compactLayouts[layoutByFirstNode[topic.nodes[0].id]];
    if (positions && positions.length === topic.nodes.length) {
      const nodes = topic.nodes.map((node, i) => ({
        ...node,
        x: positions[i][0],
        y: positions[i][1],
      }));
      return {
        nodes,
        width: 440,
        height: Math.max(...nodes.map((node) => node.y)) + 95,
      };
    }
  }

  const stagger = [-2, -40, 22, -13, 14];
  const singleRow = topic.nodes.every(
    (node) => Math.abs(node.y - topic.nodes[0].y) < 8,
  );
  const nodes = topic.nodes.map((node, i) => ({
    ...node,
    y: node.y + (singleRow ? stagger[i % stagger.length] : 0),
  }));
  return { nodes, width: 900, height: 385 };
}

function createSvgElement(type, attributes = {}, parent) {
  const node = document.createElementNS(SVG_NS, type);
  Object.entries(attributes).forEach(([name, value]) =>
    node.setAttribute(name, String(value)),
  );
  if (parent) parent.append(node);
  return node;
}

function direction(from, to) {
  const dx = to.x - from.x,
    dy = to.y - from.y;
  const length = Math.hypot(dx, dy) || 1;
  return { x: dx / length, y: dy / length };
}

function port(station, toward) {
  const d = direction(station, toward);
  const verticalRadius = d.y > 0 ? 40 : 54;
  const trim = 1 / Math.hypot(d.x / 67, d.y / verticalRadius);
  return {
    x: Math.round(station.x + d.x * trim),
    y: Math.round(station.y + d.y * trim),
  };
}

function route(from, to, stations, compact) {
  // Route vertical links around the two Thai label lines below each station.
  if (compact && Math.abs(from.x - to.x) < 100 && Math.abs(from.y - to.y) > 105) {
    const laneX = (from.x + to.x) / 2 < 220
      ? Math.max(12, Math.min(from.x, to.x) - 81)
      : Math.min(428, Math.max(from.x, to.x) + 81);
    const firstTurn = { x: laneX, y: from.y };
    const lastTurn = { x: laneX, y: to.y };
    return [port(from, firstTurn), firstTurn, lastTurn, port(to, lastTurn)];
  }
  // Give a long return journey its own lane when its straight route crosses an intermediate station.
  const span = to.x - from.x;
  const blockers = stations.filter((node) => {
    if (node === from || node === to || Math.abs(span) < 110) return false;
    if (
      node.x <= Math.min(from.x, to.x) + 55 ||
      node.x >= Math.max(from.x, to.x) - 55
    )
      return false;
    const lineY = from.y + ((to.y - from.y) * (node.x - from.x)) / span;
    return Math.abs(node.y - lineY) < 62;
  });
  if (!blockers.length) return [port(from, to), port(to, from)];
  const laneY = Math.max(
    19,
    Math.min(from.y, to.y, ...blockers.map((node) => node.y)) - 96,
  );
  const firstTurn = { x: from.x, y: laneY };
  const lastTurn = { x: to.x, y: laneY };
  return [port(from, firstTurn), firstTurn, lastTurn, port(to, lastTurn)];
}

function segmentKey(beat) {
  return [beat.from, beat.to].sort().join("~");
}

function drawRoute(parent, points, active, color) {
  const d = points
    .map((point, i) => `${i ? "L" : "M"} ${point.x} ${point.y}`)
    .join(" ");
  const line = {
    d,
    fill: "none",
    "stroke-linejoin": "round",
    "stroke-linecap": "round",
  };
  if (active) {
    createSvgElement(
      "path",
      { ...line, stroke: color, "stroke-opacity": 0.13, "stroke-width": 7 },
      parent,
    );
  }
  const routePath = createSvgElement(
    "path",
    {
      ...line,
      stroke: active ? color : "#ADAAC8",
      "stroke-width": active ? 2.5 : 1.5,
    },
    parent,
  );
  if (active) {
    routePath.classList.add("flow-active-route");
    const tip = points.at(-1);
    const d = direction(points.at(-2), tip);
    const back = { x: tip.x - d.x * 8, y: tip.y - d.y * 8 };
    const normal = { x: -d.y * 4, y: d.x * 4 };
    createSvgElement(
      "path",
      {
        d: `M${back.x + normal.x} ${back.y + normal.y} L${tip.x} ${tip.y} L${back.x - normal.x} ${back.y - normal.y}`,
        stroke: color,
        "stroke-width": 2.5,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        fill: "none",
      },
      parent,
    );
  }
  return routePath;
}

function writeLabel(parent, text, x, y, size, color, weight) {
  const node = createSvgElement(
    "text",
    {
      x,
      y,
      fill: color,
      "font-family": "inherit",
      "font-size": size,
      "font-weight": weight,
      "text-anchor": "middle",
      "paint-order": "stroke",
      stroke: "#F8F9FF",
      "stroke-width": 5,
      "stroke-linejoin": "round",
    },
    parent,
  );
  node.textContent = text;
}

function render(container, topic, beatIndex, compact) {
  const beat = topic.beats[beatIndex];
  const layout = diagramLayout(topic, compact);
  const stations = new Map(layout.nodes.map((node) => [node.id, node]));
  const from = stations.get(beat.from),
    to = stations.get(beat.to);
  const color =
    topic.nodes[0].id === "app" || returnTags.has(beat.tag)
      ? responseColor
      : requestColor;
  const svg = createSvgElement("svg", {
    viewBox: `0 0 ${layout.width} ${layout.height}`,
    width: layout.width,
    height: layout.height,
    role: "img",
    "aria-label": `${beat.title} · ${from.label} → ${to.label}`,
  });
  svg.setAttribute(
    "style",
    "width:100%;height:auto;display:block;font-family:inherit",
  );
  svg.classList.add("flow-diagram");

  const activeKey = segmentKey(beat);
  const drawn = new Set([activeKey]);
  topic.beats.forEach((other) => {
    const key = segmentKey(other);
    if (drawn.has(key)) return;
    drawn.add(key);
    drawRoute(
      svg,
      route(stations.get(other.from), stations.get(other.to), layout.nodes, compact),
      false,
      color,
    );
  });
  const activePath = drawRoute(svg, route(from, to, layout.nodes, compact), true, color);
  const destinationPulse = createSvgElement(
    "ellipse",
    {
      cx: to.x,
      cy: to.y + 8,
      rx: 64,
      ry: 26,
      fill: "none",
      stroke: color,
      "stroke-width": 2.4,
      opacity: 0,
    },
    svg,
  );

  const highlightedArt = [];
  for (const station of layout.nodes) {
    const active = station === from || station === to;
    const node = createSvgElement("g", { "data-station": station.id }, svg);
    const art = createSvgElement(
      "g",
      {
        transform: `translate(${station.x - 64} ${station.y - 62})`,
      },
      node,
    );
    // Artwork is the fixed, locally authored geometry from the Figma project, with no input markup.
    art.innerHTML = equipment(station, active, color);
    if (active) highlightedArt.push(art);
    writeLabel(
      node,
      station.label,
      station.x,
      station.y + 60,
      compact ? 19 : 17,
      active ? color : ink,
      650,
    );
    writeLabel(
      node,
      station.sub,
      station.x,
      station.y + 83,
      compact ? 15 : 13,
      "#534F6D",
      450,
    );
  }

  const packet = createSvgElement(
    "g",
    { class: "flow-packet", "aria-hidden": "true" },
    svg,
  );
  const halo = createSvgElement(
    "circle",
    { r: 11, fill: color, "fill-opacity": 0.14 },
    packet,
  );
  const reply = color === responseColor;
  const shape = reply
    ? "M-7-7H6Q10-7 10-3V3Q10 7 6 7H-2L-8 11V7Q-10 6-10 3V-3Q-10-7-7-7Z"
    : "M-9-7H9Q11-7 11-5V5Q11 7 9 7H-9Q-11 7-11 5V-5Q-11-7-9-7Z";
  createSvgElement("path", {
    d: shape, fill: reply ? "#B8FA88" : "#FF91DA", stroke: color, "stroke-width": 2,
  }, packet);
  createSvgElement("path", {
    d: reply ? "M-5 0l3 3 6-6" : "M-9-5L0 1l9-6", fill: "none", stroke: color,
    "stroke-width": 1.7, "stroke-linejoin": "round", "stroke-linecap": "round",
  }, packet);
  container.replaceChildren(svg);
  const length = activePath.getTotalLength();

  return function update(progress) {
    const travel = Math.max(0, Math.min(1, (progress - 0.1) / 0.64));
    const point = activePath.getPointAtLength(length * travel);
    const arrival = Math.max(0, Math.min(1, (progress - 0.74) / 0.2));
    const wave = Math.sin(Math.PI * arrival);
    const introduction = Math.min(1, progress / 0.06);
    highlightedArt.forEach((node) =>
      node.setAttribute("opacity", (0.62 + 0.38 * introduction).toFixed(3)),
    );
    packet.setAttribute(
      "transform",
      `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)})`,
    );
    halo.setAttribute("r", String(11 + 6 * wave));
    destinationPulse.setAttribute("opacity", (0.67 * wave).toFixed(3));
    destinationPulse.setAttribute("rx", String(62 + 8 * arrival));
    destinationPulse.setAttribute("ry", String(27 + 5 * arrival));
  };
}

const mounted = new WeakMap();

export function drawDiagram(container, topic, beatIndex) {
  mounted.get(container)?.destroy();
  let progress = 0;
  let compact = container.getBoundingClientRect().width < 525;
  let paint = render(container, topic, beatIndex, compact);
  paint(progress);

  const observer = new ResizeObserver((entries) => {
    const narrow = entries[0].contentRect.width < 525;
    if (narrow !== compact) {
      compact = narrow;
      paint = render(container, topic, beatIndex, compact);
      paint(progress);
    }
  });
  observer.observe(container);

  const controls = {
    update(value) {
      progress = Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
      paint(progress);
    },
    destroy() {
      observer.disconnect();
      if (mounted.get(container) === controls) mounted.delete(container);
    },
  };
  mounted.set(container, controls);
  return controls;
}
