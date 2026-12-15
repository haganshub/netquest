// Each landscape uses a stable seed so the same sky follows the player.
function paint(canvas, d, boss = false) {
  const ctx = canvas.getContext("2d"),
    w = (canvas.width = 320),
    h = (canvas.height = 130);
  let seed = 147 + d * 87;
  const rand = (n) =>
    Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * n);
  const color = colors[d],
    ink = "#070e1b",
    dark = "#101523";
  function rect(x, y, a, b, c) {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), a, b);
  }
  function disk(x, y, r, c) {
    for (let i = -r; i <= r; i++) {
      let z = Math.floor(Math.sqrt(r * r - i * i));
      rect(x - z, y + i, 2 * z + 1, 1, c);
    }
  }
  let sky = ctx.createLinearGradient(0, 0, 0, 116);
  sky.addColorStop(0, ink);
  sky.addColorStop(0.48, color + "70");
  sky.addColorStop(0.81, color);
  sky.addColorStop(1, ink);
  rect(0, 0, w, h, sky);
  for (let i = 0; i < 150; i++) rect(rand(w), rand(78), 1, 1, "#ffffff99");
  let sun = [213, 110, 200, 164, 112, 160][d];
  for (let r = 40; r >= 28; r -= 4) disk(sun, 46, r, color + "12");
  disk(sun, 46, 25, color);
  disk(sun, 46, 23, "#ffffff66");
  for (let i = 0; i < 34; i++)
    rect(rand(w), rand(60) + 26, rand(75) + 8, rand(3) + 1, "#16223732");
  for (let j = 0; j < 3; j++) {
    let y = 55 + j * 13;
    for (let x = 0; x < w; x++) {
      y = Math.min(94 + j * 8, Math.max(41 + j * 16, y + rand(5) - 2));
      let m = y + Math.round(7 * Math.sin(x / 10 + j) + 9 * Math.sin(x / 24));
      rect(x, m, 1, 130, ink + ["44", "77", "aa"][j]);
    }
  }
  function tower(x, y, b, style) {
    rect(x - b, y, 2 * b, 110 - y, dark);
    rect(x, y, b, 110 - y, ink);
    rect(x - b, y, 2 * b, 2, color + "99");
    if (style === 0)
      for (let k = 0; k <= b * 2; k++)
        rect(
          x - Math.floor(k / 2),
          y - 2 * b + k,
          1 + 2 * Math.floor(k / 2),
          1,
          ink,
        );
    if (style === 1)
      for (let k = -b; k < b; k += 5) rect(x + k, y - 4, 3, 5, ink);
    if (style === 2) {
      rect(x - 1, y - 19, 2, 19, ink);
      rect(x - 1, y - 20, 2, 2, color);
      rect(x - b - 2, y + 4, b * 2 + 4, 4, ink);
    }
    for (let a = y + 10; a < 95; a += 8)
      for (let i = x - b + 3; i < x + b - 1; i += 5)
        if (rand(3)) rect(i, a, 2, rand(4) + 1, color);
  }
  function beam(x, y, X, Y, width, c) {
    let len = Math.max(Math.abs(X - x), Math.abs(Y - y));
    for (let i = 0; i <= len; i++)
      rect(x + ((X - x) * i) / len, y + ((Y - y) * i) / len, width, width, c);
  }
  if (d === 0) {
    for (let i = 0; i < 14; i++)
      tower(87 + rand(145), 64 + rand(32), 4 + rand(7), 0);
    for (let j = -2; j <= 2; j++)
      tower(160 + j * 18, 34 + Math.abs(j) * 13 + rand(9), j ? 8 : 13, 0);
  } else if (d === 1) {
    // Foundry, lava falls and suspended chains
    for (let i = 0; i < 10; i++) {
      let x = 25 + i * 30,
        y = 40 + rand(40);
      for (let k = 0; k < 6; k++)
        disk(x + k * 4, y - k * 5, 5 + k, "#16142166");
      rect(x - 6, y, 12, 110 - y, ink);
      rect(x - 8, y, 16, 3, ink);
      rect(x - 5, y + 5, 2, 85, color + "66");
    }
    for (let j = 0; j < 3; j++) {
      let x = 88 + 72 * j;
      for (let i = 0; i < 60; i++)
        rect(
          x + i,
          48 + Math.floor(Math.sin((i / 60) * Math.PI) * 21),
          3,
          3,
          ink,
        );
      tower(x, 44, 14, 1);
      rect(x - 8, 65, 16, 42, "#bb4324");
      rect(x - 5, 66, 8, 42, color);
    }
    for (let x of [37, 270])
      for (let y = -4; y < 70; y += 9) {
        rect(x, y, 6, 9, ink);
        rect(x + 2, y + 1, 2, 5, "#624039");
        rect(x + 2, y + 6, 2, 7, ink);
      }
  } else if (d === 2) {
    // Orbital observatory
    for (let i = 0; i < 360; i++) {
      let t = (i * Math.PI) / 180;
      rect(
        200 + Math.cos(t) * 49,
        46 + Math.sin(t) * 8 - Math.cos(t) * 13,
        2,
        1,
        color,
      );
    }
    for (let j = -3; j <= 3; j++) {
      let x = 160 + j * 28,
        y = 49 + Math.abs(j) * 10;
      rect(x - 10, y, 20, 106 - y, ink);
      disk(x, y, j ? 10 : 20, ink);
      rect(x - 10, y, 20, 2, color);
      rect(x, y + 3, 2, 24, color);
      if (!j) {
        beam(165, 41, 190, 20, 6, ink);
        beam(185, 19, 191, 25, 3, color);
      }
    }
    for (let x of [62, 258]) {
      disk(x, 54, 9, ink);
      disk(x, 54, 6, color);
      disk(x, 54, 4, dark);
      rect(x, 64, 1, 41, color);
    }
  } else if (d === 3) {
    // Layered fortress roofs
    for (let j = -1; j <= 1; j++) {
      let x = 160 + 54 * j;
      for (let k = 0; k < (j ? 2 : 4); k++) {
        let y = 28 + Math.abs(j) * 35 + k * 16,
          b = 16 + k * 4;
        rect(x - b + 7, y, b * 2 - 14, 99 - y, ink);
        for (let a = -b; a <= b; a++) {
          let v = Math.abs(a) / b;
          rect(x + a, y + Math.round(11 * v - 6 * v ** 5), 1, 5, ink);
        }
        rect(x - b + 8, y + 11, b * 2 - 16, 2, color);
      }
    }
    for (let x of [86, 234]) {
      rect(x - 3, 51, 6, 50, ink);
      rect(x - 12, 49, 24, 5, ink);
      rect(x - 9, 59, 18, 2, ink);
      rect(x + 5, 53, 4, 5, color);
    }
  } else if (d === 4) {
    // Broken pylons and fractured spans
    for (let x of [55, 88, 138, 205, 256]) {
      let y = 30 + rand(38);
      beam(x, y, x - 15, 106, 5, ink);
      beam(x, y, x + 15, 106, 5, ink);
      for (let k = 0; k < 4; k++) {
        rect(x - 19, y + k * 11, 38, 3, ink);
        beam(x - 9, y + k * 11, x + 8, y + k * 11 + 10, 2, ink);
      }
      for (let j = 0; j < 38; j++)
        rect(x + j, y + 8 + Math.round((j * j) / 32), 2, 2, ink);
    }
    for (let j = 0; j < 60; j++)
      rect(rand(320), rand(85), rand(12) + 2, 1, color + "88");
    beam(199, 0, 175, 27, 2, "#ffeaff");
    beam(175, 27, 189, 23, 2, "#ffeaff");
    beam(189, 23, 158, 58, 2, "#ffeaff");
  } else {
    disk(160, 46, 24, ink);
    disk(160, 46, 21, "#151222");
    for (let i = 0; i < 8; i++) {
      let x = 53 + i * 29,
        y = 35 + rand(43);
      for (let j = -16; j <= 16; j++) {
        let b = Math.floor(7 - Math.abs(j) * 0.43);
        rect(x - b, y + j, b * 2 + 1, 1, ink);
      }
      rect(x, y - 8, 1, 17, color);
      rect(x, y + 19, 1, 31, color + "77");
    }
    for (let i = 0; i < 30; i++) rect(rand(w), rand(93), 3, 3, ink);
  }
  if (d === 1 || d === 4)
    for (let i = 0; i < 54; i++)
      rect(80 + rand(150), rand(90), 1, 2, color + "99");
  for (let i = 0; i < 32; i++)
    rect(80 + rand(160), 92 + rand(14), rand(40) + 8, 16, ink);
  disk(160, 89, 14, ink);
  disk(160, 89, 10, color);
  rect(150, 89, 21, 16, color);
  disk(160, 89, 8, dark);
  rect(152, 89, 17, 16, dark);
  for (let y = 103; y < h; y++) {
    let b = 10 + Math.floor((y - 103) * 1.8);
    rect(0, y, w, 1, ink);
    rect(160 - b, y, b * 2, 1, color + (y % 4 ? "44" : "ac"));
    rect(160 - b + rand(b), y, rand(b), 1, ink + "88");
  }
  for (let side of [0, 1])
    for (let x = 0; x < 126; x += 3) {
      let a = side ? 319 - x : x,
        y = 73 + Math.floor(x * 0.44) + rand(7);
      rect(a, y, 4, 70, ink);
      if (!rand(3)) {
        let b = rand(28) + 7;
        for (let j = 0; j < b; j++) {
          let r = Math.floor(j / 5) + rand(2);
          rect(a - r, y - b + j, r * 2 + 1, 1, ink);
        }
      }
      if (rand(2)) rect(a, y + rand(10), 2, 1, color);
    }
  if (boss) {
    rect(0, 0, w, h, "#05091c66");
    portrait(canvas, d, true, 160);
  }
}
// Draw the same sprite for both states. Unknown bosses keep their outline and eyes.
function portrait(canvas, d, seen, center = 230) {
  const ctx = canvas.getContext("2d"),
    accent = colors[d];
  const shade = [
    "#060b16",
    "#111529",
    "#212941",
    "#415072",
    "#899bc3",
    accent,
    accent + "77",
    "#f8ffff",
  ];
  const eye = "#fff7d4";
  function dot(x, y, w, h, k) {
    ctx.fillStyle = k === 8 ? eye : seen ? shade[k] : "#080b14";
    ctx.fillRect(Math.round(center + x), Math.round(y), w, h);
  }
  function poly(pts, k) {
    // Integer scan lines keep the edges crisp on small displays.
    for (let y = 0; y < 130; y++) {
      let xs = [];
      for (let j = 0; j < pts.length; j += 2) {
        let x1 = pts[j],
          y1 = pts[j + 1],
          x2 = pts[(j + 2) % pts.length],
          y2 = pts[(j + 3) % pts.length];
        if (y1 > y != y2 > y)
          xs.push(Math.round(x1 + ((y - y1) * (x2 - x1)) / (y2 - y1)));
      }
      xs.sort((a, b) => a - b);
      for (let i = 0; i < xs.length; i += 2)
        dot(xs[i], y, xs[i + 1] - xs[i] + 1, 1, k);
    }
  }
  function twin(p, k) {
    poly(p, k);
    poly(
      p.map((a, i) => (i % 2 ? a : -a)),
      k,
    );
  }
  function gem(x, y, r, k) {
    poly([x, y - r, x + r, y, x, y + r, x - r, y], k);
  }
  function ring(x, y, r, b, k) {
    for (let i = 0; i < 360; i++) {
      let t = (Math.PI * i) / 180;
      dot(x + Math.cos(t) * r, y + Math.sin(t) * r, b, b, k);
    }
  }
  if (d === 0) {
    // A hood woven from layers of broken frames.
    twin([0, 14, 20, 21, 37, 48, 33, 70, 59, 88, 84, 130, 0, 130], 1);
    twin([0, 15, 20, 21, 34, 44, 36, 60, 21, 39, 0, 30], 3);
    twin([0, 18, 18, 24, 26, 37, 0, 26], 4);
    twin([0, 32, 22, 43, 29, 66, 19, 86, 0, 96], 0);
    twin([0, 31, 22, 42, 28, 60, 17, 48, 0, 40], 5);
    twin([4, 62, 22, 55, 18, 64, 7, 66], 8);
    twin([0, 88, 48, 62, 38, 85, 2, 105], 3);
    twin([0, 95, 47, 67, 40, 74, 0, 99], 5);
    twin([15, 106, 54, 78, 74, 96, 43, 93], 2);
    twin([22, 110, 63, 95, 90, 129, 70, 130], 3);
    for (let j = 0; j < 4; j++) gem(0, 72 + 5 * j, 1, 5);
    gem(0, 111, 10, 5);
    gem(0, 111, 6, 0);
  } else if (d === 1) {
    // Twin exhaust horns, piston shoulders, furnace jaw.
    twin([15, 44, 41, 35, 59, 7, 55, 43, 36, 62, 15, 62], 2);
    twin([22, 48, 47, 36, 58, 14, 49, 43, 24, 54], 5);
    twin([0, 26, 21, 28, 34, 51, 27, 82, 0, 99], 3);
    twin([0, 34, 24, 37, 32, 56, 0, 63], 1);
    twin([4, 53, 24, 50, 19, 57, 7, 59], 8);
    twin([1, 30, 10, 30, 6, 49, 1, 52], 4);
    twin([0, 69, 22, 64, 17, 84, 0, 92], 0);
    for (let i = -3; i <= 3; i++)
      dot(i * 5 - 1, 71, 3, 16 - Math.abs(i) * 3, 5);
    twin([27, 83, 51, 59, 70, 65, 87, 120, 43, 130, 0, 130, 0, 100], 2);
    twin([29, 86, 53, 63, 71, 71, 62, 81, 50, 77], 4);
    for (let j = 0; j < 3; j++)
      twin(
        [34, 94 + j * 10, 68, 83 + j * 10, 72, 88 + j * 10, 38, 98 + j * 10],
        5,
      );
    gem(0, 114, 14, 5);
    gem(0, 114, 8, 7);
  } else if (d === 2) {
    // A clockwork eye, surrounded by floating hands.
    ring(0, 64, 47, 5, 2);
    ring(0, 64, 44, 2, 5);
    for (let j = 0; j < 12; j++) {
      let t = (j * Math.PI) / 6;
      gem(Math.cos(t) * 52, 64 + Math.sin(t) * 52, 5, 4);
    }
    gem(0, 64, 39, 3);
    gem(0, 64, 33, 0);
    twin([0, 44, 30, 63, 0, 80], 5);
    ring(0, 62, 11, 5, 1);
    gem(0, 63, 6, 8);
    twin([0, 103, 31, 85, 69, 73, 37, 109, 53, 130, 0, 130], 1);
    twin([4, 110, 29, 97, 13, 128], 4);
    gem(0, 110, 7, 5);
  } else if (d === 3) {
    // Guardian mask, split crest and curved tusks.
    twin([0, 35, 20, 30, 32, 49, 30, 86, 9, 99, 0, 102], 2);
    twin([7, 45, 36, 31, 55, 9, 50, 38, 25, 56], 3);
    twin([14, 45, 40, 32, 53, 15, 41, 39], 5);
    twin([0, 53, 32, 47, 24, 69, 12, 78, 0, 68], 0);
    twin([3, 61, 24, 56, 18, 64, 8, 67], 8);
    twin([0, 15, 11, 32, 0, 61], 4);
    gem(0, 36, 6, 5);
    twin([5, 91, 18, 84, 27, 69, 25, 88, 11, 98], 7);
    twin([0, 100, 43, 74, 79, 100, 92, 130, 0, 130], 2);
    for (let i = 0; i < 3; i++)
      twin(
        [14, 102 + i * 12, 44, 82 + i * 12, 70, 97 + i * 12, 43, 91 + i * 12],
        5,
      );
  } else if (d === 4) {
    // Asymmetric, fragmented receiver.
    poly([-25, 23, 16, 14, 37, 46, 25, 85, 0, 97, -31, 69], 2);
    poly([-24, 23, 8, 18, -4, 49, -32, 65], 4);
    poly([16, 15, 5, 47, 24, 51, 37, 39], 3);
    poly([-26, 49, 31, 38, 27, 65, -10, 79], 0);
    poly([-15, 57, 13, 51, 5, 61, -11, 63], 8);
    poly([-30, 86, -10, 101, 38, 73, 80, 125, -65, 130], 1);
    for (let i = 0; i < 18; i++) {
      let x = (i % 2 ? 1 : -1) * (31 + ((i * 7) % 29)),
        y = 15 + ((i * 17) % 100);
      dot(x, y, 5 + (i % 11), 3 + (i % 4), i % 3 ? 2 : 5);
    }
    for (let i = 0; i < 6; i++) dot(-26 + i * 6, 90 + i * 7, 26, 2, 5);
  } else {
    // The Null King. A collapsed routing core inside a rib cage of gold.
    for (let j = 0; j < 14; j++) {
      let t = (Math.PI * j) / 7,
        x = 55 * Math.cos(t),
        y = 61 + 55 * Math.sin(t);
      gem(x, y, j % 2 ? 4 : 7, 1);
      gem(x, y, j % 2 ? 2 : 4, 5);
    }
    ring(0, 60, 49, 3, 0);
    ring(0, 60, 48, 1, 7);
    // Two sets of blade wings rise behind the crown.
    twin(
      [
        25, 84, 43, 45, 66, 34, 110, 2, 89, 40, 61, 66, 102, 47, 70, 84, 102,
        77, 66, 113, 22, 123,
      ],
      0,
    );
    twin([34, 78, 53, 48, 82, 29, 105, 8, 80, 44], 3);
    twin([42, 75, 63, 48, 87, 31, 77, 45], 5);
    twin([53, 84, 94, 54, 77, 76], 4);
    twin([54, 90, 93, 81, 67, 98], 5);
    twin([24, 54, 44, 22, 40, 48, 27, 66], 0);
    twin([27, 49, 41, 29, 35, 49], 5);
    // Five crown points, set against an eclipsed sun.
    twin([0, 1, 11, 31, 29, 9, 24, 41, 33, 58, 19, 77, 8, 85, 0, 83], 0);
    twin([0, 3, 9, 33, 25, 16, 21, 39, 0, 54], 5);
    twin([0, 8, 5, 37, 0, 45], 7);
    twin([4, 50, 23, 39, 29, 56, 19, 51], 3);
    twin([2, 56, 26, 51, 15, 60, 6, 62], 5);
    twin([4, 56, 22, 53, 12, 58], 8);
    twin([19, 64, 25, 59, 19, 77, 7, 85, 12, 72], 4);
    for (let i = -2; i <= 2; i++)
      dot(i * 4 - 1, 69 + Math.abs(i), 2, 13 - Math.abs(i) * 2, 5);
    gem(0, 40, 8, 0);
    gem(0, 40, 5, 5);
    gem(0, 40, 2, 7);
    twin([0, 89, 40, 63, 72, 73, 99, 130, 0, 130], 1);
    for (let j = 0; j < 3; j++) {
      twin(
        [6, 96 + j * 13, 46, 68 + j * 13, 61, 80 + j * 13, 40, 76 + j * 13],
        5,
      );
      twin([22, 92 + j * 13, 50, 76 + j * 13, 41, 89 + j * 13], 3);
    }
    ring(0, 112, 22, 4, 5);
    ring(0, 112, 17, 4, 0);
    gem(0, 114, 15, 0);
    gem(0, 114, 9, 5);
    gem(0, 114, 6, 0);
    gem(0, 114, 3, 7);
    // A hand reaches for the eclipse.
    poly(
      [
        -52, 130, -74, 111, -107, 107, -128, 85, -123, 70, -116, 90, -98, 94,
        -83, 76, -70, 81, -76, 98, -46, 108,
      ],
      0,
    );
    poly([-102, 101, -86, 90, -73, 108, -86, 113], 3);
    for (let j = 0; j < 3; j++) {
      let x = -122 + j * 13,
        y = 67 - j * 6;
      poly(
        [x + 10, y + 39, x, y + 12, x + 10, y, x + 6, y + 14, x + 17, y + 31],
        0,
      );
      poly([x + 4, y + 11, x + 10, y, x + 6, y + 15, x + 12, y + 27], 5);
    }
    ring(-91, 67, 14, 3, 5);
    ring(-91, 67, 11, 3, 0);
    gem(-90, 68, 11, 0);
    gem(-90, 68, 5, 8);
  }
}
function revealArt(card, d, seen) {
  let canvas = card.querySelector(".reveal canvas");
  canvas.width = 320;
  canvas.height = 130;
  let ctx = canvas.getContext("2d");
  ctx.fillStyle = colors[d];
  ctx.fillRect(0, 0, 320, 130);
  ctx.fillStyle = "#0b163344";
  for (let i = 0; i < 50; i++)
    ctx.fillRect(
      110 + ((i * 29) % 210),
      (i * 17) % 130,
      10 + (i % 45),
      (i % 4) + 1,
    );
  let sprite = card.querySelector(".sprite");
  sprite.width = 320;
  sprite.height = 130;
  portrait(card.querySelector(".sprite"), d, seen, 213);
}

// Each elite has its own silhouette and leaves the boss portrait hidden.
function paintElite(canvas, d) {
  const c = canvas.getContext("2d"),
    ink = "#080f1e",
    accent = colors[d];
  c.fillStyle = "#06091877";
  c.fillRect(0, 0, 320, 130);
  const sprites = [
    [
      "  A     A  ",
      "  AA   AA  ",
      " BCCBBBCCB ",
      "BCDBBBBB D ",
      " BCBBBAAB  ",
      "  BBBABBB C",
      " C BBBBB   ",
      "   CAAAC   ",
      "    BCB    ",
      "     A     ",
    ],
    [
      "B         B",
      "CC   W   CC",
      " BC  A  CB ",
      "  BBBBBBB  ",
      " BCCDDDCCB ",
      "BBBAAAAABBB",
      " CBBBBBBBC ",
      "  CBBABBC  ",
      "  BCBCBCB  ",
      "  A  C  A  ",
    ],
    [
      " AAAAAAA ",
      "  CWWW C ",
      "  BAAA B ",
      "   CAC   ",
      "    W    ",
      "   CBC   ",
      "  BBABB  ",
      "  CAAAC  ",
      " AAAAAAA ",
    ],
    [
      "    CWC    ",
      "  CCCA CCC ",
      " ABBCACBBA ",
      " ABCBBB CBA",
      " ABBAWABBA ",
      "  CBBA BBC ",
      "   CBABC   ",
      "    CAC    ",
      "     A     ",
    ],
    [
      " CC   A    ",
      "  BCC BBA  ",
      "  CCCBBBB  ",
      " BBBAAWBBB ",
      "C AABBB C  ",
      "   BCB BBA ",
      "  CBBCB    ",
      "  C  BB C  ",
      " A   C     ",
    ],
  ];
  const sprite = sprites[d];
  const fill = { A: accent, W: "#ffffff", B: ink, C: "#485775", D: "#8194b4" };
  for (let i = 0; i < 20; i++) {
    const angle = (i * Math.PI) / 10;
    c.fillStyle = i % 5 === 0 ? "#fff" : accent;
    c.fillRect(
      Math.round(159 + Math.sin(angle) * 41),
      Math.round(61 + Math.cos(angle) * 36),
      2,
      2,
    );
  }
  for (const outline of [true, false])
    sprite.forEach((row, y) =>
      [...row].forEach((v, x) => {
        if (!fill[v]) return;
        const pad = outline ? 2 : 0;
        c.fillStyle = outline ? ink : fill[v];
        c.fillRect(
          160 + 5 * x - row.length * 2.5 - pad,
          62 + y * 5 - sprite.length * 2.5 - pad,
          5 + pad * 2,
          5 + pad * 2,
        );
      }),
    );
}
