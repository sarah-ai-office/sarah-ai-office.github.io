'use strict';
/* 사무실과 캐릭터 도트 그림 (모두 직접 그린 그림이에요) */
const Scene = (() => {
  const r = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const INK = '#25211f';

  // 캐릭터 한 명: 24x26 칸
  function figure(id, mood) {
    const eyes = c => mood === 'done'
      ? r(7, 11, 3, 1, c) + r(14, 11, 3, 1, c)
      : r(8, 10, 2, 3, c) + r(14, 10, 2, 3, c);
    const mouth = c => mood === 'busy' ? r(10, 15, 4, 1, c) + r(19, 6, 2, 3, '#69b7ea') : r(11, 15, 2, 1, c);
    const feet = c => r(7, 23, 4, 2, c) + r(13, 23, 4, 2, c);
    if (id === 'claude') return feet('#8b3f22')            // 주황 고양이
      + r(4, 2, 4, 5, INK) + r(16, 2, 4, 5, INK) + r(5, 3, 2, 4, '#ef9a6c') + r(17, 3, 2, 4, '#ef9a6c')
      + r(3, 5, 18, 14, INK) + r(4, 6, 16, 12, '#e07b4a') + r(6, 18, 12, 6, INK) + r(7, 18, 10, 5, '#e07b4a')
      + r(9, 19, 6, 4, '#f8d9c3') + r(8, 13, 8, 4, '#f8d9c3') + eyes(INK) + mouth(INK);
    if (id === 'openai') return feet('#3a4b47')            // 초록 로봇
      + r(11, 0, 2, 4, INK) + r(10, 0, 4, 2, '#ffcf4d')
      + r(3, 4, 18, 14, INK) + r(4, 5, 16, 12, '#3fa287') + r(6, 8, 12, 8, '#d9f5ec') + r(1, 9, 2, 5, INK) + r(21, 9, 2, 5, INK)
      + r(6, 18, 12, 6, INK) + r(7, 18, 10, 5, '#2f7d68') + r(10, 19, 4, 2, '#ffcf4d') + eyes(INK) + mouth(INK);
    if (id === 'gemini') return feet('#27459b')            // 파란 별
      + r(10, 0, 4, 4, INK) + r(11, 1, 2, 4, '#6f9bff') + r(7, 4, 10, 3, INK) + r(8, 5, 8, 3, '#6f9bff')
      + r(1, 8, 22, 8, INK) + r(2, 9, 20, 6, '#6f9bff') + r(4, 7, 16, 13, INK) + r(5, 8, 14, 11, '#6f9bff')
      + r(7, 20, 10, 4, INK) + r(8, 19, 8, 4, '#4c74dd') + eyes(INK) + mouth(INK);
    if (id === 'muse') return feet('#6b3fa0')              // 보라 물방울
      + r(9, 1, 6, 4, INK) + r(10, 2, 4, 4, '#c79bf2') + r(5, 5, 14, 4, INK) + r(6, 6, 12, 4, '#c79bf2')
      + r(2, 8, 20, 15, INK) + r(3, 9, 18, 13, '#b57fe8') + r(5, 15, 3, 2, '#f7a8c9') + r(16, 15, 3, 2, '#f7a8c9') + eyes(INK) + mouth(INK);
    if (id === 'pickle') return feet('#2f5a1f')            // 초록 오이
      + r(10, 0, 4, 3, '#2f7639') + r(6, 2, 12, 22, INK) + r(7, 3, 10, 20, '#7fb93f')
      + r(8, 5, 2, 2, '#a9d86b') + r(14, 7, 2, 1, '#5d9430') + r(8, 18, 2, 2, '#5d9430') + r(14, 19, 2, 2, '#a9d86b')
      + r(3, 14, 3, 3, INK) + r(18, 14, 3, 3, INK) + eyes(INK) + mouth(INK);
    if (id === 'bird') return feet('#d9772b')              // 노란 새
      + r(10, 1, 2, 4, INK) + r(13, 2, 2, 3, INK) + r(4, 4, 16, 19, INK) + r(5, 5, 14, 17, '#ffd34d') + r(7, 16, 10, 6, '#fff3c4')
      + r(1, 13, 4, 7, INK) + r(2, 14, 3, 5, '#eab02c') + r(19, 13, 4, 7, INK) + r(19, 14, 3, 5, '#eab02c')
      + eyes(INK) + r(10, 13, 4, 3, '#e07b2f') + (mood === 'busy' ? r(19, 6, 2, 3, '#69b7ea') : '');
    const hair = id === 'sara' ? '#4a2c1d' : '#d59a3a', top = id === 'sara' ? '#7a5cd6' : '#f3f0e8';
    return feet('#2b3140')                                  // 사라 대표 · 솜이
      + r(4, 3, 16, id === 'sara' ? 17 : 12, INK) + r(5, 4, 14, id === 'sara' ? 15 : 10, hair)
      + r(6, 7, 12, 10, '#ffd9b8') + r(6, 7, 12, 2, hair) + r(6, 17, 12, 7, INK) + r(7, 17, 10, 6, top)
      + (id === 'sara' ? r(7, 1, 10, 3, '#f5c431') + r(7, 0, 2, 2, '#f5c431') + r(11, 0, 2, 2, '#f5c431') + r(15, 0, 2, 2, '#f5c431')
                       : r(9, 19, 6, 4, '#234c47'))
      + eyes(INK) + mouth(INK);
  }

  const avatar = id => `<svg viewBox="-3 -2 30 30" shape-rendering="crispEdges" aria-hidden="true">${figure(id, 'normal')}</svg>`;

  const plant = (x, y) => r(x + 3, y + 12, 10, 9, '#d8cfc2') + r(x + 3, y + 12, 10, 2, '#b9ad9d')
    + r(x + 6, y, 4, 12, '#3f8f45') + r(x, y + 4, 6, 4, '#58b04f') + r(x + 10, y + 3, 6, 4, '#58b04f') + r(x + 2, y + 8, 12, 4, '#2f7639');
  const windowAt = (x, night) => {
    let s = r(x, 12, 48, 38, '#7a4a2a') + r(x + 3, 15, 42, 32, night ? '#24386e' : '#7cc7ee');
    s += night ? r(x + 32, 19, 6, 6, '#ffeeb0') + r(x + 10, 22, 2, 2, '#fff') + r(x + 20, 32, 2, 2, '#fff') : r(x + 8, 22, 14, 4, '#fff') + r(x + 26, 32, 12, 4, '#fff');
    return s + r(x + 23, 15, 2, 32, '#7a4a2a') + r(x + 3, 30, 42, 2, '#7a4a2a');
  };
  const desk = (x, y, screen) => r(x - 3, y + 20, 56, 20, '#2f7d74') + r(x - 1, y + 22, 52, 16, '#3c948a')
    + r(x, y + 15, 50, 7, '#c98445') + r(x, y + 22, 50, 10, '#8f5528') + r(x + 5, y + 24, 12, 6, '#a9672f') + r(x + 33, y + 24, 12, 6, '#a9672f')
    + r(x + 12, y - 4, 26, 18, '#2d3338') + r(x + 14, y - 2, 22, 13, screen) + r(x + 22, y + 14, 6, 2, '#2d3338');
  const chart = (x, y) => r(x + 17, y + 5, 3, 4, '#fff') + r(x + 22, y + 2, 3, 7, '#fff') + r(x + 27, y, 3, 9, '#fff');
  const lines = (x, y) => r(x + 17, y, 15, 2, '#fff') + r(x + 17, y + 4, 11, 2, '#fff') + r(x + 17, y + 8, 13, 2, '#fff');

  function background(mode) {
    const h = new Date().getHours(), night = h < 6 || h >= 18;
    let s = r(0, 0, 320, 214, '#173c3d') + r(4, 4, 312, 60, '#e8bd8f') + r(4, 56, 312, 8, '#a9653a') + r(4, 64, 312, 146, '#e39a4c');
    for (let y = 76, i = 0; y < 210; y += 12, i++) { s += r(4, y, 312, 1, '#c67d35'); for (let x = i % 2 ? 40 : 74; x < 316; x += 68) s += r(x, y - 11, 1, 11, '#c67d35'); }
    s += windowAt(42, night) + windowAt(230, night);
    s += r(104, 9, 112, 45, '#7a4a2a') + r(107, 12, 106, 39, '#d9a566');       // 게시판
    s += r(113, 17, 44, 28, '#fff') + r(117, 21, 36, 14, mode === 'shoot' ? '#ef8ca8' : '#7cc7ee') + r(117, 38, 24, 2, '#999') + r(130, 24, 10, 8, '#ffcf4d');
    s += r(164, 16, 18, 14, '#fff3a8') + r(187, 18, 18, 14, '#ffc9d6') + r(172, 34, 26, 12, '#c9ecd9');
    s += r(9, 14, 26, 44, '#7a4a2a') + r(12, 17, 20, 11, '#4d2d18') + r(12, 31, 20, 11, '#4d2d18') + r(12, 45, 20, 10, '#4d2d18');
    [['#c4553f', 13, 19], ['#3c948a', 17, 19], ['#ffcf4d', 21, 19], ['#6f9bff', 26, 19], ['#ffc9d6', 14, 33], ['#6f9bff', 20, 33], ['#c4553f', 25, 33]].forEach(([c, x, y]) => { s += r(x, y, 3, 9, c); });
    s += plant(290, 42);
    s += desk(38, 82, '#e07b4a') + lines(38, 82) + desk(135, 82, '#3fa287') + chart(135, 82) + desk(232, 82, '#6f9bff') + lines(232, 82);
    s += r(120, 194, 80, 16, '#6db7a8'); for (let x = 124; x < 196; x += 12) s += r(x, 200, 6, 4, '#c9ecd9');
    if (mode === 'shoot') s += r(208, 84, 3, 26, INK) + r(200, 108, 19, 3, INK) + r(196, 70, 26, 16, INK) + r(204, 73, 10, 10, '#7cc7ee') + r(216, 66, 6, 4, '#c4553f');
    return s;
  }

  const spots = { claude: [51, 116], openai: [148, 116], gemini: [245, 116], muse: [32, 162], pickle: [90, 162], sara: [148, 162], bird: [206, 162], secretary: [264, 162] };
  function draw(svg, people, mode) {
    let s = `<g shape-rendering="crispEdges">${background(mode)}`;
    for (const p of people) {
      const [x, y] = spots[p.id], w = p.name.length * 10 + 8;
      s += `<g class="${p.state === 'working' ? 'working' : ''}"><g transform="translate(${x} ${y})"><g class="body">${r(4, 24, 17, 3, '#b46e2c')}${figure(p.id, p.state === 'done' ? 'done' : mode === 'busy' ? 'busy' : 'normal')}</g></g>`
        + r(x + 12 - w / 2, y + 28, w, 14, '#25211f') + r(x + 13 - w / 2, y + 29, w - 2, 12, '#fdf4db')
        + `<text x="${x + 12}" y="${y + 38.5}" text-anchor="middle">${p.name}</text>`;
      if (p.state === 'working') s += r(x + 22, y - 6, 22, 12, INK) + r(x + 23, y - 5, 20, 10, '#fff') + r(x + 27, y - 1, 2, 2, INK) + r(x + 32, y - 1, 2, 2, INK) + r(x + 37, y - 1, 2, 2, INK);
      s += '</g>';
    }
    svg.innerHTML = s + '</g>';
  }
  return { avatar, draw };
})();
