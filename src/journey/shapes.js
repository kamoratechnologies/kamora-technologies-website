/* Everything the blocks can build. Each shape is a list of blocks on a grid of 48 x 48: [x, y, colour, z, depth]. */
const NAVY = "#0c2f5c", GOLD = "#e0a033", WHITE = "#eef2f6", STEEL = "#93a8bd", BLUE = "#2b64a8";
const SIZE = 48;

function sheet() {
  const cells = new Map();
  const put = (x, y, c, z = 0, d = 1) => {
    if (x >= 0 && y >= 0 && x < SIZE && y < SIZE) cells.set(`${x},${y},${z >= 6 ? z : 0}`, [x, y, c, z, d]);
  };
  const rect = (x, y, w, h, c, z, d) => {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, c, z, d);
  };
  /* The cut corners come from the logo. */
  const plate = (x, y, w, h, c, z, d, cut = 2) => {
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) if (i + j >= cut && w - 1 - i + (h - 1 - j) >= cut) put(x + i, y + j, c, z, d);
  };
  return { put, rect, plate, list: () => [...cells.values()] };
}

/** The star of the logo, read from the picture itself. */
export function star(image) {
  const c = document.createElement("canvas");
  c.width = c.height = SIZE;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.imageSmoothingQuality = "high";
  g.drawImage(image, 0, 0, SIZE, SIZE);
  const d = g.getImageData(0, 0, SIZE, SIZE).data, s = sheet();
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++) {
      const i = (y * SIZE + x) * 4;
      if (d[i + 3] < 128) continue;
      const gold = d[i] > d[i + 2] + 18;
      s.put(x, y, gold ? GOLD : NAVY, 0, gold ? 2.2 : 4);
    }
  return { blocks: s.list(), turn: [-0.14, -0.36, 0] };
}

function web() {
  const s = sheet();
  s.plate(2, 7, 44, 34, WHITE, 0, 1);
  s.plate(2, 7, 44, 5, NAVY, 0, 2.2);
  for (const x of [5, 8, 11]) s.put(x, 9, GOLD, 0, 3);
  s.rect(6, 16, 17, 3, NAVY, 0, 2);
  s.rect(6, 20, 12, 3, NAVY, 0, 2);
  s.rect(6, 25, 15, 1, STEEL, 0, 1.5);
  s.rect(6, 27, 13, 1, STEEL, 0, 1.5);
  s.rect(6, 31, 11, 4, GOLD, 0, 3.4);
  s.rect(27, 16, 15, 20, STEEL, 0, 1.3);
  s.rect(29, 24, 4, 12, NAVY, 0, 5);
  s.rect(34, 19, 4, 17, BLUE, 0, 7.5);
  s.rect(39, 28, 3, 8, GOLD, 0, 4);
  return { blocks: s.list(), turn: [-0.14, -0.5, 0.02] };
}

function mobile() {
  const s = sheet();
  s.plate(12, 1, 24, 46, NAVY, 0, 3, 3);
  s.rect(14, 5, 20, 38, WHITE, 0, 2.2);
  s.rect(21, 3, 6, 1, STEEL, 0, 3.4);
  s.rect(16, 8, 10, 1, STEEL, 0, 2.8);
  s.rect(16, 11, 15, 3, NAVY, 0, 3.2);
  s.rect(16, 18, 16, 8, GOLD, 0, 3.6);
  for (const [x, y] of [[20, 22], [21, 23], [22, 24], [23, 23], [24, 22], [25, 21], [26, 20], [27, 19]]) s.rect(x, y, 1, 1, NAVY, 0, 4.8);
  s.rect(16, 30, 7, 4, STEEL, 0, 3);
  s.rect(25, 30, 7, 4, STEEL, 0, 3);
  s.rect(20, 40, 8, 1, NAVY, 0, 3);
  return { blocks: s.list(), turn: [-0.12, -0.62, 0.05] };
}

function crm() {
  const s = sheet();
  [[1, 3], [17, 2], [33, 1]].forEach(([x, cards], k) => {
    s.plate(x, 4, 14, 40, STEEL, 0, 1);
    s.rect(x + 2, 7, 7, 2, NAVY, 0, 2);
    for (let i = 0; i < cards; i++) {
      const y = 12 + i * 10, c = k === 2 ? GOLD : WHITE;
      s.rect(x + 1, y, 12, 8, c, 0, 2.6 + k * 1.6);
      s.rect(x + 1, y, 1, 8, k === 2 ? NAVY : BLUE, 0, 3.2 + k * 1.6);
      s.rect(x + 4, y + 2, 7, 1, NAVY, 0, 3.4 + k * 1.6);
      s.rect(x + 4, y + 5, 4, 1, k === 2 ? NAVY : STEEL, 0, 3.2 + k * 1.6);
    }
  });
  return { blocks: s.list(), turn: [-0.18, -0.48, 0.02] };
}

/* Three floors, one above the other, joined by gold columns. */
function erp() {
  const blocks = [];
  [[-13, NAVY], [0.01, WHITE], [13, BLUE]].forEach(([z, c]) => {
    for (let y = 0; y < 22; y++)
      for (let x = 0; x < 22; x++) {
        if (x + y < 2 || 42 - x - y < 2) continue;
        const post = (x === 3 || x === 18) && (y === 3 || y === 18), cell = x > 6 && x < 15 && y > 6 && y < 15;
        blocks.push([13 + x, 13 + y, post ? GOLD : cell && (x + y) % 5 === 0 ? GOLD : c, z, post ? (z > 5 ? 4 : 13) : cell ? 2.4 : 1.2]);
      }
  });
  return { blocks, turn: [-0.98, 0, 0.72] };
}

/* Two parts that fit exactly. */
function custom() {
  const s = sheet(), knob = (x, y) => (x - 24.5) ** 2 + (y - 23.5) ** 2 < 25;
  for (let y = 9; y < 39; y++)
    for (let x = 2; x < 46; x++) {
      const left = x < 23 || knob(x, y);
      if (left) s.put(x, y, NAVY, 0, 3);
      else if (x > 23) s.put(x, y, GOLD, 0, 4.6);
    }
  return { blocks: s.list(), turn: [-0.2, -0.45, 0.04] };
}

function chat() {
  const s = sheet();
  s.plate(14, 3, 32, 15, GOLD, 0, 3);
  for (let i = 0; i < 5; i++) s.rect(38, 18 + i, 5 - i, 1, GOLD, 0, 3);
  s.rect(18, 8, 22, 2, NAVY, 0, 4);
  s.rect(18, 12, 14, 2, NAVY, 0, 4);
  s.plate(2, 25, 36, 17, WHITE, 0, 3);
  for (let i = 0; i < 5; i++) s.rect(6, 42 + i, 5 - i, 1, WHITE, 0, 3);
  for (const x of [10, 18, 26]) s.rect(x, 31, 4, 4, BLUE, 0, 5.5);
  return { blocks: s.list(), turn: [-0.14, -0.46, -0.03] };
}

/* Three steps, then the approval. */
function agents() {
  const s = sheet();
  s.rect(9, 6, 2, 34, GOLD, 0, 1);
  [2, 13, 24].forEach((y, i) => {
    s.rect(6, y, 8, 8, BLUE, 0, 3 + i);
    s.rect(9, y + 3, 2, 2, WHITE, 0, 4.4 + i);
    s.rect(18, y + 1, 26, 6, WHITE, 0, 1.6);
    s.rect(20, y + 3, 14 + ((i * 5) % 8), 2, NAVY, 0, 2.6);
  });
  s.plate(4, 35, 41, 12, GOLD, 0, 6);
  for (let i = 0; i < 4; i++) s.rect(18 + i, 40 + i, 2, 2, NAVY, 0, 7.6);
  for (let i = 0; i < 7; i++) s.rect(22 + i, 43 - i, 2, 2, NAVY, 0, 7.6);
  return { blocks: s.list(), turn: [-0.16, -0.5, 0.02] };
}

/* A page with one line found by the magnifier. */
function documents() {
  const s = sheet();
  for (let y = 2; y < 46; y++) for (let x = 5; x < 37; x++) if (x - 5 - (y - 2) < 24) s.put(x, y, WHITE, 0, 1.4);
  for (let i = 0; i < 8; i++) s.rect(29, 2 + i, i + 1, 1, STEEL, 0, 2.4);
  s.rect(9, 8, 14, 2, NAVY, 0, 2.4);
  for (const y of [14, 18, 28, 32, 36, 40]) s.rect(9, y, y % 3 ? 23 : 18, 1, STEEL, 0, 2);
  s.rect(9, 22, 22, 3, GOLD, 0, 3.4);
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++) {
      const r = Math.hypot(x - 30, y - 23);
      if (r > 9 && r < 11.6) s.put(x, y, BLUE, 8, 2.4);
    }
  for (let i = 0; i < 9; i++) s.rect(37 + i, 31 + i, 3, 3, BLUE, 8, 2.4);
  return { blocks: s.list(), turn: [-0.14, -0.52, 0.02] };
}

export const SHAPES = { web, mobile, crm, erp, custom, chat, agents, documents };
export { SIZE };
