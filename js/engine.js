function stElI() { return typeof STORY7 !== "undefined" && STORY7 && typeof chEl === "function" ? chEl(G.floor) : (G.floor - 1) % 5; }
// ===== 등불 미궁: 그림자 원정 — 전투·방·그리기 =====
"use strict";
const RW = 1600, RH = 900, BL = 64, BR = 1536, BT = 122, BB = 846, DOOR_W = 136;
const rnd = (a, b) => a + Math.random() * (b - a), rint = (a, b) => Math.floor(rnd(a, b + 1)), pick = (a) => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const angTo = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
const angDiff = (a, b) => { let d = (a - b) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return Math.abs(d); };
const IMG = new Proxy({}, { get(t, k) { if (typeof k === "string" && !(k in t) && ASSETS.img && ASSETS.img[k]) { const im = new Image(); im.decoding = "async"; const u0 = ASSETS.img[k]; let tr = 0; im.onerror = () => { if (++tr <= 2) setTimeout(() => { im.src = u0 + (u0.startsWith("data:") ? "" : (u0.includes("?") ? "&" : "?") + "r=" + tr); }, 1200 * tr); }; /* 12-12 Fable 11차: 처음 쓰일 때 받는 그림도 실패하면 두 번 더 */ im.src = u0; t[k] = im; preDecode(im); } return t[k]; } }); // 11-20 2.3: 그림은 처음 쓰일 때 받음(첫 화면에 70MB 다 받던 문제)
const tintCache = {};
/* 12-08 렌더 정리: 1~5층 화면 수치를 한곳에. grade=고화질 색 보정(그늘·밝은 곳), atmo=공기 입자, mobTint=요괴 층 색, dark2d=보통 화질 어둠[평소·싸우는 중], ambGL=고화질 환경광[평소·싸우는 중] */ /* 12-25 Fable 7.5: 고화질이 보통 화질보다 2~5층 가운데 20~36 어두움 → ambGL 을 보통 화질 밝기에 맞춤(예전 0.88·0.8·0.8·0.84, Gemini 네 층 모두 밝은 쪽 선택). ambA=고화질 캐릭터 기본 빛: 0.92 고정이라 바닥만 밝아지고 구석 요괴가 묻힘(Fable 8.0) → 보통 화질 밝기에 맞춤 */
const FLOOR_LOOK = {
  f1: { name: "잊힌 석굴", grade: [[1.0, 0.93, 0.84], [1.06, 1.0, 0.9]], atmo: { n: 46, col: [255, 226, 170], sz: 1.6, vy: -6, vx: 4, a: 0.35, glow: 0 }, mobTint: "brightness(1.04) saturate(1.06)" /* 12-11 ⑤ Gemini: 작은 요괴가 바닥에 묻힘 → 층별 밝기·채도 */, dark2d: [0.06, 0.11], edge: 0, exp2d: 1.33, ambGL: [1.4, 1.3], ambA: 1.38, vig: 0.15 }, /* 12-09 GPT 목표 화면 밝기(가운데 112)에 맞춤: 예전 환경광 0.7·0.62, 어둠 0.3·0.42, 가장자리 0.45 */
  f2: { name: "얼어붙은 동굴", grade: [[0.92, 0.95, 1.0], [1.04, 1.02, 0.97]], atmo: { n: 70, col: [225, 240, 255], sz: 2.2, vy: 22, vx: -6, a: 0.55, glow: 0 }, mobTint: "brightness(1.04) saturate(1.14)" /* 12-11 ⑤ Gemini: 작은 요괴가 바닥에 묻힘 → 층별 밝기·채도 */, dark2d: [0.17, 0.27], exp2d: 1.1, ambGL: [1.32, 1.23], ambA: 1.15, vig: 0.25, shM: 1.2 }, /* 12-14 리터치: 2층 바닥 수묵 새로(밝은 한지) → 옛 어두운 값이면 회색 뭉개짐(Gemini 5.5) — 1층처럼 밝게 */ /* 12-14 2층 새 바닥 f2R2 가 게임 안에서 어두워 갈색 요괴가 묻힘(Gemini 작은 적 4.8) → 어둠 줄이고 요괴 밝기 올림 */
  f3: { name: "불타는 대장간", grade: [[1.02, 0.88, 0.8], [1.1, 0.98, 0.84]], atmo: { n: 38, col: [214, 128, 70], sz: 1.8, vy: -38, vx: 6, a: 0.5, glow: 0.45 } /* 12-10 관문: 네온 불씨 → 탁한 주홍 */, mobTint: "brightness(1.1) saturate(1.08)" /* 12-11 ⑤ Gemini: 작은 요괴가 바닥에 묻힘 → 층별 밝기·채도 */, dark2d: [0.09, 0.13], edge: 0, exp2d: 1.06, ambGL: [1.14, 1.05], ambA: 1.65, vig: 0.3 } /* 12-14 리터치: 3층 바닥 수묵 새로 → 밝기 맞춤 */,
  f4: { name: "독 안개 늪", grade: [[0.95, 0.97, 0.86], [1.04, 1.03, 0.9]], atmo: { n: 30, col: [150, 162, 112], sz: 2.4, vy: -8, vx: 3, a: 0.34, glow: 0.4 } /* 12-10 관문: 네온 독 → 탁한 쑥빛 */, mobTint: "brightness(1.12) saturate(1.12)" /* 12-11 ⑤ Gemini: 작은 요괴가 바닥에 묻힘 → 층별 밝기·채도 */, dark2d: [0.16, 0.22], edge: 0.5, exp2d: 1.06, ambGL: [1.08, 1.0], ambA: 1.35, vig: 0.3, shM: 1.3 } /* 12-14 리터치: 4층 바닥 수묵 새로 → 밝기 맞춤 */,
  f5: { name: "저승 궁궐", grade: [[0.92, 0.93, 0.98], [1.0, 1.0, 1.03]], atmo: { n: 28, col: [196, 204, 212], sz: 3.0, vy: -14, vx: 0, a: 0.42, glow: 0.5 }, mobTint: "brightness(1.12) saturate(1.1)" /* 12-11 ⑤ Gemini: 작은 요괴가 바닥에 묻힘 → 층별 밝기·채도 */, dark2d: [0.24, 0.34], exp2d: 1.06, ambGL: [1.18, 1.09], ambA: 1.38, vig: 0.3, shM: 1.45 }, /* 12-14 리터치: 5층 바닥 전돌+붉은 깔개 새로(f5N1) → Gemini "바닥이 너무 어두워 묻힘" → 밝기 올림 */
};
/* 12-08 모든 층 공통: 발밑 그림자·내 영웅 고리 세로 비율(바닥 시점과 맞추는 값, 시험은 window.__shadowK), 발 접지점(반지름 배율) */
const BODY_LIT = { f1: [[111, 88, 76], 0.13, [200, 160, 116], 0.16], f2: [[130, 131, 143], 0.12, [190, 192, 204], 0.14] /* 12-14 2층 새 수묵 바닥 실측 */, f3: [[46, 29, 22], 0.18, [222, 104, 46], 0.22], f4: [[57, 48, 34], 0.14, [156, 150, 98], 0.15], f5: [[46, 36, 33], 0.14, [150, 150, 166], 0.13], bh: 0.3 }; /* 12-11 스티커감 3차(사용자 세 번째 지적) GPT·Gemini 웹 처방: 층 바닥 평균색(실측) 몸 전체 12~18% 물들임 + 발에서 키 30% 까지 바닥 반사광 13~22% — [바닥색, 세기, 반사색, 세기]. 시험은 window.__bodyLit=0 끔 */
const FOOT_AO = [0.38, 0.2, 0.52]; /* 12-10 발 쪽 먹 그늘 [몸 아래 비율, 가운데 진하기, 발 진하기] — 시험은 window.__footAO. 12-10 가린 비교 GPT 지금값·Gemini 0.42/0.24/0.6 → 가운데 */
const LOOK = { shadowK: 0.40, ringK: 0.36, footUnit: 0.6, footProp: 0.35, shW: 1.7, shA: 1.65, shC: 1.95 }; /* 12-12 부서회의 아트부 2순위: 발밑 그림자 블라인드 8.4 > 이전(0.36·1.5·1.3·1.55) 7.9 */ /* 12-11 강휘-맵 통일(Gemini): 접지 그늘 +8% (shA 1.2→1.3) */ /* 12-11 사용자 "캐릭터 뜸": 발밑 그림자가 발 폭이라 거의 다 가려짐 → 넓게·진하게(Gemini B안 보정 1.5/1.2/1.55), 시험은 window.__shW·__shA·__shC */
function lookOf(room) { return FLOOR_LOOK[room] || FLOOR_LOOK.f1; }
function shadowK() { return (typeof window !== "undefined" && window.__shadowK) || LOOK.shadowK; }
function ringK() { return (typeof window !== "undefined" && window.__shadowK) || LOOK.ringK; }
function deadShadow(g, f) { if (!f.H) return; const k = f.t / f.max, w = f.r * 3.4, h = w * 0.36; g.save(); g.globalAlpha = 0.42 * (k < 0.7 ? 1 : (1 - k) / 0.3); g.drawImage(shadowSprite(), f.x - w / 2, f.y + f.r * LOOK.footUnit - h * 0.62, w, h); g.restore(); }
function pushDeath(t) { const DA = ASSETS.meta && ASSETS.meta[t.img] && ASSETS.meta[t.img].anim, on = !!(DA && DA.m.death), ax = t._ax, ay = t._ay, H = on ? spriteFor(t).H : 0; t._ax = ax; t._ay = ay; G.fx.push({ k: "death", x: t.x, y: t.y, r: t.r, t: 0, max: on ? 0.9 : 0.5, img: t.img, flip: t.flip, dir: t._dir, H: H, ti: t.kind === "mob" ? t._ti : 0 }); }
function fxDead(f) { return f.k === "death" && !f.u; }
function unitFootY(u) { return u.y + u.r * LOOK.footUnit; }
function propFootY(o) { return o.y + o.r * LOOK.footProp; }
/* 12-08 Canvas2D 쾌적화: 매 프레임 새로 만들던 둥근 그라디언트를 한 번 그린 그림으로 (투명도는 globalAlpha 로 곱함) */
const _gradSp = new Map();
function gradSprite(key, stops) { let c = _gradSp.get(key); if (c) return c; if (_gradSp.size > 96) _gradSp.clear(); c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (const [o, col] of stops) gr.addColorStop(o, col); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); _gradSp.set(key, c); return c; }
/* 12-08 색 입힌 그림 보관 상한(폰 메모리 4GB 이하 48MB, 그 밖 160MB): 넘으면 지금 층 색이 아닌 것부터 비움 */
let _tintBytes = 0;
const TINT_CAP = ((typeof navigator !== "undefined" && navigator.deviceMemory) || 8) <= 4 ? 48e6 : 160e6;
function tintAdd(c, keep) { _tintBytes += c.width * c.height * 4; if (_tintBytes <= TINT_CAP) return; for (const k in tintCache) { if (keep && k.indexOf(keep) >= 0) continue; if (k.indexOf("saturate(0.8) brightness(0.86)") >= 0) continue; const v = tintCache[k]; _tintBytes -= v.width * v.height * 4; delete tintCache[k]; } }
function preDecode(im) { im._dec = 0; const ok = () => { im._dec = 1; }; if (im.decode) im.decode().then(ok, ok); else im.addEventListener("load", ok, { once: true }); } /* 12-02 뒤에서 미리 풀기 */
const imgReady = (im) => !!(im && im.naturalWidth && (im._bm || im._dec !== 0));
// 나눠 받기 (사용자 요청 11-12): 캐릭터 효과·층 중간 우두머리·장면·가챠 카드는 필요할 때 받음 (한 파일판은 ASSETS.packs 가 없어 바로 끝)
// 11-20 2.3 그림을 한 장씩 받기: 묶음은 이제 목록(주소·크기)만 담은 작은 JSON → 그림 파일(img/키.webp?h=지문)을 따로 받음.
// 예전엔 그림을 글자(base64)로 바꿔 한 덩어리에 넣어 33% 더 컸고, 층 묶음(60~76MB)을 다 받아야 시작했다.
// needPack(이름, 고르기): 고른 그림(기본 전부)을 먼저(hi) 받고 끝나면 풀림, 나머지는 뒤에서(lo) 이어 받음. PACK.prog[이름] = [받은 바이트, 기다릴 바이트]
const PACK = { done: {}, wait: {}, prog: {}, man: {}, img: {}, base: {} }; // base: 층의 방·벽·장식(floorNow)까지 받음
const IMGQ = { hi: [], lo: [], act: 0 };
function imgPump() {
  while (IMGQ.act < 12 && (IMGQ.hi.length || IMGQ.lo.length)) {
    // 11-21: 꼭 필요한 그림(hi)을 받는 동안엔 뒤에서 받을 그림(lo)은 시작하지 않음 — 판 입장 전 34MB 중 우두머리 그림 등이 회선을 나눠 써서 대기가 길었다
    if (!IMGQ.hi.length && IMGQ.hiAct > 0) break;
    const j = IMGQ.hi.shift() || IMGQ.lo.shift(); if (j.started) continue; j.started = true; IMGQ.act++; if (j.hi) { j.hiOn = 1; IMGQ.hiAct = (IMGQ.hiAct || 0) + 1; }
    // 11-21: 다른 곳(IMG 바로 읽기)에서 이미 같은 그림을 받기 시작했으면 새로 받지 않고 그것을 기다림 (입장 때 20개·5.9MB 두 번 받던 것)
    const ex0 = !j.try && j.k in IMG ? IMG[j.k] : null, ex = ex0 && ex0._bm ? ex0._img : ex0; /* 12-27 이미 풀어 둔 그림(_bm)이면 원래 그림으로 비교 — 게다가 ex.src 는 전체 주소, j.url 은 img/… 라 늘 다르다고 나왔음(new URL 로 맞춤). 예전엔 새로 받아 덮어써서 주인공·이번 장 요괴의 풀어 둔 그림을 잃고, 닫지도 않아 약 150MB 가 새었음 */
    if (ex && ex.src && ex.src.split("?")[0] === new URL(j.url, location.href).href.split("?")[0]) {
      const fin = () => { IMGQ.act--; if (j.hiOn) { j.hiOn = 0; IMGQ.hiAct--; } j.done = true; if (typeof warmLate === "function") warmLate(j.k); for (const f of j.cb) f(); j.cb = []; imgPump(); };
      if (ex.complete) { setTimeout(fin, 0); } else { ex.addEventListener("load", fin, { once: true }); ex.addEventListener("error", fin, { once: true }); }
      continue;
    }
    const im = new Image(); im.decoding = "async"; IMG[j.k] = im; if (j.hi) preDecode(im); /* 12-11 Fable: 뒤에서 받는(lo) 그림은 받기만, 푸는 건 처음 그릴 때 — 첫 방에 우두머리 그림까지 다 풀던 것 */
    im.onerror = () => { if ((j.try = (j.try || 0) + 1) <= 2) { IMGQ.act--; if (j.hiOn) { j.hiOn = 0; IMGQ.hiAct--; } j.started = false; setTimeout(() => { IMGQ.lo.unshift(j); imgPump(); }, 1500 * j.try); return; } im.onload(); }; // 11-20 2.7.11: 받기 실패(망 끊김·서버 바쁨)면 두 번까지 다시 받음 — 예전엔 깨진 그림이 판 끝까지 남음
    im.onload = () => { IMGQ.act--; if (j.hiOn) { j.hiOn = 0; IMGQ.hiAct--; } j.done = true; if (typeof warmLate === "function") warmLate(j.k); for (const f of j.cb) f(); j.cb = []; imgPump(); };
    im.src = j.try ? j.url + (j.url.includes("?") ? "&" : "?") + "r=" + j.try : j.url;
  }
}
function imgGet(k, url, hi) {
  let j = PACK.img[k];
  if (!j) { j = PACK.img[k] = { k, url, cb: [], done: false, started: false }; (hi ? IMGQ.hi : IMGQ.lo).push(j); }
  else if (hi && !j.started && !j.hi) { const i = IMGQ.lo.indexOf(j); if (i >= 0) IMGQ.lo.splice(i, 1); IMGQ.hi.push(j); }
  if (hi) j.hi = true;
  const p = j.done ? Promise.resolve() : new Promise((r) => j.cb.push(r)); imgPump(); return p;
}
function packMan(name) {
  if (PACK.man[name]) return PACK.man[name];
  const url = ASSETS.packs[name].includes("h=") ? ASSETS.packs[name] : ASSETS.packs[name] + (ASSETS.packs[name].includes("?") ? "&" : "?") + "v=" + (typeof GAME_VERSION !== "undefined" ? GAME_VERSION : "");
  return (PACK.man[name] = fetch(url).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((j) => {
    for (const k in j.img) ASSETS.img[k] = j.img[k]; Object.assign(ASSETS.meta, j.meta || {}); return j;
  }).catch((er) => { delete PACK.man[name]; throw er; }));
}
// 11-20 사용자: "전체 다운 / 필요 파일 우선 다운을 고를 수 있게, 차후에 추가 다운". dlAll: 남은 그림·음악·음성을 뒤에서(낮은 순서) 모두 받음 → 서비스 워커가 보관해 다음부터 기다림 없음
const DL = { on: false, total: 0, done: 0, size: 0, got: 0 };
function dlAll() {
  if (!ASSETS.packs || DL.on) return Promise.resolve(); DL.on = true; DL.total = DL.done = DL.size = DL.got = 0;
  return Promise.all(Object.keys(ASSETS.packs).map((n) => packMan(n).catch(() => null))).then((ms) => {
    if (!DL.on) return; const sz = {}; for (const j of ms) if (j) Object.assign(sz, j.size || {});
    const ks = Object.keys(ASSETS.img).filter((k) => /^img\//.test(ASSETS.img[k]));
    const au = [...Object.values(ASSETS.bgm || {}), ...Object.values(ASSETS.voice || {})].filter((u) => typeof u === "string" && !u.startsWith("data:"));
    DL.total = ks.length + au.length; DL.size = ks.reduce((a, k) => a + (sz[k] || 40000), 0) + au.length * 600000;
    for (const k of ks) { const done = PACK.img[k] && PACK.img[k].done; imgGet(k, ASSETS.img[k], false).then(() => { DL.done++; DL.got += sz[k] || 40000; }); if (!done && PACK.img[k] && !PACK.img[k].started) PACK.img[k].byDl = true; }
    let i = 0; const next = () => { if (!DL.on || i >= au.length) return; const u = au[i++]; fetch(u).then((r) => r.blob()).catch(() => null).then(() => { DL.done++; DL.got += 600000; next(); }); };
    next(); next();
  });
}
function dlStop() { DL.on = false; IMGQ.lo = IMGQ.lo.filter((j) => !j.byDl); }
// 11-20 데이터 절약('필요한 것만 먼저'): 뒤에서 받을 묶음도 지금 장의 중간 우두머리·우두머리 동작만, 나머지는 목록만 받아 두고 처음 쓰일 때 받음 (예전엔 판 시작 25초에 약 140MB)
const dlSaver = () => { try { return typeof ls !== "undefined" && ls.get("ygr_dl") !== "all"; } catch (e) { return true; } };
function saverPick(name) {
  const fl = (G && (G.mode === "endless" ? ((G.eFloor || 1) - 1) % 5 + 1 : G.mode === "story" ? chFi(G.floor) + 1 : G.floor)) || 1;
  const m = /^f(\d)$/.exec(name); if (m) { const f = +m[1], th = FLOORS[f - 1] || {}, mids = (typeof MID_BY_FLOOR !== "undefined" && MID_BY_FLOOR[(f - 1) % 5]) || []; return f === fl ? (k) => floorNow(k) || mids.some((x) => k.startsWith(x + "_")) || (th.boss && k.startsWith(th.boss + "_")) : LATER; }
  if (name === "bossa") { const th = FLOORS[fl - 1] || {}; return (k) => (!!th.boss && k.startsWith(th.boss + "_")) || (fl === 1 && G && G.mode === "story" && k.startsWith("b_seongju_")); }
  return LATER;
}
function needPack(name, pick) {
  if (!ASSETS.packs || !ASSETS.packs[name] || PACK.done[name]) return Promise.resolve();
  const wk = name + (pick ? "|" + (pick._tag || pick.toString()) : ""); /* 12-11 Fable: 층·장착이 다른 고르기 함수가 글자로 같아 두 번째 층 요괴를 기다리지 않던 것 → _tag 로 구분 */
  if (PACK.wait[wk]) return PACK.wait[wk];
  return (PACK.wait[wk] = packMan(name).then((j) => {
    const ks = Object.keys(j.img), need = pick ? ks.filter(pick) : ks, sz = j.size || {};
    const tot = need.reduce((a, k) => a + (sz[k] || 50000), 0); let got = 0; if (need.length) PACK.prog[name] = [0, tot];
    const ps = need.map((k) => imgGet(k, j.img[k], true).then(() => { got += sz[k] || 50000; PACK.prog[name] = [got, tot]; }));
    const sv = dlSaver() && !(DL && DL.on) ? saverPick(name) : null; for (const k of ks) if ((!pick || !pick(k)) && (!sv || sv(k))) imgGet(k, j.img[k], false); // 데이터 절약이면 뒤에서도 지금 장에 쓸 것만
    return Promise.all(ps).then(() => { if (!pick) PACK.done[name] = true; if (pick === floorNow) PACK.base[name] = true; if (G && G.p) setTimeout(warmRun, 30); });
  }).catch(() => { delete PACK.wait[wk]; }));
}
const charPack = (id) => "c_" + (/^bong/.test(id) ? "bong" : id);
// 11-20: 판 시작에 꼭 필요한 것(캐릭터·효과·몬스터·지금 층)만 기다리고, 우두머리 동작·다음 층은 판 안에서 이어 받음 (예전엔 약 240MB를 다 기다림 → 6초 뒤 멈춘 듯 보여 다시 누름)
// 판 시작에 기다리는 것: 캐릭터 묶음 전부, 몬스터 동작, 지금 층의 방·벽·장식·이야기 그림(중간 우두머리 m_·우두머리 b_ 동작은 5관문쯤 필요 → 뒤에서). 효과(fx)·우두머리 동작·다음 층은 판 안에서 받음
const floorNow = (k) => !/^(m_|b_)/.test(k) && !/_n$/.test(k), LATER = () => false; // _n: 고급 조명용 바닥 노멀맵(없으면 조명만 평평)
// 11-20 화질 점검: 장착한 공용 기술의 속성 효과(cvfx_el_*)·몬스터 맞는 효과·일반 효과는 첫 싸움부터 쓰이므로 판 시작 전에 받음 (늦게 받으면 첫 20~30초 단순한 효과로 보임)
function fxPick(opt) {
  const eq = (SAVE && SAVE.skillEquip && SAVE.skillEquip[opt.char]) || {}, need = ["cvfx_mob", "cvfx_hit", "vfx_"];
  for (const s in eq) { const S = SKILLS[eq[s]]; const v = S && S.fx && sigOf(S.fx); if (v && v.startsWith("cvfx_el_")) need.push(v); }
  const fn = (k) => need.some((p) => k.startsWith(p)); fn._tag = "fx:" + need.join(","); return fn;
}
const floorMobs = (f) => { let ls = (FLOORS[f - 1] || FLOORS[0]).enemies || []; if (typeof STORY7 !== "undefined" && STORY7 && typeof CHAPTERS !== "undefined") for (const c of CHAPTERS) if (c.fi === f - 1 && c.enemies) ls = ls.concat(c.enemies); /* 12-14 7장 켬: 장마다 따로 정한 요괴(1장 집·7장 장승)도 동작 띠 받기 */ const en = [...new Set(ls)].map((t) => ((ENEMIES[t] && ENEMIES[t].img) || "e_" + t) + "_"); const fn = (k) => en.some((p) => k.startsWith(p)); fn._tag = "mobs:" + en.join(","); return fn; }; // LATER: 전부 뒤에서(낮은 순서)
function runPackList(opt) {
  const f = opt.mode === "story" ? chFi(opt.floor || 1) + 1 : opt.mode === "raid" ? 5 : 1, raid = opt.mode === "raid";
  return { need: [[charPack(opt.char)], ...(raid ? [["f5", floorNow], ["bossa"], ["f" + ((BOSSES[RAID_ORDER[0]] && BOSSES[RAID_ORDER[0]].fl) || 1), (k) => k.startsWith(RAID_ORDER[0])]] : [["mob3d", floorMobs(f)], ["f" + f, floorNow]]), ["fx", fxPick(opt)]], later: raid ? ["fx", "f1", "f2", "f3", "f4", "f5"] : ["fx", "f" + f, "mob3d", "bossa", "f" + Math.min(5, f + 1)] };
}
function needRunPacks(opt) { const L = runPackList(opt); L.later.forEach((n) => needPack(n, LATER)); return Promise.all(L.need.map(([n, p]) => needPack(n, p || undefined))); }
// 그림 미리 풀어 두기 (사용자 11-14: 모바일에서 렉이 살짝씩) — 그림을 처음 그리는 순간 그 자리에서 압축을 풀어서
// 싸움 첫 10여 초에 0.05~0.13초씩 멈칫했다(폰 성능 흉내 시험, 그 뒤로는 0번). 이번 판에 쓸 그림만 미리 백그라운드에서 푼다.
const WARMED = new Set();
// 11-20 2.7.10: 판 시작 뒤 뒤에서(lo) 받은 그림은 warmRun 때 아직 없어서 안 풀렸다 → 새 요괴 처음 나올 때 멈칫. 받는 대로 이번 판 목록에 맞으면 풀어 둠
let WARM_P = null, _warmT = 0;
function warmLate(k) { if (!WARM_P || WARMED.has(k) || !G || !G.p || !WARM_P.some((p) => k.startsWith(p))) return; if (!_warmT) _warmT = setTimeout(() => { _warmT = 0; if (WARM_P && G && G.p) warmKeys(WARM_P); }, 250); }
let _warmCv = null;
function warmCtx() { if (!_warmCv) { _warmCv = document.createElement("canvas"); _warmCv.width = _warmCv.height = 512; } return _warmCv.getContext("2d"); }
// 11-21 2.8.3: 판 초반 끊김(S24 Ultra 사용자 지적) — 크롬 기록상 그림을 '처음 그리는 순간' 그 자리에서 풀었다(GpuImageDecodeCache 80~160ms).
// decode()+작은 캔버스에 한 번 그리기는 그릴 크기가 달라지면 다시 풀어 효과가 없었음 → 이미 풀린 그림(ImageBitmap, 다른 스레드에서 풂)으로 바꿔 둔다.
// 이번 판에 쓰는 그림만 바꾸고(메모리), 다음 장에서 안 쓰면 원래 그림으로 되돌리고 닫는다.
const BM = { bytes: 0, cap: (() => { const dm = (typeof navigator !== "undefined" && navigator.deviceMemory) || 8; return (dm <= 4 ? 120 : dm <= 6 ? 220 : 400) * 1e6; })() }; /* 12-01 미리 풀어 둘 그림 메모리 상한 (폰 메모리 4GB 이하 120MB) */
const _bmP = new Map(); /* 12-11 ⑩ 첫 방 끊김: 같은 그림을 두 곳에서 동시에 풀어 두 번 디코딩·close 하던 것 → 진행 중이면 그 약속을 같이 씀 */
function toBitmap(k) { if (_bmP.has(k)) return _bmP.get(k); const pr = toBitmap0(k); if (pr && pr.then) { _bmP.set(k, pr); const cl = () => _bmP.delete(k); pr.then(cl, cl); } return pr; }
function toBitmap0(k) {
  const im = IMG[k]; if (!im || im._bm || k.endsWith("_n") || typeof createImageBitmap !== "function") return Promise.resolve();
  if (im.naturalWidth && BM.bytes + (BM.pend || 0) + im.naturalWidth * im.naturalHeight * 4 > BM.cap) return Promise.resolve(); /* 상한을 넘으면 보통 그림으로 둠(브라우저가 필요할 때 비움) */
  // 그림 파일(blob)에서 만들면 다른 스레드에서 풀림 (img 에서 만들면 화면 스레드에서 풀려 오히려 멈칫, 11-21 측정)
  /* 12-04: 여러 장을 한꺼번에 풀 때 모두 상한 검사를 통과해 넘치던 것(4GB 폰 120MB 상한인데 173MB) → 풀기 전에 크기를 미리 잡아 둠, 늦게 읽힌 그림도 다시 검사 */
  const go = () => { const sz = (im.naturalWidth || 0) * (im.naturalHeight || 0) * 4; if (!sz || BM.bytes + (BM.pend || 0) + sz > BM.cap || im._bm || IMG[k] !== im) return Promise.resolve(); BM.pend = (BM.pend || 0) + sz; const done = () => { BM.pend = Math.max(0, (BM.pend || 0) - sz); };
    return (im.src && !im.src.startsWith("data:") ? fetch(im.src).then((r) => r.blob()).then((b) => createImageBitmap(b)) : createImageBitmap(im)).then((bm) => { done(); if (IMG[k] !== im) { bm.close(); return; } bm._img = im; bm._bm = 1; bm.complete = true; BM.bytes += bm.width * bm.height * 4; bm.naturalWidth = bm.width; bm.naturalHeight = bm.height; IMG[k] = bm; }).catch(() => { done(); }); };
  return im.complete && im.naturalWidth ? go() : new Promise((r) => { im.addEventListener("load", () => go().then(r), { once: true }); im.addEventListener("error", r, { once: true }); });
}
/* 12-12 Fable #4: 지금 방에 나온 요괴의 서기·걷기가 상한에 막혀 못 풀리면, 방에 없는 요괴 그림을 먼저 비우고 풂 */
function warmRoomMobs() {
  try {
    const here = new Set(G.units.filter((u) => u.team === 1 && u.alive !== false && u.img).map((u) => u.img)); if (!here.size) return;
    /* 12-28 큰 바닥 그림이 먼저 자리를 차지하면 주인공 서기·걷기가 덜 풀린 채 남음(4GB 폰, 예전부터 가끔) → 이 방 요괴와 같이 챙김 */
    const hs = G.p && G.p.art ? ["spr_" + G.p.art] : [];
    const need = []; let bytes = 0; for (const im of [...hs, ...here]) for (const k of [im, im + "_a_idle", im + "_a_walk"]) { const v = IMG[k]; if (v && !v._bm && v.naturalWidth) { need.push(k); bytes += v.naturalWidth * v.naturalHeight * 4; } }
    if (!need.length) return;
    const mobs = new Set(Object.values(ENEMIES).map((e) => e && e.img).filter(Boolean));
    for (const k of Object.keys(IMG)) { if (BM.bytes + (BM.pend || 0) + bytes <= BM.cap) break; const v = IMG[k]; if (!v || !v._bm) continue; const base = [...mobs].find((b) => k === b || k.startsWith(b + "_")); if (base && !here.has(base)) unBitmap(k); }
    /* 12-19 바닥이 2K(한 장 23MB, 12-17)가 되며 두 장이 46MB → 지금 방 바닥은 이미 r.cache 로 구워 놨으니 원본부터 비움(다음에 같은 바닥을 쓸 때 다시 풂, 화질 같음) */
    { const r = G.cur; if (r && r.cache && !r.needBg && r.th && BM.bytes + (BM.pend || 0) + bytes > BM.cap) unBitmap("room_" + (r.th.bgRoom || r.th.room) + "_" + r.bg); }
    /* 12-20 미리 풀어 둔 다음 방 바닥(2K 23MB)이 지금 방 요괴 그림 자리를 차지(4GB 폰 mem4 실패) → 지금 방 것이 아닌 바닥부터 비움(쓸 때 다시 풂, 화질 같음) */
    { const r = G.cur, cur = r && r.th ? "room_" + (r.th.bgRoom || r.th.room) + "_" + r.bg : ""; for (const k of Object.keys(IMG)) { if (BM.bytes + (BM.pend || 0) + bytes <= BM.cap) break; if (k !== cur && /^room_/.test(k) && IMG[k] && IMG[k]._bm) unBitmap(k); }
      /* 앞 벽(17MB)도 buildRoom 에서 한 번만 그려 r.cache 에 구워짐 → 그래도 모자라면 비움(다음 방 만들 때 다시 풂) */
      if (r && r.cache && !r.needBg && r.th && BM.bytes + (BM.pend || 0) + bytes > BM.cap) unBitmap("wall_" + (r.th.bgRoom || r.th.room) + "_front"); 
      /* 12-28 바닥을 다른 층 것(bgRoom h1)으로 쓰는 방에선 이 방이 안 쓰는 wall_f1_front(17MB)가 남아 요괴 4종이 덜 풀렸음 → 모자라면 이름과 상관없이 앞 벽을 비움(쓸 때 다시 풂, 화질 같음) */
      if (r && r.cache && !r.needBg) for (const k of Object.keys(IMG)) { if (BM.bytes + (BM.pend || 0) + bytes <= BM.cap) break; if (/^wall_.+_front$/.test(k) && IMG[k] && IMG[k]._bm) unBitmap(k); } }
    /* 12-19 영웅 띠가 50장으로 늘어 상한이 영웅 그림만으로 참 → 드문 동작(승리·일어남·쓰러짐·어지럼)부터 비움(쓸 때 브라우저가 다시 풂, 화질 같음) */
    for (const re of [/^spr_.+_a_(victory|getup|dizzy)(_|$)/, /^spr_.+_a_death(_|$)/, /^spr_.+_a_hurt_(b|bd|f|fd)(_|$)/]) for (const k of Object.keys(IMG)) { if (BM.bytes + (BM.pend || 0) + bytes <= BM.cap) break; if (IMG[k] && IMG[k]._bm && re.test(k)) unBitmap(k); }
    /* 12-28 한 방에 요괴 4종이면 그래도 모자람 → 이 방 요괴의 드문 동작(어지럼·쓰러짐·맞기)과 안 쓰는 우두머리 띠, 그다음 문·자잘한 소품(한 장 0.1MB 안팎)을 비움(쓸 때 다시 풂, 화질 같음) */
    for (const re of [/^b_.+_a_/, /^e_.+_a_dizzy(_|$)/, /^e_.+_a_death(_|$)/, /^e_.+_a_hurt(_|$)/, /^door_/, /^obj_/]) for (const k of Object.keys(IMG)) { if (BM.bytes + (BM.pend || 0) + bytes <= BM.cap) break; if (IMG[k] && IMG[k]._bm && re.test(k) && !(G.bossUnit && k.startsWith(G.bossUnit.img + "_"))) unBitmap(k); }
    for (const k of need) WARMED.delete(k); warmKeys(need.map((k) => k + "$"));
  } catch (e) { } finally {
  /* 12-20 요괴가 나올 때 그 그림이 아직 받는 중이면(naturalWidth 0) need 에서 빠지고 다시 안 봄 → 지금 방 요괴 서기·걷기가 덜 풀렸으면 0.5초 뒤 다시(한 방에 12번까지) */
  try { const r = G.cur; if (r) { if (r._wrmN === undefined) r._wrmN = 0; const left = G.units.some((u) => u.team === 1 && u.alive !== false && u.img && [u.img + "_a_idle", u.img + "_a_walk"].some((k) => IMG[k] && !IMG[k]._bm)) || !!(G.p && G.p.art && ["_a_idle", "_a_walk"].some((x) => { const v = IMG["spr_" + G.p.art + x]; return v && !v._bm; })); if (left && r._wrmN++ < 12 && !G._wrm) { G._wrm = 1; const g0 = G; setTimeout(() => { g0._wrm = 0; if (G === g0) warmRoomMobs(); }, 500); } if (!left) warmHeroAtk(); } } catch (e) { } }
}
/* 12-29 4GB 폰: 방을 구운 뒤에도 바닥(23MB)·앞 벽(17MB) 원본이 상한 120MB 를 차지해 영웅 공격·기술 띠가 하나도 안 풀림(처음 쓸 때 33~45ms 멈칫) → 구운 뒤 원본을 비우고 그 자리에 영웅 띠를 미리 풂. 다음 방 바닥은 문에 들어서 어두워지는 0.25초 동안 다시 풂(preRoom). 화질 같음 */
const bigBg = (k) => /^room_/.test(k) || /^wall_.+_front$/.test(k);
function warmHeroAtk() {
  const r = G && G.cur; if (!r || !r.cache || r.needBg || r._lateP || G.trans || !G.p || !G.p.art || BM.cap > 300e6) return;
  const A = "spr_" + G.p.art + "_a_", D = ["", "_L", "_f", "_fd", "_fd_L", "_bd", "_bd_L", "_b"], has = (k) => typeof ASSETS === "undefined" || !ASSETS.img || k in ASSETS.img;
  const ks = ["attack", "skill", "run"].flatMap((a) => D.map((d) => A + a + d)).filter((k) => has(k) && !(IMG[k] && IMG[k]._bm)); if (!ks.length) return;
  for (const k of Object.keys(IMG)) if (bigBg(k) && IMG[k] && IMG[k]._bm) unBitmap(k);
  warmKeys(ks.map((k) => k + "$"));
}
function preRoom(r) {
  try { const th = theme(); if (!r || r.cache) return; pickBg(r, th); const ks = ["room_" + (th.bgRoom || th.room) + "_" + r.bg, "wall_" + (th.bgRoom || th.room) + "_front"].filter((k) => { const v = IMG[k]; return v && !v._bm && v.naturalWidth; }); if (!ks.length) return;
    const need = ks.reduce((a, k) => a + IMG[k].naturalWidth * IMG[k].naturalHeight * 4, 0);
    for (const re of [/^spr_.+_a_run(_|$)/, /^spr_.+_a_skill(_|$)/, /^spr_.+_a_attack(_|$)/, /^e_.+_a_/]) for (const k of Object.keys(IMG)) { if (BM.bytes + (BM.pend || 0) + need <= BM.cap) break; if (re.test(k) && IMG[k] && IMG[k]._bm) unBitmap(k); }
    for (const k of ks) { WARMED.add(k); toBitmap(k); } } catch (e) { }
}
function unBitmap(k) { const bm = IMG[k]; if (bm && bm._bm && bm._img) { BM.bytes = Math.max(0, BM.bytes - bm.width * bm.height * 4); IMG[k] = bm._img; try { bm.close(); } catch (e) { } } WARMED.delete(k); }
/* 12-03 우두머리가 실제로 나올 때 그 우두머리의 나머지 동작·효과 그림을 미리 풂(등장 연출 2초 동안) */
function warmBoss(b) { try { const im = b && (b.img || b.type), fx = b && (b.fx || im); if (im) warmKeys([im, "cvfx_bfx_" + fx, "cvfx_bp_" + fx, "cvfx_btel_" + fx]); } catch (e) { } }
function warmKeys(prefixes) {
  const all = [...new Set([...Object.keys(IMG), ...Object.keys((typeof ASSETS !== "undefined" && ASSETS.img) || {})])].filter((k) => !WARMED.has(k)), keys = []; for (const p of prefixes) { const ex = p.endsWith("$"), pp = ex ? p.slice(0, -1) : p; for (const k of all) if ((ex ? k === pp : k.startsWith(pp)) && !keys.includes(k)) keys.push(k); } /* 12-11 끝에 $ = 정확히 그 이름만 */ /* 12-03 아직 안 받은 그림(처음 쓸 때 받는 그림)도 미리 — 타격 효과·맞기 동작을 처음 그릴 때 받고 풀며 끊김 */ /* 12-01 앞 접두어(영웅·요괴)부터 — 상한에 걸리면 덜 중요한 것이 빠짐 */
  let i = 0;
  const step = () => {
    while (i < keys.length && BM.bytes >= BM.cap && !(keys[i] in IMG)) i++; /* 12-03 상한이 찼으면 아직 안 받은 그림은 새로 받지 않음(메모리) */
    const batch = keys.slice(i, i + 4); i += 4; if (!batch.length) return;
    Promise.all(batch.map((k) => { WARMED.add(k); return toBitmap(k).then(() => { const im = IMG[k]; if (im && !im._bm && !k.endsWith("_n") && typeof createImageBitmap === "function") WARMED.delete(k); }); })).then(() => { if (i < keys.length) setTimeout(step, 16); }); /* 12-03 상한에 걸려 못 푼 그림은 다음에 다시 */
  };
  if (keys.length) step();
  return keys.length;
}
function warmRun() {
  try { if (!(SAVE && SAVE.settings && SAVE.settings.low)) setTimeout(() => { if (typeof inkBlots === "function") inkBlots(); }, 300); } catch (e) { } /* 12-03 방 전환 먹 얼룩을 판 시작 때 미리(처음 그릴 때 70~90ms) */
  if (!G || !G.p) return 0;
  setTimeout(() => { try { if (typeof look2d === "function" && !(typeof glOn === "function" && glOn())) look2d(cv.getContext("2d")); } catch (e) { } }, 0); setTimeout(() => { try { for (const k of Object.keys(IMG)) { if (!k.startsWith("cvfx_sk_") || k.endsWith("_anim") || !(G && G.p && k.includes("_" + G.p.id + "_"))) continue; if (fxCool(k)) { coolImg(IMG[k], k); const a = IMG[k + "_anim"]; if (a) coolImg(a, k + "_anim"); } } const w = IMG.fx_ward; if (w) tintAny(w, "fx_ward", "sepia(1) saturate(1.6) brightness(0.95)"); for (const k of ["vfx_ink_brush", "vfx_ink_spark", "vfx_ink_decal"]) { WARMED.add(k); toBitmap(k); } } catch (e) { } }, 30); /* 12-09 색 누른 기술 그림·보호막 고리를 첫 사용 전에 미리 만듦(첫 사용 멈칫 방지) */ /* 12-09 Gemini 4회차: 2D 색 보정 캐시(최대 24ms)를 로딩 중에 미리 만들어 첫 방 끊김 줄이기 */
  try { /* 12-09 세 AI 성능·화질: 방 직후 기술 버튼 그림이 비던 것 — HUD <img> 가 쓰는 그림을 판 시작 로딩 때 미리 풀어 둠(같은 주소라 브라우저가 다시 씀) */
    const A = (typeof ASSETS !== "undefined" && ASSETS.img) || {}, hk = new Set();
    for (const u of G.units) if (u.kind === "hero") { for (const s of Object.values(u.sk || {})) if (s && s.icon) hk.add(s.icon); for (const k in A) if (k.startsWith("sk_" + u.id + "_")) hk.add(k); }
    if (G.p.active && typeof ACTIVES !== "undefined" && ACTIVES[G.p.active.k]) hk.add(ACTIVES[G.p.active.k].img || "ic_" + G.p.active.k);
    for (const k in A) if (/^(emo_(lock|unlock|tools|book)|ui_(joy|codex|pause)|cur_|fx_ward)/.test(k)) hk.add(k);
    G._hudIc = [...hk].filter((k) => A[k]).map((k) => { const im = new Image(); im.decoding = "async"; im.src = A[k]; if (im.decode) im.decode().catch(() => { }); return im; });
  } catch (e) { }
  const P = [];
  /* 12-11 Fable: 새 3D 영웅 띠(강휘 50장·풀면 약 310MB)가 상한(4GB 폰 120MB)을 혼자 다 써 방·요괴 그림이 못 풀리던 것 → 영웅은 서기·걷기만 먼저, 방·요괴 다음, 나머지 동작은 맨 뒤(상한 남으면) */
  const heroLate = [];
  for (const u of G.units) if (u.kind === "hero") { const id = u.id, art = u.art || id; P.push("spr_" + art + "_a_idle$", "spr_" + art + "_a_walk$"); heroLate.unshift("spr_" + art + "_a_idle_fd$", "spr_" + art + "_a_walk_fd$"); P.push("@MOBS@"); P.push("cvfx_" + id + "_", "cvfx_sk_" + id + "_", "sk_" + id + "_"); heroLate.push("spr_" + art + "_a_idle", "spr_" + art + "_a_walk", "spr_" + art + "_a_attack", "spr_" + art + "_a_hurt", "spr_" + art + "_a_run", "spr_" + art); for (const s of Object.values(u.sk || {})) if (s.icon) P.push(s.icon); }
  for (const u of G.units) if ((u.kind === "pet" || u.kind === "summon") && u.img) P.push(u.img); /* 12-01 데리고 온 펫·소환수만 (예전엔 모든 펫·소환수) */
  const th = theme(), f = G.mode === "story" && typeof chFi === "function" ? chFi(G.floor || 1) + 1 : ((G.mode === "endless" ? G.eFloor || 1 : G.floor || 1) - 1) % 5 + 1, bgR = th && th.bgRoom && th.bgRoom !== "f" + f ? th.bgRoom : null; /* 12-30 새 이야기 일곱 장: 장 번호와 그림 묶음 번호가 다르고(6·7장), 집·석빙고·마을 어귀 방 그림은 이름이 달라 빠져 있던 것 */
  const mobLate = [], mobFirst = []; for (const k of (th && th.enemies) || []) { const e = ENEMIES[k]; if (e && e.img) { mobFirst.push(e.img + "$", e.img + "_a_idle$", e.img + "_a_walk$"); mobLate.push(e.img); } } { const mi = P.indexOf("@MOBS@"); if (mi >= 0) P.splice(mi, 1, ...mobFirst); else P.push(...mobFirst); } /* 12-11 Fable 2차: 요괴 이름 앞부분으로 찾으면 공격·쓰러짐 큰 띠까지 먼저 풀어 상한이 차고 첫 방 요괴가 0/9 준비 → 서기·걷기만 먼저, 나머지 동작은 방·효과 뒤 */
  const bosses = Object.keys(BOSSES).filter((k) => BOSSES[k].fl === f || (G.mode === "raid" && !BOSSES[k].mid));
  if (bgR) P.push("room_" + bgR + "_1$", "room_" + bgR + "_2$"); P.push("wall_f" + f, ...(bgR ? [] : ["room_f" + f]), "deco_f" + f, "prop_f" + f, "f" + f); /* 12-03 방·벽을 우두머리보다 먼저(늘 보임) */
  P.push("cvfx_hit", "cvfx_mob", "fx_", "vfx_", "sign_", "door", "trap", "chest", "npc_", "obj_", "well", "lantern", "cvfx_btel_", "cvfx_pet", "cvfx_sum"); /* 12-01 메뉴 그림(ui_)·아이콘(ic_ bn_ emo_ cur_)은 빼기 — 작은 것은 브라우저가 알아서 */ /* 12-04: 4GB 폰 120MB 상한에서 효과 그림이 먼저 차 이 장 요괴가 하나도 안 풀리던 것 → 요괴·방을 효과보다 먼저 */
  if (G.mode === "story" && G.floor === 1 && typeof STORY7 !== "undefined" && STORY7) P.push("b_seongju_a_idle", "b_seongju_a_walk", "b_seongju_a_attack", "b_seongju_a_hurt"); for (const k of bosses) { const d = BOSSES[k]; if (!d) continue; const im = d.img || k; P.push(im + "_a_idle", im + "_a_walk", im + "_a_attack", im + "_a_hurt", "cvfx_bp_" + im, "cvfx_btel_" + im); } /* 12-03 이 층 우두머리 후보(10마리)는 기본 동작만 — 나머지(어지러움·기술·쓰러짐·효과)는 그 우두머리가 나올 때 warmBoss */
  P.push("sc_f" + f + "_"); if (bgR) P.push("room_" + bgR + "_"); if (th && th.boss) P.push(th.boss + "_a_idle", th.boss + "_a_walk"); P.push(...heroLate); P.push(...mobLate); /* 12-11: 영웅 다른 방향(8방향 서기만 39MB)은 요괴 서기·걷기 뒤로 */ WARM_P = P; /* 12-01 이번 층 방만 (예전엔 다섯 층 방·벽 전부) */
  for (const k of [...WARMED]) if (!P.some((p) => k.startsWith(p))) unBitmap(k); // 지난 장 그림은 되돌려 메모리 비움
  return warmKeys(P);
}
/* 12-31 이야기 새 장: 장 사이 장면이 나오는 동안 지난 장 바닥·우두머리 그림을 비우고 다음 장 바닥부터 풀어 둠(2장 바닥이 상한 400MB 에 밀려 한 번도 안 풀리던 것) */
function preChapter() {
  const g0 = G, f0 = G && G.floor; if (!G || G.mode !== "story" || !G.p) return;
  const pk = "f" + (chFi(f0) + 1), th = theme(), R = "room_" + (th.bgRoom || th.room) + "_", two = (k) => k === R + "1" || k === R + "2"; two._tag = "pre:" + R; /* 묶음 전체(우두머리까지)를 기다리면 느린 기기에서 바닥이 10초 넘게 늦음 → 바닥 두 장만 먼저 */
  Promise.resolve(needPack(pk, two)).then(() => {
    if (G !== g0 || G.over || G.floor !== f0) return;
    const A = (typeof ASSETS !== "undefined" && ASSETS.img) || {};
    for (const k of Object.keys(IMG)) if (IMG[k] && IMG[k]._bm && ((bigBg(k) && !k.startsWith(R)) || /^b_/.test(k))) unBitmap(k);
    for (const k of [R + "1", R + "2"]) if (k in A || k in IMG) { WARMED.add(k); toBitmap(k); }
    return Promise.resolve(needPack(pk)).then(() => { if (G === g0 && !G.over && G.floor === f0) warmRun(); });
  }).catch(() => { });
}
function loadImages() { } // 11-20 2.3: IMG 가 필요할 때 만듦 (위 Proxy)

/* 12-31 디렉터: 피해가 없는 기술·품속 물건(회복·보호막·이동·소환)은 단이 올라도 그대로였음 → 한 단마다 대기 시간 -7%(5단 -28%, 피해 기술 5단 1.4배와 비슷). 무적은 길어도 전체의 40% 까지 */
const LV_CD = 0.07, INV_UP = 0.4;
const noDmg = (d) => !!d && !!d.fx && !d.fx.some(dmgFx);
const lvCd = (d, lv) => (lv > 1 && noDmg(d) ? 1 - LV_CD * (lv - 1) : 1);
const invMin = (d) => (noDmg(d) ? Math.max(0, ...d.fx.map((f) => (f.t === "buff" && f.inv ? (f.dur || 0) / INV_UP : 0))) : 0);
let G = null;           // 현재 원정 상태
let cv, ctx, lightCv, lctx, view = { s: 1, ox: 0, oy: 0 };
// 조작: WASD 이동, 왼쪽 클릭 공격(커서 조준), 1~4 기술, 스페이스 품속 물건
const MOBILE_ONLY = !(location.protocol === "file:" || /^(localhost|127.0.0.1|[::1])$/.test(location.hostname)); // 11-27 모바일로만 출시: 실제 주소에서는 언제나 휴대폰 화면
const IS_TOUCH = MOBILE_ONLY || (() => { try { return matchMedia("(pointer: coarse)").matches || "ontouchstart" in window; } catch (e) { return false; } })(); // 11-19
const input = { mx: RW / 2, my: RH / 2, mouseT: -1e9, moveHeld: false, atkHeld: false, touch: false, kx: 0, ky: 0, keys: {} };
const ctrlOf = (u) => u.ctrl || (u === G.p ? input : null);

// ---------- 능력치 ----------
function sumMods(list) { const m = {}; for (const mm of list) if (mm) for (const k in mm) m[k] = (m[k] || 0) + mm[k]; return m; }
function buffSum(u, k) { let s = 0; for (const b of u.buffs) if (b[k]) s += b[k] === true ? 1 : b[k]; return s; }
function hasBuff(u, k) { return u.buffs.some((b) => b[k]); }
function recalc(u) {
  const m = sumMods([...u.baseMods, ...u.boons.map((k) => BOONS[k].m), ...(u.jobs || []).map((j) => j.m)]);
  for (const k in STAT_CAP) if (m[k] > STAT_CAP[k]) { (u.capped = u.capped || {})[k] = 1; m[k] = STAT_CAP[k]; }
  for (const k in SOFT_CAP) if (m[k] > SOFT_CAP[k]) m[k] = SOFT_CAP[k] + (m[k] - SOFT_CAP[k]) * 0.5;
  u.m = m;
  const lvG = u.lvl - 1, star = (1 + 0.04 * (u.enh || 0)) * ((GRADE_INFO[CHAR_GRADE[u.id]] || GRADE_INFO.C).mul);
  const ratio = u.maxHp ? u.hp / u.maxHp : 1;
  u.maxHp = Math.round(u.def.hp * (1 + 0.085 * lvG) * (1 + (m.hp || 0)) * star * (u.hpMul || 1));
  u.hp = Math.min(u.maxHp, Math.max(1, Math.round(u.maxHp * ratio)));
  u.atkBase = u.def.atk * (1 + 0.075 * lvG) * (1 + (m.atk || 0)) * star * (u.atkMul || 1);
  u.spdBase = u.def.spd * (1 + (m.spd || 0));
  u.crit = 0.05 + (m.crit || 0); u.critdmg = 1.6 + (m.critdmg || 0);
  u.drBase = clamp(m.dr || 0, -0.5, STAT_CAP.dr); u.cdr = clamp(m.cdr || 0, 0, STAT_CAP.cdr); u.as = m.as || 0; u.ls = m.ls || 0;
  u.light = m.light || 0;
}
const atkOf = (u) => (u.kind === "hero" ? u.atkBase * (1 + buffSum(u, "atk")) : u.owner ? atkOf(u.owner) : u.dmg);
const spdOf = (u) => (u.kind === "hero" ? u.spdBase * (1 + buffSum(u, "spd")) : u.spd * (curseOn("haste") && u.team === 1 ? 1.2 : 1)) * (u.slowT > 0 ? 1 - u.slow : 1);
function drMul(u) { let r = 1 - (u.drBase || 0); for (const b of u.buffs) if (b.dr) r *= 1 - b.dr; for (const z of G.zones) if (z.guard && z.team === u.team && Math.hypot(u.x - z.x, u.y - z.y) < z.r) r *= 1 - z.guard; return Math.max(0.15, r); } // 11-27 함께하기에서 "공격이 안 들어간다": 내 감소·버프·친구의 수호 장판이 곱해져 피해가 5% 아래로 떨어지던 것 → 모두 합쳐 최대 85%까지만

// ---------- 유닛 만들기 ----------
function makeHero(cid, o) {
  const form = o.form || null, def = charDef(cid, form);
  const u = { kind: "hero", team: o.team || 0, id: cid, form, def, el: nearEl(def.col), art: charArt(cid, form), x: o.x || RW / 2, y: o.y || RH / 2, r: 22, lvl: o.lvl || 1, exp: 0,
    hp: 1, maxHp: 0, shield: 0, buffs: [], boons: [], baseMods: [...(o.mods || []), (ROLE_MODS[ROLE_OF(def.range)] || {}).m].filter(Boolean), enh: o.enh || 0, hpMul: o.hpMul, atkMul: o.atkMul,
    cd: { B: 0, Q: 0, W: 0, E: 0, R: 0, A: 0 }, active: null, tx: null, ty: null, vx: 0, vy: 0, face: 0, flip: false, alive: true,
    stunT: 0, slowT: 0, slow: 0, invT: 0, hitT: 0, dash: null, moveT: 0, revive: 0, nextCrit: false, bot: !!o.bot };
  u.sk = {};
  ["Q", "W", "E", "R"].forEach((s, i) => {
    const eq = o.equip && o.equip[s];
    if (eq && SKILLS[eq]) { const sd = SKILLS[eq]; u.sk[s] = { ...sd, id: eq, icon: "gs_" + eq, pow: 1 + 0.1 * ((o.skillLv && o.skillLv[eq]) || 1) - 0.1 }; const lc = lvCd(sd, (o.skillLv && o.skillLv[eq]) || 1); if (lc < 1) { u.sk[s].cd0 = sd.cd; u.sk[s].cd = sd.cd * lc; } }
    else u.sk[s] = { ...def.sk[i], icon: "sk_" + cid + "_" + i, pow: 1 };
  });
  recalc(u); u.hp = u.maxHp;
  u.revive = (u.m.revive || 0);
  return u;
}
// 엘리트 특성 (11-16): 엘리트마다 하나 — 이름이 머리 위에 보임
const AFFIX = { swift: { name: "신속", col: "#8fb3c8" }, iron: { name: "강철", col: "#c9d1da" }, split: { name: "분열", col: "#dbb0c2" }, burst: { name: "폭발", col: "#ff8a3c" }, regen: { name: "재생", col: "#9fb67a" },
  vamp: { name: "흡혈", col: "#ff4d6d" }, shield: { name: "보호막", col: "#d9a441" }, blink: { name: "순간이동", col: "#a8b5bf" } }; // 11-18 특성 3종 추가
function makeMob(type, mul, elite) {
  const m_ = makeMob0(type, mul, elite); if (m_.affix === "swift") m_.spd *= 1.45; if (elite && G && G.p) sfx("elite"); return m_;
}
function makeMob0(type, mul, elite) {
  const d = ENEMIES[type], s = elite ? 1.35 : 1;
  return { kind: "mob", team: 1, type, def: d, img: d.img, x: 0, y: 0, r: d.r * s, hp: d.hp * mul.hp * (elite ? 3.2 : 1), maxHp: d.hp * mul.hp * (elite ? 3.2 : 1),
    dmg: d.dmg * mul.dmg * (elite ? 1.3 : 1), spd: d.spd * (elite ? 1.08 : 1) * (mul.spd || 1), elite: !!elite, alive: true, buffs: [], st: "idle", t: rnd(0.3, 1.2),
    stunT: 0, slowT: 0, slow: 0, kx: 0, ky: 0, hitT: 0, markT: 0, mark: 0, burn: null, flip: false, ph: Math.random() * 6, exp: d.exp * (elite ? 4 : 1), spawnT: 0.6,
    affix: elite ? pick(Object.keys(AFFIX)) : null };
}
const BOSS_HP_MUL = 2.6;
/* 12-25 GPT(프로듀서) 결정: 이야기 모드 마지막 우두머리가 강화 조합에 따라 4~26초로 들쭉날쭉 → 체력 구간마다 넘친 피해를 막고 0.5초 무적 뒤 바로 다음 공격을 보여 줌. 장별 구간 */
const bossGates = (mini) => (mini || !G || G.mode !== "story" || window.__bgate === 0 ? null : G.floor <= 3 ? [0.495] : G.floor <= 6 ? [0.65, 0.3] : [0.75, 0.495, 0.25]);
/* 12-25 GPT 결정: 이야기 4~7장 우두머리 체력 배수(10판 시험), 전환 뒤 예고 공격 하나를 보여 주는 동안(최대 2초) 받는 피해 70% 감소. 피해 상한은 안 씀 */
const BOSS_CH_MUL = { 2: 2.8, 3: 5, 4: 3.4, 5: 3, 6: 1.25, 7: 1.1 }, MID_CH_MUL = { 2: 2.8, 3: 5, 4: 4.8, 5: 6.5, 6: 5, 7: 2.2 }, chHpMul = (mini) => (G && G.mode === "story" && window.__bchm !== 0 ? (mini ? MID_CH_MUL : BOSS_CH_MUL)[Math.min(7, G.floor)] || 1 : 1), GATE_DR = 1; /* 12-26 GPT(방향) 3차: 중간 우두머리와 장 우두머리 배수를 나눔. 목표 장 1~3장 25~40초·4~6장 25~35초·7장 30~50초, 중간 4~6장 15~20초. 7장은 위험해서(체력 6%) 낮춤. 확정값 아님 */
function makeBoss(key, mul, mini) {
  const lfl = G && typeof STORY7 !== "undefined" && STORY7 && typeof chFi === "function" ? chFi(G.floor) + 1 : G && G.floor, lateB = G && G.mode === "story" && lfl >= 3 ? 1 + 0.6 * (lfl - 2) : 1; // 11-19 5배속 봇: 3~5층 우두머리 6~12초 → 3층 ×1.6, 4층 ×2.2, 5층 ×2.8
  const d = BOSSES[key], hp = d.hp * mul.hp * BOSS_HP_MUL * (mini ? 0.5 : 1) * lateB * chHpMul(mini); // 11-17 플레이 로봇: 우두머리가 5~11초에 쓰러져 패턴을 못 봄 → 2.6배 (성공작 우두머리 1분 안팎)
  const own = ASSETS.meta && ASSETS.meta[key]; if (!own && ASSETS.packs && d.fl) needPack("f" + d.fl);
  return { kind: "boss", team: 1, type: key, def: d, img: own || !d.art ? key : d.art, fx: d.art || key, name: mini ? "중간 우두머리 · " + d.name : d.name, x: RW / 2, y: BT + 200, r: d.r * (mini ? 0.85 : 1),
    hp, maxHp: hp, dmg: d.dmg * mul.dmg * (mini ? 0.8 : 1), spd: d.spd, alive: true, buffs: [], st: "move", t: 1.6, pi: 0, mini: !!mini, born: G ? G.time : 0, gates: bossGates(mini), gates0: (bossGates(mini) || []).slice(), gateT: 0,
    stunT: 0, slowT: 0, slow: 0, kx: 0, ky: 0, hitT: 0, markT: 0, mark: 0, burn: null, flip: false, ph: 0, exp: mini ? 40 : 90, spawnT: 1.0 };
}

// ---------- 원정 시작 ----------
function newRun(opt) {
  if (window._rndOrig) { Math.random = window._rndOrig; window._rndOrig = null; }
  if (opt.daily && typeof mulberry === "function") { window._rndOrig = Math.random; Math.random = mulberry(opt.daily.seed); } // 11-18 오늘의 괴담: 같은 날엔 같은 미궁
  if (!CHAR[opt.char]) opt.char = "musa"; /* 11-16 안전장치 */
  if (typeof keepAwake === "function") keepAwake(true);
  if (typeof analyticsInit === "function") { analyticsInit(); track("run_start", { mode: opt.mode, char: opt.char, floor: opt.floor || 1, diff: opt.diff, multi: !!opt.multi }); } liveMark({ mode: opt.mode, floor: opt.floor || 1, stage: 1, char: opt.char, multi: !!opt.multi });
  const S = SAVE;
  const form = CHAR[opt.char].forms ? pick(Object.keys(CHAR[opt.char].forms)) : null;
  const mods = [], arts = S.equip.arts.filter(Boolean);
  if (opt.mode !== "duel") {
    for (const a of arts) { const A = ARTIFACTS[a], lv = S.arts[a] || 1; if (A) mods.push(scaleMods(A.m, 1 + 0.2 * (lv - 1))); }
    if (S.equip.pet && PETS[S.equip.pet] && PETS[S.equip.pet].m) mods.push(scaleMods(PETS[S.equip.pet].m, 1 + 0.2 * ((S.pets[S.equip.pet] || 1) - 1)));
    if (S.equip.title && TITLES[S.equip.title]) mods.push(TITLES[S.equip.title].m);
  }
  if (opt.mode !== "duel" && !opt.multi && typeof altarMods === "function") mods.push(...altarMods()); // 11-18 혼불 제단 영구 강화
  if (opt.daily) for (const r of opt.daily.rules) if (r.m) mods.push(r.m);
  if (opt.mode !== "duel" && !opt.multi && typeof mastMods === "function") mods.push(...mastMods(opt.char)); // 11-18 영웅 숙련도
  const startLv = opt.mode === "story" ? 1 + (opt.floor - 1) * 8 : opt.mode === "duel" ? 10 : opt.mode === "raid" ? 12 : opt.mode === "dev" || opt.mode === "practice" ? 20 : 1;
  const p = makeHero(opt.char, { form, lvl: startLv, mods, enh: (S.enh && S.enh[opt.char]) || 0, equip: S.skillEquip[opt.char], skillLv: S.skills, x: RW / 2, y: RH / 2 + 120 });
  G = { mode: opt.mode, floor: opt.floor || 1, stage: 1, p, units: [p], projs: [], zones: [], tele: [], fx: [], parts: [], texts: [], drops: [], orbs: [], timers: [],
    time: 0, shake: 0, paused: false, over: false, goldRun: 0, rooms: new Map(), cur: null, roomT: 0, stageHit: false, kills: 0, goldGot: 0, coinGot: 0, roomsCleared: 0,
    endlessN: 0, trans: null, banner: null, opt, unlocksAtStart: Object.keys(S.chars).length, levelQueue: 0, bossUnit: null, duel: null, lightT: 0 };
  if (opt.mode === "endless" && !opt.multi && !opt.daily) { G.wkCurse = wkCurse(); if (G.wkCurse) setTimeout(() => { if (G && !G.over && CURSES[G.wkCurse] && typeof UI !== "undefined") G.codexNote = { t0: G.time, n: 1, text: `이번 주 기세 · ${CURSES[G.wkCurse].name}(${CURSES[G.wkCurse].desc}) · 보상 1.25배`, dur: 4.2 }; }, 2200); } /* 12-05 Gemini 인게임 검수: 전투 가운데를 덮던 큰 알림 → 위쪽 얇은 띠 */
  if (typeof altarStart === "function") altarStart(p, opt); // 11-18 제단: 시작 엽전·다시 뽑기·넷째 부적
  S.stats.modes = S.stats.modes || {}; S.stats.modes[opt.mode] = 1; saveGame();
  if (opt.mode !== "duel" && S.equip.pet && PETS[S.equip.pet]) addPet(p, S.equip.pet, S.pets[S.equip.pet] || 1);
  if (opt.multi) { NET.makeGuestHero(opt, startLv); NET.roomSent = null; NET.send({ t: "start", mode: opt.mode, floor: opt.floor || 1 }); SAVE.stats.multiPlays = (SAVE.stats.multiPlays || 0) + 1; }
  G.midnight = new Date().getHours() === 0 && opt.mode !== "duel"; // 이스터 에그: 자정의 미궁
  if (opt.resume) { const R = opt.resume; G.stage = R.stage || 1; p.lvl = R.lvl || p.lvl; p.exp = R.exp || 0; p.boons = (R.boons || []).slice(); p.jobs = []; for (const j of R.jobs || []) applyJob(p, Object.assign({}, j, { tier: j.tier != null ? j.tier : p.jobs.length }), true); p.gold = R.gold || 0; if (R.active) p.active = R.active; p.actLock = !!R.actLock; p.shopItems = (R.shop || []).filter((k) => SHOP_ITEMS[k]); for (const k of p.shopItems) p.baseMods.push(SHOP_ITEMS[k].m); p.evMods = (Array.isArray(R.ev) ? R.ev : []).filter((m) => m && typeof m === "object"); p.baseMods.push(...p.evMods); p.revive = R.revive != null ? +R.revive || 0 : (p.revive || 0) + (p.boons.includes("phoenixPerk") ? 1 : 0); if (R.rr != null) G.rerolls = +R.rr || 0; p.oneHit = +R.oneHit || 0; recalc(p); p.hp = p.maxHp;
    if (R.run) { G.kills = R.run.kills || 0; G.roomsCleared = R.run.rooms || 0; G.bossKills = R.run.bossKills || 0; G.bossAtStart = Math.max(0, (SAVE.stats.bosses || 0) - G.bossKills); /* 이어하기 앞에서 잡은 우두머리도 혼불·숙련에 셈 */ G.coinGot = R.run.coinGot || 0; } if (Array.isArray(R.taboo)) opt.taboo = R.taboo.filter((k) => CURSES[k]); G.resumed = true; }
  warmRun(); // 첫 화면에 그릴 그림부터 바로 풀기 시작 (11-14 렉)
  if (opt.mode !== "duel") { jobCatchUp(p); if (G.p2 && G.p2.remote) jobCatchUp(G.p2); }
  if (opt.mode === "story") { S.stats.story_start = 1; startStage(); }
  else if (opt.mode === "endless") { G.floor = 1; startEndless(); }
  else if (opt.mode === "raid") startRaid();
  else if (opt.mode === "dev") startDev();
  else if (opt.mode === "practice") startPractice();
  else startDuel();
  if (opt.resume && opt.resume.hpR > 0 && opt.resume.hpR < 1 && p.maxHp) p.hp = Math.max(1, Math.round(p.maxHp * Math.max(0.3, Math.min(1, +opt.resume.hpR)))); /* 12-11 Fable: 앱을 내렸다 켜면 체력 가득으로 관문 다시 하던 것 — 저장한 체력 비율(최소 30%)로 */
  UI.onRunStart();
  setTimeout(warmRun, 50); if (typeof resize === "function") resize(); // 저사양 모드(dpr 1)가 판 시작에 바로 적용되게 (11-14)
  if (!opt.multi && ["Q", "W", "E", "R"].some((s) => isPlaceFx(slotFx(p, s)))) setTimeout(() => { if (G && !G.over) UI.tip("place"); }, 8000);
  if (!opt.multi && opt.mode !== "duel") setTimeout(() => { if (G && !G.over) UI.tip("map"); }, 20000);
  if (G.midnight) setTimeout(() => { if (G) G.banner = { text: "🌙 자정의 미궁", sub: "자정에만 열리는 푸른 등불: 엽전 +30%", t: 3.5 }; }, 3200);
}
function scaleMods(m, k) { const o = {}; for (const x in m) o[x] = x === "revive" ? m[x] : m[x] * k; return o; }

// 난이도: 층·관문이 오를수록 강해짐 (이전판보다 가파르게)
function diffMul() {
  const m = diffBase(), D = (G.mode === "story" || G.mode === "endless") && DIFF[(G.opt && G.opt.diff) || "normal"];
  if (D && !(D === DIFF.normal && (G.mode === "story" ? G.floor <= 1 : (G.endlessN || 0) < 10))) { m.hp *= D.hp; m.dmg *= D.dmg; } // 11-21 보통 1.1/1.12 — 1장(무한은 처음 10방)은 예전 그대로: 초보 원거리 봇이 1장 첫 관문에서 3번 다 쓰러짐(예전 값이면 1-5까지)
  const dh = typeof dailyRule === "function" && dailyRule("hp"); if (dh) { m.hp *= dh; m.dmg *= dailyRule("dmg") || 1; }
  const n = partyN(); if (n > 1) { m.hp *= 1 + PARTY_HP * (n - 1); m.dmg *= 1 + PARTY_DMG * (n - 1); m.party = n; } // 사용자 요청 11-12: 인원수만큼 강해짐
  return m;
}
// 협동 인원수 (대전 제외): 같은 편 플레이어 영웅 중 나가지 않은 수
const PARTY_HP = 0.7, PARTY_DMG = 0.15, PARTY_CNT = 0.3;
function partyN() { if (!G || G.mode === "duel" || !G.opt || !G.opt.multi) return 1; return Math.max(1, G.units.filter((u) => u.kind === "hero" && u.team === 0 && !u.left && (u === G.p || u.remote)).length); }
const diffRw = () => (G && (G.mode === "story" || G.mode === "endless") && DIFF[(G.opt && G.opt.diff) || "normal"] ? DIFF[(G.opt && G.opt.diff) || "normal"].rw : 1);
function diffBase() { // 11-25 사용자: 무한의 방 처음 10방은 체력·공격 0.75배에서 시작해 10방째에 원래대로(원거리 영웅이 첫 방에서 쓰러지던 문제)
  if (G.mode === "endless") { const n = G.endlessN, ease = n < 10 ? 0.75 + n * 0.025 : 1; return { hp: Math.pow(1.5, n / 8) * (1 + n * 0.02) * ease, dmg: Math.pow(1.28, n / 8) * ease, spd: 1 + Math.min(0.25, n * 0.006), tier: Math.floor(n / 8) }; }
  const f = typeof STORY7 !== "undefined" && STORY7 && G.mode === "story" && typeof storyLen === "function" ? (G.floor - 1) * 4 / Math.max(1, storyLen() - 1) : G.floor - 1, s = G.stage - 1; /* 12-18 7장 켬: 장 번호(1~7)를 그대로 쓰면 7장 요괴가 옛 5층보다 체력 3.4배·공격 2.8배(수련 49 영웅이 첫 방에서 1초 만에 쓰러짐) → 7장을 옛 1~5층 곡선에 고르게 펼침(1장=1층, 7장=5층) */
  if (G.mode === "raid") { const n = G.raidN || 0; return { hp: 1.4 * Math.pow(1.45, n), dmg: 1.2 * Math.pow(1.22, n), spd: 1 + n * 0.04, tier: n }; } // 11-20 첫 우두머리에서 S급도 자주 쓰러져 1.6/1.3 → 1.4/1.2 (우두머리 사이 보부상이 생겨 뒤로 갈수록 정비 가능)
  const late = Math.max(0, f - 1); /* 12-18 Fable round33: STORY7 은 f 가 소수라 'f >= 2 ? f - 1 : 0' 이 3→4장에서 체력 1.78배로 튐 → 이어지게(정수 층은 같은 값) */ // 11-19 5배속 봇: 3층부터 우두머리가 8~18초 만에 쓰러지고 체력 90% 유지 → 2차 측정도 2층부터 피해 0 → 층마다 체력·공격 +30% (3층부터, 초보 봇도 3~4층이 1~2층보다 쉬웠음)
  return { hp: Math.pow(1.6, f) * (1 + 0.07 * s) * (1 + 0.3 * late), dmg: Math.pow(1.45, f) * (1 + 0.045 * s) * (1 + 0.3 * late), spd: 1 + f * 0.05 + s * 0.008, tier: f }; // 11-17 dmg 1.33→1.45: 3층부터 체력이 거의 안 줄던 문제(플레이 로봇)
}
const theme = () => { const L = G.mode === "story" ? storyFloors() : FLOORS; return L[(G.mode === "endless" ? (G.eFloor || 1) - 1 : G.floor - 1) % L.length]; };

// ---------- 관문 지도 (스토리) ----------
const DIRS = { N: [0, -1], S: [0, 1], W: [-1, 0], E: [1, 0] }, OPP = { N: "S", S: "N", W: "E", E: "W" };
const keyOf = (x, y) => x + "," + y;
function newRoom(x, y, type) { return { x, y, type, links: {}, visited: false, cleared: false, spawned: false, obs: [], haz: [], decor: [], deco3: [], cache: null, bg: rint(1, 2), seed: Math.random() }; }
// 저주 굴리기 (스토리·무한의 방 공통, 관문마다)
function rollCurse(none) {
  const prev = G.curse; let c = null;
  if (!none && !prev) { const gp = G.curseGap || 0, p = gp >= CURSE_SURE_N ? 1 : gp >= CURSE_PITY_N ? CURSE_PITY_P : CURSE_P; if (Math.random() < p) c = pick(Object.keys(CURSES).filter((k) => k !== G.lastCurse && k !== G.wkCurse)); }
  G.curse = c; G.curseGap = c ? 0 : (G.curseGap || 0) + 1;
  if (c) { G.lastCurse = c; SAVE.stats.curses = (SAVE.stats.curses || 0) + 1; }
  return c;
}
const curseSub = () => `${CURSES[G.curse].name}: ${CURSES[G.curse].desc} · 대신 경험치·엽전 1.5배`;
// 스토리 저장 (사용자 요청 11-13): 관문 시작마다 자동 저장 + 멈춤 메뉴 '저장하고 나가기'. 레벨·경험치·패시브·전직·엽전·품속 물건·상점 물건·성적까지
function storySnap() {
  const p = G.p;
  return { char: G.opt.char, floor: G.floor, stage: G.stage, diff: G.opt.diff || "normal", lvl: p.lvl, exp: p.exp, boons: p.boons.slice(), jobs: p.jobs || [], gold: p.gold || 0,
    active: p.active ? { k: p.active.k, lv: p.active.lv } : null, actLock: !!p.actLock, shop: (p.shopItems || []).slice(), hpR: p.maxHp ? Math.max(0.3, p.hp / p.maxHp) : 1, revive: p.revive || 0, rr: G.rerolls || 0, ev: (p.evMods || []).slice(), oneHit: p.oneHit || 0, taboo: Array.isArray(G.opt.taboo) ? G.opt.taboo.slice() : [], /* 12-30: 이어하기 하면 불사조·저승사자 부활과 괴이한 방 효과가 사라지고, 쓴 장비 부활·다시 뽑기는 다시 차던 것 */
    run: { kills: G.kills, rooms: G.roomsCleared, bossKills: G.bossKills || 0, coinGot: G.coinGot || 0 }, at: Date.now() };
}
/* 12-04 Gemini 39차: 판이 끝나지 않은 채 앱이 죽으면(웹뷰 강제 종료) 통계에 안 남음 → 판 도는 동안 표시를 남기고, 다음에 켤 때 남아 있으면 보고 */
function liveMark(o) { try { const L = JSON.parse(localStorage.getItem("ygr_live") || "null") || {}; Object.assign(L, o, { t: Date.now(), bg: 0 }); if (!L.t0) L.t0 = Date.now(); L.dm = navigator.deviceMemory || 0; L.ver = typeof GAME_VERSION !== "undefined" ? GAME_VERSION : ""; L.gfx = (SAVE && SAVE.settings && SAVE.settings.gfx) || ""; L.gl = typeof GLR !== "undefined" && !!GLR.ok; localStorage.setItem("ygr_live", JSON.stringify(L)); } catch (e) { } }
function liveClear() { try { localStorage.removeItem("ygr_live"); } catch (e) { } }
function startStage() {
  try { if (G && G.p) liveMark({ floor: G.floor, stage: G.stage }); } catch (e) { }
  if (G.mode === "story" && !G.opt.multi && !G.opt.daily) { SAVE.resume = storySnap(); saveGame(); }
  { const pf = G.mode === "story" ? chFi(G.floor) + 1 : G.floor; needPack("f" + pf, floorNow); needPack("mob3d", floorMobs(pf)); /* 12-14 바로 시작하는 길(함께하기 방장·이어하기)은 시작 화면을 안 거쳐 요괴 동작 띠를 안 받던 것 → 정지 그림·떠 보임 */ if (pf < 5) needPack("f" + (pf + 1), LATER); } if (G.p) needPack(charPack(G.p.id)); needPack("bossa", LATER); /* 11-18 바로 시작하는 길(시험·이어하기)에서도 영웅 동작 묶음 */ if (G.stage === 1 && G.time > 1) { const g0 = G, f0 = G.floor; for (const ms of [50, 8000]) setTimeout(() => { try { if (G === g0 && !G.over && G.floor === f0) warmRun(); } catch (e) { } }, ms); } /* 12-30: 이 호출이 11-18부터 줄 중간 주석에 먹혀, 이야기 새 장에서 그 장 그림을 미리 풀지 않고 지난 장 그림도 안 비우던 것(3~7장 방 그림 준비 0장) → 되살림 */
  G.rooms = new Map(); G.stageHit = false;
  const n = Math.min(12, 5 + G.floor + Math.ceil(G.stage / 2));
  const start = newRoom(0, 0, "start"); G.rooms.set("0,0", start);
  const list = [start];
  let guard = 0;
  while (list.length < n && guard++ < 999) {
    const from = pick(list), dk = pick(Object.keys(DIRS)), [dx, dy] = DIRS[dk];
    const nx = from.x + dx, ny = from.y + dy, k = keyOf(nx, ny);
    if (G.rooms.has(k) || Math.abs(nx) > 4 || Math.abs(ny) > 3) continue;
    const r = newRoom(nx, ny, "fight"); G.rooms.set(k, r); list.push(r);
    from.links[dk] = k; r.links[OPP[dk]] = keyOf(from.x, from.y);
  }
  // 거리 계산 → 가장 먼 방이 우두머리
  const dists = new Map([["0,0", 0]]), q = ["0,0"];
  while (q.length) { const k = q.shift(), r = G.rooms.get(k); for (const d in r.links) { const k2 = r.links[d]; if (!dists.has(k2)) { dists.set(k2, dists.get(k) + 1); q.push(k2); } } }
  const others = list.slice(1).sort((a, b) => dists.get(keyOf(b.x, b.y)) - dists.get(keyOf(a.x, a.y)));
  others[0].type = G.stage % 5 === 0 ? "boss" : "exit";
  const leaves = others.slice(1).filter((r) => Object.keys(r.links).length === 1);
  const rest = others.slice(1);
  const take = (arr) => { const r = arr.find((x) => x.type === "fight"); return r; };
  const tr = take(leaves) || take(rest); if (tr) tr.type = "treasure";
  if (Math.random() < 0.55) { const sh = take(rest.slice().sort(() => Math.random() - 0.5)); if (sh) sh.type = "shop"; }
  if (Math.random() < 0.5 + G.floor * 0.05) { const rr = take(rest.slice().sort(() => Math.random() - 0.5)); if (rr) rr.type = "rest"; }
  if ((G.stage >= 2 || G.floor >= 2) && Math.random() < 0.5) { const ev = take(rest.slice().sort(() => Math.random() - 0.5)); if (ev) ev.type = "event"; } // 11-18 괴이한 방
  for (const r of rest) if (r.type === "fight" && Math.random() < 0.06 + G.floor * 0.05) r.type = "elite";
  if (G.stage >= 2 && !G.opt.multi) for (const r of rest) if (r.type === "fight" && Math.random() < 0.16) r.trial = true; // 11-18 시련의 방
  if (G.stage >= 2 && Math.random() < 0.5) { const t2 = take(rest.slice().sort(() => Math.random() - 0.5)); if (t2) t2.type = "treasure"; }
  rollCurse((G.floor === 1 && G.stage === 1) || G.stage === STAGES_PER_FLOOR);
  enterRoom("0,0", null);
  UI.music(theme().bgm);
  G.banner = G.curse ? { text: `${CURSES[G.curse].ic} 저주 받은 관문`, sub: curseSub(), t: 3.5, boss: true } : { text: `${G.floor}장 · ${theme().name}`, sub: `${G.stage} 관문${G.stage === STAGES_PER_FLOOR ? " · 장 우두머리" : ""} · ${YOKAI_EL[stElI()].n} 기운 · ${YOKAI_EL[stElI()].strong.map((e) => EL_NAME[e]).join("·")}에 약해요`, t: 3.4 };
  if (!G.opt.multi && (G.floor > 1 || G.stage >= 3)) setTimeout(() => { if (G && !G.over) UI.tip("elem"); }, 3800);
  const sc = G.stage === 3 ? `f${G.floor}_s3` : G.stage === 5 ? `f${G.floor}_mid` : G.stage === 7 ? `f${G.floor}_s7` : G.stage === STAGES_PER_FLOOR ? `f${G.floor}_boss` : null; // 11-19 2.2 이야기가 주, 전투는 사이사이
  if (sc && STORY[sc] && !G.opt.multi && !(SAVE.story.seen || {})[sc]) { SAVE.story.seen = SAVE.story.seen || {}; SAVE.story.seen[sc] = 1; saveGame(); setTimeout(() => { if (G && !G.over) UI.story(sc, () => { if (G) G.paused = false; }); }, 600); }
}

// ---------- 무한의 방 ----------
const E_ROOMS = 3; // 관문마다 일반 방 수 (그다음 우두머리 방)
function startEndless() {
  G.rooms = new Map(); G.endlessN = 0; G.eFloor = 1; G.eStage = 1; G.eRoom = 0; G.eBossDone = false; G.eNext = null;
  G.eOrder = FLOOR_BOSSES.slice().sort(() => Math.random() - 0.5);
  const s = newRoom(0, 0, "start"); G.rooms.set("0,0", s);
  makeEndlessExits(s, null);
  enterRoom("0,0", null);
  UI.music("endless");
  G.banner = { text: "무한의 방 · 1층 1관문", sub: "층마다 10관문 · 관문 끝마다 중간 우두머리 · 10관문에 층 우두머리", t: 3.2 };
}
function endlessType(n) {
  const r = Math.random();
  return r < 0.12 ? "elite" : r < 0.2 ? "rest" : r < 0.28 ? "event" : r < 0.38 ? "treasure" : r < 0.47 ? "shop" : "fight";
}
function makeEndlessExits(room, entry) {
  if (G.eBossDone) return;
  const sides = Object.keys(DIRS).filter((d) => d !== entry && !room.links[d]);
  sides.sort(() => Math.random() - 0.5);
  const bossNext = G.eRoom >= E_ROOMS; // 우두머리 차례에는 문을 하나만 (사용자 요청 11-11)
  const want = bossNext ? 1 : Math.random() < 0.35 ? 3 : 2;
  const nextN = G.endlessN + 1;
  let made = 0;
  for (const d of sides) {
    if (made >= want) break;
    const [dx, dy] = DIRS[d], k = keyOf(room.x + dx, room.y + dy);
    if (G.rooms.has(k)) continue;
    const t = bossNext ? "boss" : made === 0 ? "fight" : endlessType(nextN);
    const r = newRoom(room.x + dx, room.y + dy, t); G.rooms.set(k, r); if (bossNext && G.eStage < STAGES_PER_FLOOR) r.mid = true;
    room.links[d] = k; r.links[OPP[d]] = keyOf(room.x, room.y); made++;
  }
}

// ---------- 개발자 맵 (개발자 계정 전용, 사용자 요청 11-11) ----------
// 가운데 허브 → 위: 우두머리 6칸 / 오른쪽: 상점·보물·우물 / 왼쪽: 기술 확인(허수아비) / 아래: 품속 물건 진열(한 칸 12개)
function startDev() {
  G.rooms = new Map(); G.floor = 1;
  const add = (x, y, type, extra) => { const r = Object.assign(newRoom(x, y, type), extra || {}); G.rooms.set(keyOf(x, y), r); return r; };
  const link = (a, b, d) => { a.links[d] = keyOf(b.x, b.y); b.links[OPP[d]] = keyOf(a.x, a.y); };
  const hub = add(0, 0, "start", { devLabel: "개발자 허브" });
  let prev = hub; RAID_ORDER.forEach((k, i) => { const r = add(0, -1 - i, "boss", { devBoss: k, devLabel: "우두머리 · " + BOSSES[k].name }); link(prev, r, "N"); prev = r; });
  const shop = add(1, 0, "shop"), tre = add(2, 0, "treasure"), well = add(3, 0, "rest"); link(hub, shop, "E"); link(shop, tre, "E"); link(tre, well, "E");
  const sk = add(-1, 0, "devskill", { devLabel: "기술 확인 (허수아비)" }); link(hub, sk, "W");
  const acts = Object.keys(ACTIVES).sort((a, b) => ACTIVES[a].rar - ACTIVES[b].rar);
  prev = hub; for (let i = 0; i * 12 < acts.length; i++) { const r = add(0, 1 + i, "devact", { devActs: acts.slice(i * 12, i * 12 + 12), devLabel: `품속 물건 진열 ${i + 1}` }); link(prev, r, "S"); prev = r; }
  G.p.gold = 99999;
  enterRoom("0,0", null);
  G.banner = { text: "🛠 개발자 맵", sub: "위: 우두머리 · 오른쪽: 상점·보물·우물 · 왼쪽: 기술 확인 · 아래: 품속 물건 진열", t: 4 };
}
// 연습장 (모든 사용자, 사용자 요청 11-11): 허수아비 방 + 품속 물건 체험 방 2개, 모든 캐릭터 체험 가능, 기록·보상 없음
function startPractice() {
  G.rooms = new Map(); G.floor = 1;
  const add = (x, y, type, extra) => { const r = Object.assign(newRoom(x, y, type), extra || {}); G.rooms.set(keyOf(x, y), r); return r; };
  const link = (a, b, d) => { a.links[d] = keyOf(b.x, b.y); b.links[OPP[d]] = keyOf(a.x, a.y); };
  const hub = add(0, 0, "devskill", { devLabel: "연습장 · 허수아비" });
  const pool = ACT_KEYS.slice().sort(() => Math.random() - 0.5);
  const pickTier = (t, n) => pool.filter((k) => ACTIVES[k].rar === t).slice(0, n);
  const a1 = add(1, 0, "devact", { devActs: [...pickTier(1, 4), ...pickTier(2, 4), ...pickTier(3, 4)], devLabel: "품속 물건 체험 1" });
  const a2 = add(-1, 0, "devact", { devActs: [...pickTier(3, 3), ...pickTier(4, 5), ...pickTier(5, 3), Object.keys(BOSS_ACT).length ? BOSS_ACT[pick(Object.keys(BOSS_ACT))] : pickTier(4, 1)[0]], devLabel: "품속 물건 체험 2" });
  link(hub, a1, "E"); link(hub, a2, "W");
  enterRoom("0,0", null);
  G.banner = { text: "🎯 연습장", sub: "허수아비로 기술을 시험해 보세요 · 양옆 방에 품속 물건 체험 · 기록·보상 없음", t: 4 };
}
function spawnDummy(x, y) { const m = makeMob("slime", { hp: 1, dmg: 0 }, false); m.hp = m.maxHp = 2500; m.x = x; m.y = y; m.dummy = true; m.spawnT = 0.3; G.units.push(m); return m; } // 11-12: 예전엔 슬라임 체력×4000이라 거의 무적 → 2500 (짚신 해금: 200번 + 스토리 완료)
// ---------- 우두머리 토벌전 (사용자 요청 11-11): 우두머리 6마리 연달아, 사이에 회복·강화, 잡을 때마다 은전 ----------
function startRaid() {
  G.rooms = new Map(); G.raidN = 0; G.floor = 5;
  const r = newRoom(0, 0, "raid"); r.cleared = true; G.rooms.set("0,0", r);
  enterRoom("0,0", null); G.p.x = RW / 2; G.p.y = BB - 120;
  for (let i = 0; i < 3; i++) takeBoon(G.p, rollBoons(1, 12)[0]);
  G.banner = { text: "우두머리 토벌전", sub: `우두머리 ${RAID_ORDER.length}마리를 차례로 · 사이마다 보부상과 다음 우두머리 홍살문`, t: 3, boss: true };
  schedule(3.2, raidNext);
}
function raidBreak() {
  const r = G.cur; r.reN = 0;
  if (shopNpc()) { r.stock = makeStock(); G.drops.push({ type: "merchant", x: RW / 2, y: RH / 2 - 40, away: true }); }
  else stockShop();
  const gt = portalDrop(); gt.raid = true; gt.x = RW / 2 + 380; gt.y = RH / 2 - 30; G.drops.push(gt);
}
function raidNext() {
  if (!G || G.mode !== "raid" || G.over) return;
  if (G.raidN >= RAID_ORDER.length) { G.raidDone = true; endRun(true); return; }
  if (G.units.some((u) => u.kind === "boss" && u.alive)) return;
  G.drops = G.drops.filter((d) => !(d.raid || d.type === "merchant" || d.type === "shop" || d.type === "shopre"));
  const key = RAID_ORDER[G.raidN], b = makeBoss(key, diffMul(), false); b.x = RW / 2; b.y = BT + 200; G.units.push(b); G.bossUnit = b; UI.cutin && UI.cutin(b); bossVoice(b, "intro"); warmBoss(b); if (window.bgmDuck) bgmDuck(0.4, 0.9, 0.9);
  G.banner = { text: `${G.raidN + 1} / ${RAID_ORDER.length} · ${b.name}`, sub: "우두머리 토벌전", t: 2.4, boss: true }; UI.music(G.raidN === RAID_ORDER.length - 1 ? "boss_underworld" : "raid");
}
// ---------- 1대1 대전 ----------
function startDuel() {
  if (G.opt.multi) {
    G.bot = NET.guestHero;
    G.duel = { round: 1, wins: [0, 0], state: "ready", t: 3, react: 0.3 };
    const r = newRoom(0, 0, "arena"); r.cleared = true; G.rooms.set("0,0", r); G.floor = rint(1, 5);
    enterRoom("0,0", null); G.p.x = RW / 2; G.p.y = BB - 140; G.bot.x = RW / 2; G.bot.y = BT + 170;
    UI.music("duel"); G.banner = { text: "온라인 1대1 대전", sub: `${G.p.def.name} VS ${G.bot.def.name} (${G.bot.guestName}) · 3판 2선승`, t: 3 };
    return;
  }
  const opp = G.opt.opp || pick(CHARS.filter((c) => typeof isReleased !== "function" || isReleased(c.id)).map((c) => c.id)); /* 12-30 공개 전 영웅은 상대로도 안 나옴 */
  const form = CHAR[opp].forms ? pick(Object.keys(CHAR[opp].forms)) : null;
  const RK = G.opt.ranked && typeof rankOpp === "function" ? rankOpp() : null; // 11-27 등급전: 내 점수 가까이의 그림자 상대
  const lvMul = RK ? RK.mul : { easy: 0.75, normal: 1, hard: 1.25 }[G.opt.diff || "normal"];
  const eq = {}; ["Q", "W", "E", "R"].forEach((s) => { if (Math.random() < (RK ? RK.eq : 0.35)) { const pool = SKILL_KEYS.filter((k) => SKILLS[k].slot === s && (!SKILLS[k].owner || SKILLS[k].owner === opp)); eq[s] = pick(pool); } });
  needPack(charPack(opp));
  G.mirror = opp === G.p.id; // 이스터 에그: 같은 영웅끼리 만나면 거울 대결
  const b = makeHero(opp, { team: 1, form, lvl: 10, bot: true, atkMul: lvMul, hpMul: lvMul, equip: eq, x: RW / 2, y: BT + 170 });
  G.bot = b; G.units.push(b);
  G.duel = { round: 1, wins: [0, 0], state: "ready", t: 3, react: RK ? RK.react : { easy: 0.55, normal: 0.32, hard: 0.16 }[G.opt.diff || "normal"], rk: RK };
  if (RK) rankBegin(RK.rp);
  const r = newRoom(0, 0, "arena"); r.cleared = true; G.rooms.set("0,0", r);
  G.floor = rint(1, 5);
  enterRoom("0,0", null);
  G.p.x = RW / 2; G.p.y = BB - 140;
  UI.music("duel");
  G.banner = { text: RK ? "결투 등급전" : G.mirror ? "🪞 거울 대결!" : "1대1 대전", sub: `${RK ? RK.name + " · " + RK.rp + "점 · " : ""}${G.mirror ? "자기 자신과의 싸움 · 이기면 엽전 2배 · " : ""}${G.p.def.name} VS ${b.def.name}${b.formName ? "(" + b.formName + ")" : ""} · 3판 2선승`, t: 3 };
}
function duelRoundReset() {
  for (const u of [G.p, G.bot]) { u.hp = u.maxHp; u.shield = 0; u.buffs = []; u.alive = true; for (const k in u.cd) u.cd[k] = 0; u.stunT = 0; u.slowT = 0; u.dash = null; u.tx = null; }
  G.p.x = RW / 2; G.p.y = BB - 140; G.bot.x = RW / 2; G.bot.y = BT + 170; G.bot.tx = null; G.p.tx = null;
  G.projs = []; G.zones = []; G.tele = []; G.orbs = []; G.timers = [];
  G.units = G.units.filter((u) => u.kind === "hero" || u.kind === "pet");
}

// ---------- 방 들어가기 ----------
function enterRoom(k, fromDir) {
  const r = G.rooms.get(k);
  if (G.cur && G.cur !== r && G.cur.cacheQ > 1) G.cur.cache = null; // 11-17 고해상도 캐시는 지금 방만
  input.buf = null; if (G.p2) G.p2.buf = null; G.cur = r; G.curKey = k; G.roomT = 0; G.camSnap = true;
  G.projs = []; G.tele = []; G.zones = G.zones.filter((z) => z.follow); G.drops = G.drops.filter(() => false);
  G.units = G.units.filter((u) => u.kind === "hero" || u.kind === "pet" || (u.kind === "summon" && u.team === 0));
  if (!r.cache || (r.cacheQ || 1) < roomQ()) buildRoom(r);
  const p = G.p;
  if (fromDir) {
    const d = OPP[fromDir];
    const pos = { N: [RW / 2, BT + 50], S: [RW / 2, BB - 40], W: [BL + 50, RH / 2 + 20], E: [BR - 50, RH / 2 + 20] }[d];
    p.x = pos[0]; p.y = pos[1]; p.tx = null; p.dash = null;
    for (const u of G.units) if (u !== p && u.team === 0) { u.x = p.x + rnd(-40, 40); u.y = p.y + rnd(-30, 30); u.tx = null; u.dash = null; collide(u); }
  }
  if (!r.visited) {
    r.visited = true;
    if ((G.mode === "story" || G.mode === "endless") && !G.rooms._explored && G.rooms.size > 3 && [...G.rooms.values()].every((x) => x.visited)) { // 11-21 탐험 보상: 관문의 방을 모두 가 보면 (안내 화살표를 끈 만큼 구석구석 돌 이유)
      G.rooms._explored = true; const gv = Math.round(40 * shopPm() / 5) * 5; G.p.gold = (G.p.gold || 0) + gv; if (SAVE && !(G.opt && G.opt.multi && G.client)) { SAVE.soul = (SAVE.soul || 0) + 5; SAVE.stats.explored = (SAVE.stats.explored || 0) + 1; }
      setTimeout(() => { try { sfx("level"); if (UI.loot) UI.loot("구석구석 탐험 완료", [["cur_yeop", "엽전", gv], ["ui_soul", "혼불", 5]]); } catch (e) { } }, 600);
    }
    if (G.mode === "endless" && r.type !== "start") { G.endlessN++; ePhaseRoll(); if (r.type !== "boss") G.eRoom++; if (false) { G.curse = G.endlessN > 1 && Math.random() < 0.25 ? pick(Object.keys(CURSES)) : null; if (G.curse) setTimeout(() => { if (G) G.banner = { text: `${CURSES[G.curse].ic} 저주가 내렸어요`, sub: `${CURSES[G.curse].name}: ${CURSES[G.curse].desc} · 다음 10방 동안 · 보상 1.5배`, t: 3.5, boss: true }; }, 400); } if (G.endlessN > (SAVE.stats.endlessBest || 0)) { SAVE.stats.endlessBest = G.endlessN; if (G.endlessN % 10 === 0 && G.endlessN > (SAVE.endlessRewarded || 0)) { SAVE.endlessRewarded = G.endlessN; gainCoin(2, "무한의 방 " + G.endlessN + "번째 방 첫 도달"); } } }
  }
  if (p.m.shieldRoom && !r.cleared) p.shield = Math.max(p.shield, p.maxHp * p.m.shieldRoom);
  populate(r);
  if (G.mode === "endless" && r.type === "boss" && !r.cleared) UI.music("boss");
  else if (G.mode === "story" && r.type === "boss" && !r.cleared) UI.music(G.stage === STAGES_PER_FLOOR ? ({ 1: "boss_final", 2: "boss_final", 3: "boss_fire", 4: "boss_swamp", 5: "boss_underworld" }[G.floor] || "boss_final") : "boss"); // 11-16 층마다 우두머리 곡
  else if ((r.type === "rest" || r.type === "shop") && G.mode !== "raid") UI.music("rest"); // 쉼터·상점은 잔잔한 곡
  else if (G.mode === "story") UI.music(theme().bgm); else if (G.mode === "endless") UI.music("endless");
  G.trans = { t: 0.35, max: 0.35, mode: "in" };
}
function populate(r) {
  const mul = diffMul(), th = theme();
  if (r.type === "devskill") { r.cleared = true; for (let i = 0; i < 5; i++) spawnDummy(RW / 2 - 400 + i * 200, RH / 2 - 40); return; }
  if (r.type === "devact") { r.cleared = true; r.devActs.forEach((k, i) => G.drops.push({ type: "act", k, x: RW / 2 - 500 + (i % 6) * 200, y: RH / 2 - 120 + Math.floor(i / 6) * 230 })); return; }
  if (r.type === "fight" || r.type === "elite" || r.type === "exit") {
    if (r.cleared) { if (r.type === "exit" && !r.stairsTaken) G.drops.push(portalDrop()); return; }
    // 방당 몬스터 5~10마리 랜덤 (사용자 요청 11-10). 정예 방은 정예 2마리 포함
    const n = Math.round((rint(5, 10) - (r.type === "elite" ? 2 : 0)) * (1 + PARTY_CNT * (partyN() - 1)) * (curseOn("swarm") ? 1.4 : 1));
    let pool = G.mode === "endless" ? Object.keys(ENEMIES).slice(0, Math.min(Object.keys(ENEMIES).length, 3 + Math.floor(G.endlessN / 4))) : th.enemies;
    /* 12-04 Gemini 13차: 이야기 모드는 관문이 깊어질수록 요괴 종류가 하나씩 섞여 듦(1~3·4~7·8~10), 새로 든 종류는 그 구간 첫 싸움 방에 꼭 하나 */
    let fresh = null; if (G.mode === "story" && !(G.opt && G.opt.daily) && pool.length > 3) { const seg = G.stage <= 3 ? 0 : G.stage <= 7 ? 1 : 2, nn = Math.max(3, Math.min(pool.length, pool.length - 2 + seg)); G.mixSeen = G.mixSeen || {}; const key = G.floor + ":" + seg; if (seg > 0 && !G.mixSeen[key]) { G.mixSeen[key] = 1; fresh = pool[nn - 1]; } pool = pool.slice(0, nn); }

    const eliteP = G.mode === "endless" ? Math.min(0.3, 0.03 + G.endlessN * 0.006) + (G.ePh === "elite" ? 0.2 : 0) : 0.02 + 0.04 * (G.floor - 1) + 0.01 * G.stage;
    r.wave2 = n >= 7 && (G.mode === "endless" ? G.endlessN > 6 : G.floor + G.stage >= 4);
    const first = r.wave2 ? Math.ceil(n * 0.6) : n;
    /* 12-04 Gemini 76차: 빈 저장 초보 봇이 첫 3분 한 대도 안 맞음 → 이야기 1장 3관문 첫 싸움에 정예 하나 (피해야 할 상대를 한 번 보여 줌) */
    const e13 = G.mode === "story" && !(G.opt && G.opt.daily) && G.floor === 1 && G.stage === 3 && !G.e13 && r.type !== "elite"; if (e13) G.e13 = true;
    for (let i = 0; i < first; i++) { const em = spawnMob(e13 && i === 0 ? "kkokdu" : i === 0 && fresh ? fresh : pick(pool), mul, (e13 && i === 0) || Math.random() < eliteP * ((typeof dailyRule === "function" && dailyRule("elite")) || 1)); if (e13 && i === 0) { em.dmg *= 2; em.hp = em.maxHp = em.maxHp * 1.5; em.e13 = true; } } /* 77차: 맞으면 따끔하게(한 대 약 13%) */
    if (e13 && typeof UI !== "undefined") UI.toast("정예 요괴가 섞였어요 · 세게 때리니 붙으면 비켜요", 3600);
    r.pending = r.wave2 ? n - first : 0; r.pool = pool; r.eliteP = eliteP;
    if (r.type === "elite") { spawnMob(pick(pool.filter((x) => x !== "bat")) || "brute", mul, true); spawnMob(pick(pool), mul, true); }
    r.mobStart = G.units.filter((u) => u.team === 1).length;
    if (r.trial) { G.trial = { room: r, t: Math.round(14 + n * 2.6), max: Math.round(14 + n * 2.6), fail: false }; G.banner = { text: "⏳ 시련의 방", sub: `${G.trial.t}초 안에 모두 정리하면 보물 상자 + 강화 하나`, t: 2.6, boss: true }; sfx("zone"); setTimeout(() => { if (G && !G.over) UI.tip("trial"); }, 2700); }
  } else if (r.type === "boss" && !r.cleared) {
    let key, mini;
    if (r.devBoss) { key = r.devBoss; mini = false; }
    else if (G.mode === "story") { mini = G.stage < STAGES_PER_FLOOR; key = mini ? pick(MID_BY_FLOOR[chFi(G.floor)]) : th.boss; }
    else { const fi = ((G.eFloor || 1) - 1) % 5; mini = !!r.mid; key = mini ? pick(MID_BY_FLOOR[fi]) : FLOORS[fi].boss; }
    const b = makeBoss(key, mul, mini); if (isHouseBoss(b)) { b.name = "대들보 귀신"; if (ASSETS.meta && ASSETS.meta.b_seongju) { b.img = "b_seongju"; b.imgFix = 1; } } /* 12-27 디렉터: 집을 짊어진 새 몸(효과는 b_boss 것 그대로) */ G.units.push(b); G.bossUnit = b; UI.cutin && UI.cutin(b); warmBoss(b); sealStart(b); if (window.bgmDuck) bgmDuck(0.4, 0.9, 0.9);
    G.banner = { text: b.name, sub: mini ? (G.mode === "story" ? "중간 우두머리 · 쓰러뜨리면 다음 관문으로" : "중간 우두머리") : "장 우두머리 · 쓰러뜨리면 그 힘 하나를 얻는다", t: 2.4, boss: true };
  } else if (r.type === "treasure" && !r.cleared) {
    r.cleared = true;
    G.drops.push({ type: "chest", x: RW / 2, y: RH / 2 + 10, open: false });
    const a1 = rollActive(), a2 = rollActive([a1]);
    G.drops.push({ type: "act", k: a1, x: RW / 2 - 220, y: RH / 2 + 40, grp: 1 }, { type: "act", k: a2, x: RW / 2 + 220, y: RH / 2 + 40, grp: 1 });
  } else if (r.type === "shop" && !r.cleared) {
    r.cleared = true;
    if (shopNpc() && !(G.opt && G.opt.multi)) { r.reN = 0; r.stock = makeStock(); G.drops.push({ type: "merchant", x: RW / 2, y: RH / 2 - 40, away: true }); }
    else { stockShop(); G.drops.push({ type: "shopre", x: RW / 2 + 430, y: RH / 2 - 170, n: 0, price: 40 }); }
  } else if (r.type === "shop" && r.stock && shopNpc()) {
    G.drops.push({ type: "merchant", x: RW / 2, y: RH / 2 - 40, away: true });
  } else if (r.type === "event" && !r.cleared && !r.evDone) {
    setTimeout(() => { if (G && !G.over) UI.tip("event"); }, 600);
    r.cleared = true; r.evDone = true; G.drops.push({ type: "evt", k: typeof pickEvent === "function" ? pickEvent() : "bowl", x: RW / 2, y: RH / 2 - 10, used: false });
  } else if (r.type === "rest" && !r.cleared) {
    r.cleared = true; const wp = Math.random() < 0.4; G.drops.push({ type: "spring", x: RW / 2, y: RH / 2 + 20, used: false, wish: 0, price: wp ? Math.round(90 * shopPm() / 5) * 5 : 0 });
    if (!wp && Math.random() < 0.5) G.drops.push({ type: "forge", x: RW / 2 + 360, y: RH / 2 + 40, used: 0, price: Math.round(100 * shopPm() / 5) * 5 }); // 11-21 떠돌이 대장간: 엽전으로 강화 하나를 다시 벼림(개수는 그대로 — 강화 인플레 없이 엽전 쓸 곳)
  } else if (r.type === "start" || r.type === "arena" || r.type === "raid") {
    r.cleared = true;
    /* 12-04 Gemini 6·7차: 판 첫 방이 '이동→문'뿐이라 첫 30초가 심심함 → 판마다 처음 한 번, 1초 뒤 약한 선봉 요괴 3마리가 가장자리에서 나옴(체력 절반, 새 글자 없음) */
    if (r.type === "start" && !G.vanguard && G.mode === "story" && !(G.opt && (G.opt.multi || G.opt.daily)) && SAVE) { G.vanguard = 1; const first = !SAVE.tutorial; /* 12-10 POC 첫 플레이(세 AI 공통 1순위): 처음 판만 선봉이 안 나와 첫 1분이 빈 방 → 처음 판에도 나오되 안내를 읽을 시간(2.5초)·더 약하게(35%) */ const pool = G.mode === "endless" ? Object.keys(ENEMIES).slice(0, 3) : th.enemies; schedule(first ? 2.5 : 1.0, () => { if (!G || G.cur !== r || G.over) return; const VN = 5; /* 12-11 약점 1(Gemini·GPT): 첫 15초 방이 성김 → 선봉 3→5, 주인공 가까이(오른쪽 위 부채꼴 약 300px) */ for (let i = 0; i < VN; i++) { const m = spawnMob(pick(pool), mul, false); if (!m) continue; m.hp = m.maxHp = m.maxHp * (first ? 0.35 : 0.5); if (first) { m.holdT = 40; G.firstSoft = G.time + 40; } /* 12-11 Fable 온보딩 치명: 처음 판 안내를 읽는 동안 선봉이 때려 체력 267→11 → 주인공이 먼저 때리거나 14초 지나기 전엔 다가오지도 공격하지도 않음 */ m.exp = Math.max(m.exp || 0, 6); /* Gemini 17차: 셋 다 잡으면 첫 레벨업(1→2 는 17) */ const ang = -1.15 + i * (1.35 / (VN - 1)), rad = 290 + (i % 2) * 70; m.x = clamp(G.p.x + Math.cos(ang) * rad, BL + 200, BR - 90); m.y = clamp(G.p.y + Math.sin(ang) * rad * 0.75, BT + 60, BB - 160); /* 왼쪽 아래(이동 버튼 자리)는 피함 */ G.fx.push({ k: "puff", x: m.x, y: m.y, t: 0, max: 0.4, col: "#8a7a6a" }); } G.shake = Math.max(G.shake, 3); sfx("boom"); }); }
  }
  if (r.type === "boss" && r.cleared && (G.mode === "story" || (G.mode === "endless" && G.eBossDone)) && !r.stairsTaken) G.drops.push(portalDrop());
}
function spawnMob(type, mul, elite) {
  if (!G._wrm) { G._wrm = 1; const g0 = G; setTimeout(() => { g0._wrm = 0; if (G === g0) warmRoomMobs(); }, 60); }
  const m = makeMob(type, mul, elite), p = G.p;
  for (let i = 0; i < 40; i++) {
    m.x = rnd(BL + 80, BR - 80); m.y = rnd(BT + 60, BB - 60);
    if (Math.hypot(m.x - p.x, m.y - p.y) > 380 && !G.cur.obs.some((o) => Math.hypot(o.x - m.x, o.y - m.y) < o.r + m.r + 10)) break;
  }
  G.units.push(m); return m;
}
function roomLocked() { if (G.client) return !!G.locked; if (G.cur && G.cur.type === "devskill") return false; return G.units.some((u) => u.team === 1 && u.alive && (u.kind === "mob" || u.kind === "boss")) || (G.cur.pending > 0); }

// ---------- 방 그림 (캐시) ----------
/* 12-08 사용자 "시점부터 잡아줘": 바닥은 수직으로 내려다본 그림, 캐릭터·석등은 비스듬히 내려다본 그림이라 따로 놂 → 바닥을 캐릭터 카메라 기울기(발밑 그림자 타원 0.7)에 맞춰 세로로 눌러 보이게. 시험용 window.__floorTilt = 1 이면 예전 그대로 */
const FLOOR_TILT = 0.7;
function floorTilt() { const w = typeof window !== "undefined" && window.__floorTilt; return w ? w : FLOOR_TILT; }
const ROOM_LIT = { _: [1, 1], h1: [0, 0.78], i1: [0.25, 0.9], v1: [0.25, 0.9] }; /* 12-19 [등불이 바닥을 밝히는 정도(0=굴곡만), 환경광 배율] 한지색 밝은 바닥은 그대로면 하얗게 날아감 */
const _TILT_C = {}, imgDone = (im) => !!(im && im.naturalWidth && im.complete !== false); /* 12-19 크기만 알고 덜 받아진 그림을 그리면 빈 그림이 저장돼 판마다 바닥 밝기가 달랐음 */
function tiltSrc(img) { const T = floorTilt(), W = img.naturalWidth || img.width, H = img.naturalHeight || img.height, sw = Math.round(W * T); return [Math.round((W - sw) / 2), 0, sw, H]; }
function tiltImg(img, key) { if (floorTilt() >= 1) return img; const k = key + "@" + floorTilt(); if (_TILT_C[k]) return _TILT_C[k]; const [sx, sy, sw, sh] = tiltSrc(img), c = document.createElement("canvas"); c.width = sw; c.height = sh; c.getContext("2d").drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh); for (const q in _TILT_C) if (q.startsWith(key + "@")) delete _TILT_C[q]; return imgDone(img) ? (_TILT_C[k] = c) : c; }
/* 12-18 Fable round33 1-나: 대청 그림 속 기둥은 바닥 그림이라 영웅이 기둥 뒤에 서도 기둥 위에 그려짐 → 바닥 캐시에서 기둥 모양(그림 1600×900 기준 외곽 네 점 + 밑동 y)을 오려 두고, 누가 기둥 뒤(발이 밑동보다 위)에 겹쳐 서면 그 위에 다시 그림 */
const FIXED_OCC = { h1_5: [{ p: [[195, 0], [300, 0], [342, 655], [334, 684], [290, 696], [246, 684], [238, 655]], fy: 690 }, { p: [[1310, 0], [1382, 0], [1360, 655], [1350, 684], [1308, 696], [1268, 684], [1262, 655]], fy: 690 }, { p: [[392, 0], [460, 0], [470, 368], [462, 384], [438, 390], [412, 384], [405, 368]], fy: 386 }, { p: [[1140, 0], [1200, 0], [1196, 372], [1188, 388], [1160, 393], [1133, 388], [1125, 372]], fy: 390 }] };
function buildOcc(r, c) { const th = r.th || {}, L = th.bgRoom && FIXED_OCC[th.bgRoom + "_" + r.bg]; r._occ = null; if (!L) return; const T = floorTilt(), Q = r.cacheQ || 1, X = (x) => (x - RW * (1 - T) / 2) / T;
  r._occ = L.map((o) => { const P = o.p.map(([x, y]) => [X(x), Math.max(y, BT - 6)]), x0 = Math.floor(Math.min(...P.map((q) => q[0]))) - 2, x1 = Math.ceil(Math.max(...P.map((q) => q[0]))) + 2, y0 = Math.floor(Math.min(...P.map((q) => q[1]))), y1 = Math.ceil(Math.max(...P.map((q) => q[1]))) + 2;
    const cv = document.createElement("canvas"); cv.width = Math.round((x1 - x0) * Q); cv.height = Math.round((y1 - y0) * Q); const x = cv.getContext("2d"); x.scale(Q, Q); x.beginPath(); P.forEach(([px, py], i) => (i ? x.lineTo(px - x0, py - y0) : x.moveTo(px - x0, py - y0))); x.closePath(); x.clip(); x.drawImage(c, x0 * Q, y0 * Q, (x1 - x0) * Q, (y1 - y0) * Q, 0, 0, x1 - x0, y1 - y0);
    return { cv, x0, y0, w: x1 - x0, h: y1 - y0, fy: o.fy, a: 0 }; }); }
function drawOcc(g, o) { let on = false; for (const u of G.units) { if (!u.alive || unitFootY(u) >= o.fy) continue; const hw = (u.r || 20) * 2.2, top = unitFootY(u) - (u.r || 20) * 5.5; if (u.x + hw > o.x0 && u.x - hw < o.x0 + o.w && unitFootY(u) > o.y0 && top < o.y0 + o.h) { on = true; break; } }
  o.a += ((on ? 1 : 0) - o.a) * 0.3; if (o.a < 0.02) return; g.save(); { const p = G.p, me = p && p.alive && unitFootY(p) < o.fy && p.x + (p.r || 20) * 2.2 > o.x0 && p.x - (p.r || 20) * 2.2 < o.x0 + o.w && unitFootY(p) > o.y0; o.m = (o.m == null ? 0.62 : o.m) + ((me ? 0.26 : 0.62) - (o.m == null ? 0.62 : o.m)) * 0.25; } g.globalAlpha = Math.min(1, o.a) * o.m; /* 소품 가림 투명처럼: 기둥 뒤 영웅이 비쳐 보이게(완전히 사라지면 조작 위치를 잃음) */ g.drawImage(o.cv, o.x0, o.y0, o.w, o.h); g.restore(); }
const FIXED_PILLARS = { h1_5: [[285, 660, 55], [1310, 662, 55], [440, 348, 44], [1160, 344, 44]] }; /* 12-18 Fable round33: 뒤 기둥 원 중심이 밑동 아래 끝이라 앞 마루를 막음 → y 18 위로·r 44, 앞 62→55 */ /* 12-18 대청 그림(1600×900 기준) 기둥 밑동 x·y·반지름 — 기울임(floorTilt)은 buildRoom 에서 바꿈 */
function pickBg(r, th) { if (th.bgN && !r._bgN) { r._bgN = 1; if (th.bgSeq) { if (!G._bgSeq || G._bgSeq.f !== G.floor) G._bgSeq = { f: G.floor, n: 0 }; r.bg = r.type === "start" ? 1 : r.type === "boss" || r.type === "exit" ? th.bgN : (G._bgSeq.n++ % (th.bgN - 2)) + 2; } else r.bg = r.type === "start" ? 1 : rint(2, th.bgN); } }
function buildRoom(r) {
  const th = theme();
  r.th = th;
  const Q = roomQ(), c = document.createElement("canvas"); c.width = Math.round(RW * Q); c.height = Math.round(RH * Q); const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.scale(Q, Q); r.cacheQ = Q;
  pickBg(r, th); /* 12-18 Fable: 1장 집은 들어가는 차례대로 부엌→장독대→곳간→뒷간, 우두머리·나가는 방=대청(마지막 칸) */ /* 12-14 1장 집: 다섯 칸(1 부엌=시작 방, 2~5 장독대·곳간·뒷간·대청) */
  const bg = IMG["room_" + (th.bgRoom || th.room) + "_" + r.bg];
  const wf = IMG["wall_" + (th.bgRoom || th.room) + "_front"];
  r.needBg = !(bg && bg.complete && bg.naturalWidth) || (wf && !wf.naturalWidth) || !!(ASSETS.packs && ASSETS.packs[th.room] && !PACK.done[th.room] && !PACK.base[th.room] && !r._force); // 11-19 벽·소품도 층 묶음 → 다 받으면 다시 그림
  if (!r.needBg) { g.filter = (FLOOR_BG[th.room] || "saturate(0.82) brightness(0.95) contrast(1.06)"); { const [sx, sy, sw, sh] = tiltSrc(bg); g.drawImage(bg, sx, sy, sw, sh, 0, 0, RW, RH); } g.filter = "none"; } else { g.fillStyle = th.wall[2]; g.fillRect(0, 0, RW, RH); } // 11-17 바닥은 살짝 차분하게 → 영웅가 또렷하게 (11-18 고침: 이 주석이 else 를 지워 바닥 그림을 받기 전엔 빈 바닥이었음)
  const first = !r.laid; r.laid = true;
  // 바닥 가장자리 어둡게. 12-25 C5: 둘레 어둠이 네 겹(여기 두 겹 + dark2d + 화면 비네트)이라 먼 둘레가 뭉개짐 → 층마다 edge(0=끔)로 조절, Gemini 목표 비율 1·4층 0.45~0.50, 3층 0.42~0.48
  const _lkE = lookOf(th.look || th.room), _edK = window.__edge != null ? window.__edge : _lkE && _lkE.edge != null ? _lkE.edge : 1;
  const vg = g.createRadialGradient(RW / 2, RH / 2 + 40, 200, RW / 2, RH / 2 + 40, 900); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, `rgba(0,0,0,${0.3 * _edK})`);
  g.fillStyle = vg; g.fillRect(0, 0, RW, RH);
  if (floorTilt() < 1) { const dg = g.createLinearGradient(0, 0, 0, RH * 0.62); dg.addColorStop(0, `rgba(14,10,8,${0.3 * _edK})`); dg.addColorStop(1, "rgba(14,10,8,0)"); g.fillStyle = dg; g.fillRect(0, 0, RW, RH * 0.62); } /* 12-08 먼 쪽 어둡게(깊이) */
  // 방 종류 바닥 문양



  // 기둥·장애물
  const layouts = [[], [[0.3, 0.38], [0.7, 0.38], [0.3, 0.75], [0.7, 0.75]], [[0.5, 0.56]], [[0.22, 0.56], [0.78, 0.56]], [[0.35, 0.33], [0.65, 0.78]], [[0.18, 0.3], [0.82, 0.3], [0.18, 0.82], [0.82, 0.82]], [[0.4, 0.45], [0.6, 0.45], [0.4, 0.7], [0.6, 0.7]]];
  if (first) {
  const _fixP = th.bgRoom && FIXED_PILLARS[th.bgRoom + "_" + r.bg]; /* 12-18 Fable: 대청 그림 속 붉은 기둥 4개에 충돌이 없어 밟고 지나감 → 그림 기둥 자리에 보이지 않는 충돌 원, 자리표 기둥은 안 놓음 */
  if (_fixP) { const T = floorTilt(); for (const [ix, iy, rr] of _fixP) r.obs.push({ x: (ix - RW * (1 - T) / 2) / T, y: iy, r: rr, kind: "pillar", inv: 1 }); }
  const lay = _fixP ? [] : r.type === "start" ? pick(layouts.filter((l) => !l.some(([fx]) => Math.abs(fx - 0.5) < 0.2))) : r.type === "fight" || r.type === "elite" ? pick(th.bgRoom === "h1" ? layouts.slice(0, 6) : layouts) /* 12-18 Fable 34차 2번 참고: 1장 집은 가운데 네 점(layouts[6]) 빼기 — 영웅 둘레 100px 에 소품 넷이 몰려 보상 순간 둘이 반투명 */ : r.type === "boss" || r.type === "arena" ? pick([layouts[0], layouts[5]]) : []; // 11-19 시작 방은 가운데 기둥 없음 (시작하자마자 앞이 막히던 배치)
  { const _ab0 = Math.random() < 0.5 ? 0 : 1; lay.forEach(([fx, fy], i) => r.obs.push({ x: BL + (BR - BL) * fx, y: BT + (BB - BT) * fy, r: rint(30, 40), kind: th.hazard === "ice" ? "crystal" : "pillar", prop: "prop_" + (th.bgRoom || th.room) + "ab"[((i & 1) ^ (i >> 1) ^ _ab0) & 1], mir: (i >> 1) & 1 })); } /* 12-18 Fable round33: 무작위 0.6 이면 같은 소품이 나란히(부엌 시렁 셋) → 번갈아 / round34: 네 점 배치에서 세로로 같은 것 → 바둑판 번갈아 + 둘째 줄은 좌우 뒤집기 */
  // 위험 지형
  const hz = "haz" in th ? th.haz : { f1: "spike", f2: "ice", f3: "lava", f4: "poison", f5: "soul" }[th.room]; /* 12-18 Fable: 1장 집 부엌에 1층 가시 함정 → 장마다 haz 를 적으면 그것(없음=null) */
  if ((r.type === "fight" || r.type === "elite") && hz && Math.random() < 0.75) {
    // 11-19 사용자: 함정이 한곳에 여러 개 깔리고 다른 그림과 겹쳐 떠 보임 → 함정끼리·기둥·문 앞과 충분히 떨어뜨려 놓음 (자리 못 찾으면 안 놓음)
    const want = rint(1, 3), doorsP = [[RW / 2, BT], [RW / 2, BB], [BL, RH / 2], [BR, RH / 2]];
    for (let tries = 0; tries < 60 && r.haz.length < want; tries++) {
      const rx = hz === "spike" ? rnd(55, 70) : rnd(70, 115), ry = hz === "spike" ? rnd(40, 50) : rnd(45, 72);
      const hx = rnd(BL + 200, BR - 200), hy = rnd(BT + 140, BB - 120);
      if (Math.hypot(hx - RW / 2, hy - RH / 2) < 160 + rx) continue;
      if (r.haz.some((h) => Math.hypot(h.x - hx, (h.y - hy) * 1.4) < (h.rx + rx) * 1.6 + 120)) continue;
      if (r.obs.some((o) => Math.hypot(o.x - hx, o.y - hy) < o.r + rx + 70)) continue;
      if (doorsP.some(([qx, qy]) => Math.hypot(qx - hx, qy - hy) < 230 + rx)) continue;
      r.haz.push({ x: hx, y: hy, rx, ry, kind: hz, ph: Math.random() * 3 });
    }
  }
  for (let i = 0; i < 10; i++) r.decor.push({ x: rnd(BL + 30, BR - 30), y: rnd(BT + 30, BB - 30), k: rint(0, 3), s: rnd(0.6, 1.2), a: rnd(0, 6) });
  // 11-16 full 3D: 바닥 잔해는 3D 소품(deco_<층>_0~5) — Hades 처럼 가장자리 쪽에 모이게, 가운데(싸우는 곳)는 비움
  // 11-17 같은 소품 반복 줄이기: 종류는 섞은 주머니에서(한 방에 같은 것 최대 2번), 같은 종류끼리 380 이상·소품끼리 120 이상 떨어뜨림
  const bag = [0, 1, 2, 3, 4, 5].sort(() => Math.random() - 0.5).concat([0, 1, 2, 3, 4, 5].sort(() => Math.random() - 0.5));
  const _dn = (typeof window !== "undefined" && window.__decoN) || (th.room === "f2" ? 8 : 5), _dc = th.room === "f2" ? 0.46 : 0.55; /* 12-15 13차 회의 Gemini '2·3층 바닥 비어 보임' → 블라인드 두 번(자리 바꿈): 2층은 비어 보임 점수만 7.2/7.2 > 6.8/7.0(종합 동점) → 2층만 소품 5→8, 3층은 옛 5개가 두 번 다 이김(7.3 > 7.0·7.1) → 그대로 */
  for (let i = 0, n = 0; i < 120 && n < _dn && bag.length; i++) { const x = rnd(BL + 50, BR - 50), y = rnd(BT + 50, BB - 40), ex = Math.abs(x - RW / 2) / ((BR - BL) / 2), ey = Math.abs(y - RH / 2) / ((BB - BT) / 2); const k = bag[0]; if (Math.max(ex, ey) < _dc || [[RW / 2, BT], [RW / 2, BB], [BL, RH / 2], [BR, RH / 2]].some(([qx, qy]) => Math.hypot(qx - x, qy - y) < 190) || r.obs.some((o) => Math.hypot(o.x - x, o.y - y) < 90) || r.haz.some((h) => Math.hypot(h.x - x, (h.y - y) * 1.3) < h.rx + 110) || r.deco3.some((d) => Math.hypot(d.x - x, d.y - y) < (d.k === k ? 380 : 120))) continue; bag.shift(); r.deco3.push({ x, y, k, s: rnd(0.42, 0.62), f: Math.random() < 0.5 }); n++; }
  }
  const has3 = (r.deco3 || []).length && IMG["deco_" + (th.bgRoom || th.room) + "_0"] && IMG["deco_" + (th.bgRoom || th.room) + "_0"].naturalWidth;
  if (has3) for (const d of r.deco3) { const im = IMG["deco_" + (th.bgRoom || th.room) + "_" + d.k]; if (!im || !im.naturalWidth) continue; const hd = (ASSETS.meta && ASSETS.meta["deco_" + th.room + "_" + d.k] && ASSETS.meta["deco_" + th.room + "_" + d.k].hd) || 1, w = im.naturalWidth * d.s / hd, h = im.naturalHeight * d.s / hd;
    g.save(); g.fillStyle = "rgba(0,0,0,0.28)"; g.beginPath(); g.ellipse(d.x, d.y + h * 0.32, w * 0.42, h * 0.16, 0, 0, 7); g.fill(); g.translate(d.x, d.y); if (d.f) g.scale(-1, 1);
    if ("filter" in CanvasRenderingContext2D.prototype) { g.filter = "blur(5px) brightness(0)"; g.globalAlpha = 0.5; g.drawImage(im, -w / 2 + 3, -h / 2 + 5, w, h); g.filter = "blur(1.5px) brightness(0)"; g.globalAlpha = 0.35; g.drawImage(im, -w / 2 + 1, -h / 2 + 2, w, h); g.globalAlpha = 1; g.filter = window.__decoMatch ? matchFilter(im, "deco_" + (th.bgRoom || th.room) + "_" + d.k, th, r, window.__decoK || 0.82, "saturate(0.55) brightness(0.74) contrast(0.9)", window.__decoHi || 1.6) + " sepia(0.18)" : "saturate(0.55) brightness(0.74) contrast(0.9) sepia(0.18)"; } /* 12-24 시험 손잡이: 바닥 잔해도 층 바닥 밝기에 맞춤(2층 밝은 바닥 위 검은 덩어리) */ /* 12-06 사용자 "맵과 이질감(종이·해골이 스티커)": 12-01 검은 먹선 2.5px·0.8 = 오려 붙인 칼선 → 없애고, 바닥에 닿는 흐린 그늘 두 겹 + 색·밝기를 바닥 쪽으로 더 누름. 바닥 잔해에 먹선 다시 두르지 않기 */
    g.drawImage(im, -w / 2, -h / 2, w, h); g.filter = "none"; g.restore(); }
  for (const d of has3 ? [] : r.decor) {
    g.save(); g.translate(d.x, d.y); g.rotate(d.a); g.globalAlpha = 0.5;
    if (d.k === 0) { g.strokeStyle = "rgba(0,0,0,0.6)"; g.lineWidth = 2; g.beginPath(); g.moveTo(-20 * d.s, 0); g.lineTo(0, 6); g.lineTo(18 * d.s, -4); g.lineTo(30 * d.s, 4); g.stroke(); }
    else if (d.k === 1) { g.fillStyle = "rgba(220,210,190,0.55)"; g.fillRect(-12 * d.s, -2, 24 * d.s, 4); g.beginPath(); g.arc(-12 * d.s, 0, 4, 0, 7); g.arc(12 * d.s, 0, 4, 0, 7); g.fill(); }
    else if (d.k === 2) { g.fillStyle = "rgba(0,0,0,0.35)"; for (let j = 0; j < 5; j++) { g.beginPath(); g.arc(rnd(-18, 18), rnd(-10, 10), rnd(3, 7), 0, 7); g.fill(); } }
    g.restore();
  }
  // 벽
  drawWalls(g, th, r);
  // 장애물 그리기
  r._lateP = null; for (const o of r.obs) if (!o.inv && !IMG[o.prop]) { drawPillar(g, o, th); (r._lateP || (r._lateP = [])).push(o.prop); } /* 12-27 대체 그림을 구웠으면 적어 둠 → 소품이 오면 한 번 다시 그림(예전엔 진짜 소품 밑에 남음) */
  inkWash(g, c, th);
  r.cache = c; buildOcc(r, c);
  // 벽 등불 위치
  r.lamps = [[300, 70], [600, 70], [1000, 70], [1300, 70], [36, 330], [36, 640], [RW - 36, 330], [RW - 36, 640]].map(([x, y]) => ({ x, y, ph: Math.random() * 6 }));
}
function rune(g, x, y, R, col) {
  g.save(); g.strokeStyle = col; g.lineWidth = 3;
  g.beginPath(); g.ellipse(x, y, R, R * 0.6, 0, 0, 7); g.stroke();
  g.beginPath(); g.ellipse(x, y, R * 0.82, R * 0.49, 0, 0, 7); g.stroke();
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; g.beginPath(); g.moveTo(x + Math.cos(a) * R * 0.82, y + Math.sin(a) * R * 0.49); g.lineTo(x + Math.cos(a + 2.4) * R * 0.82, y + Math.sin(a + 2.4) * R * 0.49); g.stroke(); }
  g.restore();
}
function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
// 12-01 방 옮길 때 검은 화면 대신 먹이 번지듯 덮였다 걷힘 (k: 0 = 맑음, 1 = 다 덮임)
const _INK_DROPS = Array.from({ length: 16 }, (_, i) => { const r = (n) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1; return { x: r(1), y: r(2), s: 0.55 + r(3) * 0.7, d: r(4) * 0.35 }; });
/* 12-03 먹 얼룩 그림: 가장자리가 들쭉날쭉하고 종이 결로 번진 가는 실 먹, 안쪽은 먹이 고인 곳·옅은 곳이 섞임. 처음 한 번만 그림(3장) */
let _inkBlots = null;
function inkBlots() {
  if (_inkBlots) return _inkBlots;
  _inkBlots = [];
  for (let v = 0; v < 3; v++) {
    const S = 384, c = document.createElement("canvas"); c.width = c.height = S; const g = c.getContext("2d"), C = S / 2;
    let sd = 1203 + v * 977; const rr = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    const H = Array.from({ length: 14 }, (_, i) => ({ f: i + 2, p: rr() * 6.283, a: 0.11 / Math.pow(i + 2, 0.9) * (0.6 + rr() * 0.8) })); // 낮은 주파수부터 잘게 — 꽃잎처럼 고르지 않게
    const rad = (t, R, j) => { let k = 1; for (const h of H) k += Math.sin(t * h.f + h.p + j * h.f * 0.07) * h.a; return R * k; };
    const blob = (R, al, j, blur) => { g.filter = blur ? `blur(${blur}px)` : "none"; g.fillStyle = `rgba(14,10,8,${al})`; g.beginPath(); for (let i = 0; i <= 240; i++) { const t = i / 240 * 6.283, r = rad(t, R, j) * (1 + (rr() - 0.5) * 0.02); i ? g.lineTo(C + Math.cos(t) * r, C + Math.sin(t) * r) : g.moveTo(C + Math.cos(t) * r, C + Math.sin(t) * r); } g.closePath(); g.fill(); };
    for (let i = 0; i < 12; i++) blob(S * (0.4 - i * 0.006), 0.07, i * 0.6, 3 + (12 - i) * 0.5); // 바깥 번짐: 겹마다 모양이 조금씩 달라 띠가 안 생김
    blob(S * 0.32, 0.92, 7, 1.2); g.filter = "none"; g.globalCompositeOperation = "source-in"; g.fillStyle = "rgb(14,10,8)"; g.fillRect(0, 0, S, S); /* 옅은 번짐의 색 뭉개짐(푸른 테) 없애기 — 모양만 남기고 먹색 한 번에 */
    g.globalCompositeOperation = "source-atop"; // 안쪽 농담: 구멍 대신 먹이 옅은 곳(갈색)·짙게 고인 곳
    for (let i = 0; i < 6; i++) { const x = C + (rr() - 0.5) * S * 0.45, y = C + (rr() - 0.5) * S * 0.45, R = S * (0.1 + rr() * 0.12), lite = rr() < 0.55, gr = g.createRadialGradient(x, y, 0, x, y, R);
      gr.addColorStop(0, lite ? "rgba(60,48,38,0.09)" : "rgba(4,3,2,0.35)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); }
    g.globalCompositeOperation = "source-over"; g.lineCap = "round";
    for (let i = 0; i < 70; i++) { const t = rr() * 6.283, r0 = rad(t, S * 0.32, 7), L = 4 + rr() * rr() * 26; // 종이 결 따라 뻗은 가는 먹 실
      g.strokeStyle = `rgba(14,10,8,${0.1 + rr() * 0.22})`; g.lineWidth = 0.5 + rr() * 1.1; const t2 = t + (rr() - 0.5) * 0.3;
      g.beginPath(); g.moveTo(C + Math.cos(t) * r0, C + Math.sin(t) * r0); g.quadraticCurveTo(C + Math.cos(t2) * (r0 + L * 0.6), C + Math.sin(t2) * (r0 + L * 0.6), C + Math.cos(t2) * (r0 + L), C + Math.sin(t2) * (r0 + L)); g.stroke(); }
    for (let i = 0; i < 7; i++) { const t = rr() * 6.283, r0 = rad(t, S * 0.36, 7) + rr() * 10, q = 1 + rr() * 3; g.fillStyle = `rgba(14,10,8,${0.3 + rr() * 0.4})`; g.beginPath(); g.arc(C + Math.cos(t) * r0, C + Math.sin(t) * r0, q, 0, 7); g.fill(); } // 튄 먹 방울
    _inkBlots.push(c);
  }
  return _inkBlots;
}
/* 12-09 세 AI(GPT·Gemini·Claude) 성능·화질 통합안 — WebGL 없는 보통·절전 화질 마무리 색.
   보통: 층 색 곱하기(0.42→0.24) → 가운데 따뜻한 등불빛(screen) → 약한 먹 비네트. 절전: 미리 만든 한 장만 1회.
   그림은 화면 크기가 바뀔 때만 새로 만들고 매 프레임 새 객체·필터 없음. window.__L2D 로 수치 시험 가능. */
const L2D = { ga: 0.14, w0: 0.12, w1: 0.08, v1: 0.12, v2: 0.3, la: 0.16, l1: 0.3, l2: 0.4, ov: 0.07, ovc: "215,120,50", mw: 0, mwc: "255,232,196", lov: 0.08, sc: 0.16, lsc: 0.4 }; /* 12-11 Gemini 보통 화질 뿌연 막 채점 A 5.8~6.2 → C 7.9~8.2: 가운데 등불빛 0.24→0.12·0.12→0.08, soft-light 0.28→0.16, 주홍 overlay 0.11→0.07 (캐릭터 검은 머리 95→81) */ /* ov: 주홍 overlay(채도·따뜻함), mw: 푸른 기 줄이는 곱하기, lov: 절전 overlay */
let _l2c = null;
/* 12-09 세 AI 효과·타격감 통합 수치(window.__FX9 로 시험 가능) */
const FX9 = { num: 41, numHero: 46, numCrit: 56, numDot: 36, numMax: 5, hold: 0.34, life: 0.6, hsB: 0.06, hsB3: 0.085, hsS: 0.085, hsC: 0.105, hsBoss: 0.105, hsKill: 0.075, kB: 8, kB3: 16, kS: 20, knB: 28, knB3: 44, knS: 50, slashY: 0.55, slashHold: 0.36, slashK: 1.0, brushW: 190, brushA: 0.9, slashFwd: 30, hsGap: 0.18, hsTail: 0.03, decalA3: 0.34, sparkW: 91, decalW: 150, decalA: 0.46, coolF: "saturate(0.42) sepia(0.38) brightness(0.9)", cmbK: [1, 1.12, 1.25], flashT: 0.065, flashA: 0.32, flashF: "brightness(0) invert(0.96) sepia(0.3) saturate(1.3)", squash: 0.14, heroF: "saturate(0.9) brightness(0.96)" };
function hitStop9(v) { const now = performance.now() / 1000; if (G._hs9 != null && now - G._hs9 < fx9("hsGap")) v = Math.min(v, fx9("hsTail")); else G._hs9 = now; G.hitStop = Math.max(G.hitStop || 0, v); } /* 12-09 GPT 3회차: 연속 타격마다 긴 멈춤이 쌓이면 둔함 */
const fx9 = (k) => (window.__FX9 && window.__FX9[k] != null ? window.__FX9[k] : FX9[k]);
function look2d(g) {
  const P = Object.assign({}, L2D, typeof theme === "function" && G && theme().mwc ? { mw: 1, mwc: theme().mwc } : {}, window.__L2D || {}), W = cv.width, H = cv.height, low = !!(SAVE && SAVE.settings.low);
  const key = W + "x" + H + (low ? "L" : "M") + (window.__L2D ? JSON.stringify(window.__L2D) : "");
  if (!_l2c || _l2c.key !== key) {
    const mk = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; return c; }, R = Math.hypot(W, H) / 2, S = Math.min(W, H);
    _l2c = { key };
    if (low) { const c = mk(), x = c.getContext("2d"); let gr = x.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, S * 0.6); gr.addColorStop(0, `rgba(230,165,90,${P.la})`); gr.addColorStop(1, "rgba(230,165,90,0)"); x.fillStyle = gr; x.fillRect(0, 0, W, H);
      gr = x.createRadialGradient(W / 2, H / 2, R * 0.5, W / 2, H / 2, R); gr.addColorStop(0, "rgba(18,10,6,0)"); gr.addColorStop(0.8, `rgba(18,10,6,${P.l1})`); gr.addColorStop(1, `rgba(18,10,6,${P.l2})`); x.fillStyle = gr; x.fillRect(0, 0, W, H); _l2c.low = c; }
    else { const w = mk(), x = w.getContext("2d"), gr = x.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, S * 0.68); gr.addColorStop(0, `rgba(255,205,135,${P.w0})`); gr.addColorStop(0.35 / 0.62 * 0.62, `rgba(235,160,85,${P.w1})`); gr.addColorStop(0.62, "rgba(235,160,85,0)"); gr.addColorStop(1, "rgba(235,160,85,0)"); x.fillStyle = gr; x.fillRect(0, 0, W, H); _l2c.warm = w;
      const v = mk(), y = v.getContext("2d"), vg = y.createRadialGradient(W / 2, H / 2, R * 0.48, W / 2, H / 2, R); vg.addColorStop(0, "rgba(14,10,8,0)"); vg.addColorStop(0.46, `rgba(14,10,8,${P.v1})`); vg.addColorStop(1, `rgba(14,10,8,${P.v2})`); y.fillStyle = vg; y.fillRect(0, 0, W, H); _l2c.vig = v; }
  }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  if (low && P.lsc > 0) { g.globalCompositeOperation = "soft-light"; g.globalAlpha = P.lsc; g.drawImage(cv, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; } /* 대비 곡선: 화면을 자기 위에 soft-light 로 한 번(필터 없음) */
  if (low) { g.drawImage(_l2c.low, 0, 0); if (P.lov > 0) { g.globalCompositeOperation = "overlay"; g.globalAlpha = P.lov; g.fillStyle = `rgb(${P.ovc})`; g.fillRect(0, 0, W, H); } g.restore(); return; }
  const gr0 = typeof GL_GRADE !== "undefined" && GL_GRADE[theme().look || theme().room];
  if (gr0 && P.ga > 0) { g.globalCompositeOperation = "multiply"; g.globalAlpha = P.ga; g.fillStyle = `rgb(${gr0[0].map((v) => Math.round(Math.min(1, v) * 255)).join(",")})`; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
  if (P.sc > 0) { g.globalCompositeOperation = "soft-light"; g.globalAlpha = P.sc; g.drawImage(cv, 0, 0); g.globalAlpha = 1; }
  { const lk = typeof lookOf === "function" ? lookOf(theme().look || theme().room) : null, ex = window.__exp2d != null ? window.__exp2d : theme().exp2d || lk && lk.exp2d || 1; if (ex > 1.001) { g.globalCompositeOperation = "lighter"; g.globalAlpha = Math.min(1, ex - 1); g.drawImage(cv, 0, 0); g.globalAlpha = 1; } } /* 12-23 Fable B4: 보통 화질 층 노출 — 고화질 환경광(ambGL)만큼 2D 에선 안 밝아져 1층이 25% 어두웠음, 자기 그림을 lighter 로 한 번 더해 ×exp2d */
  if (P.mw > 0) { g.globalCompositeOperation = "multiply"; g.globalAlpha = P.mw; g.fillStyle = `rgb(${P.mwc})`; g.fillRect(0, 0, W, H); }
  if (P.ov > 0) { g.globalCompositeOperation = "overlay"; g.globalAlpha = P.ov; g.fillStyle = `rgb(${P.ovc})`; g.fillRect(0, 0, W, H); }
  g.globalAlpha = 1; g.globalCompositeOperation = "screen"; g.drawImage(_l2c.warm, 0, 0);
  g.globalCompositeOperation = "source-over"; g.drawImage(_l2c.vig, 0, 0);
  g.restore();
}
function inkTrans(g, k) {
  if (k <= 0) return; const W = cv.width, H = cv.height, R = Math.hypot(W, H) * 0.42;
  if (SAVE && SAVE.settings.low) { g.fillStyle = `rgba(14,10,8,${k})`; g.fillRect(0, 0, W, H); return; }
  const bl = inkBlots(); g.save();
  _INK_DROPS.forEach((d, i) => { const q = clamp((k - d.d) / (1 - d.d), 0, 1); if (q <= 0) return; const r = R * d.s * Math.pow(q, 0.8) * 1.3, x = d.x * W, y = d.y * H;
    g.setTransform(1, 0, 0, 1, x, y); g.rotate(i * 2.39 + q * 0.15); g.drawImage(bl[i % 3], -r, -r, r * 2, r * 2); });
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (k > 0.6) { const a = (k - 0.6) / 0.4; g.fillStyle = `rgba(14,10,8,${a})`; g.fillRect(0, 0, W, H); // 다 덮일 때 먹빛 위에 한지 결을 살짝(단색 검정 대신)
    if (typeof hanjiTile === "function") { g.globalCompositeOperation = "soft-light"; g.globalAlpha = a * 0.18; g.fillStyle = g.createPattern(hanjiTile(), "repeat"); g.fillRect(0, 0, W, H); } }
  g.restore();
}
// 12-01 새 요괴 도감 등록 알림 — 화면 아래 가운데 한지 띠 한 줄 (싸우는 자리에 글자가 쌓이지 않게)
function drawCodexNote(g, n) {
  const D = n.dur || 2.2, k = G.time - n.t0, a = Math.min(1, k / 0.2, (D - k) / 0.4); if (a <= 0) return; /* 12-04 폰 화면에서 싸움터 가운데를 가려 위쪽 관문 글 밑으로·작게 */
  let x = RW / 2, y = RH * 0.135 + Math.min(1, k / 0.2) * 6; const tx = n.text || (n.n > 1 ? `도감에 새 요괴 ${n.n}마리 · ${n.name}` : `도감에 새 요괴 · ${n.name}`);
  g.save(); g.globalAlpha = a; g.font = '600 22px "Hahmlet", "Gowun Batang", serif'; g.textAlign = "center"; g.textBaseline = "middle";
  const w = g.measureText(tx).width + 70, h = 40, ic = IMG.ui_codex || IMG.emo_book;
  if (!window.__oldNote) { tipUiBoxes(); const T = g.getTransform(), B = _tipUi.L.map((q) => [(q[0] - T.e) / T.a, (q[1] - T.f) / T.d, (q[2] - T.e) / T.a, (q[3] - T.f) / T.d]), y0 = -T.f / T.d, H = cv.height / T.d; for (let i = 0; i < 4; i++) { let mv = 0; for (const q of B) if (q[1] < y0 + H * 0.3 && q[3] < y0 + H * 0.42 && x + w / 2 > q[0] - 6 && x - w / 2 < q[2] + 6 && y + h / 2 > q[1] - 6 && y - h / 2 < q[3] + 6) { y = q[3] + 8 + h / 2; mv = 1; } if (!mv) break; } } /* 12-25: 작은 화면(640)에서 체력 막대·엽전에 깔려 글이 잘리던 것 → 겹치면 그 아래로 내림 */
  { const T = g.getTransform(); n._b = [(x - w / 2) * T.a + T.e, (y - h / 2) * T.d + T.f, (x + w / 2) * T.a + T.e, (y + h / 2) * T.d + T.f]; }
  g.fillStyle = "rgba(22,17,14,0.82)"; g.beginPath(); g.roundRect ? g.roundRect(x - w / 2, y - h / 2, w, h, 6) : g.rect(x - w / 2, y - h / 2, w, h); g.fill();
  g.strokeStyle = "rgba(236,226,204,0.3)"; g.lineWidth = 1; g.stroke(); g.fillStyle = "#c8432a"; g.fillRect(x - w / 2, y - h / 2 + 8, 3, h - 16);
  if (ic && ic.naturalWidth) g.drawImage(ic, x - w / 2 + 11, y - 12, 24, 24);
  g.fillStyle = "#ece2cc"; g.fillText(tx, x + (ic && ic.naturalWidth ? 14 : 0), y + 1); g.restore();
}
/* 12-01 사용자 "게임에 이질감이 없게": 3D 실사 같던 방 그림(바닥·벽·소품)을 메인·이야기 화면의 수묵·한지 톤으로 맞춤.
   채도를 덜고(먹빛), 따뜻한 먹색을 살짝 입히고, 한지 섬유 무늬를 곱함 → 캐릭터·요괴가 바닥보다 먼저 보임. 방 캐시에 한 번만 함(성능 영향 없음) */
let _hanji = null;
function hanjiTile() {
  if (_hanji) return _hanji;
  const S = 512, c = document.createElement("canvas"); c.width = c.height = S; const g = c.getContext("2d");
  let sd = 1201; const rr = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  g.fillStyle = "#efe6d2"; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 46; i++) { const x = rr() * S, y = rr() * S, R = 40 + rr() * 120, gr = g.createRadialGradient(x, y, 0, x, y, R), a = 0.05 + rr() * 0.07; gr.addColorStop(0, `rgba(160,140,110,${a})`); gr.addColorStop(1, "rgba(160,140,110,0)"); for (const [ox, oy] of [[0, 0], [S, 0], [-S, 0], [0, S], [0, -S]]) { g.save(); g.translate(ox, oy); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); g.restore(); } } // 얼룩(바둑판 이음새 없게 둘레로도)
  g.lineCap = "round";
  for (let i = 0; i < 900; i++) { const x = rr() * S, y = rr() * S, L = 6 + rr() * 34, a = rr() * 6.283, cv2 = (rr() - 0.5) * 10, dark = rr() < 0.6;
    g.strokeStyle = dark ? `rgba(120,100,75,${0.06 + rr() * 0.1})` : `rgba(255,252,240,${0.08 + rr() * 0.12})`; g.lineWidth = 0.5 + rr() * 1.1;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * L / 2 + cv2, y + Math.sin(a) * L / 2 - cv2, x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); } // 닥나무 섬유
  return (_hanji = c);
}
function inkWash(g, c, th) {
  if (SAVE && SAVE.settings && (SAVE.settings.inkWash === false || SAVE.settings.hq === false)) return; /* 12-01 중간·낮음은 그대로(셰이더 보정 없이 걸면 뿌옇게 됨) */
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const W = c.width, H = c.height;
  const room = th && th.room, sat = room === "f3" ? 0.12 : 0.2; // 불 층은 용암 빛이 살게 덜 뺌
  g.globalCompositeOperation = "saturation"; g.globalAlpha = sat; g.fillStyle = "#808080"; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = "color"; g.globalAlpha = room === "f2" ? 0.06 : 0.1; g.fillStyle = room === "f2" ? "#6f7d86" : "#8a6c4c"; g.fillRect(0, 0, W, H); // 먹빛(얼음 동굴은 푸른 먹)
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.24; const pt = g.createPattern(hanjiTile(), "repeat"); g.fillStyle = pt; g.fillRect(0, 0, W, H);
  if (room === "f2") { g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.4; g.fillStyle = "#7d8790"; g.fillRect(0, 0, W, H); } /* 12-01 새 얼음 바닥이 하얘서 눈부심 → 회청빛으로 한 단계 어둡게 */
  g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
  const vg = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.62); vg.addColorStop(0, "rgba(16,12,10,0)"); vg.addColorStop(1, "rgba(16,12,10,0.38)"); g.fillStyle = vg; g.fillRect(0, 0, W, H); // 가장자리 먹 번짐
  g.restore();
}
function drawWalls(g, th, r) {
  const [c0, c1, c2] = th.wall;
  const fr = IMG["wall_" + (th.bgRoom || th.room) + "_front"], tp = IMG["wall_" + (th.bgRoom || th.room) + "_top"];
  if (fr && fr.naturalWidth && tp && tp.naturalWidth) { drawWalls3D(g, th, fr, tp); if (th.bgRoom === "h1" && r && r.bg === 5) { g.fillStyle = "rgba(12,8,6,0.45)"; g.fillRect(0, -20, RW, BT + 20); } return; } /* 12-18 Fable round34: 대청은 그림 속 벽 위에 밝은 벽 띠가 한 겹 더 → 위 벽만 0.55 로 */
  // 윗벽: 벽돌 면
  g.fillStyle = c2; g.fillRect(0, 0, RW, BT);
  for (let row = 0; row < 5; row++) {
    const y = 18 + row * 21, off = row % 2 ? 0 : 34;
    for (let x = -off; x < RW; x += 68) {
      const sh = rnd(-12, 12);
      g.fillStyle = shade(row < 1 ? c0 : c1, sh - row * 3); g.fillRect(x + 2, y + 2, 64, 18);
      g.fillStyle = "rgba(255,255,255,0.06)"; g.fillRect(x + 2, y + 2, 64, 3);
    }
  }
  g.fillStyle = shade(c0, -20); g.fillRect(0, 0, RW, 18);
  const sg = g.createLinearGradient(0, BT, 0, BT + 60); sg.addColorStop(0, "rgba(0,0,0,0.65)"); sg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = sg; g.fillRect(BL, BT, BR - BL, 60);
  // 좌우·아래 벽 윗면
  for (const [x, y, w, h] of [[0, BT, BL, RH - BT], [BR, BT, RW - BR, RH - BT], [0, BB, RW, RH - BB]]) {
    g.fillStyle = c1; g.fillRect(x, y, w, h);
    for (let i = 0; i < (w > h ? w / 60 : h / 60); i++) { g.fillStyle = shade(c0, rnd(-10, 14)); if (w > h) g.fillRect(x + i * 60 + 2, y + 6, 56, h - 12); else g.fillRect(x + 6, y + i * 60 + 2, w - 12, 56); }
  }
  // 입체감: 벽 윗면 턱(밝게), 벽 아래 받침돌, 안쪽 모서리 하이라이트
  const capG = g.createLinearGradient(0, BT - 16, 0, BT); capG.addColorStop(0, shade(c0, 40)); capG.addColorStop(1, shade(c1, -10));
  g.fillStyle = capG; g.fillRect(BL - 4, BT - 16, BR - BL + 8, 16);
  g.fillStyle = "rgba(255,240,210,0.18)"; g.fillRect(BL - 4, BT - 16, BR - BL + 8, 3);
  g.fillStyle = shade(c2, -10); g.fillRect(BL, BT, BR - BL, 6);
  for (const [x0, x1] of [[BL - 6, BL], [BR, BR + 6]]) { g.fillStyle = "rgba(255,240,210,0.16)"; g.fillRect(x0, BT, x1 - x0, BB - BT); }
  g.fillStyle = "rgba(255,240,210,0.16)"; g.fillRect(BL, BB, BR - BL, 5);
  g.strokeStyle = "rgba(0,0,0,0.5)"; g.lineWidth = 3; g.strokeRect(BL, BT, BR - BL, BB - BT);
  const lg = (x0, y0, x1, y1) => { const gg = g.createLinearGradient(x0, y0, x1, y1); gg.addColorStop(0, "rgba(0,0,0,0.5)"); gg.addColorStop(1, "rgba(0,0,0,0)"); return gg; };
  g.fillStyle = lg(BL, 0, BL + 40, 0); g.fillRect(BL, BT, 40, BB - BT);
  g.fillStyle = lg(BR, 0, BR - 40, 0); g.fillRect(BR - 40, BT, 40, BB - BT);
  // 모서리 기둥
  for (const [x, y] of [[BL, BT], [BR, BT], [BL, BB], [BR, BB]]) { g.fillStyle = shade(c0, 10); g.beginPath(); g.arc(x, y, 30, 0, 7); g.fill(); g.fillStyle = shade(c0, 30); g.beginPath(); g.arc(x - 6, y - 6, 18, 0, 7); g.fill(); }
}
const _pbs = {};
const PROP_K = { prop_f3a: 0.72, prop_f3b: 0.78 }; /* 12-27 측정(화덕 121 : 바닥 99)·Gemini "화덕 +15~25% 밝아 스티커처럼 뜸": 어두운 부분이 많아 평균만 맞추면 밝은 면이 떠 보이는 소품은 더 낮춤 */
/* 12-27 그림을 한 번에 1/3 로 줄이면 먹선이 톱니처럼 깨짐 → 절반씩 나눠 줄여 화면 크기로 한 번 만들어 둠 */
function propFit(c, key, w) { const W = c.width || c.naturalWidth, H = c.height || c.naturalHeight, w1 = halfTo(W, w); if (window.__noPropFit || c.naturalWidth || !w1) return c; const k = key + "|fit" + w1; if (tintCache[k]) return tintCache[k];
  let s = c, cw = W, ch = H; const h1 = Math.max(1, Math.round(H * w1 / W)); for (;;) { const nw = Math.max(w1, Math.ceil(cw / 2)), nh = nw === w1 ? h1 : Math.ceil(ch / 2), d = document.createElement("canvas"); d.width = nw; d.height = nh; const x = d.getContext("2d"); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; x.drawImage(s, 0, 0, cw, ch, 0, 0, nw, nh); s = d; cw = nw; ch = nh; if (nw === w1) break; } tintAdd(s, key); return (tintCache[k] = s); }
/* 12-27 Gemini "접지 그림자가 옅어 붕 떠 보임": 둥근 원 대신 그림 밑동 윤곽을 따라 그린 접지 그림자(meta base 가 없는 소품도 자동) */
function propContour(img, key) { const pad = 40, W = img.naturalWidth, H = img.naturalHeight, n = 48, t = document.createElement("canvas"); t.width = n; t.height = 96; const y = t.getContext("2d", { willReadFrequently: true }); y.drawImage(img, 0, 0, n, 96); let d; try { d = y.getImageData(0, 0, n, 96).data; } catch (e) { return null; }
  const lo = []; for (let i = 0; i < n; i++) { let b = -1; for (let j = 95; j > 60; j--) if (d[(j * n + i) * 4 + 3] > 110) { b = j; break; } if (b >= 0) lo.push([(i + 0.5) / n * W, (b + 1) / 96 * H]); } if (lo.length < 6) return null;
  const c = document.createElement("canvas"); c.width = W + pad * 2; c.height = H + pad * 2; const x = c.getContext("2d"), dp = W * 0.2; x.translate(pad, pad);
  for (const [bl, dy, a] of [[11, 8, 0.6], [4, 5, 0.62]]) { x.filter = `blur(${bl}px)`; x.fillStyle = `rgba(16,11,8,${a})`; x.beginPath(); lo.forEach(([X, Y], i) => (i ? x.lineTo(X, Y + dy) : x.moveTo(X, Y + dy))); for (let i = lo.length - 1; i >= 0; i--) x.lineTo(lo[i][0], lo[i][1] - dp * Math.sin(Math.PI * i / (lo.length - 1))); x.closePath(); x.fill(); } c._pad = pad; return c; }
function propBaseShadow(g, o) { /* 12-11 ⑪ 해태상: 기단 바닥 모양(meta base 네 점) 그대로 진한 접지 그림자 — 기단 앞 모서리 아래로 떨어지던 둥근 그림자 대신 */ const img = IMG[o.prop], M = ASSETS.meta && ASSETS.meta[o.prop]; if (!img || !img.naturalWidth || window.__noBaseSh) return false;
  let c = _pbs[o.prop]; if (!c && !(M && M.base)) { c = propContour(img, o.prop); if (!c) return false; _pbs[o.prop] = c; } if (!c) { const W = img.naturalWidth, H = img.naturalHeight, pad = 40; c = document.createElement("canvas"); c.width = W + pad * 2; c.height = H + pad * 2; const x = c.getContext("2d"), B = M.base, cx = B.reduce((a, p) => a + p[0], 0) / 4, cy = B.reduce((a, p) => a + p[1], 0) / 4;
    x.translate(pad, pad); x.filter = "blur(9px)"; x.fillStyle = "rgba(20,14,10,0.62)"; x.beginPath(); B.forEach(([px, py], i) => { const X = cx + (px - cx) * 1.12, Y = cy + (py - cy) * 1.12 + 6; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.closePath(); x.fill();
    x.filter = "blur(3px)"; x.fillStyle = "rgba(14,10,7,0.7)"; x.beginPath(); B.forEach(([px, py], i) => { const X = cx + (px - cx) * 1.02, Y = cy + (py - cy) * 1.02 + 3; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.closePath(); x.fill(); c._pad = pad; _pbs[o.prop] = c; }
  const H0 = o.r * 4.6, sc = M ? H0 * M.s : H0 / img.naturalHeight, ax = M ? M.fx * sc : (img.naturalWidth * sc) / 2, ay = M ? M.fy * sc : img.naturalHeight * sc, pd = c._pad * sc; g.save(); if (o.mir) { g.translate(o.x, 0); g.scale(-1, 1); g.translate(-o.x, 0); } g.globalAlpha = Math.max(0.5, o._fa == null ? 1 : o._fa); /* 12-18 Fable 35차: 소품이 반투명해질 때 그림자만 검은 삼각으로 남음 → 같이 옅게(최소 0.5) */ g.drawImage(c, o.x - ax - pd, propFootY(o) - ay - pd, c.width * sc, c.height * sc); g.restore(); return true; }
/* 12-14 디렉터 "엽전·캐릭터 등이 어색하게 떠 보임" + "바닥과 벽이 안 어우러짐" → 소품·벽 그림의 밝기·채도를 그 방 바닥 그림에 맞춤(한 번 재고 캐시) */
const _imgSt = {};
function imgStat(img, key, cx0, cy0, cx1, cy1) { const k = key + ":" + (cx0 || 0); if (_imgSt[k]) return _imgSt[k]; if (!img || !img.naturalWidth) return null;
  try { const c = document.createElement("canvas"); c.width = c.height = 48; const x = c.getContext("2d"), W = img.naturalWidth, H = img.naturalHeight; x.drawImage(img, (cx0 || 0) * W, (cy0 || 0) * H, ((cx1 || 1) - (cx0 || 0)) * W, ((cy1 || 1) - (cy0 || 0)) * H, 0, 0, 48, 48); const d = x.getImageData(0, 0, 48, 48).data; let L = 0, S = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 128) continue; const r = d[i], g = d[i + 1], b = d[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b); L += 0.299 * r + 0.587 * g + 0.114 * b; S += mx ? (mx - mn) / mx : 0; n++; }
    if (!n) return null; return (_imgSt[k] = { L: L / n, S: S / n }); } catch (e) { return null; } }
function floorStat(th, r) { const R_ = th.bgRoom || th.room, bg = IMG["room_" + R_ + "_" + ((r && r.bg) || 1)] || IMG["room_" + R_ + "_1"]; return imgStat(bg, "floor_" + R_ + "_" + ((r && r.bg) || 1), 0.25, 0.25, 0.75, 0.75); }
function matchFilter(img, key, th, r, kL, base, hi) { const f = floorStat(th, r), m = imgStat(img, key); if (!f || !m) return base;
  const b = Math.max(0.55, Math.min(hi || 1.15, Math.round((f.L * kL / m.L) * 20) / 20)), sa = Math.max(0.5, Math.min(1.1, Math.round(((f.S + 0.02) / Math.max(0.05, m.S)) * 20) / 20)); return `saturate(${sa}) brightness(${b}) contrast(0.95)`; }
/* 12-25 D5·B8: 상자·우물·대장간만 원본 색 그대로라 떠 보임(GPT·Gemini 공통 지적) → 다른 소품처럼 바닥색에 맞추되, 다가가는 물건이라 조금 덜 맞춤(toneK) */
function itemTone(img, key) { const k = window.__itemTone != null ? window.__itemTone : 1; if (!k) return img; const m = /saturate\(([\d.]+)\) brightness\(([\d.]+)\)/.exec(matchFilter(img, key, theme(), G.cur, 1, "saturate(1) brightness(1)")), q = (v) => (1 + (v - 1) * k).toFixed(2); return tinted(img, key + "_i" + k, `saturate(${(/^chest/.test(key) && window.__chestSh !== 0 ? 0.8 : 1) * (q(+m[1]))}) brightness(${q(+m[2])})`); }
/* 밑동 모양대로 부드러운 접지 그림자. pts = 그림 폭·높이에 대한 비율, 없으면 둥근 밑동 */
const ITEM_BASE = { chest_closed: [[0.06, 0.73], [0.34, 0.99], [0.97, 0.76], [0.69, 0.5]], well: null, obj_forge: null }, _ibs = {};
function itemShadow(g, key, x, y, w, h) { let c = _ibs[key]; if (!c) { const W = 200, H = Math.round(200 * h / w), p = 40, B = ITEM_BASE[key]; c = document.createElement("canvas"); c.width = W + p * 2; c.height = H + p * 2; const q = c.getContext("2d"); q.translate(p, p);
    for (const [bl, k, dy, a] of B && window.__chestSh !== 0 ? [[10, 1.3, 10, 0.6], [4, 1.12, 7, 0.7]] : [[10, 1.14, 6, 0.5], [3, 1.03, 3, 0.55]]) { q.filter = `blur(${bl}px)`; q.fillStyle = `rgba(18,12,9,${a})`; q.beginPath(); if (B) { const cx = (B[0][0] + B[2][0]) / 2, cy = (B[1][1] + B[3][1]) / 2; B.forEach(([u, v], i) => { const X = (cx + (u - cx) * k) * W, Y = (cy + (v - cy) * k) * H + dy; i ? q.lineTo(X, Y) : q.moveTo(X, Y); }); q.closePath(); } else q.ellipse(W / 2, H - W * 0.2, W * 0.49 * k, W * 0.21 * k, 0, 0, 7); q.fill(); } c._s = [W, H, p]; _ibs[key] = c; }
  const [W, H, p] = c._s, sx = w / W, sy = h / H; g.drawImage(c, x - p * sx, y - p * sy, c.width * sx, c.height * sy); }
/* 12-25 Fable: 폰(844x390)에서 이름표 글자가 9.5px 안팎으로 작음 → 화면에서 11.5px 아래로 내려가지 않게 키움(최대 1.35배) */
function lblK() { const r = cv.clientWidth ? cv.width / cv.clientWidth : 1; return window.__lblK || Math.max(1, Math.min(1.35, (11.5 * r) / (19 * view.s))); }
function itemLabel(g, tx, x, y, col) { g.save(); const lk = lblK(); if (lk > 1) { g.translate(x, y); g.scale(lk, lk); g.translate(-x, -y); } g.font = window.__lblF || '400 19px "Do Hyeon", sans-serif'; g.textAlign = "center"; g.lineJoin = "round"; const w = g.measureText(tx).width + 20; g.fillStyle = "rgba(22,17,14,0.78)"; g.beginPath(); g.roundRect ? g.roundRect(x - w / 2, y - 19, w, 27, 5) : g.rect(x - w / 2, y - 19, w, 27); g.fill(); g.fillStyle = col; g.fillText(tx, x, y + 1); g.restore(); }
/* 12-27 GPT 결정: 소품 밝은 면(위 15% 평균)이 바닥 밝은 면의 0.92배를 넘지 않게 — 평균만 맞추면 먹선 굵은 소품은 전체가 밝아져 떠 보임(돌무더기 1.11·얼음 장독 1.26배). 밝은 면만 눌러 먹선·어두운 면은 그대로 */
const PROP_HI = 0.92, _topL = {};
function topLum(img, key, a0) { if (_topL[key]) return _topL[key]; try { const c = document.createElement("canvas"); c.width = c.height = 96; const x = c.getContext("2d"), W = img.naturalWidth || img.width, H = img.naturalHeight || img.height; x.drawImage(img, a0 * W, a0 * H, (1 - 2 * a0) * W, (1 - 2 * a0) * H, 0, 0, 96, 96); const d = x.getImageData(0, 0, 96, 96).data, v = [];
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 127) v.push(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]); if (!v.length) return 0; v.sort((p, q) => q - p); const n = Math.max(1, Math.round(v.length * 0.15)); let s = 0; for (let i = 0; i < n; i++) s += v[i]; return (_topL[key] = s / n); } catch (e) { return 0; } }
function propTinted(img, key, th, r, filter) { const c0 = tinted(img, key, filter); if (c0 === img || window.__noPropHi) return c0;
  const R_ = th.bgRoom || th.room, bn = (r && r.bg) || 1, bg = IMG["room_" + R_ + "_" + bn] || IMG["room_" + R_ + "_1"]; if (!bg || !bg.naturalWidth) return c0;
  const k = key + filter + "|hi" + R_ + bn; if (tintCache[k]) return tintCache[k];
  const f = topLum(bg, "fl_" + R_ + bn, 0.25), t = topLum(c0, "pr_" + k, 0); if (!f || !t) return c0; const cap = f * PROP_HI; if (t <= cap) return c0;
  try { const c = document.createElement("canvas"); c.width = c0.width; c.height = c0.height; const x = c.getContext("2d"); x.drawImage(c0, 0, 0); const im = x.getImageData(0, 0, c.width, c.height), d = im.data, kn = cap * 0.55, sl = (cap - kn) / (t - kn);
    for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const L = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; if (L > kn) { const q = (kn + (L - kn) * sl) / L; d[i] *= q; d[i + 1] *= q; d[i + 2] *= q; } }
    x.putImageData(im, 0, 0); tintAdd(c, filter); return (tintCache[k] = c); } catch (err) { return c0; } }
const PROP_SETTLE = "saturate(0.8) brightness(0.86) contrast(0.93)"; /* 12-05 Gemini 인게임 검수 "소품·잔해가 바닥보다 밝고 진해 떠 보임" → 채도·밝기를 바닥 쪽으로(한 번 만들어 둠) */
function drawProp(g, o) {
  const img = IMG[o.prop], M = ASSETS.meta && ASSETS.meta[o.prop]; if (!img || !img.naturalWidth) return;
  const H = o.r * 4.6, sc = M ? H * M.s : H / img.naturalHeight, ax = M ? M.fx * sc : (img.naturalWidth * sc) / 2, ay = M ? M.fy * sc : img.naturalHeight * sc;
  // 캐릭터가 뒤에 있으면 반투명. 내 영웅 앞은 26%(12-25 C1: 영웅 가림 30% 이하 기준)
  const p = G.p, pW = (img.naturalWidth * sc) / 2, behind = p.y < o.y && Math.abs(p.x - o.x) < Math.max(o.r * 1.2, pW * 0.95) && unitFootY(p) > propFootY(o) - ay + 30; /* 12-25 Fable: 너비를 그림 폭에 맞춤(옆 끝에서 안 비치던 것), 발만 걸치면 비치지 않음 */
  /* 12-03 사용자 '기술 쓸 때 맵 구조물에 가려짐' → 구조물 그림 칸 안에 기술 효과·장판·투사체·뒤에 선 캐릭터가 있으면 구조물을 반투명하게(부드럽게 바뀜). 상업 2.5D 게임의 '가림 투명' 방식 */
  const bx0 = o.x - (img.naturalWidth * sc) / 2 - 20, bx1 = o.x + (img.naturalWidth * sc) / 2 + 20, by0 = propFootY(o) - ay - 20, by1 = propFootY(o), inB = (x, y, rr) => x + rr > bx0 && x - rr < bx1 && y + rr > by0 && y - rr * 0.6 < by1;
  const front = p.alive && (p.y > o.y || (!window.__oldPf2 && p.y > o.y - 45 && Math.abs(p.x - o.x) > pW * 0.8)); /* 12-25 Fable: 내 영웅이 구조물 앞에 서서 휘두른 효과까지 구조물을 비치던 것(공격 중 95%) → 효과는 늘 구조물 위에 그려지므로 앞쪽 효과는 뺌. 뒤에서 쓰는 기술은 그대로 비침 */
  let cover = behind;
  if (!cover) for (const f of G.fx) { if (f.k !== "death" && f.k !== "puff" && f.k !== "inkdecal" && f.k !== "step" && (window.__oldPf || !front || f.y < o.y - 60) && inB(f.x, f.y, Math.min(260, (f.r || 60) * 0.8))) { cover = true; break; } }
  let soft = false; if (!cover) for (const z of G.zones) if ((window.__oldPf2 || !front || z.src !== p || z.y < o.y - 60) && inB(z.x, z.y, Math.min(z.r * 0.8, 90))) { cover = soft = true; break; } /* 12-14 3층: 오행진(반지름 260) 가장자리만 스쳐도 6초 내내 구조물이 유령처럼 반투명 → 장판 가운데가 구조물 칸 안일 때만 */
  if (!cover || soft) for (const pr of G.projs) if (inB(pr.x, pr.y, 30)) { cover = true; soft = false; break; }
  if (!cover || soft) for (const u of G.units) if (u.alive && u !== p && u.y < o.y && inB(u.x, u.y - 40, 30)) { cover = true; soft = false; break; }
  o._fa = (o._fa == null ? 1 : o._fa) + ((behind && p.alive ? 0.26 : cover ? (soft ? 0.72 : 0.42) : 1) - (o._fa == null ? 1 : o._fa)) * 0.25; /* 12-14 바닥 장판은 바닥에 깔려 덜 가려짐 → 유령처럼 보이지 않게 0.72 까지만 */
  if (!window.__noPropSh2) { /* 12-14 층 다시 채점 Gemini "소품 밑 그림자 없음 → 떠 보임": 발 닿는 곳에 부드러운 바닥 그림자(테두리·빛 아님), 층별 진하기 shM */ const th9 = theme() || {}, sM = window.__shM || lookOf(th9.look || th9.room).shM || 1, sw = Math.min(img.naturalWidth * sc * 0.86, o.r * 3.2), sh = sw * shadowK() * 0.9, fy = propFootY(o); g.save(); g.globalAlpha = Math.min(0.75, 0.38 * sM * (o._fa == null ? 1 : o._fa)); g.drawImage(shadowSprite(), o.x - sw / 2 + 4, fy - sh * 0.42, sw, sh); g.restore(); }
  g.save(); if (o._fa < 0.99) g.globalAlpha = o._fa; if (o.mir) { g.translate(o.x, 0); g.scale(-1, 1); g.translate(-o.x, 0); }
  { const _pt = propTinted(img, o.prop, theme(), G.cur, matchFilter(img, o.prop, theme(), G.cur, PROP_K[o.prop] || 0.9, PROP_SETTLE, window.__propHi)); g.drawImage(propFit(_pt, o.prop + (theme().bgRoom || theme().room) + ((G.cur && G.cur.bg) || 1), img.naturalWidth * sc * Math.abs(g.getTransform().a)), o.x - ax, propFootY(o) - ay, img.naturalWidth * sc, img.naturalHeight * sc); } if (GLR.occOn && g === GLR.a) occDraw(g, img, [o.x - ax, propFootY(o) - ay, img.naturalWidth * sc, img.naturalHeight * sc]); g.restore();
}
// 3D 벽: 정면은 벽면 그림의 가운데 띠, 옆·아래는 윗면 질감 + 그림자·하이라이트
function drawWalls3D(g, th, fr, tp) {
  const sw = fr.naturalWidth, sh = Math.min(fr.naturalHeight, sw * (BT + 20) / RW);
  const _wf = matchFilter(fr, "wallF_" + th.room, th, G.cur, 0.86, "none"), _wt = matchFilter(tp, "wallT_" + th.room, th, G.cur, 0.8, "none"); /* 12-14 바닥과 어우러지게: 벽은 바닥보다 조금 어둡게·채도 맞춤 */
  g.filter = _wf; g.drawImage(fr, 0, (fr.naturalHeight - sh) * 0.55, sw, sh, 0, -20, RW, BT + 20); g.filter = "none";
  const top = g.createLinearGradient(0, 0, 0, 30); top.addColorStop(0, "rgba(0,0,0,0.6)"); top.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = top; g.fillRect(0, 0, RW, 30);
  const pc = document.createElement("canvas"); pc.width = pc.height = 200; { const _x = pc.getContext("2d"); const _ws = typeof window !== "undefined" && window.__wallSat; _x.filter = _ws ? ((_wt === "none" ? "" : _wt + " ") + "saturate(" + _ws + ")") : _wt; _x.drawImage(tp, 0, 0, 200, 200); } /* 12-18 Fable 35차 5번 시험: 옆 벽 무늬 채도 0.75·0.5 는 화면 변화 없음(0.498→0.481) → 되돌림, 노란 기운 원인은 다른 층(등불 빛 겹침 의심) */
  const pat = g.createPattern(pc, "repeat");
  for (const [x, y, w, h] of [[0, BT, BL, RH - BT], [BR, BT, RW - BR, RH - BT], [0, BB, RW, RH - BB]]) { g.fillStyle = pat; g.fillRect(x, y, w, h); g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(x, y, w, h); }
  // 벽 윗면 턱
  const capG = g.createLinearGradient(0, BT - 18, 0, BT); capG.addColorStop(0, "rgba(255,240,210,0.22)"); capG.addColorStop(1, "rgba(0,0,0,0.35)");
  g.fillStyle = capG; g.fillRect(BL - 6, BT - 18, BR - BL + 12, 18);
  // 안쪽 모서리 빛·그림자
  const sg = g.createLinearGradient(0, BT, 0, BT + 70); sg.addColorStop(0, "rgba(0,0,0,0.7)"); sg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = sg; g.fillRect(BL, BT, BR - BL, 70);
  const lg = (x0, x1) => { const gg = g.createLinearGradient(x0, 0, x1, 0); gg.addColorStop(0, "rgba(0,0,0,0.55)"); gg.addColorStop(1, "rgba(0,0,0,0)"); return gg; };
  g.fillStyle = lg(BL, BL + 50); g.fillRect(BL, BT, 50, BB - BT); g.fillStyle = lg(BR, BR - 50); g.fillRect(BR - 50, BT, 50, BB - BT);
  { /* 12-14 디렉터 "바닥과 벽이 안 어우러짐"(Gemini 6.5: 경계 명도·질감 전환이 딱 끊김) → 벽 쪽 바닥 가장자리를 먹이 스며든 듯 넓고 부드럽게 */ /* 12-14 3차 Gemini 8.2 "경계 먹 농담 한 단계 더 부드럽게" → 띠 넓히고 세 단계 */ const wb = (x0, y0, x1, y1) => { const gg = g.createLinearGradient(x0, y0, x1, y1); gg.addColorStop(0, "rgba(24,17,12,0.5)"); gg.addColorStop(0.35, "rgba(24,17,12,0.24)"); gg.addColorStop(0.7, "rgba(24,17,12,0.07)"); gg.addColorStop(1, "rgba(24,17,12,0)"); return gg; }; g.fillStyle = wb(0, BT, 0, BT + 150); g.fillRect(BL, BT, BR - BL, 190); g.fillStyle = wb(BL, 0, BL + 170, 0); g.fillRect(BL, BT, 170, BB - BT); g.fillStyle = wb(BR, 0, BR - 170, 0); g.fillRect(BR - 170, BT, 170, BB - BT); g.fillStyle = wb(0, BB, 0, BB - 130); g.fillRect(BL, BB - 130, BR - BL, 130); }
  g.fillStyle = "rgba(255,240,210,0.2)"; g.fillRect(BL - 5, BT, 5, BB - BT); g.fillRect(BR, BT, 5, BB - BT); g.fillRect(BL, BB, BR - BL, 4);
  g.strokeStyle = "rgba(0,0,0,0.6)"; g.lineWidth = 3; g.strokeRect(BL, BT, BR - BL, BB - BT);
  // 모서리 기둥 (층 소품 그림)
  const pr = IMG["prop_" + th.room + "a"], M = ASSETS.meta && ASSETS.meta["prop_" + th.room + "a"];
  for (const [x, y] of [[BL - 4, BT + 6], [BR + 4, BT + 6]]) {
    if (pr && pr.naturalWidth && M) { const H = 150, sc = H * M.s; g.drawImage(pr, x - M.fx * sc, y - M.fy * sc, pr.naturalWidth * sc, pr.naturalHeight * sc); }
  }
}
function drawPillar(g, o, th) { /* 12-27 그림이 늦게 올 때 잠깐 보이는 자리: 파란 얼음 가시·둥근 기둥(게임 화풍과 따로 놂) → 방 벽 색의 낮은 돌무더기 */
  const r = o.r; g.save(); g.fillStyle = "rgba(14,10,8,0.42)"; g.beginPath(); g.ellipse(o.x + 4, o.y + r * 0.35, r * 1.25, r * 0.5, 0, 0, 7); g.fill();
  g.strokeStyle = "rgba(24,18,15,0.85)"; g.lineWidth = 2.5; g.lineJoin = "round";
  for (const [dx, dy, w, h, s] of [[-0.5, -0.35, 0.5, 0.38, -6], [0.45, -0.38, 0.52, 0.4, -12], [0, -0.75, 0.5, 0.38, 4], [-0.68, 0.08, 0.5, 0.36, -10], [0.02, 0.14, 0.56, 0.4, 0], [0.72, 0.08, 0.46, 0.34, -16]]) { { const n = parseInt(th.wall[1].slice(1), 16), L = 0.3 * (n >> 16) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255), q = (v, m) => clamp(Math.round(L * 0.75 * m + v * 0.25 + s), 0, 255); g.fillStyle = `rgb(${q(n >> 16, 1.08)},${q((n >> 8) & 255, 1)},${q(n & 255, 0.9)})`; } /* 벽 색은 1/4만, 나머지는 돌 회갈색 */ g.beginPath(); g.ellipse(o.x + dx * r, o.y + dy * r, w * r, h * r, dx * 0.2, 0, 7); g.fill(); g.stroke(); }
  g.restore();
}
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16); let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
  return `rgb(${clamp(r | 0, 0, 255)},${clamp(g | 0, 0, 255)},${clamp(b | 0, 0, 255)})`;
}

// ---------- 충돌 ----------
/* 12-27 GPT 결정: 돌진하던 우두머리·요괴가 소품에 부딪혀 옆으로 미끄러지며 예고선 밖의 사람을 때리던 것 → 소품은 지나가고 예고선 위로만. 끝났을 때 소품과 겹치면 0.2초에 걸쳐 비켜남(확 튀지 않게) */
function chargeMove(u, dt) { u.x += u.cvx * dt; u.y += u.cvy * dt; const ob = G.cur.obs; G.cur.obs = []; try { collide(u); } finally { G.cur.obs = ob; } }
function chargeOut(u) { const N = 8, r0 = G.cur; for (let k = 0; k < N; k++) schedule(0.025 * (k + 1), () => { if (!G || G.cur !== r0 || !u.alive || u.st === "charge") return; const x = u.x, y = u.y; collide(u); const w = 1 / (N - k); u.x = x + (u.x - x) * w; u.y = y + (u.y - y) * w; }); }
function collide(u) {
  const inDoor = doorZone(u);
  const minX = BL + u.r, maxX = BR - u.r, minY = BT + u.r * 0.6, maxY = BB - u.r * 0.6 - (u.kind === "hero" ? 14 : 0); /* 12-31 Fable 15차: 영웅 신발 앞코가 바닥 아래 테두리 선을 밟아 떠 보임 → 14칸 안쪽에서 멈춤(문 통로는 그대로) */
  if (!inDoor) { u.x = clamp(u.x, minX, maxX); u.y = clamp(u.y, minY, maxY); }
  else { if (inDoor === "N" || inDoor === "S") u.x = clamp(u.x, RW / 2 - DOOR_W / 2 + u.r * 0.5, RW / 2 + DOOR_W / 2 - u.r * 0.5); else u.y = clamp(u.y, RH / 2 + 20 - DOOR_W / 2 + u.r * 0.5, RH / 2 + 20 + DOOR_W / 2 - u.r * 0.5); u.x = clamp(u.x, 8, RW - 8); u.y = clamp(u.y, 30, RH - 8); }
  for (const o of G.cur.obs) { const dx = u.x - o.x, dy = u.y - o.y, d = Math.hypot(dx, dy), m = o.r + u.r * 0.8; if (d < m && d > 0.01) { u.x = o.x + (dx / d) * m; u.y = o.y + (dy / d) * m; if (Math.abs(dx) < 6) u.x += (dx >= 0 ? 2 : -2); else if (Math.abs(dy) < 6) u.y += (dy >= 0 ? 2 : -2); } } // 11-19 문 정가운데에서 기둥에 똑바로 부딪히면(6px 이내) 살짝 비켜 줌
}
// 열린 문 앞 통로에 있으면 그 방향
function doorZone(u) {
  if (u.kind !== "hero" || u.team !== 0 || roomLocked() || G.mode === "duel") return null;
  const L = G.cur.links;
  if (L.N && Math.abs(u.x - RW / 2) < DOOR_W / 2 && u.y < BT + 40) return "N";
  if (L.S && Math.abs(u.x - RW / 2) < DOOR_W / 2 && u.y > BB - 40) return "S";
  if (L.W && Math.abs(u.y - (RH / 2 + 20)) < DOOR_W / 2 && u.x < BL + 40) return "W";
  if (L.E && Math.abs(u.y - (RH / 2 + 20)) < DOOR_W / 2 && u.x > BR - 40) return "E";
  return null;
}
const blocked = (x, y) => x < BL || x > BR || y < BT || y > BB || G.cur.obs.some((o) => Math.hypot(o.x - x, o.y - y) < o.r);

// ---------- 효과 발동 ----------
function foesOf(team) { return G.units.filter((u) => u.alive && u.team !== team && (u.kind === "mob" || u.kind === "boss" || u.kind === "hero") && !(u.spawnT > 0)); }
// ---- 위치 지정 기술 (사용자 요청 11-12): 설치·낙하·순간이동 기술은 끌어서 자리 고르기 ----
function isPlaceFx(fx) { return !!fx && fx.some((f) => (f.t === "zone" && f.at !== "self") || (f.t === "strike" && !(f.scatter >= 9999)) || f.t === "blink"); }
// 구르기 (11-16, 모든 캐릭터 공통 회피): 움직이는 방향(없으면 커서 쪽)으로 짧게 굴러 잠깐 무적
const DODGE_CD = 0.5; // 11-17 사용자: 대시(구르기)에 아주 짧은 대기 시간 (1.1→0.5초)
function dodge(u, at) {
  if (u.dash || (u.cd.D || 0) > 0) return false;
  let ax = at ? at.x - u.x : 0, ay = at ? at.y - u.y : 0;
  if (u === G.p && (input.kx || input.ky)) { ax = input.kx; ay = input.ky; } else if (!at) { const ap = aimPoint(u); ax = ap.x - u.x; ay = ap.y - u.y; }
  const L = Math.hypot(ax, ay) || 1, D = 190;
  castFx(u, [{ t: "dash", dist: D, d: 0, inv: 0.3, col: "#cfe8ff" }], 1, { x: u.x + (ax / L) * D, y: u.y + (ay / L) * D });
  u.cd.D = DODGE_CD; if (u.cdMax) u.cdMax.D = DODGE_CD; if (u === G.p) { u.dodgeAt = G.time; u.dodgeN = (u.dodgeN || 0) + 1; } return true;
}
/* 12-27 GPT: 누름 기억 — 준비되기 직전(공격 0.12·구르기·기술 0.15초)에 누른 것을 버리지 않고 준비되는 순간 한 번만 실행. 새 누름이 옛것을 바꾸고, 같은 프레임이면 구르기>기술>공격. 멈춤·기절·사망·방 이동 때 지움 */
const BUF9 = { B: 0.12, D: 0.15, S: 0.15 }, bufRank = (s) => s === "D" ? 2 : s === "B" ? 0 : 1;
const bufAt = (u) => u === G.p ? input : u; /* 함께하기 손님 영웅은 방장 쪽에서 영웅마다 따로 기억 */
function bufPress(s, u = G && G.p, at) {
  if (!u || G.paused || NET.client || !u.alive || u.stunT > 0) return false; const H = bufAt(u);
  if (s === "A" ? !u.active : s !== "B" && s !== "D" && !(u.sk && u.sk[s])) return false;
  const w = BUF9[s] || BUF9.S, left = Math.max(u.cd[s] || 0, (s === "B" || s === "D") && u.dash ? u.dash.t : 0), o = H.buf;
  if (o && o.f === G.time && bufRank(o.s) > bufRank(s)) return false;
  H.buf = null; if (!(left > 0 && left <= w)) return false;
  H.buf = { s, f: G.time, end: G.time + w, at: at ? s === "D" ? { dx: at.x - u.x, dy: at.y - u.y } : at : null }; return true;
}
function bufRun(u) {
  const H = bufAt(u), o = H.buf; if (!o) return; if (G.time > o.end + 0.001) { H.buf = null; return; }
  if ((u.cd[o.s] || 0) > 0 || ((o.s === "B" || o.s === "D") && u.dash)) return;
  H.buf = null; if (o.s === "B") { basicAttack(u); return; }
  let at; if (o.at) at = o.at.dx != null ? { x: u.x + o.at.dx, y: u.y + o.at.dy } : o.at; else if (u === G.p && !input.touch && o.s !== "D" && isPlaceFx(slotFx(u, o.s))) { const p = aimPoint(u); at = aimClamp(u, p.x, p.y, placeInfo(u, o.s).range); }
  useSkill(u, o.s, at);
}
function slotFx(u, slot) { if (slot === "A") return u.active ? ACTIVES[u.active.k].fx : null; const s = u.sk && u.sk[slot]; return s ? s.fx : null; }
function placeInfo(u, slot) {
  const fx = slotFx(u, slot) || [], area = 1 + ((u.m && u.m.area) || 0); let r = 90, range = 560;
  for (const f of fx) { if (f.t === "zone") r = Math.max(r, f.r * area); if (f.t === "strike") r = Math.max(r, (f.r + (f.scatter || 0) * 0.6) * area); if (f.t === "blink") { range = f.dist; r = Math.max(r, 60); } if (f.t === "nova" && fx.some((x) => x.t === "blink")) r = Math.max(r, f.r * area); }
  return { r, range };
}
function aimClamp(u, x, y, range) { const d = Math.hypot(x - u.x, y - u.y); if (d > range) { x = u.x + ((x - u.x) / d) * range; y = u.y + ((y - u.y) / d) * range; } return clampPt({ x, y }); }
function startAim(slot, tap) {
  if (!G || G.paused || !G.p || !G.p.alive) return false;
  const u = G.p; if (!isPlaceFx(slotFx(u, slot))) return false;
  if ((slot === "A" && (!u.active || u.cd.A > 0)) || (slot !== "A" && u.cd[slot] > 0)) { if (!(tap && bufPress(slot))) UI.flashSlot(slot); return true; }
  const pi = placeInfo(u, slot); input.aim = { slot, r: pi.r, range: pi.range, x: input.mx || u.x, y: input.my || u.y, drag: false }; return true;
}
function finishAim(cancel) {
  const a = input.aim; input.aim = null; if (!a || cancel || !G || G.paused) return;
  const p = aimClamp(G.p, a.x, a.y, a.range);
  if (NET.client) { NET.sendKey(a.slot, p); return; }
  if (!useSkill(G.p, a.slot, p) && !bufPress(a.slot)) UI.flashSlot(a.slot);
}
/* 12-03 범위 표시 색을 게임 팔레트로 (12-01 규칙: 보라·네온 금지) — 색상각으로 주홍·금·녹·청·백 중 가까운 것 */
function palCol(c) { const n = parseInt(String(c || "#ffd27a").slice(1).padEnd(6, "0").slice(0, 6), 16), r = (n >> 16) / 255, gg = ((n >> 8) & 255) / 255, b = (n & 255) / 255, mx = Math.max(r, gg, b), mn = Math.min(r, gg, b);
  if (mx - mn < 0.12) return "#e8dcc0"; let h = mx === r ? ((gg - b) / (mx - mn)) % 6 : mx === gg ? (b - r) / (mx - mn) + 2 : (r - gg) / (mx - mn) + 4; h = (h * 60 + 360) % 360;
  return h < 30 || h >= 330 ? "#c8432a" : h < 70 ? "#d9a84a" : h < 160 ? "#6f9a5a" : h < 250 ? "#4f80a8" : "#4f80a8"; }
function drawAim(g) {
  const a = input.aim; if (!a || !G || !G.p) return; const u = G.p;
  if (!a.drag && !input.touch) { a.x = input.mx; a.y = input.my; }
  const p = aimClamp(u, a.x, a.y, a.range), t = G.time;
  /* 12-03 사용자 "품속 물건 사용 시 공격 범위 표시가 또 단조로워짐" — 점선 원 → 사거리 번짐 띠 + 붓 두 획 테두리 + 돌아가는 부적 문양 + 가늘어지는 조준선. 색은 그 기술 색 */
  const fx = slotFx(u, a.slot) || []; let col = (a.slot === "A" && u.active && ACTIVES[u.active.k] && (ACTIVES[u.active.k].col || (fx[0] && fx[0].col))) || (fx.find((f) => f.col) || {}).col || "#ffd27a"; col = palCol(col);
  const bc = (() => { const bk = a.slot === "A" && u.active && ACTIVES[u.active.k] && ACTIVES[u.active.k].boss; return bk && IMG["cvfx_btel_" + bk + "_circle"] && IMG["cvfx_btel_" + bk + "_circle"].naturalWidth ? IMG["cvfx_btel_" + bk + "_circle"] : null; })();
  g.save();
  { const R = a.range, gr = g.createRadialGradient(u.x, u.y, R * 0.86, u.x, u.y, R); gr.addColorStop(0, hexA(col, 0)); gr.addColorStop(0.8, hexA(col, 0.10)); gr.addColorStop(1, hexA(col, 0.22));
    g.save(); g.translate(u.x, u.y); g.scale(1, 0.7); g.translate(-u.x, -u.y); g.fillStyle = gr; g.beginPath(); g.arc(u.x, u.y, R, 0, 7); g.fill(); g.restore();
    g.strokeStyle = hexA(col, 0.38); g.lineWidth = 1.6; g.beginPath(); g.ellipse(u.x, u.y, R, R * 0.7, 0, 0, 7); g.stroke(); }
  { const dx = p.x - u.x, dy = p.y - 20 - u.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, gr = g.createLinearGradient(u.x, u.y - 20, p.x, p.y);
    gr.addColorStop(0, hexA(col, 0.05)); gr.addColorStop(1, hexA(col, 0.75)); g.fillStyle = gr; g.beginPath(); g.moveTo(u.x + nx * 1, u.y - 20 + ny * 1); g.lineTo(p.x + nx * 5, p.y + ny * 5); g.lineTo(p.x - nx * 5, p.y - ny * 5); g.lineTo(u.x - nx * 1, u.y - 20 - ny * 1); g.fill(); }
  const pul = 1 + Math.sin(t * 6) * 0.03, R = a.r * pul;
  { const gr = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, R); gr.addColorStop(0, hexA(col, 0.06)); gr.addColorStop(0.75, hexA(col, 0.16)); gr.addColorStop(1, hexA(col, 0.3));
    g.save(); g.translate(p.x, p.y); g.scale(1, 0.7); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill();
    if (bc) { g.globalAlpha = 0.55; g.rotate(t * 0.6); g.drawImage(bc, -R, -R, R * 2, R * 2); } g.restore(); }
  if (!bc) vfx(g, "rune", col, p.x, p.y, R * 2, R * 1.4, t * 0.6, 0.5); /* 12-03 Gemini: 홀로그램 같음 → 문양 0.7→0.5 */
  for (let s2 = 0; s2 < 2; s2++) { g.lineWidth = [4, 1.6][s2]; g.strokeStyle = hexA(col, [0.3, 0.9][s2]); g.beginPath(); g.ellipse(p.x + (s2 ? 0.8 : 0), p.y, R * (1 + s2 * 0.01), R * 0.7, 0, 0, 7); g.stroke(); }
  g.fillStyle = "#fff6dc"; g.beginPath(); g.ellipse(p.x, p.y, 4, 2.8, 0, 0, 7); g.fill();
  g.restore();
}
// 즉사기는 확률로만 (사용자 요청 11-12: 무조건 즉사 금지) — 한 번 맞을 때마다 25%
const EXEC_CHANCE = 0.25;
function aimPoint(u) {
  // 타겟팅: 대상을 고정하면 공격·기술이 그 적에게 (사용자 요청 11-11)
  if (u === G.p && G.target && G.target.alive) return { x: G.target.x, y: G.target.y };
  const c = ctrlOf(u);
  if (c && !c.touch && (c.mouseT > 0 || c.mt)) return { x: c.mx, y: c.my };
  const foes = foesOf(u.team).filter((f) => !(f.kind === "hero" && hasBuff(f, "stealth")));
  let best = null, bd = 1e9; for (const f of foes) { const d = dist(u, f); if (d < bd) { bd = d; best = f; } }
  if (best) return { x: best.x, y: best.y };
  return { x: u.x + Math.cos(u.face) * 200, y: u.y + Math.sin(u.face) * 200 };
}
// 효과 그림 키: 캐릭터 기술 = cvfx_sk_<캐릭터>_<번호>, 우두머리 품속 물건 = cvfx_bx_*, 그 밖 = 가장 가까운 속성(cvfx_el_<속성>_burst/field/strike)
function nearEl(col) {
  if (!col || col[0] !== "#") return null; const n = parseInt(col.slice(1), 16), r = n >> 16, gg = (n >> 8) & 255, b = n & 255;
  let best = null, bd = 1e9; for (const e of ACT_EL) { const m = parseInt(e.col.slice(1), 16), d = (r - (m >> 16)) ** 2 + (gg - ((m >> 8) & 255)) ** 2 + (b - (m & 255)) ** 2; if (d < bd) { bd = d; best = e.k; } }
  return best;
}
function sigOf(list, base) {
  if (base) return base;
  const f = list.find((x) => x.col) || {}; const el = nearEl(f.col); return el ? "cvfx_el_" + el + "_" : null;
}
function sigImg(vk, t) {
  if (!vk) return null; const k = vk.endsWith("_") ? vk + (t === "zone" ? "field" : t === "strike" ? "strike" : "burst") : vk;
  return IMG[k] && IMG[k].naturalWidth ? k : null;
}
function yokaiEl(t) {
  if (t.kind === "boss") { const d = BOSSES[t.type]; const fl = d && d.fl ? d.fl : FLOORS.findIndex((f) => f.boss === t.type) + 1; return YOKAI_EL[((fl || 1) - 1) % 5]; }
  if (G.mode === "story") return YOKAI_EL[stElI()];
  if (G.mode === "endless") return YOKAI_EL[((G.eFloor || 1) - 1) % 5];
  return null;
}
function affinity(el, t) { const Y = el && yokaiEl(t); if (!Y) return 1; return Y.strong.includes(el) ? 1 + AFF_UP : Y.weak.includes(el) ? 1 - AFF_DOWN : 1; }
// 11-20 피해 기록(로그라이크 인기작의 판 결과 '피해 기록판'): 기술마다 이름표(DMG_TAG) — 시전 중에 만든 투사체·장판·예고·구슬·예약 효과에 붙여 나중에 맞혀도 그 기술로 셈
let DMG_TAG = null;
/* 12-04 기술 모양 바꾸는 강화(data.js tf_*): 단계 = u.m.tf_x (같은 강화 최대 3번). 기본 공격에는 안 붙음 */
const tfLv = (u, k) => (u && u.kind === "hero" && u.m && u.m[k]) || 0;
function heroTfKinds(u) { const s = new Set(); for (const sl in (u && u.sk) || {}) { if (sl === "R") continue; const sk = u.sk[sl]; if (sk && sk.fx) for (const f of sk.fx) { s.add(f.t); if (f.fx) s.add(f.fx.t); } } return s; }
function tfBolt(u, f0, base, lv, arc) { if (!f0) return; let best = null, bd = 260; for (const f of foesOf(u.team)) { if (f === f0 || !f.alive) continue; const d = Math.hypot(f.x - f0.x, f.y - f0.y); if (d < bd) { bd = d; best = f; } } if (!best) return; G.fx.push({ k: "bolt", x: f0.x, y: f0.y - 16, x2: best.x, y2: best.y - 16, t: 0, max: 0.25, col: "#e6c27a" }); hit(u, best, base * (0.45 + 0.25 * lv), { from: u, stun: 0.25, arc }); }
function castFx(u, list, pow, aim, opt = {}) {
  const el = opt.el || (u.kind === "hero" ? (opt.basic ? u.el : nearEl((list.find((x) => x.col) || {}).col) || u.el) : null), prevEl = G.castEl; G.castEl = el;
  const prevTag = DMG_TAG, tag = opt.tag || (opt.basic ? "기본 공격" : null) || prevTag, n0 = [G.projs.length, G.zones.length, G.tele.length, G.orbs.length, G.timers.length]; DMG_TAG = tag;
  try { castFx0(u, list, pow, aim, Object.assign(opt, { el })); } finally {
    G.castEl = prevEl; DMG_TAG = prevTag;
    if (tag) { [G.projs, G.zones, G.tele, G.orbs].forEach((arr, i) => { for (let j = n0[i]; j < arr.length; j++) if (arr[j] && !arr[j].tag) arr[j].tag = tag; });
      for (let j = n0[4]; j < G.timers.length; j++) { const tm = G.timers[j], f = tm.fn; if (!tm.tag) { tm.tag = tag; tm.fn = () => { const pv = DMG_TAG; DMG_TAG = tag; try { f(); } finally { DMG_TAG = pv; } }; } } }
  }
}
function castFx0(u, list, pow, aim, opt = {}) {
  if (opt.vk && !list.some((x) => x.t === "nova" || x.t === "zone" || x.t === "strike" || x.t === "beam" || (x.fx && x.fx.t === "nova"))) {
    const k = sigImg(opt.vk, "burst"); if (k) { const D = INK_DIR.get(k), aa = D && aim ? Math.atan2(aim.y - u.y, aim.x - u.x) : 0, dr = D ? aa - D[0] * Math.PI / 180 : 0, lf = D && D[0] === 0 && Math.cos(aa) < 0, dsh = FX_INK.has(k) && aim && list.find((x) => x.t === "dash"), fw = dsh ? Math.min(dsh.dist, Math.hypot(aim.x - u.x, aim.y - u.y) || dsh.dist) * 0.6 : D ? D[1] : 0, ab = dsh ? Math.atan2(aim.y - u.y, aim.x - u.x) : aa; G.fx.push({ k: "sig", key: k, x: u.x + Math.cos(ab) * fw, y: u.y - 20 + Math.sin(ab) * fw, r: 120, t: 0, max: k === "cvfx_sk_priest_3" ? 0.9 : FX_INK.has(k) ? 0.75 : 0.6, fol: FX_INK.has(k) && !fw ? u : null, rot: dr, fy: lf ? -1 : 1 }); } /* 12-12 테스트부 재검수: 방향 있는 먹 그림(창·화살·돌진)이 늘 오른쪽을 봄 → 겨눈 쪽으로, 왼쪽이면 위아래 뒤집기 */
  }
  for (const fx of list) {
    if (fx.delay) { schedule(fx.delay, () => { if (!u.alive) return; const pe = G.castEl; G.castEl = opt.el; try { runFx(u, fx, pow, aimPoint(u), opt); } finally { G.castEl = pe; } }); continue; }
    runFx(u, fx, pow, aim, opt);
  }
}
function schedule(t, fn) { G.timers.push({ t, fn }); }
function runFx(u, fx, pow, aim, opt) {
  const A = atkOf(u) * pow, ang = Math.atan2(aim.y - u.y, aim.x - u.x), area = 1 + ((u.m && u.m.area) || 0), team = u.team;
  u.face = ang; if (Math.abs(Math.cos(ang)) > 0.2) u.flip = Math.cos(ang) < 0;
  const basic = !!opt.basic, tfOn = !basic && !opt.ult; /* 12-04 기술 모양 강화는 기술 3개에만(기본 공격·비기 제외) */
  switch (fx.t) {
    case "proj": {
      let n = fx.n || 1; const vol = basic && u.m && u.m.multi ? { n, h: new Map() } : null; /* 12-26 갈래 기운: 한 번에 쏜 투사체가 맞힌 적을 같이 셈 */ if (vol) n += Math.min(3, u.m.multi);
      const spread = fx.spread != null ? fx.spread : n > 1 ? 0.25 * (n - 1) : 0;
      for (let i = 0; i < n; i++) {
        const a = ang + (n > 1 ? (spread >= 6 ? (i / n) * Math.PI * 2 : -spread / 2 + (spread * i) / (n - 1)) : 0);
        G.projs.push({ ivk: opt && opt.vk && FX_INK.has(opt.vk) ? opt.vk : null, x: u.x + Math.cos(a) * 20, y: u.y - 16 + Math.sin(a) * 20, vx: Math.cos(a) * fx.spd, vy: Math.sin(a) * fx.spd, r: fx.r, team, src: u, d: A * fx.d, life: fx.life, pierce: fx.pierce || 0,
          hit: new Set(), home: fx.home || 0, explode: fx.explode ? fx.explode * area : 0, burn: fx.burn || (basic && u.m && u.m.burn ? 3 + 1.5 * (u.m.burn - 1) : 0), slow: fx.slow || (basic && u.m && u.m.chill ? Math.min(0.75, 0.35 + 0.1 * (u.m.chill - 1)) : 0),
          stun: fx.stun || 0, knock: fx.knock || 0, pull: fx.pull, drain: fx.drain || 0, mark: fx.mark, slowDur: fx.slowDur, col: fx.col, alt: fx.alt && i % 2 ? fx.alt : null, shape: fx.shape || "orb", basic, vol, ang: a, cid: u.kind === "hero" ? u.id : null, el: G.castEl });
      }
      { const tp = tfOn && tfLv(u, "tf_proj"), p0 = G.projs[G.projs.length - 1]; if (tp && p0 && !(spread >= 6)) for (const sd of [-1, 1]) { const a2 = ang + sd * (spread / 2 + 0.3); G.projs.push(Object.assign({}, p0, { hit: new Set(), ang: a2, vx: Math.cos(a2) * fx.spd, vy: Math.sin(a2) * fx.spd, x: u.x + Math.cos(a2) * 20, y: u.y - 16 + Math.sin(a2) * 20, d: p0.d * (0.4 + 0.2 * tp), slow: Math.max(p0.slow || 0, 0.25) })); /* 갈래는 발을 묶음 */ } } /* 12-04 갈래 부적 */
      sfx(wSfx(u, "shot")); break;
    }
    case "arc": {
      const R = fx.r * area, a0 = fx.aim ? Math.atan2(aimPoint(u).y - u.y, aimPoint(u).x - u.x) : ang;
      for (const f of foesOf(team)) {
        const d = Math.hypot(f.x - u.x, f.y - u.y);
        if (d < R + f.r && angDiff(Math.atan2(f.y - u.y, f.x - u.x), a0) < fx.ang / 2 + Math.atan2(f.r, Math.max(d, 1))) hit(u, f, A * fx.d, { burn: basic && u.m.burn ? 3 + 1.5 * (u.m.burn - 1) : 0, slow: basic && u.m.chill ? Math.min(0.75, 0.35 + 0.1 * (u.m.chill - 1)) : 0, crit: fx.crit, basic, knock: basic ? (u._cmb === 3 ? fx9("knB3") : fx9("knB")) : fx9("knS"), from: u }), G._ah = 1;
      }
      if (u === G.p && G._ah) { const c3 = basic && u._cmb === 3, kk = basic ? (c3 ? fx9("kB3") : fx9("kB")) : fx9("kS"); hitStop9(basic ? (c3 ? fx9("hsB3") : fx9("hsB")) : fx9("hsS")); /* 12-09 세 AI: 0.03/0.045초·4/7px 은 폰에서 체감 약함 */ G.kx = (G.kx || 0) + Math.cos(a0) * kk; G.ky = (G.ky || 0) + Math.sin(a0) * kk; } G._ah = 0; // 11-18 근접 타격감
      G.fx.push({ k: "slash", x: u.x, y: u.y - 14, r: R, a: a0, w: fx.ang, t: 0, max: 0.22, col: fx.col, cid: u.kind === "hero" ? u.id : null, ell: u.kind === "hero" ? 1 : 0, cmb: basic ? u._cmb || 1 : 0 }); if (G.fx.length < 160) pushDecal({ k: "inkdecal", x: u.x + Math.cos(a0) * R * 0.55, y: u.y + Math.sin(a0) * R * 0.3 + 4, t: 0, max: basic ? 0.6 : 2.2 /* 12-11 ③ Gemini: 먹 자국 1.8~3초 남기기(기본 공격은 잦아 0.6) */, s: basic ? (fx9("cmbK")[(u._cmb || 1) - 1] || 1) : 1.4 });
      sfx(wSfx(u, "slash")); break;
    }
    case "dash": {
      const dd = Math.min(fx.dist, Math.hypot(aim.x - u.x, aim.y - u.y) || fx.dist, fx.dist);
      const T = 0.18, bk = fx.back ? -fx.dist : Math.max(dd, fx.dist * 0.6); u.dash = { bk: !!fx.back, T0: T, vx: Math.cos(ang) * (bk / T), vy: Math.sin(ang) * (bk / T), t: T, d: A * fx.d, hit: new Set(), col: fx.col, tf: tfOn ? tfLv(u, "tf_dash") : 0, tfd: A * fx.d * (0.5 + 0.35 * tfLv(u, "tf_dash")) };
      if (fx.back) for (let i = 0; i < 4; i++) schedule(i * 0.055, () => { if (u.alive && G) { pushDecal({ k: "inkdecal", x: u.x, y: u.y + 4, t: 0, max: 0.9, s: 1.5 - i * 0.2 }); G.fx.push({ k: "puff", x: u.x, y: u.y + 14, t: 0, max: 0.32, col: "#4a3d33" }); } }); /* 12-19 Fable: 뒷걸음은 자취가 없어 순간이동처럼 보임 → 먹 자국·먼지 */
      if (fx.inv) u.invT = Math.max(u.invT, fx.inv); u.tx = null;
      sfx("dash"); break;
    }
    case "blink": {
      let dx = aim.x - u.x, dy = aim.y - u.y, d = Math.hypot(dx, dy) || 1; const go = Math.min(d, fx.dist);
      let nx = u.x + (dx / d) * go, ny = u.y + (dy / d) * go;
      for (let k = 0; k < 10 && blocked(nx, ny); k++) { nx -= (dx / d) * 20; ny -= (dy / d) * 20; }
      if (!(opt && opt.vk && FX_INK.has(opt.vk))) G.fx.push({ k: "puff", x: u.x, y: u.y, t: 0, max: 0.4, col: "#ead1db" }); /* 12-12 테스트부: 먹 영웅 순간이동 흰 연기 → 먹 그림만 */
      { const tb = tfOn && tfLv(u, "tf_blink"); if (tb) { const ox = u.x, oy = u.y, R = 140 * area, dd = A * Math.max(1, fx.d || 0) * (0.6 + 0.4 * tb); schedule(0.12, () => { if (!u.alive) return; for (const f of foesOf(team)) if (Math.hypot(f.x - ox, f.y - oy) < R + f.r) hit(u, f, dd, { knock: 40, stun: 0.4, from: { x: ox, y: oy } }); G.fx.push({ k: "ring", x: ox, y: oy, r: R, t: 0, max: 0.35, col: "#c8432a" }); sfx("boom"); }); } } /* 12-04 잔상 폭발 */
      u.x = nx; u.y = ny; collide(u); u.tx = null; u.invT = Math.max(u.invT, 0.15);
      if (fx.leap || !(opt && opt.vk && FX_INK.has(opt.vk))) G.fx.push({ k: fx.leap ? "land" : "puff", x: u.x, y: u.y, t: 0, max: 0.45, col: "#ead1db" });
      sfx("blink"); break;
    }
    case "nova": {
      const R = fx.r >= 9999 ? 9999 : fx.r * area;
      const cx = u.x, cy = u.y;
      for (const f of foesOf(team)) if (R >= 9999 || Math.hypot(f.x - cx, f.y - cy) < R + f.r) {
        hit(u, f, A * fx.d, { stun: fx.stun, slow: fx.slow, slowDur: fx.slowDur, knock: fx.knock || 0, from: u, burn: fx.burn, drain: fx.drain, mark: fx.mark });
      }
      { const sk = sigImg(opt.vk, "nova"); if (sk && !(FX_INK.has(sk) && refreshSig(sk, cx, cy))) G.fx.push({ k: "sig", key: sk, x: cx, y: cy, r: R >= 9999 ? 220 : R, t: 0, max: 0.6 }); if (G.fx.length < 160 && R < 9999) pushDecal({ k: "inkdecal", x: cx, y: cy + 4, t: 0, max: 2.2, s: Math.min(3.2, Math.max(1.2, R / 62)) }); /* 12-11 ③ 범위 기술 떨어진 자리 먹 번짐 2.2초, Gemini 2차: 효과 원보다 20% 넓게(폭 2.4R) */ /* 12-03 온 방 공격: 그림을 화면 가득(700) 키우면 화면이 하얗게 덮임 → 영웅 둘레 220만(맞은 적마다 타격 효과·화면 흔들림은 그대로) */
        else G.fx.push({ k: "ring", x: cx, y: cy, r: R >= 9999 ? 1000 : R, t: 0, max: 0.4, col: fx.col, cid: u.kind === "hero" ? u.id : null }); if (u.kind === "hero" && R < 9999 && G.fx.length < 160) pushDecal({ k: "inkdecal", x: cx, y: cy + 4, t: 0, max: 2.2, s: Math.min(3.2, Math.max(1.2, R / 62)) }); /* 12-11 ③ Gemini 2차: 고리 기술도 바닥 먹 자국 먼저 */ }
      if (R > 300) G.shake = Math.max(G.shake, 10);
      { const tn = tfOn && tfLv(u, "tf_nova"); if (tn) { const dd = A * fx.d * (0.45 + 0.25 * tn), RR = R; schedule(0.5, () => { if (!u.alive) return; foesOf(team).filter((f) => RR >= 9999 || Math.hypot(f.x - cx, f.y - cy) < RR + f.r).sort((p, q) => Math.hypot(p.x - cx, p.y - cy) - Math.hypot(q.x - cx, q.y - cy)).slice(0, 10).forEach((f) => hit(u, f, dd, { from: { x: cx, y: cy }, knock: 70 })); /* 되울림은 밀쳐 냄 */ /* Gemini 3차: 몰린 곳 폭주·부하 → 가까운 10마리까지 */ G.fx.push({ k: "ring", x: cx, y: cy, r: Math.min(RR, 220), t: 0, max: 0.4, col: "#d9a441" }); sfx("boom"); }); } } /* 12-04 메아리 파동 */
      sfx("boom"); break;
    }
    case "zone": {
      const at = fx.at === "self" ? { x: u.x, y: u.y } : clampPt(aim);
      const tz = tfOn && tfLv(u, "tf_zone"); G.zones.push({ vuln: tz ? 0.1 + 0.1 * tz : 0, x: at.x, y: at.y, r: fx.r * area * (tz ? 1.1 + 0.15 * tz : 1), dur: fx.dur, t: 0, dps: A * fx.dps, slow: fx.slow || 0, guard: fx.guard || 0, execute: fx.execute || 0, team, src: u, follow: fx.follow ? u : null, col: fx.col, rune: fx.rune, tick: 0, vk: sigImg(opt.vk, "zone"), el: G.castEl });
      sfx("zone"); break;
    }
    case "strike": {
      const n = fx.n || 1, foes = foesOf(team);
      for (let i = 0; i < n; i++) {
        let x, y;
        if (fx.scatter >= 9999) { if (fx.targetEnemies && foes.length) { const f = foes[i % foes.length]; x = f.x + rnd(-30, 30); y = f.y + rnd(-30, 30); } else { x = rnd(BL + 60, BR - 60); y = rnd(BT + 60, BB - 60); } }
        else if (fx.scatter) { const a = Math.random() * 6.28, rr = Math.sqrt(Math.random()) * fx.scatter; x = aim.x + Math.cos(a) * rr; y = aim.y + Math.sin(a) * rr; }
        else { x = aim.x; y = aim.y; }
        const p = clampPt({ x, y });
        G.tele.push({ shape: "circle", x: p.x, y: p.y, r: fx.r * area, t: -(fx.stagger || 0) * i, max: fx.delay || 0.5, team, src: u, dmg: A * fx.d, stun: fx.stun, col: fx.col, bolt: fx.bolt, taeguk: fx.taeguk, friendly: team === 0 || u.kind === "hero", vk: sigImg(opt.vk, "strike"), el: G.castEl, tfb: tfOn ? tfLv(u, "tf_bolt") : 0 });
      }
      break;
    }
    case "buff": {
      const b = { dur: fx.dur, t: fx.dur, col: fx.col };
      for (const k of ["atk", "as", "spd", "dr", "inv", "stealth", "ls", "aura", "regen", "thorns", "summonBoost"]) if (fx[k]) b[k] = fx[k];
      if (fx.crit) u.nextCrit = true;
      u.buffs.push(b); G.fx.push({ k: "aura", x: u.x, y: u.y, t: 0, max: 0.6, col: fx.col || "#fff", u, ink: !!(opt && opt.vk && FX_INK.has(opt.vk)) }); /* 12-12 먹 결계가 있으면 예전 흰 고리 끔(아트부) */
      { const tbf = tfOn && tfLv(u, "tf_buff"); if (tbf) { for (const f of foesOf(team)) if (Math.hypot(f.x - u.x, f.y - u.y) < 230 + f.r) applyStatus(u, f, { slow: 0.15 + 0.1 * tbf, slowDur: 0.6 + 0.6 * tbf }); G.fx.push({ k: "ring", x: u.x, y: u.y, r: 230, t: 0, max: 0.45, col: "#d9a441" }); } } /* 12-04 쇠가죽 울림 */
      sfx("buff"); break;
    }
    case "heal": {
      const th = tfOn && tfLv(u, "tf_heal"); /* 12-04 넘치는 기운 */
      if (fx.pct) { const over = Math.max(0, u.maxHp * fx.pct - (u.maxHp - u.hp)); healUnit(u, u.maxHp * fx.pct); if (th && over > 0) u.shield = Math.min(u.maxHp * 0.6, (u.shield || 0) + over * (0.25 + 0.25 * th)); }
      if (fx.shield) u.shield = Math.max(u.shield, u.maxHp * fx.shield * (th ? 1 + 0.15 * th : 1));
      G.fx.push({ k: "aura", x: u.x, y: u.y, t: 0, max: 0.6, col: fx.shield ? "#d9b46a" : "#9cc48a", u, ink: !!(opt && opt.vk && FX_INK.has(opt.vk)) }); /* 12-09 세 AI: 보호막 오라 하늘색 → 금빛(보호막 고리와 같은 색) */
      sfx("heal"); break;
    }
    case "summon": { const tS = tfOn ? tfLv(u, "tf_summon") : 0, nS = fx.n + (fx.n >= 3 ? Math.min(1, tS) : Math.min(2, tS)); for (let i = 0; i < nS; i++) addSummon(u, fx.kind, fx.dur, i); sfx("buff"); break; } /* 12-04 겹몸 부름: 최대 +2 */
    case "chain": {
      if (fx.chance && Math.random() > fx.chance) break;
      let from = { x: u.x, y: u.y - 16 }; const done = new Set();
      for (let i = 0; i < fx.n; i++) {
        let best = null, bd = fx.range; for (const f of foesOf(team)) { if (done.has(f)) continue; const d = Math.hypot(f.x - from.x, f.y - from.y); if (d < bd) { bd = d; best = f; } }
        if (!best) break; done.add(best);
        G.fx.push({ k: "bolt", ink: !!(opt && opt.vk && FX_INK.has(opt.vk)), x: from.x, y: from.y, x2: best.x, y2: best.y - 16, t: 0, max: 0.25, col: fx.col });
        hit(u, best, A * fx.d, { stun: fx.stun, arc: opt && opt.arc });
        from = { x: best.x, y: best.y - 16 };
      }
      { const tb = tfOn && tfLv(u, "tf_bolt"); if (tb && done.size) tfBolt(u, [...done].pop(), A * fx.d, tb, opt && opt.arc); }
      if (done.size) sfx("zap"); break;
    }
    case "beam": {
      const a0 = fx.aim ? Math.atan2(aimPoint(u).y - u.y, aimPoint(u).x - u.x) : ang;
      const go = () => {
        const x2 = u.x + Math.cos(a0) * fx.len, y2 = u.y + Math.sin(a0) * fx.len;
        let first = null; for (const f of foesOf(team)) if (segDist(f.x, f.y, u.x, u.y, x2, y2) < fx.w / 2 + f.r) { hit(u, f, A * fx.d, { stun: fx.stun, drain: fx.drain, knock: 40, from: u }); first = first || f; }
        { const tb = tfOn && tfLv(u, "tf_bolt"); if (tb && first) tfBolt(u, first, A * fx.d, tb); }
        { const bk = sigImg(opt.vk, "burst"); G.fx.push({ k: "beam", x: u.x, y: u.y - 14, a: a0, len: fx.len, w: fx.w, t: 0, max: 0.3, col: fx.col, img: !!bk, ink: !!(bk && FX_INK.has(bk)) }); if (bk) G.fx.push({ k: "sigL", key: bk, x: u.x, y: u.y - 14, a: a0, len: fx.len, w: fx.w, t: 0, max: 0.5 }); }
        if (fx.w > 60) G.shake = Math.max(G.shake, 8); sfx("zap");
      };
      if (fx.delay) { G.fx.push({ k: "beamTele", u, a: a0, len: fx.len, w: fx.w, t: 0, max: fx.delay, col: fx.col }); schedule(fx.delay, () => u.alive && go()); } else go();
      break;
    }
    case "orbit": { for (let i = 0; i < fx.n; i++) G.orbs.push({ owner: u, i, n: fx.n, r: fx.r, d: A * fx.d, dur: fx.dur, t: 0, col: i % 2 && fx.alt ? fx.alt : fx.col, seek: fx.seek, cds: new Map(), a: 0, free: false, x: u.x + Math.cos((i / fx.n) * 6.283) * fx.r, y: u.y - 20 + Math.sin((i / fx.n) * 6.283) * fx.r * 0.8 }); /* 11-16 버그: 만들자마자 그리면 위치가 없어 화면 그리기가 멈춤 */ sfx("buff"); break; }
    case "repeat": { for (let i = 0; i < fx.n; i++) schedule(i * fx.gap, () => { if (!u.alive) return; const pe = G.castEl; G.castEl = opt.el; try { runFx(u, fx.fx, pow, aimPoint(u), opt); } finally { G.castEl = pe; } }); break; }
    case "flurry": {
      const targets = foesOf(team).sort((a, b) => dist(u, a) - dist(u, b)).slice(0, fx.n);
      if (!targets.length) break;
      u.invT = Math.max(u.invT, targets.length * fx.gap + 0.3);
      targets.forEach((f, i) => schedule(i * fx.gap, () => {
        if (!f.alive || !u.alive) return;
        G.fx.push({ k: "puff", x: u.x, y: u.y, t: 0, max: 0.3, col: "#ff8fa3" });
        const a = Math.random() * 6.28; u.x = f.x + Math.cos(a) * (f.r + 30); u.y = f.y + Math.sin(a) * (f.r + 30); collide(u);
        hit(u, f, A * fx.d, {}); G.fx.push({ k: "slash", x: f.x, y: f.y - 14, r: 70, a: a + Math.PI, w: 2.4, t: 0, max: 0.2, col: "#f0d9a8" }); sfx("slash");
      }));
      break;
    }
  }
}
function clampPt(p) { return { x: clamp(p.x, BL + 20, BR - 20), y: clamp(p.y, BT + 20, BB - 20) }; }
function segDist(px, py, x1, y1, x2, y2) { const dx = x2 - x1, dy = y2 - y1, l = dx * dx + dy * dy; let t = l ? ((px - x1) * dx + (py - y1) * dy) / l : 0; t = clamp(t, 0, 1); return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy)); }

// ---------- 피해 ----------
function hit(src, t, base, o = {}) {
  if (!t.alive || base <= 0 && !o.stun && !o.slow && !o.knock) { if (base <= 0) applyStatus(src, t, o); return; }
  const owner = src.owner || src;
  let crit = !!o.crit || Math.random() < (owner.crit || 0);
  if (owner.nextCrit && owner.kind === "hero" && !o.dot) { crit = true; owner.nextCrit = false; }
  let d = base * (crit ? owner.critdmg || 1.6 : 1) * rnd(0.92, 1.08);
  if (t.markT > 0) d *= 1 + t.mark;
  if (t.kind === "boss" && owner.m && owner.m.bossDmg) d *= 1 + owner.m.bossDmg;
  if (owner.team === 0 && t.team === 1) {
    const el = o.el || G.castEl || (owner.kind === "hero" ? owner.el : null), af = affinity(el, t); d *= af;
    if (af > 1 && !o.dot && !t.affT && !(G._affAt > G.time - 0.9)) { t.affT = 1; G._affAt = G.time; /* 12-04 A: 약점 글자는 요괴마다 처음 한 번만(0.8초마다 떠 화면이 글자로 덮였음) */ addText(t.x + 20, t.y - t.r - 52, "약점!", yokaiEl(t).col, 18); }
    if (t.kind === "boss" && SAVE && SAVE.kb && SAVE.kb[t.type] >= 10) d *= 1.05;
  }
  const dealt = damage(t, d, owner, crit, o);
  if (G.p && t.team === 1 && (owner === G.p || owner.owner === G.p || src.owner === G.p) && dealt > 0) { const k = o.tag || src.tag || DMG_TAG || (src.kind === "pet" || owner.kind === "pet" ? "펫" : src !== G.p && owner !== G.p ? "소환수" : o.dot ? "지속 피해" : o.thorns ? "반사" : "강화·특성"); (G.dmgBy = G.dmgBy || {})[k] = (G.dmgBy[k] || 0) + dealt; }
  if (dealt > 0 && owner.kind === "hero") {
    const ls = (owner.ls || 0) + buffSum(owner, "ls"); if (ls && !o.dot) healUnit(owner, dealt * ls, true);
    if (o.drain) healUnit(owner, owner.maxHp * o.drain, true);
    if (crit && owner.m && owner.m.critArc && !o.arc) runFx(owner, { t: "chain", n: 2 + owner.m.critArc, d: 0.8 + 0.3 * (owner.m.critArc - 1), range: 320, col: "#fff27a" }, o.vm || 1, t, { arc: 1 }); /* 12-26 번개가 다시 번개를 부르지 않게(한 번만) · 겹친 투사체(30%)의 번개도 30% */
    if (owner.m && owner.m.execute && t.kind === "mob" && t.alive && t.hp < t.maxHp * owner.m.execute && Math.random() < EXEC_CHANCE) { damage(t, t.hp + 1, owner, false, { quiet: true }); }
  }
  applyStatus(src, t, o);
}
function applyStatus(src, t, o) {
  if (!t.alive) return;
  const bossRes = t.kind === "boss" ? 0.35 : t.kind === "hero" ? 0.6 : 1;
  if (o.stun) t.stunT = Math.max(t.stunT, o.stun * bossRes);
  if (o.slow) { t.slow = Math.max(t.slowT > 0 ? t.slow : 0, o.slow * (t.kind === "boss" ? 0.6 : 1)); t.slowT = Math.max(t.slowT, o.slowDur || 1.2); }
  if (o.burn) t.burn = { dps: atkOf(src.owner || src) * 0.6 / 3 * (o.burn / 3) * 3 / o.burn, t: Math.max(o.burn, (t.burn && t.burn.t) || 0), acc: (t.burn && t.burn.acc) || 0, src: src.owner || src }; /* 12-30: 다시 맞을 때마다 0.5초 시계가 0으로 돌아가, 0.5초보다 빠른 영웅은 계속 때리는 동안 화상 피해가 0이던 것 → 시계를 이어 감 */
  if (o.mark) { t.mark = o.mark; t.markT = 5; }
  if (o.knock && t.kind !== "boss") { t.kbSrc = src && (src.owner || src); const f = o.from || src, a = Math.atan2(t.y - f.y, t.x - f.x); const k = o.knock * (t.kind === "hero" ? 0.5 : 1) * (t.elite ? 0.5 : 1); t.kx += Math.cos(a) * k * 6; t.ky += Math.sin(a) * k * 6; }
  if (o.pull && t.kind !== "boss") { const f = src.owner || src, a = Math.atan2(f.y - t.y, f.x - t.x), dd = Math.max(0, dist(f, t) - 70); t.x += Math.cos(a) * dd * 0.85; t.y += Math.sin(a) * dd * 0.85; collide(t); }
}
function damage(t, d, src, crit, o = {}) {
  if (!t.alive) return 0;
  if (G.boonGlow && src === G.p && t.team !== src.team && t.kind !== "hero") { const bg = G.boonGlow; if (G.time > bg.until || bg.n <= 0) G.boonGlow = null; else if (!(bg.last > G.time - 0.15)) { bg.last = G.time; bg.n--; G.fx.push({ k: "ring", x: t.x, y: t.y, r: 110, t: 0, max: 0.35, col: "#e8b44a" }); spark(t.x, t.y, "#f2cf6a", 5); if (bg.n <= 0) G.boonGlow = null; } }
  if (G.mode === "duel" && G.duel && G.duel.state !== "fight" && t.kind === "hero") return 0; /* 11-16 버그: 준비 시간에 쓰러지면 결투가 안 끝남 */
  if (t.guardT > 0) { d *= 0.2; if (!(t._grdFx > G.time)) { t._grdFx = G.time + 0.4; G.fx.push({ k: "ring", x: t.x, y: t.y - t.r, r: t.r * 1.1, t: 0, max: 0.2, col: "#d9b27a" }); } /* 12-04 A: 글자 대신 막는 빛 */ }
  if (t.kind === "hero" && G.firstSoft && G.time < G.firstSoft && t === G.p) d *= 0.5; /* 12-11 Fable 2차: 처음 판 첫 40초는 받는 피해 절반(26초에 267→50) */
  if (t.kind === "hero") {
    if (t.invT > 0 || hasBuff(t, "inv")) {
      if (t === G.p && src && src !== t && t.dodgeAt != null && G.time - t.dodgeAt < 0.24 && t.pdUsed !== t.dodgeAt) { // 11-18 완벽 회피: 맞기 직전 구르기 → 시간 느려짐 + 공격력 3초
        t.pdUsed = t.dodgeAt; G.slowT = Math.max(G.slowT || 0, 0.5); t.buffs = t.buffs.filter((b) => !b.pd); t.buffs.push({ pd: true, atk: 0.3, t: 3, dur: 3, col: "#9fe8ff" });
        addText(t.x, t.y - 90, "완벽 회피!", "#e6c27a", 26); sfx("blink"); G.fx.push({ k: "ring", x: t.x, y: t.y, r: 170, t: 0, max: 0.5, col: "#e6c27a" }); /* 12-04 하늘색 → 금 */ G.kx = (G.kx || 0) * 0.3;
        SAVE.stats.perfectDodge = (SAVE.stats.perfectDodge || 0) + 1; if (typeof UI !== "undefined" && UI.tip && !(SAVE.tips && SAVE.tips.pdodge)) setTimeout(() => { if (G && !G.over) UI.tip("pdodge"); }, 3300); /* 12-05 Gemini 115차: 3초 강화가 끝난 뒤에 설명 창 */ return 0;
      }
      if (!o.quiet && !(t._invTx > G.time)) { t._invTx = G.time + 0.7; G.fx.push({ k: "ring", x: t.x, y: t.y - 20, r: (t.r || 30) * 1.3, t: 0, max: 0.25, col: "#f3e2b0" }); } return 0; /* 12-04 A: 무적 글자 → 튕겨 내는 빛 고리 */ /* 12-02 무적 글자 4줄 겹침 → 0.7초에 한 번 */
    }
    d *= drMul(t); if (curseOn("blood") && t.team === 0) d *= 1.25;
    if (t === G.p && d > 0 && assistOn()) d *= 1 - assistDr(); // 도움 모드
    if (t === G.p && t.oneHit > 0 && d > 0) d = t.hp + (t.shield || 0) + 1; /* 12-02 도깨비 상자 저주: 한 대면 쓰러짐(불사조·부활은 그대로) */
    if (t.shield > 0) { const s = Math.min(t.shield, d); t.shield -= s; d -= s; }
    t.hp -= d; t.hitT = 0.1; if (d > t.maxHp * 0.02) t.hurtT = 0.28;
    if (t === G.p && d > 0) { const hn = (src && (src.name || (src.def && src.def.name))) || "함정·지형"; (G.hurtBy = G.hurtBy || {})[hn] = (G.hurtBy[hn] || 0) + d; G.lastHurt = hn; G.lastHurtSrc = src || null; }
    if (t === G.p) { G.dmgIn = (G.dmgIn || 0) + d; G.hpMin = Math.min(G.hpMin == null ? 1 : G.hpMin, Math.max(0, t.hp) / t.maxHp); } // 11-19 밸런스 측정
    if (src && src.affix === "vamp" && src.alive && src.maxHp) { src.hp = Math.min(src.maxHp, src.hp + d * 0.6); if (Math.random() < 0.4) addText(src.x, src.y - src.r - 30, "+" + Math.round(d * 0.6), "#ff4d6d", 15); } // 엘리트 특성: 흡혈
    if (t === G.p && src && src !== t) { G.lastHit = src.kind === "boss" ? src.name : (src.def && src.def.name) || G.lastHit; G.lastHitE = { elite: !!src.elite, boss: src.kind === "boss", dot: !!(o && (o.dot || o.burn)), big: d >= t.maxHp * 0.5, bhp: src.kind === "boss" && src.maxHp ? src.hp / src.maxHp : 1 }; } // 11-18 주모 대사: 누구한테 당했나
    if (t === G.p) { G.stageHit = true; G.shake = Math.max(G.shake, 6); sfx("hurt"); if (d > t.maxHp * 0.15 && window.bgmDuck && (G.time || 0) - (G.duckT || -9) > 2) { G.duckT = G.time || 0; bgmDuck(0.55, 0.25, 0.5); } if (src && src !== t && src.x != null && (G.time || 0) - (G.hurtDirT || -9) > 0.2) { G.hurtDirT = G.time || 0; const a0 = Math.atan2(src.y - t.y, src.x - t.x), rr = (t.r || 30) + 12; spark(t.x + Math.cos(a0) * rr, t.y + Math.sin(a0) * rr, "#c8432a", 4); spark(t.x + Math.cos(a0) * rr, t.y + Math.sin(a0) * rr, "#e8a04a", 3); } /* 12-04 Gemini 20차: 어느 쪽에서 맞았는지 주홍 불티 */ if (d > t.maxHp * 0.08) { G.hitStop = Math.max(G.hitStop || 0, 0.06); if (typeof haptic === "function") haptic("light"); } }
    /* 12-25 Gemini·Fable: 내가 맞은 분홍 숫자가 맞을 때마다 따로 쌓여 전투를 덮음 → 0.5초 안에 또 맞으면 떠 있는 숫자에 더함(받는 피해는 그대로) */
    const hm = t === G.p && window.__heroEach !== 1 && t._htx && t._htx.t < 0.5 && G.time - t._htx.b < 1.2 && G.texts.includes(t._htx) ? t._htx : null; if (hm) { hm.v += d; hm.s = Math.round(hm.v) + ""; hm.t = Math.min(hm.t, 0.08); }
    else if (!(SAVE && SAVE.settings.dmgNum === false) && !(t === G.p && d <= 0) /* 01-01 Fable 22·23차: 보호막이 다 막으면 붉은 0 이 막대 옆에 뜸 → 안 띄움 */) { addText(t.x + (t === G.p ? (36 + fx9("numHero") * 0.3 * String(Math.round(d)).length + rnd(0, 12)) * (Math.random() < 0.5 ? -1 : 1) /* 01-01 Fable 20차: 막은 피해 0 이 체력 막대를 덮음 → 막대 옆에서 시작 */ : rnd(-14, 14)), t.y - (t === G.p ? 112 : 70), Math.round(d) + "", t === G.p ? "#ff6a6a" : "#f3e2c0", t === G.p ? fx9("numHero") : fx9("num")); /* 12-09 세 AI: 폰에서 10px → 21px 안팎, 분홍 → 한지색 */ if (t === G.p) { t._htx = G.texts[G.texts.length - 1]; t._htx.v = d; t._htx.b = G.time; } } /* 12-02 14차: 내 영웅을 가리지 않게 */
    const th = (t.m.thorns || 0) + buffSum(t, "thorns");
    if (th && src && src.alive && src !== t && (src.kind === "mob" || src.kind === "boss" || src.kind === "hero") && !o.dot && !o.thorn) damage(src, atkOf(t) * th, t, false, { thorn: true });
    if (t.hp <= 0) {
      if (t === G.p && G.mode === "story" && G.floor <= 1 && !(G.opt && (G.opt.multi || G.opt.daily)) && SAVE && !SAVE.firstGrace) { SAVE.firstGrace = 1; saveGame(); t.hp = t.maxHp * 0.6; t.invT = 2.5; t.getupT = 0.8; sfx("revive"); G.fx.push({ k: "ring", x: t.x, y: t.y, r: 240, t: 0, max: 0.7, col: "#e6c27a" }); UI.toast("첫 걸음 가호 — 처음 나선 길이라 땅의 기운이 딱 한 번 일으켜 세워 준다", 4500); if (typeof track === "function") track("first_grace", { stage: G.stage }); return d; } /* 12-04 B: 1장 첫 쓰러짐 한 번만(평생 한 번) */
      if (t.revive > 0) { t.revive--; t.hp = t.maxHp * 0.45; t.invT = 2; t.getupT = 0.8; sfx("revive"); addText(t.x, t.y - 90, "다시 일어남!", "#ffb547", 26); G.fx.push({ k: "ring", x: t.x, y: t.y, r: 220, t: 0, max: 0.6, col: "#ffb547" }); return d; }
      t.hp = 0; t.alive = false; heroDown(t);
    }
    return d;
  }
  if (curseOn("armor") && t.team === 1) d *= 0.8;
  if (t.mshield > 0) { const s = Math.min(t.mshield, d); t.mshield -= s; d -= s; if (t.mshield <= 0) { G.fx.push({ k: "ring", x: t.x, y: t.y - t.r * 0.5, r: t.r * 1.8, t: 0, max: 0.4, col: "#d9a441" }); G.fx.push({ k: "puff", x: t.x, y: t.y - t.r * 0.5, t: 0, max: 0.4, col: "#d9a441" }); G.shake = Math.max(G.shake, 4); sfx("boom"); } } /* 12-04 A: 글자 대신 금빛이 깨져 흩어짐 */ // 엘리트 특성: 보호막
  if (t.kind === "boss" && t.gates) { if (t.gateT > G.time) return 0; if (t.gateDrT > G.time && (window.__bgDr || GATE_DR) < 1) { d *= window.__bgDr || GATE_DR; if (!(t._grdFx > G.time)) { t._grdFx = G.time + 0.4; G.fx.push({ k: "ring", x: t.x, y: t.y - t.r, r: t.r * 1.1, t: 0, max: 0.2, col: "#d9b27a" }); } } const q = t.gates[0]; if (q && t.hp - d <= t.maxHp * q) { d = Math.max(0, t.hp - t.maxHp * q); t.gates.shift(); t.gateT = G.time + 0.5; t.gateDrT = G.time + 2.5; t.gateGo = true; } }
  if (t.affix === "iron") d *= 0.7; // 엘리트 특성: 강철 (11-16 밸런스 0.6→0.7)
  t.hp -= d; t.hitT = 0.12;
  if (src && src.team === 0 && !o.dot) sfx(crit ? "crit" : "hit");
  if (src === G.p && !o.dot) { G.combo = (G.comboT > 0 ? G.combo || 0 : 0) + 1; G.comboT = 2.4; G.comboPop = 0.18; if (G.combo > (G.comboMax || 0)) G.comboMax = G.combo; } // 11-18 연격
  if (src === G.p && !o.dot) { const a = Math.atan2(t.y - src.y, t.x - src.x), kk = crit ? 1 : 0.5; /* 12-11 Fable: 맞은 요괴마다 더해져 여럿이면 1타 반동이 3타만큼 커짐 → 줄임 */ G.kx = (G.kx || 0) + Math.cos(a) * kk; G.ky = (G.ky || 0) + Math.sin(a) * kk; }
  if (src === G.p && (crit || t.hp <= 0)) hitStop9(t.kind === "boss" ? fx9("hsBoss") : crit ? fx9("hsC") : fx9("hsKill"));
  if (t.kind === "mob") t.hurtT = 0.2; else if (t.kind === "boss" && (d > t.maxHp * 0.025 || !(t.hurtCd > G.time)) && t.st !== "charge") { t.hurtT = 0.22; t.hurtCd = G.time + 1.4; }
  /* 12-25 Gemini: 불·독처럼 이어지는 피해는 1초마다 합쳐 숫자 하나로(작은 6이 계속 떠 화면을 덮던 것). 쓰러뜨리는 순간은 바로 보여 줌. 실제 피해는 그대로 */
  let dv = d, dq = false; if (o.dot && !o.quiet && t.kind !== "hero" && window.__dotEach !== 1) { t._dotV = (t._dotV || 0) + d; const fresh = t._dotT == null || G.time - (t._dotE || 0) > 1.2 || d > (t._dotL || 0) * 1.8; t._dotE = G.time; t._dotL = fresh ? d : Math.max(d, (t._dotL || 0) * 0.9); if (!fresh && G.time - t._dotT < 1 && t.hp > 0) dq = true; else { dv = t._dotV; t._dotV = 0; t._dotT = G.time; } }
  if (!dq && !o.quiet && !(SAVE && SAVE.settings.dmgNum === false)) { /* 12-01 같은 요괴가 짧은 사이 여러 번 맞으면 숫자 하나로 합침(숫자가 겹쳐 뭉치던 것). 치명타는 따로 */
    const mt = !crit && t._dtx && t._dtx.t < 0.32 && G.texts.includes(t._dtx) ? t._dtx : null;
    if (mt) { mt.v += dv; mt.s = Math.round(mt.v) + ""; mt.t = Math.min(mt.t, 0.06); mt.size = Math.max(mt.size || 0, Math.min(fx9("num") * 1.3, fx9("num") + Math.log2(1 + mt.n++) * 2.2)); /* 12-11 Fable: 숫자 19px 시절 상한 26 이라 합쳐지면 41→21 로 줄던 것 */ mt.x = t.x; mt.y = Math.min(mt.y, t.y - t.r - 26); }
    else { addText(t.x + rnd(-16, 16), t.y - t.r - 26, Math.round(dv) + "", crit ? "#ffd84a" : o.dot ? "#ff9a5a" : "#f3e2c0", crit ? fx9("numCrit") : o.dot ? fx9("numDot") : fx9("num"), crit) /* 12-09 세 AI: 폰 10px → 일반 23·치명 33px */; if (!crit) { t._dtx = G.texts[G.texts.length - 1]; t._dtx.v = dv; t._dtx.n = 1; } } }
  const inkS0 = src && src.kind === "hero" && FX_INK.has("cvfx_" + src.id + "_hit"); /* 12-12 테스트부 3차: 눈에 보이는 흰 별은 inkspark → 먹 영웅은 0.6배·0.7·2개 */
  if (!o.dot && G.fx.length < 160 && (t._spkT == null || G.time - t._spkT > 0.06)) { t._spkT = G.time; if (!(inkS0 && G.fx.reduce((n, f) => n + (f.k === "inkspark" && f.ink ? 1 : 0), 0) >= 2)) G.fx.push({ ink: inkS0 ? 1 : 0, k: "inkspark", x: t.x + rnd(-8, 8), y: t.y - t.r * 0.9, t: 0, max: 0.16, s: (inkS0 ? (SAVE && SAVE.settings.low ? 0.3 : 0.6) : 1) * (crit ? (inkS0 ? 1.15 : 1.45) : t.kind === "boss" ? 1.3 : 1), a: rnd(-0.5, 0.5) }); } /* 12-09 세 AI: 피격점 스파크 */
  if (inkS0 && !o.dot && window.__inkCut === 1 && !(t._icT > G.time) && G.fx.length < 160 && G.fx.reduce((n, f) => n + (f.k === "inkcut" ? 1 : 0), 0) < 3) { t._icT = G.time + 0.09; const ang = src.x != null ? Math.atan2(t.y - src.y, t.x - src.x) : 0, sg = (t._icN = (t._icN || 0) + 1) % 2 ? 1 : -1; G.fx.push({ k: "inkcut", x: t.x, y: t.y - t.r * 0.7, a: ang + sg * 1.05, len: (crit ? 1.4 : 1) * Math.max(90, Math.min(165, t.r * 3.3)), crit: crit ? 1 : 0, t: 0, max: crit ? 0.16 : 0.12 }); } /* 12-15 13차 이어서: 먹물 튐으로 바꾼 뒤 타격 읽힘 8.2→7.0 → 맞는 순간 먹 테두리+한지빛 속 붓 획(명도 대비 양쪽, 보통 덮기, 네온 없음). Gemini 블라인드 2번 자리 효과로 동점 → 기본 꺼짐, 켜기 window.__inkCut=1(Fable 판정 대기) */
  if (Math.random() < 0.7) { if (inkS0 && window.__inkSpark !== 0) spark(t.x, t.y - t.r * 0.6, null, crit ? 10 : 5, 1); else spark(t.x, t.y - t.r * 0.6, crit ? "#ffd84a" : "#ffe6b0", crit ? 10 : 5); } /* 12-15 제13차 3순위: 먹 영웅 타격 불꽃(노랑·흰 빛 줄, 빛 더하기) → 먹·주홍 먹물 튐(보통 덮기). 시험 끄기 window.__inkSpark=0 */
  const inkS = src && src.kind === "hero" && FX_INK.has("cvfx_" + src.id + "_hit");
  if (!o.dot && G.fx.length < 120 && !(inkS && G.fx.reduce((n, f) => n + (f.k === "hit" && f.ink ? 1 : 0), 0) >= 2)) G.fx.push({ k: "hit", ink: inkS ? 1 : 0, x: t.x + rnd(-10, 10), y: t.y - t.r * 0.8, r: (crit ? 70 : 44) * (inkS ? 0.6 : 1), t: 0, max: 0.18, col: crit ? "#ffd84a" : "#ffe9c0", a: Math.random() * 6.28 }); /* 12-12 테스트부: 먹 영웅은 흰 별 불꽃 작게·옅게·최대 2개 */
  if (inkS && !o.dot && src.def && src.def.range === "원거리" && G.fx.length < 150 && !(t._inkHT > G.time)) { t._inkHT = G.time + 0.22; G.fx.push({ k: "sig", key: "cvfx_" + src.id + "_hit", x: t.x, y: t.y - t.r * 0.5, r: 64, t: 0, max: 0.4 }); } /* 원거리 기본타격은 맞은 자리에 먹 타격 그림이 없었음 */
  if (t.hp <= 0) killUnit(t, src);
  return d;
}
function healUnit(u, v, quiet) { if (!u.alive) return; if (curseOn("wither") && u.team === 0) v *= 0.5; const before = u.hp; u.hp = Math.min(u.maxHp, u.hp + v); if (!quiet && u.hp - before > 1) addText(u.x, u.y - 80, "+" + Math.round(u.hp - before), "#9cc48a", 20); }
function killUnit(t, src) {
  t.alive = false;
  pushDeath(t); /* 12-28 쓰러지는 순간 요괴 20%·우두머리 27% 작아지던 것(그리기 배율 1.25·종류별 배율 빠짐) → 살아 있을 때와 같은 키 */
  if (t.dummy) { SAVE.stats.dummyKills = (SAVE.stats.dummyKills || 0) + 1; const x = t.x, y = t.y; schedule(1.2, () => G && G.cur && G.cur.type === "devskill" && spawnDummy(x, y)); return; }
  for (let i = 0; i < 12; i++) spark(t.x, t.y - t.r * 0.5, "#e4c3d1", 1);
  if (!(SAVE && SAVE.settings.low)) { const nW = t.kind === "boss" ? 20 : 6, wc = t.kind === "boss" ? "255,150,110" : "205,214,226"; /* 12-03 3차: 요괴 혼 연보라 → 청회 흰빛(보라 금지) */ for (let i = 0; i < nW; i++) G.parts.push({ ws: 1, wc, x: t.x + rnd(-t.r, t.r) * 0.8, y: t.y - rnd(0, t.r * 1.6), vx: rnd(-40, 40), vy: rnd(-90, -30), t: 0, max: rnd(0.7, 1.4), s: rnd(3, 6) * (t.kind === "boss" ? 1.6 : 1) }); } // 11-17 하이엔드: 쓰러지면 혼불 조각이 흩어져 오름
  if (t.kind === "mob") { (t.team === 1 ? (G.lastKill = { x: t.x, y: t.y }) : 0, sfx(t.affix === "burst" ? "burst" : "kill")); if (t.team === 1 && !t.dummy && SAVE) { SAVE.mk = SAVE.mk || {}; if (!SAVE.mk[t.type]) { G.newMobs = G.newMobs || []; G.newMobs.push(t.type); G.codexNote = { name: (ENEMIES[t.type] && ENEMIES[t.type].name) || "새 요괴", t0: G.time, n: G.codexNote && !G.codexNote.text && G.time - G.codexNote.t0 < 2.6 ? G.codexNote.n + 1 : 1 }; } /* 12-01 '도감 등록'은 싸우는 자리 대신 화면 위 작은 알림(drawCodexNote) */ SAVE.mk[t.type] = (SAVE.mk[t.type] || 0) + 1; } }
  if (t.affix === "burst") G.tele.push({ t: 0, team: 1, src: t, shape: "circle", x: t.x, y: t.y, r: 110 + t.r, max: 0.9, dmg: t.dmg * 0.9, bcol: "#ff8a3c" }); // 엘리트 특성: 폭발 (11-16 밸런스 1.2→0.9)
  if (t.affix === "split" && t.kind === "mob" && !G.client) for (let i = 0; i < 2; i++) { // 엘리트 특성: 분열 — 작은 둘로
    const c = makeMob(t.type, { hp: 1, dmg: 1 }, false); c.hp = c.maxHp = t.maxHp * 0.22; c.dmg = t.dmg * 0.55; c.r = t.r * 0.75; c.exp = 1; c.x = t.x + (i ? 24 : -24); c.y = t.y; c.spawnT = 0.15; c.kx = (i ? 260 : -260); collide(c); G.units.push(c); }
  if (curseOn("grudge") && t.kind === "mob" && t.team === 1) G.tele.push({ t: 0, team: 1, src: t, shape: "circle", x: t.x, y: t.y, r: 95 + t.r, max: 0.9, dmg: t.dmg * 1.3, bcol: "#ff5a3c" }); // 원한의 저주: 0.9초 뒤 폭발
  const p = G.p;
  if (t.kind === "mob" || t.kind === "boss") {
    G.kills++; SAVE.stats.kills = (SAVE.stats.kills || 0) + 1;
    if (G.p && G.p.oneHit > 0 && t.team === 1) { G.p.oneHit--; if (!G.p.oneHit) { addText(G.p.x, G.p.y - 140, "도깨비 저주가 풀렸다", "#e8c27a", 24); sfx("level"); } }
    const killer = src && (src.owner || src), ex = (G.curse ? 1.5 : 1) * (G.wkCurse ? 1.25 : 1) * diffRw() * t.exp * (G.mode === "endless" ? 1 + G.endlessN * 0.03 : 1 + (G.floor - 1) * 0.25);
    for (const h of heroesOf(0)) if (h.alive) gainExp(h, ex * (heroesOf(0).length < 2 || h === killer ? 1 : killer && killer.kind === "hero" ? 0.4 : 0.7));
    const gm = 1 + ((p.m && p.m.gold) || 0);
    if (Math.random() < (t.kind === "boss" ? 1 : t.elite ? 1 : 0.5)) { // 11-19 엽전 줄임: 일반 0.7→0.5·3~6→1~4, 정예 16→8, 우두머리 70→35
      const amt = Math.round((t.kind === "boss" ? 35 : t.elite ? 8 : rint(1, 4)) * (1 + diffMul().tier * 0.25) * gm * (G.midnight ? 1.3 : 1) * (G.curse ? 1.5 : 1) * (G.wkCurse ? 1.25 : 1) * diffRw());
      for (let i = 0; i < (t.kind === "boss" ? 6 : 1); i++) G.drops.push({ type: "gold", v: Math.ceil(amt / (t.kind === "boss" ? 6 : 1)), x: t.x + rnd(-40, 40), y: t.y + rnd(-30, 30), vy: -rnd(100, 200), z: 0 });
    }
    const cl = 1 + ((p.m && p.m.coinLuck) || 0);
    if (Math.random() < (t.kind === "boss" ? COIN_DROP.boss : t.elite ? COIN_DROP.elite : COIN_DROP.mob) * cl) G.drops.push({ type: "coin", x: t.x, y: t.y, z: 0 });
    if (t.kind === "mob" && Math.random() < 0.045) G.drops.push({ type: "herb", x: t.x + 10, y: t.y });
    if (t.elite) SAVE.stats.elites = (SAVE.stats.elites || 0) + 1;
    if (t.kind === "mob" && Math.random() < (t.elite ? 0.2 : 0.012)) G.drops.push({ type: "act", k: rollActive(), x: t.x, y: t.y + 10 });
    if (G.mode !== "duel" && Math.random() < (t.kind === "boss" ? PET_DROP.boss : t.elite ? PET_DROP.elite : PET_DROP.mob)) {
      const pool = PET_KEYS.filter((k) => PETS[k].how === "drop"), k = pick(pool), had = SAVE.pets[k];
      if (had) { const n = ITEM_SHARD.dup[PETS[k].rar] || 4; SAVE.ishards = SAVE.ishards || {}; SAVE.ishards["pet:" + k] = (SAVE.ishards["pet:" + k] || 0) + n; UI.toast(typeof I18N !== "undefined" && I18N.lang === "en" ? `🐾 ${I18N.tr(PETS[k].name)} shards +${n}` : `🐾 ${PETS[k].name} 조각 +${n}`, 3500); }
      else { SAVE.pets[k] = 1; UI.toast(`🐾 펫 획득! ${PETS[k].name}`, 4000); } saveGame();
    }
    if (p.m && p.m.corpse && t.kind === "mob") { const cx = t.x, cy = t.y; schedule(0.05, () => { const ck = p.m.corpse; for (const f of foesOf(0)) if (Math.hypot(f.x - cx, f.y - cy) < 120 + 20 * (ck - 1) + f.r) hit(p, f, atkOf(p) * (1 + 0.5 * (ck - 1)), {}); G.fx.push({ k: "ring", x: cx, y: cy, r: 120, t: 0, max: 0.3, col: "#ff8a3d" }); }); }
    if (t.kind === "boss") bossDown(t);
  }
  if (t.kind === "hero" && t.bot) heroDown(t);
}
function gainExp(u, v) {
  if (G.mode === "duel") return;
  u.exp += v;
  while (u.exp >= expNeed(u.lvl)) {
    u.exp -= expNeed(u.lvl); u.lvl++; recalc(u); healUnit(u, u.maxHp * 0.1, true);
    addText(u.x, u.y - 100, (typeof I18N !== "undefined" && I18N.lang === "en" ? "레벨 업!  Lv." + u.lvl : "수련 " + u.lvl), "#e2bdcc", 28); G.fx.push({ k: "ring", x: u.x, y: u.y, r: 160, t: 0, max: 0.6, col: "#e2bdcc" });
    if (u === G.p) { SAVE.stats.maxLevel = Math.max(SAVE.stats.maxLevel || 0, u.lvl); G.levelQueue++; sfx("level"); u.celebT = 0.9; }
    if (!jobCatchUp(u) && u.remote) NET.guestLevelUp(u);
  }
}
// 전직 적용 (11-13): 능력 + 기술 변화 + 연출. 방장·친구·이어하기 모두 여기로
// 품속 물건 잠금 (사용자 요청 11-14): 잠그면 바닥의 다른 품속 물건을 밟아도 바뀌지 않는다. 같은 품속 물건(레벨 업)는 주울 수 있음
function toggleActLock(u) {
  u = u || G.p; if (!u) return; u.actLock = !u.actLock;
  if (u === G.p) { addText(u.x, u.y - 110, u.actLock ? "🔒 품속 물건 잠금" : "🔓 품속 물건 잠금 풀림", u.actLock ? "#ffd27a" : "#9fe8ff", 22); sfx("pick"); }
}
function jobSkills(u, tier, kind) {
  const slots = JOB_SK_SLOT[tier] === "ALL" ? ["Q", "W", "E", "R"] : [JOB_SK_SLOT[tier]];
  for (const sl of slots) { const s0 = u.sk[sl]; if (!s0) continue; const s = { ...s0 }; s.base = s.base || s0.name; s.cd0 = s.cd0 || s0.cd;
    if (kind === "atk") s.pow = (s.pow || 1) * (JOB_SK_SLOT[tier] === "ALL" ? 1.15 : 1.3); else { s.cd = s.cd * (JOB_SK_SLOT[tier] === "ALL" ? 0.88 : 0.78); s.pow = (s.pow || 1) * 1.1; }
    s.jobTag = JOB_SK_TAG[tier]; s.name = `${JOB_SK_TAG[tier]} ${s.base}`; u.sk[sl] = s; }
}
function applyJob(u, opt, quiet) {
  (u.jobs = u.jobs || []).push(opt); u.jobName = opt.name; jobSkills(u, opt.tier != null ? opt.tier : u.jobs.length - 1, opt.kind); recalc(u);
  if (quiet || !G) return;
  G.fx.push({ k: "jobup", x: u.x, y: u.y, t: 0, max: 1.8, col: opt.kind === "atk" ? "#ff7a4a" : "#b58a3a" });
  for (let i = 0; i < 26; i++) spark(u.x, u.y - 40, opt.kind === "atk" ? "#ffb070" : "#d6b77a", 1);
  G.shake = Math.max(G.shake, 8); G.slowT = Math.max(G.slowT || 0, 0.5); sfx("level");
  for (const f of foesOf(0)) if (f.alive && Math.hypot(f.x - u.x, f.y - u.y) < 260 && f.kind !== "boss") { f.kx = (f.x - u.x) * 2; f.ky = (f.y - u.y) * 2; f.stunT = Math.max(f.stunT || 0, 0.6); }
  if (u === G.p && UI.jobCut) UI.jobCut(u, opt);
}
// 받아야 할 전직 차수를 빠짐없이 (높은 층에서 시작해 10레벨을 넘겨 시작해도 1차부터 차례로)
function jobCatchUp(u) {
  const owed = JOB_LEVELS.filter((l) => l <= u.lvl).length, have = (u.jobs || []).length;
  if (u === G.p) { G.jobQueue = G.jobQueue || []; const next = have + G.jobQueue.length; for (let t = next; t < owed; t++) G.jobQueue.push(t); return owed > next; }
  if (u.remote && owed > have && u._jobAsk !== have) { u._jobAsk = have; NET.send({ t: "job", tier: have, cid: u.id, lvl: JOB_LEVELS[have] }); return true; }
  return false;
}
function heroDown(u) {
  if (u.art) { const bk = "spr_" + u.art; G.fx.push({ k: "death", u, x: u.x, y: unitFootY(u), r: u.r || 20, t: 0, max: 2.6, img: bk, flip: u.flip, H: 105 * UNIT_DRAW_K * ((window.__SZ9 && window.__SZ9[bk]) || SIZE9[bk] || 1) }); } /* 12-19 Fable: 영웅은 쓰러지면 그냥 사라졌음 → 쓰러짐 띠를 보여 주고 누워 있게 */
  if (G.mode === "duel") { if (G.duel.state === "fight") { G.duel.state = "roundEnd"; G.duel.t = 2.2; G.duel.wins[u === G.p ? 1 : 0]++; G.banner = { text: u === G.p ? "패배" : "승리!", sub: `${G.duel.wins[0]} : ${G.duel.wins[1]}`, t: 2, boss: u === G.p }; } return; }
  if (u === G.p) SAVE.stats.deaths = (SAVE.stats.deaths || 0) + 1;
  if (u.team === 0) { addText(u.x, u.y - 90, u === G.p ? "쓰러졌다…" : "동료가 쓰러졌다", "#ff8a8a", 22);
    if (!heroesOf(0).some((h) => h.alive)) { if (u === G.p && typeof adReviveAsk === "function" && adReviveAsk(u)) return; G.over = true; G.overT = 1.6; sfx("dead"); if (G.mode === "story" && SAVE.resume) { delete SAVE.resume; saveGame(); } } }
}
function bossVoice(b, tag) { const k = b.type + "_" + tag; if (ASSETS.voice && ASSETS.voice[k] && !b.mini) setTimeout(() => voice(k), tag === "intro" ? 450 : 200); else if (tag === "intro") sfx("roar"); } // 11-16 우두머리 음성
function bossDown(b) {
  bossVoice(b, "down");
  // 11-20 우두머리 최고 처치 시간 (Dead Cells·Hades 처럼 속도 기록) — 같은 난이도 구분 없이 영웅 상관없이 가장 빠른 기록
  if (G.mode !== "dev" && G.mode !== "practice" && !(G.opt && G.opt.multi) && b.born != null) { const sec = Math.max(1, Math.round(G.time - b.born)), bt = (SAVE.bt = SAVE.bt || {}), prev = bt[b.type]; if (!prev || sec < prev) { bt[b.type] = sec; if (prev) setTimeout(() => { if (G && G.p) addText(G.p.x, G.p.y - 150, `최고 기록! ${sec}초 (전 ${prev}초)`, "#ffd84a", 26, true); }, 900); } }
  if (typeof haptic === "function") haptic("heavy");
  if (typeof track === "function") track("boss_kill", { boss: b.type, mini: !!b.mini, floor: G.floor, char: G.p && G.p.id, t: Math.round(G.roomT || 0) });
  G.slowT = 0.9; // 처치 순간 잠깐 느리게
  setTimeout(() => UI.tip("dex"), 6500);
  SAVE.stats.bosses = (SAVE.stats.bosses || 0) + 1; G.bossKills = (G.bossKills || 0) + 1; SAVE.kb = SAVE.kb || {}; SAVE.kb[b.type] = (SAVE.kb[b.type] || 0) + 1; if (!G.kbNew) { G.kbNew = 1; SAVE.kbRecent = {}; } SAVE.kbRecent[b.type] = 1; /* 12-04 Gemini 57차: 도감에 '방금' 표시 — 이번 판에 처음 쓰러뜨릴 때 지난 판 표시를 비움 */ if (G.mode !== "dev" && G.mode !== "practice") bountyKill(b.type);
  if (G.mode === "story") { if (b.mini) SAVE.stats.storyMini = (SAVE.stats.storyMini || 0) + 1; else SAVE.stats["story_boss" + G.floor] = 1; }
  const p = G.p, ratio = p.hp / p.maxHp;
  if (ratio >= 0.6) SAVE.stats.bossHighHp = (SAVE.stats.bossHighHp || 0) + 1;
  if (ratio <= 0.15 && p.alive) SAVE.stats.bossLowHp = (SAVE.stats.bossLowHp || 0) + 1;
  if (typeof bandiBossDown === "function") bandiBossDown(b); /* 12-14 봉인/위령 */
  sealFinish(b); G.bossUnit = null; G.shake = 16; if (window.bgmDuck) bgmDuck(0.3, 0.6, 1.2);
  G.units.filter((u) => u.team === 1 && u.kind === "mob").forEach((m) => { m.alive = false; pushDeath(m); });
  // 층 우두머리: 우두머리 전용 품속 물건 보장 / 중간 우두머리: 전용템 없음, 40% 확률로 일반 품속 물건 (사용자 요청 11-10)
  if (!b.mini) { SAVE.stats.floorBossKills = (SAVE.stats.floorBossKills || 0) + 1; G.drops.push({ type: "act", k: BOSS_ACT[b.type] || (BOSSES[b.type] && BOSSES[b.type].floor ? pick(Object.values(BOSS_ACT)) : rollActive([], 3)), x: RW / 2 + 160, y: RH / 2 + 60 }); }
  else if (b.type === "b_boss6" && BOSS_ACT.b_boss6 && Math.random() < 0.25) G.drops.push({ type: "act", k: BOSS_ACT.b_boss6, x: RW / 2 + 160, y: RH / 2 + 60 });
  else if (Math.random() < 0.4) G.drops.push({ type: "act", k: rollActive([], 2), x: RW / 2 + 160, y: RH / 2 + 60 });
  if (G.mode === "raid") { G.raidN++; gainCoin(1, "레이드 우두머리 처치"); for (const h of heroesOf(0)) { if (!h.alive) { h.alive = true; h.hp = h.maxHp * 0.3; } healUnit(h, h.maxHp * 0.3); }
    if (G.raidN >= RAID_ORDER.length) { G.banner = { text: "우두머리 토벌전 완료!", sub: "모든 우두머리를 쓰러뜨렸어요", t: 2.4 }; schedule(3, raidNext); }
    else { raidBreak(); G.levelQueue = (G.levelQueue || 0) + 1; { const ORD = ["첫째", "둘째", "셋째", "넷째", "다섯째", "여섯째"], NUM = ["", "하나", "둘", "셋", "넷", "다섯"], left = RAID_ORDER.length - G.raidN; G.banner = { text: `${ORD[G.raidN - 1] || G.raidN + "번째"} 격파 · ${left === 1 ? "마지막 한 마리" : "남은 우두머리 " + (NUM[left] || left)}`, sub: "강화 하나 · 보부상에게 들러 정비하고 홍살문에 1초 서 있으면 다음 우두머리", t: 3.4 }; } /* 12-04 Gemini 59차: 셋째쯤 지칠 때 남은 거리 */ } // 11-20 우두머리마다 강화 하나 (레이드엔 잡몹이 없어 레벨이 거의 안 올라 S급도 3~4번째 우두머리에서 쓰러짐)
    checkUnlocks(); saveGame(); return; }
  if (G.mode === "dev" || G.mode === "practice") { G.banner = { text: "우두머리 처치!", sub: "개발자 맵 · 문이 열렸어요", t: 2 }; checkUnlocks(); saveGame(); return; }
  if (G.mode === "story") { G.drops.push(portalDrop()); setTimeout(() => UI.tip("portal"), 3200); G.banner = { text: "우두머리 토벌!", sub: "홍살문이 열렸어요. 다른 방을 둘러본 뒤 문 안에 1초 서 있으면 다음으로", t: 3 }; }
  else if (G.mode === "endless") {
    G.eNext = b.mini ? "stage" : "floor"; G.eBossDone = true; G.drops.push(portalDrop()); setTimeout(() => UI.tip("portal"), 3200);
    G.banner = { text: "우두머리 토벌!", sub: "홍살문이 열렸어요. 다른 방을 둘러본 뒤 문 안에 1초 서 있으면 다음으로", t: 3 };
  }
  else G.banner = { text: "우두머리 처치!", sub: "문이 열렸습니다", t: 2.2 };
  UI.music(G.mode === "story" ? theme().bgm : "endless");
  checkUnlocks(); saveGame();
}
// 12-02 문 보상 (Gemini 8·10차 '보상이 보이는 문' 제안): 전투·정예 방은 깨면 받을 보상 하나를 미리 정해 문에 보여 줌
const ROOM_RW = { gold: { img: "cur_yeop", name: "엽전" }, herb: { img: "obj_herb", name: "약초" }, boon: { img: "emo_scroll", name: "강화" }, soul: { img: "ui_soul", alt: "ic_t_lamp", name: "혼불" } };
function roomRw(t) { if (!t || !(t.type === "fight" || t.type === "elite") || !G || G.mode === "duel" || G.mode === "raid" || G.mode === "practice" || G.mode === "dev") return null;
  if (t.rw === undefined) { const x = Math.random(); t.rw = t.type === "elite" ? (x < 0.6 ? "boon" : "gold") : x < 0.36 ? "gold" : x < 0.56 ? "herb" : x < 0.76 ? "soul" : x < 0.9 ? "boon" : null; } return t.rw; }
function giveRoomRw(r) { const k = roomRw(r); if (!k) return; const x = RW / 2, y = RH / 2;
  if (k === "gold") { const v = 30 + (G.floor || G.eFloor || 1) * 12; for (let i = 0; i < 4; i++) G.drops.push({ type: "gold", v: Math.ceil(v / 4), x: x + rnd(-60, 60), y: y + rnd(-20, 40) }); }
  else if (k === "herb") G.drops.push({ type: "herb", x, y: y + 20 });
  else if (k === "boon") G.levelQueue++;
  else if (k === "soul") SAVE.soul = (SAVE.soul || 0) + 6;
  addText(G.p.x, G.p.y - 150, "방 보상 · " + ROOM_RW[k].name + (k === "soul" ? " +6" : ""), "#e8c27a", 22); }
function roomCleared() {
  const r = G.cur; if (r.cleared) return;
  r.cleared = true; G.roomsCleared++; SAVE.stats.rooms = (SAVE.stats.rooms || 0) + 1; if (typeof missionPing === "function") missionPing();
  /* 12-04 Gemini 19차: 싸움 방 마지막 요괴가 쓰러지는 순간 — 0.35초 느려짐 + 그 자리 금빛 고리 */ if ((r.type === "fight" || r.type === "elite" || r.type === "exit") && G.lastKill && !(G.opt && G.opt.multi)) { const heavy = r.type !== "fight" || r.wave2; /* Gemini 20차: 방마다 같으면 끈적함 → 정예·두 무리·출구 방만 0.3초, 나머진 0.15초 */ if (heavy) G.slowT = Math.max(G.slowT || 0, 0.3); G.shake = Math.max(G.shake || 0, heavy ? 4 : 2); G.fx.push({ k: "ring", x: G.lastKill.x, y: G.lastKill.y, r: heavy ? 220 : 140, t: 0, max: heavy ? 0.45 : 0.3, col: "#e8c37a" }); }
  if (r.trial && G.trial && G.trial.room === r) { if (!G.trial.fail) { G.drops.push({ type: "chest", x: RW / 2, y: RH / 2, open: false }); G.levelQueue++; addText(G.p.x, G.p.y - 130, "시련 통과! 상자 + 강화", "#ffd84a", 28); sfx("level"); SAVE.stats.trials = (SAVE.stats.trials || 0) + 1; } G.trial = null; }
  if (r.evReward) { r.evReward = false; G.drops.push({ type: "chest", x: RW / 2, y: RH / 2, open: false }, { type: "coin", x: RW / 2 - 60, y: RH / 2 + 50, why: "궤짝 보상" }, { type: "coin", x: RW / 2 + 60, y: RH / 2 + 50, why: "궤짝 보상" }); addText(G.p.x, G.p.y - 120, "궤짝 요괴 퇴치! 보상", "#ffd84a", 24); }
  for (const h of G.units) if (h.kind === "hero" && h.alive && h.team === 0) h.celebT = 0.9; /* 방 정복 — 환호 (11-16) */
  if (r.mobStart >= 5 && G.roomT < 10) { SAVE.stats.fastClear = (SAVE.stats.fastClear || 0) + 1; addText(G.p.x, G.p.y - 120, "번개 같은 정리!", "#ffd84a", 24); }
  giveRoomRw(r);
  if (G.mode === "endless") makeEndlessExits(r, null);
  sfx("clear"); checkUnlocks(); saveGame();
}
function gainCoin(n, why) { SAVE.coins += n; G && (G.coinGot += n); const first = (SAVE.coinHint || 0) < 2; if (first) SAVE.coinHint = (SAVE.coinHint || 0) + 1; UI.toast(first ? `🪙 은전 +${n} · 판이 끝나도 남아요` : `🪙 은전 +${n}${why ? " · " + why : ""}`, first ? 3000 : undefined); saveGame(); } /* 12-04 Gemini 102차: 처음 두 번은 엽전과 다른 점 한 마디 */

// ---------- 소환수·펫 ----------
const SUMMON = {
  ghost: { e: "👻", hp: 1, d: 0.5, cd: 0.8, spd: 260, range: 50, r: 18 },
  skeleton: { e: "💀", d: 0.6, cd: 0.9, spd: 200, range: 55, r: 20 },
  shikigami: { e: "📜", d: 0.5, cd: 1.0, spd: 230, range: 330, r: 18, ranged: true },
  tiger: { e: "🐯", d: 1.3, cd: 0.8, spd: 290, range: 70, r: 30 },
  wolf: { e: "🐺", d: 0.75, cd: 0.7, spd: 300, range: 55, r: 24 },
  bird: { e: "🐦", d: 0.45, cd: 0.8, spd: 280, range: 360, r: 18, ranged: true },
  guardian: { e: ["🐉", "🐅", "🦅", "🐢"], d: 1.0, cd: 0.8, spd: 250, range: 300, r: 30, ranged: true },
  dragon: { e: "🐲", d: 2.2, cd: 0.9, spd: 230, range: 480, r: 40, ranged: true, beam: true },
  shade: { e: "👤", d: 1.3, cd: 0.8, spd: 290, range: 70, r: 28 },
  militia: { e: "🧑‍🌾", d: 0.65, cd: 0.9, spd: 220, range: 60, r: 22 },
  soldier: { e: "💂", d: 0.8, cd: 0.85, spd: 230, range: 75, r: 24 },
  scarecrow: { e: "🎎", d: 0.6, cd: 0.9, spd: 210, range: 60, r: 22 },
};
function addSummon(owner, kind, dur, i) {
  const s = SUMMON[kind], a = Math.random() * 6.28;
  G.units.push({ kind: "summon", team: owner.team, owner, sk: kind, s, e: Array.isArray(s.e) ? s.e[i % s.e.length] : s.e, img: kind === "guardian" ? "sum_" + ["g_dragon", "g_tiger", "g_bird", "g_turtle"][i % 4] : "sum_" + kind, x: owner.x + Math.cos(a) * 60, y: owner.y + Math.sin(a) * 60,
    r: s.r, life: dur, cd: rnd(0, 0.5), alive: true, buffs: [], stunT: 0, slowT: 0, slow: 0, kx: 0, ky: 0, flip: false, ph: Math.random() * 6 });
}
function addPet(owner, key, lv) {
  const P = PETS[key];
  { const pim = ASSETS.meta && ASSETS.meta["pet_" + P.img.slice(3)] ? "pet_" + P.img.slice(3) : P.img; needPack("pt_" + pim); } // 펫 3D 모션 띠 (11-15)
  G.units.push({ kind: "pet", team: 0, owner, key, P, lvMul: (1 + 0.2 * (lv - 1)) * (PET_RAR_MUL[P.rar] || 1), img: ASSETS.meta && ASSETS.meta["pet_" + P.img.slice(3)] ? "pet_" + P.img.slice(3) : P.img, x: owner.x - 50, y: owner.y, r: 18, cd: 1, alive: true, buffs: [], stunT: 0, slowT: 0, slow: 0, kx: 0, ky: 0, flip: false, ph: 0 });
}

// ---------- 뽑기 (원정 중) ----------
function rollActive(exclude = [], minRar = 1) {
  const recent = G.recentActs || (G.recentActs = []);
  let pool = ACT_KEYS.filter((k) => ACTIVES[k].rar >= minRar && !exclude.includes(k) && !(G.p.active && G.p.active.k === k));
  const fresh = pool.filter((k) => !recent.includes(k)); if (fresh.length >= 3) pool = fresh;
  let tot = 0; for (const k of pool) tot += ACT_WEIGHT[ACTIVES[k].rar];
  let r = Math.random() * tot, out = pool[0];
  for (const k of pool) { r -= ACT_WEIGHT[ACTIVES[k].rar]; if (r <= 0) { out = k; break; } }
  recent.push(out); if (recent.length > 8) recent.shift();
  return out;
}
// 레벨이 오를수록 희귀·영웅·전설 확률이 오른다 (낮은 레벨에도 낮은 확률로 나옴)
function boonWeights(lvl) { lvl = lvl || 1; return { 1: Math.max(3, 10 - lvl * 0.25), 2: 3.5 + lvl * 0.22, 3: 0.8 + lvl * 0.14, 4: 0.12 + lvl * 0.05 }; }
/* 12-04 Gemini 22차: 같은 영웅으로 다시 할 때 첫 강화 카드가 지난 판과 겹치지 않게(기술 모양 한 장 보장은 그대로) */
function rollBoons(n, lvl, who) { const u = who || (G && G.p), first = u && G && u === G.p && !u.boons.length && SAVE && (G.mode === "story" || G.mode === "endless"); let o = rollBoons0(n, lvl, who); if (!first) return o;
  const last = ((SAVE.firstCards || {})[u.id]) || []; for (let i = 0; i < 6 && o.filter((k) => last.includes(k)).length >= 2; i++) o = rollBoons0(n, lvl, who); SAVE.firstCards = SAVE.firstCards || {}; SAVE.firstCards[u.id] = o.slice(); return o; }
function rollBoons0(n, lvl, who) {
  const u = who || (G && G.p), W = boonWeights(lvl != null ? lvl : u ? u.lvl : 1), out = [];
  const lvOf = (k) => (u ? u.boons.filter((x) => x === k).length : 0);
  const full = (k) => { const m = BOONS[k].m || {}, ks = Object.keys(m).filter((x) => STAT_CAP[x] != null && m[x] > 0); return ks.length > 0 && ks.every((x) => u && u.m && (u.m[x] || 0) >= STAT_CAP[x]); };
  // 같은 패시브는 Lv.3까지 (사용자 요청 11-13, 예전 Lv.5), 이미 상한에 닿은 능력치만 올리는 패시브는 나오지 않음
  const tfKinds = heroTfKinds(u); /* 12-04 기술 모양 강화는 내 영웅에 그 종류 기술이 있을 때만 */
  const pool = BOON_KEYS.filter((k) => !(k === "phoenixPerk" && lvOf(k) >= 1) && lvOf(k) < BOON_MAX && !full(k) && (!BOONS[k].req || (u && BOONS[k].req.every((q) => lvOf(q) > 0))) && (!BOONS[k].oreq || (u && BOONS[k].oreq.every((t) => (u.boons || []).filter((x, i, A) => A.indexOf(x) === i && boonObang(x) === t).length >= 2))) && !(BOONS[k].duo && lvOf(k) >= 1) && !(BOONS[k].evo && (lvOf(BOONS[k].evo) < BOON_MAX || lvOf(k) >= 1)) && !(BOONS[k].tf && !(u && BOONS[k].tf.some((t) => tfKinds.has(t)))) && !(k === "multi" && u && u.def && u.def.basic && !u.def.basic.fx.some((f) => f.t === "proj"))); /* 12-26 갈래 기운은 투사체를 쏘는 영웅에게만(근거리는 효과 0이었음) */
  // 조합 패시브가 열렸으면 3장 중 하나로 꼭 보여 줌 (Hades 처럼 '조합 완성' 순간이 보이게, 11-16)
  const evo = pool.filter((k) => BOONS[k].evo); if (evo.length) out.push(pick(evo)); /* 12-02 각성은 열리면 꼭 보여 줌 */
  const duo = pool.filter((k) => BOONS[k].duo); if (duo.length && out.length < n && Math.random() < 0.6) out.push(pick(duo));
  { const tf = pool.filter((k) => BOONS[k].tf && !out.includes(k)); if (tf.length && out.length < n && (lvl != null ? lvl : u ? u.lvl : 1) >= 2 && Math.random() < 0.8) out.push(pick(tf)); } /* 12-04 Gemini 토론: 레벨 2부터 거의 늘 기술 모양 강화 한 장(숫자 강화 비율을 자연히 줄임) */
  while (out.length < n && pool.some((k) => !out.includes(k))) {
    let tot = 0; const cand = pool.filter((k) => !out.includes(k)); for (const k of cand) tot += W[BOONS[k].rar];
    let r = Math.random() * tot; for (const k of cand) { r -= W[BOONS[k].rar]; if (r <= 0) { out.push(k); break; } }
  }
  return out;
}
function takeBoon(u, k) { if (!k || u.boons.filter((x) => x === k).length >= BOON_MAX) return; u.boons.push(k); if (BOONS[k] && BOONS[k].duo && u === G.p && SAVE) { SAVE.duo = SAVE.duo || {}; SAVE.duo[k] = 1; /* 12-04 Gemini 6차 b: 조합 완성 연출 — 금·주홍 고리 두 겹 + 짧은 흔들림 + 이름 띠 */ if (typeof schedule === "function") schedule(0.12, () => { if (!G || !G.p || G.over) return; const P = G.p; G.fx.push({ k: "ring", x: P.x, y: P.y, r: 260, t: 0, max: 0.55, col: "#e8b44a" }); schedule(0.12, () => { if (G && G.p) G.fx.push({ k: "ring", x: G.p.x, y: G.p.y, r: 170, t: 0, max: 0.5, col: "#c8432a" }); }); G.shake = Math.max(G.shake || 0, 5); sfx("level"); G.banner = { text: `조합 완성 · ${BOONS[k].name}`, sub: (BOONS[k].desc || "").replace(/^\[조합\]\s*/, ""), t: 2.2 }; }); } if (u === G.p && typeof track === "function") track("boon_pick", { k, lvl: u.lvl, char: u.id, ms: G.lvT0 ? Math.round(performance.now() - G.lvT0) : null, slot: G.lvOpts ? G.lvOpts.indexOf(k) + 1 : null, opts: G.lvOpts || null, tf: !!(BOONS[k] && BOONS[k].tf) }); G.lvT0 = 0; G.lvOpts = null; /* 12-04 Gemini 30차: 판의 첫 강화 셋은 고른 뒤 8초 안 두 번 때릴 때 금빛으로(같은 순간 여러 마리는 한 번) — 고름→바뀜→때림 */ if (u === G.p && !(G.opt && G.opt.multi)) { G.boonPicks = (G.boonPicks || 0) + 1; if (G.boonPicks <= 3) { G.boonGlow = { n: 2, until: G.time + 8 }; } } if (k === "phoenixPerk") u.revive++; recalc(u);
  if (BOONS[k] && BOONS[k].evo && u === G.p) { SAVE.evo = SAVE.evo || {}; SAVE.evo[k] = 1; G.banner = { text: BOONS[k].name, sub: "각성: 같은 강화를 끝까지 모은 보답", t: 0, max: 2.6 }; G.fx.push({ k: "ring", x: u.x, y: u.y, r: 260, t: 0, max: 0.8, col: "#e8c27a" }); for (let j = 0; j < 18; j++) spark(u.x + rnd(-60, 60), u.y + rnd(-90, 10), "#e8c27a", 3); G.slowT = Math.max(G.slowT || 0, 0.4); sfx("level"); } }

// ---------- 갱신 ----------
function update(dt) {
  if (G && G.client) { NET.clientUpdate(dt); return; }
  if (!G || G.paused) { input.buf = null; if (G && G.p2) G.p2.buf = null; return; }
  if (input.buf && !(G.p && G.p.alive)) input.buf = null; if (G.p2 && G.p2.buf && !G.p2.alive) G.p2.buf = null;
  if (G.slowT > 0) { G.slowT -= dt; dt *= 0.3; }
  if (G.hitStop > 0) { G.hitStop -= dt; if (!(SAVE && SAVE.settings.hitstop === false)) dt *= 0.06; } // 11-16 타격감: 순간 멈칫
  if (G.kx || G.ky) { const dk = Math.exp(-dt * 16); G.kx = clamp((G.kx || 0) * dk, -20, 20); G.ky = clamp((G.ky || 0) * dk, -20, 20); /* 12-11 Fable: ±12 에 막혀 1·2·3타 반동이 똑같던 것 → ±20, kB 8·kB3 16·kS 20 */ if (Math.abs(G.kx) + Math.abs(G.ky) < 0.05) G.kx = G.ky = 0; } // 11-18 화면 밀림 되돌리기
  if (G.comboT > 0) { G.comboT -= dt; G.comboPop = Math.max(0, (G.comboPop || 0) - dt); if (G.comboT <= 0) { if (G.combo >= 15 && G.p) { const gg = Math.floor(G.combo / 10) * 2; G.p.gold = (G.p.gold || 0) + gg; addText(G.p.x, G.p.y - 130, `연격 ${G.combo}! 엽전 +${gg}`, "#ffd84a", 24); } G.combo = 0; } } // 11-18 연격이 끊기면 보상
  if (G.trial && !G.trial.fail && G.cur === G.trial.room && !G.trial.room.cleared) { G.trial.t -= dt; if (G.trial.t <= 0) { G.trial.fail = true; addText(G.p.x, G.p.y - 120, "시련 실패…", "#ff8a8a", 26); } }
  G.time += dt; G.roomT += dt; if (G.bossUnit && G.bossUnit.seal) sealUpdate(dt);
  if (G.trans) { const _wn = performance.now(); if (!G.trans.w0) G.trans.w0 = _wn; G.trans.t = Math.min(G.trans.t - dt, G.trans.max - (_wn - G.trans.w0) / 1000); /* 12-09 세 AI 성능·화질 1순위: 먹 전환은 실제 시간 기준 — 느린 화면(첫 방 준비·저사양)에서도 정해진 시간 안에 끝, 영웅 가림 방지 */ if (G.trans.t <= 0) { const tr = G.trans; G.trans = null; if (tr.mode === "out") tr.then(); } else if (G.trans.mode === "out") return; }
  if (G.banner) { G.banner.t -= dt; if (G.banner.t <= 0) G.banner = null; }
  for (let i = G.timers.length - 1; i >= 0; i--) { const tm = G.timers[i]; tm.t -= dt; if (tm.t <= 0) { G.timers.splice(i, 1); tm.fn(); } }
  if (G.levelQueue > 0 && !UI.modalOpen()) { G.levelQueue--; const first = !G.firstLv; G.firstLv = 1; UI.levelUp(rollBoons(G.boonN || 3, first ? Math.max(G.p.lvl, 16) : G.p.lvl)); return; } // 11-20 첫 레벨업은 희귀 이상이 잘 나오게 (첫 선택부터 '내 빌드' 맛)
  if (G.jobQueue && G.jobQueue.length && !UI.modalOpen() && G.time > 3.6 && !document.querySelector(".jobcut")) { /* 12-12 Fable 9차: 장 이름 큰 글이 사라진 뒤, 앞 전직 띠가 끝난 뒤 */ /* 12-05 Gemini 120차: 출발 큰 글을 먼저 보고 */ UI.jobPick(G.jobQueue.shift()); return; }
  if (G.over) { G.overT -= dt; if (G.overT <= 0) { G.over = false; endRun(false); } } // 쓰러지면 원정 끝 + 스토리 저장 지움 (사용자 11-13: 쓰러지면 초기화)
  if (G.mode === "duel") updateDuel(dt);
  for (const u of G.units) if (u.alive) updateUnit(u, dt);
  if (typeof bandiUpdate === "function") bandiUpdate(dt); /* 12-14 반디 펫(스토리 7장 켬 전용) */
  G.units = G.units.filter((u) => u.alive || u.kind === "hero");
  updateProjs(dt); updateZones(dt); updateTele(dt); updateOrbs(dt); updateDrops(dt);
  // 다음 무리
  const r = G.cur;
  // 방 밖으로 밀려난 몬스터는 정리 (문이 계속 잠기는 일 방지)
  for (const u of G.units) if (u.team === 1 && u.alive && (u.kind === "mob" || u.kind === "boss") && (u.x < BL - 30 || u.x > BR + 30 || u.y < BT - 40 || u.y > BB + 30 || isNaN(u.x) || isNaN(u.y))) { u.outT = (u.outT || 0) + dt; if (u.outT > 3) { u.x = RW / 2; u.y = RH / 2; collide(u); u.outT = 0; } }
  if (r.pending > 0 && G.units.filter((u) => u.team === 1 && u.alive).length <= 2) { const m = diffMul(); for (let i = 0; i < r.pending; i++) spawnMob(pick(r.pool), m, Math.random() < r.eliteP); r.pending = 0; }
  if (!r.cleared && (r.type === "fight" || r.type === "elite" || r.type === "exit" || (r.type === "event" && r.evReward)) && G.roomT > 0.8 && !roomLocked()) { roomCleared(); if (r.type === "exit") { G.drops.push(portalDrop()); G.banner = { text: "출구를 찾았어요!", sub: "홍살문 안에 1초 서 있으면 다음 관문으로", t: 2.2 }; } }
  if (!r.cleared && r.type === "boss" && G.roomT > 1 && !roomLocked()) { r.cleared = true; G.roomsCleared++; SAVE.stats.rooms = (SAVE.stats.rooms || 0) + 1; }
  // 이스터 에그: 스토리 1-1 시작 방 왼쪽 위 모퉁이에 3초 서 있으면 숨은 상자
  const p = G.p;
  if (G.mode === "story" && G.floor === 1 && G.stage === 1 && r.type === "start" && !SAVE.eggs.corner && p.alive) {
    if (p.x < BL + 80 && p.y < BT + 80) { G.eggT = (G.eggT || 0) + dt; if (G.eggT > 3) { SAVE.eggs.corner = 1; G.drops.push({ type: "chest", x: BL + 140, y: BT + 110, open: false, secret: true }); G.banner = { text: "숨은 상자 발견!", sub: "옛 토벌꾼이 남긴 상자", t: 2.5 }; sfx("level"); saveGame(); } } else G.eggT = 0;
  }
  // 위험 지형 (발 위치 기준, 아군 영웅 모두) — 들어가자마자 피해, 그 뒤 0.5초마다
  for (const h of r.haz) {
    if (h.kind === "spike") h.up = (G.time + h.ph) % 2.4 < 0.7; // 가시는 2.4초마다 0.7초 동안 솟음
    for (const u of heroesOf(0)) {
      if (!u.alive) continue;
      const fx = u.x, fy = u.y + u.r * 0.5, inside = ((fx - h.x) / h.rx) ** 2 + ((fy - h.y) / h.ry) ** 2 < 1;
      h.ticks = h.ticks || new Map();
      if (!inside) { h.ticks.delete(u); continue; }
      if (h.kind === "ice") { u.slow = Math.max(u.slowT > 0 ? u.slow : 0, 0.35); u.slowT = Math.max(u.slowT, 0.3); }
      if (h.kind === "spike" && !h.up) continue;
      const tk = (h.ticks.get(u) || 0) - dt;
      if (tk <= 0) {
        h.ticks.set(u, 0.5);
        const pct = { lava: 0.05, poison: 0.03, spike: 0.06, soul: 0.04, ice: 0.015 }[h.kind] || 0.03;
        damage(u, u.maxHp * pct, null, false, { dot: true, trap: true });
        if (h.kind === "poison") { u.slow = 0.3; u.slowT = 0.6; }
        if (h.kind === "soul") { u.markT = 2; u.mark = 0.15; }
      } else h.ticks.set(u, tk);
    }
  }
  // 문 통과 — 멀티는 살아 있는 일행이 모두 같은 문 앞에 모여야 넘어간다 (11-15 사용자 요청)
  const party = heroesOf(0).filter((h) => h.alive && !h.left);
  for (const h of heroesOf(0)) {
  const dz = h.alive && doorZone(h);
  if (dz && !G.trans) {
    const L = r.links, k = L[dz];
    if ((dz === "N" && h.y < 40) || (dz === "S" && h.y > RH - 40) || (dz === "W" && h.x < 30) || (dz === "E" && h.x > RW - 30)) {
      const here = party.filter((o) => doorZone(o) === dz).length;
      if (party.length > 1 && here < party.length) {
        // 아직 다 모이지 않음: 문턱에서 멈춰 세우고 기다림 표시
        if (dz === "N") h.y = 41; else if (dz === "S") h.y = RH - 41; else if (dz === "W") h.x = 31; else h.x = RW - 31;
        if (!h._waitT || G.time - h._waitT > 1.6) { h._waitT = G.time; addText(h.x, h.y - 90, `일행을 기다려요 (${here}/${party.length})`, "#9fe8ff", 18); }
        continue;
      }
      G.trans = { t: 0.25, max: 0.25, mode: "out", then: () => enterRoom(k, dz) }; sfx("door"); preRoom(G.rooms.get(k));
    }
  }
  }
  for (const f of G.fx) { f.t += dt; if (f.fol) { f.x = f.fol.x; f.y = f.fol.y - 20; } } G.fx = G.fx.filter((f) => f.t < f.max); /* 12-12 먹 효과(돌진 기술)는 영웅을 따라감 */
  for (const pt of G.parts) { pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += (pt.ws ? -50 : 300) * dt; if (pt.ws) pt.vx *= 1 - dt * 1.5; pt.t += dt; } G.parts = G.parts.filter((pt) => pt.t < pt.max); if (G.parts.length > 600) G.parts.splice(0, G.parts.length - 600); /* 12-03 발열: 입자 상한 */
  for (const t of G.texts) { if (t.vx == null) { t.num = /^\d+$/.test(t.s); t.vx = t.num ? rnd(-35, 35) : 0; if (t.num && t.col !== "#ff6a6a") _numOut(t); /* 12-11 Fable: 옆으로 44px 흘러 이웃 숫자와 섞임 → 절반 */ t.vy = t.num ? -rnd(150, 200) * (t.big ? 1.2 : 1) : -50; } /* 12-02 숫자 분수: 튀었다가 떨어짐 */ if (t.num) { t.vy += 520 * dt; t.x += t.vx * dt; t.y += t.vy * dt; _numOffBar(t, dt); } else t.y += t.vy * dt; t.t += dt; } G.texts = G.texts.filter((t) => t.t < (t.num ? fx9("life") : 0.9));
  G.shake = Math.max(0, G.shake - dt * 40);
}
function updateUnit(u, dt) {
  if (u.spawnT > 0) { u.spawnT -= dt; return; }
  u.hitT = Math.max(0, (u.hitT || 0) - dt); u.invT = Math.max(0, (u.invT || 0) - dt);
  if (u.atkAnim > 0) u.atkAnim -= dt; if (u.skillAnim > 0) u.skillAnim -= dt; if (u.hurtT > 0) u.hurtT -= dt;
  if (u.celebT > 0) u.celebT -= dt; if (u.getupT > 0) u.getupT -= dt;
  if (u.slowT > 0) u.slowT -= dt;
  if (u.affix === "shield" && u.alive) { u.shT = (u.shT == null ? 1 : u.shT) - dt; if (u.shT <= 0) { u.shT = 6.5; u.mshield = u.maxHp * 0.25; } } // 엘리트 특성: 보호막 (6.5초마다 최대 체력 25%)
  if (u.affix === "blink" && u.alive && G.p && G.p.alive && !G.client) { u.bT = (u.bT == null ? rnd(2, 3.5) : u.bT) - dt; if (u.bT <= 0) { u.bT = rnd(3.8, 5.2); for (let i = 0; i < 8; i++) spark(u.x, u.y - u.r * 0.5, "#dbb0c2", 3); const a = Math.random() * 6.28; u.x = clamp(G.p.x + Math.cos(a) * 150, BL + 30, BR - 30); u.y = clamp(G.p.y + Math.sin(a) * 110, BT + 30, BB - 30); for (let i = 0; i < 8; i++) spark(u.x, u.y - u.r * 0.5, "#dbb0c2", 3); u.st = "idle"; u.t = 0.45; } } // 엘리트 특성: 순간이동
  if (u.affix === "regen" && u.alive && u.hp < u.maxHp) u.hp = Math.min(u.maxHp, u.hp + u.maxHp * 0.018 * dt); // 엘리트 특성: 재생 (11-16 밸런스 2.5→1.8%)
  if (u.markT > 0) u.markT -= dt;
  if (u.burn) { u.burn.t -= dt; u.burn.acc = (u.burn.acc || 0) + dt; if (u.burn.acc >= 0.5) { u.burn.acc = 0; damage(u, u.burn.dps * 0.5 * 2, u.burn.src, false, { dot: true }); } if (u.burn && u.burn.t <= 0) u.burn = null; }
  if (!u.alive) return;
  for (const b of u.buffs) b.t -= dt; u.buffs = u.buffs.filter((b) => b.t > 0);
  if (u.kx || u.ky) { u.x += u.kx * dt; u.y += u.ky * dt; const px = u.x, py = u.y, sp = Math.hypot(u.kx, u.ky); u.kx *= Math.pow(0.0001, dt); u.ky *= Math.pow(0.0001, dt); if (Math.abs(u.kx) + Math.abs(u.ky) < 5) u.kx = u.ky = 0; collide(u);
    if (u.team === 1 && u.alive && sp > 380 && Math.hypot(u.x - px, u.y - py) > 1.5 && !(u.slamCd > G.time)) { // 11-16 벽꽝: 벽·장애물에 부딪힘
      u.slamCd = G.time + 0.6; u.kx = u.ky = 0; u.stunT = Math.max(u.stunT || 0, 0.45); const by = u.kbSrc && u.kbSrc.alive ? u.kbSrc : G.p;
      damage(u, atkOf(by) * 0.6, by, false, { quiet: false }); addText(u.x, u.y - u.r - 40, "벽꽝!", "#ffd27a", 22); sfx("slam"); G.shake = Math.max(G.shake, 7); G.hitStop = Math.max(G.hitStop || 0, 0.05);
      G.fx.push({ k: "hit", x: u.x, y: u.y - u.r * 0.5, r: 70, t: 0, max: 0.22, col: "#ffd27a", a: Math.random() * 6.28 }); spark(u.x, u.y - u.r * 0.5, "#ffd27a", 8);
    }
  }
  if (u.kind === "hero") return updateHero(u, dt);
  if (u.stunT > 0) { u.stunT -= dt; return; }
  if (u.kind === "mob") updateMob(u, dt);
  else if (u.kind === "boss") updateBoss(u, dt);
  else if (u.kind === "summon") updateSummon(u, dt);
  else if (u.kind === "pet") updatePet(u, dt);
}
function updateHero(u, dt) {
  if (G.mode === "duel" && G.duel && G.duel.state === "ready") { u.moving = false; return; }
  for (const k in u.cd) u.cd[k] = Math.max(0, u.cd[k] - dt);
  const regen = ((u.m.regen || 0) + buffSum(u, "regen")) * u.maxHp * (curseOn("wither") && u.team === 0 ? 0.5 : 1); /* 12-30: 회복 절반 저주가 초당 회복에는 안 걸리던 것 */
  if (regen) u.hp = Math.min(u.maxHp, u.hp + regen * dt);
  const aura = buffSum(u, "aura");
  if (aura) { u.auraT = (u.auraT || 0) - dt; if (u.auraT <= 0) { u.auraT = 0.5; for (const f of foesOf(u.team)) if (dist(f, u) < 170 + f.r) hit(u, f, atkOf(u) * aura * 0.5, { dot: true }); G.fx.push({ k: "ring", x: u.x, y: u.y, r: 170, t: 0, max: 0.3, col: "#fff27a" }); } }
  if (u.stunT > 0) { u.stunT -= dt; bufAt(u).buf = null; return; }
  if (u === G.p || u.remote) bufRun(u);
  if (u.dash) {
    const d = u.dash; d.t -= dt;
    { const T0 = d.T0 || 0.18, q = clamp(1 - Math.max(0, d.t) / T0, 0, 1), sp = 0.4 + 1.8 * (1 - q) * (1 - q); /* 12-03 무게감: 확 치고 나가 끝에서 딱 멈춤(평균 1 → 거리 같음) */ u.x += d.vx * dt * sp; u.y += d.vy * dt * sp; } collide(u);
    if (d.d > 0) for (const f of foesOf(u.team)) if (!d.hit.has(f) && dist(f, u) < f.r + u.r + 24) { d.hit.add(f); hit(u, f, d.d, { knock: 50, from: u }); if (d.tf) { const ff = f, dd2 = d.tfd; schedule(0.1, () => { if (u.alive && ff.alive) { hit(u, ff, dd2, { from: u }); G.fx.push({ k: "slash", x: ff.x, y: ff.y - 14, r: 46, a: Math.atan2(d.vy, d.vx), w: 1.2, t: 0, max: 0.18, col: "#e0793a" }); } }); } }
    if (Math.random() < 0.8) G.parts.push({ x: u.x + rnd(-10, 10), y: u.y - rnd(0, 40), vx: -d.vx * 0.05, vy: -d.vy * 0.05 - 20, t: 0, max: 0.35, col: pigment(d.col) || "#d8cdb4", s: rnd(3, 6) });
    d.age = (d.age || 0) + dt; if (!(d.t > 0) || d.age > 2.5) { if (d.tf) { G.fx.push({ k: "puff", x: u.x, y: u.y, t: 0, max: 0.35, col: "#e0793a" }); u.invT = Math.max(u.invT || 0, 0.35); } u.dash = null; } /* 12-04 Gemini 4차: 모양 강화엔 위기 넘기는 이점 — 돌진 끝 잠깐 다치지 않음 */ // 11-20 안전장치: 대기 시간이 NaN 이거나 너무 길면 돌진을 끝냄(영웅이 멈춘 채 엽전도 못 줍던 의심 사례)
    return;
  }
  if (u.bot) return updateBot(u, dt);
  const c = ctrlOf(u) || {};
  // 방향키 이동
  if (c.kx || c.ky) {
    const l = Math.hypot(c.kx, c.ky), s = spdOf(u) * dt * Math.min(1, Math.max(0.35, l));
    u.tx = null; u.x += (c.kx / l) * s; u.y += (c.ky / l) * s; u.moving = true; if (!(u.atkAnim > 0)) { u.face = Math.atan2(c.ky, c.kx); if (c.kx) u.flip = c.kx < 0; } /* 12-13 Fable 16·17·18차: 공격 동작 중엔 겨눈 방향 유지, 눌러서 이동·봇도 공격 중 flip 유지(19차: 공격 뒤 0.34초 유지는 적 없을 때 방향 잠김·도윤 바 튐으로 되돌림)(물러나며 칠 때 앞 1프레임 뒤 뒷모습 공격으로 바뀌던 것) */ collide(u);
    u.moveT += dt; if (u.moveT > 0.12) { u.moveT = 0; G.parts.push({ x: u.x + rnd(-8, 8), y: u.y + 10, vx: 0, vy: -10, t: 0, max: 0.4, col: "rgba(200,190,170,0.5)", s: 4 }); }
  } else if (u.tx != null) {
    const dx = u.tx - u.x, dy = u.ty - u.y, d = Math.hypot(dx, dy);
    if (d < 6) { u.tx = null; u.moving = false; }
    else { const s = spdOf(u) * dt, m = Math.min(s, d); u.x += (dx / d) * m; u.y += (dy / d) * m; u.moving = true; if (Math.abs(dx) > 4 && !(u.atkAnim > 0)) u.flip = dx < 0; collide(u);
      u.moveT += dt; if (u.moveT > 0.12) { u.moveT = 0; G.parts.push({ x: u.x + rnd(-8, 8), y: u.y + 10, vx: 0, vy: -10, t: 0, max: 0.4, col: "rgba(200,190,170,0.5)", s: 4 }); } }
  } else u.moving = false;
  // 11-19 자동 공격 옵션 (Archero·Soul Knight 식): 켜면 근처에 요괴가 있을 때 기본 공격을 알아서(가까운 적 조준), 기술·구르기는 직접
  const autoA = u === G.p && SAVE && SAVE.settings.autoAtk === true && !u.dash && // 11-19 사용자: 기본은 직접 공격, 설정에서 켜면 자동
    foesOf(0).some((f) => f.alive && !f.dummy && Math.hypot(f.x - u.x, f.y - u.y) < 620);
  if ((c.atkHeld || autoA) && u.cd.B <= 0) { if (autoA) input.touch = true; basicAttack(u); }
  pickups(u, dt);
}
function basicAttack(u) {
  if (G.mode === "duel" && G.duel && G.duel.state === "ready") return;
  const b = u.def.basic; u.cd.B = b.cd / (1 + u.as + buffSum(u, "as"));
  const ap = aimPoint(u), a = Math.atan2(ap.y - u.y, ap.x - u.x), melee = b.fx[0].t === "arc";
  if (melee) { u.x += Math.cos(a) * 14; u.y += Math.sin(a) * 14; collide(u); } else { u.recoil = 0.12; } // 근거리는 한 걸음, 원거리는 반동
  u._cmb = G.time - (u._cmbT ?? -9) < 0.75 ? ((u._cmb || 0) % 3) + 1 : 1; u._cmbT = G.time; /* 12-09 세 AI: 1·2·3타 구분 */ castFx(u, b.fx, 1, ap, { basic: true }); u._atkD = Math.max(0.22, Math.min(0.3, u.cd.B * 0.85)); u.atkAnim = u._atkD; u.atkAlt = !u.atkAlt;
}
function useSkill(u, slot, at) { const r = useSkill0(u, slot, at); if (r) bufAt(u).buf = null; return r; }
function useSkill0(u, slot, at) {
  if (G.mode === "duel" && G.duel && G.duel.state === "ready") return false;
  if (!u.alive || u.stunT > 0 || !G || G.paused) return false;
  if (slot === "D") return dodge(u, at);
  if (slot === "A") {
    if (!u.active || u.cd.A > 0) return false;
    const A = ACTIVES[u.active.k]; castFx(u, A.fx, 1 + 0.25 * (u.active.lv - 1), at || aimPoint(u), { tag: A.name, vk: sigOf(A.fx, A.boss ? "cvfx_" + u.active.k : null) }); u.skillAnim = 0.4; u.cd.A = Math.max(invMin(A), A.cd * lvCd(A, u.active.lv) * (1 - u.cdr * 0.5)) * (curseOn("seal") && u.team === 0 ? 1.3 : 1); (u.cdMax = u.cdMax || {}).A = u.cd.A; return true;
  }
  const s = u.sk[slot]; if (!s || u.cd[slot] > 0) return false;
  castFx(u, s.fx, (s.pow || 1) * (1 + (u.jobs || []).reduce((a, j) => a + (j.skPow || 0), 0)), at || aimPoint(u), { tag: s.name, ult: slot === "R", vk: sigOf(s.fx, s.icon && s.icon.startsWith("sk_") ? "cvfx_" + s.icon : null) }); u.skillAnim = 0.4; u.atkAnim = 0; if (u === G.p) SAVE.stats.skillsUsed = (SAVE.stats.skillsUsed || 0) + 1;
  let cd = s.cd * (1 - u.cdr) * (curseOn("seal") && u.team === 0 ? 1.3 : 1); if (slot === "R") cd = Math.max((s.cd0 || s.cd) * ULT_MIN, cd * (1 - ((u.m && u.m.ultcd) || 0)));
  cd = Math.max(cd, invMin(s));
  if (u.m && u.m.echo && Math.random() < u.m.echo && slot !== "R") { cd = 0.3; G.fx.push({ k: "aura", x: u.x, y: u.y, t: 0, max: 0.45, col: "#e6c27a", u }); } /* 12-04 A: 글자 대신 금빛 기운 */
  u.cd[slot] = cd; (u.cdMax = u.cdMax || {})[slot] = cd;
  return true;
}
function pickups(u, dt = 1 / 60) {
  for (const d of G.drops) {
    if (d.gone) continue;
    const dd = Math.hypot(d.x - u.x, d.y - u.y);
    if (d.type === "gold" || d.type === "coin") {
      if (d.vy !== undefined && d.z !== undefined && d.vy) continue;
      if (dd < 160 * ((SAVE && SAVE.settings.pickR) || 1)) { d.x += (u.x - d.x) * 0.18; d.y += (u.y - d.y) * 0.18; d.mag = true; } // 11-20 끌려오는 엽전은 기둥에 밀려나지 않게 (기둥 옆에서 30~40px 떨어져 못 줍던 버그)
      else if (u === G.p && !roomLocked() && G.roomT > 0.6) { const k = Math.min(1, 900 * 0.016 / dd); d.x += (u.x - d.x) * k; d.y += (u.y - d.y) * k; } // 11-17 방을 비우면 남은 엽전이 저절로 날아옴 (줍기 귀찮음 없애기)
      if (dd < 42) { d.gone = true; if (d.type === "gold") { u.gold = (u.gold || 0) + d.v; if (u === G.p) { sfx("coin"); G.goldIn = (G.goldIn || 0) + d.v; } } else if (u.remote) NET.reward({ coin: 1 }); else gainCoin(1, d.why || "요괴가 떨굼"); }
    } else if (d.type === "herb" && dd < 40) { d.gone = true; healUnit(u, u.maxHp * 0.2); sfx("heal"); }
    else if (d.type === "act" && d.waitLeave) { if (dd > 75) d.waitLeave = false; }
    else if (d.type === "act" && dd < 58 && !d.cool && u.actLock && u.active && u.active.k !== d.k) {
      if (!d.lockMsg || G.time - d.lockMsg > 2.5) { d.lockMsg = G.time; if (u === G.p) addText(d.x, d.y - 70, `🔒 잠금 중: ${IS_TOUCH ? "멈춤 창에서 풀어요" : keyLabel(keyMap().lock) + " 키로 풀어요"}`, "#ffd27a", 18); }
    } else if (d.type === "act" && dd < 58 && !d.cool) {
      d.gone = true;
      if (d.grp) for (const o of G.drops) if (o.grp === d.grp && o !== d) { o.gone = true; G.fx.push({ k: "puff", x: o.x, y: o.y, t: 0, max: 0.4, col: "#fff" }); }
      const had = u.active;
      if (had && had.k === d.k) { had.lv = Math.min(5, had.lv + 1); addText(u.x, u.y - 100, ACTIVES[d.k].name + " " + lvT(had.lv), "#ffe08a", 22); }
      else { u.active = { k: d.k, lv: d.lv || 1 }; addText(u.x, u.y - 100, ACTIVES[d.k].name + " 획득! (" + keyLabel(keyMap().act) + ")", "#ffe08a", 22); if (had) G.drops.push({ type: "act", k: had.k, lv: had.lv, x: d.x, y: d.y, cool: 0.8, waitLeave: true }); } // 들고 있던 품속 물건은 그 자리에, 0.8초 + 비켜났다 와야 다시 주움 (사용자 요청 11-11)
      sfx("pick");
    } else if (d.type === "chest" && !d.open && dd < 60) {
      d.open = true; sfx("chest"); if (!u.remote) SAVE.stats.chests = (SAVE.stats.chests || 0) + 1;
      const gv = Math.round(rint(12, 22) * (1 + diffMul().tier * 0.3) * (1 + (u.m.gold || 0))); // 11-19 상자 엽전 절반
      for (let i = 0; i < 5; i++) G.drops.push({ type: "gold", v: Math.ceil(gv / 5), x: d.x + rnd(-60, 60), y: d.y + rnd(20, 60) });
      const loot = [["cur_yeop", "엽전", gv]];
      if (d.secret) { G.drops.push({ type: "coin", x: d.x - 30, y: d.y + 50 }, { type: "coin", x: d.x + 30, y: d.y + 50 }); u.gold = (u.gold || 0) + 60; addText(d.x, d.y - 60, "+엽전 60", "#ffe08a", 22); loot[0][2] += 60; loot.push(["cur_coin", "은전", 2]); }
      else if (Math.random() < COIN_DROP.chest * (1 + (u.m.coinLuck || 0))) { G.drops.push({ type: "coin", x: d.x, y: d.y + 50 }); loot.push(["cur_coin", "은전", 1]); }
      if (Math.random() < 0.5) { G.drops.push({ type: "herb", x: d.x - 60, y: d.y + 50 }); loot.push(["obj_shop_herb", "회복 약초", 1]); }
      if (u === G.p && UI.loot) UI.loot(d.secret ? "옛 토벌꾼이 남긴 상자" : "보물상자", loot);
    } else if (d.type === "evt" && !d.used && dd < 85 && u === G.p && !UI.modalOpen()) { d.used = true; UI.event(d.k); if (G.opt && G.opt.multi && NET.guestHero && NET.guestHero.alive && G.mode !== "duel") { NET.guestLevelUp(NET.guestHero); NET.send({ t: "toast", s: "방장이 괴이한 방을 살피는 동안 강화 하나를 골라요" }); } } // 11-27 함께하기에서는 아무도 못 쓰던 것
    else if (d.type === "spring" && !d.used && dd < 70) { d.used = true; d.away = false; healUnit(u, u.maxHp); sfx("heal"); }
    else if (d.type === "forge" && u.remote) { // 11-27 손님: 창 없이 가진 강화 하나를 벼림(한 번)
      if (dd > 140) d.awayR = true; else if (dd < 90 && d.awayR !== false && !d.usedR && !(d.coolR > G.time)) { d.coolR = G.time + 1.2; d.awayR = false;
        if ((u.gold || 0) < d.price) addText(d.x, d.y - 110, "엽전이 모자라요", "#ff8a8a", 18); else if (!u.boons.length) addText(d.x, d.y - 110, "벼릴 강화가 아직 없어요", "#ffd0a0", 18);
        else { const k = pick(u.boons.filter((x) => BOONS[x])); if (k) { u.gold -= d.price; d.usedR = true; takeBoon(u, k); sfx("level"); addText(d.x, d.y - 110, BOONS[k].name + " (한 번 더 벼렸다)", "#ffe08a", 20); for (let i = 0; i < 10; i++) spark(d.x + rnd(-50, 50), d.y + rnd(-60, 10), "#ffb060", 4); } } } }
    else if (d.type === "forge" && !d.used && u === G.p) {
      if (dd > 140) d.away = true; else if (dd < 90 && d.away !== false && !d.cool && !UI.modalOpen()) { d.cool = 1.2; d.away = false;
        if ((u.gold || 0) < d.price) { addText(d.x, d.y - 110, "엽전이 모자라요", "#ff8a8a", 18); continue; }
        if (!u.boons.length) { addText(d.x, d.y - 110, "벼릴 강화가 아직 없어요", "#ffd0a0", 18); continue; }
        UI.forge(d); } }
    else if (d.type === "spring" && d.used && !d.wish && (u === G.p || u.remote) && d.price) { // 11-21 소원 엽전: 마른 우물에 엽전을 던지면 강화 하나 (판 안 엽전 쓸 곳)
      if (dd > 110) d.away = true; else if (dd < 70 && d.away && !d.cool) { d.cool = 1.2; d.away = false;
        if ((u.gold || 0) < d.price) { addText(d.x, d.y - 90, "엽전이 모자라요", "#ff8a8a", 18); continue; }
        u.gold -= d.price; d.wish = 1; sfx("coin"); if (u.remote) NET.guestLevelUp(u); else G.levelQueue = (G.levelQueue || 0) + 1; addText(d.x, d.y - 100, "엽전이 바닥에 닿자 우물이 답했다", "#ffe08a", 22); for (let i = 0; i < 10; i++) spark(d.x + rnd(-60, 60), d.y + rnd(-60, 20), "#ffe6b0", 4); } }
    else if (d.type === "merchant" && u === G.p) { if (dd > 170) d.away = true; else if (dd < 95 && d.away && !UI.modalOpen() && !G.over) { d.away = false; UI.shop(G.cur); } }
    else if (d.type === "shopre" && dd < 50 && !d.cool && (u === G.p || u.remote) && d.away !== false) {
      d.cool = 1.2; d.away = false; if ((u.gold || 0) < d.price) { addText(d.x, d.y - 70, "엽전이 모자라요", "#ff8a8a", 18); continue; }
      u.gold -= d.price; d.n++; d.price = 40 + d.n * 35; sfx("coin"); for (let i = G.drops.length - 1; i >= 0; i--) if (G.drops[i].type === "shop" && !G.drops[i].sold) G.drops.splice(i, 1);
      stockShop(); addText(d.x, d.y - 80, "보부상이 새 물건을 꺼냈다!", "#ffe08a", 22); for (let i = 0; i < 10; i++) spark(RW / 2 + rnd(-300, 300), RH / 2 + rnd(-100, 150), "#ffe6b0", 4); continue;
    }
    else if (d.type === "shop" && !d.sold && dd < 50 && !d.cool) {
      if ((u.gold || 0) < d.price) { addText(d.x, d.y - 70, "엽전이 모자라요", "#ff8a8a", 18); d.cool = 1.5; continue; }
      shopBuy(u, d);
    } else if (d.type === "stairs" && !G.trans) {
      // 멀티는 살아 있는 일행이 모두 포탈 안에 들어와야 1초가 찬다 (11-15). 한 프레임에 한 번만 세려고 일행 첫 사람 차례에만
      const party = heroesOf(0).filter((o) => o.alive && !o.left), first = party[0] === u;
      const inside = party.filter((o) => Math.hypot(d.x - o.x, d.y - o.y) < 70).length;
      if (dd < 70 && party.length > 1 && inside < party.length && (!u._waitT || G.time - u._waitT > 1.6)) { u._waitT = G.time; addText(u.x, u.y - 90, `일행을 기다려요 (${inside}/${party.length})`, "#9fe8ff", 18); }
      if (!first) continue;
      if (inside >= party.length && inside > 0) { d.hold = (d.hold || 0) + dt; if (d.hold >= 1) { d.gone = true; if (d.raid) { raidNext(); continue; } G.cur.stairsTaken = true; if (G.mode === "endless") endlessNextStage(); else stageClear(); } }
      else d.hold = Math.max(0, (d.hold || 0) - dt * 2);
    }
  }
  G.drops = G.drops.filter((d) => !d.gone);
}
function updateDrops(dt) {
  for (const d of G.drops) {
    if (d.type !== "stairs" && d.type !== "spring" && !d.mag) { d.x = clamp(d.x, BL + 50, BR - 50); d.y = clamp(d.y, BT + 60, BB - 40); if (!d.mag) for (const o of G.cur.obs) { const dx = d.x - o.x, dy = d.y - o.y, dd = Math.hypot(dx, dy), m = o.r + 34; if (dd < m) { const a = dd > 0.1 ? Math.atan2(dy, dx) : Math.random() * 6.28; d.x = o.x + Math.cos(a) * m; d.y = o.y + Math.sin(a) * m; } } }
    if (d.cool) { d.cool -= dt; if (d.cool <= 0) d.cool = 0; }
    if (d.vy) { d.z = (d.z || 0) + d.vy * dt; d.vy += 600 * dt; if (d.z >= 0) { d.z = 0; d.vy = 0; } }
  }
}

// ---------- 몬스터 행동 ----------
const heroesOf = (team) => G.units.filter((u) => u.kind === "hero" && u.team === team);
function mobTarget(m) {
  let best = null, bd = 1e9;
  for (const h of heroesOf(0)) if (h.alive && !hasBuff(h, "stealth")) { const d = dist(m, h); if (d < bd) { bd = d; best = h; } }
  for (const u of G.units) if (u.kind === "summon" && u.team !== m.team && u.alive) { const d = dist(m, u) + 120; if (d < bd) { bd = d; best = u; } }
  return best;
}
function moveToward(u, tx, ty, spd, dt) {
  const dx = tx - u.x, dy = ty - u.y, d = Math.hypot(dx, dy); if (d < 1) return d;
  /* 12-25 Fable: 느린 요괴(속도 105 이하)가 기둥에 비스듬히 닿으면 제자리에서 영원히 떨던 고장 → 기둥이 길을 막으면 한쪽을 정해 둘레를 따라 돌아감 */
  let mx = dx / d, my = dy / d; if (u.kind === "mob" && G.cur && G.cur.obs && !window.__noSteer) { let hit = null; for (const o of G.cur.obs) { const ox = o.x - u.x, oy = o.y - u.y, od = Math.hypot(ox, oy), R = o.r + u.r * 0.8; if (od > R + 14 || od < 0.01) continue; const f = ox * mx + oy * my, side = ox * my - oy * mx; if (f > 0 && f < d && Math.abs(side) < R) { hit = { nx: ox / od, ny: oy / od, side, o }; break; } } if (hit) { if (u._stO !== hit.o || !(G.time < u._stT)) { u._stO = hit.o; u._stS = hit.side >= 0 ? 1 : -1; } u._stT = G.time + 0.6; mx = -hit.ny * u._stS; my = hit.nx * u._stS; } }
  u.x += mx * spd * dt; u.y += my * spd * dt; if (Math.abs(dx) > 3) u.flip = dx < 0;
  // 서로 겹치지 않게
  /* 12-23 [결정] B12 요괴 뭉침: 밀어내는 거리 (r1+r2)×0.8 → ×1.0, 멈춰 공격 중인 요괴도 절반 힘으로(updateMob 맨 앞) · 정한 이: GPT·Gemini 일치(GPT 1.0·50%, Gemini 0.95~1.0·0.4~0.5) / 영웅 둘레 자리 나누기는 멈춘 요괴끼리 밀어내기로 약하게 생김(Claude 판단), 정지 거리 늘리기는 Gemini 만 → 그대로 */
  sepMob(u, 1); u._mv = true;
  collide(u); return d;
}
/* 12-23 Fable 재검수: 우두머리 옆 졸개가 밀려 공격 시간 53%→5~13% → 우두머리가 낀 쌍은 예전 ×0.8 그대로(Claude 판단 표시) */
function sepMob(u, k) {
  const K = (typeof window !== "undefined" && window.__sepK) || 1.0;
  for (const o of G.units) if (o !== u && o.alive && o.team === u.team && (o.kind === "mob" || o.kind === "boss")) { const ox = u.x - o.x, oy = u.y - o.y, od = Math.hypot(ox, oy), mm = (u.r + o.r) * (o.kind === "boss" || u.kind === "boss" ? 0.8 : K); if (od < mm && od > 0.1) { u.x += (ox / od) * (mm - od) * 0.5 * k; u.y += (oy / od) * (mm - od) * 0.5 * k; } }
}
/* 12-25 C1-B(GPT: 투명 대신 위치로): 돌진 요괴가 돌진을 끝낸 뒤 영웅 몸 위에 그대로 서서 가리던 것 → 몸이 겹친 채 쉬는 동안만 바깥으로 물러남(공격 준비·돌진 중엔 안 움직임) */
function unstickMob(m, tg, dt) { if (!tg || tg.kind !== "hero" || m.st === "wind" || m.st === "charge") return; const dx = m.x - tg.x, dy = m.y - tg.y, d = Math.hypot(dx, dy), want = m.r + tg.r + 12; if (d >= want) return; let ux = d > 2 ? dx / d : m.cvx ? Math.sign(m.cvx) : 1, uy = d > 2 ? dy / d : 0; const st = Math.min(want - d, Math.min(220, spdOf(m) * 2) * dt); m.x += ux * st; m.y += uy * st; collide(m); }
/* 12-25 C1-B 2차(GPT: 공격 준비 자리는 영웅 옆으로): 화면에서 영웅 바로 아래쪽에 서면 요괴 키 때문에 영웅이 가려짐 → 쉬는 동안 옆으로 빠지고, 가리는 자리에서는 공격 준비를 시작하지 않음. true = 아직 빠지는 중 */
function coversHero(m, tg) { const dx = Math.abs(m.x - tg.x), dy = m.y - tg.y; return dy > 0 && dy < m.r * 3.6 - 34 && dx < m.r * 0.85 + 14; }
function freeSide(m, tg) { const need = m.r * 2 + tg.r + 62, dx = m.x - tg.x; let sd = Math.abs(dx) > 2 ? Math.sign(dx) : m.cvx ? Math.sign(m.cvx) : 1; if (sd < 0 && tg.x - BL < need) sd = 1; else if (sd > 0 && BR - tg.x < need) sd = -1; return sd; }
function clearFront(m, tg, dt) { if (!tg || tg.kind !== "hero" || m.st === "wind" || m.st === "charge") return false; if (!coversHero(m, tg)) { unstickMob(m, tg, dt); return false; } const sd = freeSide(m, tg), x0 = m.x, v = Math.min(260, spdOf(m) * 2.2); m.x += sd * v * dt; m.flip = sd < 0; m._shuf = G.time + 0.1; collide(m); if (Math.abs(m.x - x0) < v * 0.15 * dt) { unstickMob(m, tg, dt); return false; } return true; }
/* 돌진 요괴는 쉬는 동안 영웅 몸 한가운데가 아니라 좌우 가까운 옆자리로 걸어가 멈춤 */
function chargerRest(m, tg, spd, dt) { if (tg.kind !== "hero") { moveToward(m, tg.x, tg.y, spd, dt); return; } const sd = freeSide(m, tg), sx = tg.x + sd * (m.r + tg.r + 62), sy = tg.y; if (Math.hypot(sx - m.x, sy - m.y) > 10) moveToward(m, sx, sy, spd, dt); m.flip = tg.x < m.x; }
/* 12-27 GPT 결정: 궁수가 석상에 대고 계속 쏘던 것 → 쏠 길이 소품에 막히면 쏘지 않고 옆으로 비켜 트인 자리를 찾음. 2.5초 넘게 못 찾으면 돌아서 다가옴. 피해·간격 그대로. 끄기 __noLos */
function shotBlocked(x, y, tg) { const dx = tg.x - x, dy = tg.y - y, L = dx * dx + dy * dy || 1; return G.cur.obs.some((o) => { const t = clamp(((o.x - x) * dx + (o.y - y) * dy) / L, 0, 1); return Math.hypot(x + dx * t - o.x, y + dy * t - o.y) < o.r + 6; }); }
function seekShot(m, tg, spd, dt) { if (window.__noLos || !shotBlocked(m.x, m.y, tg)) { m._blk = 0; m._bsd = 0; return false; }
  const a = angTo(m, tg); m._blk = (m._blk || 0) + dt;
  if (!m._bsd) { m._bsd = Math.random() < 0.5 ? 1 : -1; out: for (const s of [50, 100, 160, 230]) for (const sd of [m._bsd, -m._bsd]) { const x = m.x + Math.cos(a + sd * 1.57) * s, y = m.y + Math.sin(a + sd * 1.57) * s; if (x > BL + m.r && x < BR - m.r && y > BT + m.r && y < BB - m.r && !shotBlocked(x, y, tg)) { m._bsd = sd; break out; } } }
  const b = a + m._bsd * (m._blk < 2.5 ? 1.57 : 0.8), x0 = m.x, y0 = m.y; moveToward(m, m.x + Math.cos(b) * 80, m.y + Math.sin(b) * 80, spd, dt);
  if (Math.hypot(m.x - x0, m.y - y0) < spd * dt * 0.3) { m._bst = (m._bst || 0) + dt; if (m._bst > 0.25) { m._bsd = -m._bsd; m._bst = 0; } } else m._bst = 0; return true; }
function updateMob(m, dt) {
  if (m.dummy) return;
  if (!m._mv && m.alive && m.kind === "mob" && m.st !== "charge" && !window.__noSepIdle) { sepMob(m, 0.5); collide(m); } m._mv = false;
  const tg = mobTarget(m); m.t -= dt; m.ph += dt;
  if (m.holdT > 0) { m.holdT -= dt; const hit = m.hp < m.maxHp || (G.dmgBy && Object.values(G.dmgBy).some((v) => v > 0)); if (hit) m.holdT = Math.min(m.holdT, 1.2); if (m.holdT > 0) return; m.t = Math.max(m.t, 0.8); }
  const spd = spdOf(m);
  if (!tg) { if (m.t <= 0) { m.wx = rnd(BL + 50, BR - 50); m.wy = rnd(BT + 50, BB - 50); m.t = 2; } if (m.wx) moveToward(m, m.wx, m.wy, spd * 0.4, dt); return; }
  const d = dist(m, tg), ai = m.def.ai;
  if (m.st === "wind") { if (m.t <= 0) m.st = "idle", m.t = rnd(0.5, 0.9); return; }
  if (m.st === "charge") { chargeMove(m, dt); for (const f of foesOf(1)) if (!m.chit && dist(f, m) < f.r + m.r) { m.chit = true; damage(f, m.dmg * 1.3, m); } if (m.t <= 0) { m.st = "idle"; m.t = 1.2; chargeOut(m); } return; }
  if (clearFront(m, tg, dt)) return;
  if (ai === "chase" || ai === "weave") {
    const reach = m.r + tg.r + 26;
    if (d > reach) { let tx = tg.x, ty = tg.y; if (ai === "weave") { const a = angTo(m, tg) + Math.sin(m.ph * 4) * 0.9; tx = m.x + Math.cos(a) * 100; ty = m.y + Math.sin(a) * 100; } moveToward(m, tx, ty, spd, dt); }
    else if (m.t <= 0) meleeWind(m, tg, ai === "weave" && !m.elite ? 0.32 : 0.45); /* 12-27 GPT: 정예 피박쥐·종이 귀신은 빨라서 0.32초 예고로는 71%만 피함 → 0.45 */
  } else if (ai === "ranged") {
    if (seekShot(m, tg, spd, dt)) return;
    if (d > 460) moveToward(m, tg.x, tg.y, spd, dt); else if (d < 260) { const a = angTo(tg, m); moveToward(m, m.x + Math.cos(a) * 60, m.y + Math.sin(a) * 60, spd, dt); }
    if (m.t <= 0) { m.st = "wind"; m.t = 0.35; m.flash = 0.35; const a = angTo(m, tg); m.face = a; if (Math.abs(Math.cos(a)) > 0.2) m.flip = Math.cos(a) < 0; /* 12-20 공격 준비 때 대상 쪽을 봄 — 없으면 공격 띠가 앞모습(영웅이 위에 있어도 얼굴) */ schedule(0.35, () => { if (!m.alive || m.stunT > 0) return; const n = m.elite ? 3 : 1; for (let i = 0; i < n; i++) eShot(m, a + (i - (n - 1) / 2) * 0.22, m.def.shot.spd, m.dmg); }); m.t = m.def.shot.cd * rnd(0.85, 1.2) + 0.35; }
  } else if (ai === "charger") {
    if (m.t <= 0 && d < 650) {
      const a = angTo(m, tg); m.st = "wind"; m.t = 0.75; m.face = a; if (Math.abs(Math.cos(a)) > 0.2) m.flip = Math.cos(a) < 0; /* 12-20 공격 준비 때 대상 쪽을 봄 — 없으면 공격 띠가 앞모습(영웅이 위에 있어도 얼굴) */
      G.tele.push({ shape: "line", x: m.x, y: m.y, a, len: 480, w: m.r * 2, t: 0, max: 0.75, team: 1, src: m, dmg: 0, follow: m });
      schedule(0.75, () => { if (!m.alive || m.stunT > 0) return; m.st = "charge"; m.t = 0.42; m.cvx = Math.cos(a) * 1150; m.cvy = Math.sin(a) * 1150; m.chit = false; });
      m.t = 0.75;
    } else chargerRest(m, tg, spd, dt);
  } else if (ai === "caster") {
    if (d > 520) moveToward(m, tg.x, tg.y, spd, dt); else if (d < 300) { const a = angTo(tg, m); moveToward(m, m.x + Math.cos(a) * 60, m.y + Math.sin(a) * 60, spd, dt); }
    if (m.t <= 0) { m.flash = 0.9; const n = m.elite ? 3 : 1; for (let i = 0; i < n; i++) { const p = clampPt({ x: tg.x + (i ? rnd(-120, 120) : 0), y: tg.y + (i ? rnd(-120, 120) : 0) }); G.tele.push({ shape: "circle", x: p.x, y: p.y, r: 95, t: 0, max: 1.0, team: 1, src: m, dmg: m.dmg * 1.2 }); } m.t = rnd(2.6, 3.4); }
  } else if (ai === "blinker") {
    if (m.t <= 0) {
      if (d > 140) { const a = Math.random() * 6.28; G.fx.push({ k: "puff", x: m.x, y: m.y, t: 0, max: 0.35, col: "#c86a3a" }); m.x = tg.x + Math.cos(a) * 110; m.y = tg.y + Math.sin(a) * 110; collide(m); G.fx.push({ k: "puff", x: m.x, y: m.y, t: 0, max: 0.35, col: "#c86a3a" }); m.st = "wind"; m.t = 0.2; schedule(0.2, () => m.alive && meleeWind(m, tg, 0.4)); }
      else meleeWind(m, tg, 0.4);
    } else if (d > m.r + tg.r + 20) moveToward(m, tg.x, tg.y, spd * 0.6, dt);
  }
}
function meleeWind(m, tg, wind) {
  const a = angTo(m, tg), R = m.r + 70; m.face = a; if (Math.abs(Math.cos(a)) > 0.2) m.flip = Math.cos(a) < 0; /* 12-20 공격 준비 때 대상 쪽을 봄 — 없으면 공격 띠가 앞모습(영웅이 위에 있어도 얼굴) */
  G.tele.push({ shape: "arc", x: m.x, y: m.y, a, r: R, w: 1.6, t: 0, max: wind, team: 1, src: m, dmg: m.dmg, follow: m });
  m.st = "wind"; m.t = wind;
  schedule(wind, () => { if (m.alive) m.t = rnd(0.7, 1.1); });
}
// 우두머리마다 컨셉 색·전용 그림 (사용자 요청 11-11)
const BCOL = { b_boss: "#c86a3a", b_boss2: "#ff7a3d", b_boss3: "#9fe8ff", b_boss4: "#8fdc5a", b_boss5: "#6fb8ff", b_boss6: "#d9b27a" };
const SPIN_SHOT = { b_boss4: 1, b_boss6: 1 };
function bfx(b, name) { const k = "cvfx_bfx_" + (b.fx || b.img) + "_" + name; return IMG[k] && IMG[k].naturalWidth ? k : null; }
function eShot(m, a, spd, dmg, o = {}) { const pr = { home: o.home || 0, bimg: m.kind === "boss" && IMG["cvfx_bp_" + (m.fx || m.img)] ? "cvfx_bp_" + (m.fx || m.img) : null, spin: m.kind === "boss" && SPIN_SHOT[m.fx || m.img] ? 1 : 0, fromBoss: m.kind === "boss", x: m.x, y: m.y - m.r * 0.4, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, r: o.r || 10, team: 1, src: m, d: dmg, life: o.life || 3, pierce: 0, hit: new Set(), col: o.col || "#ff4d5a", shape: "orb", slow: o.slow || 0, ang: a }; G.projs.push(pr); return pr; }

// ---------- 우두머리 패턴 ----------
function updateBoss(b, dt) {
  if (!b.imgFix && b.img !== b.type && ASSETS.meta && ASSETS.meta[b.type]) b.img = b.type; // 층 그림 묶음이 뒤늦게 와도 전용 그림으로 (11-15)
  const tg = mobTarget(b) || heroesOf(0).find((h) => h.alive); b.tg = tg; if (!tg) return;
  const ph2 = b.hp < b.maxHp * 0.5, sp = ph2 ? 1.35 : 1;
  if (ph2 && !b.ph2) { b.ph2 = true; G.banner = { text: "분노!", sub: b.name + "의 공격이 빨라집니다", t: 1.6, boss: true }; G.shake = 12;
    G.slowT = Math.max(G.slowT || 0, 0.7); b.flash = 0.6; sfx("boom"); G.fx.push({ k: "ring", x: b.x, y: b.y, r: 520, t: 0, max: 0.9, col: "#ff3b30" }, { k: "ring", x: b.x, y: b.y, r: 260, t: 0, max: 0.6, col: "#ffb547" }); // 11-18 분노 전환 연출: 순간 느려짐·충격파·굉음
    for (let i = 0; i < 24; i++) spark(b.x + rnd(-60, 60), b.y - b.r + rnd(-40, 40), i % 2 ? "#ff6a4d" : "#ffd27a", 8); }
  if (b.gateGo) { b.gateGo = false; if (b.st === "move") b.t = Math.min(b.t, 0.3); b.flash = 0.5; G.shake = Math.max(G.shake, 7); sfx("boom"); G.fx.push({ k: "ring", x: b.x, y: b.y, r: 300, t: 0, max: 0.6, col: "#e8d6b0" }); }
  b.t -= dt * sp;
  if (b.castT > 0) b.castT -= dt; if (b.atkT > 0) b.atkT -= dt; if (b.guardT > 0) { b.guardT -= dt; if (b.guardT <= 0) { G.banner = { text: "반격!", sub: b.name + "의 돌 껍질이 깨집니다", t: 1.2, boss: true }; } }
  if (b.st === "charge" && b.trailOn) { b.trailT = (b.trailT || 0) - dt; if (b.trailT <= 0) { b.trailT = 0.07; G.zones.push({ x: b.x, y: b.y, r: 62, dur: 3.2, t: 0, dps: b.dmg * 0.9, slow: 0, guard: 0, execute: 0, team: 1, src: b, follow: null, col: BCOL.b_boss2, tick: 0.2, vk: bfx(b, "magma") }); } }  if (b.st === "move") {
    const d = dist(b, tg), S = b.def.style;
    if (S === "ranged") {
      if (d < 330) moveToward(b, b.x - (tg.x - b.x), b.y - (tg.y - b.y), spdOf(b) * 0.9, dt);
      else if (d > 580) moveToward(b, tg.x, tg.y, spdOf(b), dt);
      else { b.orb = (b.orb || 1); const a = angTo(tg, b) + 0.6 * b.orb; moveToward(b, tg.x + Math.cos(a) * d, tg.y + Math.sin(a) * d, spdOf(b) * 0.6, dt); if (Math.random() < dt * 0.3) b.orb *= -1; }
      b.flip = tg.x < b.x;
    } else if (d > b.r + 90) moveToward(b, tg.x, tg.y, spdOf(b) * (S === "melee" ? 1.2 : 1), dt);
    else { b.flip = tg.x < b.x; if (d < b.r + 30) moveToward(b, b.x - (tg.x - b.x), b.y - (tg.y - b.y), spdOf(b) * 0.5, dt); }
    if (b.t <= 0) {
      let p; const D = b.def;
      if (S === "melee" && d > 460 && D.far) p = pick(D.far); else if (S === "ranged" && d < 250 && D.near) p = pick(D.near); else p = D.pats[b.pi++ % D.pats.length];
      b.st = "busy"; b.t = bossPattern(b, p, ph2);
    }
  } else if (b.st === "busy") { if (b.t <= 0) { b.st = "move"; b.gateDrT = 0; b.t = ph2 ? 0.9 : 1.5; b.trailOn = false; } }
  else if (b.st === "charge") { chargeMove(b, dt); if (!b.chit && dist(b, tg) < b.r + tg.r) { b.chit = true; damage(tg, b.dmg * 1.4, b); } b.ct -= dt; if (b.ct <= 0) { b.st = "busy"; chargeOut(b); } }
}
function bossPattern(b, p, ph2) {
  const tg = b.tg || G.p, D = b.dmg, mul = diffMul();
  const T = (o) => G.tele.push(Object.assign({ t: 0, team: 1, src: b, bcol: BCOL[b.fx || b.img], tk: "cvfx_btel_" + (b.fx || b.img) }, o));
  const rainOf = (name, n, r, base, step, mulD) => { b.castT = 0.9; const vk = bfx(b, name); for (let i = 0; i < n; i++) { const p0 = i === 0 ? { x: tg.x, y: tg.y } : { x: rnd(BL + 80, BR - 80), y: rnd(BT + 80, BB - 80) }; T({ shape: "circle", x: p0.x, y: p0.y, r, max: base + i * step, dmg: D * mulD, vk }); } return base + n * step + 0.4; };
  /* 12-27 GPT 결정: 바로 옆에서 예고 없이 터지던 탄 3종(불길 부채·얼음창·혼불 소용돌이) → 쏘기 전 0.7초 붉은 원(피해 없음). 3연타·저격은 예고를 늘림. 측정 dodgetest.js */
  const warn = () => T({ shape: "circle", x: b.x, y: b.y, r: 210, max: 0.7, dmg: 0, follow: b });
  switch (p) {
    // ---- 그림자 도깨비 왕: 방망이 내려치기 · 도깨비불 · 그림자 분신 돌진 · 졸개 부르기
    case "club": { const a = angTo(b, tg); b.atkT = 1.0; T({ shape: "arc", x: b.x, y: b.y, a, r: 300, w: 1.9, max: 0.8, dmg: D * 1.5, vk: bfx(b, "club"), follow: b, followT: 0.3 }); schedule(0.85, () => { if (!b.alive) return; G.shake = Math.max(G.shake, 10); }); return 1.6; }
    case "foxfire": { b.castT = 1.3; warn(); const n = ph2 ? 8 : 6; for (let i = 0; i < n; i++) schedule(0.7 + i * 0.12, () => { if (!b.alive) return; eShot(b, (i / n) * 6.28, 190, D * 0.7, { r: 16, home: 2.2, life: 4.5 }); }); return 2.1; }
    case "clones": { b.castT = 0.7; const n = ph2 ? 4 : 3, vk = bfx(b, "clones"); for (let i = 0; i < n; i++) { const a0 = Math.random() * 6.28, s0 = clampPt({ x: tg.x + Math.cos(a0) * 420, y: tg.y + Math.sin(a0) * 420 }), a = Math.atan2(tg.y - s0.y, tg.x - s0.x); T({ shape: "line", x: s0.x, y: s0.y, a, len: 840, w: 90, max: 0.9 + i * 0.25, dmg: D * 1.2, vk }); } return 1.9; }
    // [근거리] 그림자 도깨비 왕 — 방망이 3연타(때마다 다시 겨누고 한 걸음), 뚝딱(제자리 내려치기 + 졸개 둘)
    case "combo": { const n = ph2 ? 4 : 3; for (let i = 0; i < n; i++) schedule(i * 0.75, () => { if (!b.alive) return; const a = angTo(b, tg); b.atkT = 0.7; b.x += Math.cos(a) * 60; b.y += Math.sin(a) * 60; collide(b); T({ shape: "arc", x: b.x, y: b.y, a, r: 240, w: 1.6, max: 0.6, dmg: D * 1.0, vk: bfx(b, "club") }); }); return n * 0.75 + 0.6; }
    case "ddukddak": { b.atkT = 1.0; T({ shape: "circle", x: b.x, y: b.y, r: 270, max: 0.9, dmg: D * 1.4, vk: bfx(b, "club"), follow: b, followT: 0.2 }); schedule(1.0, () => { if (!b.alive) return; G.shake = Math.max(G.shake, 12); const pool = theme().enemies; for (let i = 0; i < 2; i++) { const m = spawnMob(pick(pool), diffMul(), false); m.x = b.x + rnd(-120, 120); m.y = b.y + rnd(-60, 100); collide(m); m.exp = 1; } }); return 1.8; }
    // [근거리] 늪 두꺼비 왕 — 연속 뛰기(3번 따라 뜀), 독 토하기(바닥에 독 웅덩이)
    case "hops": { const n = ph2 ? 4 : 3; for (let i = 0; i < n; i++) schedule(i * 0.75, () => { if (!b.alive) return; const p0 = clampPt({ x: tg.x, y: tg.y }); b.atkT = 0.7; T({ shape: "circle", x: p0.x, y: p0.y, r: 140, max: 0.6, dmg: D * 1.2, vk: bfx(b, "leap") }); schedule(0.6, () => { if (!b.alive) return; b.x = p0.x; b.y = p0.y; collide(b); G.shake = Math.max(G.shake, 8); }); }); return n * 0.75 + 0.6; }
    case "spit": { /* 12-27 GPT: 독 웅덩이끼리 240 넘게 벌림 — 35초당 피격 19.6→13.1(24판) */ b.castT = 0.8; const n = ph2 ? 6 : 4, vk = bfx(b, "pool"); const ps = []; for (let i = 0; i < n; i++) { let p0 = clampPt({ x: tg.x + (i ? rnd(-220, 220) : 0), y: tg.y + (i ? rnd(-160, 160) : 0) }); if (i) { const near = (q) => Math.min(...ps.map((o) => Math.hypot(o.x - q.x, o.y - q.y)), ...G.zones.filter((z) => z.src === b).map((z) => Math.hypot(z.x - q.x, z.y - q.y)), 9999); for (let k = 0, best = near(p0); k < 24 && best < 240; k++) { const q = clampPt({ x: tg.x + rnd(-330, 330), y: tg.y + rnd(-240, 240) }), d = near(q); if (d > best) { best = d; p0 = q; } } } ps.push(p0); T({ shape: "circle", x: p0.x, y: p0.y, r: 95, max: 0.8 + i * 0.12, dmg: D * 0.8, vk }); schedule(0.85 + i * 0.12, () => { if (!G) return; G.zones.push({ x: p0.x, y: p0.y, r: 95, dur: 4.5, t: 0, dps: D * 0.7, slow: 0.35, guard: 0, execute: 0, team: 1, src: b, follow: null, col: BCOL.b_boss4, tick: 0.2, vk }); }); } return 1.6; }
    // [근거리] 돌 수문장 — 방어 자세(2.5초 동안 받는 피해 -80%) 뒤 큰 땅울림 반격
    case "guard": { b.guardT = 2.5; b.castT = 2.5; G.banner = { text: "돌 껍질", sub: "공격이 잘 안 들어갑니다. 반격을 피하세요!", t: 1.4, boss: true }; schedule(2.5, () => { if (!b.alive) return; b.atkT = 1.0; for (let i = 0; i < 4; i++) T({ shape: "ring", x: b.x, y: b.y, r: 160 + i * 140, w: 80, max: 0.7 + i * 0.3, dmg: D * 1.4, vk: bfx(b, "quake") }); }); return 4.3; }
    // [원거리] 불꽃 도깨비 왕 — 불벽(방을 가로지르는 불줄기가 차례로)
    case "firewall": { b.castT = 1.0; const n = ph2 ? 4 : 3, vert = Math.random() < 0.5, vk = bfx(b, "eruption"); for (let i = 0; i < n; i++) { const f = (i + 0.5) / n; if (vert) T({ shape: "line", x: BL + (BR - BL) * f, y: BT, a: Math.PI / 2, len: BB - BT, w: 110, max: 0.9 + i * 0.35, dmg: D * 1.2, vk }); else T({ shape: "line", x: BL, y: BT + (BB - BT) * f, a: 0, len: BR - BL, w: 100, max: 0.9 + i * 0.35, dmg: D * 1.2, vk }); } return 1.2 + n * 0.35; }
    // [원거리] 서리 도깨비 왕 — 저격(조준선 뒤 빠른 얼음창 3발), 얼음 감옥(둘레가 먼저, 가운데가 나중에)
    case "snipe": { const n = ph2 ? 4 : 3; b.castT = n * 0.85; for (let i = 0; i < n; i++) schedule(i * 0.85, () => { if (!b.alive) return; const a = angTo(b, tg); T({ shape: "line", x: b.x, y: b.y - b.r * 0.4 + 10, a, len: 1200, w: 54, max: 0.7, dmg: 0 }); /* 조준선 = 실제로 맞는 길(탄은 몸 높이에서 나가 발밑 선보다 위로 지나감, 탄 굵기까지) */ schedule(0.7, () => { if (!b.alive) return; eShot(b, a, 950, D * 1.2, { r: 16, slow: 0.4 }); }); }); return n * 0.85 + 0.6; }
    case "icecage": { b.castT = 1.0; const c = { x: tg.x, y: tg.y }, vk = bfx(b, "frostnova"); T({ shape: "ring", x: c.x, y: c.y, r: 230, w: 70, max: 0.9, dmg: D * 1.2, vk }); T({ shape: "circle", x: c.x, y: c.y, r: 150, max: 1.5, dmg: D * 1.5, vk }); return 1.9; }
    // [원거리] 저승사자 — 혼 사냥(느리게 따라오는 혼불 여러 개)
    case "soulhunt": { b.castT = 1.0; const n = ph2 ? 7 : 5; for (let i = 0; i < n; i++) schedule(0.2 + i * 0.15, () => { if (!b.alive) return; const a0 = angTo(b, tg), pr = eShot(b, a0 + (i - (n - 1) / 2) * 0.5, 170, D * 0.75, { r: 17, home: 2.6, life: 5 }); pr.x -= Math.cos(a0) * 60; pr.y -= Math.sin(a0) * 60; /* 12-27 GPT 승인: 혼불이 등 뒤 60px 에서 나와 바로 옆에서도 보고 피함(후반 87→100%) */ }); return 1.6; }
    // ---- 불꽃 도깨비 왕: 운석 · 불길 부채 · 용암 돌진 · 용암 분출
    case "meteor": return rainOf("meteor", ph2 ? 10 : 7, 115, 1.0, 0.15, 1.3);
    case "flamewave": { const w = ph2 ? 4 : 3; b.castT = 0.9 + w * 0.9; for (let k = 0; k < w; k++) schedule(k * 0.9, () => { if (!b.alive) return; const a = angTo(b, tg) + (k % 2 ? 0.065 : 0); T({ shape: "arc", x: b.x - Math.cos(a) * 100, y: b.y - b.r * 0.4 + 10 - Math.sin(a) * 100, a, r: 660, w: 0.82, max: 0.9, dmg: 0 }); schedule(0.9, () => { if (!b.alive) return; for (let i = -3; i <= 3; i++) eShot(b, a + i * 0.13, 360, D * 0.6, { r: 14 }); }); }); return 1.2 + w * 0.9; } /* 부채꼴 예고 = 실제로 맞는 범위(탄 굵기만큼 꼭짓점을 뒤로) */
    case "magma": { b.trailOn = true; const n = ph2 ? 3 : 2; let tt = 0;
      for (let i = 0; i < n; i++) { schedule(tt, () => { if (!b.alive) return; const a = angTo(b, tg); b.atkT = 1.2; T({ shape: "line", x: b.x, y: b.y, a, len: 900, w: b.r * 1.8, max: 0.7, dmg: 0, follow: b }); schedule(0.7, () => { if (!b.alive || b.stunT > 0) return; b.st = "charge"; b.ct = 0.55; b.cvx = Math.cos(a) * 1500; b.cvy = Math.sin(a) * 1500; b.chit = false; }); }); tt += 1.45; }
      return tt + 0.3; }
    case "eruption": { b.castT = 1.0; const vk = bfx(b, "eruption"); for (let ring = 0; ring < 3; ring++) { const n = 6 + ring * 4, R = 150 + ring * 150; for (let i = 0; i < n; i++) { const a = (i / n) * 6.28 + ring * 0.3, p0 = clampPt({ x: b.x + Math.cos(a) * R, y: b.y + Math.sin(a) * R * 0.75 }); T({ shape: "circle", x: p0.x, y: p0.y, r: 70, max: 0.8 + ring * 0.35, dmg: D * 1.1, vk }); } } return 2.0; }
    // ---- 서리 도깨비 왕: 얼음창 십자 · 서리 폭발 · 빙하 가시 · 눈보라
    case "icespear": for (let w = 0; w < (ph2 ? 3 : 2); w++) schedule(w * 0.6, () => { if (!b.alive) return; for (let k = 0; k < 4; k++) T({ shape: "line", x: b.x, y: b.y - b.r * 0.4 + 10, a: (w % 2 ? Math.PI / 4 : 0) + k * Math.PI / 2, len: 800, w: 46, max: 0.7, dmg: 0, follow: null }); }); p = "cross"; break; /* 네 갈래 예고 = 얼음창이 지나는 길 */
    case "frostnova": { b.castT = 1.15; T({ shape: "circle", x: b.x, y: b.y, r: 300, max: 1.15, dmg: D * 1.3, vk: bfx(b, "frostnova"), follow: b }); schedule(1.15, () => { if (!b.alive) return; for (let i = 0; i < 16; i++) eShot(b, (i / 16) * 6.28, 280, D * 0.5, { r: 12, slow: 0.4 }); }); return 1.95; /* 12-27 GPT 승인: 바로 옆에서 못 피하던 것(회피 83~87%) → 예고 1.0→1.15초(100%) */ }
    case "glacier": { b.atkT = 1.0; const n = ph2 ? 3 : 2, vk = bfx(b, "glacier"); for (let i = 0; i < n; i++) schedule(i * 0.5, () => { if (!b.alive) return; const a = angTo(b, tg) + (i ? rnd(-0.3, 0.3) : 0); T({ shape: "line", x: b.x, y: b.y, a, len: 1000, w: 80, max: 0.8, dmg: D * 1.4, vk }); }); return n * 0.5 + 1.0; }
    case "blizzard": return rainOf("blizzard", ph2 ? 20 : 14, 72, 0.9, 0.08, 0.9);
    // ---- 늪 두꺼비 왕: 내려찍기 · 혀 채찍(끌어당김) · 독 방울(독 웅덩이) · 졸개
    case "tongue": { b.atkT = 0.8; const a = angTo(b, tg); T({ shape: "line", x: b.x, y: b.y, a, len: 650, w: 60, max: 0.65, dmg: D * 1.3, vk: bfx(b, "tongue") }); schedule(0.7, () => { if (!b.alive) return; for (const h of heroesOf(0)) if (h.alive && segDist(h.x, h.y, b.x, b.y, b.x + Math.cos(a) * 650, b.y + Math.sin(a) * 650) < 60 + h.r) { h.x += (b.x - h.x) * 0.45; h.y += (b.y - h.y) * 0.45; collide(h); } }); return 1.3; }
    case "bubbles": { b.castT = 0.9; const n = ph2 ? 10 : 7, vk = bfx(b, "pool"); for (let i = 0; i < n; i++) schedule(0.2 + i * 0.1, () => { if (!b.alive) return; const pr = eShot(b, angTo(b, tg) + rnd(-0.9, 0.9), rnd(140, 220), D * 0.6, { r: 18, life: 2.6 }); schedule(2.5, () => { if (!G) return; G.zones.push({ x: pr.x, y: pr.y, r: 70, dur: 4, t: 0, dps: D * 0.7, slow: 0.3, guard: 0, execute: 0, team: 1, src: b, follow: null, col: BCOL.b_boss4, tick: 0.2, vk }); }); }); return 1.6; }
    // ---- 저승사자: 낫 휘두르기 · 혼 사슬 · 순간이동 · 혼불 소용돌이 · 심판 낙인
    case "scythe": { b.atkT = 1.0; const a = angTo(b, tg), vk = bfx(b, "scythe"); T({ shape: "arc", x: b.x, y: b.y, a, r: 340, w: 3.0, max: 0.85, dmg: D * 1.5, vk, follow: b }); if (ph2) schedule(1.0, () => { if (!b.alive) return; const a2 = angTo(b, tg); T({ shape: "arc", x: b.x, y: b.y, a: a2, r: 340, w: 3.0, max: 0.7, dmg: D * 1.5, vk, follow: b }); }); return ph2 ? 2.0 : 1.4; }
    case "chains": { b.castT = 1.0; const n = ph2 ? 4 : 3, vk = bfx(b, "chains"); for (let i = 0; i < n; i++) { const sd = i % 4, p0 = sd === 0 ? { x: BL, y: tg.y + rnd(-60, 60) } : sd === 1 ? { x: BR, y: tg.y + rnd(-60, 60) } : sd === 2 ? { x: tg.x + rnd(-60, 60), y: BT } : { x: tg.x + rnd(-60, 60), y: BB }; T({ shape: "line", x: p0.x, y: p0.y, a: Math.atan2(tg.y - p0.y, tg.x - p0.x), len: 1600, w: 56, max: 1.0 + i * 0.2, dmg: D * 1.2, vk }); } return 1.9; }
    case "soulspiral": warn(); p = "spiral"; b.castT = 1.9; break;
    case "judgment": { b.castT = 1.1; const vk = bfx(b, "judgment"); for (const h of heroesOf(0)) if (h.alive) T({ shape: "circle", x: h.x, y: h.y, r: 150, max: 1.5, dmg: D * 1.8, vk, follow: h, followT: 0.8 }); return 2.0; }
    // ---- 돌 수문장: 땅울림 · 바위 낙하 · 균열 · 망치 내려치기
    case "rockfall": return rainOf("rockfall", ph2 ? 12 : 8, 105, 1.0, 0.12, 1.2);
    case "fissure": { b.atkT = 1.0; T({ shape: "line", x: b.x, y: b.y, a: angTo(b, tg), len: 1100, w: 100, max: 0.9, dmg: D * 1.6, vk: bfx(b, "fissure") }); G.shake = Math.max(G.shake, 6); return 1.6; }
  }
  switch (p) {
    case "ring": { const waves = ph2 ? 3 : 2; for (let w = 0; w < waves; w++) schedule(0.5 + w * 0.5, () => { if (!b.alive) return; const n = ph2 ? 22 : 16, off = w * 0.15; for (let i = 0; i < n; i++) eShot(b, off + (i / n) * 6.28, 300, D * 0.7, { r: 12 }); }); b.flash = 0.5; return 0.6 + waves * 0.5; }
    case "spiral": { const n = ph2 ? 40 : 28; for (let i = 0; i < n; i++) schedule(0.7 + i * 0.07, () => { if (!b.alive) return; const a = i * 0.45; eShot(b, a, 320, D * 0.6, { r: 11, col: "#dbafc1" }); eShot(b, a + Math.PI, 320, D * 0.6, { r: 11, col: "#dbafc1" }); }); return n * 0.07 + 1.1; }
    case "cross": { for (let w = 0; w < (ph2 ? 3 : 2); w++) schedule(0.7 + w * 0.6, () => { if (!b.alive) return; const off = w % 2 ? Math.PI / 4 : 0; for (let k = 0; k < 4; k++) for (let j = 0; j < 5; j++) eShot(b, off + k * Math.PI / 2, 260 + j * 60, D * 0.65, { r: 12, col: "#9fe8ff", slow: 0.3 }); }); return 2.1; }
    case "slam": { const n = ph2 ? 4 : 3; for (let i = 0; i < n; i++) schedule(i * 0.45, () => { if (!b.alive) return; const p0 = clampPt({ x: tg.x, y: tg.y }); T({ shape: "circle", x: p0.x, y: p0.y, r: 130, max: 0.85, dmg: D * 1.3, vk: bfx(b, "slam") }); }); b.atkT = n * 0.45; return n * 0.45 + 0.9; }
    case "rain": { const n = ph2 ? 12 : 8; for (let i = 0; i < n; i++) { const p0 = i === 0 ? { x: tg.x, y: tg.y } : { x: rnd(BL + 80, BR - 80), y: rnd(BT + 80, BB - 80) }; T({ shape: "circle", x: p0.x, y: p0.y, r: 100, max: 1.1 + i * 0.06, dmg: D * 1.1 }); } return 1.6; }
    case "charge": {
      const n = ph2 ? 3 : 2; let tt = 0;
      for (let i = 0; i < n; i++) { schedule(tt, () => { if (!b.alive) return; const a = angTo(b, tg); T({ shape: "line", x: b.x, y: b.y, a, len: 900, w: b.r * 1.8, max: 0.7, dmg: 0, follow: b }); schedule(0.7, () => { if (!b.alive || b.stunT > 0) return; b.st = "charge"; b.ct = 0.55; b.cvx = Math.cos(a) * 1500; b.cvy = Math.sin(a) * 1500; b.chit = false; }); }); tt += 1.45; }
      return tt + 0.3;
    }
    case "blink": { b.flash = 0.6; schedule(0.5, () => { if (!b.alive) return; G.fx.push({ k: "puff", x: b.x, y: b.y, t: 0, max: 0.4, col: "#c86a3a" }); const a = Math.random() * 6.28; const p0 = clampPt({ x: tg.x + Math.cos(a) * 160, y: tg.y + Math.sin(a) * 160 }); b.x = p0.x; b.y = p0.y; collide(b); T({ shape: "circle", x: b.x, y: b.y, r: 210, max: 0.8, dmg: D * 1.4 }); }); return 1.5; }
    case "summon": { b.castT = 0.8; const sk = bfx(b, "summon"); if (sk) G.fx.push({ k: "sig", key: sk, x: b.x, y: b.y + 20, r: 220, t: 0, max: 0.9 }); const pool = theme().enemies; for (let i = 0; i < (ph2 ? 4 : 3); i++) { const m = spawnMob(pick(pool), mul, false); m.x = b.x + rnd(-150, 150); m.y = b.y + rnd(-80, 120); collide(m); m.exp = 1; } G.fx.push({ k: "ring", x: b.x, y: b.y, r: 200, t: 0, max: 0.5, col: "#c86a3a" }); return 1.0; }
    case "leap": { const p0 = clampPt({ x: tg.x, y: tg.y }); b.atkT = 1.0; T({ shape: "circle", x: p0.x, y: p0.y, r: 190, max: 1.0, dmg: D * 1.6, vk: bfx(b, "leap") }); schedule(0.9, () => { if (!b.alive) return; b.x = p0.x; b.y = p0.y; collide(b); G.shake = 14; if (b.def.style === "melee") G.zones.push({ x: b.x, y: b.y, r: 120, dur: 3, t: 0, dps: D * 0.6, slow: 0.3, guard: 0, execute: 0, team: 1, src: b, follow: null, col: BCOL[b.img] || "#8fdc5a", tick: 0.2, vk: bfx(b, "pool") }); else for (let i = 0; i < 12; i++) eShot(b, (i / 12) * 6.28, 260, D * 0.5, { col: "#8fdc5a" }); }); return 1.6; }
    case "quake": { b.atkT = 0.9; for (let i = 0; i < 3; i++) T({ shape: "ring", x: b.x, y: b.y, r: 140 + i * 130, w: 70, max: 0.9 + i * 0.35, dmg: D * 1.2, vk: bfx(b, "quake") }); return 2.0; }
  }
  return 1;
}

// ---------- 소환수·펫 행동 ----------
function nearestFoe(u, range = 9999) { let best = null, bd = range; for (const f of foesOf(u.team)) { const d = dist(u, f); if (d < bd) { bd = d; best = f; } } return best; }
function updateSummon(s, dt) {
  s.life -= dt; if (s.life <= 0 || !s.owner.alive) { s.alive = false; G.fx.push({ k: "puff", x: s.x, y: s.y, t: 0, max: 0.4, col: "#d9c08a" }); return; }
  s.cd -= dt; s.ph += dt;
  const tg = nearestFoe(s, 900), S = s.s, boost = 1 + buffSum(s.owner, "summonBoost");
  if (!tg) { if (dist(s, s.owner) > 90) moveToward(s, s.owner.x + Math.cos(s.ph) * 60, s.owner.y + Math.sin(s.ph) * 60, S.spd, dt); return; }
  const d = dist(s, tg);
  if (d > S.range + tg.r) moveToward(s, tg.x, tg.y, S.spd, dt);
  else if (s.cd <= 0) {
    s.cd = S.cd; const dm = atkOf(s.owner) * S.d * boost;
    if (S.beam) { G.fx.push({ k: "beam", x: s.x, y: s.y - 20, a: angTo(s, tg), len: d + 40, w: 40, t: 0, max: 0.3, col: "#ffd84a" }); hit(s, tg, dm, {}); for (const f of foesOf(s.team)) if (f !== tg && segDist(f.x, f.y, s.x, s.y, tg.x, tg.y) < 30 + f.r) hit(s, f, dm * 0.6, {}); }
    else if (S.ranged) G.projs.push({ x: s.x, y: s.y - 20, vx: Math.cos(angTo(s, tg)) * 700, vy: Math.sin(angTo(s, tg)) * 700, r: 9, team: s.team, src: s, d: dm, life: 0.8, pierce: 0, hit: new Set(), col: "#d9c08a", shape: "orb", home: 3, ang: angTo(s, tg) });
    else { hit(s, tg, dm, {}); G.fx.push({ k: "slash", x: tg.x, y: tg.y - 10, r: 40, a: angTo(s, tg), w: 2, t: 0, max: 0.15, col: "#d9c08a" }); }
  }
}
function updatePet(p, dt) {
  const o = p.owner; p.cd -= dt; p.ph += dt;
  // 너무 붙지도 멀지도 않게: 주인 뒤쪽 약 95px (사용자 요청 11-11)
  const side = o.flip ? 1 : -1, P = p.P.pet, home = { x: o.x + side * 95 + Math.cos(p.ph) * 12, y: o.y - 18 + Math.sin(p.ph * 1.3) * 10 };
  const tg = nearestFoe(p, 600);
  if (P.kind === "melee" && tg) { if (dist(p, tg) > tg.r + 30) moveToward(p, tg.x, tg.y, 330, dt); else if (p.cd <= 0) { p.cd = P.t; hit(o, tg, atkOf(o) * P.d * p.lvMul, {}); G.fx.push({ k: "slash", x: tg.x, y: tg.y, r: 34, a: 0, w: 6, t: 0, max: 0.15, col: "#fff" }); } return; }
  if (dist(p, home) > 10) moveToward(p, home.x, home.y, Math.max(160, dist(p, home) * 3), dt);
  if (p.cd > 0) return;
  if (P.kind === "shoot" && tg) { p.cd = P.t; const a = angTo(p, tg); G.projs.push({ x: p.x, y: p.y, vx: Math.cos(a) * 750, vy: Math.sin(a) * 750, r: 8, team: 0, src: o, d: atkOf(o) * P.d * p.lvMul, life: 0.9, pierce: P.pierce ? 5 : 0, hit: new Set(), col: P.burn ? "#ff8a3d" : "#ffe08a", shape: "orb", home: P.home ? 3 : 0, burn: P.burn ? 3 : 0, ang: a, petShot: true }); }
  else if (P.kind === "slam" && tg && dist(o, tg) < 260) { p.cd = P.t; for (const f of foesOf(0)) if (dist(f, p) < 150 + f.r) hit(o, f, atkOf(o) * P.d * p.lvMul, P.stun ? { stun: P.stun } : {}); G.fx.push({ k: "ring", x: p.x, y: p.y, r: 150, t: 0, max: 0.3, col: "#ffcf5a" }); }
  else if (P.kind === "shield") { p.cd = P.t; o.shield = Math.max(o.shield, o.maxHp * P.v * p.lvMul); G.fx.push({ k: "aura", x: o.x, y: o.y, t: 0, max: 0.5, col: "#7fa6c8", u: o }); }
  else if (P.kind === "gold") { p.cd = P.t; if (roomLocked()) G.drops.push({ type: "gold", v: rint(2, 6), x: p.x, y: p.y + 20 }); }
  else if (P.kind === "heal") { p.cd = P.t; if (P.sh) o.shield = Math.max(o.shield, o.maxHp * P.sh * p.lvMul); /* 12-31 아기 기린: 글의 보호막이 안 생기던 것 */ if (o.hp < o.maxHp) { healUnit(o, o.maxHp * P.v * p.lvMul); G.fx.push({ k: "aura", x: o.x, y: o.y, t: 0, max: 0.5, col: "#9cc48a", u: o }); } }
  else if (P.kind === "freeze" && tg && dist(o, tg) < 300) { p.cd = P.t; for (const f of foesOf(0)) if (dist(f, p) < 200 + f.r) hit(o, f, atkOf(o) * P.d * p.lvMul, { stun: 1, slow: 0.4 }); G.fx.push({ k: "ring", x: p.x, y: p.y, r: 200, t: 0, max: 0.4, col: "#9fe8ff" }); }
  else if (P.kind === "chain" && tg) { p.cd = P.t; runFx(o, { t: "chain", n: P.n || 4, d: P.d * p.lvMul, range: 420, col: "#fff27a" }, 1, tg, {}); }
}

// ---------- 투사체·장판·예고 ----------
function updateProjs(dt) {
  for (const pr of G.projs) {
    pr.life -= dt;
    if (pr.home) { const tg = nearestFoe({ x: pr.x, y: pr.y, team: pr.team }, 500); if (tg) { const a = Math.atan2(tg.y - pr.y, tg.x - pr.x), sp = Math.hypot(pr.vx, pr.vy); let cur = Math.atan2(pr.vy, pr.vx); let df = a - cur; while (df > Math.PI) df -= 6.283; while (df < -Math.PI) df += 6.283; cur += clamp(df, -pr.home * dt, pr.home * dt); pr.vx = Math.cos(cur) * sp; pr.vy = Math.sin(cur) * sp; } }
    pr.x += pr.vx * dt; pr.y += pr.vy * dt; pr.ang = Math.atan2(pr.vy, pr.vx);
    if (pr.x < BL - 10 || pr.x > BR + 10 || pr.y < BT - 30 || pr.y > BB + 10 || G.cur.obs.some((o) => Math.hypot(o.x - pr.x, o.y - pr.y) < o.r)) { pr.life = 0; if (pr.explode) explode(pr); continue; }
    for (const f of foesOf(pr.team)) {
      if (pr.hit.has(f) || Math.hypot(f.x - pr.x, f.y - (pr.team === 1 ? pr.y + 10 : pr.y + 16)) > f.r + pr.r) continue;
      pr.hit.add(f);
      const vm = volMul(pr, f), pd = pr.d * vm;
      if (pr.team === 1 && f.kind === "hero") { damage(f, pd, pr.src); if (pr.slow) { f.slow = pr.slow; f.slowT = 1.2; } }
      else hit(pr.src, f, pd, { vm, tag: pr.tag, burn: pr.burn, slow: pr.slow, stun: pr.stun, knock: pr.knock, pull: pr.pull, drain: pr.drain, mark: pr.mark, slowDur: pr.slowDur, /* 12-30 넋화살: 글의 '받는 피해 +20% 표식'이 안 붙던 것 */ from: pr, basic: pr.basic, el: pr.el });
      if (pr.explode) { explode(pr); pr.life = 0; break; }
      if (pr.pierce-- <= 0) { pr.life = 0; break; }
    }
  }
  G.projs = G.projs.filter((p) => p.life > 0);
}
/* 12-26 GPT 결정: 갈래 기운으로 늘어난 투사체가 같은 적에게 겹쳐 맞으면 30%(우두머리 초당 피해 2.9배 → 근거리와 차이). 원래 투사체 수까지는 100%, 다른 적에게는 늘 100% */
function volMul(pr, f) { const v = pr.vol; if (!v) return 1; const c = v.h.get(f) || 0; v.h.set(f, c + 1); return c < v.n ? 1 : 0.3; }
function explode(pr) { for (const f of foesOf(pr.team)) if (Math.hypot(f.x - pr.x, f.y - pr.y) < pr.explode + f.r && !pr.hit.has(f)) hit(pr.src, f, pr.d * 0.7, { burn: pr.burn, tag: pr.tag }); if (pr.ivk) G.fx.push({ k: "sig", key: pr.ivk, x: pr.x, y: pr.y, r: pr.explode, t: 0, max: 0.6 }); else G.fx.push({ k: "ring", x: pr.x, y: pr.y, r: pr.explode, t: 0, max: 0.35, col: pr.col }); sfx("boom"); /* 12-12 테스트부: 먹 영웅 폭발(청운 화염 부적)이 옛 빛 → 그 기술 먹 그림 */ }
function updateZones(dt) {
  for (const z of G.zones) {
    z.t += dt; if (z.follow) { z.x = z.follow.x; z.y = z.follow.y; }
    z.tick -= dt;
    if (z.tick <= 0) { z.tick = 0.25;
      for (const f of foesOf(z.team)) if (Math.hypot(f.x - z.x, f.y - z.y) < z.r + f.r * 0.5) {
        if (z.execute && f.kind === "mob" && f.hp < f.maxHp * z.execute && Math.random() < EXEC_CHANCE) { damage(f, f.hp + 1, z.src, true, {}); continue; }
        hit(z.src, f, z.dps * 0.25, { dot: true, slow: z.slow, slowDur: 0.4, el: z.el, tag: z.tag });
        if (z.vuln) { f.mark = Math.max(f.markT > 0 ? f.mark || 0 : 0, z.vuln); f.markT = Math.max(f.markT || 0, 0.5); } /* 12-04 넓어지는 결계: 안의 요괴가 더 아파함 */
      }
    }
  }
  G.zones = G.zones.filter((z) => z.t < z.dur);
}
function updateTele(dt) {
  for (const t of G.tele) {
    t.t += dt; if (t.follow && t.t < (t.followT != null ? t.followT : t.max)) { t.x = t.follow.x; t.y = t.follow.y; }
    if (t.t >= t.max && !t.done) {
      t.done = true;
      const victims = foesOf(t.team).filter((f) => inShape(t, f));
      if (t.dmg > 0) for (const f of victims) { if (t.team === 1 && t.src.kind !== "hero") damage(f, t.dmg, t.src); else hit(t.src, f, t.dmg, { stun: t.stun, knock: 40, from: t, el: t.el }); }
      if (t.tfb && t.dmg > 0 && victims.length && t.src && t.src.alive) tfBolt(t.src, victims[0], t.dmg, t.tfb); /* 12-04 벼락 갈래 */
      if (t.shape === "circle" && t.vk) { G.fx.push({ k: "sig", key: t.vk, x: t.x, y: t.y, r: t.r * 1.15, t: 0, max: FX_INK.has(t.vk) ? 0.8 : 0.5 }); /* 12-12 테스트부: 먹 내리치기는 0.36초만 보여 안 보임 → 0.8초 */ if (t.r > 140) G.shake = Math.max(G.shake, 8); }
      else if (t.shape === "circle") { G.fx.push({ k: t.bolt ? "boltDown" : "ring", x: t.x, y: t.y, r: t.r, t: 0, max: 0.35, col: t.friendly ? t.col || "#ffd27a" : "#ff5a4d", cid: t.friendly && t.src && t.src.kind === "hero" ? t.src.id : t.src && t.src.kind === "boss" ? "boss" : t.friendly ? null : "mob" }); if (t.r > 140) G.shake = Math.max(G.shake, 8); }
      if (t.vk && t.shape === "arc") G.fx.push({ k: "sig", key: t.vk, x: t.x + Math.cos(t.a) * t.r * 0.45, y: t.y + Math.sin(t.a) * t.r * 0.45, r: t.r * 0.8, rot: t.a, t: 0, max: 0.5 });
      else if (t.vk && t.shape === "line") G.fx.push({ k: "sigL", key: t.vk, x: t.x, y: t.y, a: t.a, len: t.len, w: t.w, t: 0, max: 0.55 });
      else if (t.vk && t.shape === "ring") G.fx.push({ k: "sig", key: t.vk, x: t.x, y: t.y, r: t.r + t.w / 2, t: 0, max: 0.5 });
      else if (t.shape === "arc" && t.src.alive) G.fx.push({ k: "slash", x: t.x, y: t.y - 10, r: t.r, a: t.a, w: t.w, t: 0, max: 0.2, col: "#ff8a8a", cid: t.src.kind === "boss" ? "boss" : "mob" });
      if (t.shape === "ring") G.fx.push({ k: "ring", x: t.x, y: t.y, r: t.r + t.w / 2, t: 0, max: 0.3, col: "#d9b27a" });
      if (t.friendly || t.dmg > 0) sfx(t.bolt ? "zap" : "boom");
    }
  }
  G.tele = G.tele.filter((t) => !t.done);
}
function inShape(t, f) {
  const dx = f.x - t.x, dy = f.y - t.y, d = Math.hypot(dx, dy);
  if (t.shape === "circle") return d < t.r + f.r * 0.6;
  if (t.shape === "ring") return d > t.r - t.w / 2 - f.r * 0.5 && d < t.r + t.w / 2 + f.r * 0.5;
  if (t.shape === "arc") return d < t.r + f.r * 0.5 && angDiff(Math.atan2(dy, dx), t.a) < t.w / 2;
  if (t.shape === "line") return segDist(f.x, f.y, t.x, t.y, t.x + Math.cos(t.a) * t.len, t.y + Math.sin(t.a) * t.len) < t.w / 2 + f.r * 0.5;
  return false;
}
function updateOrbs(dt) {
  for (const o of G.orbs) {
    o.t += dt;
    if (!o.free) { o.a = G.time * 3 + (o.i / o.n) * 6.283; o.x = o.owner.x + Math.cos(o.a) * o.r; o.y = o.owner.y - 20 + Math.sin(o.a) * o.r * 0.8;
      if (o.seek && o.t > 0.8 + o.i * 0.9) { const tg = nearestFoe({ x: o.x, y: o.y, team: o.owner.team }, 600); if (tg) { o.free = true; o.tg = tg; } } }
    else { const tg = o.tg; if (!tg || !tg.alive) { o.t = o.dur; continue; } const a = Math.atan2(tg.y - o.y, tg.x - o.x); o.x += Math.cos(a) * 900 * dt; o.y += Math.sin(a) * 900 * dt; if (Math.hypot(tg.x - o.x, tg.y - o.y) < tg.r) { hit(o.owner, tg, o.d * 2, {}); G.fx.push({ k: "ring", x: o.x, y: o.y, r: 60, t: 0, max: 0.25, col: o.col }); o.t = o.dur; } continue; }
    for (const f of foesOf(o.owner.team)) { if (Math.hypot(f.x - o.x, f.y - o.y) < f.r + 16 && (o.cds.get(f) || 0) <= G.time) { o.cds.set(f, G.time + 0.45); hit(o.owner, f, o.d, {}); } }
  }
  G.orbs = G.orbs.filter((o) => o.t < o.dur && o.owner.alive);
}

// ---------- 1대1 컴퓨터 ----------
function updateBot(b, dt) {
  const p = G.p; if (!p.alive || G.duel.state !== "fight") return;
  b.think = (b.think || 0) - dt;
  const d = dist(b, p), melee = /근접/.test(b.def.range), want = melee ? 70 : 340;
  // 위험 지역 피하기
  const danger = G.tele.find((t) => t.team !== b.team && inShape(t, b));
  let mx = 0, my = 0;
  if (danger) { const a = Math.atan2(b.y - danger.y, b.x - danger.x); mx = Math.cos(a); my = Math.sin(a); }
  else {
    const a = angTo(b, p); b.strafe = b.strafe || 1; if (Math.random() < dt * 0.5) b.strafe *= -1;
    if (d > want + 40) { mx = Math.cos(a); my = Math.sin(a); } else if (d < want - 40) { mx = -Math.cos(a); my = -Math.sin(a); }
    mx += Math.cos(a + Math.PI / 2) * 0.6 * b.strafe; my += Math.sin(a + Math.PI / 2) * 0.6 * b.strafe;
  }
  const ml = Math.hypot(mx, my) || 1, sp = spdOf(b);
  b.x += (mx / ml) * sp * dt; b.y += (my / ml) * sp * dt; b.moving = true; if (Math.abs(mx) > 0.2 && !(b.atkAnim > 0)) b.flip = mx < 0; collide(b);
  if (b.think > 0) return; b.think = G.duel.react;
  const reach = melee ? (b.def.basic.fx[0].r || 100) + p.r : 620;
  if (d < reach && b.cd.B <= 0) basicAttack(b);
  const order = ["R", "Q", "W", "E"].sort(() => Math.random() - 0.5);
  for (const s of order) {
    const sk = b.sk[s]; if (!sk || b.cd[s] > 0) continue;
    const t0 = sk.fx[0].t;
    const ok = t0 === "heal" || t0 === "buff" ? b.hp < b.maxHp * 0.65 || sk.fx.some((f) => f.atk) && d < 400
      : t0 === "nova" || t0 === "arc" || t0 === "repeat" ? d < 200
      : t0 === "dash" ? d < 380 && d > 120 || b.hp < b.maxHp * 0.3
      : t0 === "blink" ? d > 300 || b.hp < b.maxHp * 0.3
      : d < 700;
    if (ok) { useSkill(b, s); break; }
  }
}
const DUEL_READY = 3;
function updateDuel(dt) {
  const D = G.duel;
  if (D.state === "ready") { // 3·2·1 뒤 시작, 그동안 둘 다 못 움직이고 못 때림
    const before = Math.ceil(D.t); D.t -= dt; const now = Math.ceil(D.t);
    if (D.t <= 0) { D.state = "fight"; G.banner = { text: "시작!", sub: `${D.round}라운드`, t: 0.9 }; sfx("level"); }
    else if (now !== before || !D.shown) { D.shown = true; G.banner = { text: String(now), sub: `${D.round}라운드 · 준비`, t: 1.05 }; sfx("pick"); }
    return;
  }
  if (D.state === "roundEnd") {
    D.t -= dt;
    if (D.t <= 0) {
      if (D.wins[0] >= 2 || D.wins[1] >= 2) { D.state = "done"; const win = D.wins[0] >= 2; if (win) SAVE.stats.duelWins = (SAVE.stats.duelWins || 0) + 1; checkUnlocks(); saveGame(); endRun(win); }
      else { D.round++; D.state = "ready"; D.t = DUEL_READY; D.shown = false; duelRoundReset(); }
    }
  }
}

// ---------- 관문 끝 ----------
// 홍살문 포탈 (사용자 요청 11-12): 우두머리를 잡아도 바로 넘어가지 않음 — 포탈 안에 1초 서 있어야 다음 관문. 그 전까지 다른 방도 다닐 수 있음
const hellNoHeal = () => !!(G && G.opt && G.opt.diff === "hell" && (G.mode === "story" || G.mode === "endless"));
function portalDrop() { const p = G.p || { x: RW / 2, y: RH / 2 }; return { type: "stairs", portal: true, x: p.x < RW / 2 ? RW / 2 + 330 : RW / 2 - 330, y: RH / 2 - 30, hold: 0 }; }
function endlessNextStage() {
  G.trans = { t: 0.4, max: 0.4, mode: "out", then: () => {
    for (const h of heroesOf(0)) { if (!h.alive) { h.alive = true; h.hp = h.maxHp * 0.3; } if (!hellNoHeal()) healUnit(h, h.maxHp * 0.25); }
    G.eRoom = 0; G.eBossDone = false;
    if (G.eNext === "floor") {
      if (G.eFloor === 5) { const d = (G.opt && G.opt.diff) || "normal"; const un = (d === "normal" || d === "hard" || d === "hell") && !SAVE.endlessHard ? "endlessHard" : d === "hard" && !SAVE.endlessHell ? "endlessHell" : null; if (un) { SAVE[un] = 1; saveGame(); UI.toast(`🔓 무한의 방 '${un === "endlessHard" ? "어려움" : "매우 어려움"}' 난이도가 열렸어요! (보상 ${un === "endlessHard" ? "1.5" : "2"}배)`, 6000); } }
      G.eFloor++; G.eStage = 1; gainCoin(2, "무한의 방 층 돌파"); for (const ms of [2500, 8000]) setTimeout(() => { try { if (G && G.mode === "endless") warmRun(); } catch (e) { } }, ms); /* 12-03 쾌적화: 무한의 방 새 층은 warmRun 이 다시 안 돌아 그 층 요괴 그림을 그릴 때마다 풀며 끊김 → 새 층 그림 미리 풀기·색 사본·지난 층 그림 놓기 (8초 뒤 한 번 더: 늦게 받은 묶음) */
      rollCurse(false);
      G.banner = { text: G.eFloor > 5 ? `${Math.floor((G.eFloor - 1) / 5) + 1}회차 ${(G.eFloor - 1) % 5 + 1}층 도착!` : `${G.eFloor}층 도착!`, sub: G.curse ? `${CURSES[G.curse].ic} ${curseSub()}` : `${YOKAI_EL[(G.eFloor - 1) % 5].n} 기운 · ${YOKAI_EL[(G.eFloor - 1) % 5].strong.map((e) => EL_NAME[e]).join("·")}에 약해요 · 체력 25% 회복`, t: 3.4 };
    } else { G.eStage++; rollCurse(G.eStage >= STAGES_PER_FLOOR); G.banner = G.curse ? { text: `${CURSES[G.curse].ic} 저주 받은 관문`, sub: `${G.eFloor}층 ${G.eStage}관문 · ${curseSub()}`, t: 3.5, boss: true } : { text: `${G.eFloor}층 ${G.eStage}관문`, sub: G.eStage >= STAGES_PER_FLOOR ? "이번 관문 끝에는 층 우두머리!" : "체력 25% 회복", t: 2.4 }; }
    const nf = ((G.eFloor || 1) - 1) % 5 + 1; needPack("f" + nf, floorNow); needPack("mob3d", floorMobs(nf)); /* 12-14 새 층 요괴 동작 띠 */ needPack("f" + (nf % 5 + 1), LATER); setTimeout(warmRun, 50);
    G.rooms = new Map(); const s = newRoom(0, 0, "start"); G.rooms.set("0,0", s); makeEndlessExits(s, null); enterRoom("0,0", null); UI.music("endless");
  } };
}
function stageClear() {
  /* 12-04 Gemini 11차: 지난번 쓰러진 관문을 넘으면 한 번만 혼불 +20 (설욕) */ const rv = SAVE && SAVE.revenge; if (rv && G.mode === "story" && !(G.opt && G.opt.multi) && G.floor === rv.floor && G.stage === rv.stage) { delete SAVE.revenge; SAVE.soul = (SAVE.soul || 0) + 20; SAVE.soulTotal = (SAVE.soulTotal || 0) + 20; saveGame(); sfx("coin"); UI.toast(typeof I18N !== "undefined" && I18N.lang === "en" ? `Old debt repaid · got past where you fell · Soulfire +20` : `지난번 빚을 갚았어요 · 그 관문을 넘어 혼불 +20`, 3200); }
  if (!G.stageHit) SAVE.stats.noHitFloor = (SAVE.stats.noHitFloor || 0) + 1;
  G.trans = { t: 0.4, max: 0.4, mode: "out", then: () => {
    const p = G.p;
    for (const h of heroesOf(0)) if (!h.alive) { h.alive = true; h.hp = h.maxHp * 0.3; }
    if (G.stage < STAGES_PER_FLOOR) { G.stage++; const hp0 = G.p ? G.p.hp : 0; if (!hellNoHeal()) for (const h of heroesOf(0)) healUnit(h, h.maxHp * 0.25); const hGain = G.p ? Math.round(((G.p.hp - hp0) / G.p.maxHp) * 100) : 0; startStage(); const lastSt = G.mode === "story" && G.stage === STAGES_PER_FLOOR && !(G.opt && G.opt.daily); if (!lastSt && hGain >= 3) UI.toast(`체력 +${hGain}%`, 1600); /* 12-30 장·관문은 바로 위 제목과 같은 말이라 뺌 */ /* 12-04 Gemini 88차: 실제로 찬 만큼만, 짧게 */ if (lastSt) { /* 12-04 Gemini 15차: 마지막 관문 들어설 때 숨 고르기 — 우두머리 싸움은 늦추지 않음 */ G.banner = { text: typeof I18N !== "undefined" && I18N.lang === "en" ? "A heavy aura gathers" : "깊은 기운이 몰려온다", sub: typeof I18N !== "undefined" && I18N.lang === "en" ? "The chapter chieftain waits at the end of this stage" : "이 관문 끝에 장 우두머리가 기다린다" + (hellNoHeal() ? "" : " · 체력 25% 회복"), t: 2.0, boss: true }; G.shake = Math.max(G.shake || 0, 4); sfx("boom"); if (!(SAVE.stats.perfectDodge > 0) && !SAVE.pdHint) { SAVE.pdHint = 1; let pdN = 0; const pdW = () => { if (!G || G.over || ++pdN > 240) return; if (G.paused || G.trans || (UI.modalOpen && UI.modalOpen())) return setTimeout(pdW, 500); setTimeout(() => { if (G && !G.over) UI.toast("붉은 바닥이 닿기 직전에 구르면 완벽 회피 · 3초 동안 공격력 +30%", 3600); }, 1500); }; setTimeout(pdW, 2600); /* 12-05: 우두머리 이야기 장면이 닫히고 싸움이 시작된 뒤 */ } /* 12-04 Gemini 114차: 첫 장 우두머리 앞에서 한 번 */ } { const rv2 = SAVE && SAVE.revenge; if (rv2 && G.mode === "story" && G.floor === rv2.floor && G.stage === rv2.stage) setTimeout(() => UI.toast(typeof I18N !== "undefined" && I18N.lang === "en" ? `The place you fell last time · get past it this time` : `지난번에 꺾였던 자리예요 · 이번엔 넘어 봐요`, 3200), 900); } return; }
    // 층 끝
    if (G.opt.daily) { G.paused = true; endRun(true); return; } // 오늘의 괴담은 1층 돌파로 끝
    const clr = `f${G.floor}_clear`, afterClr = (fn) => (STORY[clr] && !G.opt.multi ? UI.story(clr, fn) : fn());
    if (G.floor >= storyLen()) { SAVE.stats.storyClear = (SAVE.stats.storyClear || 0) + 1; checkUnlocks(); saveGame(); G.paused = true; afterClr(() => (G.opt.multi ? endRun(true, true) : UI.story("end", () => endRun(true, true)))); return; }
    G.floor++; G.stage = 1; needPack("mob3d", floorMobs(chFi(G.floor) + 1)); /* 12-14 다음 장 요괴 동작 띠를 장면 보는 동안 받음 */
    SAVE.stats["story_floor" + G.floor] = 1;
    if (G.floor > (SAVE.story.maxFloor || 1)) { SAVE.story.maxFloor = G.floor; gainCoin(4, `스토리 ${G.floor}장 첫 도달`); }
    checkUnlocks(); saveGame(); healUnit(p, p.maxHp * 0.35);
    G.paused = true; preChapter();
    afterClr(() => (G.opt.multi ? (G.paused = false, startStage()) : UI.story(G.floor, () => { G.paused = false; startStage(); }))); // 11-21 함께하기는 이야기 장면 건너뜀(친구가 기다리지 않게, 이야기책에서 다시 보기)
  } };
}
// 원정 보상 엽전: 처치·방·우두머리·진행도 + 남은 금화의 절반 (엽전 보너스 아티팩트·칭호 적용)
function runReward(r) {
  if (r.mode === "duel") return r.rank ? r.rank.coin : r.win ? (G.mirror ? 4 : 2) : 0;
  if (r.mode === "dev" || r.mode === "practice") return 0;
  if (r.mode === "raid") { if (G.raidDone) SAVE.stats.raidClear = (SAVE.stats.raidClear || 0) + 1; return (G.raidN || 0) + (G.raidDone ? 5 : 0); } // 우두머리마다 1개는 이미 받음 + 완주 보너스
  const prog = r.mode === "story" ? ((r.floor - 1) * STAGES_PER_FLOOR + r.stage) * 20 + (r.storyDone ? 600 : 0) : r.endless * 12;
  const base = r.kills * 2 + r.rooms * 10 + (G.bossKills || 0) * 45 + prog + Math.floor((r.goldRun || 0) / 2);
  return Math.max(r.kills > 0 ? 1 : 0, Math.round(base * diffRw() * (1 + ((G.p.m && G.p.m.gold) || 0) * 0.3) / 250));
}
// 11-20 도움 모드 (Hades 'God Mode' 재해석): 켜면 쓰러질 때마다 받는 피해 -2% (최대 -40%), 스토리·무한의 방만
const assistOn = () => !!(SAVE && SAVE.settings && SAVE.settings.assist && G && (G.mode === "story" || G.mode === "endless") && !(G.opt && G.opt.multi));
const assistDr = () => assistOn() ? Math.min(0.4, 0.02 * ((SAVE.assistN || 0) + 1)) : 0;
// 11-20 금기 계약 (Hades '처벌 계약' 재해석): 스토리를 한 번 끝낸 뒤, 출발 전에 저주를 골라 판 내내 걸면 하나마다 혼불 +20%
const curseOn = (k) => !!G && (G.curse === k || G.wkCurse === k || (G.ePh && E_PHASE[G.ePh] && E_PHASE[G.ePh].curse === k) || (!!G.opt && Array.isArray(G.opt.taboo) && G.opt.taboo.includes(k)));
/* 12-04 Gemini 44차: 다 깬 사람이 다음 주에도 켤 이유 — 무한의 방(혼자)에 주마다 바뀌는 '이번 주 기세' 저주 하나가 판 내내(주간 순위도 모두 같은 조건), 대신 경험치·엽전 1.2배 */
/* 12-04 Gemini 61차: 무한의 방 20번째 방부터 다섯 방마다 판세가 바뀜(숫자만 커지는 쳇바퀴 방지) — 있는 저주·정예 규칙만 섞음 */
const E_PHASE = { swarm: { name: "무리 기세", desc: "요괴가 떼로 몰려와요", curse: "swarm" }, haste: { name: "날랜 걸음", desc: "요괴 발이 빨라져요", curse: "haste" }, elite: { name: "정예 무리", desc: "강한 요괴가 자주 섞여요" } };
function ePhaseRoll() { if (!G || G.mode !== "endless" || G.endlessN < 20 || (G.endlessN - 20) % 5) return; const ks = Object.keys(E_PHASE).filter((k) => k !== G.ePh && E_PHASE[k].curse !== G.wkCurse && (!E_PHASE[k].curse || E_PHASE[k].curse !== G.curse)); G.ePh = ks[Math.floor(Math.random() * ks.length)]; const P = E_PHASE[G.ePh]; try { for (const h of heroesOf(0)) if (h.alive) healUnit(h, h.maxHp * 0.15); } catch (e) { } /* 62차: 바뀔 때 한숨 돌리기 */ if (P && typeof UI !== "undefined") UI.toast(`${G.endlessN}번째 방 · 판세가 바뀌어요 — ${P.name}: ${P.desc} · 체력 조금 회복`, 3600); }
const WK_CURSES = ["haste", "swarm", "armor", "grudge", "wither"]; /* 45차: 봉인(기술 대기 +30%)은 기술 쓰는 영웅만 크게 불리해서 뺌 */
function wkCurse() { try { if (typeof weekKey !== "function") return null; const w = String(weekKey()); let h = 7; for (const c of w) h = (h * 31 + c.charCodeAt(0)) >>> 0; return WK_CURSES[h % WK_CURSES.length]; } catch (e) { return null; } }
function endRun(win, storyDone) { UI._resOpen = 1; /* 12-10 POC: 결과 창 동안 획득 알림은 모았다가 창을 닫은 뒤 차례로 */
  if (G && !G.over && SAVE && SAVE.stats && G.mode !== "practice" && G.mode !== "dev") SAVE.stats.runs = (SAVE.stats.runs || 0) + 1; // 12-02 차례 해금용 판 수
  if (!win && assistOn()) { SAVE.assistN = Math.min(19, (SAVE.assistN || 0) + 1); }
  if (!G) return;
  if (typeof keepAwake === "function") keepAwake(false);
  if (window._rndOrig) { Math.random = window._rndOrig; window._rndOrig = null; }
  if (G.mode === "story" && !G.opt.daily) delete SAVE.resume;
  G._ended = 1; if (typeof midSet === "function") midSet(null);
  const r = { mode: G.mode, win, kills: G.kills, rooms: G.roomsCleared, gold: 0, coin: G.coinGot, lvl: G.p.lvl, floor: G.floor, stage: G.stage, endless: G.endlessN, storyDone, duel: G.duel, goldRun: G.p.gold || 0, quit: !!G.quitting };
  if (G.mode === "duel" && G.opt.ranked && G.duel && G.duel.rk && typeof rankApply === "function") r.rank = rankApply(win, G.duel.rk.rp); // 11-27 등급전 점수(도중에 그만두면 패배)
  r.coinRw = runReward(r); SAVE.coins += r.coinRw;
  r.soulInfo = typeof altarEarn === "function" ? altarEarn(r) : null; // 11-18 혼불
  r.daily = typeof dailyEnd === "function" ? dailyEnd(r) : null;
  r.mast = typeof mastGain === "function" ? mastGain(r) : null;
  r.season = typeof seasonGain === "function" ? seasonGain(r) : null;
  if (typeof histAdd === "function") histAdd(r);
  if ((G.comboMax || 0) > (SAVE.stats.maxCombo || 0)) SAVE.stats.maxCombo = G.comboMax; r.comboMax = G.comboMax || 0;
  NET.hostEnd(r);
  G.paused = true; checkUnlocks(); saveGame();
  UI.result(r);
}

// ---------- 효과 보조 ----------
/* 12-25 Gemini: 여러 마리를 한꺼번에 때리면 숫자가 전투를 덮음 → 또렷한 숫자는 다섯 개까지만(넘치면 치명타 아닌 오래된 것부터 바로 흐려짐). 내가 받은 피해는 빼지 않음 */
function numCap(s, col) { if (!/^\d+$/.test(s) || col === "#ff6a6a") return; const H = fx9("hold"), L = G.texts.filter((o) => o.t < H && o.col !== "#ff6a6a" && /^\d+$/.test(o.s)); for (let k = L.length - fx9("numMax") + 1; k > 0; k--) { const pool = L.filter((o) => o.t < H); const c = pool.filter((o) => !o.big); const q = (c.length ? c : pool).reduce((a, b) => (b.t > a.t ? b : a)); q.t = H + (window.__numPush ?? 0.13); } }
function addText(x, y, s, col, size, big) { numCap(s, col); let n = 0; for (const o of G.texts) if (o.t < 0.35 && Math.abs(o.x - x) < 60 && Math.abs((o.y0 ?? o.y) - y) < Math.max(26, (size || 18) * 1.0) * (n + 1)) n++; /* 12-02 겹침 방지: 위로 비켜 쌓기 */ const st9 = Math.max(24, (size || 18) * 1.0); if (n >= 2) { let old = null; for (const o of G.texts) if (o.t < 0.35 && Math.abs(o.x - x) < 60 && (!old || o.t > old.t)) old = o; if (old) old.t = Math.max(old.t, 0.14); } G.texts.push({ x: x + (n ? (n % 2 ? 34 : -34) : 0), y: y - n * st9, y0: y, s, col, size: size || 18, t: 0, big }); /* 12-09 세 AI 3회차: 숫자 겹침 → 글자 크기만큼 위로·좌우 번갈아 */ if (G.texts.length > 80) G.texts.shift(); }
function spark(x, y, col, n, ink) { if (SAVE && SAVE.settings.low) { if (G.parts.length > 50) return; n = Math.ceil(n / 3); } for (let i = 0; i < n; i++) G.parts.push({ sp: 1, ink: ink ? 1 : 0, x, y, vx: rnd(-220, 220), vy: rnd(-260, 40), t: 0, max: rnd(0.25, 0.5), col: ink ? (i % 3 === 2 ? "rgb(176,66,40)" : "rgb(30,22,16)") : col /* 난수를 더 쓰지 않음(같은 장면 A/B) */, s: rnd(2, 4) }); }

// ---------- 그리기 ----------
let autoDpr = 0; // 자동 화질로 낮춘 값 (0이면 그대로)
function resize() {
  let dpr = dprCap(); // 12-03 화질 단계별 상한(고화질 3·보통 2.5·절전 1.5, 폰 배율 넘지 않음)
  if (autoDpr && autoDpr < dpr) dpr = autoDpr;
  cv.width = Math.round(cv.clientWidth * dpr); cv.height = Math.round(cv.clientHeight * dpr);
  const s = Math.min(cv.width / RW, cv.height / RH); base = { s, ox: (cv.width - RW * s) / 2, oy: (cv.height - RH * s) / 2, dpr }; view = Object.assign({}, base);
  if (G && G.cur && G.cur.cache && (G.cur.cacheQ || 1) < roomQ()) buildRoom(G.cur);
}
// ---------- 카메라 (11-17 사용자: 상업작에 비해 퀄리티가 떨어짐 → 캐릭터가 화면에서 너무 작았음) ----------
// 방 전체를 한 화면에 넣던 것을 CAM_ZOOM 배 가까이 보고 주인공을 부드럽게 따라감. 방 밖(검은 곳)은 보이지 않게 가장자리에서 멈춤.
// 설정 settings.zoom (1=예전처럼 방 전체). 대결·개발·관전 등 방 전체가 필요한 곳은 1.
let base = null;
const CAM_ZOOM = 1.15; /* 12-09 GPT 목표 화면: 넓은 판·작은 캐릭터 (예전 1.5) */
const SMOOTH_Q = "high"; /* 12-01 그림 축소 품질 (기본 low 는 512px 동작 그림을 100px 로 줄일 때 자글거림) */
let _shSp = null; /* 12-02 발밑 그림자 한 장을 미리 만들어 둠(매 프레임 그라디언트 안 만듦) */
const FLYERS = new Set(["e_bat", "e_wisp"]);
/* 12-29 디렉터 안 ①: 발밑 먹빛 타원 — 가운데는 고르게 진하고 가장자리만 2~4px 흐림 */
let _ctS = null; function contactSprite() { if (_ctS) return _ctS; const c = document.createElement("canvas"); c.width = 256; c.height = 256; const x = c.getContext("2d"); let sd = 23; const rn = () => ((sd = (sd * 16807) % 2147483647) / 2147483647); /* 12-29 Fable 6차 '매끈한 타원' → 먹 번짐: 가장자리가 고르지 않은 얼룩 + 마른 붓 자국(강휘만 씀, 폭·세로·진하기는 디렉터 수치 그대로) */   const ph = [rn() * 6.28, rn() * 6.28, rn() * 6.28], ed = (a) => 1 + 0.05 * Math.sin(a * 3 + ph[0]) + 0.045 * Math.sin(a * 5 + ph[1]) + 0.03 * Math.sin(a * 11 + ph[2]);   const blob = (r, al, bl) => { x.save(); x.filter = `blur(${bl}px)`; x.fillStyle = `rgba(20,13,10,${al})`; x.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 2, q = r * ed(a); x.lineTo(128 + Math.cos(a) * q, 128 + Math.sin(a) * q); } x.fill(); x.restore(); };   blob(108, 0.74, 7); blob(92, 0.78, 5); blob(62, 0.6, 9);   x.globalCompositeOperation = "destination-out"; for (let i = 0; i < 26; i++) { const a = rn() * 6.283, d = 88 + rn() * 26, L = 0.10 + rn() * 0.22; x.strokeStyle = `rgba(0,0,0,${0.18 + rn() * 0.3})`; x.lineWidth = 1.5 + rn() * 4; x.lineCap = "round"; x.beginPath(); x.arc(128, 128, d, a, a + L); x.stroke(); }   x.globalCompositeOperation = "source-over"; for (let i = 0; i < 12; i++) { const a = rn() * 6.283, d = 104 + rn() * 14; x.fillStyle = `rgba(20,13,10,${0.12 + rn() * 0.2})`; x.beginPath(); x.ellipse(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, 2 + rn() * 5, 1.5 + rn() * 3, a, 0, 6.3); x.fill(); }   return _ctS = c; }
function shadowSprite() { if (_shSp) return _shSp; const c = document.createElement("canvas"); c.width = 128; c.height = 128; const x = c.getContext("2d"), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(8,6,5,0.78)"); gr.addColorStop(0.45, "rgba(8,6,5,0.5)"); gr.addColorStop(1, "rgba(8,6,5,0)"); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); if (!window.__shRound) { /* 12-10 관문 Gemini: 매끈한 타원 → 바닥 틈으로 스며든 먹 번짐(가장자리 얼룩·갈라짐, 가운데 진하기는 그대로) */ let sd = 7; const rn = () => ((sd = (sd * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 9; i++) { const an = rn() * 6.283, d = 34 + rn() * 18, rr = 7 + rn() * 12, bx = 64 + Math.cos(an) * d, by = 64 + Math.sin(an) * d, g2 = x.createRadialGradient(bx, by, 0, bx, by, rr); g2.addColorStop(0, "rgba(8,6,5,0.16)"); g2.addColorStop(1, "rgba(8,6,5,0)"); x.fillStyle = g2; x.fillRect(bx - rr, by - rr, rr * 2, rr * 2); } x.globalCompositeOperation = "destination-out"; for (let i = 0; i < 140; i++) { const an = rn() * 6.283, d = 30 + rn() * 34, rr = 1 + rn() * 3.2; x.fillStyle = `rgba(0,0,0,${0.25 + rn() * 0.45})`; x.beginPath(); x.ellipse(64 + Math.cos(an) * d, 64 + Math.sin(an) * d, rr * 2.2, rr, an + 1.57, 0, 7); x.fill(); } x.globalCompositeOperation = "source-over"; } return (_shSp = c); }
function camZoom() { if (!G || G.mode === "duel" || G.mode === "dev") return 1; const z = SAVE && SAVE.settings && SAVE.settings.zoom; return z != null ? z : CAM_ZOOM; }
function roomQ() { if (!base) return 1; const need = base.s * camZoom(); return need <= 1.05 ? 1 : Math.min(2.5, Math.ceil(need * 2) / 2); } /* 12-03 폴드 큰 화면에서 바닥이 2배에 묶여 흐림 → 2.5 */
function updateCam() {
  { const p0 = G && G.p && !(GLR && GLR.ok) ? G.p : null /* GL 셰이더에 이미 lowHp 있음 → 낮은 화질(GL 꺼짐)에서만 */, r0 = p0 && p0.alive && p0.maxHp ? p0.hp / p0.maxHp : 1, op = r0 < 0.3 ? Math.round(((0.3 - r0) / 0.3 * 0.55 + 0.25) * (0.8 + 0.2 * Math.sin(performance.now() / 260)) * 20) / 20 : 0; /* 12-03 벤치마킹(액션 게임 공통): 체력 30% 아래 붉은 가장자리 맥박 */
    let el = document.getElementById("lowhpv"); if (!el && op > 0) { el = document.createElement("div"); el.id = "lowhpv"; el.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:4;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 55%,rgba(150,24,16,.55) 100%);opacity:0;transition:opacity .2s"; document.body.appendChild(el); }
    if (el && el._op !== op) { el.style.opacity = op; el._op = op; } }
  const Z = camZoom(), s = base.s * Z, vw = cv.width / s, vh = cv.height / s, p = G.p;
  let tx = RW / 2, ty = RH / 2;
  const fc = G.camFocus && G.camFocus.t > 0 && G.camFocus.u && G.camFocus.u.alive ? G.camFocus.u : null;
  if (Z > 1 && fc) { tx = fc.x; ty = fc.y - 60; }
  else if (Z > 1 && p) { const mo = input.sx != null && !input.touch && performance.now() - (input.mouseT || 0) < 4000, ax = mo ? clamp(input.mx - p.x, -260, 260) * 0.15 : 0, ay = mo ? clamp(input.my - p.y, -200, 200) * 0.15 : 0; let lx = 0, ly = 0; if (!mo && !window.NOBENCH) { const vx = p.x - (G._cpx ?? p.x), vy = p.y - (G._cpy ?? p.y), L = Math.hypot(vx, vy); G._cpx = p.x; G._cpy = p.y; const tl = L > 0.4 ? { x: (vx / L) * 70, y: (vy / L) * 40 } : { x: 0, y: 0 }; G.lead = G.lead || { x: 0, y: 0 }; const kk = L > 0.4 ? 0.035 : 0.02; G.lead.x += (tl.x - G.lead.x) * kk; G.lead.y += (tl.y - G.lead.y) * kk; lx = G.lead.x; ly = G.lead.y; } /* 12-03 벤치마킹(Archero·Hades): 가는 쪽을 조금 더 보여 줌, 천천히 따라감 */ tx = p.x + ax + lx; ty = p.y - 30 + ay + ly; }
  // 12-19 실제 전투 촬영: 영웅이 아래쪽이면 위쪽 벽 가까이 선 우두머리 머리가 화면 밖 → 우두머리 그림 꼭대기가 보이게 카메라를 올리되 영웅 발은 늘 화면 안
  if (Z > 1 && p && !fc && G.units) { const bo = G.units.find((u) => u.kind === "boss" && u.alive && u._anY); if (bo) { const want = bo.y - bo._anY - 16 + vh / 2, keep = p.y + 40 - vh / 2; if (ty > want) ty = Math.max(want, keep); } }
  const cx0 = vw >= RW ? RW / 2 : clamp(tx, vw / 2, RW - vw / 2), top0 = Z > 1 && p && p.alive && !fc && p._barOff != null && !window.__noTop ? Math.min(0, p.y + p._barOff - (cv.height / (base.dpr || 1) < 520 ? 40 : 54) * (base.dpr || 1) / s) : 0, cy0 = vh >= RH ? RH / 2 : clamp(Math.min(ty, top0 < 0 ? top0 + vh / 2 : ty), top0 + vh / 2, RH - vh / 2); /* 12-31 Fable 15차: 위쪽 벽에 붙으면 머리·체력 막대가 화면 밖이나 방 이름 판 뒤로 → 막대가 화면 위에서 폰 40px·PC 54px(이름표 아래) 밑에 오도록 카메라를 벽 위까지 올림 */
  const now = performance.now(), dt = Math.min(0.1, ((now - (G.camT || now)) / 1000)); G.camT = now;
  if (G.camSnap || !G.cam) { G.cam = { x: cx0, y: cy0 }; G.camSnap = false; }
  else { const k = 1 - Math.exp(-dt * (fc ? 4 : 9)); G.cam.x += (cx0 - G.cam.x) * k; G.cam.y += (cy0 - G.cam.y) * k; }
  if (G.camFocus && G.camFocus.t > 0) G.camFocus.t -= dt;
  view.s = s; view.ox = cv.width / 2 - G.cam.x * s; view.oy = cv.height / 2 - G.cam.y * s; view.dpr = base.dpr;
  if (input.sx != null && !input.touch) { const w = toWorldRaw(input.sx, input.sy); input.mx = w.x; input.my = w.y; } // 카메라가 움직여도 마우스가 가리키는 곳 그대로
  view.x0 = (0 - view.ox) / s; view.y0 = (0 - view.oy) / s; view.x1 = view.x0 + vw; view.y1 = view.y0 + vh;
  if ((G._stT = (G._stT || 0) - dt) <= 0) { G._stT = 0.15; btnSeeThru(); }
}
/* 12-11 Fable E5: 우두머리가 기술 버튼 밑에 들어가면 예고 동작이 가려짐 → 그동안 버튼을 반투명으로(누르기는 그대로) */
function btnSeeThru() {
  const t = document.querySelector("#hud .touch"); if (!t || !cv) return;
  const r = t.getBoundingClientRect(), cr = cv.getBoundingClientRect(), k = cr.width / cv.width; let hit = false;
  for (const u of G.units) {
    if (!u.alive || u.kind !== "boss") continue;
    const x = cr.left + (u.x * view.s + view.ox) * k, y = cr.top + (u.y * view.s + view.oy) * k, rr = Math.max(40, (u.r || 24) * view.s * k * 1.8);
    if (x + rr > r.left && x - rr < r.right && y + rr > r.top && y - rr * 1.6 < r.bottom) { hit = true; break; }
  }
  /* 12-27 GPT 결정 2(불길 부채 예고가 단추에 가림): 적의 공격 예고와 실제로 겹친 단추만 비침(0.45, 피할 때 꼭 봐야 하는 구르기는 0.7) — 예고 자리·맞는 범위·누르기는 그대로 */
  const bs = [...t.children].map((el) => ({ el, b: el.getBoundingClientRect(), on: false })).filter((o) => o.b.width > 8);
  if (!hit && bs.length) {
    const mark = (wx, wy) => { const x = cr.left + (wx * view.s + view.ox) * k, y = cr.top + (wy * view.s + view.oy) * k; for (const o of bs) if (!o.on && x > o.b.left && x < o.b.right && y > o.b.top && y < o.b.bottom) o.on = true; };
    for (const e of G.tele) {
      if (e.friendly || e.team !== 1 || e.t < 0) continue;
      if (e.shape === "line") { const c = Math.cos(e.a), n = Math.sin(e.a); for (let d = 0; d <= e.len; d += 30) for (const q of [-0.45, 0, 0.45]) mark(e.x + c * d - n * e.w * q, e.y + n * d + c * e.w * q); }
      else { const arc = e.shape === "arc", a0 = arc ? e.a - e.w / 2 : 0, aw = arc ? e.w : 6.2832, sq = arc ? 1 : 0.7, N = Math.max(12, Math.ceil(e.r * aw / 40)), f0 = e.shape === "ring" ? Math.max(0, 1 - e.w / e.r) : 0, st = Math.min(0.25, 35 / e.r); for (let q = f0; q <= 1.001; q += st) for (let i = 0; i <= N; i++) mark(e.x + Math.cos(a0 + aw * i / N) * e.r * q, e.y + Math.sin(a0 + aw * i / N) * e.r * q * sq); }
    }
  }
  for (const o of bs) if (o.el._see !== o.on) { o.el._see = o.on; o.el.classList.toggle("see1", o.on); }
  if (t._st !== hit) { t._st = hit; t.classList.toggle("seethru", hit); }
}
// 화면 밖 적 표시 (확대하면 안 보이는 적이 생기므로) — 12-03 먹선 두른 주홍 붓 화살표(네온·빛 번짐 없음) + 화면 밖에서 나에게 날아오는 탄은 먹 동그라미 '!'
function _edgePt(px, py, m) { const cx = (view.x0 + view.x1) / 2, cy = (view.y0 + view.y1) / 2, a = Math.atan2(py - cy, px - cx), hw = (view.x1 - view.x0) / 2 - m, hh = (view.y1 - view.y0) / 2 - m, t = Math.min(hw / Math.abs(Math.cos(a) || 1e-6), hh / Math.abs(Math.sin(a) || 1e-6)); return { x: cx + Math.cos(a) * t, y: cy + Math.sin(a) * t, a }; }
function drawOffscreen(g) {
  if (camZoom() <= 1) return; const m = 34 / view.s, ink = "rgba(22,16,12,0.9)", lw = 2.6 / view.s;
  for (const u of G.units) {
    if (!u.alive || u.team !== 1 || (u.kind !== "mob" && u.kind !== "boss" && u.kind !== "hero")) continue;
    if (u.x > view.x0 && u.x < view.x1 && u.y - 40 > view.y0 && u.y < view.y1) continue;
    const e = _edgePt(u.x, u.y, m), boss = u.kind === "boss", S = 13 / view.s * (boss ? 1.5 : 1) * (1 + Math.sin(G.time * 6) * 0.06);
    g.save(); g.translate(e.x, e.y); g.rotate(e.a); g.globalAlpha = 0.92; g.lineJoin = "round";
    g.beginPath(); g.moveTo(S * 1.05, 0); g.quadraticCurveTo(S * 0.1, -S * 0.32, -S * 0.75, -S * 0.8); g.quadraticCurveTo(-S * 0.42, -S * 0.2, -S * 0.38, 0); g.quadraticCurveTo(-S * 0.42, S * 0.2, -S * 0.75, S * 0.8); g.quadraticCurveTo(S * 0.1, S * 0.32, S * 1.05, 0); g.closePath(); // 붓으로 그은 촉
    g.fillStyle = boss ? "#9e2a1c" : "#c8432a"; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
    if (boss) { g.fillStyle = ink; g.beginPath(); g.arc(-S * 0.05, 0, S * 0.16, 0, 7); g.fill(); }
    g.restore();
  }
  const P = G.p; if (!P || !P.alive) return; const marks = [];
  for (const pr of G.projs) { // 화면 밖에서 1.2초 안에 내 곁(110)으로 올 적 탄만
    if (pr.team !== 1 || marks.length >= 6) continue; if (pr.x > view.x0 && pr.x < view.x1 && pr.y > view.y0 && pr.y < view.y1) continue;
    const dx = P.x - pr.x, dy = P.y - 20 - pr.y, vv = pr.vx * pr.vx + pr.vy * pr.vy; if (vv < 1) continue; const t = (dx * pr.vx + dy * pr.vy) / vv; if (t <= 0 || t > 1.2) continue;
    const mx = pr.x + pr.vx * t - P.x, my = pr.y + pr.vy * t - (P.y - 20); if (mx * mx + my * my > 110 * 110) continue;
    const e = _edgePt(pr.x, pr.y, m * 1.25); if (marks.some((q) => Math.hypot(q.x - e.x, q.y - e.y) < 34 / view.s)) continue; marks.push(e);
  }
  if (!marks.length) return; const R = 12 / view.s, k = 0.75 + Math.sin(G.time * 14) * 0.25;
  g.save(); g.font = `700 ${Math.round(17 / view.s)}px "Hahmlet", "Gowun Batang", serif`; g.textAlign = "center"; g.textBaseline = "middle";
  for (const e of marks) { g.globalAlpha = 0.9 * k; g.fillStyle = "rgba(236,226,204,0.92)"; g.beginPath(); g.arc(e.x, e.y, R, 0, 7); g.fill(); g.strokeStyle = "#c8432a"; g.lineWidth = 2.2 / view.s; g.stroke(); g.fillStyle = "#1c1410"; g.fillText("!", e.x, e.y + 1 / view.s); }
  g.restore();
}
/* 12-03 발열: 화면(view, 세계 좌표) 밖 효과·입자 건너뛰기 — 번개처럼 두 점을 잇는 효과·좌표 없는 효과는 늘 그림 */
function _fxOnScr(f) { if (f.x == null || f.x2 != null || view.x0 == null) return true; const m = Math.max(f.r || 0, f.len || 0, f.w || 0, 160) + 120; return f.x > view.x0 - m && f.x < view.x1 + m && f.y > view.y0 - m && f.y < view.y1 + m; }
function _ptOnScr(p) { return view.x0 == null || (p.x > view.x0 - 40 && p.x < view.x1 + 40 && p.y > view.y0 - 40 && p.y < view.y1 + 40); }
/* 12-03 내 영웅 자리 비우기(효과 층 전용) — 고화질 층(b)과 보통 화질 임시 층이 같이 씀 */
function _meHole(g) { const u = G.p, cy = u.y - 48; g.save(); g.globalCompositeOperation = "destination-out"; const gr = g.createRadialGradient(u.x, cy, 0, u.x, cy, 66); gr.addColorStop(0, "rgba(0,0,0,0.92)"); gr.addColorStop(0.6, "rgba(0,0,0,0.6)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.beginPath(); g.ellipse(u.x, cy, 66, 76, 0, 0, 7); g.fill(); if (u._barOff != null && !window.__noBarHole) { /* 01-01 Fable 21차: 기술 효과가 체력 막대를 2/3 덮음 → 막대 자리 효과만 비움 */ g.globalAlpha = 0.9; g.fillStyle = "#000"; g.fillRect(u.x - 32, u.y + u._barOff - 2, 64, 10); g.globalAlpha = 1; } _meMask(g); g.restore(); }
/* 12-25 C1(GPT·Gemini 합의): 영웅 그림 모양 안에서만 효과를 42% 로 비치게, 바깥 효과는 그대로 */
/* 12-25 C1(Gemini): 요괴 피해 숫자가 영웅 몸 위에 뜨면 맞은 요괴 쪽 바깥으로 화면 28px 까지 밀기 */
/* 01-01 Fable 19차: 비켜도 몸에 걸친 요괴 피해 숫자는 겹친 동안만 절반 비침(내가 맞은 붉은 숫자는 그대로) */
function _numOnMe(t) { const u = G.p; return !!(u && u.alive && Math.abs(t.x - u.x) < 24 + (t.size || 18) * 0.28 * String(t.s).length && t.y > u.y - 92 && t.y - (t.size || 18) * 0.8 < u.y + 20); }
function _numOut(t) { const u = G.p; if (!u || !u.alive || t.y < u.y - 125 || t.y > u.y + 35) return; const dx = t.x - u.x, hw = (t.size || 18) * 0.28 * String(t.s).length, need = Math.max(78, 46 + hw) - Math.abs(dx); /* 01-01 큰 치명타 숫자는 폭만큼 더 밖으로 */ if (need <= 0) return; const sd = dx < 0 ? -1 : 1; t.x += sd * Math.min(need, (28 + Math.max(0, hw - 24)) * teleCssPx()); t.vx = sd * Math.abs(t.vx); }
/* 12-31 Fable 14차: 피해 숫자가 떠 있는 동안 내 체력 막대를 덮던 것 → 막대 둘레(위아래 6px)에 들어온 숫자만 바깥쪽으로 빠르게 비킴. 가로 = 막대 반 30 + 숫자 반 폭 */
function _numOffBar(t, dt) { const u = G.p; if (!u || !u.alive || u._barOff == null || window.__nobOff) return; const by = u.y + u._barOff, sz = t.size || 18, dx = t.x - u.x, need = 34 + sz * 0.3 * String(t.s).length - Math.abs(dx); if (need <= 0 || t.y < by - 6 || t.y - sz * 0.8 > by + 12) return; const sd = dx < 0 ? -1 : 1; t.x += sd * Math.min(need, 420 * dt); t.vx = sd * Math.abs(t.vx); }
function _meMask(g) { const d = G.p._ld; if (!d || !d.img) return; g.setTransform(d.t); g.globalAlpha = 0.58; drawCell(g, d.img, d.cel, -d.ax, -d.ay, d.dw, d.dh); }
/* 불티: 영웅 몸 자리에서는 30%(막 튄 두 장면은 50% 남겨 타격 순간 유지) */
function _meDim(pt) { const u = G.p; if (!u || !u.alive) return 1; const x = (pt.x - u.x) / 40, y = (pt.y - (u.y - 48)) / 62; return x * x + y * y > 1 ? 1 : pt.t < 0.035 ? 0.5 : 0.3; }
function _fxNearMe() { const u = G.p; if (!u || !u.alive || !G.fx.length) return false; for (const f of G.fx) { if (f._hide || f.x == null || f.k === "death" || f.k === "puff" || f.k === "step") continue; const m = 170 + Math.min(200, (f.r || 0) * 0.5); if (Math.abs(f.x - u.x) < m && Math.abs(f.y - (u.y - 40)) < m) return true; } return false; }
let _fxL = null;
function _fxLayer(g) { const W = g.canvas.width, H = g.canvas.height; if (!_fxL) _fxL = document.createElement("canvas").getContext("2d"); const L = _fxL; if (L.canvas.width !== W || L.canvas.height !== H) { L.canvas.width = W; L.canvas.height = H; } L.setTransform(1, 0, 0, 1, 0, 0); L.globalAlpha = 1; L.globalCompositeOperation = "source-over"; L.clearRect(0, 0, W, H); L.setTransform(g.getTransform()); return L; }
function toWorldRaw(cx, cy) { const r = cv.getBoundingClientRect(), d = view.dpr; return { x: ((cx - r.left) * d - view.ox) / view.s, y: ((cy - r.top) * d - view.oy) / view.s }; }
function toWorld(cx, cy) { if (G && G.cur && base) updateCamIfNeeded(); const r = cv.getBoundingClientRect(), d = view.dpr; return { x: ((cx - r.left) * d - view.ox) / view.s, y: ((cy - r.top) * d - view.oy) / view.s }; }
function updateCamIfNeeded() { if (!view || view.x0 == null) updateCam(); }
// 바닥 위를 천천히 흐르는 안개 (11-15 사용자: 배경에 블렌더 적용) — Blender 로 만든 이음새 없는 안개(art/fog_tile)를 두 겹으로 다른 속도·방향으로 흘림.
// 저사양 모드에서는 그리지 않음. 그림이 없으면(받기 전) 건너뜀.
let _fogPat = null, _fogSrc = null;
function drawFog(g) {
  const im = IMG.fog_tile; if (!im || !im.naturalWidth) return;
  if (_fogSrc !== im) { const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight; const x = c.getContext("2d");
    x.drawImage(im, 0, 0); x.globalCompositeOperation = "source-in"; x.fillStyle = "#cfd6e6"; x.fillRect(0, 0, c.width, c.height); _fogPat = g.createPattern(c, "repeat"); _fogSrc = im; }
  const t = G.time || 0;
  g.save(); g.fillStyle = _fogPat;
  g.globalAlpha = 0.085; g.translate((t * 14) % 512, (t * 5) % 512); g.scale(2, 2); g.fillRect(-512, -512, RW / 2 + 1024, RH / 2 + 1024); g.restore();
  g.save(); g.fillStyle = _fogPat;
  g.globalAlpha = 0.06; g.translate(-((t * 9) % 512), (t * 7) % 512); g.scale(1.4, 1.4); g.fillRect(-512, -512, RW / 1.4 + 1024, RH / 1.4 + 1024); g.restore();
}
/* 12-27 GPT 결정: 폴드처럼 네모난 화면은 방 위아래가 남아 검은 띠(최대 64px)로 보임 → 방 끝을 뒤집어 이어 붙이고 바깥으로 갈수록 어둡게. 캐릭터 크기·전투 영역은 그대로. 방·화면이 바뀔 때만 그리고 매 프레임은 옆으로 옮기기만 */
let _edge = null;
function edgeBands() {
  const r = G && G.cur, c = r && r.cache, D = view && view.dpr || 1, k = c && view ? view.s / D : 0, top = k ? view.oy / D : 0, side = k ? view.ox / D : 0, V = top > 2, on = (V || side > 2);
  if (!on) { if (_edge && _edge.on) { _edge.on = 0; _edge.box.style.display = "none"; } return; }
  if (!_edge) { const box = document.createElement("div"); box.id = "edgeb"; box.style.cssText = "position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:1"; const mk = () => { const e = document.createElement("canvas"); e.style.cssText = "position:absolute;left:0;top:0"; box.appendChild(e); return e; }; _edge = { box, a: mk(), b: mk() }; cv.parentNode.insertBefore(box, cv.nextSibling); }
  const E = _edge, t = Math.ceil(V ? top : side) + 1, full = Math.ceil((V ? RW : RH) * k), key = (V ? "v" : "h") + t + "|" + full;
  if (!E.on) { E.on = 1; E.box.style.display = ""; }
  if (E.c !== c || E.key !== key) { E.c = c; E.key = key; const S = V ? c.height : c.width, st = Math.min(S, Math.round((t / k) * (S / (V ? RH : RW)))), w = V ? full : t, h = V ? t : full;
    for (const [e, first] of [[E.a, 1], [E.b, 0]]) { const o = first ? 0 : S - st; e.width = w; e.height = h; const x = e.getContext("2d"); x.save(); if (V) { x.translate(0, h); x.scale(1, -1); x.drawImage(c, 0, o, c.width, st, 0, 0, w, h); } else { x.translate(w, 0); x.scale(-1, 1); x.drawImage(c, o, 0, st, c.height, 0, 0, w, h); } x.restore();
      const g = V ? x.createLinearGradient(0, first ? h : 0, 0, first ? 0 : h) : x.createLinearGradient(first ? w : 0, 0, first ? 0 : w, 0); g.addColorStop(0, "rgba(9,8,7,0.1)"); g.addColorStop(0.35, "rgba(9,8,7,0.58)"); g.addColorStop(1, "rgba(9,8,7,0.9)"); x.fillStyle = g; x.fillRect(0, 0, w, h); } E.p = null; }
  const m = Math.round((V ? view.ox : view.oy) / D), far = (V ? cv.clientHeight : cv.clientWidth) - t, q = m + "|" + far; if (E.p !== q) { E.p = q; E.a.style.transform = V ? `translate(${m}px,0)` : `translate(0,${m}px)`; E.b.style.transform = V ? `translate(${m}px,${far}px)` : `translate(${far}px,${m}px)`; }
}
function render() {
  if (!G || !G.cur || !G.p || !G.cur.cache) { if (_edge && _edge.on) edgeBands(); return; }
  if (!base) resize(); updateCam(); edgeBands();
  const hq = glOn(); if (hq) glLayers(); // 11-17 하이엔드: 영웅 층(a)·효과 층(b)에 그리고 GPU 에서 조명·블룸
  let g = hq ? GLR.a : ctx; ctx.imageSmoothingQuality = SMOOTH_Q; if (!hq) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#090807"; g.fillRect(0, 0, cv.width, cv.height); } else ctx.clearRect(0, 0, cv.width, cv.height);
  const shk = SAVE && SAVE.settings.shake === false ? 0 : G.shake * ((SAVE && SAVE.settings.shakeAmt != null) ? SAVE.settings.shakeAmt : 1), tN = G.time * 38, kf = SAVE && SAVE.settings.shake === false ? 0 : 1, sx = (shk ? shk * (Math.sin(tN * 1.07) * 0.62 + Math.sin(tN * 2.31 + 1.3) * 0.38) : 0) + (G.kx || 0) * kf, sy = (shk ? shk * (Math.sin(tN * 1.21 + 2.1) * 0.62 + Math.sin(tN * 2.73 + 0.4) * 0.38) : 0) + (G.ky || 0) * kf; // 11-18 타격감: 매 프레임 무작위 떨림(지저분함) → 부드러운 흔들림 + 때린 방향으로 화면 밀림
  g.setTransform(view.s, 0, 0, view.s, view.ox + sx * view.s, view.oy + sy * view.s);
  g.save(); g.beginPath(); g.rect(0, 0, RW, RH); g.clip();
  const r = G.cur;
  if (!r.needBg && r._lateP && r._lateP.every((k) => IMG[k] && (IMG[k].naturalWidth || IMG[k].width))) buildRoom(r);
  if (r.needBg) { const bg = IMG["room_" + (r.th.bgRoom || r.th.room) + "_" + r.bg], wf = IMG["wall_" + (r.th.bgRoom || r.th.room) + "_front"], pkW = !!(ASSETS.packs && ASSETS.packs[r.th.room] && !PACK.done[r.th.room] && !PACK.base[r.th.room]); if (r._nbT == null) r._nbT = G.time; if (pkW && !r._pkAsk && G.time - r._nbT > 1.5) { r._pkAsk = 1; needPack(r.th.room); } /* 12-12 Fable 9차: 층 묶음 '다 받음' 표시가 안 켜지면 판 내내 임시 바닥 → 1.5초 뒤 층 묶음 통째로 다시 부르고, 바닥·앞벽 그림이 왔으면 4초 뒤엔 그냥 그림 */ if (bg && bg.complete && bg.naturalWidth && (!wf || wf.naturalWidth) && (!pkW || G.time - r._nbT > 4)) { if (pkW && G.time - r._nbT > 4) r._force = 1; buildRoom(r); if (pkW) r.needBg = false; } } /* 12-12 Fable 10차 H: 4초 길은 묶음 조건 빼고 실제 바닥 그림으로 */
  if (!hq) g.drawImage(r.cache, 0, 0, RW, RH);
  if (!(SAVE && SAVE.settings.low)) drawFog(g);
  drawHazards(g, r); drawDoors(g, r);
  if (typeof bandiGround === "function") bandiGround(g); /* 12-14 봉인한 장 가장자리 먹 번짐 */
  for (const z of G.zones) drawZone(g, z);
  { const en = G.tele.filter((t) => !t.friendly && t.t >= 0); G._teleU = en.length > 1; if (G._teleU) { const L = _teleLayer(g); for (const t of en) teleShapeFill(L, t); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 0.15; g.drawImage(L.canvas, 0, 0); g.restore(); } } /* 12-05 Gemini 인게임 검수 "예고선 여러 개가 겹치면 붉은빛이 쌓여 안전한 곳이 안 보임": 적 예고 바탕 칠은 한 장에 합쳐(겹친 곳도 같은 진하기) 한 번만 칠함 */
  for (const t of G.tele) drawTele(g, t); drawSeals(g);
  if (G._teleU) teleUnionInk(g);
  G._teleU = false;
  drawFxGround(g, hq);
  for (const d of G.drops) drawDrop(g, d);
  // 그림자
  const list = G.units.filter((u) => u.alive || (u.kind === "hero" && G.mode === "duel"));
  { const sp = shadowSprite(), th9 = theme() || {}, shM = window.__shM || lookOf(th9.look || th9.room).shM || 1; /* 12-14 층 다시 채점: 5층 밝은 전돌에서 발밑 그림자가 안 보여 스티커처럼 → 층별 그림자 진하기 */ for (const u of list) { const fdy = u.kind === "hero" ? (window.__shDy ?? 7) : 0, MT = u.kind === "hero" && u.alive && !window.__mtOff && MATCH[u.art]; const Ma = ASSETS.meta && ASSETS.meta[u.kind === "hero" ? "spr_" + u.art : u.img], baked = Ma && Ma.anim && Ma.anim.sh, me = u === G.p, w = u.r * (baked ? 0.85 : 1.15) * (me ? 1.15 : 1) * 2 * (window.__shW || LOOK.shW), h = w * shadowK(); if (u.kind !== "hero" && FLYERS.has(u.img) && !window.__noFlyShadow) { const bob = Math.sin((G.time || 0) * 3 + u.x * 0.05) * 0.08; g.globalAlpha = 0.42 - bob; /* 12-10 몬스터 관문 Gemini: 탈불 그림자 더 보이게 */ g.drawImage(sp, u.x - w * 0.34, u.y + u.r * 1.25 - h * 0.3, w * 0.68 * (1 + bob), h * 0.6 * (1 + bob)); continue; } /* 12-10 관문 Gemini: 나는 요괴(박쥐·탈불)는 떨어진 옅은 그림자로 공중에 뜬 걸 보이기 */ g.globalAlpha = Math.min(1, (baked ? 0.5 : 0.52) * (window.__shA || LOOK.shA) * (u.kind === "boss" ? (window.__bossSh || 1) : 1) * (u.kind === "mob" ? Math.min(shM, 1.2) * 0.81 : shM)); /* 12-20 Fable 독립 검수: 요괴 발 그림자 +25% 는 바닥의 0.18~0.24배로 너무 검어 구멍처럼 → 지금의 0.65배(목표 바닥의 0.35~0.45배) */ /* 12-09 세 AI 캐릭터: 넓은 그림자 진하기 통일(가운데 약 0.4) */ if (!MT) { const wk = u.kind === "mob" ? 0.73 : 1; g.drawImage(sp, u.x - w * wk / 2 + 3, u.y + u.r * 0.55 + fdy - h * wk / 2 + 1, w * wk, h * wk); } /* 12-20 Fable: 요괴 그림자 폭 몸의 1.5배 → 1.1배 */ if (MT && u.atkAnim > 0 && !window.__ftOff && MATCH_FEET[u.art] && (MATCH_FEET[u.art][u._ftK] || [])[u._ftF]) { const F = MATCH_FEET[u.art][u._ftK][u._ftF], k = u._ftS, x1 = F[0] * k, y1 = F[1] * k, x2 = F[2] * k, y2 = F[3] * k, D = Math.hypot(x2 - x1, y2 - y1), tk = window.__fta ?? 0.6 /* 01-01 Fable 18차: 벌린 다리 그림자가 대각선으로 길게 삐져나옴 → 기울기 0.6배, 폭은 두 발 가로 사이+40. 0 이면 앞발이 그림자 밖 */, W = Math.max(MT.bw * 1.2, tk < 1 ? Math.abs(x2 - x1) + 40 : D / 0.84 + 34 - 22 * Math.abs(y2 - y1) / (D + 1)), Hh = Math.min(W * MT.sh, 40), a = Math.atan2(y2 - y1, x2 - x1) * tk * Math.min(1, Math.max(0, (D - 24) / 24)), X = u.x + (x1 + x2) / 2, Y = unitFootY(u) + (y1 + y2) / 2 - 3; g.save(); g.translate(X, Y); g.rotate(a); g.globalAlpha = MT.sa; g.drawImage(contactSprite(), -W / 2, -Hh / 2, W, Hh); g.globalAlpha = MT.ca; if (D > 44) { const c = 34, ax = (x2 - x1) / 2, ay = (y2 - y1) / 2; g.rotate(-a); /* 01-01 발밑 짙은 심은 그림자 기울기와 상관없이 실제 두 발 자리에 */ g.drawImage(contactSprite(), -ax - c / 2, -ay - c * 0.25, c, c * 0.5); g.drawImage(contactSprite(), ax - c / 2, ay - c * 0.25, c, c * 0.5); } else g.drawImage(contactSprite(), -W * 0.31, -Hh * 0.31, W * 0.62, Hh * 0.62); g.restore(); } else if (MT) { /* 12-29 디렉터 안 ①: 발 가운데 바로 아래(0~2px), 폭 = 캐릭터 폭 1.1~1.3배, 세로 0.35~0.45배, 진하기 0.45~0.65 */ const st3 = u._ftS && (/^(?:idle|walk)/.test(u._ftK || "") && (MATCH_STAND[u.art] || {})[(u._ftK || "").replace(/^(?:idle|walk)_?/, "")]) || [0, 0], sx3 = u.x + st3[0] * u._ftS || u.x, sy3 = unitFootY(u) + (st3[1] ? st3[1] * u._ftS : MT.sy); const cw3 = MT.bw * (u.atkAnim > 0 ? 1.3 : MT.sw) /* 12-29 Fable 6차: 다리 벌린 공격 칸은 디렉터 범위 위쪽 1.3배 */, ch3 = cw3 * MT.sh; g.globalAlpha = MT.sa; g.drawImage(contactSprite(), sx3 - cw3 / 2, sy3 - ch3 / 2, cw3, ch3); if (MT.ca) { /* 12-29 Fable 2차 '고른 타원 한 장이라 발밑 심이 없음': 발 바로 밑 0.62배 폭 진한 심. 12-31 실제 화면으로 재니 겹쳐서 0.72 → sa 0.54·ca 0.25 로 0.65 이하 */ g.globalAlpha = MT.ca; g.drawImage(contactSprite(), sx3 - cw3 * 0.31, sy3 - ch3 * 0.31, cw3 * 0.62, ch3 * 0.62); } } else if (u.alive) { const lk9 = u.kind === "mob" ? Math.min(1, (u._bobL || 0) / 5) : 0; /* 12-14 슬라임 떠 보임: 요괴가 걸으며 위로 뜨는 만큼 접촉 그림자 작고 옅게(뛰는 것으로 읽힘), 영웅은 12-12 값 그대로 */ g.globalAlpha = (u.kind === "mob" ? Math.min(1, 0.45 * Math.min(shM, 1.2)) : Math.min(1, (window.__noBounce ? (baked ? 0.35 : 0.55) : (window.__shCa ?? 0.55)) * shM)) * (1 - 0.45 * lk9); /* 12-20 Fable 2차: 요괴 접촉 그림자 가운데가 바닥의 0.14~0.27배로 구멍처럼 → 0.30·층 배수 상한 1.2 */ /* 12-22 사용자 결정: Gemini 0.45 (Fable 0.30 과 갈려 디렉터가 고름) */ /* 12-06 세 AI: 접촉 그림자 진하게 · 12-09 모두 같은 값(가운데 약 0.43) */ { const cw2 = w * 0.44 * (window.__shC || LOOK.shC) * (1 - 0.3 * lk9), ch2 = h * 0.48 * (window.__shC || LOOK.shC) * (1 - 0.3 * lk9); g.drawImage(sp, u.x - cw2 / 2, u.y + u.r * 0.55 + fdy - ch2 / 2, cw2, ch2); } } /* 12-06 벤치마크 1번 "캐릭터가 바닥에 얹힘": 넓은 그림자는 빛(왼쪽 위) 반대로 살짝 밀고 + 발이 닿는 곳 진한 작은 그림자(두 겹) */ if (me && u.alive) { const R = u.r * 1.25, y0 = u.y + u.r * 0.55 + fdy, rk = MATCH[u.art] && !window.__mtOff ? 0.12 : 1 /* 12-29 Fable 6차 얇은 원 테 → 0.12, 3차: 강휘 그림자 둘레 원 선이 말판처럼 읽힘 → 0.35배 */, br = (0.5 + 0.12 * Math.sin(G.time * 3)) * rk; g.save(); g.globalAlpha = (0.3 + 0.05 * Math.sin(G.time * 3)) * rk; g.lineCap = "round"; g.strokeStyle = MATCH[u.art] && !window.__mtOff ? "#5e3428" : "#b8462c"; /* 12-29 Fable 2차: 강휘 그림자 둘레 주황 고리가 말판처럼 보임 → 먹갈색 */ /* 12-06 종이인형: 두꺼운 링 → 얇은 반투명 */ /* 12-02 Gemini 9차 "네온 원형": 인주색 붓 두 획(굵게→가늘게) */ for (const [a0, a1, lw] of [[0.35, 2.2, 1.6], [2.2, 4.0, 1.3], [4.0, Math.PI * 2 - 0.35, 1.0]]) { g.lineWidth = lw; g.beginPath(); g.ellipse(u.x, y0, R, R * ringK(), 0, a0, a1); g.stroke(); } g.globalAlpha = br * 0.25; g.lineWidth = 1.0; g.strokeStyle = "#f3d9a4"; g.beginPath(); g.ellipse(u.x, y0, R + 4, (R + 4) * ringK(), 0, Math.PI + 0.5, Math.PI * 2 + 0.2); g.stroke(); g.restore(); } } g.globalAlpha = 1; } /* 12-02 내 영웅 발밑 주홍 붓 고리 (전투 중 위치 찾기, Gemini 4차) */ // 12-02 부드러운 발밑 그림자(가운데 진하게) — 캐릭터가 바닥에서 떠 보이지 않고 위치가 또렷하게 (Gemini 검수)
  // 소품(기둥 등)과 캐릭터를 아래쪽(y) 순서로 그려 앞뒤가 겹쳐 보이게 (2.5D)
  const props = r.obs.filter((o) => !o.inv && IMG[o.prop]).map((o) => ({ prop: o, y: propFootY(o) })); /* 12-08 정렬 기준 = 그리는 발 위치 */
  { const sp3 = shadowSprite(); for (const pr of props) { const o = pr.prop, im3 = IMG[o.prop], M3 = ASSETS.meta && ASSETS.meta[o.prop], W3 = im3 && im3.naturalWidth ? im3.naturalWidth * (M3 ? o.r * 4.6 * M3.s : (o.r * 4.6) / im3.naturalHeight) : 1e9, w = Math.min(o.r * 3.4, W3 * 0.9), h = o.r * 1.35 * (w / (o.r * 3.4)); /* 12-14 Gemini 4층 "슬라임이 떠 있음": 버섯처럼 그림 폭이 좁은 소품도 r×3.4 넓은 그림자가 옆으로 번져 그 위에 선 요괴가 떠 보임 → 그림 폭 90% 까지만 */ if (propBaseShadow(g, o)) continue; g.globalAlpha = 0.85; g.drawImage(sp3, o.x + 12 - w / 2, o.y + o.r * 0.35 - h / 2, w, h); g.globalAlpha = 0.75; g.drawImage(sp3, o.x + 3 - o.r, o.y + o.r * 0.32 - o.r * 0.34, o.r * 2, o.r * 0.68); /* 12-14 Gemini "좌대 아래 접지 그림자 얇아 떠 앉음" 0.4→0.75 */ } g.globalAlpha = 1; } /* 12-05 Gemini 인게임 검수 "소품이 딱딱한 타원 위에 얹힌 스티커": 부드러운 그림자 + 바닥에 닿는 진한 곳 */
  { const sp2 = shadowSprite(); g.globalAlpha = 0.3; for (const pr of G.projs) { if (pr.petShot) continue; const w = Math.max(14, pr.r * 2.2), h = w * 0.34; g.drawImage(sp2, pr.x - w / 2 + 5, pr.y + 15 - h / 2, w, h); } g.globalAlpha = 1;
    if (!(SAVE && SAVE.settings.low)) { g.save(); g.globalCompositeOperation = "lighter"; for (const pr of G.projs) { if (pr.petShot || pr.team === 1) continue; const ck = pr.cid ? "cvfx_" + pr.cid + "_proj" : null, rgb = (ck && IMG[ck] && fxAvgCol(ck)) || (pr.col && pr.col[0] === "#" ? hexRGB(calmCol(pr.col)).map((v) => Math.round(v * 255)).join(",") : null); if (!rgb) continue; const R = Math.max(38, pr.r * 3.2), a0 = hq ? 0.2 : 0.3; g.save(); g.translate(pr.x, pr.y + 16); g.scale(1, 0.42); g.drawImage(gradSprite("pj" + rgb + a0, [[0, `rgba(${rgb},${a0})`], [1, `rgba(${rgb},0)`]]), -R, -R, 2 * R, 2 * R); g.restore(); } g.restore(); } } /* 12-05 Gemini "여우비 불꽃 탄이 바닥에 안 붙고 뜸": 내 탄 아래 바닥에 탄 색 빛(탄이 바닥을 비춤) */ /* 12-05 Gemini 인게임 검수 "탄이 바닥과 따로 뜸": 탄 아래 옅은 그림자(빛은 왼쪽 위) */
  /* 12-28 쓰러지는 몸이 효과 층에 그려져 방 조명을 못 받고 하얗게 뜨던 것 → 캐릭터와 같은 층에서 앞뒤 순서대로 */
  const order = list.concat(props, (r._occ || []).map((o) => ({ occ: o, prop: 1, y: o.fy })));
  for (const f of G.fx) if (fxDead(f) && !f._hide && _fxOnScr(f)) order.push(f._ord || (f._ord = { dead: f, prop: 1, y: f.y + (f.r || 0) * LOOK.footUnit }));
  order.sort((a, b) => (a.prop ? a.y : unitFootY(a)) - (b.prop ? b.y : unitFootY(b)));
  if (hq) GLR.occOn = true;
  for (const u of order) { if (u.occ) drawOcc(g, u.occ); else if (u.dead) { deadShadow(g, u.dead); drawFx(g, u.dead); } else if (u.prop) drawProp(g, u.prop); else drawUnit(g, u); }
  GLR.occOn = false;
  if (!hq && !(SAVE && SAVE.settings.low) && typeof GL_GRADE !== "undefined" && !window.__noBounce) { const gr0 = GL_GRADE[theme().look || theme().room]; if (gr0) { /* 12-06 세 AI 인게임 검수(보통 화질 스티커 7.2~7.5): 발밑~허리에 층 바닥색 반사·접촉 어둠(곱하기) — 캐릭터·적·소품 아랫부분이 바닥색에 물들게 */
    const c = gr0[0].map((v) => Math.round(Math.min(1, v) * 135)); g.save(); g.globalCompositeOperation = "multiply";
    for (const u of order) { if (u.occ || (!u.prop && !u.alive)) continue; const o = u.dead || u.prop || u; const R = u.prop && !u.dead ? o.r * 1.5 : o.r * 1.35, cy = o.y + o.r * (u.prop && !u.dead ? 0.1 : 0.25); const spM = gradSprite("mul" + c.join(","), [[0, `rgba(${c.join(",")},0.55)`], [0.55, `rgba(${c.join(",")},0.28)`], [1, `rgba(${c.join(",")},0)`]]); /* 12-08 한 장 그림 재사용(둥근 빛을 타원으로 자른 모양 그대로) */ g.save(); g.beginPath(); g.ellipse(o.x, cy + R * 0.35, R, R * 0.8, 0, 0, 7); g.clip(); g.drawImage(spM, o.x - R, cy + R * 0.35 - R, 2 * R, 2 * R); g.restore(); }
    g.restore(); } }
  if (hq) { drawLampBodies(g, r); g.restore(); g = GLR.b; g.setTransform(view.s, 0, 0, view.s, view.ox + sx * view.s, view.oy + sy * view.s); g.save(); g.beginPath(); g.rect(0, 0, RW, RH); g.clip(); } // 여기부터 스스로 빛나는 효과·글자 층
  if (G._spg) { for (const s0 of G._spg) { g.save(); g.globalAlpha = s0.a; glowDot(g, s0.x, s0.y, 60, "#c8a878"); g.restore(); } G._spg = null; }
  for (const o of G.orbs) { if (Number.isFinite(o.x) && Number.isFinite(o.y)) glowDot(g, o.x, o.y, 13, o.col); }
  if (typeof bandiDraw === "function") bandiDraw(g); /* 12-14 반디 빛 */
  for (const pr of G.projs) drawProj(g, pr);
  { const grp = {}; for (let i = G.fx.length - 1; i >= 0; i--) { const f = G.fx[i]; if (f.k !== "sig" && f.k !== "ring" && f.k !== "aura") { f._hide = false; continue; } const key = f.k + "|" + (f.key || f.col || "") + "|" + Math.round(f.x / 50) + "|" + Math.round(f.y / 50); grp[key] = (grp[key] || 0) + 1; f._hide = grp[key] > 2; } } /* 12-03 같은 자리에 같은 효과가 여러 번(칼춤 연무 6번) 겹치면 하얗게 날아가 영웅이 안 보임 → 가장 최근 2개만 그림 */
  if (!hq && !(SAVE && SAVE.settings.low) && _fxNearMe()) { const L = _fxLayer(g); for (const f of G.fx) if (!f._hide && f.k !== "step" && !fxDead(f) && _fxOnScr(f)) drawFx(L, f); _meHole(L); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.drawImage(L.canvas, 0, 0); g.restore(); }
  else for (const f of G.fx) if (!f._hide && f.k !== "step" && !fxDead(f) && _fxOnScr(f)) drawFx(g, f);
  if (hq && G.p && G.p.alive && G.fx.length) _meHole(g); /* 12-03 내 영웅은 늘 보이게(상업작 공통): 효과 층(b)에서만 영웅 몸 자리를 반쯤 비움 */
  if (hq) drawAtmo(g, r);
  { g.save(); g.globalCompositeOperation = "lighter"; for (const pt of G.parts) { if (!pt.ws || !_ptOnScr(pt)) continue; const k = 1 - pt.t / pt.max, R = pt.s * (1 + (1 - k) * 0.8), wob = Math.sin(pt.t * 9 + pt.x) * 2;
      g.globalAlpha = k * _meDim(pt); g.drawImage(gradSprite("ws" + pt.wc, [[0, "rgba(255,255,255,0.9)"], [0.25, `rgba(${pt.wc},0.7)`], [1, `rgba(${pt.wc},0)`]]), pt.x + wob - R * 3, pt.y - R * 3, R * 6, R * 6); } g.globalAlpha = 1; g.restore(); }
  for (const pt of G.parts) { if (pt.sp || pt.ws || !_ptOnScr(pt)) continue; g.globalAlpha = 1 - pt.t / pt.max; g.fillStyle = pt.col; const sp2 = Math.hypot(pt.vx, pt.vy), el = Math.min(2.2, 1 + sp2 / 160); g.beginPath(); g.ellipse(pt.x, pt.y, pt.s * 0.55 * el, pt.s * 0.5, sp2 > 1 ? Math.atan2(pt.vy, pt.vx) : 0, 0, 6.2832); g.fill(); } g.globalAlpha = 1; /* 12-03 4차 Gemini: 네모 입자 → 움직이는 쪽으로 늘어진 먹물 방울 */
  g.save(); g.lineCap = "round"; let _dk = null; for (const pt of G.parts) { if (!pt.sp || !pt.ink || !_ptOnScr(pt)) continue; if (_dk === null) _dk = INK_DARK.has(theme().room) || roomDark(); /* 12-15: 어두운 층(3~5층·어두운 방)은 검은 먹물이 바닥에 묻힘 → 먹 대신 한지빛 */ const k = 1 - pt.t / pt.max, r = pt.s * (0.65 + k * 0.8), c = _dk && pt.col === "rgb(30,22,16)" ? "rgb(206,190,162)" : pt.col; g.globalAlpha = Math.min(1, k * 1.1); g.strokeStyle = g.fillStyle = c; g.lineWidth = r * 0.95; g.beginPath(); g.moveTo(pt.x, pt.y); g.lineTo(pt.x - pt.vx * 0.026, pt.y - pt.vy * 0.026); /* 12-15 Gemini 블라인드 2차: 타격 읽힘 6.8<7.7 → 옛 불꽃과 같은 개수·더 굵게 */ g.stroke(); g.beginPath(); g.arc(pt.x, pt.y, r * 0.75, 0, 7); g.fill(); } g.restore(); /* 12-15 먹 영웅 먹물 튐: 먹 2 : 주홍 1 */
  g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round"; // 11-17 타격 불꽃: 빛나는 줄
  for (const pt of G.parts) { if (!pt.sp || pt.ink || !_ptOnScr(pt)) continue; const k = 1 - pt.t / pt.max, r = pt.s * (0.55 + k * 0.75); g.globalCompositeOperation = pt.col === "#4a3c2c" ? "source-over" : "lighter"; /* 01-01 Fable 19차 '발밑 노란 점': 방향 바꿀 때 흙먼지 4알이 한자리에서 빛 더하기로 겹쳐 불빛처럼 보임 → 흙은 보통 합성 */ g.globalAlpha = k * _meDim(pt); g.strokeStyle = g.fillStyle = pt.col; g.lineCap = "round"; g.lineWidth = r * 0.9; g.beginPath(); g.moveTo(pt.x, pt.y); g.lineTo(pt.x - pt.vx * 0.018, pt.y - pt.vy * 0.018); g.stroke(); g.beginPath(); g.arc(pt.x, pt.y, r * 0.85, 0, 7); g.fill(); } /* 12-02 먹물 튐 모양 */
  g.restore();
  if (hq) {} else if (!(SAVE && SAVE.settings.low)) drawLight(g, r); else if (curseOn("dark")) drawDarkLow(g); // 저사양 모드에서도 어둠의 저주가 보이게
  drawSeals(g, true);
  { const th8 = theme(), L8 = th8 && lookOf(th8.look || th8.room); G._numCol = L8 && L8.numCol; }
  for (const t of G.texts) { // 11-17 하이엔드 숫자: 튀어나왔다 자리 잡음, 치명타는 금빛 그라디언트·빛
    const pop = t.num ? 1 + (t.big ? 0.9 : 0.35) * Math.max(0, 1 - t.t / 0.11) - 0.12 * Math.max(0, Math.min(1, (t.t - 0.11) / 0.1)) * (1 - Math.min(1, t.t / 0.4)) : 1, sz = t.size * pop;
    g.globalAlpha = t.num ? (t.t < fx9("hold") ? 1 : Math.max(0, 1 - (t.t - fx9("hold")) / (fx9("life") - fx9("hold")))) : Math.min(1, 1.6 - t.t * 1.6); /* 12-09 세 AI: 숫자는 또렷이 유지 후 빠르게 사라짐 */ if (t.num && t.col !== "#ff6a6a" && _numOnMe(t)) g.globalAlpha *= 0.5; g.font = t.num && !window.__oldNum ? `400 ${Math.round(sz * 1.08)}px "Song Myung", "Hahmlet", serif` : `${t.big ? 900 : 700} ${sz}px "Hahmlet", "Do Hyeon", serif`; /* 12-10 관문: 피해 숫자 붓글씨체 */ /* 12-01 붓글씨 계열 숫자(메인 화면 글꼴과 같은 함렛) */ g.textAlign = "center"; g.lineJoin = "round"; g.lineWidth = t.big ? 5.5 : t.num ? (typeof glOn === "function" && glOn() ? 4.5 : 4) : 5; g.strokeStyle = "rgba(16,11,8,0.88)";
    const jx = t.big && t.t < 0.15 ? rnd(-2, 2) : 0;
    if (t.em === undefined) { const sp = typeof emoSplit === "function" && !t.num ? emoSplit(t.s) : [null, t.s]; t.em = sp[0] ? emoImg(sp[0]) : null; if (sp[0]) t.s = sp[1]; if (typeof noEmo === "function" && !t.num) t.s = noEmo(t.s); }
    if (t.em && t.em.naturalWidth) { const S = sz * 1.25, w = g.measureText(t.s).width; g.drawImage(t.em, t.x + jx - w / 2 - S - 2, t.y - S * 0.82, S, S); }
    g.strokeText(t.s, t.x + jx, t.y);
    if (t.big && t.num) { const gr = g.createLinearGradient(0, t.y - sz * 0.8, 0, t.y); if (window.__oldNum) { gr.addColorStop(0, "#fff6c8"); gr.addColorStop(0.5, t.col); gr.addColorStop(1, "#d8701a"); g.shadowColor = "rgba(255,170,40,0.9)"; g.shadowBlur = 14; } else { gr.addColorStop(0, "#e8b25a"); gr.addColorStop(0.55, "#c8432a"); gr.addColorStop(1, "#8e2a1b"); g.shadowBlur = 0; } g.fillStyle = gr; } /* 12-10 관문: 치명타 숫자 금빛 광택·빛번짐 → 주홍 인주 */
    else g.fillStyle = t.num && (window.__numCol || G._numCol) && t.col === "#f3e2c0" ? (window.__numCol || G._numCol) : pigment(t.col); /* 12-18 부서회의 2번: 층 바닥이 밝으면 흰 피해 숫자를 층 색(FLOOR_LOOK.numCol)으로 — 보통 피해(#f3e2c0)만, 치명·지속은 그대로 */
    g.fillText(t.s, t.x + jx, t.y); g.shadowBlur = 0; } g.globalAlpha = 1;
  // 클릭 표시
  drawAim(g); drawItemInfo(g); if (G.mode !== "dev" && G.mode !== "practice") drawGuide(g);
  if (G.cur.devLabel) { g.save(); g.font = '24px "Do Hyeon"'; g.textAlign = "center"; g.fillStyle = "rgba(255,226,160,0.85)"; const dim = IMG.emo_tools; if (dim && dim.naturalWidth) { const tw = g.measureText(G.cur.devLabel).width; g.drawImage(dim, RW / 2 - tw / 2 - 40, BT + 12, 34, 34); g.fillText(G.cur.devLabel, RW / 2 + 4, BT + 40); } else g.fillText(G.cur.devLabel, RW / 2, BT + 40); g.restore(); }
  if (G.target && G.target.alive && !G.client) { const t = G.target, R = t.r + 22, a = G.time * 2; g.save(); g.strokeStyle = "#ff5a4d"; g.lineWidth = 3; g.shadowColor = "#ff5a4d"; g.shadowBlur = 10;
    for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(t.x, t.y + t.r * 0.4, R, R * 0.5, 0, a + i * Math.PI / 2, a + i * Math.PI / 2 + 0.9); g.stroke(); } g.restore(); }
  else if (G.target && !G.target.alive) G.target = null;
  drawOffscreen(g);
  g.restore();
  if (!hq) look2d(g); /* 12-09 세 AI 성능·화질 통합안: 보통·절전 화질도 고화질과 같은 게임처럼(측정 목표 밝기 90~104·채도 72~90·B/R 0.66~0.73) */
  g.setTransform(base.s, 0, 0, base.s, base.ox, base.oy); // 글자 띠는 화면 기준 (확대와 상관없이 같은 자리·크기)
  if (G.banner) drawBanner(g, G.banner);
  if (G.codexNote && G.banner && G.time - G.codexNote.t0 < 0.3) G.codexNote.t0 = G.time;
  if (G.codexNote && G.time - G.codexNote.t0 < (G.codexNote.dur || 2.2) + 0.4) drawCodexNote(g, G.codexNote);
  if (G.trans) { g.setTransform(1, 0, 0, 1, 0, 0); inkTrans(g, clamp(G.trans.mode === "out" ? 1 - G.trans.t / G.trans.max : G.trans.t / G.trans.max, 0, 1)); }
  if (hq) glRender(r, sx, sy);
  if (false) { const k = G.trans.mode === "out" ? 1 - G.trans.t / G.trans.max : G.trans.t / G.trans.max; g.fillStyle = `rgba(0,0,0,${clamp(k, 0, 1)})`; g.fillRect(0, 0, RW, RH); }
}
function drawHazards(g, r) {
  for (const h of r.haz) {
    const im = IMG["trap_" + h.kind];
    if (im && im.naturalWidth) {
      g.save();
      if (h.kind === "spike") { g.globalAlpha = 1; g.filter = h.up ? "none" : "brightness(0.55)"; }
      if (h.kind === "lava" || h.kind === "soul") { const gl = g.createRadialGradient(h.x, h.y, 5, h.x, h.y, h.rx * 1.3); gl.addColorStop(0, h.kind === "lava" ? "rgba(220,110,50,0.22)" : "rgba(170,186,176,0.16)" /* 12-14 함정 수묵화로 새로: 분홍 빛 → 옅은 먹 안개, 용암 빛도 한 단계 낮춤 */); gl.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gl; g.fillRect(h.x - h.rx * 1.4, h.y - h.rx * 1.4, h.rx * 2.8, h.rx * 2.8); }
      const pul = h.kind === "lava" || h.kind === "soul" || h.kind === "poison" ? 1 + Math.sin(G.time * 3 + h.x) * 0.03 : 1;
      { const _f = h.kind === "spike" ? null : tinted(im, "trap_" + h.kind, matchFilter(im, "trap_" + h.kind, theme(), G.cur, h.kind === "lava" ? 0.8 : 0.88, "none")); /* 12-14 리터치 Gemini "용암 빛 과함·얼음 채도 차가움" → 함정도 소품처럼 그 층 바닥 밝기·채도에 맞춤 */ g.drawImage(_f || im, h.x - h.rx * pul, h.y - h.ry * pul, h.rx * 2 * pul, h.ry * 2 * pul); }
      g.restore(); continue;
    }
    const col = h.kind === "lava" ? ["rgba(255,120,30,0.95)", "rgba(120,20,0,0.9)"] : ["rgba(140,220,90,0.75)", "rgba(40,70,30,0.85)"];
    const gr = g.createRadialGradient(h.x, h.y, 5, h.x, h.y, h.rx); gr.addColorStop(0, col[0]); gr.addColorStop(1, col[1]);
    g.fillStyle = gr; g.beginPath(); g.ellipse(h.x, h.y, h.rx, h.ry, 0, 0, 7); g.fill();
  }
}
// 3D 문 그림 (닫힘/열림). 열림 정도를 부드럽게 바꿔 문이 열리고 닫히는 모습이 보이게 (사용자 요청 11-10)
function drawDoors(g, r) {
  const th = r.th || FLOORS[0], dk = th.bgRoom && IMG["door_" + th.bgRoom] ? th.bgRoom : th.room, dc = IMG["door_" + dk], dop = IMG["door_" + dk + "_open"]; /* 12-18 Fable round33: 장마다 문(door_h1 집 살문) — 없으면 옛 층 문 */
  if (dc && dc.naturalWidth && dop && dop.naturalWidth) return drawDoors3D(g, r, dc, dop);
  return drawDoorsFlat(g, r);
}
function drawDoors3D(g, r, dc, dop) {
  /* 12-25 D5: 2층 문만 채도 0.54(바닥 0.11, 다른 층 문 0.18~0.42)라 네온처럼 튐(GPT·Gemini 공통) → 채도만 낮춤 */
  const dSt = window.__doorSat === 0 ? null : imgStat(dc, "doorS_" + ((r.th || FLOORS[0]).bgRoom || "") + (r.th || FLOORS[0]).room), dSa = dSt && dSt.S > 0.45 ? `saturate(${(0.24 / dSt.S).toFixed(2)})` : "", dcT = dSa ? tinted(dc, "door_" + (r.th || FLOORS[0]).room + "_c", dSa) : dc, dopT = dSa ? tinted(dop, "door_" + (r.th || FLOORS[0]).room + "_o", dSa) : dop;
  const locked = roomLocked() || G.mode === "duel";
  r.doorK = r.doorK || {};
  for (const dk in r.links) {
    const t = G.rooms.get(r.links[dk]);
    const prev = r.doorK[dk] == null ? (locked ? 0 : 1) : r.doorK[dk];
    const k = clamp(prev + (locked ? -1 / 60 * 4 : 1 / 60 * 1.4), 0, 1);
    if (prev === 0 && k > 0) sfx("door");
    if (prev > 0.6 && k === 0 && G.roomT > 0.2) { G.shake = Math.max(G.shake, 5); sfx("door"); }
    r.doorK[dk] = k;
    // 문 크기: 위쪽 문은 벽 높이만큼, 옆·아래 문은 벽 두께에 맞게 눌러서
    const W = dk === "N" ? 200 : 170, H = dk === "N" ? Math.min(W * dc.naturalHeight / dc.naturalWidth, BT + 14) : dk === "S" ? RH - BB + 14 : BL + 14;
    const pos = { N: [RW / 2, BT + 8, 0], S: [RW / 2, BB - 8, Math.PI], W: [BL - 8, RH / 2 + 20, -Math.PI / 2], E: [BR + 8, RH / 2 + 20, Math.PI / 2] }[dk];
    const sh = k > 0 && k < 1 ? Math.sin(G.time * 40) * 1.5 : 0;
    g.save(); g.translate(pos[0] + sh, pos[1]); g.rotate(pos[2]);
    // 문 그림의 아래쪽(문턱)이 방 쪽을 향하게: 기준점은 문턱 가운데
    g.globalAlpha = 1; g.drawImage(dcT, -W / 2, -H, W, H);
    if (k > 0) { g.globalAlpha = k; g.drawImage(dopT, -W / 2, -H, W, H); }
    g.globalAlpha = 1;
    // 다음 방 종류 색 (열렸을 때만 문턱에 은은하게), 잠기면 붉은 빛
    const col = !t ? "#a0784a" : t.visited ? "#8a8090" : t.type === "boss" && (t.mid || (G.mode === "story" && G.stage < STAGES_PER_FLOOR)) ? "#ff9a3d" : ({ exit: "#fff2b0", boss: "#ff4d4d", treasure: "#ffc84a", shop: "#5fc8ff", rest: "#7fe08a", elite: "#dbafc1" }[t.type] || "#a0784a");
    // 방 종류 표식 (3D 엠블럼, 사용자 요청 11-11: 우두머리·중간 우두머리·상점·우물·보물·정예·출구 구분)
    const sk = !t || t.visited ? null : t.type === "boss" ? (t.mid || (G.mode === "story" && G.stage < STAGES_PER_FLOOR) ? "mid" : "boss") : t.trial ? "trial" : { exit: "exit", treasure: "treasure", shop: "shop", rest: "rest", elite: "elite", event: "event" }[t.type];
    const si = sk && IMG["sign_" + sk]; // 11-20 괴이한 방·시련의 방도 그린 표식 (예전 이모지)
    if (si && si.naturalWidth) {
      g.save(); g.translate(0, dk === "S" ? 118 : 96); g.rotate(-pos[2]); g.globalAlpha = locked ? 0.6 : 0.6 + k * 0.4; /* 12-14 디렉터 "엽전 등이 떠 보임": 아래 문 표식이 바닥 그림의 난간 기둥 위에 얹혀 보이던 것 → 바닥 쪽으로 더 들이고 바닥 그림자 */
      const S = sk === "boss" ? 84 : 70, bob = Math.sin(G.time * 2.4 + pos[2]) * 3, sc = S / Math.max(si.naturalWidth, si.naturalHeight);
      { const sp = shadowSprite(), sw = S * 0.8 - bob, shh = sw * 0.3; g.save(); g.globalAlpha = 0.75; g.drawImage(sp, -sw / 2, S * 0.5 + 10 - shh / 2, sw, shh); g.restore(); }
      g.shadowColor = "rgba(0,0,0,0.55)"; g.shadowBlur = 6; g.shadowOffsetY = 3; /* 12-14 디렉터 "문의 표식이 너무 별로": 금빛 후광 빼고 낡은 목패(art/sign_*, tools/door_signs1214.py)에 먹 그림자만 */
      g.drawImage(si, -si.naturalWidth * sc / 2, -si.naturalHeight * sc / 2 + bob, si.naturalWidth * sc, si.naturalHeight * sc); g.restore();
    }
    { const rk = t && !t.visited && !t.trial && roomRw(t), ri = rk && (IMG[ROOM_RW[rk].img] && IMG[ROOM_RW[rk].img].naturalWidth ? IMG[ROOM_RW[rk].img] : IMG[ROOM_RW[rk].alt]); /* 12-02 문 보상 표식 */
      if (ri && ri.naturalWidth) { g.save(); const _two = si && si.naturalWidth, _d0 = dk === "S" ? 118 : 96; g.translate(_two ? 30 : 0, _two ? _d0 + 22 : _d0); g.rotate(-pos[2]); g.globalAlpha = locked ? 0.55 : 0.75 + k * 0.25; const bob = Math.sin(G.time * 2.4 + pos[2]) * 3, S = _two ? 30 : 38, sc = S / Math.max(ri.naturalWidth, ri.naturalHeight);
        /* 12-14 디렉터: 금테 둥근 판이 방 표식 아래 하나 더 → "골드메달 2개" → 판·금테 빼고, 방 표식이 있으면 목패 오른쪽 아래에 작게 붙임, 없으면 옅은 먹 번짐 위에 */ if (_two) { g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 5; g.shadowOffsetY = 2; } else { const gr = g.createRadialGradient(0, bob, 4, 0, bob, 26); gr.addColorStop(0, "rgba(16,11,8,0.55)"); gr.addColorStop(1, "rgba(16,11,8,0)"); g.fillStyle = gr; g.beginPath(); g.arc(0, bob, 26, 0, 7); g.fill(); }
        g.drawImage(ri, -ri.naturalWidth * sc / 2, bob - ri.naturalHeight * sc / 2, ri.naturalWidth * sc, ri.naturalHeight * sc); g.restore(); } }
    if (si && si.naturalWidth) { /* 위에서 그림 */ }
    else if (t && !t.visited && (t.type === "event" || t.trial)) { // 11-18 괴이한 방·시련의 방도 문 너머 미리보기 (Hades 문 보상 표식 재해석)
      g.save(); g.translate(0, 58); g.rotate(-pos[2]); g.globalAlpha = locked ? 0.6 : 0.65 + k * 0.35; const bob = Math.sin(G.time * 2.4 + pos[2]) * 3, cc = t.trial ? "#ffd84a" : "#e0baca";
      const gr = g.createRadialGradient(0, bob, 2, 0, bob, 34); gr.addColorStop(0, cc + "cc"); gr.addColorStop(1, cc + "00"); g.fillStyle = gr; g.beginPath(); g.arc(0, bob, 34, 0, 7); g.fill();
      { const di = IMG[t.trial ? "sign_trial" : "emo_ghost"]; if (di && di.naturalWidth) g.drawImage(di, -22, bob - 22, 44, 44); else { g.font = "34px serif"; g.textAlign = "center"; g.fillText(t.trial ? "⏳" : "👻", 0, bob + 12); } } g.restore();
    }
    if (k > 0.5) { g.globalAlpha = (k - 0.5) * 2 * 0.9;
      const ic = si && si.naturalWidth ? "" : !t || t.visited ? "" : t.type === "boss" ? "☠" : { exit: "⇣", treasure: "✦", shop: "⚖", rest: "♨", elite: "⚔" }[t.type] || "";
      if (ic) { g.rotate(-pos[2]); g.font = "26px sans-serif"; g.textAlign = "center"; g.fillStyle = col; g.fillText(ic, 0, 8); } }
    else if (locked && G.mode !== "duel") { /* 12-12 제1차 부서회의: 뜻 모를 새빨간 깜빡임 타원(#ff3b30) → 문에 붙은 봉인 부적(한지+주홍 획), 숨 쉬듯 천천히 */ const pw = Math.max(14, W * 0.17), ph = Math.max(30, H * 0.46), cy = -H * 0.47, br = 0.82 + Math.sin(G.time * 2.2) * 0.12; g.save(); g.globalAlpha = br; g.translate(0, cy); g.rotate(Math.sin(G.time * 1.3) * 0.03); { const ds = IMG.door_seal; if (ds && ds.naturalWidth) { /* 12-14 디렉터 "저 부적 너무 별로": 코드로 그린 네모+주홍 획(가짜 글자처럼 읽힘) → 수묵 그림 부적(art/door_seal.webp, tools/door_seal1214.py) */ const dh = Math.max(40, H * 0.62), dw = dh * ds.naturalWidth / ds.naturalHeight; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 4; g.shadowOffsetY = 2; g.drawImage(ds, -dw / 2, -dh / 2, dw, dh); g.restore(); } else { g.fillStyle = "rgba(10,8,6,0.35)"; g.fillRect(-pw / 2 + 2, -ph / 2 + 3, pw, ph); g.fillStyle = "#d8c49a"; g.fillRect(-pw / 2, -ph / 2, pw, ph); g.strokeStyle = "#a8381f"; g.lineCap = "round"; g.lineWidth = Math.max(1.6, pw * 0.11); g.beginPath(); g.moveTo(-pw * 0.3, -ph * 0.36); g.lineTo(pw * 0.3, -ph * 0.36); g.moveTo(0, -ph * 0.42); g.lineTo(0, ph * 0.38); g.moveTo(-pw * 0.28, -ph * 0.1); g.quadraticCurveTo(0, ph * 0.02, pw * 0.28, -ph * 0.12); g.moveTo(-pw * 0.26, ph * 0.14); g.lineTo(pw * 0.26, ph * 0.2); g.stroke(); g.lineWidth = 1; g.strokeStyle = "rgba(40,24,14,0.6)"; g.strokeRect(-pw / 2 + 0.5, -ph / 2 + 0.5, pw - 1, ph - 1); g.restore(); } } }
    g.restore();
  }
}
function drawDoorsFlat(g, r) {
  const locked = roomLocked() || G.mode === "duel";
  const typeCol = (k) => { const t = G.rooms.get(k); if (!t) return "#8a6a4a"; if (t.visited) return "#8a8090"; if (t.type === "boss" && (t.mid || (G.mode === "story" && G.stage < STAGES_PER_FLOOR))) return "#ff9a3d"; return { exit: "#fff2b0", boss: "#ff4d4d", treasure: "#ffc84a", shop: "#5fc8ff", rest: "#7fe08a", elite: "#dbafc1" }[t.type] || "#a0784a"; };
  for (const dk in r.links) {
    const col = typeCol(r.links[dk]);
    g.save();
    let x, y, w, h;
    if (dk === "N") { x = RW / 2 - DOOR_W / 2; y = 14; w = DOOR_W; h = BT - 14; }
    else if (dk === "S") { x = RW / 2 - DOOR_W / 2; y = BB; w = DOOR_W; h = RH - BB; }
    else if (dk === "W") { x = 0; y = RH / 2 + 20 - DOOR_W / 2; w = BL; h = DOOR_W; }
    else { x = BR; y = RH / 2 + 20 - DOOR_W / 2; w = RW - BR; h = DOOR_W; }
    g.fillStyle = "#000"; g.fillRect(x, y, w, h);
    if (locked) {
      // 닫힌 나무 문 + 쇠창살
      g.fillStyle = "#3b2618"; g.fillRect(x + 4, y + 4, w - 8, h - 8);
      g.strokeStyle = "#5a3a22"; g.lineWidth = 3; for (let i = 1; i < 4; i++) { if (w > h) { g.beginPath(); g.moveTo(x + (w * i) / 4, y + 4); g.lineTo(x + (w * i) / 4, y + h - 4); g.stroke(); } else { g.beginPath(); g.moveTo(x + 4, y + (h * i) / 4); g.lineTo(x + w - 4, y + (h * i) / 4); g.stroke(); } }
      g.fillStyle = "rgba(255,80,60,0.75)"; for (let i = 0; i < 5; i++) { if (w > h) g.fillRect(x + 10 + i * ((w - 20) / 4) - 2, y, 4, h); else g.fillRect(x, y + 10 + i * ((h - 20) / 4) - 2, w, 4); }
    } else {
      // 열린 문: 너머는 어둠, 테두리만 빛남
      const gr = dk === "N" ? g.createLinearGradient(0, y + h, 0, y) : dk === "S" ? g.createLinearGradient(0, y, 0, y + h) : dk === "W" ? g.createLinearGradient(x + w, 0, x, 0) : g.createLinearGradient(x, 0, x + w, 0);
      gr.addColorStop(0, "rgba(40,30,20,0.9)"); gr.addColorStop(1, "#000"); g.fillStyle = gr; g.fillRect(x, y, w, h);
      const pul = 0.5 + Math.sin(G.time * 4) * 0.25;
      g.shadowColor = col; g.shadowBlur = 18; g.strokeStyle = col; g.globalAlpha = 0.6 + pul * 0.4; g.lineWidth = 5; g.strokeRect(x + 3, y + 3, w - 6, h - 6); g.globalAlpha = 1; g.shadowBlur = 0;
      const t = G.rooms.get(r.links[dk]);
      const ic = !t ? "" : t.visited ? "" : { boss: "☠", treasure: "✦", shop: "⚖", rest: "♨", elite: "⚔" }[t.type] || "";
      if (ic) { g.font = "28px sans-serif"; g.textAlign = "center"; g.fillStyle = col; g.fillText(ic, x + w / 2, y + h / 2 + 10); }
    }
    // 문틀
    g.strokeStyle = "#1a120c"; g.lineWidth = 8; g.strokeRect(x, y, w, h);
    g.restore();
  }
}
function drawZone(g, z) {
  const a = Math.min(1, (z.dur - z.t) * 2) * 0.9; z = z.col && z._cc !== z.col ? Object.assign(z, { _cc0: z.col, col: calmCol(z.col), _cc: calmCol(z.col) }) : z; /* 12-09 세 AI: 장판 바탕색도 효과 색 규칙(청록 → 먹빛 회청) */
  g.save(); g.globalAlpha = a;
  const gr = g.createRadialGradient(z.x, z.y, 10, z.x, z.y, z.r); gr.addColorStop(0, hexA(z.col, 0.1)); gr.addColorStop(0.8, hexA(z.col, 0.28)); gr.addColorStop(1, hexA(z.col, 0.55));
  g.fillStyle = gr; g.beginPath(); g.ellipse(z.x, z.y, z.r, z.r * 0.7, 0, 0, 7);
  if (z.vk) { g.globalAlpha = a * 0.45; g.fill(); const pu = 1 + Math.sin(G.time * 3 + z.x) * 0.05, gr0 = Math.min(1, z.t * 4); vfx(g, z.vk, null, z.x, z.y - 8, z.r * 2.3 * pu * (0.6 + 0.4 * gr0), z.r * 1.8 * pu * (0.6 + 0.4 * gr0), Math.sin(G.time * 0.7) * 0.06, a * 0.82); g.restore(); return; } /* 12-14 리터치(4층 블라인드 Gemini "가운데 소용돌이가 적을 가림"): 장판 그림 진하기 0.82배, 청록 고리는 그림에서 먹 회색으로 */
  g.fill();
  g.strokeStyle = hexA(z.col, 0.9); g.lineWidth = 3; g.setLineDash([14, 10]); g.lineDashOffset = -G.time * 40; g.stroke(); g.setLineDash([]);
  vfx(g, z.rune ? "rune" : "vortex", z.col, z.x, z.y, z.r * 2.1, z.r * 1.47, z.rune ? G.time * 0.6 : -G.time * 1.5, 0.75 * a);
  if (z.rune && !IMG.vfx_rune) { g.translate(z.x, z.y); g.scale(1, 0.7); g.rotate(G.time * 0.8); g.strokeStyle = hexA(z.col, 0.7); g.lineWidth = 2; for (let i = 0; i < 5; i++) { const a1 = (i / 5) * 6.283, a2 = ((i + 2) / 5) * 6.283; g.beginPath(); g.moveTo(Math.cos(a1) * z.r * 0.8, Math.sin(a1) * z.r * 0.8); g.lineTo(Math.cos(a2) * z.r * 0.8, Math.sin(a2) * z.r * 0.8); g.stroke(); } }
  g.restore();
}
/* 12-10 전투 화면 관문(GPT·Gemini): 분홍·보라 베기 → 주홍, 네온 채도 → 민화 안료 채도. 효과 색은 모두 여기를 거침 */
const _pigC = {}; function pigment(hex) { if (!hex || hex[0] !== "#" || hex.length !== 7 || window.__noPigment) return hex; if (_pigC[hex]) return _pigC[hex]; const n = parseInt(hex.slice(1), 16); let r = (n >> 16) / 255, gg = ((n >> 8) & 255) / 255, b = (n & 255) / 255; const mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), l = (mx + mn) / 2, d = mx - mn; let h = 0, sa = 0; if (d > 1e-6) { sa = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((gg - b) / d + 6) % 6 : mx === gg ? (b - r) / d + 2 : (r - gg) / d + 4; h *= 60; } if (h >= 255 && h <= 348 && sa > 0.15) { h = 12; sa = Math.min(sa, 0.62); } sa = Math.min(sa, 0.72); const c2 = (1 - Math.abs(2 * l - 1)) * sa, x2 = c2 * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c2 / 2; const [a1, a2, a3] = h < 60 ? [c2, x2, 0] : h < 120 ? [x2, c2, 0] : h < 180 ? [0, c2, x2] : h < 240 ? [0, x2, c2] : h < 300 ? [x2, 0, c2] : [c2, 0, x2]; const t = (v) => Math.round((v + m) * 255).toString(16).padStart(2, "0"); return (_pigC[hex] = "#" + t(a1) + t(a2) + t(a3)); }
function hexA(hex, a) { if (!hex || hex[0] !== "#") return `rgba(255,255,255,${a})`; hex = pigment(hex); const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
// 우두머리 예고: 원·반원·직사각형 대신 우두머리마다 그림 (사용자 요청 11-11) — 모양은 그대로 잘라 그 안을 우두머리 문양으로 채움
const _teleLs = [];
const _fxBoxLs = []; function _fxBoxLayer(g, i, x, y, R) { const T = g.getTransform(), W = g.canvas.width, H = g.canvas.height; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [px, py] of [[x - R, y - R], [x + R, y - R], [x - R, y + R], [x + R, y + R]]) { const dx = T.a * px + T.c * py + T.e, dy = T.b * px + T.d * py + T.f; x0 = Math.min(x0, dx); y0 = Math.min(y0, dy); x1 = Math.max(x1, dx); y1 = Math.max(y1, dy); } x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(W, Math.ceil(x1)); y1 = Math.min(H, Math.ceil(y1)); const bw = x1 - x0, bh = y1 - y0; if (bw < 2 || bh < 2) return null; if (!_fxBoxLs[i]) _fxBoxLs[i] = document.createElement("canvas").getContext("2d"); const L = _fxBoxLs[i], c = L.canvas; if (c.width < bw || c.height < bh) { c.width = Math.max(c.width, bw); c.height = Math.max(c.height, bh); } L.setTransform(1, 0, 0, 1, 0, 0); L.globalAlpha = 1; L.globalCompositeOperation = "source-over"; L.filter = "none"; L.clearRect(0, 0, bw, bh); L.setTransform(T.a, T.b, T.c, T.d, T.e - x0, T.f - y0); L._box = [x0, y0, bw, bh]; return L; } /* 12-12 테스트부 7차 G: 화면 크기 임시 층이 메모리 부족 때 비어 앞 절반이 한 판 내내 빠짐 → 효과 크기만 한 층 */
function _teleLayer(g, i = 0) { const W = g.canvas.width, H = g.canvas.height; if (!_teleLs[i]) _teleLs[i] = document.createElement("canvas").getContext("2d"); const L = _teleLs[i]; if (L.canvas.width !== W || L.canvas.height !== H) { L.canvas.width = W; L.canvas.height = H; } L.setTransform(1, 0, 0, 1, 0, 0); L.globalAlpha = 1; L.globalCompositeOperation = "source-over"; L.clearRect(0, 0, W, H); L.setTransform(g.getTransform()); return L; }
/* 12-18 부서회의 2번: 공격 예고 색을 층 바닥 톤에 맞춤 — FLOOR_LOOK.teleCol(없으면 옛 주홍), 시험용 window.__teleCol */
function teleCol(img) { if (window.__teleCol) return window.__teleCol; const th = typeof theme === "function" && theme(), L = th && lookOf(th.look || th.room); return (L && (img ? L.teleColImg || L.teleCol : L.teleCol)) || (img ? "#ff3b30" : "#d24a2c"); }
function teleShapeFill(L, t, solid) { const col = t.bcol || teleCol(); L.save(); L.fillStyle = col; L.beginPath();
  if (t.shape === "circle") L.ellipse(t.x, t.y, t.r, t.r * 0.7, 0, 0, 7);
  else if (t.shape === "ring") { L.ellipse(t.x, t.y, t.r, t.r * 0.7, 0, 0, 7); L.ellipse(t.x, t.y, Math.max(1, t.r - t.w), Math.max(1, (t.r - t.w) * 0.7), 0, 0, 7); }
  else if (t.shape === "arc") { L.moveTo(t.x, t.y); L.arc(t.x, t.y, t.r, t.a - t.w / 2, t.a + t.w / 2); L.closePath(); }
  else if (t.shape === "line") { L.translate(t.x, t.y); L.rotate(t.a); const lg = L.createLinearGradient(0, 0, t.len, 0); lg.addColorStop(0, col); lg.addColorStop(1, hexA(col, 0.3)); if (!solid) L.fillStyle = lg; if (t.seed == null) t.seed = Math.random() * 1000; teleBrushPath(L, t, 0); } /* 12-18 Fable 35차: 사각형이 붓 테두리보다 넓어 줄 시작 쪽 바깥 분홍·이웃 테두리 끊김(최대 16px) → 붓 모양으로 */
  L.fill("evenodd"); L.restore(); }
/* 12-05 Gemini 인게임 검수 "겹친 예고선 안쪽으로 붉은 선이 교차해 조립된 듯": 각 예고의 붓 테두리에서 다른 예고 안쪽에 든 부분을 지우고 합침 → 겹친 덩어리의 바깥 테두리만 남음 */
function teleUnionInk(g) {
  const en = G.tele.filter((t) => !t.friendly && t.t >= 0); if (en.length < 2) return;
  const S = _teleLayer(g, 1), T = _teleLayer(g, 2), M = T.getTransform(); G._teleInkPass = true;
  for (const t of en) {
    T.setTransform(1, 0, 0, 1, 0, 0); T.globalCompositeOperation = "source-over"; T.clearRect(0, 0, T.canvas.width, T.canvas.height); T.setTransform(M);
    const col = t.bcol || teleCol(t.tk && IMG[t.tk + "_circle"]);
    T.save(); if (t.shape === "line") { T.translate(t.x, t.y); T.rotate(t.a); } teleInk(T, t, col); T.restore();
    T.globalCompositeOperation = "destination-out"; for (const u of en) if (u !== t) teleShapeFill(T, u, true); T.globalCompositeOperation = "source-over";
    S.save(); S.setTransform(1, 0, 0, 1, 0, 0); S.drawImage(T.canvas, 0, 0); S.restore();
  }
  G._teleInkPass = false;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(S.canvas, 0, 0); g.restore();
}
function drawTeleImg(g, t, k) {
  const ci = IMG[t.tk + "_circle"], li = IMG[t.tk + "_line"]; if (!ci || !ci.naturalWidth) return false;
  const col = t.bcol || teleCol(1), a = G._teleU ? 0.28 + 0.3 * k : 0.5 + 0.45 * k, spin = G.time * 0.6;
  g.save();
  if (t.shape === "circle" || t.shape === "ring") {
    g.beginPath(); g.ellipse(t.x, t.y, t.r * (t.shape === "ring" ? 1 : 1.04), t.r * 0.7, 0, 0, 7);
    if (t.shape === "ring") g.ellipse(t.x, t.y, Math.max(1, t.r - t.w), Math.max(1, (t.r - t.w) * 0.7), 0, 0, 7);
    g.save(); g.clip("evenodd"); g.translate(t.x, t.y); g.scale(1, 0.7); g.rotate(spin); g.globalAlpha = a; const R = t.r * 1.08; g.drawImage(ci, -R, -R, R * 2, R * 2); g.restore();
    g.globalAlpha = 1; teleInk(g, t, col); /* 12-05 딱딱한 원 테두리 → 붓 테두리 */
    g.shadowBlur = 0; g.globalAlpha = teleKA(0.28, k, t); g.fillStyle = col; g.beginPath(); g.ellipse(t.x, t.y, t.r * k, t.r * 0.7 * k, 0, 0, 7); g.fill();
  } else if (t.shape === "arc") {
    g.beginPath(); g.moveTo(t.x, t.y); g.arc(t.x, t.y, t.r, t.a - t.w / 2, t.a + t.w / 2); g.closePath();
    g.save(); g.clip(); g.translate(t.x, t.y); g.rotate(spin * 0.5); g.globalAlpha = a; g.drawImage(ci, -t.r, -t.r, t.r * 2, t.r * 2); g.restore();
    g.globalAlpha = 1; teleInk(g, t, col); /* 12-05 붓 테두리 */
    g.shadowBlur = 0; g.globalAlpha = teleKA(0.3, k, t); g.fillStyle = col; g.beginPath(); g.moveTo(t.x, t.y); g.arc(t.x, t.y, t.r * k, t.a - t.w / 2, t.a + t.w / 2); g.closePath(); g.fill();
  } else if (t.shape === "line") {
    g.translate(t.x, t.y); g.rotate(t.a);
    g.save(); g.beginPath(); if (t.seed == null) t.seed = Math.random() * 1000; teleBrushPath(g, t, 0); g.clip(); g.globalAlpha = a; /* 12-18 Fable 35차: 사각 칠이 붓 테두리 밖으로 → 테두리 모양으로 오림 */
    if (li && li.naturalWidth) { const seg = t.w * 2.6 * (li.naturalWidth / li.naturalHeight); for (let x = -((G.time * 120) % seg); x < t.len; x += seg) g.drawImage(li, x, -t.w * 1.3, seg, t.w * 2.6); }
    else { g.drawImage(ci, 0, -t.w, t.w * 2, t.w * 2); }
    g.restore();
    g.globalAlpha = 1; teleInk(g, t, col); /* 12-05 Gemini 인게임 검수 "붉은 사각 스티커" → 붓 테두리 */
    g.shadowBlur = 0; g.globalAlpha = 1; { const lk = g.createLinearGradient(0, 0, Math.max(1, t.len * k), 0); lk.addColorStop(0, hexA(col, teleKA(0.3, k, t))); lk.addColorStop(1, hexA(col, teleKA(0.1, k, t))); g.fillStyle = lk; } g.save(); g.beginPath(); teleBrushPath(g, t, 0); g.clip(); g.fillRect(0, -t.w / 2, t.len * k, t.w); g.restore();
  } else { g.restore(); return false; }
  g.restore(); return true;
}
// 11-20 접근성: '공격 예고 진하게'(Dead Cells·Hades 접근성 옵션) — 적 공격 영역에 굵은 검정+노랑 테두리
function teleOutline(g, t) {
  if (t.friendly || !(SAVE && SAVE.settings && SAVE.settings.teleBold)) return;
  g.save(); const path = () => { g.beginPath(); if (t.shape === "circle" || t.shape === "ring") g.ellipse(t.x, t.y, t.r, t.r * 0.7, 0, 0, 7); else if (t.shape === "arc") { g.moveTo(t.x, t.y); g.arc(t.x, t.y, t.r, t.a - t.w / 2, t.a + t.w / 2); g.closePath(); } else if (t.shape === "line") { g.translate(t.x, t.y); g.rotate(t.a); g.rect(0, -t.w / 2, t.len, t.w); } };
  /* 12-04 Gemini 41차: 적록 색약이면 주홍 예고가 우리 편 금빛과 비슷해짐(시뮬레이션 확인) → 색 없이도 알게 안쪽에 검은 빗금 */ if (t.shape !== "ring") { g.save(); path(); g.clip(); const R = t.shape === "line" ? Math.max(t.len || 0, t.w || 0) + 40 : (t.r || 100) + 40, cx = t.shape === "line" ? 0 : t.x, cy = t.shape === "line" ? 0 : t.y; g.lineWidth = 3; g.strokeStyle = "rgba(10,6,4,0.42)"; g.beginPath(); for (let d = -R * 2; d < R * 2; d += 18) { g.moveTo(cx + d - R, cy - R); g.lineTo(cx + d + R, cy + R); } g.stroke(); g.restore(); }
  path(); g.lineWidth = 7; g.strokeStyle = "rgba(0,0,0,0.85)"; g.stroke(); g.setLineDash([14, 8]); g.lineWidth = 3.5; g.strokeStyle = "#ffe14a"; g.stroke(); g.restore();
}
function drawTele(g, t) {
  const k = clamp(t.t / t.max, 0, 1); if (t.t < 0) return;
  if (!t.friendly && t.tk && drawTeleImg(g, t, k)) { teleOutline(g, t); return; }
  const col = t.friendly ? t.col || "#ffd27a" : t.bcol || teleCol(); /* 12-02 원색 빨강 → 주홍 */
  g.save();
  const inkT = t.friendly && t.src && FX_INK.has("cvfx_" + t.src.id + "_hit"); if (inkT) g.globalAlpha *= 0.5; g.fillStyle = inkT ? "rgba(28,20,14,0.1)" : hexA(col, t.friendly ? 0.12 : 0.1); g.strokeStyle = inkT ? "rgba(28,20,14,0.7)" : hexA(col, t.friendly ? 0.85 : 0.6); /* 12-12 테스트부: 먹 영웅 내리치기 예고가 분홍·흰 원판 → 먹색 */ g.lineWidth = t.friendly ? 2 : 2.6; if (!t.friendly) { g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = 4.5; g.strokeStyle = hexA(col, 0.32); } /* 12-02 붓 실선: 굵고 옅은 번짐 위에 가는 먹선(아래 teleInk) */
  if (t.shape === "circle") { g.beginPath(); g.ellipse(t.x, t.y, t.r, t.r * 0.7, 0, 0, 7); if (t.friendly || !G._teleU) g.fill(); if (t.friendly) g.stroke(); g.fillStyle = inkT ? "rgba(214,198,170,0.1)" : hexA(col, t.friendly ? 0.25 : teleKA(0.2, k, t)); g.beginPath(); g.ellipse(t.x, t.y, t.r * k, t.r * 0.7 * k, 0, 0, 7); g.fill();
    if (t.taeguk) { g.translate(t.x, t.y); g.scale(1, 0.7); g.rotate(G.time * 3); g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.arc(0, 0, t.r * 0.6, -Math.PI / 2, Math.PI / 2); g.fill(); g.fillStyle = "rgba(42,35,28,0.45)"; g.beginPath(); g.arc(0, 0, t.r * 0.6, Math.PI / 2, Math.PI * 1.5); g.fill(); } }
  else if (t.shape === "ring") { g.lineWidth = t.w * k; g.strokeStyle = hexA(col, 0.35); g.beginPath(); g.ellipse(t.x, t.y, t.r, t.r * 0.7, 0, 0, 7); g.stroke(); g.lineWidth = 2; g.strokeStyle = hexA(col, 0.9); g.beginPath(); g.ellipse(t.x, t.y, t.r - t.w / 2, (t.r - t.w / 2) * 0.7, 0, 0, 7); g.stroke(); g.beginPath(); g.ellipse(t.x, t.y, t.r + t.w / 2, (t.r + t.w / 2) * 0.7, 0, 0, 7); g.stroke(); }
  else if (t.shape === "arc") { g.beginPath(); g.moveTo(t.x, t.y); g.arc(t.x, t.y, t.r, t.a - t.w / 2, t.a + t.w / 2); g.closePath(); if (t.friendly || !G._teleU) g.fill(); if (t.friendly) g.stroke(); g.fillStyle = hexA(col, t.friendly ? 0.35 : teleKA(0.2, k, t)); g.beginPath(); g.moveTo(t.x, t.y); g.arc(t.x, t.y, t.r * k, t.a - t.w / 2, t.a + t.w / 2); g.closePath(); g.fill(); }
  else if (t.shape === "line") { g.translate(t.x, t.y); g.rotate(t.a); if (t.friendly) { g.fillRect(0, -t.w / 2, t.len, t.w); g.strokeRect(0, -t.w / 2, t.len, t.w); g.fillStyle = hexA(col, 0.3); g.fillRect(0, -t.w / 2, t.len * k, t.w); } else { if (t.seed == null) t.seed = Math.random() * 1000; g.save(); g.beginPath(); teleBrushPath(g, t, 0); g.clip(); const lg = g.createLinearGradient(0, 0, t.len, 0); lg.addColorStop(0, hexA(col, 0.16)); lg.addColorStop(1, hexA(col, 0.04)); g.fillStyle = lg; if (!G._teleU) g.fillRect(0, -t.w / 2, t.len, t.w); const lk = g.createLinearGradient(0, 0, Math.max(1, t.len * k), 0); lk.addColorStop(0, hexA(col, teleKA(0.28, k, t))); lk.addColorStop(1, hexA(col, teleKA(0.12, k, t))); g.fillStyle = lk; g.fillRect(0, -t.w / 2, t.len * k, t.w); g.restore(); } } /* 12-05 Gemini 인게임 검수 "붉은 사각 스티커": 적 예고선은 딱딱한 사각 테두리 빼고(붓 테두리 teleInk 만) 요괴 쪽 진하게→끝 옅게 */
  if (!t.friendly) teleInk(g, t, col);
  g.restore(); teleOutline(g, t);
}
/* 12-03 4차: 붓 흔들림 테두리 — 원·고리는 반지름을, 부채꼴은 호를, 직선은 위아래 변을 2~3px 흔들어 그림(획 s 마다 다른 결) */
function teleBrushPath(g, t, s) {
  const sd = t.seed + s * 7.3, wob = (i, f) => Math.sin(sd + i * 1.7) * 0.6 + Math.sin(sd * 0.7 + i * 0.63) * 0.4;
  if (t.shape === "circle" || t.shape === "ring") { const n = Math.max(48, Math.min(72, Math.round(t.r / 6))); /* Fable 35차: 28각형 꺾임 → 최소 48점 */ for (let i = 0; i <= n; i++) { const an = (i / n) * 6.2832, rr = t.r * (1 + s * 0.008) + wob(i % n) * 2.6; const px = t.x + Math.cos(an) * rr, py = t.y + Math.sin(an) * rr * 0.7; if (i) g.lineTo(px, py); else g.moveTo(px, py); } g.closePath(); }
  else if (t.shape === "arc") { const n = Math.max(10, Math.round(t.r * t.w / 14)); g.moveTo(t.x, t.y); for (let i = 0; i <= n; i++) { const an = t.a - t.w / 2 + (i / n) * t.w, rr = t.r + wob(i) * 2.6; g.lineTo(t.x + Math.cos(an) * rr, t.y + Math.sin(an) * rr); } g.closePath(); }
  else if (t.shape === "line") { const n = Math.max(6, Math.round(t.len / 22)), A = 1.4, tp = (i) => 0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, i / n * 1.15)); g.moveTo(0, -t.w / 2 * 0.55 + wob(0) * A); for (let i = 1; i <= n; i++) g.lineTo((i / n) * t.len, -t.w / 2 * tp(i) + wob(i) * A); g.lineTo(t.len + wob(n + 3) * 2.5, 0); for (let i = n; i >= 0; i--) g.lineTo((i / n) * t.len, t.w / 2 * tp(i) + wob(i + 40) * A); g.closePath(); } /* 12-10 관문 Gemini: 자로 그은 직선 → 붓 시작은 가늘고 끝은 뾰족, 긴 선일수록 크게 흔들림 */
}
/* 12-02 공격 범위 테두리 둘째 획: 가늘고 진한 붓선(번짐 위에 얹어 붓으로 그은 느낌) */
/* 12-18 15차 회의 1순위 · Fable 34차 8번 '예고선 읽힘 5~6': 색은 그대로, ①먹 밑선(u) ②폰 5~6px 굵은 붓 테두리(b) ③차오르는 칠 0.16→0.42(f, teleKA) ④터지기 0.15초 전 한지빛 번쩍(x). 요소별로 끄기: window.__teleRd = {u:0,b:1,f:1,x:1} */
function teleRd() { return window.__teleRd || { u: 1, b: 1, f: 1, x: 1 }; }
function teleKA(base, k, t) { return t && !t.friendly && teleRd().f ? base * (0.8 + 1.3 * k) : base; }
function teleCssPx(g) { return (view.dpr || 1) / (view.s || 1); } /* 12-18 Fable 35차: 겹침용 숨은 캔버스는 clientWidth 0 → 배율 1 로 봐 예고 1개일 때만 2.5배 굵어지던 것 → 화면 배율로 통일 */
function teleReadInk(g, t, col) {
  const R = teleRd(), px = teleCssPx(g), left = (t.max || 0) - (t.t || 0);
  const stroke = (w, style, s) => { g.save(); g.lineWidth = w * px; g.strokeStyle = style; g.setLineDash([]); g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); teleBrushPath(g, t, s); g.stroke(); g.restore(); };
  const O = window.__teleOld; /* 12-29 디렉터 안 ④: 예고선 1~1.5px·진하기 0.55 이하(이전 1.3~2.3px·0.82, 먹 밑선 3.6px·0.5) */ if (R.u) stroke(O ? 3.6 : 2.6, O ? "rgba(26,18,16,0.5)" : "rgba(26,18,16,0.35)", 0); /* Fable 35차: Gemini 가 고른 모습 = CSS 3.6px, 불투명 0.66→0.50(화풍 손해 줄이기) */ /* 먹 밑선: 주홍 선보다 2px 넓게 */
  if (R.b) stroke(O ? 1.8 + Math.sin(t.seed * 3.1) * 0.5 : 1.25 + Math.sin(t.seed * 3.1) * 0.25, hexA(col, O ? 0.82 : 0.55), 1); /* 굵기 3.4~5.8px, seed 로 고정 */
  if (R.x && left > 0 && left < 0.15 && (t.max || 0) >= 0.45) stroke(2, "rgba(243,226,192,0.9)", 2); /* 예고 0.45초 미만 공격은 번쩍 없음 */ /* 번쩍 #f3e2c0 */
}
function teleInk(g, t, col) { if (t.seed == null) t.seed = Math.random() * 1000; if (G._teleU && !t.friendly && !G._teleInkPass) return; /* 12-05 겹칠 땐 아래 teleUnionInk 가 바깥 테두리만 */ if (!t.friendly) teleReadInk(g, t, col); for (let s = 0; s < 3; s++) { const jx = Math.sin(t.seed + s * 2.1) * 1.6, jy = Math.cos(t.seed * 1.3 + s) * 1.2; g.save(); g.setTransform(g.getTransform()); g.translate(jx, jy); const O9 = t.friendly || window.__teleOld; g.lineWidth = (O9 ? [4.2, 2.0, 1.0] : [2.2, 1.2, 0.8])[s]; g.strokeStyle = hexA(col, (O9 ? [0.32, 0.75, 0.45] : [0.14, 0.4, 0.3])[s]); g.setLineDash(s === 2 ? [18, 6, 4, 6] : []); g.lineCap = "round"; g.beginPath();
  teleBrushPath(g, t, s);
  g.stroke(); g.restore(); } return; /* 12-02 13차: 붓으로 두세 번 그은 테두리 */ g.save(); g.setTransform(g.getTransform()); g.lineWidth = 1.6; g.strokeStyle = hexA(col, 0.85); g.setLineDash([]); g.beginPath();
  if (t.shape === "circle" || t.shape === "ring") g.ellipse(t.x, t.y, t.r, t.r * 0.7, 0, 0, 7); else if (t.shape === "arc") { g.moveTo(t.x, t.y); g.arc(t.x, t.y, t.r, t.a - t.w / 2, t.a + t.w / 2); g.closePath(); } else if (t.shape === "line") { g.rect(0, -t.w / 2, t.len, t.w); }
  g.stroke(); g.restore(); }
const ACT_IC = (k) => ACTIVES[k].ic;
function drawDrop(g, d) {
  const bob = Math.sin(G.time * 3 + d.x) * 4;
  const cg = IMG.cur_yeop || IMG.cur_gold;
  if (d.type === "gold" && cg && cg.naturalWidth) { g.drawImage(cg, d.x - 13, d.y - 13 + (d.z || 0), 26, 26); }
  else if (d.type === "gold") { g.fillStyle = "#ffcf4a"; g.strokeStyle = "#8a5a10"; g.lineWidth = 2; g.beginPath(); g.ellipse(d.x, d.y + (d.z || 0), 8, 6, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#8a5a10"; g.fillRect(d.x - 2, d.y - 2 + (d.z || 0), 4, 4); }
  else if (d.type === "coin") { glowDot(g, d.x, d.y - 10 + bob, 18, "#8fe9ff"); const ci = IMG.cur_coin; if (ci && ci.naturalWidth) g.drawImage(ci, d.x - 16, d.y - 28 + bob, 32, 32);  }
  else if (d.type === "herb") { const hi = IMG.obj_herb; if (hi && hi.naturalWidth) g.drawImage(hi, d.x - 20, d.y - 34 + bob, 40, 40 * hi.naturalHeight / hi.naturalWidth);  }
  else if (d.type === "act" || (d.type === "shop" && !d.sold)) {
    const isShop = d.type === "shop";
    const isAct = !isShop || d.what === "act", A = isAct ? ACTIVES[d.k] : null;
    const col = isAct ? ACT_TIER[A.rar].col : d.what === "boon" ? RARITY[BOONS[d.k].rar].col : RARITY[1].col;
    const th = (G.cur.th || FLOORS[0]).light;
    const tal = isAct && /^ac_([a-z]+)_/.exec(d.k), ok = tal && IMG["obj_tal_" + tal[1]] ? "obj_tal_" + tal[1] : isAct ? "obj_" + d.k : d.what === "boon" ? (typeof bnKey === "function" ? bnKey(d.k) : "bn_" + d.k) : d.what === "item" ? "obj_shop_" + d.k : "obj_herb";
    // 바닥: 그림자 + 층 색 빛 고리
    g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(d.x, d.y + 16, 30, 11, 0, 0, 7); g.fill();
    if (A && A.boss) { const pul = 0.6 + Math.sin(G.time * 5) * 0.3; g.save(); g.globalAlpha = pul * 0.45; const lg = g.createLinearGradient(0, d.y - 200, 0, d.y); lg.addColorStop(0, "rgba(255,90,77,0)"); lg.addColorStop(1, "rgba(255,180,80,0.8)"); g.translate(d.x, d.y - 70); g.scale(0.22, 1); const rg = g.createRadialGradient(0, 0, 0, 0, 0, 150); rg.addColorStop(0, "rgba(255,190,90,0.75)"); rg.addColorStop(0.5, "rgba(255,110,70,0.3)"); rg.addColorStop(1, "rgba(255,90,77,0)"); g.fillStyle = rg; g.beginPath(); g.arc(0, 0, 150, 0, 7); g.fill(); g.restore(); }
    glowDot(g, d.x, d.y - 30 + bob, A && A.boss ? 40 : 28, col);
    const oi = IMG[ok] || (A && A.boss ? IMG[A.img] : null), OM = ASSETS.meta && ASSETS.meta[ok];
    if (oi && oi.naturalWidth) { const H = A && A.boss ? 100 : 62, sc = OM ? H * OM.s : H / oi.naturalHeight, w = oi.naturalWidth * sc, h = oi.naturalHeight * sc; g.drawImage(oi, d.x - (OM ? OM.fx * sc : w / 2), d.y + 8 + bob - (OM ? OM.fy * sc : h), w, h); }
    else { const ic = isShop ? (d.what === "herb" ? "🌿" : d.what === "item" ? SHOP_ITEMS[d.k].ic : d.what === "act" ? ACT_IC(d.k) : BOONS[d.k].ic) : ACT_IC(d.k); g.font = "34px sans-serif"; g.textAlign = "center"; g.fillText(ic, d.x, d.y - 20 + bob); }
    const name = isShop ? (d.what === "herb" ? "회복 약초 (40%)" : d.what === "item" ? SHOP_ITEMS[d.k].name : d.what === "act" ? ACTIVES[d.k].name : BOONS[d.k].name) : ACTIVES[d.k].name + (d.lv > 1 ? " " + lvT(d.lv) : "");
    const label = (A ? `[${ACT_TIER[A.rar].name}] ` : "") + name; const rar = 0;
    g.font = '400 17px "Do Hyeon", sans-serif'; g.textAlign = "center"; g.lineWidth = 4; g.strokeStyle = "#000"; g.strokeText(label, d.x, d.y + 44); g.fillStyle = col; g.fillText(label, d.x, d.y + 44);
    if (isShop) { g.strokeText("엽전 " + d.price, d.x, d.y + 66); g.fillStyle = (G.p.gold || 0) >= d.price ? "#ffe08a" : "#ff8a8a"; g.fillText("엽전 " + d.price, d.x, d.y + 66); }
    if (isShop && shopRec() === d) { g.font = '400 15px "Do Hyeon", sans-serif'; const ry = d.y + 88; g.lineWidth = 4; g.strokeStyle = "#000"; g.strokeText("지금 추천", d.x, ry); g.fillStyle = "#f2cf6a"; g.fillText("지금 추천", d.x, ry); } /* 12-04 Gemini 66차 */
  }
  else if (d.type === "chest") {
    const ci = IMG[d.open ? "chest_closed_open" : "chest_closed"], CM = ASSETS.meta && ASSETS.meta.chest_closed;
    if (ci && ci.naturalWidth) { const H = 96, sc = CM ? H * CM.s : H / ci.naturalHeight; { const c0 = IMG.chest_closed && IMG.chest_closed.naturalWidth ? IMG.chest_closed : ci, w0 = c0.naturalWidth * sc, h0 = c0.naturalHeight * sc; itemShadow(g, "chest_closed", d.x - (CM ? CM.fx * sc : w0 / 2), d.y + 22 - (CM ? CM.fy * sc : h0), w0, h0); } if (!d.open) { g.save(); if (window.__chestSh !== 0) g.globalAlpha *= 0.45; glowDot(g, d.x, d.y - (window.__chestSh !== 0 ? 40 : 20), window.__chestSh !== 0 ? 40 : 50, "#ffc84a"); g.restore(); } g.drawImage(itemTone(ci, d.open ? "chest_closed_open" : "chest_closed"), d.x - (CM ? CM.fx * sc : ci.naturalWidth * sc / 2), d.y + 22 - (CM ? CM.fy * sc : ci.naturalHeight * sc), ci.naturalWidth * sc, ci.naturalHeight * sc); }
    else { g.save(); g.translate(d.x, d.y); g.fillStyle = "#5a3418"; g.fillRect(-36, -20, 72, 40); g.fillStyle = "#e0b04a"; g.fillRect(-38, -22, 76, 5); g.restore(); }
  }
  else if (d.type === "evt") drawEvt(g, d);
  else if (d.type === "shopre") drawShopRe(g, d);
  else if (d.type === "forge") drawForge(g, d);
  else if (d.type === "merchant") drawMerchant(g, d);
  else if (d.type === "spring") {
    const dry = d.used && IMG.well_dry && IMG.well_dry.naturalWidth, wl = dry ? IMG.well_dry : IMG.well, M = ASSETS.meta && ASSETS.meta.well;
    if (wl && wl.naturalWidth) { const H = 190, sc = M ? H * M.s : H / wl.naturalHeight; g.save(); if (d.used) g.filter = dry ? "saturate(0.6) brightness(0.85)" : "grayscale(0.8) brightness(0.7)"; else { const gl = g.createRadialGradient(d.x, d.y - 40, 5, d.x, d.y - 40, 130); gl.addColorStop(0, "rgba(206,222,212,0.22)"); gl.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gl; g.fillRect(d.x - 140, d.y - 170, 280, 280); }
      itemShadow(g, "well", d.x - (M ? M.fx * sc : wl.naturalWidth * sc / 2), d.y + 40 - (M ? M.fy * sc : wl.naturalHeight * sc), wl.naturalWidth * sc, wl.naturalHeight * sc); g.drawImage(itemTone(wl, dry ? "well_dry" : "well"), d.x - (M ? M.fx * sc : wl.naturalWidth * sc / 2), d.y + 40 - (M ? M.fy * sc : wl.naturalHeight * sc), wl.naturalWidth * sc, wl.naturalHeight * sc); g.restore(); }
    else { g.fillStyle = d.used ? "rgba(80,90,100,0.6)" : "rgba(140,240,255,0.9)"; g.beginPath(); g.ellipse(d.x, d.y, 80, 50, 0, 0, 7); g.fill(); }
    g.font = '400 18px "Do Hyeon"'; g.textAlign = "center"; g.lineWidth = 4; g.strokeStyle = "#000"; const wsh = d.used && !d.wish && d.price, tx = !d.used ? "약수 우물 · 다가가면 회복" : wsh ? `소원 엽전 · 엽전 ${d.price} → 강화 하나` : "말라붙은 우물"; if (!(d._tipSeen && performance.now() - d._tipSeen < 250)) itemLabel(g, tx, d.x, d.y + 70, !d.used ? "#e6efe6" : wsh ? ((G.p && G.p.gold || 0) >= d.price ? "#ffe08a" : "#a99") : "#a8a49c");
  }
  else if (d.type === "stairs" && IMG.portal_gate && IMG.portal_gate.naturalWidth) {
    const im = IMG.portal_gate, M = ASSETS.meta && ASSETS.meta.portal_gate, H = 190, sc = M ? H * M.s : H / im.naturalHeight, w = im.naturalWidth * sc, h = im.naturalHeight * sc;
    g.save(); const gl = g.createRadialGradient(d.x, d.y - 60, 5, d.x, d.y - 60, 140); gl.addColorStop(0, "rgba(255,196,110,0.30)"); gl.addColorStop(1, "rgba(255,196,110,0)"); g.fillStyle = gl; g.beginPath(); g.arc(d.x, d.y - 60, 140, 0, 7); g.fill(); { const sh = g.createRadialGradient(d.x, d.y + 16, 4, d.x, d.y + 16, w * 0.62); sh.addColorStop(0, "rgba(14,10,8,0.55)"); sh.addColorStop(1, "rgba(14,10,8,0)"); g.fillStyle = sh; g.save(); g.translate(d.x, d.y + 16); g.scale(1, 0.32); g.translate(-d.x, -(d.y + 16)); g.beginPath(); g.arc(d.x, d.y + 16, w * 0.62, 0, 7); g.fill(); g.restore(); }
    if (G.p && Math.hypot(G.p.x - d.x, G.p.y - d.y) < 110) g.globalAlpha = 0.55;
    g.drawImage(im, d.x - (M ? M.fx * sc : w / 2), d.y + 20 - (M ? M.fy * sc : h), w, h); g.globalAlpha = 1;
    if (d.hold > 0) { g.strokeStyle = "#ffe08a"; g.lineWidth = 6; g.shadowColor = "#ffb547"; g.shadowBlur = 12; g.beginPath(); g.arc(d.x, d.y - 70, 46, -Math.PI / 2, -Math.PI / 2 + Math.min(1, d.hold) * Math.PI * 2); g.stroke(); g.shadowBlur = 0; }
    g.font = '400 20px "Do Hyeon"'; g.textAlign = "center"; g.lineWidth = 4; g.strokeStyle = "#000"; g.strokeText("홍살문 · 1초 서 있기", d.x, d.y + 50); g.fillStyle = "#f0dcb0"; g.fillText("홍살문 · 1초 서 있기", d.x, d.y + 50); g.restore();
  }
  else if (d.type === "stairs") {
    g.save(); g.translate(d.x, d.y); g.shadowColor = "#ffcf4a"; g.shadowBlur = 30;
    for (let i = 0; i < 5; i++) { g.fillStyle = shade("#c8962a", -i * 18); g.fillRect(-60 + i * 6, -40 + i * 16, 120 - i * 12, 16); }
    g.shadowBlur = 0; g.font = '400 20px "Do Hyeon"'; g.textAlign = "center"; g.fillStyle = "#ffe08a"; g.fillText("다음으로 ▼", 0, 70); g.restore();
  }
}
// 길잡이: 방을 정리하면 갈 곳(우두머리 방 > 안 가 본 방 > 계단)을 화살표로
function drawGuide(g) {
  const p = G.p; if (!p || !p.alive || G.mode === "duel" || roomLocked() || G.client && !G.cur) return;
  const firstRun = SAVE && !SAVE.tutorial && !(G.opt && G.opt.multi); /* 12-10 POC 첫 플레이(GPT 2회 지적): 처음 하는 사람은 방 정리 뒤 문 방향을 못 찾음 → 안내를 아직 안 끝낸 판에만 화살표 켬(기본 끔 결정은 그대로) */
  if (!(SAVE && SAVE.settings && (SAVE.settings.guide || firstRun))) return; // 11-21 안내 화살표는 기본 끔(설정에서 켬) — 길은 스스로 찾는 맛
  let tx = null, ty = null, label = "";
  const st = G.drops.find((d) => d.type === "stairs");
  const DP = { N: [RW / 2, BT - 10], S: [RW / 2, BB + 10], W: [BL - 10, RH / 2 + 20], E: [BR + 10, RH / 2 + 20] };
  if (st) { tx = st.x; ty = st.y; label = "홍살문"; }
  else { const L = G.cur.links || {}; const ds = Object.keys(L); const boss = ds.find((d) => { const t = G.rooms.get(L[d]); return t && (t.type === "boss" || t.type === "exit") && !t.cleared; }); const nv = ds.find((d) => { const t = G.rooms.get(L[d]); return t && !t.visited; });
    const d = boss || (firstRun && G.cur.cleared ? nv : null); if (!d) return; [tx, ty] = DP[d]; label = boss ? (G.rooms.get(L[boss]).type === "boss" ? "우두머리" : "출구") : "안 가 본 방"; }
  const dd = Math.hypot(tx - p.x, ty - p.y); if (dd < 140) return;
  const a = Math.atan2(ty - p.y, tx - p.x), rr = 70 + Math.max(0, -Math.sin(a)) * 92, pul = 0.6 + Math.sin(G.time * 5) * 0.3;
  /* 12-23 안내 화살표가 위쪽 문을 가리킬 때 영웅 얼굴을 가림 → 위쪽일수록 반지름을 키워 머리 위로 */
  g.save(); g.translate(p.x + Math.cos(a) * rr, p.y - 20 + Math.sin(a) * rr); g.rotate(a); if (firstRun && !SAVE.settings.guide) g.scale(1.6, 1.6); g.globalAlpha = pul;
  g.fillStyle = label === "우두머리" ? "#ff6a5a" : "#ffd27a"; g.shadowColor = g.fillStyle; g.shadowBlur = 12;
  g.beginPath(); g.moveTo(16, 0); g.lineTo(-8, -10); g.lineTo(-3, 0); g.lineTo(-8, 10); g.closePath(); g.fill(); g.restore();
}
/* 12-25 물건 설명 상자가 조이스틱·기술 단추 밑에 깔리지 않게: 단추 자리(1초마다 다시 잼)를 게임 좌표로 바꿔 돌려줌 */
let _tipUi = { t: -1e9, L: [] };
function tipUiBoxes() { const now = performance.now(); if (now - _tipUi.t > 1000) { const R = cv.getBoundingClientRect(), k = cv.width / (R.width || 1); const A = [...document.querySelectorAll("#joy, .touch .sk, .touch .sk .key, .skills .sk, #hud > .hp-box, .hudbtns .pill, .hudbtns .btn, #hstage, #hboss")].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 14 && r.height > 7 && r.width < 640 && r.height < 240); _tipUi = { t: now, L: A.map((r) => [(r.left - R.left) * k, (r.top - R.top) * k, (r.right - R.left) * k, (r.bottom - R.top) * k]) }; } return _tipUi.L.map((q) => [(q[0] - view.ox) / view.s, (q[1] - view.oy) / view.s, (q[2] - view.ox) / view.s, (q[3] - view.oy) / view.s]); }
// 아이템 근처에 가면 효과 설명 (사용자 요청 11-10)
function drawItemInfo(g) {
  const p = G.p; if (!p || !p.alive) return;
  let best = null, bd = 170;
  for (const d of G.drops) { if (!["act", "shop", "chest", "spring", "stairs", "forge"].includes(d.type) || (d.type === "forge" && d.used) || d.sold || (d.type === "chest" && d.open) || (d.type === "spring" && d.used && (d.wish || !d.price))) continue; const dd = Math.hypot(d.x - p.x, d.y - p.y); if (dd < bd) { bd = dd; best = d; } }
  if (!best) return;
  const d = best; let title = "", col = "#ffe08a", lines = [];
  if (d.type === "act" || (d.type === "shop" && d.what === "act")) {
    const A = ACTIVES[d.k]; title = `[${ACT_TIER[A.rar].name}] ${A.name}${d.lv > 1 ? " " + lvT(d.lv) : ""}`; col = ACT_TIER[A.rar].col;
    lines = [A.desc, (IS_TOUCH ? `품속 물건 버튼으로 써요 · 대기 ${A.cd}초` : `품속 물건 · ${keyLabel(keyMap().act)} 키 · 대기 ${A.cd}초`), p.active ? (p.active.k === d.k ? "같은 것을 주우면 레벨 업" : p.actLock ? `🔒 잠금 중이라 줍지 않아요 (${IS_TOUCH ? "멈춤 창에서 풀기" : keyLabel(keyMap().lock) + " 키로 풀기"})` : `주우면 들고 있던 「${ACTIVES[p.active.k].name}」${josa(ACTIVES[p.active.k].name, "은", "는")} 바닥에 놓여요`) : "밟으면 주워요"];
  } else if (d.type === "shop" && d.what === "boon") { const B = BOONS[d.k]; title = B.name; col = RARITY[B.rar].col; lines = [B.desc, `강화 (${RARITY[B.rar].name}) · 이번 원정 동안 계속 적용`]; }
  else if (d.type === "shop" && d.what === "herb") { title = "회복 약초"; col = "#7fe08a"; lines = ["체력 40% 회복"]; }
  else if (d.type === "shop" && d.what === "item") { const I = SHOP_ITEMS[d.k]; title = I.name; lines = [I.desc]; }
  else if (d.type === "chest") { title = d.secret ? "옛 토벌꾼이 남긴 상자" : "보물상자"; lines = ["다가가면 열려요 · 엽전, 가끔 은전·회복 약초"]; }
  else if (d.type === "forge") { title = "떠돌이 대장간"; lines = ["떠돌이 대장장이는 기운도 쇠처럼 다시 두드린다지", `엽전 ${d.price}: 가진 강화 하나를 녹여 새 강화로 (한 번)`]; }
  else if (d.type === "spring") { if (d.used) { title = "소원 엽전"; lines = ["마른 우물에 엽전을 던지면 소원 하나는 들어준다지", `엽전 ${d.price} — 떨어졌다 다시 다가가면 강화 하나 고르기 (한 번)`]; } else { title = "약수 우물"; col = "#9fe8ff"; lines = ["다가가면 체력을 최대치까지 회복 (보호막 없음, 한 번)"]; } }
  else if (d.type === "stairs" && d.raid) { title = "다음 우두머리 홍살문"; lines = [`문 안에 1초 서 있으면 ${G.raidN + 1}번째 우두머리가 나와요`, "그 전에 보부상에게 물건을 사 두세요"]; }
  else if (d.type === "stairs") { title = "홍살문"; lines = [hellNoHeal() ? "문 안에 1초 서 있으면 다음 관문으로 (매우 어려움: 회복 없음)" : "문 안에 1초 서 있으면 다음 관문으로 · 체력 25% 회복", "그 전에 다른 방을 둘러봐도 돼요"]; }
  if (d.type === "shop") lines.push(`가격 엽전 ${d.price} · 내 엽전 ${p.gold || 0}${(p.gold || 0) >= d.price ? " · 밟으면 사요" : " · 모자라요"}`);
  g.save(); g.font = '400 19px "Do Hyeon", sans-serif';
  const body = '15px "Gowun Dodum", sans-serif';
  let w = g.measureText(title).width; g.font = body; for (const l of lines) w = Math.max(w, g.measureText(l).width);
  { const T = typeof I18N !== "undefined" && I18N.lang === "en" ? I18N.tr : (t) => t, out = []; lines.forEach((l, i) => { let cur = ""; for (const wd of T(l).split(" ")) { const nx = cur ? cur + " " + wd : wd; if (cur && g.measureText(nx).width > 490) { out.push([cur, i]); cur = wd; } else cur = nx; } out.push([cur, i]); }); lines = out; }
  w = Math.min(520, w + 28); const h = 34 + lines.length * 21;
  const vx0 = Math.max(BL + 4, view.x0 != null ? view.x0 + 8 : 0), vx1 = Math.min(BR - 4, view.x1 != null ? view.x1 - 8 : RW), vy0 = Math.max(BT + 4, view.y0 != null ? view.y0 + 90 : 0);
  /* 12-25 C1: 상자가 물건 위 고정 자리라 가까이 온 영웅을 덮음(최대 75%) → 영웅과 안 겹치는 자리를 차례로 고르고, 쓰던 자리가 괜찮으면 그대로 둠 */
  const vy1 = Math.min(BB + 40, view.y1 != null ? view.y1 - 34 : 1e9), fy = unitFootY(p), cx = clamp(d.x - w / 2, vx0, vx1 - w);
  const ups = [d.y - 110 - h, d.y + 80, Math.min(d.y - 110, fy - 145) - h, Math.max(d.y + 80, fy + 30), d.y - 60 - h / 2], slots = [[cx, ups[0]], [cx, ups[1]], [cx, ups[2]], [cx, ups[3]], [p.x + 55, ups[4]], [p.x - 55 - w, ups[4]]];
  for (const X of [d.x + 60, d.x - 60 - w, p.x + 55, p.x - 55 - w, d.x + 200, d.x - 200 - w, d.x + 340, d.x - 340 - w]) for (const Y of ups) slots.push([clamp(X, vx0, vx1 - w), Y]);
  const fits = (q) => q[0] >= vx0 - 1 && q[0] + w <= vx1 + 1 && q[1] >= vy0 && q[1] + h <= vy1, clear = (q) => q[0] > p.x + 45 || q[0] + w < p.x - 45 || q[1] > fy + 8 || q[1] + h < fy - 135;
  const ov = (q, r) => Math.max(0, Math.min(q[0] + w, r[2]) - Math.max(q[0], r[0])) * Math.max(0, Math.min(q[1] + h, r[3]) - Math.max(q[1], r[1]));
  const ub = tipUiBoxes(), its = G.drops.filter((e) => !e.sold && Math.abs(e.x - d.x) < 620 && Math.abs(e.y - d.y) < 420).map((e) => [e.x - 48, e.y - 62, e.x + 48, e.y + (e.type === "shop" ? 66 : 28)]);
  const nb = G.codexNote && G.codexNote._b; if (nb && G.time - G.codexNote.t0 < (G.codexNote.dur || 2.2)) ub.push([(nb[0] - view.ox) / view.s, (nb[1] - view.oy) / view.s, (nb[2] - view.ox) / view.s, (nb[3] - view.oy) / view.s]);
  const cur = d._tipS != null && performance.now() - d._tipSeen < 600 ? slots[d._tipS] : null, bad = (q) => { let a = 0, m = 0; for (const r of ub) a += ov(q, r); for (const r of its) m = Math.max(m, ov(q, r) / ((r[2] - r[0]) * (r[3] - r[1]))); return Math.min(1.5, a / (w * h) * 2) + m * 0.6 + Math.hypot(q[0] + w / 2 - d.x, (q[1] + h / 2 - d.y) * 0.8) * 0.0007 + (cur ? Math.hypot(q[0] - cur[0], q[1] - cur[1]) * 0.0003 : 0); };
  const cost = slots.map((q) => (fits(q) && clear(q) ? bad(q) : 9)), lo = Math.min(...cost), nowT = performance.now();
  let si = lo >= 9 ? -1 : d._tipS != null && cost[d._tipS] <= lo + 0.1 ? d._tipS : cost.indexOf(lo);
  const ns = si < 0 ? null : si, fresh = !(nowT - d._tipSeen < 600); d._tipSeen = nowT;
  if (fresh) { d._tipS = ns; d._tipT = nowT; d._tipO = 0; } else if (d._tipS !== ns) { if (!d._tipO) d._tipO = nowT; if (nowT - d._tipO > 90) { d._tipS = ns; d._tipT = nowT; d._tipO = 0; } } else d._tipO = 0;
  si = d._tipS == null ? -1 : d._tipS; let [x, y] = si < 0 ? slots[0] : slots[si]; if (si < 0 && y < vy0) y = d.y + 80; /* 12-25 Fable 7.8: 옆 물건·기술 막대·단추 글자도 피하고, 자리를 옮길 때 옛 상자가 스며 사라진 뒤 새 자리에 나옴 */
  g.globalAlpha = Math.min(1, (170 - bd) / 40) * (d._tipO ? clamp(1 - (nowT - d._tipO) / 90, 0, 1) : clamp((nowT - d._tipT) / 180, 0, 1));
  g.fillStyle = "rgba(16,14,12,0.92)"; roundRect(g, x, y, w, h, 10); g.fill(); g.strokeStyle = col; g.lineWidth = 2; g.stroke();
  g.textAlign = "left"; g.fillStyle = col; g.font = '400 19px "Do Hyeon", sans-serif'; g.fillText(title, x + 14, y + 24);
  g.font = body; lines.forEach(([l, li], i) => { g.fillStyle = li === 0 ? "#f1ebdf" : "#d2c8b6"; g.fillText(l, x + 14, y + 46 + i * 21, w - 24); });
  g.restore();
}
// 효과 그림으로 그리기 (그림이 없으면 false → 예전 방식)
// Blender 로 만든 움직이는 효과 시트 (11-15 사용자: 기술 효과에 블렌더 적용) — art/vfx_<종류>_anim.webp, 4열 x 3줄 12장.
// 한 번 터지는 효과를 그릴 때만 진행도(FXK 0~1)에 맞는 칸을 고른다. 시트가 아직 없으면(받는 중) 예전 한 장 그림.
const ANIM_N = 12, ANIM_COLS = 4, ANIM_KINDS = new Set(["slash", "burst", "shock", "smoke", "hit", "bolt", "beam"]);
let FXK = -1;
function animCell(key, col) {
  if (FXK >= 0 && key.startsWith("cvfx_")) { // 11-16 full 3D: 영웅·속성 효과도 Blender 12장 (<키>_anim, 4x3)
    const sh = IMG[key + "_anim"]; if (!sh || !sh.naturalWidth) return null;
    const i = FX_INK.has(key) ? Math.min(ANIM_N - 1, 2 + Math.floor(FXK * (ANIM_N - 2))) : Math.min(ANIM_N - 1, Math.floor(FXK * ANIM_N)), cw = sh.naturalWidth / ANIM_COLS, ch = sh.naturalHeight / 3;
    return { im: sh, sx: (i % ANIM_COLS) * cw, sy: Math.floor(i / ANIM_COLS) * ch, sw: cw, sh: ch };
  }
  if (FXK < 0 || !ANIM_KINDS.has(key)) return null;
  const sh = IMG["vfx_" + key + "_anim"]; if (!sh || !sh.naturalWidth) return null;
  const im = vfxImg(key + "_anim", col); if (!im) return null;
  const i = Math.min(ANIM_N - 1, Math.floor(FXK * ANIM_N)), cw = im.width / ANIM_COLS, ch = im.height / Math.ceil(ANIM_N / ANIM_COLS);
  return { im, sx: (i % ANIM_COLS) * cw, sy: Math.floor(i / ANIM_COLS) * ch, sw: cw, sh: ch };
}
// 12-02 사용자 "렉 없이 부드럽게": 첫 기술을 쓸 때 효과 그림을 처음 풀고(디코딩) 색을 입히느라 80~180ms 멈추던 것(CPU 4배 느림 측정)
// → 판 시작 때 내 영웅의 기술·타격 효과와 공용 효과 그림을 화면 밖에서 미리 풀어 둠. 디코딩은 img.decode()(별도 스레드), 색 입히기는 남는 시간에 하나씩.
function prewarmFx() {
  if (!G || !G.p || !IMG) return; const id = G.p.id, col = (G.p.def && G.p.def.col) || "#ffffff";
  const keys = Object.keys(IMG).filter((k) => k.startsWith("cvfx_sk_" + id) || k.startsWith("cvfx_" + id + "_") || (k.startsWith("vfx_") && !k.endsWith("_n")) || k.startsWith("cvfx_hit") || k.startsWith("cvfx_el_"));
  for (const k of keys) { const im = IMG[k]; if (im && im.decode && im.complete) im.decode().catch(() => {}); }
  const tint = [...ANIM_KINDS].map((k) => [k + "_anim", col]).concat([...ANIM_KINDS].map((k) => [k, col]), [["rune", col], ["vortex", col]]);
  const ric = window.requestIdleCallback || ((f) => setTimeout(() => f({ timeRemaining: () => 8 }), 30));
  const step = (dl) => { while (tint.length && dl.timeRemaining() > 4) { const [k, c] = tint.shift(); try { vfxImg(k, c); } catch (e) { } } if (tint.length) ric(step); };
  ric(step);
}
function drawFxImg(g, f, k) {
  FXK = k; const r = drawFxImg0(g, f, k); FXK = -1; return r;
}
function drawFxImg0(g, f, k) {
  if (f.k === "sig") { sigHalf(g, f, k, false); return true; } /* 12-12 Fable 11차: 앞 절반이 공용 그림 vfx_slash 에 매여 그 그림이 없으면 통째로 빠짐 */
  if (!IMG.vfx_slash || !IMG.vfx_slash.naturalWidth) return false;
  const fade = 1 - k, col = pigment(f.col || "#ffffff");
  switch (f.k) {
    case "slash": { const ck = f.cid ? "cvfx_" + f.cid + "_hit" : null, hk = fx9("slashHold"), fd = 0.9 * (k < hk ? 1 : Math.max(0, 1 - Math.pow((k - hk) / (1 - hk), 1.6))), S = fx9("slashK"); /* 12-09 세 AI: 0.1초까지 진하게 유지 후 빠르게 사라짐 + 위에서 비스듬히 보는 바닥에 맞춘 타원(Y 압축) */
      const ci = f.cmb ? fx9("cmbK")[f.cmb - 1] || 1 : 1.15; g.save(); g.translate(f.x + Math.cos(f.a) * fx9("slashFwd"), f.y + Math.sin(f.a) * fx9("slashFwd") * fx9("slashY")); g.scale(1, fx9("slashY") * (f.cmb === 2 ? -1 : 1)); let ok; /* 12-09 GPT 3회차: 발밑 고리처럼 보임 → 중심을 타격점 쪽으로 */
      { const bi = IMG.vfx_ink_brush; if (bi && (bi.naturalWidth || bi.width) && fd > 0) { const bw = fx9("brushW") * ci * (0.92 + k * 0.16), bh = bw * (bi.height || bi.naturalHeight) / (bi.width || bi.naturalWidth); g.save(); g.rotate(f.a); g.scale(-1, 1); g.globalAlpha = fd * fx9("brushA"); g.drawImage(bi, -bw * 0.62, -bh / 2, bw, bh); g.restore(); } } /* 12-09 GPT 프롬프트·Gemini 그림: 한지 속·주홍 테·먹 꼬리 붓 베기 */ /* 2타는 반대 방향 호(위아래 뒤집기) */
      if (ck && IMG[ck] && IMG[ck].naturalWidth) ok = vfx(g, ck, null, 0, 0, f.r * 2.4 * S * ci * (0.85 + k * 0.25), f.r * 2.4 * S * ci * (0.85 + k * 0.25), f.a, fd * 1.15); else ok = vfx(g, "slash", col, 0, 0, f.r * 2.3 * S * ci * (0.85 + k * 0.25), f.r * 2.3 * S * ci * (0.85 + k * 0.25), f.a, fd * 1.2);
      g.restore(); return ok; }
    case "ring": { const R = f.r * 2 * (0.55 + k * 0.6), ck = f.cid ? "cvfx_" + f.cid + "_hit" : null; if (ck && IMG[ck] && IMG[ck].naturalWidth) vfx(g, ck, null, f.x, f.y - 10, R, R * 0.8, 0, fade * 1.1); else vfx(g, "burst", col, f.x, f.y - 10, R, R * 0.8, 0, fade * 1.1); vfx(g, "shock", col, f.x, f.y, f.r * 2 * (0.4 + k * 0.8), f.r * 1.4 * (0.4 + k * 0.8), 0, fade); return true; }
    case "sig": { const e = 1 - Math.pow(1 - Math.min(1, k * 2.2), 3), S = f.r * 2.3 * (0.55 + e * 0.5); sigHalf(g, f, k, false); return true; } /* 12-05 앞쪽 절반(바닥 지점보다 아래)만 캐릭터 위에 — 뒤쪽 절반은 drawFxGround 가 캐릭터 뒤에 */ /* 12-05 세로 0.92→0.8: 위에서 비스듬히 보는 바닥 시점에 맞춤 */
    case "sigL": { const e = Math.min(1, k * 3); g.save(); g.translate(f.x, f.y); g.rotate(f.a); vfx(g, f.key, null, f.len / 2, 0, f.len * (0.6 + e * 0.4), Math.max(f.w * 2.4, 120), 0, Math.min(1, (1 - k) * 2.2)); g.restore(); return true; }
    case "aura": { if (f.ink) break; /* 12-03 사용자 "품속 물건 쓸 때 범위 표시가 또 단조로워짐" — 예전 타원 세 줄 → 바닥 충격 고리(눌린 원근) + 몸을 감싸 솟는 빛 + 불티. 몸을 가리지 않게 빛은 뒤로, 고리는 발밑 */
      const u = f.u || f, e = 1 - Math.pow(1 - Math.min(1, k * 1.8), 3), R = 70 + e * 110;
      vfx(g, "shock", col, u.x, u.y + 6, R * 2, R * 0.8, 0, fade * 1.1);
      vfx(g, "burst", col, u.x, u.y - 46, 120 + e * 40, 170 + e * 60, 0, fade * 0.55);
      if (!f._em) f._em = 0; if (f.t > f._em) { f._em = f.t + 0.05; for (let i = 0; i < 3; i++) G.parts.push({ ws: 1, wc: (() => { const n = parseInt(String(col).slice(1), 16) || 0xffd27a; return `${n >> 16},${(n >> 8) & 255},${n & 255}`; })(), x: u.x + rnd(-34, 34), y: u.y - rnd(0, 30), vx: rnd(-20, 20), vy: rnd(-180, -90), t: 0, max: rnd(0.35, 0.6), s: rnd(2, 3.5) }); }
      return true; }
    case "hit": return vfx(g, "hit", col, f.x, f.y, f.r * (0.7 + k * 0.6), f.r * (0.7 + k * 0.6), f.a, fade * (f.ink ? 0.45 : 1.2));
    case "step": return vfx(g, "smoke", col, f.x, f.y - 6, 46 * (0.5 + k * 0.9), 22 * (0.5 + k * 0.9), 0, fade * 0.45);
    case "puff": return vfx(g, "smoke", col, f.x, f.y - 30, 110 * (0.6 + k * 0.6), 110 * (0.6 + k * 0.6), 0, fade);
    case "land": { vfx(g, "shock", col, f.x, f.y + 10, 80 + k * 260, (80 + k * 260) * 0.45, 0, fade); return vfx(g, "smoke", col, f.x, f.y - 10, 160, 120, 0, fade * 0.8); }
    case "beam": { const im = vfxImg("beam", col); if (!im) return false; const ac = animCell("beam", col); g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = (ac ? Math.min(1, 1.6 - k) : fade) * (f.ink ? 0.5 : 1); g.translate(f.x, f.y); g.rotate(f.a); if (ac) g.drawImage(ac.im, ac.sx, ac.sy, ac.sw, ac.sh, -20, -f.w * 1.4 * (1 - k * 0.4), f.len + 40, f.w * 2.8 * (1 - k * 0.4)); else g.drawImage(im, -20, -f.w * 1.4 * (1 - k * 0.4), f.len + 40, f.w * 2.8 * (1 - k * 0.4)); g.restore(); return true; }
    case "boltDown": { vfx(g, "bolt", col, f.x, f.y - 250, 160, 520, 0, fade * 1.2); vfx(g, "burst", col, f.x, f.y, f.r * 2, f.r * 1.5, 0, fade); return true; }
    case "bolt": { const L = Math.hypot(f.x2 - f.x, f.y2 - f.y), a = Math.atan2(f.y2 - f.y, f.x2 - f.x) - Math.PI / 2; const im = vfxImg("bolt", col); if (!im) return false; const ac = animCell("bolt", col); g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = (ac ? Math.min(1, 1.6 - k) : fade) * (f.ink ? 0.4 : 1); /* 12-12 테스트부: 먹 영웅 번개에 옛 하늘빛 */ g.translate(f.x, f.y); g.rotate(a); if (ac) g.drawImage(ac.im, ac.sx, ac.sy, ac.sw, ac.sh, -40, 0, 80, L); else g.drawImage(im, -40, 0, 80, L); g.restore(); return true; }
  }
  return false;
}
function glowDot(g, x, y, r, col) { if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(r) || r <= 0) return; const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, "#fff"); gr.addColorStop(0.35, col); gr.addColorStop(1, hexA(col, 0)); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
/* 12-03 쾌적화: 층 색 보정은 그리는 칸 하나만(띠 전체를 한 번에 걸면 30~120ms 끊김). 띠 전체 사본이 이미 있으면 그것을 씀 */
/* 12-11 Fable 검수: 요괴 동작 시트가 캔버스(complete 없음)라 번쩍임·색 입히기가 원본 그대로 나오던 버그 → 그림·캔버스·ImageBitmap 모두 준비됨으로 봄 */
function tintReady(img) { return !!img && ((img.complete && img.naturalWidth) || ((img._bm || img.getContext || (typeof ImageBitmap !== "undefined" && img instanceof ImageBitmap)) && img.width)); }
function tintedCell(img, key, filter, cel) {
  const whole = tintCache[key + filter]; if (whole) return [whole, cel];
  if (!tintReady(img)) return [img, cel];
  const k = key + filter + "|" + cel.sx; let c = tintCache[k];
  if (!c) { c = document.createElement("canvas"); c.width = cel.sw; c.height = cel.sh; const x = c.getContext("2d"); x.filter = filter; drawCell(x, img, cel, 0, 0, cel.sw, cel.sh); tintAdd(c, filter); tintCache[k] = c; }
  return [c, { sx: 0, sw: cel.sw, sh: cel.sh }];
}
function tinted(img, key, filter) {
  const k = key + filter; if (tintCache[k]) return tintCache[k];
  if (!tintReady(img)) return img;
  const c = document.createElement("canvas"); c.width = img.naturalWidth || img.width; c.height = img.naturalHeight || img.height; const x = c.getContext("2d"); x.filter = filter; x.drawImage(img, 0, 0); tintAdd(c, filter); tintCache[k] = c; return c;
}
// 동작 그림 고르기: 걷기(걷기1·기본·걷기2·기본), 공격, 기술. 우두머리는 공격 자세
/* 12-09 GPT·Gemini 공통 지적 "캐릭터·요괴가 작아 바닥에 묻힘": 그림만 1.25배(GPT 1.2~1.3, Gemini 1.25~1.45 겹치는 값), 충돌·이동은 그대로. 모두 같은 배율이라 서로 크기 비율은 hero_size_lock 그대로 */
const UNIT_DRAW_K = (typeof window !== "undefined" && window.__UDK) || 1.25;
const HPBAR_UP = { spear: 1.55, archer: 1.42, musa: 1.20, gunner: 1.36, monk: 1.38, yakcho: 1.42, hwarang: 1.38, haerang: 1.38, dosa: 1.40, priest: 1.40, keeper_f: 1.42, keeper_m: 1.45 }; /* 12-19 Fable: 남 공격 등불이 바와 겹침 1.42→1.60 */ /* 12-14 연화 새 띠 ms 1.10(앞 103px): 기본 1 은 머리와 19px 겹침 → 1.40 */ /* 12-13 청운 새 띠: 상투 장식, ms 1.10(앞 97→106px), 1.70·1.54 는 서기 여유 41·27px → 1.40 */ /* 12-13 해랑: Fable 24차 크기 7.0 → ms 0.93(앞 105px) 에 맞춰 바 1.52→1.38 */ /* 12-13 사다함 새 띠(상투·관): 1.38 시작, 전 칸 바 겹침으로 확정 */ /* 12-13 초롱 새 띠: Fable 21차 크기 7.5(ms 0.92 로 앞 95px) → ms 1.10(lineup 기준 머리꼭대기~발 앞 104.4px, 다섯 영웅 102~108), 바 1.42(1.38 은 최소 여유 1px), Fable 22차 합격 */ /* 12-12 도윤 넓은 전립 챙이 머리 위 체력바를 가로지름 → 도윤만 체력바를 모자 위로 */ /* 12-13 Fable 14차: 도윤 왼쪽 띠 창끝(걷기·달리기·맞기·기술)이 바에 닿음 → 1.37→1.55 (화면 약 16px 위) */ /* 12-13 Fable 16·17차 범위 밖: 설아 앞 맞기 머리·위 공격 끝칸·기술 활이 바에 닿음 → 설아 1.30→1.42 */ /* 12-13 무진(맨손 승려) 1.38: 머리 20도 젖힘 띠 기준 전 338칸 겹침 0·여유 5px↑ */
const HPBAR_BACK = { musa: 1.075, spear: 1.42, haerang: 1.30, dosa: 1.46 }; /* 12-14 청운 ②M 새 띠: 뒤 3방향 공격 3·4칸 부적을 머리 위로 들어 바와 0px → 1.46(1.50 은 뒤 서기 여유 31px 로 뜸) */ /* 12-14 Fable 25차: 해랑 뒤 띠 ms 1.00·0.98 로 키움 → 뒤 공격 여유 4px → 1.30 */ /* 12-13 Fable 24차 해랑: ms 1.06→0.93(앞 키 121→105px) 뒤 바 1.38 은 뒤 머리~바 약 32px → 뒤 3방향 1.24 */ /* 12-13 Fable 15차: 도윤 뒷모습은 바가 머리에서 40px 떠 보임 → 뒤 3방향만 1.42 */
/* 12-28 우두머리 뒤라 막대를 우두머리 다음에 그리는 중인가. 우두머리가 갑자기 사라져도 0.2초 뒤엔 평소대로(막대가 영영 숨지 않게) */
/* 주인공 몸 상자가 우두머리 몸 상자(그림 폭의 0.72, 넓은 우두머리는 HIDE_W, 높이의 0.92)에 가려진 비율 */
const HIDE_W = { b_seongju: 0.4, b_boss2: 0.44, b_boss3: 0.3, b_boss4: 0.5, m_bakjwi: 0.4, m_beoseot: 0.4, m_bulgae: 0.44, m_gangcheol: 0.42, m_geomi: 0.46, m_jeoseungsae: 0.4, m_jine: 0.44, m_umama: 0.44 };
function hideK(q, b, bh, bw) { const w = 26, h = 84 * UNIT_DRAW_K, f = unitFootY(q), F = unitFootY(b), k = HIDE_W[b.img] || 0.36, ox = Math.min(q.x + w, b.x + bw * k) - Math.max(q.x - w, b.x - bw * k), oy = Math.min(f, F) - Math.max(f - h, F - bh * 0.92); return ox > 0 && oy > 0 ? ox * oy / (2 * w * h) : 0; }
function barHeld(u) { const b = u._barLiftU; return u._barLift > 1 && b && b.alive && Math.abs(G.time - (u._barLiftT || 0)) < 0.2; }
/* 12-28 GPT·Gemini 둘 다 같은 답: 주인공이 큰 우두머리 바로 앞에 서면 머리 위 막대가 얼굴·수염을 덮음 → 겹칠 때만 발밑으로(0.1초에 옮김, 8px 여유로 깜빡임 막음) */
/* 12-31 Fable 14차: 앞·뒤 두 값으로만 맞춰 방향마다 3~12px 로 들쑥날쑥하던 것 → 서기 띠에서 잰 방향별 머리 꼭대기(발 기준점 위, 띠 px)에서 늘 화면 8px 위. 방향이 바뀌면 부드럽게 옮김 */
const HEAD_TOP = { musa: { "": 290, L: 287, f: 302, fd: 300, fd_L: 296, b: 264, bd: 262, bd_L: 266 } };
function heroBarTop(u) { const T = HEAD_TOP[u.art]; if (!T || !u._ftS) return u.y - 92 * UNIT_DRAW_K * heroBarUp(u); const m = /_a_[a-z]+_?(.*)$/.exec(u._barKey || ""), css = (view.s / (view.dpr || 1)) || 1, t = (T[m ? m[1] : ""] || T[""]) * u._ftS + 6 + (window.__barGap ?? 8) / css, dt = clamp(G.time - (u._barHT ?? -1), 0, 0.05); u._barHT = G.time; u._barH = u._barH === undefined ? t : u._barH + (t - u._barH) * (1 - Math.exp(-12 * dt)); return unitFootY(u) - u._barH; }
function heroBarY(u) { const top = heroBarTop(u), b = G.bossUnit; let on = false; if (b && b.alive && b._bodyH && unitFootY(u) >= unitFootY(b) - (u._barFoot ? 8 : 0)) { const m = u._barFoot ? 8 : 0; on = top < unitFootY(b) - b._bodyH * 0.05 + m && top > b.y - b._bodyH - m && Math.abs(u.x - b.x) < b._bodyW * 0.32 + 30 + m; } u._barFoot = on; const dt = clamp(G.time - (u._barFT || 0), 0, 0.05); u._barFT = G.time; u._barFK = clamp((u._barFK || 0) + (on ? dt : -dt) / 0.1, 0, 1); { const y = top + (unitFootY(u) + 12 - top) * u._barFK; u._barOff = y - u.y; /* 자리가 확 바뀌어도(문·이동) 맞게 몸 기준 높이로 */ return y; } }
function heroBarUp(u) { const up = HPBAR_UP[u.art] || 1, bk = HPBAR_BACK[u.art]; return bk ? up + (bk - up) * (u._barB || 0) : up; }
/* 12-09 세 AI 캐릭터 1회차 크기 규격(영웅 표준 138px=100%): 무사 164→142, 무진 117→128, 먹물 요괴 94→108, 해골 궁수 94→100 (그림만, 충돌 그대로). 시험 window.__SZ9 */
const MOB_ASK = new Set(), MOB_FY = { e_slime: 10 }; /* 12-14 슬라임 떠 보임: 기준점이 아래로 늘어진 가는 먹물 방울 끝(몸통보다 15칸 아래)이라 몸통이 그림자 위에 뜸 → 기준점을 몸통 쪽으로 10칸 올림(방울 끝은 그림자 속에 번짐). 다리 있는 요괴는 발끝이 원래 가늘어 그대로 */
const SIZE9 = { "spr_musa": 0.866, "spr_monk": 1.094, e_slime: 1.15, e_skel: 1.06 };
/* 12-23 공격 시간표(GPT·Gemini 같은 비율 골라임, 길이는 GPT 0.28·Gemini 0.32 사이 Claude 중간 0.30·쿨타임×0.85): 예전엔 6칸이 0.22초에 앞칸부터 빠르게 지나 예비동작 칸이 안 그려졌음. 한 화면에 한 칸 이상 건너뛰지 않음 */
const ATK_T6 = [0.2, 0.17, 0.065, 0.21, 0.19, 0.165];
function atkFrame(u, n) {
  const p = Math.max(0, Math.min(0.9999, 1 - u.atkAnim / (u._atkD || 0.22))); let f = n - 1;
  if (n === 6) { let c = 0; for (let i = 0; i < 6; i++) { c += ATK_T6[i]; if (p < c) { f = i; break; } } } else f = Math.min(n - 1, Math.floor(p * n));
  if (u.atkAnim > (u._afA ?? 0)) { u._af = -1; u._afTm = null; } u._afA = u.atkAnim;
  if (u._afTm === G.time) return Math.max(0, u._af); if (f > u._af + 1) f = u._af + 1; u._af = f; u._afTm = G.time; return f;
}
/* 12-28 여백 자른 띠: 계산은 예전 칸 크기(sw·sh) 그대로, 그림만 잘린 자리 cr=[x,y,w,h] 에서 가져와 같은 곳에 그림 */
function cutOf(A, mk, f) { const c = A.cr && A.cr[mk]; return c ? { x: c[0], y: c[1], w: c[2], h: c[3], f, W: A.m[mk] * A.cw, H: A.ch } : null; }
// 12-28 배포 순간에는 옛 목록의 자르지 않은 띠가 올 수 있음 → 그림 크기를 보고 자른 띠일 때만 자른 자리로 읽음
function cutFor(img, cel) { const q = cel.cr; return q && ((img.naturalWidth || img.width) !== q.W || (img.naturalHeight || img.height) !== q.H) ? q : null; }
function drawCell(C, img, cel, x, y, w, h) {
  if (!cel) { C.drawImage(img, x, y, w, h); return; }
  const c = cutFor(img, cel); if (!c) { C.drawImage(img, cel.sx, 0, cel.sw, cel.sh, x, y, w, h); return; }
  const kx = w / cel.sw, ky = h / cel.sh; C.drawImage(img, c.f * c.w, 0, c.w, c.h, x + c.x * kx, y + c.y * ky, c.w * kx, c.h * ky);
}
function drawCellRow(C, img, cel, sy, sh, x, y, w, h) {
  const c = cel && cutFor(img, cel); if (!c) { C.drawImage(img, cel ? cel.sx : 0, sy, cel ? cel.sw : img.naturalWidth || img.width, sh, x, y, w, h); return; }
  const a = Math.max(sy, c.y), b = Math.min(sy + sh, c.y + c.h); if (b <= a) return;
  const kx = w / cel.sw, ky = h / sh; C.drawImage(img, c.f * c.w, a - c.y, c.w, b - a, x + c.x * kx, y + (a - sy) * ky, c.w * kx, (b - a) * ky);
}
function spriteFor(u) {
  let base, H;
  if (u.kind === "hero") { base = "spr_" + u.art; H = 105; }
  else if (u.kind === "pet") { base = u.img; H = 52; } // 영웅(105)의 절반 (사용자 요청 11-11)
  else if (u.kind === "boss") { base = u.img; H = u.r * 3.2; }
  else { base = u.img; H = u.r * 2.9; }
  H *= UNIT_DRAW_K * ((window.__SZ9 && window.__SZ9[base]) || SIZE9[base] || 1);
  const M = ASSETS.meta && ASSETS.meta[base], fr = (M && M.frames) || [];
  let key = base;
  // 3D 모션 (11-15 사용자: full 3D 모션, Blender 뼈대 동작 렌더 → <base>_a_<동작> 가로 띠). 기술은 그려진 효과가 있어 예전 그림.
  const A = M && M.anim;
  if (A && !(u.skillAnim > 0 && fr.includes("skill") && !A.m.skill)) {
    // 이동: 영웅은 입력, 나머지는 위치 변화로 판단 / 방향: 위아래로 많이 움직이면 앞(아래)·뒤(위) 모습 (11-16 방향별 3D 모션)
    const ddx = u.x - (u._ax ?? u.x), ddy = u.y - (u._ay ?? u.y); u._ax = u.x; u._ay = u.y;
    const mv = u.kind === "hero" ? !!(u.moving || u.dash) : Math.hypot(ddx, ddy) > 0.25;
    // 8방향 (11-16 full 3D): 옆 s · 앞 대각 fd · 앞 f · 뒤 대각 bd · 뒤 b (왼쪽은 좌우 뒤집기). 각도 = 움직이는 방향
    const d8 = (dx, dy) => { const a = Math.atan2(dy, Math.abs(dx)) * 57.3; return a > 67.5 ? "f" : a > 22.5 ? "fd" : a < -67.5 ? "b" : a < -22.5 ? "bd" : "s"; };
    if (Math.hypot(ddx, ddy) > 0.25 && !(u.dash && u.dash.bk) && (mv || u.kind !== "hero")) u._dir = d8(ddx, ddy); /* 12-19 Fable: 뒷걸음은 물러나도 얼굴은 적 쪽 */
    /* 12-25 C6(GPT·Gemini): 공격·기술 뒤 제자리에 서면 쏜 쪽을 그대로 봄(걸으면 바로 걷는 쪽) */
    if (u.kind === "hero" && u.face != null && !mv && (u.atkAnim > 0 || u.skillAnim > 0)) u._dir = d8(Math.cos(u.face), Math.sin(u.face));
    const ALT = { fd: "f", bd: "b" }, R = (mm) => (A.m[mm] || 8) / 8; // 장 수가 늘어도(8→12) 같은 빠르기
    const pick = (m, dir) => (dir !== "s" && A.m[m + "_" + dir] ? m + "_" + dir : ALT[dir] && A.m[m + "_" + ALT[dir]] ? m + "_" + ALT[dir] : m);
    const dir = u._dir || "s", vw = (m) => pick(m, dir);
    const HURT = u.kind === "hero" ? 0.28 : u.kind === "mob" ? 0.2 : 0.22;
    if (u.kind === "pet") { if (u.cd > (u._lcd ?? 0) + 0.15) u.atkUntil = G.time + 0.28; u._lcd = u.cd; } /* 펫 공격 순간 (3D 동작에서도) */
    const atkOn = u.atkAnim > 0 || u.st === "wind" || (u.kind === "boss" && (u.atkT > 0 || u.flash > 0) && u.st !== "charge") || (u.kind === "pet" && u.atkUntil > G.time);
    let m = vw("idle"), f = Math.floor((G.time * 7 + (u.ph || 0) * 3) * R(vw("idle")));
    if (u.skillAnim > 0 && A.m.skill) { m = "skill"; if (u.kind === "hero" && u.face != null) m = pick(m, d8(Math.cos(u.face), Math.sin(u.face))); const q = 1 - u.skillAnim / 0.4; f = Math.min(A.m[m] - 1, Math.floor((1 - Math.pow(1 - q, 3)) * A.m[m])); } /* 12-03 준비는 빠르게, 끝 자세에 머묾 */
    else if (u.kind === "boss" && u.castT > 0 && A.m.skill) { m = vw("skill"); f = Math.min(A.m[m] - 1, Math.floor(G.time * 10) % (A.m[m] + 4)); }
    else if (u.getupT > 0 && A.m.getup) { m = "getup"; f = Math.floor((1 - u.getupT / 0.8) * A.m.getup); } // 부활 — 일어나기 (Mixamo, 11-16)
    else if (u.hurtT > 0 && A.m.hurt) { m = vw("hurt"); f = Math.floor((1 - u.hurtT / HURT) * A.m[m]); } /* 12-11 Fable 2차: 맞기가 어느 방향이든 옆모습 한 장만 나오던 것 → 방향별 맞기 띠 */
    else if (u.stunT > 0 && A.m.dizzy) { m = vw("dizzy"); f = Math.floor((G.time * 9 + (u.ph || 0) * 3) * R(m)); } // 기절 — 어지러움
    else if (atkOn && A.m.attack) { m = u.atkAlt && A.m.attack2 ? "attack2" : "attack"; if (u.face != null) m = pick(m, d8(Math.cos(u.face), Math.sin(u.face))); else if (u.kind === "boss") m = vw(m); /* 12-27 뒤 띠가 있는 우두머리는 위를 보고 칠 때 뒤 공격 */ f = u.atkAnim > 0 ? atkFrame(u, A.m[m]) : u.kind === "pet" ? Math.floor((1 - (u.atkUntil - G.time) / 0.28) * A.m[m]) : Math.floor(G.time * 14 * R(m)); } // 칼 공격 두 가지 번갈아
    else if (u.celebT > 0 && A.m.victory && !mv) { m = "victory"; { const q = 1 - u.celebT / 0.9; f = MATCH[u.art] && A.m.victory === 6 ? (q < 0.1 ? 0 : q < 0.21 ? 1 : q < 0.34 ? 2 : q < 0.62 ? 3 : q < 0.92 ? 4 : 5) : Math.floor(q * A.m.victory); } /* 12-31 Fable 11차: 칼 든 두 칸을 0.5초쯤 머물게 */ } // 레벨업·방 정복 — 환호
    else if ((u.dash || u.st === "charge") && A.m.run) { m = vw("run"); f = Math.floor((G.time * 16 + (u.ph || 0) * 3) * R(m)); } // 대시·돌진 — 달리기
    else if ((mv || u.st === "charge") && A.m.walk) { m = vw("walk"); if (u.st === "charge") f = Math.floor((G.time * 18 + (u.ph || 0) * 3) * R(m)); else { /* 12-03 발 미끄러짐 없게: 시간 대신 걸은 거리로 칸을 넘김(한 걸음 주기 = 키의 1.5배) */ u._wph = ((u._wph ?? (u.ph || 0) * 3) + Math.hypot(ddx, ddy) / (H * 1.5) * A.m[m] * (u._shuf > G.time ? 3 : 1)); f = Math.floor(u._wph); } } if (u.kind === "hero" && !window.NOBENCH && !(SAVE && SAVE.settings.low)) { const n2 = A.m[m], st = Math.floor((((f % n2) + n2) % n2) / (n2 / 2)); if (u._stp != null && st !== u._stp && G.fx.length < 160) G.fx.push({ k: "step", x: u.x + rnd(-5, 5), y: u.y + 2, t: 0, max: 0.38, col: "#9a8a72" }); u._stp = st; } /* 12-03 벤치마킹(Hades·Dead Cells): 발 닿을 때 먼지 — 땅을 딛는 무게감 */
    let im = IMG[base + "_a_" + m];
    if (!imgReady(im) && u.kind === "mob" && ASSETS.packs && ASSETS.packs.mob3d && !MOB_ASK.has(base)) { MOB_ASK.add(base); const pk = (k) => k.startsWith(base + "_a_"); pk._tag = "mob1:" + base; needPack("mob3d", pk); } /* 12-14 안전망: 어느 길로 들어왔든 동작 띠 없는 요괴가 나오면 그 요괴 띠를 바로 받음(함께하기 손님 등) */
    /* 12-25: 방향 띠가 아직 안 왔으면 같은 동작의 옆모습 띠부터 */
    if (!imgReady(im) && u.kind === "hero" && m.includes("_")) { const m0 = m.split("_")[0], i0 = IMG[base + "_a_" + m0]; if (A.m[m0] && imgReady(i0)) { im = i0; m = m0; } }
    if (!imgReady(im)) { for (const alt of ["idle", "walk"]) { const i2 = IMG[base + "_a_" + alt]; if (A.m[alt] && imgReady(i2)) { im = i2; m = alt; f = Math.floor((G.time * 7 + (u.ph || 0) * 3) * R(alt)); break; } } }
    if (imgReady(im)) {
      const n = A.m[m]; f = ((f % n) + n) % n;
      let mk = m, nm = false; if (u.flip && A.flip !== "mirror") { if (A.m[m + "_L"] && imgReady(IMG[base + "_a_" + m + "_L"])) { mk = m + "_L"; nm = true; } else if (A.flip === "lock" && !A.m[m + "_L"]) nm = true; /* 12-31 왼쪽 띠가 있는데 아직 안 왔으면(판 시작 몇 초) 오른쪽 그림을 그대로 써서 반대를 보던 것 → 그동안만 뒤집음 */ } /* 12-08 비대칭 캐릭터: 왼쪽 그림 띠가 있으면 뒤집지 않음 */
      return { key: base + "_a_" + mk, base, H, M: { s: A.s * ((A.ms && A.ms[m]) || 1), fx: A.fx, fy: A.fy - ((window.__mobFy || MOB_FY)[base] || 0) }, cell: { sx: f * A.cw, sw: A.cw, sh: A.ch, cr: cutOf(A, mk, f) }, anim: true, sh: !!A.sh, noMirror: nm };
    }
  }
  if (u.kind === "hero") {
    if (u.skillAnim > 0 && fr.includes("skill")) key = base + "_skill";
    else if (u.hurtT > 0 && fr.includes("hurt")) key = base + "_hurt";
    else if (u.atkAnim > 0 && fr.includes("attack")) key = base + "_attack";
    else if ((u.moving || u.dash) && fr.includes("walk1")) { const f = Math.floor(G.time * (u.dash ? 12 : 8)) % 4; key = f === 0 ? base + "_walk1" : f === 2 ? base + "_walk2" : base; }
  } else if (u.kind === "pet" && fr.length) {
    const mv = Math.hypot(u.x - (u._lx ?? u.x), u.y - (u._ly ?? u.y)) > 0.3; u._lx = u.x; u._ly = u.y;
    if (u.cd > (u._lcd ?? 0) + 0.15) u.atkUntil = G.time + 0.28; u._lcd = u.cd;
    if (u.atkUntil > G.time && fr.includes("attack")) key = base + "_attack";
    else if (mv && fr.includes("walk1")) { const f = Math.floor(G.time * 9) % 4; key = f === 0 ? base + "_walk1" : f === 2 ? base + "_walk2" : base; }
  } else if ((u.kind === "boss" || u.kind === "mob") && u.hurtT > 0 && fr.includes("hurt")) key = base + "_hurt";
  else if (u.kind === "boss" && u.castT > 0 && fr.includes("skill")) key = base + "_skill";
  else if (u.kind === "boss" && fr.includes("attack") && (u.st === "charge" || u.atkT > 0 || u.flash > 0)) key = base + "_attack";
  return { key, base, H, M: A && A.k0 && M ? { s: M.s * A.k0, fx: M.fx, fy: M.fy } : M };
}
// 12-01 층별 요괴 색: 통째 색상 돌리기(형광 초록·보라 요괴가 나옴) → 먹빛 안에서 층 분위기만 입힘 (얼음 회청 · 불 잉걸 · 늪 올리브 · 저승 잿빛 자주)
/* 12-10 요괴 14종 모두 GPT 방식으로 다시 그림(층 색에 맞춰 칠함) → 예전 그림용 층별 색 돌리기(5층 hue-rotate 298° = 보라) 끔 */
const FLOOR_TINT = ["f1", "f2", "f3", "f4", "f5"].map((k) => FLOOR_LOOK[k].mobTint);
const FLOOR_TINT_MID = [null, null, "brightness(1.15) saturate(1.08)", "brightness(1.16) saturate(1.12)", "brightness(1.16) saturate(1.1) contrast(1.06)"]; /* 12-08 FLOOR_LOOK 에서 */
const BAR_UNDER = { keeper_m: 1 }; /* 12-19 Fable: 사당지기 남 등불 장대가 길어 바 높이로는 못 피함 → 주인공 바를 그림보다 먼저(등불이 바 위로) */
function drawUnit(g, u) {
  if (u === G.p) u._barSkip = u.alive && barHeld(u) ? 1 : 0; /* 12-28 Fable: 비침이 꺼지는 프레임에 막대가 한 번 빠지던 것 → 미룬 표시를 남겨 우두머리 다음에 꼭 그림 */
  if (u === G.p && u.alive && !barHeld(u) && BAR_UNDER[u.art]) bar(g, u.x - 30, heroBarY(u), 60, 6, u.hp / u.maxHp, "#5fbf6a");
  if (u.kind === "summon" && IMG[u.img] && IMG[u.img].naturalWidth) {
    let M = ASSETS.meta && ASSETS.meta[u.img], im = IMG[u.img], cel = null; const fl = Math.sin(G.time * 6 + u.ph) * 4 - 6, H = u.r * 2.8;
    const A = M && M.anim, ai = A && IMG[u.img + "_a_idle"]; // 소환수 3D 모션 (11-15): 대기 띠를 돌림
    if (ai && ai.naturalWidth) { const f = Math.floor(G.time * 8 + (u.ph || 0) * 3) % A.m.idle; im = ai; cel = { sx: f * A.cw, sw: A.cw, sh: A.ch }; M = { s: A.s * ((A.ms && A.ms.idle) || 1), fx: A.fx, fy: A.fy }; }
    const iw = cel ? cel.sw : im.naturalWidth, ih = cel ? cel.sh : im.naturalHeight, sc = M ? H * M.s : H / ih, dw = iw * sc, dh = ih * sc, ax = M ? M.fx * sc : dw / 2, ay = M ? M.fy * sc : dh;
    g.save(); g.globalAlpha = Math.min(1, u.life * 2) * 0.95; g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(u.x, u.y + 2, u.r * 0.9, u.r * 0.3, 0, 0, 7); g.fill();
    g.translate(u.x, u.y + fl); if (u.flip) g.scale(-1, 1); g.shadowColor = "rgba(217,192,138,0.55)"; g.shadowBlur = 14;
    if (cel) g.drawImage(im, cel.sx, 0, cel.sw, cel.sh, -ax, -ay, dw, dh); else g.drawImage(im, -ax, -ay, dw, dh);
    g.restore(); return;
  }
  if (u.kind === "summon") { g.save(); const fl = Math.sin(G.time * 6 + u.ph) * 4; g.shadowColor = "rgba(217,192,138,0.55)"; g.shadowBlur = 16; g.globalAlpha = Math.min(1, u.life * 2); g.font = `${u.r * 2}px sans-serif`; g.textAlign = "center"; g.fillText(u.e, u.x, u.y + fl); g.restore(); return; }
  if (u.guardT > 0) { const ci = IMG.cvfx_btel_b_boss6_circle; if (ci && ci.naturalWidth) { g.save(); g.globalAlpha = 0.75; g.translate(u.x, u.y); g.scale(1, 0.7); g.rotate(G.time); g.drawImage(ci, -u.r * 1.9, -u.r * 1.9, u.r * 3.8, u.r * 3.8); g.restore(); } }
  const sp = spriteFor(u); if (sp.anim && MATCH_FEET[u.art]) { u._ftK = (sp.key || "").split("_a_")[1]; u._ftF = sp.cell.sx / sp.cell.sw; u._ftS = sp.H * sp.M.s; }
  let img = IMG[sp.key] || IMG[sp.base], h = sp.H;
  if (u.kind === "mob") { const fi = (G.mode === "endless" ? (G.eFloor || 1) - 1 : G.floor - 1) % 5, ti0 = ((!glOn() && FLOOR_TINT_MID[fi]) || FLOOR_TINT[fi]) + (window.__mobAdd && window.__mobAdd[fi] ? " " + window.__mobAdd[fi] : ""), /* 12-24 시험 손잡이: 층별 요괴 색 띄우기(GPT 읽힘 처방 3) */ ti = curseOn("dark") ? "brightness(1.3) contrast(0.95)" : ti0; /* 12-20 Fable 5차: 1.4 는 뼈 채널 7.9% 넘침(대비가 숨김)·보통 화질은 층 틴트에 겹쳐 23% → 어둠의 저주는 층 틴트 대신 1.3·0.95 하나만 */ /* 12-20 Fable 4차: 1.45+대비 1.1 은 뼈가 넘쳐 20% 흰 덩어리 → 1.4+대비 0.9(넘침 0%, 어두운 곳 올림) */ /* 12-20 Fable: 1.25 는 몸 평균 47→49 뿐 → 1.45+대비 1.1 */ /* 12-11 ⑤ Gemini 2차: 보통 화질은 등불빛(위 25%)이 없어 3·4·5층 밝기를 조금 더 · 12-20 어둠의 저주: 졸개 둘레 빛(후광으로 보임) 대신 그림만 +25% */ u._ti = ti; if (ti !== "none") { if (sp.cell && img) { const r2 = tintedCell(img, sp.key, ti, sp.cell); img = r2[0]; sp.cell = r2[1]; } else img = tinted(img, sp.key, ti); } }
  if (!img) return;
  const cel = sp.cell, iw = cel ? cel.sw : img.naturalWidth || img.width, ih = cel ? cel.sh : img.naturalHeight || img.height; if (!iw) return;
  // 그림 크기·발 위치 (meta 가 있으면 동작 그림끼리 발 위치를 맞춘다)
  const M = sp.M, sc = M ? h * M.s : h / ih, dw = iw * sc, dh = ih * sc, ax = M ? M.fx * sc : dw / 2, ay = M ? Math.min(M.fy, ih) * sc : dh; /* 12-14 정지 그림을 바꾸며 meta 발 위치가 그림 높이보다 커진 것(슬라임 216/188·각시 446/240 등) → 그림 아래 끝을 넘지 않게(몸이 그림자 위로 뜨던 원인) */
  u._anY = ay; /* 12-19 그림 발 높이 — 예전엔 _ay 에 넣어 방향 계산의 '직전 위치'(_ay)를 덮어써서 요괴가 늘 앞모습만 봄 */
  let bob = 0, sq = 1, lean = 0, lunge = 0;
  let flipK = 1;
  if (sp.anim) { /* 12-02 동작 그림 위 2차 움직임: 발 디딤 출렁임 · 진행 방향 기울기(부드럽게 따라감) · 숨쉬기 · 대시 착지 눌림 · 방향 바꿀 때 좁아졌다 펴지기 */
    const now = G.time, dt = Math.min(0.05, Math.max(0, now - (u._mt ?? now))); u._mt = now; u._barDt = dt * 60;
    const vx = dt > 0 ? (u.x - (u._mx ?? u.x)) / dt : 0, vy = dt > 0 ? (u.y - (u._my ?? u.y)) / dt : 0; u._mx = u.x; u._my = u.y;
    const sp2 = Math.hypot(vx, vy), mv = u.kind === "hero" ? !!(u.moving || u.dash) : sp2 > 15;
    const tl = u.dash ? 0.15 : mv ? Math.min(0.075, sp2 / 3500) : 0; /* 12-02 기울기는 대부분 척추 리그가 맡음 */ u._lean = (u._lean || 0) + (tl - (u._lean || 0)) * Math.min(1, dt * 12); lean = u._lean;
    if (mv && !u.dash) bob = -Math.abs(Math.sin(now * 2.75 * Math.PI + (u.ph || 0))) * (u.kind === "boss" ? 6 : 4.5);
    else if (!mv) sq = 1 + Math.sin(now * 2.4 + (u.ph || 0)) * 0.016;
    if (u._wasDash && !u.dash) u._landT = 0.14; u._wasDash = !!u.dash;
    if (u._landT > 0) { u._landT -= dt; sq *= 1 + 0.09 * Math.max(0, u._landT / 0.14); }
    { /* 12-02 척추 스프링: 목표 휨 = 앞으로 가는 속도(바라보는 쪽 기준), 스프링으로 따라가 출발·멈춤에 출렁임 */ const fwd = (u.flip ? -vx : vx), tgt = clamp(-fwd / 650, -0.16, 0.16) + (u.atkAnim > 0 ? 0.05 * Math.sin((u.atkAnim / (u._atkD || 0.22)) * Math.PI) : 0) + (u.hurtT > 0 ? -0.06 * Math.sin((u.hurtT / 0.28) * Math.PI) : 0);
      const kS = u.kind === "boss" ? 34 : 62, dS = u.kind === "boss" ? 5 : 6; /* 감쇠 낮춰 멈출 때 앞으로 쏠렸다 돌아옴 */ u._bv = (u._bv || 0) + ((tgt - (u._b || 0)) * kS - (u._bv || 0) * dS) * dt; u._b = clamp((u._b || 0) + u._bv * dt, -0.22, 0.22);
      if (u.kind !== "mob" && u._wasMv && !mv) spark(u.x + (u.flip ? -14 : 14), u.y + u.r * 0.45, "#4a3c2c", 5); u._wasMv = mv; } /* 12-02 멈출 때 발밑 흙먹물 튐 (Gemini: 흰 기본 입자 말고 흙·먹색) */
    if (u._pf !== undefined && u._pf !== !!u.flip) { u._flipT = 0.13; if (u.kind !== "mob") spark(u.x, u.y + u.r * 0.45, "#4a3c2c", 4); } u._pf = !!u.flip; /* 12-02 방향 전환 흙먹물 튐 */
    if (u._flipT > 0) { u._flipT -= dt; const q = Math.abs(Math.cos((1 - Math.max(0, u._flipT) / 0.13) * Math.PI)); flipK = 0.72 + 0.28 * q; sq *= 1 / (1 + (1 - q) * 0.07); } /* 12-02 방향 전환: 가로 0.72·세로 1.07 (Gemini 2차: 0.58 은 종잇장 같음) */
  }
  else if (u.moving || u.dash) { bob = Math.abs(Math.sin(G.time * 15 + (u.ph || 0))) * -4; lean = u.dash ? 0.12 : 0.05; }
  else if (u.kind === "hero" || u.kind === "boss") { sq = 1 + Math.sin(G.time * 3 + (u.ph || 0)) * 0.015; }
  if (u.kind === "mob" && !sp.anim) { bob = Math.abs(Math.sin(G.time * 9 + (u.ph || 0))) * -5; sq = 1 + Math.sin(G.time * 9 + (u.ph || 0)) * 0.04; }
  if (u.kind === "pet") bob = Math.sin(G.time * 4) * 3 - 8;
  if (u.atkAnim > 0) { const q = 1 - u.atkAnim / (u._atkD || 0.22); lunge = Math.sin((u.atkAnim / (u._atkD || 0.22)) * Math.PI) * (sp.anim ? 6 : 10); if (sp.anim) sq *= q < 0.3 ? 1 - 0.07 * Math.sin(q / 0.3 * Math.PI) : 1 + 0.07 * Math.sin((q - 0.3) / 0.7 * Math.PI); } /* 12-02 공격: 움츠렸다(눌림) 뻗기(늘어남) */
  if (sp.anim && u.kind === "hero" && /_a_attack_[bf](_L)?$/.test(sp.key || "")) lunge = 0; /* 12-13 Fable 15차: 위·아래 공격에 옆 밀림 6px 이 flip 쪽으로 걸려 도윤 창이 체력바 뒤로 들어감 → 위·아래 공격은 밀림 0 */
  if (u.recoil > 0) { lunge = -Math.sin((u.recoil / 0.12) * Math.PI) * 9; u.recoil -= 1 / 60; }
  if (u.skillAnim > 0) { sq = 1 + Math.sin((u.skillAnim / 0.4) * Math.PI) * 0.06; }
  if (u.hitT > 0 && u.kind !== "hero") sq *= 1 + fx9("squash") * Math.min(1, u.hitT / 0.12); // 11-18 맞은 순간 옆으로 찌그러짐
  if (u.hurtT > 0 && sp.anim && u.kind === "hero") bob = 0; /* 12-13 Fable 15차: 걷다 맞으면 출렁임이 얹혀 창끝이 바에 1~2px 들어감 → 맞는 동안 출렁임 0 */
  if (u.hurtT > 0) { const k = Math.sin((u.hurtT / 0.28) * Math.PI); if (sp.anim) { lunge = -5 * k; lean = -0.07 * k; } else { lean = -0.1 * k; lunge = -8 * k; sq = 1 - 0.04 * k; } }
  if (sp.anim) lean = u.dash ? 0.05 : 0; /* 12-03 흐물거림: 걷기·서기 기울기 끔(대시만 살짝 앞으로) */
  sq = 1; flipK = 1; if (sp.anim && u.kind === "hero") { if (u.dash) sq = 0.97; else if (u._landT > 0) sq = 1 + 0.04 * Math.max(0, u._landT / 0.14); } /* 12-03 무게감: 대시 중 3% 길어짐·착지 0.14초 4% 눌림만(그 밖 크기 변화 금지) */ /* 12-03 사용자 '캐릭터 크기가 들쑥날쑥'(반복 지적): 숨쉬기·착지·공격·기술·맞기·방향 전환 때 몸을 늘이고 줄이던 것을 모두 끔. 크기는 tools/hero_size_lock.py 로 맞춘 그대로, 움직임은 기울기·앞뒤 밀림·출렁임(위치)만 */
  if (u.spawnT > 0) { g.save(); g.globalAlpha = 1 - u.spawnT / 0.6; if (g === GLR.a && GLR.occOn !== undefined && G) (G._spg = G._spg || []).push({ x: u.x, y: u.y, a: 1 - u.spawnT / 0.6 }); else glowDot(g, u.x, u.y, 60, "#c8a878"); } /* 12-03 검은 원 버그: 캐릭터 층(a)에 그린 빛 동그라미를 GL 먹선 처리가 검게 칠함 → 고화질에서는 효과 층(b)에 그림 */
  if (u.kind === "hero" && u.skillAnim > 0) { g.save(); g.globalAlpha = (FX_INK.has("cvfx_" + u.id + "_hit") ? 0.1 : 0.45) * Math.sin((u.skillAnim / 0.4) * Math.PI); glowDot(g, u.x, u.y - h * 0.45, h * 0.75, u.def.col || "#ffd27a"); g.restore(); }
  if (u.shield > 1) drawWardRing(g, u);
  g.save();
  if (u.kind === "hero") { const key_ = sp.key || "", bk = sp.anim && /_a_[a-z]+_bd?(_L)?$/.test(key_) ? 1 : 0, b0 = u._barB ?? bk; if (!(u.atkAnim > 0 && /_a_attack/.test(key_))) u._barKey = key_, u._barB = bk < b0 ? bk : b0 + (bk - b0) * (1 - Math.pow(0.85, Math.min(3, (u._barDt ?? 1)))); } /* 12-13 Fable 15~16차: 뒷모습(b·bd·bd_L)일 때 체력바를 낮추는 비율. 공격 중엔 목표 고정(겨눈 방향 띠 1프레임 튐 방지), 올릴 땐 한 번에(옆 창과 겹침 방지), 내릴 땐 시간 기준으로 부드럽게 */
  u._bobL = -bob; /* 12-14 그림자 단계가 쓰는 뜬 높이 */
  g.translate(u.x, unitFootY(u) + bob);
  if (u.flip) g.scale(-1, 1);
  if (flipK !== 1) g.scale(flipK, 1);
  g.translate(lunge, 0); g.rotate(lean);
  g.scale(sq, 1 / sq);
  if (u.flip && sp.noMirror) g.scale(-1, 1); /* 12-08 움직임(기울기·밀림·잔상)은 바라보는 쪽 그대로, 그림만 왼쪽 띠 */
  if (u.kind === "hero" && (u.invT > 0 || hasBuff(u, "inv"))) g.globalAlpha = 0.6 + Math.sin(G.time * 30) * 0.3;
  if (u.kind === "hero" && hasBuff(u, "stealth")) g.globalAlpha = u === G.p ? 0.4 : 0.12;
  if (u.elite) { g.shadowColor = u.mshield > 0 ? "rgba(217,164,65,0.6)" : "rgba(200,67,42,0.6)"; g.shadowBlur = u.mshield > 0 ? 14 : 11; } /* 12-06 사용자 2차 "종이인형·스티커": 둘레 번짐 빛 22~30 → 11~14·반투명 (정예 색 표시는 남김) */
  if (u.kind === "boss") { u._bodyH = ay; u._bodyW = dw; }
  if (u.kind === "boss") { /* 12-28 모든 우두머리: 주인공이 뒤에서 35% 넘게 가려지면 가려진 부분만 위에 겹침(xrayDraw), 25% 아래로 줄면 끔(GPT, Gemini 도 넣는 쪽) */ const q = G.p, on = !!(u.alive && q && q.alive && unitFootY(q) < unitFootY(u) && hideK(q, u, ay, dw) > (u._seeOn ? 0.25 : 0.35)); u._seeOn = on; u._see = (u._see || 0) + ((on ? 1 : 0) - (u._see || 0)) * 0.2; if (q && u.alive && u._see > 0.05) { q._barLift = 2; q._barLiftT = G.time; q._barLiftU = u; } else if (q && q._barLiftU === u) { q._barLift = 0; q._barLiftU = null; } }
  if (u.kind === "boss" && u.ph2) { g.shadowColor = "rgba(200,67,42,0.6)"; g.shadowBlur = 14; } /* 12-06 사용자 2차 "스티커": 1단계 먹 후광(따낸 그림 테두리처럼 보임) 끔, 2단계 주홍만 약하게 */ // 12-03 3차: 모든 우두머리 분홍 빛(#c86a3a) → 먹 그림자, 2단계는 주홍
  if (u.kind === "hero" && u.team === 1) { g.shadowColor = "#ff4d4d"; g.shadowBlur = 14; }
  /* 12-06 사용자 2차 "여전히 종이인형(스티커)": 11-17 내 영웅 크림색 테두리 빛이 고화질 먹선 안 베이지 띠·보통 화질 후광 = 칼선 따낸 스티커의 주원인 → 없앰. 위치는 발밑 주홍 붓 고리로. 다시 넣지 않기 */
  const whiteHit = u.hitT > 0 && u.kind !== "hero" && !(SAVE && SAVE.settings.low);
  if (u.hitT > 0 && !whiteHit) g.filter = u.kind === "hero" ? "brightness(1.25) saturate(1.1)" : "brightness(1.25) sepia(0.5)"; /* 12-20 Fable: 해골 궁수가 차분해지자 영웅 피격 번쩍(1.6·1.3, 얼굴 하얗게·갑옷 형광)이 화면에서 가장 번쩍임 → 1.25 */ /* 12-12 Fable 9차: 낮음 화질 피격 흰 번쩍 → 한지빛, 세기 절반 */
  else if (u.hitT > 0) {}
  else if (u.stunT > 0) g.filter = "grayscale(0.6) brightness(1.2)";
  else if (u.flash > 0) { g.filter = u.kind === "boss" ? "brightness(1.8) saturate(1.5)" : curseOn("dark") ? "brightness(1.25) contrast(1.2)" : "brightness(1.3) contrast(1.2)"; /* 12-20 Fable 4차: 1.58 은 흰 탈색(유령) → 밝기+대비, 어둠의 저주는 틴트 위라 더 약하게 */ /* 12-20 Fable 3차: 1.3 은 화면 ×1.07 뿐 → 1.58(목표 ×1.15~1.20, 채도 없음) */ /* 12-20 Fable 2차: 1.14+대비는 ×1.02 로 예고가 안 보임 → 밝기만 1.3(몸 ×1.2~1.25, 영웅보다 낮게) */ /* 12-20 디렉터 지적 '해골 궁수 너무 빛남' 원인: 원거리 졸개가 2초마다 0.35초 밝기 1.8·채도 1.5 로 노랗게 번쩍 → 졸개는 약한 예고만(공격 동작 띠가 예고), 우두머리는 그대로 */ }
  else if ((u.kind === "hero" || u.kind === "pet") && fx9("heroF")) g.filter = fx9("heroF"); /* 12-09 세 AI 캐릭터 2회차 GPT: 영웅이 배경보다 선명해 떠 보임 → 채도 -10%·명도 -4% (요괴는 층 색 mobTint 따로) */
  if (u.dash && u.kind === "hero" && !window.NOBENCH && !(SAVE && SAVE.settings.low)) { const ga = g.globalAlpha, sp0 = Math.hypot(u.dash.vx, u.dash.vy) * 0.012 * (u.dash.vx < 0 ? -1 : 1) * (u.flip && !sp.noMirror ? -1 : 1); /* 12-19 잔상은 늘 지나온 쪽 */ for (let k = 3; k >= 1; k--) { g.globalAlpha = ga * (0.34 - k * 0.09); drawCell(g, img, cel, -ax - sp0 * k, -ay, dw, dh); } g.globalAlpha = ga; } /* 12-03 벤치마킹(Hades): 대시 잔상 3겹 — 빠름을 눈으로 */
  const bend = 0; /* 12-03 사용자 "캐릭터가 종이처럼 흐물거리며 이동"이 가장 큰 문제 → 척추 휨(그림을 띠로 잘라 비트는 것) 끔. 다시 켜지 않기 */
  if (u === G.p) u._ld = { t: g.getTransform(), img, cel, ax, ay, dw, dh };
  if (Math.abs(bend) > 0.004) { /* 12-02 척추 스프링 리그: 발(아래) 고정, 위로 갈수록 휨 */ const N = u.kind === "mob" ? 6 : 8, sw = cel ? cel.sw : iw, sh = cel ? cel.sh : ih, sx0 = cel ? cel.sx : 0, foot = ay / dh;
    for (let i = 0; i < N; i++) { const y0 = i / N, y1 = (i + 1) / N, mid = (y0 + y1) / 2, up = Math.max(0, (foot - mid) / foot), off = bend * dh * Math.pow(up, 1.7);
      drawCellRow(g, img, cel, sh * y0, sh / N + 1, -ax + off, -ay + dh * y0, dw, dh / N + 0.6); } }
  else if (g !== GLR.a && u.alive && window.__bodyLit !== 0 && (u.kind === "hero" || u.kind === "pet" || u.kind === "boss") && !(SAVE && SAVE.settings.low)) { const [i9, c9] = unitFit(img, cel, dw * Math.hypot(g.getTransform().a, g.getTransform().b), false); drawLitSprite(g, i9, c9, ax, ay, dw, dh, u); }
  else if (g === GLR.a && u.alive && !(SAVE && SAVE.settings.low) && window.__spScratch !== 0) spLit(g, img, cel, ax, ay, dw, dh, u); /* 12-12 몸빛·발 먹 그늘(source-atop)을 공용 층에 바로 칠하면 먼저 그려진 빛·효과까지 몸 둘레 네모로 물듦 → 캐릭터 한 장짜리 캔버스에서 칠한 뒤 옮김 */
  else { const [i9, c9] = g !== GLR.a && u.alive && !(SAVE && SAVE.settings.low) ? unitFit(img, cel, dw * Math.hypot(g.getTransform().a, g.getTransform().b), u.kind === "mob") : [img, cel]; drawCell(g, i9, c9, -ax, -ay, dw, dh);
    if (g === GLR.a && u.alive && !(SAVE && SAVE.settings.low)) { bodyLight(g, -ax, -ay, dw, dh, ay, u); if (!window.__noFootAO) footAO(g, ax, ay, dw, dh, u); } }
  if (GLR.occOn && g === GLR.a && u.alive) occDraw(g, img, cel, -ax, -ay, dw, dh);
  if (u._see > 0.01) xrayDraw(g, img, cel, ax, ay, dw, dh, u);
  if (whiteHit) { g.shadowBlur = 0; g.filter = "none"; g.globalCompositeOperation = "source-over"; g.globalAlpha = clamp((u.hitT - 0.05) / 0.05, 0, 1) * fx9("flashA"); /* 12-11 Fable 2차: 번쩍임이 살아나자 10~12장 거의 흰색이라 요괴가 뭉개짐 → 히트스톱+약 3장만, 세기 0.32 */ { const key9 = "hitflash9:" + (u.img || u.id || "u"), fl = fx9("flashF"); if (cel) { const [ti, tc] = tintedCell(img, key9, fl, cel); drawCell(g, ti, tc, -ax, -ay, dw, dh); } else g.drawImage(tinted(img, key9, fl), -ax, -ay, dw, dh); } } /* 12-09 세 AI: 하얀 더하기 번쩍임 → 한지·금빛 실루엣(미리 만든 그림) */ // 11-17 타격감: 하얗게 번쩍
  g.restore();
  if (u.flash > 0) u.flash -= 1 / 60;
  if (u.spawnT > 0) g.restore();
  // 버프 고리
  if (u.shield > 1) drawWard(g, u);
  // 체력 막대
  if (u.kind === "mob" && u.alive && (u.hp < u.maxHp || u.elite || window.__allBars)) /* 12-10 관문: 다 찬 피막대 반복 숨김(맞으면 나옴) */ bar(g, u.x - Math.max(u.r, 22), u.y - h + u.r * 0.4 - 4, Math.max(u.r, 22) * 2, 6, u.hp / u.maxHp, u.elite ? "#d9a441" : "#c8432a"); /* 12-09 GPT 목표 화면: 적 체력바 늘 보이게 */
  if (u === G.p && u.alive && !barHeld(u) && !BAR_UNDER[u.art]) bar(g, u.x - 30, heroBarY(u), 60, 6, u.hp / u.maxHp, "#5fbf6a"); /* 12-09 주인공 머리 위 초록 체력바 */
  if ((u.kind === "mob" || u.kind === "boss") && u.alive) { const sts = [u.burn && u.burn.t > 0 && ["불", "#c8432a"], u.slowT > 0 && ["얼", "#3f6f8f"], u.stunT > 0 && [typeof I18N !== "undefined" && I18N.lang === "en" ? "Stun" : "혼", "#b08a3a"], u.markT > 0 && ["표", "#6b2a3a"]].filter(Boolean); if (sts.length) { g.save(); g.font = '700 11px "Hahmlet", serif'; g.textAlign = "center"; g.textBaseline = "middle"; const y0 = u.y - h + u.r * 0.4 - (u.affix ? 30 : 14), x0 = u.x - (sts.length - 1) * 8; sts.forEach(([c, col], i) => { const x = x0 + i * 16; g.fillStyle = col; g.fillRect(x - 7, y0 - 7, 14, 14); g.strokeStyle = "rgba(246,227,192,0.7)"; g.lineWidth = 1; g.strokeRect(x - 5.5, y0 - 5.5, 11, 11); g.fillStyle = "#f6e3c0"; g.fillText(c, x, y0 + 0.5); }); g.restore(); } /* 12-02 이모지 → 인주 도장 글자 */ } // 11-16 상태 이상 표시
  if (u.affix && AFFIX[u.affix]) { const A_ = AFFIX[u.affix]; g.save(); g.font = '700 14px "Hahmlet", serif'; g.textAlign = "center"; { const tw = g.measureText(A_.name).width + 12, ty = u.y - h + u.r * 0.4 - 12; g.fillStyle = "rgba(40,28,19,0.85)"; g.fillRect(u.x - tw / 2, ty - 13, tw, 17); g.strokeStyle = "rgba(201,163,90,0.55)"; g.lineWidth = 1; g.strokeRect(u.x - tw / 2, ty - 13, tw, 17); } /* 12-02 나무패 이름표 */ g.lineWidth = 3; g.strokeStyle = "rgba(0,0,0,0.75)"; g.strokeText(A_.name, u.x, u.y - h + u.r * 0.4 - 12); g.fillStyle = A_.col; g.fillText(A_.name, u.x, u.y - h + u.r * 0.4 - 12); g.restore(); }
  /* 12-28 주인공이 등짐 큰 우두머리 뒤에 있으면 막대가 지붕에 가려 사라짐 → 그동안은 우두머리를 그린 다음에 그림 */
  if (u._see !== undefined && G.p && G.p.alive && (barHeld(G.p) || G.p._barSkip)) { const q = G.p; q._barSkip = 0; bar(g, q.x - 30, heroBarY(q), 60, 6, q.hp / q.maxHp, "#5fbf6a"); }
  if (u.kind === "hero" && u !== G.p) {
    bar(g, u.x - 36, u.y - 92 * UNIT_DRAW_K * heroBarUp(u), 72, 6, u.hp / u.maxHp, u.team === G.p.team ? "#7fe08a" : "#ff5a5a");
    const nm = u.guestName || (G.client && u.team === G.p.team ? "방장" : "");
    if (nm) { g.font = '400 14px "Do Hyeon", sans-serif'; g.textAlign = "center"; g.lineWidth = 3; g.strokeStyle = "#000"; g.strokeText(nm, u.x, u.y - 98 * UNIT_DRAW_K); g.fillStyle = "#fff"; g.fillText(nm, u.x, u.y - 98 * UNIT_DRAW_K); }
  }
  if (u.kind === "hero" && u === G.p && G.mode !== "duel") { /* HUD에 표시 */ }
  if (u.stunT > 0) { g.font = "20px sans-serif"; g.textAlign = "center"; cvEmo(g, "💫", u.x, u.y - h + u.r * 0.2, 26); }
  if (u.burn) { g.font = "14px sans-serif"; cvEmo(g, "🔥", u.x + u.r, u.y - u.r, 20); }
  if (u.markT > 0) { g.font = "16px sans-serif"; cvEmo(g, "📕", u.x - u.r, u.y - u.r, 22); }
}
function bar(g, x, y, w, h, k, col) { /* 12-02 먹 테두리 + 붓 칠(끝이 살짝 옅어짐) — 빨간 사각형이 프로토타입 같다는 Gemini 6차 */ g.fillStyle = "rgba(14,10,8,0.82)"; g.fillRect(x - 1.5, y - 1.5, w + 3, h + 3); g.strokeStyle = "rgba(236,226,204,0.28)"; g.lineWidth = 1; g.strokeRect(x - 1.5, y - 1.5, w + 3, h + 3); const ww = w * clamp(k, 0, 1); if (ww > 0) { const gr = g.createLinearGradient(x, 0, x + ww, 0); gr.addColorStop(0, col); gr.addColorStop(Math.max(0, 1 - 6 / ww), col); gr.addColorStop(1, hexA(col, 0.55)); g.fillStyle = gr; g.fillRect(x, y, ww, h); } } /* 12-10 관문: 위쪽 광택 줄 뺌 */
function drawProj(g, pr) {
  if (pr.bimg && IMG[pr.bimg] && IMG[pr.bimg].naturalWidth) { if (pr.vz == null) { pr.vz = 0.86 + Math.random() * 0.28; pr.vw = (Math.random() - 0.5) * 0.22;; } /* 12-01 우두머리 탄이 모두 같은 그림·같은 크기로 복사돼 보이던 것 → 크기·기울기를 조금씩 */ const S = Math.max(54, pr.r * 7.5) * pr.vz * (1 + Math.sin(G.time * 11 + pr.vz * 40) * 0.04); vfx(g, pr.bimg, null, pr.x, pr.y, S, S, pr.spin ? G.time * 7 + pr.x * 0.01 : (pr.ang || 0) + pr.vw, 0.72); /* 12-02 15차: 탄막이 겹쳐 화면이 하얗게 타는 것 줄임 */ return; }
  // 캐릭터·몬스터·우두머리 전용 투사체 그림 (사용자 요청 11-11)
  const ck = pr.cid ? "cvfx_" + pr.cid + "_proj" : pr.team === 1 ? (pr.fromBoss ? "cvfx_boss_proj" : "cvfx_mob_proj") : null;
  if (ck && IMG[ck] && IMG[ck].naturalWidth && !pr.petShot) { const S = pr.team === 1 ? (pr.fromBoss ? pr.r * 7 : pr.r * 5.5) : Math.max(46, pr.r * 6); _vfxOver = true; vfx(g, ck, null, pr.x, pr.y, S, S, pr.ang || 0, pr.team === 1 && !pr.fromBoss ? (curseOn("dark") ? 0.78 : 0.88) : 1); _vfxOver = false; return; } /* 12-20 Fable 3차: 어둠의 저주에서 졸개 화살 가운데 240(바닥의 4배)이 궁수 둘레에서 가장 빛남 → 0.78 덮기(가운데 약 200) */ /* 12-03 4차: 투사체 그림은 보통 덮기(여러 발이 겹쳐도 하얗게 타지 않음) */
  g.save(); g.translate(pr.x, pr.y); g.rotate(pr.ang || 0);
  const col = pr.alt || pr.col;
  if (pr.shape === "arrow" || pr.shape === "spear") { const L = pr.shape === "spear" ? 60 : 34; g.strokeStyle = col; g.lineWidth = pr.shape === "spear" ? 5 : 3; g.shadowColor = col; g.shadowBlur = 10; g.beginPath(); g.moveTo(-L, 0); g.lineTo(0, 0); g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(6, 0); g.lineTo(-6, -5); g.lineTo(-6, 5); g.fill(); }
  else if (pr.shape === "crescent") { g.shadowColor = col; g.shadowBlur = 20; g.fillStyle = col; g.beginPath(); g.arc(0, 0, pr.r, -1.3, 1.3); g.arc(-pr.r * 0.45, 0, pr.r * 0.85, 1.1, -1.1, true); g.fill(); }
  else if (pr.shape === "talisman") { g.rotate(G.time * 8); g.fillStyle = "#f5e08a"; g.fillRect(-7, -11, 14, 22); g.fillStyle = "#d02020"; g.fillRect(-3, -7, 6, 2); g.fillRect(-1, -7, 2, 14); g.shadowColor = col; g.shadowBlur = 12; g.strokeStyle = col; g.strokeRect(-7, -11, 14, 22); }
  else if (pr.shape === "axe") { g.rotate(G.time * 18); g.font = "34px sans-serif"; g.textAlign = "center"; cvEmo(g, "🪓", 0, 12, 40); }
  else if (pr.shape === "star") { g.rotate(G.time * 20); g.fillStyle = col; g.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 4 : 12, a = (i / 8) * 6.283; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); }
  else if (pr.shape === "heart") { g.font = "30px sans-serif"; g.textAlign = "center"; cvEmo(g, "💗", 0, 10, 34); }
  else if (pr.shape === "chain") { g.strokeStyle = col; g.lineWidth = 4; g.setLineDash([8, 5]); g.beginPath(); g.moveTo(-90, 0); g.lineTo(0, 0); g.stroke(); g.setLineDash([]); glowDot(g, 0, 0, 14, col); }
  else if (pr.ivk && vfx(g, pr.ivk, null, 0, 0, Math.max(90, pr.r * 9), Math.max(72, pr.r * 7.2), 0, 0.95)) { } /* 12-12 테스트부: 먹 영웅 기운 탄(무진 장풍 등)이 옛 금빛 빛덩이 → 그 기술 먹 그림 */
  else { if (!vfx(g, "orb", col, 0, 0, pr.r * 6, pr.r * 6, 0, 1)) glowDot(g, 0, 0, pr.r * 1.6, col); if (pr.team === 1) { g.fillStyle = "#fff"; g.beginPath(); g.arc(0, 0, pr.r * 0.45, 0, 7); g.fill(); } }
  g.restore();
}
// ---------- 기술 효과 그림 (흰 빛 그림에 색을 입혀 더하기로 그림) ----------
const vfxCache = {};
const _cool9 = {};
function fxCool(key) { if (FX_INK.has(key)) return false; /* 12-12 먹 효과는 영웅 색(청록·쪽빛)이 정체성 → 누르지 않음 */ if (_cool9[key] != null) return _cool9[key]; const c = fxAvgCol(key); if (!c) return false; const [r, g2, b] = c.split(",").map(Number); return (_cool9[key] = b > r + 18 || (g2 > r + 18 && b > r)); }
function tintAny(img, key, flt) { const k = "ta9|" + key + "|" + flt; if (tintCache[k]) return tintCache[k]; const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height; if (!w || img.complete === false) return img; const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); x.filter = flt; x.drawImage(img, 0, 0); if (!tintOk(c)) return img; tintCache[k] = c; return c; } /* 12-12 테스트부 4차: 덜 풀린 띠로 만들면 빈 사본이 저장돼 그 판 내내 효과가 안 보임 → 빈 사본은 저장하지 않음 */
function tintOk(c) { const t = document.createElement("canvas"); t.width = t.height = 16; const x = t.getContext("2d", { willReadFrequently: true }); x.drawImage(c, 0, 0, 16, 16); let d; try { d = x.getImageData(0, 0, 16, 16).data; } catch (e) { return true; } for (let i = 3; i < d.length; i += 4) if (d[i] > 8) return true; return false; } /* 미리 풀린 그림(ImageBitmap)도 됨 — tinted() 는 naturalWidth 가 없어 그대로 돌려줌 */
function coolImg(img, key) { return tintAny(img, key, fx9("coolF")); }
function vfxImg(key, col) {
  if (key.startsWith("cvfx_")) { const ci = IMG[key]; return ci && ci.naturalWidth ? ci : null; }
  const im = IMG["vfx_" + key]; if (!im || !im.naturalWidth) return null;
  const ck = key + (col || ""); if (vfxCache[ck]) return vfxCache[ck];
  const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight; const x = c.getContext("2d");
  x.drawImage(im, 0, 0); x.globalCompositeOperation = "source-in"; x.fillStyle = pigment(col) || "#ffffff"; x.fillRect(0, 0, c.width, c.height);
  if (!key.endsWith("_anim")) { x.globalCompositeOperation = "lighter"; x.globalAlpha = 0.45; x.drawImage(im, 0, 0); } // 가운데는 하얗게 빛나게 (12-02: 먹물 시트는 흰 심 없이 색만)
  return (vfxCache[ck] = c);
}
const _calm = {};
function calmCol(c) { /* 12-03 Gemini 5단계: 네온·형광 효과 색 → 채도·밝기 눌러 수묵·민화 톤, 보라는 쪽빛 (12-01 규칙) */
  if (!c || c[0] !== "#" || c.length < 7) return c; if (_calm[c]) return _calm[c];
  const n = parseInt(c.slice(1, 7), 16); let r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), sat = mx ? (mx - mn) / mx : 0;
  let h = mx === mn ? 0 : mx === r ? ((g - b) / (mx - mn)) % 6 : mx === g ? (b - r) / (mx - mn) + 2 : (r - g) / (mx - mn) + 4; h = (h * 60 + 360) % 360;
  let S = sat, V = mx; if (h > 255 && h < 320) h = 222; if (h > 165 && h < 215 && V > 0.85) { V = 0.74; S = Math.max(S, 0.5); h = Math.min(205, h + 8); } /* 하늘·청록 형광 → 쪽빛 쪽 */ if (h >= 75 && h <= 165 && S > 0.4 && V > 0.85) { V = 0.72; S = S * 0.75; } /* 12-03 형광 초록 → 약초빛 */ if (S > 0.62 && V > 0.8) { S = 0.62 + (S - 0.62) * 0.4; V = 0.8 + (V - 0.8) * 0.5; } if (h >= 165 && h <= 262 && S > 0.15) { S *= 0.38; V = Math.min(V, 0.72); } /* 12-09 세 AI 효과 3회차: 하늘·청록·쪽빛 효과가 먹·한지·주홍과 따로 놂 → 먹빛 회청으로 */
  const C = V * S, X = C * (1 - Math.abs(((h / 60) % 2) - 1)), m = V - C, [R, G2, B] = h < 60 ? [C, X, 0] : h < 120 ? [X, C, 0] : h < 180 ? [0, C, X] : h < 240 ? [0, X, C] : h < 300 ? [X, 0, C] : [C, 0, X];
  const hx = (v) => Math.round((v + m) * 255).toString(16).padStart(2, "0"); return (_calm[c] = "#" + hx(R) + hx(G2) + hx(B)); }
/* 12-06 기술 효과(sig)를 바닥 지점 기준 앞·뒤 절반으로 나눠 그림 — 경계 위아래 16px 는 서서히 넘어가게(고화질은 두 절반이 다른 층이라 딱 자르면 가로 줄이 보였음). 앞 절반이 내 몸 위면 몸 자리만 부드럽게 비움(Gemini "강휘 4번 큰 불꽃이 움직임을 묻음") */
function sigHalf(g, f, k, back) {
  let e = 1 - Math.pow(1 - Math.min(1, k * 2.2), 3), S = f.r * 2.3 * (0.55 + e * 0.5), a = Math.min(1, (1 - k) * 2.2), rot = (f.rot || 0) + (k - 0.5) * 0.25, pk = FXK;
  const ink = FX_INK.has(f.key); const musaER = f.key === "cvfx_sk_musa_2" || f.key === "cvfx_sk_musa_3"; if (musaER) a *= Math.max(0.4, 1 - k); /* 12-12 테스트부 7차: vfx() 가 띠 그림 알파를 1/max(0.4,1-k) 로 다시 키워 줄임이 화면에서 사라짐 → 미리 상쇄 */ const lowQ = SAVE && SAVE.settings.low; if (ink && !back) a *= f.key === "cvfx_sk_musa_3" ? (lowQ ? 0.6 : 0.25) : f.key === "cvfx_sk_musa_2" ? (lowQ ? 0.45 : G.floor === 4 && G.mode !== "endless" ? 0.6 : (INK_DARK.has(theme().room) || roomDark()) ? 0.45 : 0.35) : SAVE && SAVE.settings.low && f.key === "cvfx_sk_musa_1" ? 0.8 : 0.52; else if (back && (f.key === "cvfx_sk_musa_2" || f.key === "cvfx_sk_musa_3")) a *= f.key === "cvfx_sk_musa_2" ? 0.6 : (G.floor <= 2 ? 0.6 : 0.7); /* 12-12 Fable 10차 C: 고화질 R 1층 요괴 가림 44% */ /* 12-12 테스트부 6차: 요괴 가림은 뒤 절반에서 */ if (ink && SAVE && SAVE.settings.low && f.key !== "cvfx_sk_musa_1") a *= 0.8; /* 12-12 테스트부 C: 먹 효과 앞 절반이 영웅·요괴를 덮음 */
  if (SAVE && SAVE.settings.low) { if (!back) { FXK = k; vfx(g, f.key, null, f.x, f.y - 14, S, S * 0.8 * (f.fy || 1), rot, a); FXK = pk; } return; }
  const T = _fxBoxLayer(g, back ? 4 : 3, f.x, f.y - 14, S * 0.95 + 90); if (!T) return; FXK = k; const ok = vfx(T, f.key, null, f.x, f.y - 14, S, S * 0.8 * (f.fy || 1), rot, a); FXK = pk; if (!ok) return;
  T.save(); T.globalCompositeOperation = "destination-in"; const lg = T.createLinearGradient(0, f.y - 16, 0, f.y + 16); lg.addColorStop(0, back ? "rgba(0,0,0,1)" : "rgba(0,0,0,0)"); lg.addColorStop(1, back ? "rgba(0,0,0,0)" : "rgba(0,0,0,1)"); T.fillStyle = lg; T.fillRect(f.x - S * 2, f.y - S * 2, S * 4, S * 4); T.restore();
  const me = G.p; if (!back && me && me.alive && Math.hypot(me.x - f.x, me.y - f.y) < S * 0.45 && (GLR.gl || ink)) { T.save(); T.globalCompositeOperation = "destination-out"; const cy = me.y - 46, gr = T.createRadialGradient(me.x, cy, 0, me.x, cy, ink ? 84 : 62); gr.addColorStop(0, "rgba(0,0,0,0.7)"); gr.addColorStop(0.55, "rgba(0,0,0,0.4)"); gr.addColorStop(1, "rgba(0,0,0,0)"); T.fillStyle = gr; T.beginPath(); T.arc(me.x, cy, ink ? 84 : 62, 0, 7); T.fill(); T.restore(); } if (!back && (f.key === "cvfx_sk_musa_2" || f.key === "cvfx_sk_musa_3")) { T.save(); T.globalCompositeOperation = "destination-out"; let n = 0; for (const u of G.units) { if (u.team !== 1 || !u.alive || n >= 10 || Math.hypot(u.x - f.x, u.y - f.y) > S * 0.6) continue; n++; const cy = u.y - (u.r || 24) * 0.9, gm = T.createRadialGradient(u.x, cy, 0, u.x, cy, 56); gm.addColorStop(0, "rgba(0,0,0,0.6)"); gm.addColorStop(0.55, "rgba(0,0,0,0.35)"); gm.addColorStop(1, "rgba(0,0,0,0)"); T.fillStyle = gm; T.beginPath(); T.arc(u.x, cy, 56, 0, 7); T.fill(); } T.restore(); } /* 12-12 테스트부 8차: 강휘 E 앞 절반이 밝은 요괴를 가림 → 요괴 자리도 부드럽게 비움(시험 창 4판 최대 51%→3.6~8.7%) */
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = FX_INK.has(f.key) ? "source-over" : "screen"; { const [bx, by, bw, bh] = T._box; g.drawImage(T.canvas, 0, 0, bw, bh, bx, by, bw, bh); } g.restore(); /* 12-12 먹 효과는 스크린이면 먹이 사라짐 → 보통 덮기 */
}
/* 12-05 사용자 재지적 "스킬 효과가 배경과 따로 놀고 평면적 = AI 티 1위"(12-03 에도 지적) + Gemini 상의: ① 효과가 바닥을 비추는 빛 웅덩이 ② 바닥에 눕힌 효과 자국을 캐릭터보다 아래 층에 → 효과가 바닥에 붙고 캐릭터 발밑을 감쌈 */
const _fxAvg = {};
function fxAvgCol(key) { if (_fxAvg[key]) return _fxAvg[key]; const im = vfxImg(key, null); if (!im) return null; const ac = null, c = document.createElement("canvas"); c.width = c.height = 12; /* 12-12 테스트부 4차: 띠의 빈 칸을 재면 판마다 색 판정이 달라짐 → 한 장 그림으로 */ const x = c.getContext("2d", { willReadFrequently: true }); /* 12-11 ⑩ 픽셀 읽기가 GPU 를 기다리던 것(느린 폰 흉내 296ms) → CPU 캔버스 */ if (ac) x.drawImage(ac.im, ac.sx, ac.sy, ac.sw, ac.sh, 0, 0, 12, 12); else x.drawImage(im, 0, 0, 12, 12); let d; try { d = x.getImageData(0, 0, 12, 12).data; } catch (e) { return (_fxAvg[key] = "255,220,170"); } let r = 0, gg = 0, b = 0, w = 0; for (let i = 0; i < d.length; i += 4) { const a = d[i + 3] / 255; r += d[i] * a; gg += d[i + 1] * a; b += d[i + 2] * a; w += a; } if (w < 0.5) return (_fxAvg[key] = "255,220,170"); const m = Math.max(r, gg, b) / w || 1, k2 = 235 / m; return (_fxAvg[key] = [r, gg, b].map((v) => Math.round(Math.min(255, (v / w) * k2))).join(",")); }
function drawFxGround(g, hq) {
  { const di = IMG.vfx_ink_decal; if (di && (di.naturalWidth || di.width)) for (const f of G.fx) { if (f.k !== "inkdecal") continue; const k = f.t / f.max; if (k >= 1) continue; const w = fx9("decalW") * f.s * (0.94 + 0.06 * Math.min(1, k * 8)), h = w * 0.55 * (di.height || di.naturalHeight) / (di.width || di.naturalWidth) * 1.6; g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = (f.s >= 1.3 ? fx9("decalA") : fx9("decalA3")) * (k < 0.5 ? 1 : (1 - k) * 2); g.drawImage(di, f.x - w / 2, f.y - h / 2, w, h); g.restore(); } } /* 12-09 세 AI: 기술·베기 아래 먹 번짐 자국(multiply) — 바닥에 붙어 보이게 */
  for (const f of G.fx) if (f.k === "step" && !f._hide && _fxOnScr(f)) drawFx(g, f); /* 12-27 발먼지가 빛나는 층에 그려져 바지 위에 점무늬 얼룩으로 겹침 → 캐릭터 밑 바닥 층 */
  if (SAVE && SAVE.settings.low) return;
  /* 보통 화질은 내 곁 효과를 한 장에 모아 보통 덮기로 얹음(아래 _fxLayer) → 뒤쪽 절반도 같은 방식이어야 앞뒤 밝기 경계가 안 생김 */
  const lay = !hq && _fxNearMe(), L = lay ? _fxLayer(g) : null;
  for (const f of G.fx) { if ((f.k !== "sig" && f.k !== "sigL" && f.k !== "ring") || f._hide || (typeof _fxOnScr === "function" && !_fxOnScr(f))) continue; const k = f.t / f.max; if (k >= 1) continue;
    const key = f.k === "ring" ? (f.cid ? "cvfx_" + f.cid + "_hit" : null) : f.key, rgb = key && fxCool(key) ? "214,198,170" : (key && fxAvgCol(key)) || (f.col && f.col[0] === "#" ? hexRGB(calmCol(f.col)).map((v) => Math.round(v * 255)).join(",") : "255,220,170"); /* 12-09: 차가운 기술의 바닥 빛(청록 원판) → 한지색 */
    const fade = Math.min(1, (1 - k) * 2.2), e = 1 - Math.pow(1 - Math.min(1, k * 2.2), 3);
    let cx = f.x, cy = f.y, R = f.r * (f.k === "ring" ? 1.3 : 1.25) * (0.6 + e * 0.5), rot = 0;
    if (f.k === "sigL") { cx = f.x + Math.cos(f.a) * f.len / 2; cy = f.y + Math.sin(f.a) * f.len / 2; R = Math.max(f.len * 0.5, 90); rot = f.a; }
    { /* 12-10 슬롭 관문(GPT·Gemini 1순위 contact shadow): 효과가 바닥에 닿는 곳 먹 접지 그늘 — 빛 웅덩이 아래에 먼저, 가운데 0.38·가장자리 흐림. 시험은 window.__fxAO=0 으로 끔 */
      const AO = (window.__fxAO != null ? window.__fxAO : 0.38) * fade * (f.k === "ring" ? 0.6 : 1) * (key && FX_INK.has(key) ? 0.35 : 1); /* 12-12 먹 효과는 그림 자체가 먹이라 접지 그늘을 줄임(검은 웅덩이 방지) */
      if (AO > 0.01) { g.save(); g.globalCompositeOperation = "source-over"; g.translate(cx, cy + 8); g.rotate(rot); g.scale(1, f.k === "sigL" ? 0.26 : 0.42); const r0 = R * (window.__fxAOR || 0.9), ga = g.createRadialGradient(0, 0, 0, 0, 0, r0); ga.addColorStop(0, `rgba(22,16,12,${AO})`); ga.addColorStop(0.55, `rgba(22,16,12,${AO * 0.55})`); ga.addColorStop(1, "rgba(22,16,12,0)"); g.fillStyle = ga; g.beginPath(); g.arc(0, 0, r0, 0, 7); g.fill(); g.restore(); } }
    g.save(); g.globalCompositeOperation = "lighter";
    /* 빛 웅덩이: 바닥을 효과 색으로 비춤(고화질은 GL 조명이 이미 더하므로 덜) */
    g.translate(cx, cy + 6); g.rotate(rot); g.scale(1, f.k === "sigL" ? 0.32 : 0.5);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, R); const A = (hq ? 0.23 : 0.38) * fade * (key && FX_INK.has(key) ? 0.35 : 1); /* 12-12 먹 효과: 주황 빛 원판이 디지털 빛처럼 보임 → 줄임 */ /* 12-10 GPT 2회차: 흰 웅덩이 가장자리 -25% */ gr.addColorStop(0, `rgba(${rgb},${A})`); gr.addColorStop(0.45, `rgba(${rgb},${A * 0.45})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); g.restore();
    /* 바닥 자국: 같은 효과 그림을 바닥에 눕혀(세로 0.38) 옅게 — 캐릭터 발밑을 감쌈 */
    if (f.k === "sig" && key) { const S = f.r * 2.3 * (0.55 + e * 0.5); sigHalf(L || g, f, k, true); } /* 뒤쪽 절반: 캐릭터 뒤에 그려 캐릭터가 효과 안에 서 있게(앞뒤 깊이) */
  }
  if (L) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.drawImage(L.canvas, 0, 0); g.restore(); }
}
let _vfxOver = false;
/* 12-12 제1차 부서회의 아트부 1순위: 먹·주홍 수묵 효과(검은 먹이 있음)는 스크린으로 그리면 먹이 사라짐 → 이 목록의 효과는 보통 덮기 */
function pushDecal(o) { for (const f of G.fx) if (f.k === "inkdecal" && f.t < f.max && Math.hypot(f.x - o.x, f.y - o.y) < 60) { f.t = Math.min(f.t, 0.15); f.s = Math.max(f.s, o.s); return; } G.fx.push(o); } /* 12-12 테스트부 A③: 같은 자리 먹 자국 16장 겹쳐 검은 덩어리 → 하나만 되살림 */
function refreshSig(key, x, y) { for (const f of G.fx) if (f.k === "sig" && f.key === key && f.t < f.max && Math.hypot(f.x - x, f.y - y) < 90) { f.x = x; f.y = y; f.t = Math.min(f.t, 0.12); return true; } return false; } /* 12-12 테스트부 B③: 검기 폭풍이 호랑이를 0.3초마다 8번 새로 찍음 → 먹 효과는 하나를 유지 */
function fxInk(f) { return !!(f && ((f.key && FX_INK.has(f.key)) || (f.cid && FX_INK.has("cvfx_" + f.cid + "_hit")))); }
const FX_INK = new Map([["cvfx_musa_hit", [0.78, 0.76]], ["cvfx_sk_musa_0", [0.9, 0.88]], ["cvfx_sk_musa_1", [0.95, 0.52]], ["cvfx_sk_musa_2", [1.25, 1]], ["cvfx_sk_musa_3", [1, 0.95]], ["cvfx_archer_hit", [1.4, 1]], ["cvfx_sk_archer_0", [1.6, 0.92]], ["cvfx_sk_archer_1", [1.1, 0.85]], ["cvfx_sk_archer_2", [1, 0.95]], ["cvfx_sk_archer_3", [1, 0.95]], ["cvfx_spear_hit", [0.85, 0.85]], ["cvfx_sk_spear_0", [1.2, 0.92]], ["cvfx_sk_spear_1", [0.85, 0.42]], ["cvfx_sk_spear_2", [1.5, 0.92]], ["cvfx_sk_spear_3", [0.9, 0.82]], ["cvfx_gunner_hit", [1.3, 1]], ["cvfx_sk_gunner_0", [1, 0.92]], ["cvfx_sk_gunner_1", [1, 0.92]], ["cvfx_sk_gunner_2", [1.3, 0.85]], ["cvfx_sk_gunner_3", [1, 0.92]], ["cvfx_monk_hit", [0.8, 0.78]], ["cvfx_sk_monk_0", [1, 0.92]], ["cvfx_sk_monk_1", [1.1, 0.8]], ["cvfx_sk_monk_2", [1, 0.92]], ["cvfx_sk_monk_3", [0.85, 0.8]], ["cvfx_yakcho_hit", [1.2, 1]], ["cvfx_sk_yakcho_0", [1, 0.9]], ["cvfx_sk_yakcho_1", [1.4, 1]], ["cvfx_sk_yakcho_2", [1, 0.9]], ["cvfx_sk_yakcho_3", [0.82, 0.78]], ["cvfx_dosa_hit", [1.5, 1]], ["cvfx_sk_dosa_0", [0.85, 0.8]], ["cvfx_sk_dosa_1", [1, 0.5]], ["cvfx_sk_dosa_2", [1.2, 0.85]], ["cvfx_sk_dosa_3", [1, 0.92]], ["cvfx_priest_hit", [1, 0.92]], ["cvfx_sk_priest_0", [1, 0.92]], ["cvfx_sk_priest_1", [1, 0.78]], ["cvfx_sk_priest_2", [1, 0.9]], ["cvfx_sk_priest_3", [1.3, 0.95]], ["cvfx_hwarang_hit", [1, 0.92]], ["cvfx_sk_hwarang_0", [1, 0.92]], ["cvfx_sk_hwarang_1", [1, 0.5]], ["cvfx_sk_hwarang_2", [1, 0.92]], ["cvfx_sk_hwarang_3", [0.85, 0.82]], ["cvfx_haerang_hit", [1, 0.92]], ["cvfx_sk_haerang_0", [1.25, 0.85]], ["cvfx_sk_haerang_1", [1, 0.92]], ["cvfx_sk_haerang_2", [1, 0.8]], ["cvfx_sk_haerang_3", [0.85, 0.8]]]); /* 키 → [크기 배율, 투명도] (아트 디렉터 값) */
/* 12-05 Gemini 효과 검수 "밝기가 터지는 효과(천뢰 3번 노란 덩어리)": 그림 평균 밝기(불투명 부분)를 한 번 재서 0.78 넘으면 그만큼 비침을 높여 바닥이 비치게(최대 25%). 새 그림·메모리 추가 없음 */
const _fxLum = {};
function fxLum(key, im) { if (_fxLum[key] != null) return _fxLum[key]; let L = 0.5; try { const c = document.createElement("canvas"); c.width = c.height = 16; const x = c.getContext("2d"); x.drawImage(im, 0, 0, 16, 16); const d = x.getImageData(0, 0, 16, 16).data; let s0 = 0, w = 0; for (let i = 0; i < d.length; i += 4) { const a = d[i + 3] / 255; s0 += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255 * a; w += a; } if (w > 0.5) L = s0 / w; } catch (e) { } return (_fxLum[key] = L); }
const INK_DIR = new Map([["cvfx_sk_archer_0", [-90, 40]], ["cvfx_spear_hit", [0, 0]], ["cvfx_sk_spear_0", [0, 0]], ["cvfx_sk_spear_2", [0, 0]], ["cvfx_sk_gunner_0", [0, 80]], ["cvfx_sk_gunner_1", [0, 0]], ["cvfx_sk_monk_3", [0, 0]], ["cvfx_sk_yakcho_1", [-35, 100]], ["cvfx_sk_hwarang_1", [0, 0]], ["cvfx_sk_hwarang_2", [180, 0]], ["cvfx_sk_haerang_0", [0, 0]]]); /* 12-12 테스트부 3차: 원본마다 앞쪽이 다름(설아 Q 위, 사다함 E 볼록한 쪽 왼쪽, 초롱 W 비스듬) → [원래 앞쪽 각도(도), 앞으로 민 px]. 방향 없는 그림(청운 번개·비룡각·초승달 타격 등)은 빼서 돌리지 않음 */
const INK_SMALL = new Set(["cvfx_sk_priest_3", "cvfx_sk_spear_0", "cvfx_sk_spear_1", "cvfx_sk_gunner_0", "cvfx_sk_gunner_1", "cvfx_sk_musa_0", "cvfx_sk_spear_2", "cvfx_sk_archer_0", "cvfx_sk_monk_1", "cvfx_sk_gunner_2", "cvfx_sk_yakcho_1", "cvfx_sk_hwarang_2", "cvfx_sk_dosa_2"]); /* 어두운 층에서 묻히는 가는 그림 → 번짐 1.12배·0.58 */
const INK_DARK = new Set(["f3", "f4", "f5"]), _inkH = new WeakMap(); function roomDark() { const r = G && G.cur; if (!r || !r.cache) return false; if (r._lumC !== r.cache) { r._lumC = r.cache; try { const c = document.createElement("canvas"); c.width = 16; c.height = 9; const x = c.getContext("2d"); x.drawImage(r.cache, 0, 0, 16, 9); const d = x.getImageData(0, 0, 16, 9).data; let L = 0; for (let i = 0; i < d.length; i += 4) L += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; r._lum = L / (d.length / 4); } catch (e) { r._lum = 99; } } return r._lum < 45; } /* 12-12 테스트부 8차 H: 1층에도 어두운 방(바닥 밝기 27)이 있어 먹 효과가 묻힘 → 층 이름 말고 바닥 밝기로도 */
function inkHalo(im) { let c = _inkH.get(im); if (c) return c; const W = im.naturalWidth || im.width, H = im.naturalHeight || im.height; c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d"); x.filter = "blur(" + Math.max(2, Math.round(W / 160)) + "px)"; x.drawImage(im, 0, 0); x.filter = "none"; x.globalCompositeOperation = "source-in"; x.fillStyle = "rgb(214,198,170)"; x.fillRect(0, 0, W, H); _inkH.set(im, c); return c; }
function vfx(g, key, col, x, y, w, h, rot, alpha, ox) {
  col = calmCol(col);
  let im = vfxImg(key, col); if (!im || alpha <= 0) return false;
  { const ia = FX_INK.get(key); if (ia) { w *= ia[0]; h *= ia[0]; alpha *= ia[1]; if (ox != null) ox *= ia[0]; } }
  if (key.startsWith("cvfx_")) { const L = fxLum(key, im); if (L > 0.78) alpha *= Math.max(0.75, 0.78 / L); }
  let ac = animCell(key, col); if (ac) alpha = alpha / Math.max(0.4, 1 - FXK);
  if (!(typeof glOn === "function" && glOn())) alpha *= key.startsWith("cvfx_") && fxCool(key) ? 0.77 : 0.9; /* 12-09 GPT 4회차: 보통 화질은 빛 효과 -10%, 차가운 그림 -23% (흰 뭉침) */
  if (key.startsWith("cvfx_") && fxCool(key)) { if (ac) ac = Object.assign({}, ac, { im: coolImg(ac.im, key + "_anim") }); else im = coolImg(im, key); } /* 12-09 세 AI 3회차: 푸른·청록 기술 효과가 먹·한지·주홍과 따로 놂 → 채도 낮추고 먹빛으로 */ // 시트가 스스로 타 들어가며 사라지므로 덜 흐리게
  // 12-02 Gemini 7차: 붓·먹물 시트(vfx_*_anim)를 빛 더하기로 그리면 하얀 덩어리로 타 버림 → 먹물 시트는 보통 덮기(색 입힌 붓 자국)
  g.save(); g.globalCompositeOperation = _vfxOver || FX_INK.has(key) || (ac && !key.startsWith("cvfx_")) ? "source-over" : key.startsWith("cvfx_") ? "screen" : "lighter"; /* 12-05 Gemini 효과 검수 "천뢰 3번 노란 덩어리": 그림 효과는 빛 더하기(255 까지 치솟아 하얗게 탐) → 스크린(어두운 바닥에선 똑같이 빛나고 밝은 곳·겹친 곳은 덜 탐) */ g.globalAlpha = clamp(alpha * (SAVE && SAVE.settings.fxAmt != null ? SAVE.settings.fxAmt : 1), 0, 1); g.translate(x, y); if (rot) g.rotate(rot);
  if (FX_INK.has(key) && (INK_DARK.has(theme().room) || roomDark()) && window.__inkHalo !== 0) { const sm = INK_SMALL.has(key), hm = inkHalo(ac ? ac.im : im), ga = g.globalAlpha, e = sm ? 1.2 : 1.06, x0 = ox != null ? ox : -w / 2; g.globalAlpha = ga * (sm ? 0.8 : key === "cvfx_sk_hwarang_1" ? 0.08 : 0.35);
    if (ac) g.drawImage(hm, ac.sx, ac.sy, ac.sw, ac.sh, x0 * e, -h / 2 * e, w * e, h * e); else g.drawImage(hm, x0 * e, -h / 2 * e, w * e, h * e); g.globalAlpha = ga; } /* 12-12 테스트부 A①: 어두운 층(3~5층)은 먹이 바닥에 묻힘 → 밑에 한지빛 번짐 */
  if (ac) g.drawImage(ac.im, ac.sx, ac.sy, ac.sw, ac.sh, ox != null ? ox : -w / 2, -h / 2, w, h); else g.drawImage(im, ox != null ? ox : -w / 2, -h / 2, w, h);
  g.restore(); return true;
}
function drawFx(g, f) {
  const k = f.t / f.max;
  if (f.k === "inkdecal") return; /* 바닥 층(drawFxGround)에서 그림 */
  if (f.k === "inkcut") { const L = f.len, gr = Math.min(1, 0.65 + k / 0.4) /* 첫 장부터 보이게(타격 프레임은 바로) */, fa = k < 0.45 ? 1 : Math.max(0, 1 - (k - 0.45) / 0.55), x0 = -L / 2, x1 = x0 + L * gr, W = (f.crit ? 23 : 17) * (1 - 0.35 * Math.max(0, k - 0.3)); g.save(); g.translate(f.x, f.y); g.rotate(f.a); g.lineCap = "round"; g.globalAlpha = 0.92 * fa; g.fillStyle = "rgb(24,18,13)"; g.beginPath(); g.moveTo(x0, 0); g.quadraticCurveTo((x0 + x1) / 2, -W * 0.55, x1, -W * 0.08); g.quadraticCurveTo((x0 + x1) / 2 + W, W * 0.6, x0 + W * 0.3, W * 0.12); g.closePath(); g.fill(); g.globalAlpha = fa; g.fillStyle = "rgb(240,228,204)"; g.beginPath(); g.moveTo(x0 + W * 0.6, 0); g.quadraticCurveTo((x0 + x1) / 2, -W * 0.22, x1 - W * 0.5, -W * 0.06); g.quadraticCurveTo((x0 + x1) / 2 + W * 0.4, W * 0.24, x0 + W * 0.7, W * 0.06); g.closePath(); g.fill(); if (f.crit) { g.fillStyle = "rgb(176,66,40)"; g.globalAlpha = 0.85 * fa; g.beginPath(); g.arc(x1 - W * 0.2, -W * 0.05, W * 0.38, 0, 7); g.fill(); } g.restore(); return; } /* 12-15 먹 획 타격 자국: 먹 테두리(밝은 바닥) + 한지빛 속(어두운 바닥·요괴), 0.12초 긋고 사라짐, 치명은 길게+주홍 점 */
  if (f.k === "inkspark") { const si = IMG.vfx_ink_spark; if (!si || !(si.naturalWidth || si.width)) return; const w = fx9("sparkW") * f.s * (0.7 + 0.5 * Math.min(1, k * 3)), h = w * (si.height || si.naturalHeight) / (si.width || si.naturalWidth); g.save(); g.globalAlpha = (f.ink ? 0.7 : 1) * (k < 0.4 ? 1 : Math.max(0, 1 - (k - 0.4) / 0.6)); g.translate(f.x, f.y); g.rotate(f.a); g.drawImage(si, -w / 2, -h / 2, w, h); g.restore(); return; } /* 12-09 Gemini 그림: 금박·주홍 먹 튀는 피격 스파크 */
  if (drawFxImg(g, f, k)) return;
  g.save();
  if (f.k === "slash") {
    g.globalAlpha = 1 - k; g.strokeStyle = f.col; g.shadowColor = f.col; g.shadowBlur = 16; g.lineCap = "round";
    if (f.ell) { /* 12-12 Fable F11·Gemini (A): 영웅 베기 궤적은 허리 높이(발 -42px)·세로 0.58 타원(바닥 원근), 판정 범위는 그대로 */
      const tp = (q) => Math.atan2(Math.sin(q), 0.58 * Math.cos(q)), cy = f.y - 28;
      for (let i = 0; i < 3; i++) { const rr = f.r * (0.7 + i * 0.12) * (0.8 + k * 0.3); g.lineWidth = 10 - i * 3; g.globalAlpha = (1 - k) * (i ? 0.75 : 1); g.beginPath(); g.ellipse(f.x, cy, rr, rr * 0.58, 0, tp(f.a - f.w / 2 + k * 0.4), tp(f.a + f.w / 2 - (1 - k) * 0.3)); g.stroke(); }
    } else for (let i = 0; i < 3; i++) { g.lineWidth = 10 - i * 3; g.beginPath(); g.arc(f.x, f.y, f.r * (0.7 + i * 0.12) * (0.8 + k * 0.3), f.a - f.w / 2 + k * 0.4, f.a + f.w / 2 - (1 - k) * 0.3); g.stroke(); }
  } else if (f.k === "jobup") { /* 12-12 제2차 부서회의 아트부: 흰·하늘 빛 기둥(lighter)이 먹·한지 기준과 따로 놂 → 한지빛 옅은 기둥 + 먹·주홍(공격)/금(수호) 붓 고리, 보통 덮기 */
    const a = 1 - k, w = 110 + 50 * Math.sin(k * Math.PI), ac = f.col === "#ff7a4a" ? "#b8452a" : "#b58a3a";
    g.save(); g.translate(f.x, f.y + 30); g.scale(w / 2, 730); /* 12-12 Fable 9차: 네모 기둥 양옆이 1px 에 끊김 → 아래 가운데에서 위·옆으로 함께 풀리는 타원 번짐 */
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, "rgba(232,220,196," + (0.28 * a).toFixed(3) + ")"); gr.addColorStop(0.35, "rgba(222,208,182," + (0.2 * a).toFixed(3) + ")"); gr.addColorStop(0.7, "rgba(214,198,170," + (0.08 * a).toFixed(3) + ")"); gr.addColorStop(1, "rgba(214,198,170,0)");
    g.globalCompositeOperation = "source-over"; g.fillStyle = gr; g.fillRect(-1, -1, 2, 1); g.scale(1, 16 / 730); g.fillRect(-1, 0, 2, 1); /* 12-12 Fable 10차: 밑변 곧은 끊김 → 아래 16px 반타원으로 풀기 */ g.restore();
    for (let i = 0; i < 3; i++) { const r = 50 + ((k * 1.4 + i / 3) % 1) * 230, q = a * (1 - r / 290); g.strokeStyle = i % 2 ? "rgba(28,20,14," + (0.55 * q).toFixed(3) + ")" : hexA(ac, 0.7 * q); g.lineWidth = i % 2 ? 7 : 4; g.lineCap = "round"; g.beginPath(); g.ellipse(f.x, f.y, r, r * 0.42, (i - 1) * 0.08, 0.15 + i, 0.15 + i + Math.PI * 1.6); g.stroke(); }
    g.globalCompositeOperation = "source-over";
  } else if (f.k === "ring") {
    g.globalAlpha = (1 - k) * 0.9; g.strokeStyle = f.col; g.shadowColor = f.col; g.shadowBlur = 20; g.lineWidth = 10 * (1 - k) + 2;
    g.beginPath(); g.ellipse(f.x, f.y, f.r * (0.5 + k * 0.5), f.r * 0.7 * (0.5 + k * 0.5), 0, 0, 7); g.stroke();
    g.fillStyle = hexA(f.col, 0.18 * (1 - k)); g.fill();
  } else if (f.k === "puff") { g.globalAlpha = 1 - k; for (let i = 0; i < 6; i++) { const a = i * 1.05; glowDot(g, f.x + Math.cos(a) * 30 * k, f.y - 30 + Math.sin(a) * 20 * k, 18 * (1 - k) + 4, f.col); } }
  else if (f.k === "land") { g.globalAlpha = 1 - k; g.strokeStyle = f.col; g.lineWidth = 6; g.beginPath(); g.ellipse(f.x, f.y + 10, 40 + k * 120, (40 + k * 120) * 0.4, 0, 0, 7); g.stroke(); }
  else if (f.k === "aura") { const u = f.u || f, ac9 = calmCol(f.col); g.globalAlpha = 1 - k; g.strokeStyle = ac9; g.lineWidth = 4; g.shadowColor = ac9; g.shadowBlur = 20; for (let i = 0; i < 3; i++) { const yy = u.y - k * 90 - i * 20; g.beginPath(); g.ellipse(u.x, yy, 40 - i * 6, 12, 0, 0, 7); g.stroke(); } }
  else if (f.k === "bolt" || f.k === "boltDown") {
    g.globalAlpha = 1 - k; g.strokeStyle = calmCol(f.col); g.shadowColor = calmCol(f.col); g.shadowBlur = 20; g.lineWidth = 4;
    const x1 = f.k === "boltDown" ? f.x + rnd(-20, 20) : f.x, y1 = f.k === "boltDown" ? f.y - 500 : f.y, x2 = f.k === "boltDown" ? f.x : f.x2, y2 = f.k === "boltDown" ? f.y : f.y2;
    g.beginPath(); g.moveTo(x1, y1); for (let i = 1; i < 8; i++) { const t = i / 8; g.lineTo(x1 + (x2 - x1) * t + rnd(-16, 16), y1 + (y2 - y1) * t + rnd(-16, 16)); } g.lineTo(x2, y2); g.stroke();
    if (f.k === "boltDown") { g.fillStyle = hexA(f.col, 0.3 * (1 - k)); g.beginPath(); g.ellipse(f.x, f.y, f.r, f.r * 0.7, 0, 0, 7); g.fill(); }
  } else if (f.k === "beam" || f.k === "beamTele") {
    g.translate(f.u ? f.u.x : f.x, f.u ? f.u.y - 14 : f.y); g.rotate(f.a);
    if (f.k === "beamTele") { if (window.__oldBeamTele) { g.fillStyle = hexA(f.col, 0.12 + k * 0.15); g.fillRect(0, -f.w / 2, f.len, f.w); g.strokeStyle = hexA(f.col, 0.6); g.lineWidth = 2; g.strokeRect(0, -f.w / 2, f.len, f.w); } else { const A0 = 0.16 + k * 0.2, bw = f.w * 1.25, gw = g.createLinearGradient(0, -bw / 2, 0, bw / 2); gw.addColorStop(0, hexA(f.col, 0)); gw.addColorStop(0.18, hexA(f.col, A0 * 1.5)); gw.addColorStop(0.5, hexA(f.col, A0 * 0.7)); gw.addColorStop(0.82, hexA(f.col, A0 * 1.5)); gw.addColorStop(1, hexA(f.col, 0)); g.fillStyle = gw; g.beginPath(); g.moveTo(0, -bw * 0.3); for (let i = 1; i <= 8; i++) g.lineTo((i / 8) * f.len, -bw / 2 * (0.75 + 0.25 * Math.sin(i * 1.9 + f.a * 7))); g.lineTo(f.len + 6, 0); for (let i = 8; i >= 1; i--) g.lineTo((i / 8) * f.len, bw / 2 * (0.75 + 0.25 * Math.sin(i * 2.3 + f.a * 5))); g.lineTo(0, bw * 0.3); g.closePath(); g.fill(); } } /* 12-10 관문(GPT·Gemini 둘 다): 광선 예고 자로 그은 사각 테두리 → 가장자리 진한 안료 번짐 띠 */
    else { const pc = palCol(f.col), ww = f.w * (f.img ? 0.32 : 1) * (1 - k * 0.5); g.globalAlpha = (1 - k) * (f.img ? 0.7 : 1); const gr = g.createLinearGradient(0, -ww / 2, 0, ww / 2); gr.addColorStop(0, hexA(pc, 0)); gr.addColorStop(0.5, "#ece2cc"); gr.addColorStop(1, hexA(pc, 0)); g.fillStyle = gr; g.fillRect(0, -ww / 2, f.len, ww); }
  } else if (f.k === "death") {
    const DA = ASSETS.meta && ASSETS.meta[f.img] && ASSETS.meta[f.img].anim, back = !f.u && DA && (f.dir === "b" || f.dir === "bd") && ["death_" + f.dir, "death_b"].find((q) => DA.m[q] && imgReady(IMG[f.img + "_a_" + q])), dm = back || "death", /* 12-28 뒤를 보고 쓰러져도 늘 앞 그림이 나와 얼굴이 갑자기 돌던 것 → 보던 방향 띠 */ hL = !!(f.flip && (f.u ? IMG[f.img + "_a_death_L"] : DA && DA.flip !== "mirror" && DA.m[dm + "_L"] && imgReady(IMG[f.img + "_a_" + dm + "_L"]))), dim = DA && DA.m.death && IMG[f.img + "_a_" + dm + (hL ? "_L" : "")];
    if (f.u && f.u.alive) { g.restore(); return; }
    if (dim && dim.naturalWidth) { // 11-16 3D 쓰러짐 동작 (마지막 30% 동안 사라짐)
      const n = DA.m[dm], i = Math.min(n - 1, Math.floor(f.u ? f.t / 0.11 : k * 1.25 * n)), H = f.H || f.r * 2.9, sc = H * DA.s * ((DA.ms && DA.ms.death) || 1);
      g.globalAlpha = k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3; g.translate(f.x, f.u ? f.y : f.y + f.r * 0.6); if (f.flip && !hL) g.scale(-1, 1); if (f.u) g.filter = "brightness(0.82) sepia(0.18)";
      let d2 = dim, c2 = { sx: i * DA.cw, sw: DA.cw, sh: DA.ch, cr: cutOf(DA, dm + (hL ? "_L" : ""), i) }; if (f.ti && f.ti !== "none") { const r2 = tintedCell(dim, f.img + "_a_" + dm + (hL ? "_L" : ""), f.ti, c2); d2 = r2[0]; c2 = r2[1]; } /* 12-28 층별 요괴 색이 쓰러짐에만 빠져 쓰러지는 순간 하얗게 뜨던 것 */
      drawCell(g, d2, c2, -DA.fx * sc, -(DA.fy - (f.u ? 0 : (window.__mobFy || MOB_FY)[f.img] || 0)) * sc, DA.cw * sc, DA.ch * sc);
    } else if (IMG[f.img] && IMG[f.img].naturalWidth) { const im = IMG[f.img]; g.globalAlpha = (1 - k) * 0.85; g.filter = "brightness(0.3) saturate(0.15) blur(" + (k * 3).toFixed(1) + "px)" /* 12-14 죽음 흰 덩어리(밝기 3 흰 실루엣)가 수묵 바닥에서 반짝이는 흰 공으로 보임 → 먹으로 번지며 사라짐 */; const h = f.r * 3 * (1 + k * 0.3), w = (h * im.naturalWidth) / im.naturalHeight; g.translate(f.x, f.y + f.r * 0.6 - k * 20); if (f.flip) g.scale(-1, 1); g.drawImage(im, -w / 2, -h, w, h); }
  }
  g.restore();
}
function drawDarkLow(g) {
  const p = G.p, R = 520 * (1 + (p.light || 0)) * 0.72, gr = g.createRadialGradient(p.x, p.y - 30, R * 0.35, p.x, p.y - 30, R);
  gr.addColorStop(0, "rgba(8,6,5,0)"); gr.addColorStop(1, "rgba(8,6,5,0.82)"); g.save(); g.fillStyle = gr; g.fillRect(0, 0, RW, RH); g.restore();
}
const FLOOR_BG = {}; /* 12-11 강휘-맵 통일: 층별 바닥 그림 필터(없으면 기본) — 맵 쪽 밝기·대비를 캐릭터와 가운데서 만나게 */
const HERO_LIT = { r: 0.9, i: 0.8, a: 0.9 }; /* 12-11 강휘-맵 통일(GPT): 주인공 등불이 발밑 바닥을 143 까지 밝혀 캐릭터와 명도 차 84 → 반경 r·고화질 세기 i·보통 화질 빛 구멍 진하기 a 로 조정 */
function drawLight(g, r) {
  const th0 = r.th || FLOORS[0], th = G.midnight ? Object.assign({}, th0, { light: "#7f9fff" }) : th0, p = G.p;
  const W2 = lightCv.width, H2 = lightCv.height, sc = W2 / RW;
  lctx.globalCompositeOperation = "source-over"; lctx.clearRect(0, 0, W2, H2);
  const LK = lookOf(th0.look || th0.room), dark = G.mode === "duel" ? 0.22 : curseOn("dark") ? 0.55 : roomLocked() ? LK.dark2d[1] : LK.dark2d[0];
  lctx.fillStyle = `rgba(8,6,5,${dark})`; lctx.fillRect(0, 0, W2, H2);
  lctx.globalCompositeOperation = "destination-out";
  const hs = gradSprite("hole", [[0, "rgba(0,0,0,1)"], [0.55, "rgba(0,0,0,0.75)"], [1, "rgba(0,0,0,0)"]]);
  const hole = (x, y, R, a = 1) => { if (!(R > 0) || !Number.isFinite(x) || !Number.isFinite(y)) return; lctx.globalAlpha = a; lctx.drawImage(hs, (x - R) * sc, (y - R) * sc, 2 * R * sc, 2 * R * sc); }; /* 12-08 빛 구멍: 한 장 그림 재사용 */
  hole(p.x, p.y - 30, 520 * HERO_LIT.r * (1 + (p.light || 0)) * (curseOn("dark") ? 0.72 : 1) + Math.sin(G.time * 7) * 6, HERO_LIT.a);
  for (const h of G.units) if (h.kind === "hero" && h !== p) hole(h.x, h.y - 30, h.team === 0 ? 420 : 330, 0.9);
  for (const l of r.lamps || []) hole(l.x, l.y + 40, 230 + Math.sin(G.time * 5 + l.ph) * 14, 0.85);
  for (const pr of G.projs) hole(pr.x, pr.y, 90, pr.team === 0 ? 0.6 : 0.35);
  for (const z of G.zones) hole(z.x, z.y, z.r * 1.1, 0.5);
  for (const t of G.tele) if (t.shape === "circle") hole(t.x, t.y, t.r, 0.45);
  for (const f of G.fx) if (f.k === "ring" || f.k === "boltDown" || f.k === "beam") hole(f.x, f.y, (f.r || 200) * 1.2, 0.6 * (1 - f.t / f.max));
  for (const h of r.haz) if (h.kind === "lava" || h.kind === "soul") hole(h.x, h.y, h.rx * 1.6, 0.7);
  for (const u of G.units) if (u.alive && (u.kind === "boss" || u.kind === "mob")) hole(u.x, u.y - 30, u.kind === "boss" ? 260 : 95, u.kind === "boss" ? 0.7 : 0.55);
  for (const d of G.drops) if (d.type !== "gold") hole(d.x, d.y, 110, 0.6);
  lctx.globalAlpha = 1;
  g.drawImage(lightCv, 0, 0, RW, RH);
  // 등불 빛 (더하기)
  g.save(); g.globalCompositeOperation = "lighter";
  for (const l of window.__noLampGlow ? [] : r.lamps || []) {
    const fl = 0.8 + Math.sin(G.time * 6 + l.ph) * 0.12 + Math.sin(G.time * 13 + l.ph * 2) * 0.06;
    g.globalAlpha = fl; g.drawImage(gradSprite("lamp" + th.light, [[0, hexA(th.light, 0.35)], [1, hexA(th.light, 0)]]), l.x - 160, l.y + 20 - 160, 320, 320); g.globalAlpha = 1;
  }
  if (MATCH[p.art] && !window.__mtOff) g.globalAlpha = window.__pgk ?? 0.35; /* 12-29 Fable 2차 "폰은 캐릭터 둘레가 뿌옇다": 이 더하기 빛이 캐릭터 위에도 얹혀 검은 머리·칼이 떠 보임 → 강휘만 0.35배 */
  g.drawImage(gradSprite("pglow", [[0, "rgba(255,190,110,0.16)"], [1, "rgba(255,190,110,0)"]]), p.x - 220, p.y - 40 - 220, 440, 440);
  g.restore();
  drawLampBodies(g, r);
}
function drawLampBodies(g, r) {
  const th = r.th || FLOORS[0];
  // 등불 본체: Blender로 만든 3D 등롱 그림 (없으면 예전 방식)
  const ln = IMG["lantern_" + (r.th || FLOORS[0]).room];
  if (ln && ln.naturalWidth) { for (const l of r.lamps || []) { const sw = Math.sin(G.time * 1.6 + l.ph) * 0.05; g.save(); g.translate(l.x, l.y - 34); g.rotate(sw); const H = 72, W = H * ln.naturalWidth / ln.naturalHeight; g.drawImage(ln, -W / 2, 0, W, H); g.restore(); } }
  else for (const l of r.lamps || []) {
    const fl = 0.85 + Math.sin(G.time * 6 + l.ph) * 0.15;
    g.save(); g.translate(l.x, l.y); g.strokeStyle = "#2a1a10"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -30); g.lineTo(0, -14); g.stroke();
    /* 12-27 그림이 늦게 오는 동안 보이던 붉은 둥근 등(중국·일본풍) → 한지 사방등 모양 */
    g.shadowColor = th.light; g.shadowBlur = 12 * fl; g.fillStyle = "#d9c7a0"; g.fillRect(-11, -10, 22, 30);
    g.shadowBlur = 0; g.strokeStyle = "#2a1a10"; g.lineWidth = 2.5; g.strokeRect(-11, -10, 22, 30); g.fillStyle = "#2a1a10"; g.fillRect(-14, -14, 28, 4); g.fillRect(-13, 20, 26, 4);
    g.restore();
  }
}
const emoCache = {};
// 11-20 캔버스 위 이모지도 그린 아이콘으로 (요괴 머리 위 상태·떠오르는 글자 앞 이모지·투사체)
function cvEmo(g, em, x, y, s) { const k = typeof EMO !== "undefined" && (EMO[em] || EMO[em + "\uFE0F"] || EMO[em.replace("\uFE0F", "")]), im = k && IMG[k]; if (im && im.naturalWidth) { const sc = s / Math.max(im.naturalWidth, im.naturalHeight); g.drawImage(im, x - im.naturalWidth * sc / 2, y - s * 0.78, im.naturalWidth * sc, im.naturalHeight * sc); return; } g.fillText(em, x, y); }
function emoImg(src) { if (!emoCache[src]) { const im = new Image(); im.src = src; emoCache[src] = im; } return emoCache[src]; }
/* 12-30 알림 상자가 관문 제목·첫 판 안내 띠·설명 창을 덮음 → 위쪽에 떠 있는 것들의 아래 끝을 재서 알림을 그 밑에 놓음 */
let _banB = 0;
function bannerBottom(g, b) {
  if (b._bb) return; b._bb = 1;
  try {
    if (b.boss) { const t = document.getElementById("tipcard"); if (t && t.className === "on" && t._off) t._off(); } /* 우두머리 제목을 설명 창이 덮지 않게 */
    const c = g.canvas; const r = c.isConnected && c.getBoundingClientRect().height ? c.getBoundingClientRect() : { top: 0, height: innerHeight };
    const m = g.getTransform(), y = r.top + (m.d * 436 + m.f) * r.height / c.height;
    _banB = y > 0 && y < innerHeight * 0.7 ? y + 6 : 0; b._by = _banB; placeToasts();
  } catch (e) { }
}
function placeToasts() {
  const box = document.getElementById("toasts"); if (!box) return;
  let y = 90; if (typeof G !== "undefined" && G && !G.over) {
    if (G.banner && G.banner._by) y = Math.max(y, G.banner._by);
    { const n = G.codexNote; if (n && n._b && G.time - n.t0 < (n.dur || 2.2)) { const r = cv.isConnected && cv.getBoundingClientRect(), k = r && r.height ? r.height / cv.height : innerHeight / cv.height; y = Math.max(y, (r ? r.top : 0) + n._b[3] * k + 10); } } /* 12-30 새 요괴·이번 주 기세 얇은 띠 */
    for (const q of ["#coach.on", "#coach.done", "#tipcard.on"]) { const el = document.querySelector(q); if (!el) continue; const r = el.getBoundingClientRect(); if (r.height && r.top < innerHeight * 0.4 && r.right > innerWidth / 2 && r.left < innerWidth / 2) y = Math.max(y, r.bottom + 6); }
  }
  const v = Math.round(y) + "px"; if (box._y !== v) { box._y = v; document.documentElement.style.setProperty("--ttop", v); }
}
setInterval(() => { const b = document.getElementById("toasts"); if (b && b.children.length) placeToasts(); }, 200);
{ const w = () => { const b = document.getElementById("toasts"); if (b && typeof MutationObserver !== "undefined") new MutationObserver(placeToasts).observe(b, { childList: true }); }; if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", w); else w(); }
function drawBanner(g, b) {
  const a = Math.min(1, b.t * 2, 1);
  g.save(); g.globalAlpha = a; g.textAlign = "center";
  const BY = camZoom() > 1 ? -150 : 0; g.translate(0, BY); bannerBottom(g, b); // 11-17 확대 화면에선 주인공(가운데)을 가리지 않게 위로
  const gr = g.createLinearGradient(0, 300, 0, 440); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.5, "rgba(0,0,0,0.6)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, 300, RW, 140);
  const [eic, btxt0] = typeof emoSplit === "function" ? emoSplit(b.text) : [null, b.text], btxt = typeof noEmo === "function" ? noEmo(btxt0) : btxt0;
  g.font = '64px "Do Hyeon", sans-serif'; const tw = g.measureText(btxt).width, ex = eic ? 40 : 0;
  if (eic) { const im = emoImg(eic); if (im && im.naturalWidth) { const S = 74, sc = S / Math.max(im.naturalWidth, im.naturalHeight); g.drawImage(im, RW / 2 - tw / 2 - ex - S * 0.55, 380 - 52, im.naturalWidth * sc, im.naturalHeight * sc); } }
  g.lineWidth = 6; g.strokeStyle = "#000"; g.strokeText(btxt, RW / 2 + ex * 0.5, 380); g.fillStyle = b.boss ? "#ff6a5a" : "#ffcf7a"; g.shadowColor = b.boss ? "#ff3b30" : "#ffb547"; g.shadowBlur = 24; g.fillText(btxt, RW / 2 + ex * 0.5, 380);
  g.shadowBlur = 0; g.font = '26px "Gowun Dodum", sans-serif'; g.fillStyle = "#ece4e7"; const bsub = typeof noEmo === "function" ? noEmo(b.sub) : b.sub; g.strokeText(bsub, RW / 2, 420); g.fillText(bsub, RW / 2, 420);
  g.restore();
}

// ---------- 소리 (짧은 효과음) ----------
let AC = null, sfxVol = 0.35; const sfxLast = {};
// 진짜 효과음·우두머리 음성 (11-16): ASSETS.sfx / ASSETS.voice 를 처음 소리 낼 때 풀어 둠
const SFXBUF = {}; let sfxLoading = false;
function sfxLoad() { if (sfxLoading || !AC) return; sfxLoading = true; const all = Object.assign({}, ASSETS.sfx || {}); for (const k in all) fetch(all[k]).then((r) => r.arrayBuffer()).then((b) => AC.decodeAudioData(b)).then((buf) => { SFXBUF[k] = buf; }).catch(() => {}); }
function playBuf(k, vol, rate) { const b = SFXBUF[k]; if (!b || !AC) return false; const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = b; if (rate) s.playbackRate.value = rate; g.gain.value = vol; s.connect(g).connect(AC.destination); s.start(); return s; }
function voice(k) { // 멈출 수 있는 손잡이를 돌려줌 (스토리 창을 넘기면 멈춤). 아직 안 풀렸으면 그 파일만 바로 풀어서 틈
  const h = { stop() { h.off = true; if (h.src) try { h.src.stop(); } catch (e) {} } };
  if (!AC || sfxVol <= 0 || (SAVE && SAVE.settings.voice === false)) return h; sfxLoad(); const vol = Math.min(1, sfxVol * 1.6);
  const hook = () => { if (h.src) h.src.onended = () => { h.done = true; if (h.onend) h.onend(); }; else { h.done = true; if (h.onend) h.onend(); } }; // 11-19 이야기 자동 넘김용: 끝나면 알림
  if (SFXBUF[k]) { h.src = playBuf(k, vol); hook(); }
  else if (ASSETS.voice && ASSETS.voice[k]) fetch(ASSETS.voice[k]).then((r) => r.arrayBuffer()).then((b) => AC.decodeAudioData(b)).then((buf) => { SFXBUF[k] = buf; if (!h.off) { h.src = playBuf(k, vol); hook(); } }).catch(() => { h.done = true; if (h.onend) h.onend(); });
  else h.done = true;
  return h;
}
// 무기마다 다른 소리: 활·총·던지기·주술 / 칼·큰 무기·주먹
const SFX_W = { archer: "shot_arrow", danbi: "shot_arrow", haemosu: "shot_arrow", gunner: "shot_gun", namu: "shot_throw", monk: "punch", berserker: "slash_heavy", dolsoe: "slash_heavy", spear: "slash_heavy", thunder: "slash_heavy", cheonrang: "slash_heavy", reaper: "slash_heavy", eulji: "slash_heavy", hwarang: "slash_heavy" };
function wSfx(u, base) { const k = u && u.kind === "hero" && SFX_W[u.id]; if (base === "shot") return k && k.startsWith("shot") ? k : "shot_magic"; return k && !k.startsWith("shot") ? k : "slash"; }
const sfxStreak = {};
const SFX_SMALL = { slash: 1, hit: 1, kill: 1, coin: 1, boom: 1, shot: 1, punch: 1, slash_heavy: 1, pick: 1 }, sfxWin = [];
function sfx(kind) {
  if (!AC || sfxVol <= 0) return; sfxLoad(); const now = AC.currentTime; if (sfxLast[kind] && now - sfxLast[kind] < (kind === "hit" ? 0.06 : kind === "coin" ? 0.09 : 0.05)) return; /* 12-04 Gemini 90차: 작은 소리(타격·처치·엽전·폭발)는 0.1초에 다섯 개까지 — 한꺼번에 쏟아질 때 폰 스피커 찢어짐 방지, 큰 순간 소리는 그대로 */ if (SFX_SMALL[kind]) { while (sfxWin.length && sfxWin[0] < now - 0.1) sfxWin.shift(); if (sfxWin.length >= ((kind === "coin" || kind === "pick") ? 3 : 5)) return; sfxWin.push(now); } /* 91차: 엽전·줍기는 3자리까지, 타격·처치가 먼저 */ sfxLast[kind] = now;
  let rate = 0.93 + Math.random() * 0.14; if (kind === "kill" || kind === "pick") { /* 12-04 Gemini 25·26차(엽전은 뺌): 0.8초 안에 잇달아 잡거나 주우면 소리가 조금씩 높아짐(최대 +25%) */ const st = (sfxStreak[kind] = sfxStreak[kind] || { n: 0, t: -9 }); st.n = now - st.t < 0.8 ? Math.min(6, st.n + 1) : 0; st.t = now; rate = 1 + st.n * 0.04 + Math.random() * 0.02; }
  if (playBuf(kind, sfxVol * (kind === "hit" ? 0.55 : 0.9), rate)) return; // 11-18 같은 소리 반복감 줄이기
  if (kind.startsWith("shot")) kind = "shot"; else if (kind === "slash_heavy" || kind === "punch") kind = "slash";
  const P = { shot: [520, 260, 0.08, "triangle", 0.25], slash: [300, 120, 0.1, "sawtooth", 0.18], dash: [200, 500, 0.12, "sine", 0.2], blink: [800, 300, 0.15, "sine", 0.18], boom: [120, 40, 0.3, "sawtooth", 0.3], zone: [400, 600, 0.2, "sine", 0.15], buff: [500, 900, 0.25, "triangle", 0.2], heal: [600, 1000, 0.3, "sine", 0.2], zap: [1200, 200, 0.15, "square", 0.12], hurt: [180, 90, 0.15, "square", 0.22], coin: [900, 1400, 0.08, "triangle", 0.18], level: [500, 1200, 0.5, "triangle", 0.25], pick: [700, 1100, 0.15, "triangle", 0.2], chest: [300, 800, 0.3, "triangle", 0.25], door: [150, 90, 0.25, "sine", 0.25], clear: [600, 900, 0.4, "triangle", 0.2], dead: [300, 60, 0.8, "sawtooth", 0.3] }[kind];
  if (!P) return;
  const o = AC.createOscillator(), gn = AC.createGain(); o.type = P[3]; o.frequency.setValueAtTime(P[0], now); o.frequency.exponentialRampToValueAtTime(Math.max(30, P[1]), now + P[2]);
  gn.gain.setValueAtTime(P[4] * sfxVol, now); gn.gain.exponentialRampToValueAtTime(0.001, now + P[2]); o.connect(gn).connect(AC.destination); o.start(now); o.stop(now + P[2] + 0.02);
}

// ---------- 입력 ----------
// 조작: 기본 WASD 이동, 왼쪽 클릭 공격(커서 조준), 오른쪽·Q·E·R 기술(1~4 보조), Space 구르기, F 품속 물건, Esc 멈춤. 설정에서 키를 바꿀 수 있음 (사용자 요청 11-10)
// 11-16: 상업 게임(Hades·Diablo IV·Lost Ark) 비교 → WASD 옆 키로 기술, Space 는 구르기(장르 표준), 1~4 는 보조 키로 그대로
const DEFAULT_KEYS = { up: "KeyW", down: "KeyS", left: "KeyA", right: "KeyD", atk: "Mouse0", atk2: "ShiftLeft", target: "Tab", s1: "Mouse2", s2: "KeyQ", s3: "KeyE", s4: "KeyR", s1b: "Digit1", s2b: "Digit2", s3b: "Digit3", s4b: "Digit4", dodge: "Space", act: "KeyF", lock: "KeyL", pause: "Escape" };
const KEY_ACTIONS = [["up", "위로 이동"], ["down", "아래로 이동"], ["left", "왼쪽 이동"], ["right", "오른쪽 이동"], ["atk", "기본 공격"], ["atk2", "기본 공격 (보조키)"], ["s1", "기술 1"], ["s2", "기술 2"], ["s3", "기술 3"], ["s4", "기술 4 (비기)"], ["s1b", "기술 1 (보조키)"], ["s2b", "기술 2 (보조키)"], ["s3b", "기술 3 (보조키)"], ["s4b", "기술 4 (보조키)"], ["dodge", "구르기 (회피)"], ["act", "품속 물건"], ["lock", "품속 물건 잠금 / 풀기"], ["target", "대상 고정 (타겟팅)"], ["pause", "멈춤 메뉴"]];
const keyMap = () => { const sv = (typeof SAVE !== "undefined" && SAVE && SAVE.settings && SAVE.settings.keys) || {}, k = Object.assign({}, DEFAULT_KEYS, sv);
  if (sv.act && !sv.dodge && k.dodge === sv.act) k.dodge = "KeyV"; // 예전 저장 키와 겹치면 구르기는 V
  for (const s of ["s1", "s2", "s3", "s4"]) if (sv[s] && !sv[s + "b"] && k[s + "b"] === sv[s]) k[s + "b"] = null;
  for (const s of ["s1", "s2", "s3", "s4", "act", "dodge"]) for (const t of ["s1b", "s2b", "s3b", "s4b"]) if (s !== t && k[t] && k[s] === k[t] && sv[s]) k[t] = null;
  return k; };
function keyLabel(code) {
  if (!code) return "-";
  const M = { Mouse0: "좌클릭", Mouse1: "휠 클릭", Mouse2: "우클릭", Space: "Space", Escape: "Esc", ShiftLeft: "왼 Shift", ShiftRight: "오른 Shift", ControlLeft: "왼 Ctrl", ControlRight: "오른 Ctrl", AltLeft: "왼 Alt", AltRight: "오른 Alt", Tab: "Tab", Enter: "Enter", Backspace: "Backspace", ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→", CapsLock: "CapsLock" };
  if (M[code]) return M[code];
  if (code.startsWith("Key")) return code.slice(3);
  if (code.startsWith("Digit")) return code.slice(5);
  if (code.startsWith("Numpad")) return "숫자판 " + code.slice(6);
  return code;
}
const SLOT_OF = { s1: "Q", s2: "W", s3: "E", s4: "R", s1b: "Q", s2b: "W", s3b: "E", s4b: "R", act: "A", dodge: "D" };
// 왼쪽·오른쪽 Shift·Ctrl·Alt 는 같은 키로 (Shift 안 눌리는 버그 수정, 11-10)
const normKey = (c) => (/^(Shift|Control|Alt|Meta)Right$/.test(c) ? c.replace("Right", "Left") : c);
function bindInput() {
  cv.addEventListener("contextmenu", (e) => e.preventDefault());
  const press = (code, down) => {
    code = normKey(code); const K = keyMap();
    for (const act of ["up", "down", "left", "right"]) if (K[act] === code) { input.keys[act] = down; syncMove(); }
    if (K.atk === code || K.atk2 === code) { input.atkHeld = down; if (down && G && !G.paused && NET.client) NET.sendKey("B"); else if (down && G && !G.paused) { if (G.p.cd.B <= 0 && G.p.alive && !G.p.dash) { input.buf = null; basicAttack(G.p); } else bufPress("B"); } }
  };
  cv.addEventListener("pointerdown", (e) => {
    if (!G || G.paused) return;
    input.touch = e.pointerType === "touch";
    const w = toWorld(e.clientX, e.clientY); input.mx = w.x; input.my = w.y;
    if (input.touch) { if (!pickTargetAt(w) && !document.getElementById("joy")) { input.moveHeld = true; setMove(w); } e.preventDefault(); return; } // 폰: 적을 누르면 대상 고정, 이동은 가상 패드
    input.mouseT = performance.now();
    const code = "Mouse" + e.button, K = keyMap();
    press(code, true);
    const sl = Object.keys(SLOT_OF).find((x) => K[x] === code); if (sl) { if (!startAim(SLOT_OF[sl], true)) useSlot(SLOT_OF[sl]); }
    if (input.aim && code === "Mouse0" && !(sl && SLOT_OF[sl] === input.aim.slot)) { finishAim(); e.preventDefault(); return; }
    if (input.aim && code === "Mouse2" && K.target !== "Mouse2" && !sl) { finishAim(true); e.preventDefault(); return; }
    if (K.pause === code) UI.togglePause();
    if (code === "Mouse2" && K.target !== "Mouse2" && !sl) { if (!pickTargetAt(w)) G.target = null; }
    if (K.target === code) cycleTarget();
    e.preventDefault();
  });
  window.addEventListener("pointermove", (e) => { if (!G) return; const w = toWorld(e.clientX, e.clientY); input.mx = w.x; input.my = w.y; if (e.pointerType === "mouse") { input.sx = e.clientX; input.sy = e.clientY; } if (e.pointerType === "mouse") input.mouseT = performance.now(); if (input.moveHeld && input.touch && !G.paused) setMove(w); });
  window.addEventListener("pointerup", (e) => { if (e.pointerType === "touch") { input.moveHeld = false; return; } press("Mouse" + e.button, false);
    const K = keyMap(), sl = Object.keys(SLOT_OF).find((x) => K[x] === "Mouse" + e.button); if (sl && input.aim && input.aim.slot === SLOT_OF[sl]) finishAim(); });
  window.addEventListener("blur", () => { input.buf = null; input.aim = null; input.atkHeld = false; input.moveHeld = false; input.keys = {}; input.kx = input.ky = 0; });
  const ARROW = { ArrowUp: "aUp", ArrowDown: "aDown", ArrowLeft: "aLeft", ArrowRight: "aRight" };
  function syncMove() { const k = input.keys; input.kx = (k.right || k.aRight ? 1 : 0) - (k.left || k.aLeft ? 1 : 0); input.ky = (k.down || k.aDown ? 1 : 0) - (k.up || k.aUp ? 1 : 0); }
  const arrowSet = (code, down) => { if (!ARROW[code]) return; input.keys[ARROW[code]] = down; syncMove(); };
  window.addEventListener("keyup", (e) => { if (UI.capturing) return; press(e.code, false); arrowSet(e.code, false);
    const K = keyMap(), code = normKey(e.code), sl = Object.keys(SLOT_OF).find((x) => K[x] === code); if (sl && input.aim && input.aim.slot === SLOT_OF[sl]) finishAim(); });
  // 브라우저 밖으로 포커스가 나갔다 오면 눌린 키 정리 (Windows 고정 키 창 등)
  document.addEventListener("visibilitychange", () => { input.buf = null; input.keys = {}; input.kx = input.ky = 0; input.atkHeld = false; input.moveHeld = false; if (document.hidden) input.aim = null; }); /* 12-30 이동을 누른 채 앱을 내리면 돌아온 뒤 혼자 걷던 것 */
  window.addEventListener("keydown", (e) => {
    if (UI.capturing || !G || UI.typing()) return;
    const K = keyMap(), code = normKey(e.code);
    if (input.aim && e.code === "Escape") { e.preventDefault(); finishAim(true); return; }
    if (e.code === "KeyM" && !Object.values(K).includes("KeyM")) { e.preventDefault(); if (UI._mapClose && UI.modalOpen() && $("#bigmap")) UI._mapClose(); else UI.bigMap(); return; }
    if (K.pause === code || (e.code === "Escape" && !Object.values(K).includes("Escape"))) { e.preventDefault(); UI.togglePause(); return; }
    if (Object.values(K).includes(code) || ARROW[e.code]) e.preventDefault();
    if (e.repeat) return;
    press(e.code, true); arrowSet(e.code, true); // 방향키는 언제나 이동으로도 쓸 수 있음
    if (G.paused || UI.modalOpen()) return;
    const sl = Object.keys(SLOT_OF).find((x) => K[x] === code); if (sl) { if (!startAim(SLOT_OF[sl], true)) useSlot(SLOT_OF[sl]); }
    if (K.target === code) { e.preventDefault(); cycleTarget(); }
    if (K.lock === code) { e.preventDefault(); if (NET.client) NET.send({ t: "lock", on: !G.p.actLock }); toggleActLock(G.p); }
  });
}
// 대상 고르기: 다음으로 가까운 적 / 지정한 자리 근처의 적
function cycleTarget() {
  if (!G || G.client) return; const p = G.p, foes = foesOf(p.team).sort((a, b) => dist(p, a) - dist(p, b)).slice(0, 6);
  if (!foes.length) { G.target = null; return; }
  const i = foes.indexOf(G.target); G.target = foes[(i + 1) % foes.length]; sfx("pick");
}
function pickTargetAt(w) { const foes = foesOf(G.p.team); let best = null, bd = 90; for (const f of foes) { const d = Math.hypot(f.x - w.x, f.y - 30 - w.y); if (d < bd + f.r) { bd = d; best = f; } } G.target = best; if (best) sfx("pick"); return !!best; }
function useSlot(s) { if (!G || G.paused) return; if (NET.client) { NET.sendKey(s, s === "D" && (input.kx || input.ky) ? { x: G.p.x + input.kx * 100, y: G.p.y + input.ky * 100 } : undefined); return; } if (!useSkill(G.p, s) && !bufPress(s)) UI.flashSlot(s); }
function setMove(w) { if (NET.client) { input.tx = w.x; input.ty = w.y; input.tseq = (input.tseq || 0) + 1; return; } const p = G.p; if (!p.alive || p.stunT > 0) return; p.tx = clamp(w.x, 0, RW); p.ty = clamp(w.y, 0, RH); }

// ---------- 게임패드 (11-16) ----------
const PAD_MAP = { 0: "B", 1: "D", 2: "Q", 3: "W", 5: "E", 7: "R", 4: "A" };
const PAD_NAME = { B: "A", D: "B", Q: "X", W: "Y", E: "RB", R: "RT", A: "LB" };
const pad = { prev: [], on: false, aimT: 0, navT: 0, nav: null };
function padLabels(on) {
  document.querySelectorAll(".skills .sk[data-s] .key").forEach((el) => { const s = el.parentNode.dataset.s; if (on) { if (el.dataset.kb == null) el.dataset.kb = el.textContent; el.textContent = PAD_NAME[s] || el.textContent; } else if (el.dataset.kb != null) el.textContent = el.dataset.kb; });
}
function padUse(on) {
  if (pad.on === on) return; pad.on = on; padLabels(on);
  if (!on && pad.nav) { pad.nav.classList.remove("padfocus"); pad.nav = null; }
}
window.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" && pad.on && (Math.abs(e.movementX) + Math.abs(e.movementY) > 2)) padUse(false); });
window.addEventListener("keydown", () => { if (pad.on) padUse(false); });
function padNavList() {
  const root = UI.modalOpen() ? document.getElementById("modal") : document.body;
  return [...root.querySelectorAll("button, .btn, [data-j], [data-c], [data-k], input[type=checkbox], select")].filter((el) => {
    if (el.disabled) return false; const r = el.getBoundingClientRect(); if (r.width < 4 || r.height < 4 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return false;
    const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return t && (t === el || el.contains(t) || t.contains(el));
  });
}
function padNavMove(dx, dy) {
  const list = padNavList(); if (!list.length) return;
  if (!pad.nav || !list.includes(pad.nav)) { pad.nav && pad.nav.classList.remove("padfocus"); pad.nav = list[0]; pad.nav.classList.add("padfocus"); pad.nav.scrollIntoView({ block: "nearest" }); return; }
  const a = pad.nav.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2; let best = null, bs = 1e9;
  for (const el of list) { if (el === pad.nav) continue; const r = el.getBoundingClientRect(), vx = r.left + r.width / 2 - ax, vy = r.top + r.height / 2 - ay, along = vx * dx + vy * dy; if (along <= 4) continue; const side = Math.abs(vx * dy - vy * dx), sc = along + side * 2.5; if (sc < bs) { bs = sc; best = el; } }
  if (best) { pad.nav.classList.remove("padfocus"); pad.nav = best; best.classList.add("padfocus"); best.scrollIntoView({ block: "nearest" }); sfx("pick"); }
}
function padBack() {
  if (UI.modalOpen()) { const b = [...document.querySelectorAll("#modal button")].find((x) => /닫기|돌아가|취소|뒤로|계속하기|확인/.test(x.textContent)); if (b) { b.click(); return; } }
  if (G && G.paused && !UI.modalOpen() && G.p && G.p.alive && !G.over) { UI.togglePause(); return; }
  const back = [...document.querySelectorAll("button, .btn")].find((x) => x.offsetParent && /^\s*(←|뒤로|돌아가기|메뉴로)/.test(x.textContent)); if (back) back.click();
}
function pollPad() {
  const gps = navigator.getGamepads ? navigator.getGamepads() : []; let gp = null;
  for (const g of gps) if (g && g.connected) { gp = g; break; }
  if (!gp) return;
  const bt = gp.buttons.map((b) => b.pressed || b.value > 0.5), ax = gp.axes, dz = (v) => (Math.abs(v) < 0.22 ? 0 : v);
  const down = (i) => bt[i] && !pad.prev[i], up = (i) => !bt[i] && pad.prev[i];
  let lx = dz(ax[0] || 0), ly = dz(ax[1] || 0); if (bt[14]) lx = -1; if (bt[15]) lx = 1; if (bt[12]) ly = -1; if (bt[13]) ly = 1;
  const rx = dz(ax[2] || 0), ry = dz(ax[3] || 0), any = bt.some((b) => b) || lx || ly || rx || ry;
  if (any) padUse(true);
  if (!pad.on) { pad.prev = bt; return; }
  const playing = G && G.p && !G.paused && !UI.modalOpen() && !UI.capturing;
  if (down(9)) UI.togglePause();
  if (playing) {
    if (pad.nav) { pad.nav.classList.remove("padfocus"); pad.nav = null; }
    if (document.querySelector(".skills .sk[data-s] .key:not([data-kb])")) padLabels(true); // 판마다 새로 그린 칸도 패드 글자로
    input.kx = lx; input.ky = ly; pad.moving = !!(lx || ly);
    const p = G.p, now = performance.now();
    if (rx || ry) { const L = Math.hypot(rx, ry); input.mx = p.x + (rx / L) * 320; input.my = p.y + (ry / L) * 320; input.mouseT = now; pad.aimT = now; }
    else if (now - pad.aimT > 400) { input.mouseT = -1e9; if (input.aim) { const ap = aimPoint(p); input.mx = ap.x; input.my = ap.y; } }
    if (bt[0] !== !!pad.prev[0]) { input.atkHeld = bt[0]; if (bt[0] && NET.client) NET.sendKey("B"); else if (bt[0]) { if (p.cd.B <= 0 && p.alive && !p.dash) { input.buf = null; basicAttack(p); } else bufPress("B"); } }
    for (const i in PAD_MAP) { const s = PAD_MAP[i]; if (s === "B") continue; if (down(+i)) { if (s === "D" || !startAim(s, true)) useSlot(s); } else if (up(+i) && input.aim && input.aim.slot === s) finishAim(); }
    if (down(6)) cycleTarget();
    if (down(10)) { if (NET.client) NET.send({ t: "lock", on: !p.actLock }); toggleActLock(p); }
    if (down(8)) UI.bigMap();
  } else {
    if (pad.moving) { input.kx = input.ky = 0; pad.moving = false; input.atkHeld = false; }
    const now = performance.now(), nx = Math.abs(lx) > 0.5 ? Math.sign(lx) : 0, ny = Math.abs(ly) > 0.5 ? Math.sign(ly) : 0;
    if ((nx || ny) && now > pad.navT) { padNavMove(nx, ny); pad.navT = now + (pad.held ? 140 : 320); pad.held = true; } else if (!nx && !ny) pad.held = false;
    if (down(0)) { const list = padNavList(); if (pad.nav && list.includes(pad.nav)) { if (pad.nav.matches("input[type=checkbox]")) { pad.nav.checked = !pad.nav.checked; pad.nav.dispatchEvent(new Event("change")); } else pad.nav.click(); } else padNavMove(0, 1); }
    if (down(1)) padBack();
    if (down(8) && UI._mapClose && $("#bigmap")) UI._mapClose();
  }
  pad.prev = bt;
}
window.addEventListener("gamepadconnected", () => { try { UI.toast("🎮 게임패드 연결됨 · A 공격 · B 구르기 · X/Y/RB/RT 기술 · LB 품속 물건", 3500); } catch (e) { } });
(() => { const st = document.createElement("style"); st.textContent = ".padfocus{outline:3px solid #ffd27a!important;outline-offset:2px;box-shadow:0 0 14px #ffb547!important}"; document.head.appendChild(st); })();

let lastT = 0;
// 자동 화질 (11-14 사용자: 모바일에서 렉이 살짝씩) — 판 도중 4초 동안 한 장 평균이 22ms(약 45fps 아래)를 넘으면 해상도를 한 단계 낮춘다
const perfWin = { n: 0, sum: 0, t0: 0 };
function dprCap() { const nat = window.devicePixelRatio || 1, st = (SAVE && SAVE.settings) || {}; return Math.min(nat, st.low ? 1.5 : st.gfx === "high" ? 3 : 2.5); } /* 12-03 화면 배율 상한: 예전 2 고정은 배율 2.75 폰에서 흐렸음 */
function dprFloor() { const cap = dprCap(), st = (SAVE && SAVE.settings) || {}; return st.fps30 || st.low ? Math.min(cap, 1.5) : Math.min(cap, Math.max(1.75, cap * 0.8)); } /* 12-03 동적 해상도 하한 = 상한의 80%(최소 1.75) */
function perfWatch(ms) {
  if (G && !G.paused && !document.hidden && ms <= 2000) { if (G.time > 3) { if (ms > (G.ftMax || 0)) G.ftMax = Math.round(ms); if (ms > 50) G.ft50 = (G.ft50 || 0) + 1; } else if (G.time > 0) { if (ms > (G.ftS || 0)) G.ftS = Math.round(ms); if (ms > 50) G.ftS50 = (G.ftS50 || 0) + 1; } } /* 12-04 Gemini 43차: 판 첫 3초(ftS)와 그 뒤(ftMax)를 나눔, 250ms 넘는 큰 멈춤도 셈(2초 넘으면 다른 앱 갔다 온 것) */ /* 12-04 Gemini 40차: 평균에 묻히는 멈칫 — 가장 긴 프레임·50ms 넘은 수 */
  if (G && G.time < 6) { perfWin.n = perfWin.sum = perfWin.t0 = 0; return; } /* 12-04: 판 첫 6초(그림 풀기·준비로 느린 때)를 느린 폰으로 오해해 해상도를 내렸다(→ 다시 만들며 280ms 멈춤) — 첫 6초는 재지 않음 */
  if (!G || G.paused || document.hidden || ms > 250 || (SAVE && SAVE.settings && SAVE.settings.fps30)) return; // 절전 모드는 일부러 느리게 그리므로 자동 낮춤 안 함
  perfWin.n++; perfWin.sum += ms; if (!perfWin.t0) perfWin.t0 = performance.now();
  if (performance.now() - perfWin.t0 < 4000) return;
  const avg = perfWin.sum / perfWin.n; perfWin.n = perfWin.sum = perfWin.t0 = 0;
  if (G) { if (!G.ftE && G.time > 30) G.ftE = Math.round(avg * 10) / 10; G.ftL = Math.round(avg * 10) / 10; } /* 12-04 Gemini 39차: 판 초반·막판 프레임 시간 → 발열로 느려지는지(run_end ftE·ftL) */
  const cur = view && view.dpr ? view.dpr : 1, nat = dprCap(), STEPS = [3, 2.75, 2.5, 2.25, 2, 1.75, 1.5, 1.3, 1.15];
  /* 12-02 동적 해상도: 느리면 한 단계 내리고(효과는 그대로), 8초 넘게 여유(평균 13ms 아래)면 한 단계 올림 */
  /* 12-03 사용자 '그래픽이 너무 흐릿' → 고화질·보통은 화면 배율 1.75 아래로 내리지 않음(예전 1.15 까지 내려가 흐려짐), 절전만 1.5 까지 */
  if (avg > 20 && cur > dprFloor() + 0.01) { const nx = Math.max(dprFloor(), STEPS.find((v) => v < cur - 0.01) || 1.15); autoDpr = nx; resize(); perfWin.ok = 0; /* 12-03 안내 글자 뺌(방 이름 띠와 겹침) */ return; }
  if (avg < 13 && autoDpr && cur < nat - 0.01) { perfWin.ok = (perfWin.ok || 0) + 1; if (perfWin.ok >= 2) { perfWin.ok = 0; const up = [...STEPS].reverse().find((v) => v > cur + 0.01 && v <= nat) || nat; autoDpr = up >= nat ? 0 : up; resize(); } return; } else perfWin.ok = 0;
  if (avg > 30 && cur <= dprFloor() + 0.01 && GLR.ok && !GLR.auto) { GLR.auto = true; GLR.ok = false; GLR.cv.style.display = "none"; cv.style.opacity = "";  return; } // 11-17 하이엔드가 버거운 기기
  /* (12-02 예전 2단계 낮춤은 위 동적 해상도로 바뀜) */
}
document.addEventListener("visibilitychange", () => {
  const a = document.getElementById("bgm");
  try {
    if (document.hidden) { if (a && !a.paused) { a.pause(); a._bgPaused = true; } if (typeof AC !== "undefined" && AC && AC.state === "running") AC.suspend(); }
    else { if (a && a._bgPaused) { a._bgPaused = false; if (SAVE && SAVE.settings && SAVE.settings.music) a.play().catch(() => { }); } if (typeof AC !== "undefined" && AC && AC.state === "suspended") AC.resume(); }
  } catch (e) { }
});
window.addEventListener("pagehide", () => { const a = document.getElementById("bgm"); if (a) { a.pause(); a._bgPaused = true; } });
document.addEventListener("visibilitychange", () => { try { if (document.hidden && G && !G.over && !(G.opt && G.opt.multi) && !G.client && !UI.modalOpen() && !document.querySelector("#vn") && (window._bgTest || !/autotest/.test(location.hash))) UI.togglePause(); /* 12-30 이야기 장면 위에 멈춤 창이 겹쳐, 닫으면 장면 뒤에서 싸움이 먼저 시작되던 것 */ } catch (e) { } }); // 11-19 앱을 내리면 멈춤 창 (돌아왔을 때 바로 맞지 않게)
// 11-29 발열: 120Hz 폰에서도 1초에 60장까지만(절전 30장). 멈춤·메뉴(판 밖)는 움직이는 것이 없어 10장. 함께하기는 늘 60장(상대와 맞추려고)
let frameDue = 0;
function frameGap() { if (SAVE && SAVE.settings && SAVE.settings.fps30) return 1000 / 30; if (G && G.opt && G.opt.multi) return 1000 / 60; if (!G || !G.p || G.paused || G.over) return 100; return 1000 / 60; }
function loop(t) {
  if (t < frameDue - 2) { requestAnimationFrame(loop); return; }
  { const gap = frameGap(); frameDue = t - frameDue > gap ? t + gap : Math.min(frameDue + gap, t + gap); }
  const dt = Math.min(0.05, (t - lastT) / 1000 || 0.016); perfWatch(t - lastT); lastT = t;
  try { pollPad(); } catch (e) { }
  const ff = window._ff || 1; // 11-19 시험 봇 빨리 감기 (주소 #autotest...&ff=3 일 때만)
  try { for (let i = 0; i < ff; i++) { update(dt); NET.hostTick(dt); } render(); UI.hud(); } catch (err) { console.error(err); UI.error && UI.error(err); }
  requestAnimationFrame(loop);
}
// 다른 창으로 가면 브라우저가 화면 그리기를 멈추므로, 멀티일 때는 워커 시계로 게임을 계속 돌림
let bgWorker = null, bgLast = 0;
function bgTick() {
  if (!document.hidden || !G || !(G.opt && G.opt.multi) && !G.client) return;
  const now = performance.now(), dt = Math.min(0.1, (now - bgLast) / 1000 || 0.03); bgLast = now;
  try { let left = dt; while (left > 0) { const st = Math.min(0.05, left); update(st); NET.hostTick(st); left -= st; } } catch (e) { console.error(e); }
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { if (!bgWorker) { try { bgWorker = new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),33)"], { type: "text/javascript" }))); bgWorker.onmessage = bgTick; } catch (e) { setInterval(bgTick, 33); } } bgLast = performance.now(); }
  else lastT = performance.now();
});
function initEngine() {
  cv = document.getElementById("game"); ctx = cv.getContext("2d");
  lightCv = document.createElement("canvas"); lightCv.width = 800; lightCv.height = 450; lctx = lightCv.getContext("2d");
  resize(); window.addEventListener("resize", resize);
  bindInput(); requestAnimationFrame(loop);
}

// 11-17 하이엔드: 층마다 공기 중 입자 (먼지·눈·불씨·포자·혼불) — 화면 안에서만, 시간으로 위치를 정해 상태 저장 없음
const ATMO = Object.fromEntries(Object.entries(FLOOR_LOOK).map(([k, v]) => [k, v.atmo])); /* 12-08 FLOOR_LOOK 에서 */
function drawAtmo(g, r) {
  const A = ATMO[(r.th || FLOORS[0]).room]; if (!A || view.x0 == null) return; const t = G.time || 0, W = view.x1 - view.x0, H = view.y1 - view.y0;
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < A.n; i++) { const h1 = Math.sin(i * 127.1) * 43758.5453 % 1, h2 = Math.sin(i * 311.7) * 24634.6345 % 1, h3 = Math.sin(i * 74.7) * 9631.123 % 1;
    const sp = 0.6 + Math.abs(h3) * 0.8, x = view.x0 + (((Math.abs(h1) * W + t * A.vx * sp + Math.sin(t * 0.7 + i) * 18) % W) + W) % W, y = view.y0 + (((Math.abs(h2) * H + t * A.vy * sp) % H) + H) % H;
    const tw = 0.55 + 0.45 * Math.sin(t * (1.5 + Math.abs(h3) * 2) + i), s2 = A.sz * (0.6 + Math.abs(h3)), al = A.a * tw;
    if (A.glow) { g.globalAlpha = al * A.glow; g.drawImage(gradSprite("atmo" + A.col.join(","), [[0, `rgba(${A.col.join(",")},0.5)`], [1, `rgba(${A.col.join(",")},0)`]]), x - s2 * 5, y - s2 * 5, s2 * 10, s2 * 10); g.globalAlpha = 1; }
    g.fillStyle = `rgba(${A.col[0]},${A.col[1]},${A.col[2]},${al})`; g.beginPath(); if (window.__atmoRound) g.arc(x, y, s2, 0, 7); else { const ro = h1 * 9 + t * (0.6 + Math.abs(h2)) * (i % 2 ? 1 : -1); g.ellipse(x, y, s2 * 1.45, s2 * (0.32 + Math.abs(h3) * 0.25), ro, 0, 7); } g.fill(); } /* 12-10 관문 Gemini: 둥근 뽀얀 알 → 비틀려 도는 재 티끌·붓털 조각 */
  g.restore();
}
// ======================================================================
// 하이엔드 그래픽 (11-17 사용자: "상업작에 비해 퀄리티가 너무 떨어져" → "무료중에 하이엔드 방식, 무조건 하이엔드")
// WebGL2 지연 조명 + HDR 후처리. 2D 캔버스 그림은 그대로 두고 세 겹으로 나눠 GPU 에서 합친다.
//  ① 바닥: 방 그림(albedo) + 노멀맵(Depth Anything V2 Small + 밝기 높이, tools/make_normals.py) → 등불·주인공·투사체·효과 빛이
//     돌 틈·조각 무늬를 따라 실제로 비추는 실시간 조명(디퓨즈 + 젖은 돌 반사광)
//  ② 캐릭터·소품 층: 같은 빛을 받음(평면), 어두운 곳에서도 보이게 최소 밝기
//  ③ 효과·글자 층: 빛을 받지 않고 스스로 빛남(블룸 대상)
//  → HDR(반정밀 부동소수) 버퍼 → 밝은 부분 추출·2단계 가우스 블러 블룸 → 하이라이트 롤오프 톤매핑 → 층별 색 보정·비네트·필름 그레인
// WebGL2 가 없거나 저사양 모드·설정 '고급 그래픽' 끔이면 예전 2D 그대로.
// ======================================================================
const MOB_TOPLIT = { f3: 0.15, f4: 0.15, f5: 0.15 };
const FXT_K = { sig: 1, sigL: 1, ring: 1, slash: 0.8, aura: 0.7, boltDown: 1, beam: 1 };
function fxTintList() { /* 12-11 ③ 기술 효과 평면(Gemini 처방 2순위): 효과 반경 안 캐릭터·요괴 몸에 효과 색 12~20% 묻힘 — 한 프레임 한 번만 모음 */ if (G._fxTk === G.time) return G._fxTL; const L = [];
  for (const f of G.fx) { const w = FXT_K[f.k]; if (!w || f._hide || !f.max) continue; const k = f.t / f.max; if (k >= 1) continue; const key = f.k === "ring" ? (f.cid ? "cvfx_" + f.cid + "_hit" : null) : f.key; if (key && FX_INK.has(key)) continue; /* 12-12 먹 효과는 빛이 아니라 몸에 색을 묻히지 않음(묻히면 몸 둘레 네모가 생김) */ const ac = key && !fxCool(key) && fxAvgCol(key); let c = null; if (ac) c = String(ac).split(",").map(Number); else if (key && fxCool(key)) c = [214, 198, 170]; else if (f.col && f.col[0] === "#") c = hexRGB(calmCol(f.col)).map((v) => Math.round(Math.min(1, v) * 255)); if (!c || c.length < 3 || c.some((v) => !Number.isFinite(v))) continue; /* sig 는 col 없이 그림 key → 그림 평균색(바닥 빛 웅덩이와 같은 색) */ const R = (f.k === "sigL" ? Math.max(f.len || 0, 120) * 0.6 : (f.r || 80) * 1.3) + 60, cx = f.k === "sigL" ? f.x + Math.cos(f.a || 0) * (f.len || 0) / 2 : f.x, cy = f.k === "sigL" ? f.y + Math.sin(f.a || 0) * (f.len || 0) / 2 : f.y; L.push([cx, cy, R, w * Math.min(1, (1 - k) * 2.2), c]); if (L.length >= 12) break; }
  G._fxTk = G.time; G._fxTL = L; return L; }
function footAO(L, ax, ay, dw, dh, u) { L.shadowBlur = 0; const ff = L.filter; L.filter = "none"; const gco = L.globalCompositeOperation; L.globalCompositeOperation = "source-atop"; const FA = window.__footAO || FOOT_AO, y0 = -dh * FA[0], y1 = dh - ay; const fg = L.createLinearGradient(0, y0, 0, 0); fg.addColorStop(0, "rgba(22,15,11,0)"); fg.addColorStop(0.6, "rgba(22,15,11," + FA[1] + ")"); fg.addColorStop(1, "rgba(22,15,11," + FA[2] + ")"); L.fillStyle = fg; const hM = u && !window.__mtOff && MATCH[u.art]; if (hM) { /* 12-30 Fable 7차 '칼이 납작한 회색 막대': 발밑 어둡기가 같은 높이의 칼까지 덮어 날 선이 사라짐 → 강휘는 다리 둘레(몸 폭 절반)만, 바깥은 6단으로 옅어져 칼에는 안 걸림 */ legFill(L, hM, -ax, y0, dw, y1 - y0 + 2, fg, null); } else L.fillRect(-ax - 2, y0, dw + 4, y1 - y0 + 2); L.globalCompositeOperation = gco; L.filter = ff; }
let _spS = null; const _spC = new Map(); /* 12-12 테스트부 D: 칸마다 몸빛·발 그늘을 미리 칠해 둔 캐시 → 예전처럼 한 번에 그림(두 번 보간 흐림·매 프레임 비용 없앰) */
function spTint(u) { if (!u || window.__fxTint === 0 || !G.fx.length) return false; for (const [x, y, R, I] of fxTintList()) { if (Math.hypot(u.x - x, (u.y - y) * 1.4) < R && I > 0.04) return true; } return false; }
const _shA = [];
function halfTo(sw, w) { if (!(w >= 8) || sw <= w * 2) return 0; let f = sw; while (f > w * 2) f = Math.ceil(f / 2); return f; }
/* 원본 칸을 절반씩 줄여 C 의 (Q,Q) 에 tw x th 로 그림. 임시 캔버스 두 장을 돌려 씀 — 먼저 줄이고 작은 크기에서 빛을 입혀야 첫 장면 끊김이 없음(12-27 측정: 큰 채로 빛→줄이기는 최대 26.6ms) */
function unitShrink(C, img, cel, sw, sh, tw, th, Q) { let s = img, cw = sw, ch = sh, n = 0;
  while (cw > tw * 2) { const nw = Math.ceil(cw / 2), nh = Math.ceil(ch / 2), d = _shA[n & 1] || (_shA[n & 1] = document.createElement("canvas")); if (d.width < nw + 2 || d.height < nh + 2) { d.width = Math.max(d.width, nw + 2); d.height = Math.max(d.height, nh + 2); } const x = d.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, nw + 2, nh + 2); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; if (n) x.drawImage(s, 0, 0, cw, ch, 0, 0, nw, nh); else drawCell(x, s, cel, 0, 0, nw, nh); s = d; cw = nw; ch = nh; n++; }
  C.imageSmoothingEnabled = true; C.imageSmoothingQuality = "high"; if (n) C.drawImage(s, 0, 0, cw, ch, Q, Q, tw, th); else drawCell(C, s, cel, Q, Q, tw, th); }
/* 12-27 보통 화질도 고화질과 같은 모습: 화면 크기로 곱게 줄인 칸을 씀. 요괴는 흰 얼굴이 날아가 이목구비가 깨지던 것 → 가장 밝은 값을 고화질 색 보정과 비슷하게 누름 */
function unitFit(img, cel, w, mob) { const sw = cel ? cel.sw : img.naturalWidth || img.width, sh = cel ? cel.sh : img.naturalHeight || img.height, fw = halfTo(sw, w) || (mob ? sw : 0); if (window.__noUnitFit || !fw) return [img, cel];
  const key = "m|" + (img.src || img.__id || (img.__id = "c" + Math.random())) + "|" + (cel ? cel.sx : 0) + "|" + fw + "|" + (mob ? 1 : 0); let c = _spC.get(key);
  if (!c) { const tw = fw, th = Math.max(8, Math.round(sh * fw / sw)); if (_spC.size >= (TINT_CAP < 1e8 ? 160 : 320)) { const o = _spC.keys().next().value; c = _spC.get(o); _spC.delete(o); } else c = document.createElement("canvas"); c.width = tw; c.height = th; const C = c.getContext("2d"); unitShrink(C, img, cel, sw, sh, tw, th, 0);
    if (mob) { C.globalCompositeOperation = "darken"; C.fillStyle = "rgb(214,207,194)"; C.fillRect(0, 0, tw, th); C.globalCompositeOperation = "destination-in"; unitShrink(C, img, cel, sw, sh, tw, th, 0); C.globalCompositeOperation = "source-over"; } c.__w = tw; c.__h = th; } else _spC.delete(key);
  _spC.set(key, c); return [c, { sx: 0, sw: c.__w, sh: c.__h }]; }
function spLit(g, img, cel, ax, ay, dw, dh, u) { const T = g.getTransform(), k = Math.min(4, Math.max(1, Math.hypot(T.a, T.b))), P = 3;
  if (G._spTk !== G.time) { G._spTk = G.time; G._spTn = 0; }
  if (G._spTn >= 12 || !spTint(u)) { const sw = cel ? cel.sw : img.naturalWidth || img.width, shh = cel ? cel.sh : img.naturalHeight || img.height, TL = u.kind === "mob" && MOB_TOPLIT[theme().room] ? 1 : 0, Q = 4;
    /* 12-27 원본(3~4배 크기)을 매 프레임 한 번에 줄여 먹선이 톱니처럼 깨지던 것 → 화면 크기로 절반씩 곱게 줄여 보관(메모리도 줄어듦) */ const fw = window.__noUnitFit ? 0 : halfTo(sw, dw * k); /* 화면 크기에 딱 맞춰 보관하면 옮길 때 한 번 더 뭉개져 영웅 얼굴선이 흐려짐(같은 날 확인) → 화면의 1~2배로만 */
    const key = (img.src || img.__id || (img.__id = "c" + Math.random())) + "|" + (cel ? cel.sx : 0) + "|" + Math.round(ay / dh * 40) + "|" + theme().room + "|" + TL + "|" + (window.__noFootAO ? 1 : 0) + "|" + fw;
    let c = _spC.get(key);
    if (!c) { const tw = fw || sw, th = fw ? Math.max(8, Math.round(shh * fw / sw)) : shh, W = tw + Q * 2, H = th + Q * 2; if (_spC.size >= (window.__noUnitFit || TINT_CAP < 1e8 ? 160 : 320)) { const o = _spC.keys().next().value; c = _spC.get(o); _spC.delete(o); } else c = document.createElement("canvas");
      c.width = W; c.height = H; const C = c.getContext("2d"); C.setTransform(1, 0, 0, 1, 0, 0); C.globalCompositeOperation = "source-over"; C.globalAlpha = 1; C.filter = "none"; C.clearRect(0, 0, W, H);
      if (fw) unitShrink(C, img, cel, sw, shh, tw, th, Q); else drawCell(C, img, cel, Q, Q, sw, shh); /* 원본 픽셀 그대로(보간 없음) */
      const sx = tw / dw, sy = th / dh; C.setTransform(sx, 0, 0, sy, Q + ax * sx, Q + ay * sy);
      bodyLight(C, -ax, -ay, dw, dh, ay, { kind: u.kind, art: u.art, x: 1e9, y: 1e9 }); if (!window.__noFootAO) footAO(C, ax, ay, dw, dh, u); c.__w = W; c.__h = H; }
    else _spC.delete(key);
    _spC.set(key, c); const sx = (c.__w - Q * 2) / dw, sy = (c.__h - Q * 2) / dh; g.drawImage(c, 0, 0, c.__w, c.__h, -ax - Q / sx, -ay - Q / sy, c.__w / sx, c.__h / sy); g.shadowBlur = 0; return; }
  /* 효과 색이 묻는 드문 순간: 화면 픽셀 그대로 임시 캔버스에 그려 1:1 로 옮김 (한 프레임 12마리까지 — 테스트부: 81마리면 2배 느림) */
  G._spTn++;
  const bx = [[-ax - P, -ay - P], [dw - ax + P, -ay - P], [-ax - P, dh - ay + P], [dw - ax + P, dh - ay + P]].map(([x, y]) => [T.a * x + T.c * y + T.e, T.b * x + T.d * y + T.f]);
  const ix = Math.floor(Math.min(...bx.map(q => q[0]))), iy = Math.floor(Math.min(...bx.map(q => q[1]))), W = Math.ceil(Math.max(...bx.map(q => q[0]))) - ix, H = Math.ceil(Math.max(...bx.map(q => q[1]))) - iy; if (W <= 0 || H <= 0 || W > 2048 || H > 2048) return;
  if (!_spS) _spS = document.createElement("canvas").getContext("2d"); const S = _spS; if (S.canvas.width < W || S.canvas.height < H) { S.canvas.width = Math.max(W, S.canvas.width); S.canvas.height = Math.max(H, S.canvas.height); }
  S.setTransform(1, 0, 0, 1, 0, 0); S.globalAlpha = 1; S.globalCompositeOperation = "source-over"; S.filter = "none"; S.clearRect(0, 0, W, H); S.setTransform(T.a, T.b, T.c, T.d, T.e - ix, T.f - iy);
  drawCell(S, img, cel, -ax, -ay, dw, dh);
  bodyLight(S, -ax, -ay, dw, dh, ay, u); if (!window.__noFootAO) footAO(S, ax, ay, dw, dh, u);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(S.canvas, 0, 0, W, H, ix, iy, W, H); g.restore(); g.shadowBlur = 0; }
/* 12-29 디렉터 '강휘 스티커 해결안' ②③: 바닥색 곱하기 10~18%·한지 결 0.06~0.12 (몸 안쪽만). 강휘에게만 — 시험 window.__mt = {m,g} , 끄기 window.__mt = {m:0,g:0} */
/* 12-31 Fable 13차: 서기·걷기 두 발 가운데가 기준점에서 최대 4.7px 벗어나 그림자가 뒷발 쪽으로 치우침(디렉터 기준 0~2px) → 방향마다 잰 발 가운데(띠 px) */
const MATCH_STAND = { musa: { "": [8, 7], L: [-9, 8], f: [-2, 4], fd: [3, 4], fd_L: [-5, 7], b: [1, 0], bd: [4, 1], bd_L: [-4, 2] } };
/* 12-31 Fable 11차: 앞으로 내딛는 공격 칸에서 앞발이 그림자 밖으로 나감 → 칸마다 두 신발 자리(띠 px, 발 기준점에서)를 재서 그림자를 두 발 사이에 눕힘. 뒤 방향은 머리가 발을 가려 그림을 보고 직접 적음(빈 칸은 예전 값) */
const MATCH_FEET = { musa: { attack: [[-81, -3, 70, 32], [-94, -5, 54, 28], [1, 31, 28, 31], [10, 40, 24, 46], [3, 30, 30, 14]], attack_L: [[-63, -24, 12, 56], [-15, 40, 8, 44], [-34, 28, -4, 30], [-55, 2, 0, 33], [-45, 20, 25, 30]], attack_f: [[-35, -30, 21, 55], [-30, -10, 16, 46], [-30, 22, 23, 31], [-33, 46, 25, 24], [-23, 40, 31, 16]], attack_fd: [[-66, -22, 49, 47], [-54, -26, 37, 40], [-12, 30, 28, 28], [-5, 53, 30, 19], [0, 45, 35, 8]], attack_fd_L: [[-76, -7, 47, 48], [-56, -23, 13, 47], [-45, 18, 1, 31], [-50, 18, 22, 32], [-30, 32, 41, 24]], attack_b: [[-64, -30, 80, 10], [-40, -26, 74, 32], null, [-40, -14, 60, -16], [-56, -6, 30, -16]], attack_bd: [[-46, -20, 54, 34], [-40, -10, 20, 46], [-40, -10, 74, -8], [-40, -12, 76, 4]], attack_bd_L: [[-90, -4, 74, -14], [-100, -4, 80, -10], [-45, -1, 5, 3], [-50, -1, 0, 3], [-72, 32, -20, 14]], victory: [null, null, [-48, 29, 55, -10], [-55, 25, 60, -6], [-54, 27, 59, -8]] /* 01-01 승리 자세 다리 벌림 */, victory_L: [null, null, [-44, -18, 41, 37], [-44, -18, 41, 37], [-44, -18, 41, 37]] } };
const MATCH = { musa: { m: 0.14, g: 0.09, bw: 62, sw: 1.2, sh: 0.4, sa: 0.60, ca: 0.25, sy: 1, ph: 0.25 } };
let _grC = null; function grainTile() { if (_grC) return _grC; const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"), d = x.createImageData(128, 128); let sd = 7; const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647, co = Array.from({ length: 1024 }, rn);
  for (let i = 0; i < 16384; i++) { const px = i & 127, py = i >> 7, X = px >> 2, Y = py >> 2, X2 = (X + 1) & 31, Y2 = (Y + 1) & 31, tx = (px & 3) / 4, ty = (py & 3) / 4, v = rn() * 0.55 + ((co[Y * 32 + X] * (1 - tx) + co[Y * 32 + X2] * tx) * (1 - ty) + (co[Y2 * 32 + X] * (1 - tx) + co[Y2 * 32 + X2] * tx) * ty) * 0.45 - 0.5 /* 01-01 Fable 18차: 4px 네모 단위라 넓은 검은 머리에 격자 무늬로 보임 → 사이를 이어 불규칙하게 */, q = v < 0 ? 24 : 236; d.data[i * 4] = q; d.data[i * 4 + 1] = q - 4; d.data[i * 4 + 2] = q - 10; d.data[i * 4 + 3] = Math.min(255, Math.abs(v) * 2 * 255); } x.putImageData(d, 0, 0); return (_grC = c); }
/* 12-30 칼 지키기: 다리 둘레(±몸 폭 절반)는 full 로, 그 바깥은 6단으로 side 까지 옅어짐. 강휘만 */
function legFill(L, hM, x0, y, dw, h, full, side) { const hw = hM.bw * 0.5, sw = hM.bw * 0.04, ga = L.globalAlpha, R = x0 + dw + 2, X = x0 - 2, e = hw + sw * 6; L.fillStyle = full; L.fillRect(-hw, y, hw * 2, h); for (let i = 0; i < 6; i++) { const k = (i + 1) / 7; for (const x of [-hw - sw * (i + 1), hw + sw * i]) { L.globalAlpha = ga * (1 - k); L.fillStyle = full; L.fillRect(x, y, sw, h); if (side) { L.globalAlpha = ga * k; L.fillStyle = side; L.fillRect(x, y, sw, h); } } } L.globalAlpha = ga; if (side) { L.fillStyle = side; if (-e > X) L.fillRect(X, y, -e - X, h); if (R > e) L.fillRect(e, y, R - e, h); } }
function matchFloor(L, x0, y0, dw, dh, u) { const M = u && !window.__mtOff && MATCH[u.art]; if (!M) return; const T = window.__mt || M, B = BODY_LIT[theme().look || theme().room], f = B ? B[0] : [90, 78, 70], mx = Math.max(...f);
  if (T.m) { /* 곱하기(1-m+m·바닥색)를 몸 안쪽에만: 어둡게 하는 몫 + 바닥 색조 몫 */ L.fillStyle = `rgba(${f.map((v) => Math.round(v * 0.35)).join(",")},${(T.m * (1 - mx / 255) + 0.02).toFixed(3)})`; L.fillRect(x0 - 2, y0 - 2, dw + 4, dh + 4); }
  { const pk = glOn() ? 0 : window.__phk ?? M.ph; if (pk) { const c0 = `rgba(0,14,34,${pk})`, gs = L.createLinearGradient(0, -M.bw * 1.0, 0, -M.bw * 0.4); gs.addColorStop(0, c0); gs.addColorStop(1, `rgba(0,14,34,${pk * 0.25})`); legFill(L, M, x0, y0 - 2, dw, dh + 4, c0, gs); /* 푸른 먹: 폰 머리 붉은기 R-B 24 → PC 13 쪽으로 */  } } /* 12-29 보통 화질은 마무리 단계(노출·등불빛)가 화면을 밝혀 검은 머리가 갈색, 칼이 옅게 뜸 → 강휘 몸에만 먹색을 얇게 */
  if (T.g) { const ga = L.globalAlpha; L.globalAlpha = T.g; L.fillStyle = L.createPattern(grainTile(), "repeat"); L.fillRect(x0 - 2, y0 - 2, dw + 4, dh + 4); L.globalAlpha = ga; } }
function bodyLight(L, x0, y0, dw, dh, ay, u) { if (window.__bodyLit === 0) return; const B = BODY_LIT[theme().look || theme().room], TL = u && u.kind === "mob" && MOB_TOPLIT[theme().room], k = window.__bodyLit || 1, gco = L.globalCompositeOperation, ga = L.globalAlpha, ff = L.filter; L.filter = "none"; L.globalCompositeOperation = "source-atop"; L.globalAlpha = 1;
  if (B) { const mB = u && !window.__mtOff && MATCH[u.art] ? window.__blM ?? 0.2 : 1; /* 01-01 디렉터 기준은 바닥색 "곱하기"(matchFloor)인데 이 덮어 칠하기가 검은 머리를 24→53 으로 띄움(목표 그림 29) → 강휘는 0.2배만 */ L.fillStyle = `rgba(${B[0].join(",")},${B[1] * k * mB})`; L.fillRect(x0 - 2, y0 - 2, dw + 4, dh + 4);
    const fy = y0 + ay, gy = fy - dh * BODY_LIT.bh, gr = L.createLinearGradient(0, gy, 0, fy); gr.addColorStop(0, `rgba(${B[2].join(",")},0)`); gr.addColorStop(1, `rgba(${B[2].join(",")},${B[3] * k})`); const hM = u && !window.__mtOff && MATCH[u.art]; if (hM) legFill(L, hM, x0, gy, dw, fy - gy + 2, gr, null); else { L.fillStyle = gr; L.fillRect(x0 - 2, gy, dw + 4, fy - gy + 2); } }
  if (TL && window.__mobTop !== 0) { const gt = L.createLinearGradient(0, y0, 0, y0 + ay * 0.25); gt.addColorStop(0, `rgba(232,184,120,${TL})`); gt.addColorStop(1, "rgba(232,184,120,0)"); L.fillStyle = gt; L.fillRect(x0 - 2, y0 - 2, dw + 4, ay * 0.25 + 2); } /* 12-11 ⑤ Gemini: 어두운 층 요괴 머리·어깨 위 25% 에 등불빛 15% */
  if (u && window.__fxTint !== 0 && G.fx.length) { let best = 0, bc = null; for (const [x, y, R, I, c] of fxTintList()) { const d = Math.hypot(u.x - x, (u.y - y) * 1.4); if (d >= R) continue; const a = (u.kind === "hero" ? 0.08 : 0.12) * I * (1 - d / R) * (window.__fxTint || 1); /* 12-25 C1(GPT·Gemini): 26% 는 기술 순간 영웅이 뿌옇게 뜸 → 영웅 8%·요괴 12% 상한 */ if (a > best) { best = a; bc = c; } } /* 가까운 쪽(아래·효과 방향)일수록 진하게: 아래→위 흐림 */
    if (bc && best > 0.01) { const gr2 = L.createLinearGradient(0, y0, 0, y0 + ay); gr2.addColorStop(0, `rgba(${bc.join(",")},${best * 0.55})`); gr2.addColorStop(1, `rgba(${bc.join(",")},${best})`); L.fillStyle = gr2; L.fillRect(x0 - 2, y0 - 2, dw + 4, dh + 4); } }
  matchFloor(L, x0, y0, dw, dh, u);
  L.globalCompositeOperation = gco; L.globalAlpha = ga; L.filter = ff; }
const _blc = { c: null };
const _see = {};
/* 12-28 큰 우두머리 뒤에 선 주인공 둘레만 비침: 우두머리만 따로 그려 둥근 구멍을 옅게 낸 뒤 옮김. 중심 불투명도 0.45, 주인공 키의 0.35배까지 고르게, 0.8배에서 원래대로(Fable 12-28: 0.35·1.1배는 갓·머리까지 지워 집만 걸어 다니는 것처럼 보임) */
function xrayDraw(g, img, cel, ax, ay, dw, dh, u) { /* 12-28 GPT·Fable: 우두머리는 늘 불투명, 가려진 주인공만 위에 겹침(둥근 비침은 갓·머리를 지워 폐기). 화면 사진 비교에서 Gemini 는 먹빛 실루엣(검은 덩어리)보다 원래 색 55% + 상아 윤곽 1px */
  const q = G.p, d = q && q._ld; if (!d || !d.img) return;
  const T = g.getTransform(), D = d.t, X = [], Y = [];
  for (const [x, y] of [[-d.ax, -d.ay], [d.dw - d.ax, -d.ay], [-d.ax, d.dh - d.ay], [d.dw - d.ax, d.dh - d.ay]]) { X.push(D.a * x + D.c * y + D.e); Y.push(D.b * x + D.d * y + D.f); }
  const x0 = Math.floor(Math.min(...X)) - 4, y0 = Math.floor(Math.min(...Y)) - 4, W = Math.ceil(Math.max(...X)) + 4 - x0, H = Math.ceil(Math.max(...Y)) + 4 - y0;
  if (!(W > 0 && H > 0)) return;
  for (const k of ["a", "b"]) { const c = _see[k] || (_see[k] = document.createElement("canvas")); if (c.width < W || c.height < H) { c.width = Math.max(c.width, W); c.height = Math.max(c.height, H); } }
  const A = _see.a.getContext("2d"), B = _see.b.getContext("2d"), put = (S, t, im, c, bx, by, w, h) => { S.setTransform(t.a, t.b, t.c, t.d, t.e - x0, t.f - y0); drawCell(S, im, c, -bx, -by, w, h); S.setTransform(1, 0, 0, 1, 0, 0); };
  const fill = (S, col) => { S.globalCompositeOperation = "source-in"; S.fillStyle = col; S.fillRect(0, 0, W, H); S.globalCompositeOperation = "source-over"; };
  for (const S of [A, B]) { S.setTransform(1, 0, 0, 1, 0, 0); S.globalCompositeOperation = "source-over"; S.globalAlpha = 1; S.clearRect(0, 0, S.canvas.width, S.canvas.height); }
  /* 12-29 디렉터 '스티커 같다': 가려진 주인공 둘레의 상아 윤곽선을 뺌(오려 붙인 흰 테두리로 보임), 비쳐 보이는 몸만 남김 */
  const XR = window.__xr || [1, /^b_/.test(u.img) ? 0.55 : 0.28]; /* 12-28 Gemini·Fable 이름 가린 비교: 중간 우두머리는 몸이 작아 0.55 면 주인공이 앞에 선 것처럼 보임 → 0.28(큰 우두머리는 그대로) */ /* [원래 색이면 1, 불투명도] */
  if (XR[0]) { A.clearRect(0, 0, W, H); put(A, D, d.img, d.cel, d.ax, d.ay, d.dw, d.dh); } else fill(A, "#1d1713");
  B.globalCompositeOperation = "source-over"; B.globalAlpha = XR[1]; B.drawImage(_see.a, 0, 0, W, H, 0, 0, W, H); B.globalAlpha = 1;
  B.globalCompositeOperation = "destination-in"; put(B, T, img, cel, ax, ay, dw, dh); B.globalCompositeOperation = "source-over";
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.shadowBlur = 0; g.filter = "none"; g.globalAlpha = u._see; g.drawImage(_see.b, 0, 0, W, H, x0, y0, W, H); g.restore();
}
function drawLitSprite(g, img, cel, ax, ay, dw, dh, u) { /* 12-11 보통 화질: 그림만 작은 캔버스에 그려 빛을 입힌 뒤 옮김(바닥은 안 물듦) */ const m = g.getTransform(), sc = Math.min(3, Math.max(0.5, Math.hypot(m.a, m.b))), W = Math.ceil(dw * sc) + 4, H = Math.ceil(dh * sc) + 4;
  if (!_blc.c) _blc.c = document.createElement("canvas"); const c = _blc.c; if (c.width < W || c.height < H) { c.width = Math.max(c.width, W); c.height = Math.max(c.height, H); } const L = c.getContext("2d"); L.setTransform(1, 0, 0, 1, 0, 0); L.clearRect(0, 0, W + 2, H + 2); L.setTransform(sc, 0, 0, sc, 2 + ax * sc, 2 + ay * sc); /* 12-30 원점 = 발 가운데(고화질과 같게) */
  drawCell(L, img, cel, -ax, -ay, dw, dh); bodyLight(L, -ax, -ay, dw, dh, ay, u);
  g.drawImage(c, 0, 0, W, H, -ax - 2 / sc, -ay - 2 / sc, W / sc, H / sc); }
const GLR = { ok: null, gl: null, cv: null, a: null, b: null, tex: {}, fb: {}, prog: {}, roomKey: null, nKey: null, hasN: false, half: false, fail: 0 };
function glOn() {
  if (SAVE && SAVE.settings && (SAVE.settings.low || SAVE.settings.hq === false)) { if (GLR.cv) GLR.cv.style.display = "none"; if (cv) cv.style.opacity = ""; return false; }
  if (GLR.ok === null) glInit();
  if (!GLR.ok) return false;
  GLR.cv.style.display = ""; cv.style.opacity = "0"; return true;
}
function glInit() {
  GLR.ok = false;
  try {
    const c = document.createElement("canvas"); c.id = "gamegl"; c.setAttribute("aria-hidden", "true");
    c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;display:block;pointer-events:none;background:#090807;";
    const gl = c.getContext("webgl2", { alpha: false, antialias: false, premultipliedAlpha: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
    if (!gl) return;
    GLR.half = !!gl.getExtension("EXT_color_buffer_float") || !!gl.getExtension("EXT_color_buffer_half_float");
    gl.getExtension("OES_texture_float_linear");
    cv.parentNode.insertBefore(c, cv); // 2D 캔버스(입력 받는 곳)는 위에 투명하게 남김
    GLR.cv = c; GLR.gl = gl;
    GLR.a = document.createElement("canvas").getContext("2d"); GLR.b = document.createElement("canvas").getContext("2d"); GLR.o = document.createElement("canvas").getContext("2d");
    const V = "#version 300 es\nin vec2 p; out vec2 uv; void main(){ uv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }";
    const GLF = (k, d) => { const v = typeof window !== "undefined" && Number.isFinite(window[k]) ? window[k] : d; return v.toFixed(4); }; /* 12-23 캐릭터 빛 받기 시험값(기본은 예전 값 그대로) */
    const SCENE = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D tAlb, tNrm, tA, tB, tO; uniform int hasN; uniform float nK; uniform ivec4 shI;
uniform vec2 scr; uniform vec3 vw; uniform vec2 room; uniform vec4 bnd;
uniform vec4 L[40]; uniform vec3 LC[40]; uniform int nL;
uniform vec3 amb; uniform float ambA, specK; uniform vec2 atex; uniform float inkK, inkPx;
#define SA(o) smoothstep(0.2, 0.55, texture(tA, uv + (o)).a)
void main(){
  vec2 px = vec2(uv.x * scr.x, (1.0 - uv.y) * scr.y);
  vec2 w = (px - vw.yz) / vw.x;
  vec2 ruv = w / room;
  vec3 col = vec3(0.0);
  if (ruv.x >= 0.0 && ruv.y >= 0.0 && ruv.x <= 1.0 && ruv.y <= 1.0) {
    vec3 alb = texture(tAlb, ruv).rgb;
    bool inner = w.x > bnd.x && w.x < bnd.z && w.y > bnd.y && w.y < bnd.w;
    if (inkK > 0.0 && !inner) { /* 12-01 벽·벽 장식(3D 실사)을 붓 그림처럼: 색 단계 줄이기 + 채도 덜기 + 밝기 경계에 먹선 */
      vec3 lw2 = vec3(0.299, 0.587, 0.114); float l0 = dot(alb, lw2);
      float gx = dot(texture(tAlb, ruv + vec2(atex.x * 2.0, 0.0)).rgb, lw2) - dot(texture(tAlb, ruv - vec2(atex.x * 2.0, 0.0)).rgb, lw2);
      float gy = dot(texture(tAlb, ruv + vec2(0.0, atex.y * 2.0)).rgb, lw2) - dot(texture(tAlb, ruv - vec2(0.0, atex.y * 2.0)).rgb, lw2);
      float lq = (floor(l0 * 5.0) + smoothstep(0.35, 0.65, fract(l0 * 5.0))) / 5.0; alb *= mix(1.0, lq / max(l0, 0.02), 0.5 * inkK);
      alb = mix(alb, vec3(dot(alb, lw2)) * vec3(1.05, 1.0, 0.9), 0.25 * inkK); alb *= 1.0 - smoothstep(0.08, 0.26, length(vec2(gx, gy))) * 0.55 * inkK; }
    vec3 N = vec3(0.0, 0.0, 1.0); float hgt = 0.5;
    if (hasN == 1 && inner) { vec4 nn = texture(tNrm, ruv); N = normalize(nn.xyz * 2.0 - 1.0); hgt = nn.a; }
    { // 방 그림(벽·잔해·소품 포함) 밝기 기울기 → 잔 굴곡을 더함 (벽은 이것만)
      vec3 lw = vec3(0.299, 0.587, 0.114); float e = 1.5;
      float lx = dot(texture(tAlb, ruv + vec2(atex.x * e, 0.0)).rgb, lw) - dot(texture(tAlb, ruv - vec2(atex.x * e, 0.0)).rgb, lw);
      float ly = dot(texture(tAlb, ruv + vec2(0.0, atex.y * e)).rgb, lw) - dot(texture(tAlb, ruv - vec2(0.0, atex.y * e)).rgb, lw);
      float k = inner ? 1.2 : 2.6; N = normalize(N + vec3(-lx * k, -ly * k, 0.0)); }
    vec3 lit = amb * (0.85 + 0.3 * hgt); vec3 spec = vec3(0.0);
    for (int i = 0; i < 40; i++) { if (i >= nL) break;
      vec4 l = L[i]; vec2 d = l.xy - w; float dist = length(d); if (dist > l.z) continue;
      float att = 1.0 - dist / l.z; att *= att;
      if (i == shI.x || i == shI.y || i == shI.z || i == shI.w) { // 실시간 그림자: 빛 쪽으로 걸어가며 영웅·소품 실루엣에 막히는지
        vec2 dir = d / max(dist, 1.0); float reach = min(dist - 30.0, 150.0); float occ = 0.0;
        for (int k = 1; k <= 10; k++) { float t = float(k) / 10.0 * reach; if (t <= 0.0) break; vec2 ws = w + dir * t; vec2 sp = ws * vw.x + vw.yz; vec2 su = vec2(sp.x / scr.x, 1.0 - sp.y / scr.y);
          float a = texture(tO, su).a; occ = max(occ, smoothstep(0.35, 0.8, a) * (1.0 - float(k) * 0.055)); }
        att *= 1.0 - occ * 0.82;
      }
      vec3 Lv = normalize(vec3(d, l.z * 0.32 + 40.0));
      float df = max(dot(N, Lv), 0.0);
      lit += LC[i] * l.w * att * (0.22 + 0.88 * mix(clamp(df - Lv.z, -0.2, 0.2) * 0.8, df, nK));
      vec3 H = normalize(Lv + vec3(0.0, 0.0, 1.0));
      spec += LC[i] * l.w * att * pow(max(dot(N, H), 0.0), 28.0) * specK * (0.4 + hgt) * (0.15 + 0.85 * nK);
    }
    col = alb * lit + spec * alb * 1.6;
  }
  vec4 a = texture(tA, uv);
  vec3 la = vec3(ambA);
  for (int i = 0; i < 40; i++) { if (i >= nL) break; vec4 l = L[i]; vec2 d = l.xy - w; float dist = length(d); if (dist > l.z) continue; float att = 1.0 - dist / l.z; la += LC[i] * l.w * att * att * ${GLF("__chL", 0.6)}; }
  la = min(la, vec3(max(${GLF("__chCap", 1.4)}, ambA)));
  if (a.a > 0.05) { /* 12-06 종이인형 1단계(Claude·Gemini·ChatGPT 합의): 실루엣을 크게 흐린 큰 덩어리 굴곡으로 등불 쪽 몸 반은 밝게, 반대쪽은 어둡게. 광택 없음, 최대 15% */
    float rr = 0.022 * scr.y; vec2 sx = vec2(rr / scr.x, 0.0), sy = vec2(0.0, rr / scr.y);
    float gx = texture(tA, uv + sx).a + 0.5 * texture(tA, uv + sx * 0.5).a - texture(tA, uv - sx).a - 0.5 * texture(tA, uv - sx * 0.5).a;
    float gy = texture(tA, uv - sy).a + 0.5 * texture(tA, uv - sy * 0.5).a - texture(tA, uv + sy).a - 0.5 * texture(tA, uv + sy * 0.5).a;
    vec3 Nm = normalize(vec3(-gx * 0.9, -gy * 0.9, 1.0)); float shd = 0.0, shw = 0.0;
    for (int j = 0; j < 4; j++) { int i = j == 0 ? shI.x : j == 1 ? shI.y : j == 2 ? shI.z : shI.w; if (i < 0 || i >= nL) continue;
      vec4 l = L[i]; vec2 d = l.xy - w; float dist = length(d); if (dist > l.z * 1.3) continue; float at = (1.0 - dist / (l.z * 1.3)) * l.w; vec3 Lv = normalize(vec3(d, 120.0)); shd += (dot(Nm, Lv) - Lv.z) * at; shw += at; }
    if (shw > 0.001) la *= clamp(1.0 + ${GLF("__chSh", 0.45)} * shd / shw, ${GLF("__chShLo", 0.85)}, ${GLF("__chShHi", 1.15)}); }
  vec3 rim = vec3(0.0);
  if (a.a > 0.05) for (int j = 0; j < 4; j++) { int i = j == 0 ? shI.x : j == 1 ? shI.y : j == 2 ? shI.z : shI.w; if (i < 0 || i >= nL) continue;
    vec4 l = L[i]; vec2 d = l.xy - w; float dist = length(d); if (dist > l.z * 1.3) continue; float att = 1.0 - dist / (l.z * 1.3); vec2 dl = d / max(dist, 1.0);
    float a2 = texture(tA, uv + vec2(dl.x, -dl.y) * vec2(3.5 / scr.x, 3.5 / scr.y)).a; rim += LC[i] * l.w * att * clamp(a.a - a2, 0.0, 1.0) * 0.8; }
  if (inkK > 0.0) { /* 12-01 캐릭터 층(영웅·요괴·우두머리·펫·소품)을 수묵 바닥에 녹임: 붓처럼 굵기가 변하는 먹선 + 색 단계 줄이기(손칠 면) + 광택·테두리 빛 누르기 + 바닥 색 비침 + 한지 결 */
    float wv = 0.6 + 0.65 * (0.5 + 0.5 * sin(px.x * 0.043 + 2.0 * sin(px.y * 0.029))); /* 붓 굵기 변화 (12-05 폭 넓힘: 균일한 스티커 테두리 → 붓) */
    a *= mix(1.0, smoothstep(0.03, 0.22, a.a), inkK); /* 12-10 사용자 3차 "캐릭터 옆 라인 없애": 0.2~0.55 딱 자르기 → 아주 옅은 빛 찌꺼기만 지우고 가장자리는 그림 그대로 부드럽게. 예전 설명:  그림에 구워진 반투명 빛 테두리(3D 렌더 흔적)를 잘라냄 → 먹선이 몸에 바로 붙음 */
    float o2 = 0.0; float ipx = max(inkPx * wv * 0.8, 1.0); vec2 q = vec2(ipx / scr.x, ipx / scr.y); /* 12-06 최소 1픽셀(배율 1에서 반 픽셀 선 = 흐린 띠) */
    o2 = max(o2, SA(vec2(q.x, 0.0))); o2 = max(o2, SA(-vec2(q.x, 0.0))); o2 = max(o2, SA(vec2(0.0, q.y))); o2 = max(o2, SA(-vec2(0.0, q.y)));
    o2 = max(o2, SA(q * 0.7071)); o2 = max(o2, SA(-q * 0.7071)); o2 = max(o2, SA(vec2(q.x, -q.y) * 0.7071)); o2 = max(o2, SA(vec2(-q.x, q.y) * 0.7071));
    float edge = clamp(o2 - a.a, 0.0, 1.0);
    if (a.a > 0.01) { vec3 c0 = a.rgb / a.a; float lm = dot(c0, vec3(0.299, 0.587, 0.114));
      float lq = (floor(lm * 5.0) + smoothstep(0.35, 0.65, fract(lm * 5.0))) / 5.0; c0 *= mix(1.0, lq / max(lm, 0.02), 0.35 * inkK); /* 매끈한 3D 명암 → 5단계 손칠 (12-06 0.5→0.35: 만화식 명암 경계 부드럽게) */
      lm = dot(c0, vec3(0.299, 0.587, 0.114)); c0 = mix(c0, vec3(lm) * vec3(1.05, 1.0, 0.9), 0.2 * inkK); c0 = c0 / (1.0 + max(lm - 0.66, 0.0) * ${GLF("__hiK", 1.6)} * inkK); /* 채도·광택 누르기 (12-24 시험 손잡이 __hiK: 칼날이 고화질에서만 회녹색 덩어리) */
      float fl = max(dot(col, vec3(0.299, 0.587, 0.114)), 0.03); vec3 tint = clamp(col / fl, vec3(0.6), vec3(1.6)); c0 *= mix(vec3(1.0), tint, ${GLF("__chTint", 0.22)} * inkK); /* 바닥 색 비침(얼음 푸르게·대장간 붉게) */
      float gn = fract(sin(dot(floor(px * 0.5), vec2(12.9898, 78.233))) * 43758.5453); c0 *= 1.0 + (gn - 0.5) * 0.09 * inkK; /* 한지 결 */
      /* 12-10 사용자 "캐릭터 옆의 라인 없애봐, 왜 자꾸 붙여 놓냐": 가장자리 먹색 누르기 없앰. 다시 넣지 않기. 예전: */ /* 12-06 사용자 "스티커": PC 배율 1에서 그림 가장자리 반투명 픽셀이 등불빛을 받아 주황·베이지 띠 → 가장자리는 먹색으로 눌러 외곽선에 흡수 */
      a.rgb = c0 * a.a; }
    rim *= 1.0 - inkK; /* 금빛 테두리 빛(3D 느낌) 끔 — 12-06 0.15 남은 것도 띠로 보여 0 */
    edge = 0.0; } /* 12-10 사용자 3차 지적 "캐릭터 옆의 라인 없애봐 왜 그거에 집착을 해서 자꾸 붙여 놓냐": 캐릭터 둘레 먹 외곽선 완전히 없앰. 외곽선·테두리·후광을 다시 넣지 않기 */ /* 12-06 사용자 2차 "스티커": 0.55 연한 선이 밝은 바닥에서 베이지 띠(칼선)로 보임 → 가늘게(×0.8)·진하게 0.85 = 먹 선 */ /* 12-06 종이인형: 외곽선 #1B1411·0.72→0.55 */ /* 12-05 Gemini 인게임 검수 "굵고 검은 테두리 = 스티커": 검정 0.9 → 갈색 먹 0.72 */
  if (a.a > 0.01) { vec3 c1 = a.rgb / a.a; float l1 = dot(c1, vec3(0.299, 0.587, 0.114)); c1 = mix(c1, vec3(l1), 0.2 * (1.0 - inkK)) * ${GLF("__chDim", 0.88)}; a.rgb = c1 * a.a; } /* 12-06 종이인형: 캐릭터 층 명도 -12%, 먹 처리 꺼짐이면 채도 -20%도 여기서 */
  col = col * (1.0 - a.a) + a.rgb * la + rim * a.a;
  vec4 b = texture(tB, uv);
  { float bl = dot(b.rgb, vec3(0.299, 0.587, 0.114)); b.rgb = mix(vec3(bl) * vec3(1.1, 1.0, 0.84), b.rgb, 0.66); } /* 12-01 네온 효과(청록·보라)를 먹·금빛 쪽으로 채도 덜기 */
  col = col * (1.0 - b.a) + b.rgb;
  o = vec4(col, 1.0);
}`;
    const BRIGHT = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D t; uniform vec2 px; uniform float thr;
void main(){ vec3 c = vec3(0.0);
  c += texture(t, uv + px * vec2(-1.0, -1.0)).rgb; c += texture(t, uv + px * vec2(1.0, -1.0)).rgb; c += texture(t, uv + px * vec2(-1.0, 1.0)).rgb; c += texture(t, uv + px * vec2(1.0, 1.0)).rgb; c *= 0.25;
  float l = max(max(c.r, c.g), c.b); float k = smoothstep(thr, thr + 0.35, l); o = vec4(c * k, 1.0); }`;
    const BLUR = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D t; uniform vec2 dir;
void main(){ vec3 c = texture(t, uv).rgb * 0.2270270;
  c += texture(t, uv + dir * 1.3846154).rgb * 0.3162162; c += texture(t, uv - dir * 1.3846154).rgb * 0.3162162;
  c += texture(t, uv + dir * 3.2307692).rgb * 0.0702703; c += texture(t, uv - dir * 3.2307692).rgb * 0.0702703; o = vec4(c, 1.0); }`;
    const FINAL = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D tS, tB1, tB2; uniform float bloom, time, vig, grain; uniform vec3 tintS, tintH; uniform vec2 scr; uniform vec4 WV[4]; uniform int nW; uniform float lowHp;
vec3 roll(vec3 c){ float m = max(max(c.r, c.g), c.b); if (m <= 0.78) return c; float k = m - 0.78; vec3 h = c * ((0.78 + k / (1.0 + k * 1.6)) / m); vec3 k3 = max(c - 0.78, 0.0); return mix(min(c, 0.78) + k3 / (1.0 + k3 * 1.6), h, 0.7); } /* 12-03 기술 빛이 겹치면 하얗게 날아가 캐릭터가 안 보임 → 가장 밝은 채널 기준으로 함께 눌러 색 유지(70%) */
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec2 off = vec2(0.0); float ab = 0.0; vec2 pp = vec2(uv.x * scr.x, (1.0 - uv.y) * scr.y);
  for (int i = 0; i < 4; i++) { if (i >= nW) break; vec4 v = WV[i]; vec2 d = pp - v.xy; float dist = length(d); float wdt = v.z * 0.14 + 10.0; float band = exp(-pow((dist - v.z) / wdt, 2.0)); vec2 n = d / max(dist, 1.0); off += n * band * v.w; ab += band * v.w; }
  vec2 u2 = uv - vec2(off.x, -off.y) / scr; vec2 ca = vec2(0.0); /* 12-02 Gemini 8차 \"무지개 소용돌이\": 충격파 색 갈라짐(RGB) 제거, 일그러짐만 */
  vec3 sh4 = (texture(tS, u2 + vec2(1.0 / scr.x, 0.0)).rgb + texture(tS, u2 - vec2(1.0 / scr.x, 0.0)).rgb + texture(tS, u2 + vec2(0.0, 1.0 / scr.y)).rgb + texture(tS, u2 - vec2(0.0, 1.0 / scr.y)).rgb) * 0.25; /* 12-01 선명 처리 */
  vec3 c = vec3(texture(tS, u2 + ca).r, texture(tS, u2).g, texture(tS, u2 - ca).b) + (texture(tS, u2).rgb - sh4) * 0.5 + /* 12-03 선명 0.35→0.5 */  (texture(tB1, u2).rgb * 0.75 + texture(tB2, u2).rgb * 0.55) * bloom;
  c += vec3(1.0, 0.85, 0.6) * min(ab, 20.0) * 0.004;
  c = roll(c);
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(c, c * tintS, (1.0 - smoothstep(0.0, 0.45, l)) * 0.35);
  c = mix(c, c * tintH, smoothstep(0.45, 1.0, l) * 0.25);
  c = mix(vec3(l), c, 1.08);
  c = (c - 0.5) * 1.04 + 0.5;
  c += (1.0 - c) * 0.025; /* 12-03 어두운 곳 살짝 올림(폰 야외 가독성) */
  vec2 q = uv - 0.5; q.x *= scr.x / scr.y; float v = 1.0 - smoothstep(0.42, 1.05, length(q)) * vig; c *= v;
  c = mix(c, vec3(0.55, 0.02, 0.02), smoothstep(0.38, 1.0, length(q)) * lowHp);
  c += (hash(uv * scr + fract(time) * 91.7) - 0.5) * grain;
  o = vec4(clamp(c, 0.0, 1.0), 1.0); }`;
    const mk = (fs) => {
      const pr = gl.createProgram();
      for (const [t, s] of [[gl.VERTEX_SHADER, V], [gl.FRAGMENT_SHADER, fs]]) { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh)); gl.attachShader(pr, sh); }
      gl.bindAttribLocation(pr, 0, "p"); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
      const u = {}; const n = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) { const inf = gl.getActiveUniform(pr, i), nm = inf.name.replace(/\[0\]$/, ""); u[nm] = gl.getUniformLocation(pr, inf.name); }
      return { pr, u };
    };
    GLR.prog = { scene: mk(SCENE), bright: mk(BRIGHT), blur: mk(BLUR), final: mk(FINAL) };
    const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    for (const k of ["alb", "nrm", "a", "b", "occ"]) GLR.tex[k] = glTex(gl);
    c.addEventListener("webglcontextlost", (e) => { e.preventDefault(); try { if (typeof track === "function") track("gl_lost", { dm: navigator.deviceMemory || 0, t: G ? Math.round(G.time) : 0, floor: G ? G.floor : 0 }); } catch (er) { } GLR.ok = false; c.style.display = "none"; cv.style.opacity = ""; });
    GLR.ok = true;
  } catch (e) { console.warn("고급 그래픽 끔:", e && e.message); GLR.ok = false; if (GLR.cv) GLR.cv.remove(); }
}
function glTex(gl) {
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0])); return t;
}
function glFbo(name, w, h) {
  const gl = GLR.gl; let f = GLR.fb[name]; if (f && f.w === w && f.h === h) return f;
  if (f) { gl.deleteFramebuffer(f.fb); gl.deleteTexture(f.t); }
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  if (GLR.half) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE && GLR.half) { GLR.half = false; gl.deleteFramebuffer(fb); gl.deleteTexture(t); delete GLR.fb[name]; return glFbo(name, w, h); }
  return (GLR.fb[name] = { fb, t, w, h });
}
// 2D 층 캔버스를 화면 크기에 맞추고 비움
function glLayers() {
  const W = cv.width, H = cv.height;
  for (const g of [GLR.a, GLR.b]) { if (g.canvas.width !== W || g.canvas.height !== H) { g.canvas.width = W; g.canvas.height = H; } g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.imageSmoothingQuality = SMOOTH_Q; } /* 12-01 고급 축소 */
  if (GLR.cv.width !== W || GLR.cv.height !== H) { GLR.cv.width = W; GLR.cv.height = H; }
  const o = GLR.o, ow = Math.max(1, W >> 2), oh = Math.max(1, H >> 2); if (o.canvas.width !== ow || o.canvas.height !== oh) { o.canvas.width = ow; o.canvas.height = oh; } o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, ow, oh);
}
// 그림자를 만드는 가림 그림: 같은 변환의 1/4 크기로 실루엣만
function occDraw(g, img, cel, x, y, w, h) { const m = g.getTransform(), o = GLR.o; o.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); o.globalAlpha = 1; drawCell(o, img, cel, x, y, w, h); }
// flip: 2D 캔버스(위가 0)를 GL(아래가 0) 화면 좌표에 맞춤. 방 그림은 세계 좌표로 직접 읽어서 뒤집지 않음.
function glUp(t, src, premul, flip) {
  const gl = GLR.gl; gl.bindTexture(gl.TEXTURE_2D, t);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premul); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, flip);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, premul ? gl.BROWSER_DEFAULT_WEBGL : gl.NONE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
}
const _hx = {};
function hexRGB(c) {
  if (_hx[c]) return _hx[c]; let v = [1, 0.85, 0.6];
  if (typeof c === "string" && c[0] === "#") { const s = c.length === 4 ? c.slice(1).split("").map((x) => x + x).join("") : c.slice(1, 7), n = parseInt(s, 16); if (Number.isFinite(n)) v = [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; }
  return (_hx[c] = v);
}
// 이 장면의 빛 목록 (예전 2D 어둠 구멍과 같은 곳 + 색)
function glLights(r) {
  const th0 = r.th || FLOORS[0], th = G.midnight ? Object.assign({}, th0, { light: "#7f9fff" }) : th0, p = G.p, out = [];
  const add = (x, y, R, I, col, sh) => { if (out.length < 40 && Number.isFinite(x) && Number.isFinite(y) && R > 0 && I > 0.01) out.push([x, y, R, I, col, sh || 0]); };
  const warm = [1, 0.78, 0.52], tl = hexRGB(th.light);
  add(p.x, p.y - 30, 560 * HERO_LIT.r * (1 + (p.light || 0)) * (curseOn("dark") ? 0.72 : 1) + Math.sin(G.time * 7) * 6, 0.82 * HERO_LIT.i, warm);
  for (const h of G.units) if (h.kind === "hero" && h !== p && h.alive) add(h.x, h.y - 30, h.team === 0 ? 420 : 330, 0.75, h.team === 0 ? warm : [1, 0.45, 0.4]);
  if (window.__mat) { const MC = { f3: [0.72, 0.58, 0.43], f4: [0.63, 0.65, 0.54], f5: [0.62, 0.64, 0.7] }[th0.look || th0.room]; if (MC) add((view.x0 + view.x1) / 2, (view.y0 + view.y1) / 2 + 20, window.__matR || 720, window.__mat, MC); } /* 12-24 시험 손잡이: 어두운 층 싸움터 바닥만 넓게 밝힘(GPT 읽힘 처방 1, 외곽선·후광 아님) */
  for (const l of r.lamps || []) { const fl = 0.85 + Math.sin(G.time * 6 + l.ph) * 0.1 + Math.sin(G.time * 13 + l.ph * 2) * 0.05; const _lw = window.__lampGL || (th0.bgRoom === "h1" ? [0.8, "#e6d8bd"] : null); add(l.x, l.y + 40, 300, 0.95 * fl * (_lw ? _lw[0] : 1), _lw && _lw[1] ? hexRGB(_lw[1]) : tl, 1); } /* 12-18 Fable 35차 5번 "1장 집 옆 벽 띠 노란 기운"(채도 0.50): 원인은 벽 무늬가 아니라 옆 벽 등불 4개의 GL 빛 색 — 1장 집만 한지색·0.8 → 띠 채도 0.497→0.375·밝기 0.435(목표 0.40 이하·0.42~0.47), 바닥 변화 0. 시험 window.__lampGL=[세기,색] */
  for (const u of G.units) if (u.alive && u.kind === "boss") add(u.x, u.y - 30, 300, 0.6, u.ph2 ? [1, 0.3, 0.25] : [0.85, 0.8, 0.72]); // 12-03 4차: 우두머리 빛 보라 → 한지빛
  for (const h of r.haz) if (h.kind === "lava" || h.kind === "soul") add(h.x, h.y, h.rx * 2.2, 0.8, h.kind === "lava" ? [1, 0.45, 0.15] : [0.55, 0.68, 0.88], 1); /* 12-15 용암 빛 낮춤 시험 → 블라인드 두 번 옛 것 승 → 그대로 */ // 12-03 4차: 저승 함정 빛 보라 → 청회
  const nFix = out.length;
  for (const f of G.fx) if ((f.k === "ring" || f.k === "boltDown" || f.k === "beam" || f.k === "sig") && !fxInk(f)) add(f.x, f.y, (f.r || 200) * 1.3, 1.1 * (1 - f.t / f.max), hexRGB(f.col || "#fff0c0"));
  const inkU = (u) => window.__inkLit !== 0 && !!u && u.kind === "hero" && FX_INK.has("cvfx_" + u.id + "_hit"), HJ = [0.84, 0.78, 0.67]; /* 12-15 제13차 3순위: 먹 영웅의 베기·기운·장판이 고화질 GL 에서 흰 빛 원판을 바닥에 떨어뜨림(백창진 발밑 흰 웅덩이) → 한지빛·약하게. 시험 끄기 window.__inkLit=0 */
  for (const f of G.fx) if ((f.k === "slash" || f.k === "aura") && f.max && f.t < f.max && f.col && f.col[0] === "#") { const ik = window.__inkLit !== 0 && (f.ink || (f.cid && FX_INK.has("cvfx_" + f.cid + "_hit")) || inkU(f.u)); add(f.x, f.y, Math.max(110, (f.r || 80) * (ik ? 1.1 : 1.4)), (ik ? 0.2 : 0.6) * (1 - f.t / f.max), ik ? HJ : hexRGB(calmCol(f.col))); } /* 12-11 ③ Gemini: 베기·기운 효과도 바닥에 빛 떨어짐 */
  { const dl = G.fx.filter((f) => f.k === "death" && !f.u && f.t < 0.35), dk = Math.min(1, 1.4 / Math.max(1, dl.length)); for (const f of dl) add(f.x, f.y - 20, (f.r || 30) * 6 + 90, 0.9 * dk * (1 - f.t / 0.35), [1, 0.9, 0.78]); } /* 12-19 한꺼번에 여럿 쓰러지면 빛이 쌓여 바닥이 하얗게 날아감 → 합계 1.4개분까지 */ // 쓰러질 때 순간 빛 (12-03 3차 연보라 → 한지빛)
  for (const t of G.tele) if (t.shape === "circle") { if (t.friendly && t.src && FX_INK.has("cvfx_" + t.src.id + "_hit")) add(t.x, t.y, t.r * 1.1, 0.18, [0.84, 0.78, 0.67]); else add(t.x, t.y, t.r * 1.15, 0.45, [1, 0.35, 0.3]); } /* 12-12 테스트부 3차: 먹 영웅 내리치기 예고 안쪽 분홍 빛 = 이 GL 빛 → 한지빛·약하게 */
  for (const z of G.zones) { if (inkU(z.src)) add(z.x, z.y, (z.r || 120) * 1.1, 0.16, HJ); else add(z.x, z.y, (z.r || 120) * 1.3, 0.45, hexRGB(z.col || "#ff9a6a")); }
  { let np = 0; for (const pr of G.projs) { if (++np > 10) break; add(pr.x, pr.y, pr.team === 0 ? 130 : 95, pr.team === 0 ? 0.28 : 0.18, hexRGB(calmCol(pr.col || "#ffd8a0"))); /* 12-20 적 화살 붉은 빛 번짐 -57%(Gemini) */ } } // 12-03 4차: 화살 여러 발 빛이 쌓여 하얗게 → 10개까지·약하게
  for (const d of G.drops) if (d.type !== "gold") add(d.x, d.y, 140, d.type === "chest" && window.__chestSh !== 0 ? 0.12 : 0.5, d.type === "stairs" ? [0.5, 0.75, 1] : [1, 0.85, 0.5]);
  /* 12-19 순간 빛(고리·쓰러짐·베기·장판)이 한자리에 쌓이면 바닥이 하얗게 날아가 먹 그림이 사라짐 → 겹친 합계 0.9 까지 */
  if (window.__litCap !== 0) { const ov = (o, l) => Math.hypot(o[0] - l[0], o[1] - l[1]) < (o[2] + l[2]) * 0.4, fix = out.slice(1, nFix).filter((l) => !l[5]), T = out.slice(nFix).filter((l) => !l[5]), k = T.map((l) => { const s0 = fix.reduce((a, o) => a + (ov(o, l) ? o[3] : 0), 0), s1 = T.reduce((a, o) => a + (ov(o, l) ? o[3] : 0), 0); return Math.min(1, Math.max(0.35, 0.9 - s0) / s1); }); T.forEach((l, i) => { l[3] *= k[i]; }); } /* Fable: 우두머리·영웅 고정 빛은 그대로, 순간 빛만 남은 몫으로 */
  return out;
}
// 12-01 그림자 색을 푸른 영화 톤 → 따뜻한 먹빛으로 (메인·이야기 화면 수묵과 같은 색), 층 구분은 살짝만
const GL_GRADE = Object.fromEntries(Object.entries(FLOOR_LOOK).map(([k, v]) => [k, v.grade])); /* 12-08 FLOOR_LOOK 에서 */ /* 12-03 3차: 저승 층 분홍·보라 → 차가운 청회 먹빛(보라 금지) */
const _LA = new Float32Array(160), _LC = new Float32Array(120);
function glRender(r, shx, shy) {
  const gl = GLR.gl, W = cv.width, H = cv.height, P = GLR.prog;
  // 방 그림·노멀맵 (방이 바뀌거나 다시 그려졌을 때만 올림)
  if (GLR.roomKey !== r.cache) { glUp(GLR.tex.alb, r.cache, false, false); GLR.roomKey = r.cache; }
  const th = r.th || FLOORS[0], nk = "room_" + (th.bgRoom || th.room) + "_" + r.bg + "_n", nim = IMG[nk];
  if (GLR.nKey !== nk || (!GLR.hasN && imgDone(nim))) { GLR.hasN = imgDone(nim); if (GLR.hasN) glUp(GLR.tex.nrm, tiltImg(nim, nk), false, false); GLR.nKey = nk; }
  glUp(GLR.tex.a, GLR.a.canvas, true, true); glUp(GLR.tex.b, GLR.b.canvas, true, true); glUp(GLR.tex.occ, GLR.o.canvas, true, true);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  const S = glFbo("scene", W, H), w2 = Math.max(1, W >> 2), h2 = Math.max(1, H >> 2), w3 = Math.max(1, W >> 3), h3 = Math.max(1, H >> 3);
  const B1 = glFbo("b1", w2, h2), B1t = glFbo("b1t", w2, h2), B2 = glFbo("b2", w3, h3), B2t = glFbo("b2t", w3, h3);
  const bindT = (u, unit, t) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u, unit); };
  const draw = (f, w, h) => { gl.bindFramebuffer(gl.FRAMEBUFFER, f ? f.fb : null); gl.viewport(0, 0, w, h); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  // ① 장면 (바닥 조명 + 캐릭터 층 + 효과 층)
  const sc = P.scene; gl.useProgram(sc.pr);
  bindT(sc.u.tAlb, 0, GLR.tex.alb); bindT(sc.u.tNrm, 1, GLR.tex.nrm); bindT(sc.u.tA, 2, GLR.tex.a); bindT(sc.u.tB, 3, GLR.tex.b); bindT(sc.u.tO, 4, GLR.tex.occ);
  gl.uniform1i(sc.u.hasN, GLR.hasN ? 1 : 0); gl.uniform1f(sc.u.nK, window.__nK != null ? window.__nK : (ROOM_LIT[th.bgRoom] || ROOM_LIT._)[0]); gl.uniform2f(sc.u.scr, W, H); gl.uniform3f(sc.u.vw, view.s, view.ox + shx * view.s, view.oy + shy * view.s);
  gl.uniform2f(sc.u.room, RW, RH); gl.uniform2f(sc.u.atex, 1 / r.cache.width, 1 / r.cache.height); gl.uniform4f(sc.u.bnd, BL - 4, BT - 4, BR + 4, BB + 4);
  const Ls = glLights(r); _LA.fill(0); _LC.fill(0);
  Ls.forEach((l, i) => { _LA[i * 4] = l[0]; _LA[i * 4 + 1] = l[1]; _LA[i * 4 + 2] = l[2]; _LA[i * 4 + 3] = l[3]; _LC[i * 3] = l[4][0]; _LC[i * 3 + 1] = l[4][1]; _LC[i * 3 + 2] = l[4][2]; });
  { const cx = (view.x0 + view.x1) / 2, cy = (view.y0 + view.y1) / 2, cand = Ls.map((l, i) => [i, l]).filter(([, l]) => l[5]).sort((a, b) => Math.hypot(a[1][0] - cx, a[1][1] - cy) - Math.hypot(b[1][0] - cx, b[1][1] - cy)).slice(0, 4).map(([i]) => i);
    while (cand.length < 4) cand.push(-1); gl.uniform4i(sc.u.shI, cand[0], cand[1], cand[2], cand[3]); } // 화면 가운데에 가까운 등불 4개만 그림자
  gl.uniform4fv(sc.u.L, _LA); gl.uniform3fv(sc.u.LC, _LC); gl.uniform1i(sc.u.nL, Ls.length);
  const LKg = lookOf(th.look || th.room), rAmb = window.__rAmb || (ROOM_LIT[th.bgRoom] || ROOM_LIT._)[1], dark = rAmb * (G.mode === "duel" ? 0.7 : curseOn("dark") ? 0.36 : roomLocked() ? LKg.ambGL[1] : LKg.ambGL[0]), /* 12-02 Gemini 4차: 화면이 너무 어두워 적·바닥 구분이 안 됨 */ tl = hexRGB(th.light);
  gl.uniform3f(sc.u.amb, dark * (0.8 + tl[0] * 0.2), dark * (0.8 + tl[1] * 0.2), dark * (0.85 + tl[2] * 0.25));
  gl.uniform1f(sc.u.ambA, curseOn("dark") ? 0.6 : window.__ambA || LKg.ambA || 0.92); /* 12-10 POC: 어두운 캐릭터가 바닥에 묻힘 → 캐릭터 기본 빛 0.8→0.92(바닥 그대로), GPT·Gemini 알아보기 6→8·9 어울림 8 (amb1) */ gl.uniform1f(sc.u.specK, SAVE && SAVE.settings.inkLine === false ? 0.55 : 0.32); gl.uniform1f(sc.u.inkK, SAVE && SAVE.settings.inkLine === false ? 0 : 1); gl.uniform1f(sc.u.inkPx, 1.0 * (view.dpr || 1)); /* 12-05 1.7→1.45, 12-06 종이인형 1.45→1.0 */
  draw(S, W, H);
  // ② 블룸 (1/4·1/8 해상도 가우스)
  const br = P.bright; gl.useProgram(br.pr); bindT(br.u.t, 0, S.t); gl.uniform2f(br.u.px, 1 / W, 1 / H); gl.uniform1f(br.u.thr, SAVE && SAVE.settings.inkLine === false ? 0.9 : 1.05); /* 12-01 빛 번짐 줄여 그림처럼 */ draw(B1, w2, h2);
  const bl = P.blur; gl.useProgram(bl.pr);
  bindT(bl.u.t, 0, B1.t); gl.uniform2f(bl.u.dir, 1 / w2, 0); draw(B1t, w2, h2);
  bindT(bl.u.t, 0, B1t.t); gl.uniform2f(bl.u.dir, 0, 1 / h2); draw(B1, w2, h2);
  bindT(bl.u.t, 0, B1.t); gl.uniform2f(bl.u.dir, 1 / w3, 0); draw(B2t, w3, h3);
  bindT(bl.u.t, 0, B2t.t); gl.uniform2f(bl.u.dir, 0, 1 / h3); draw(B2, w3, h3);
  bindT(bl.u.t, 0, B2.t); gl.uniform2f(bl.u.dir, 2 / w3, 0); draw(B2t, w3, h3);
  bindT(bl.u.t, 0, B2t.t); gl.uniform2f(bl.u.dir, 0, 2 / h3); draw(B2, w3, h3);
  // ③ 마무리 (하이라이트 롤오프·층별 색 보정·비네트·그레인)
  const fi = P.final; gl.useProgram(fi.pr); bindT(fi.u.tS, 0, S.t); bindT(fi.u.tB1, 1, B1.t); bindT(fi.u.tB2, 2, B2.t);
  gl.uniform1f(fi.u.bloom, SAVE && SAVE.settings.inkLine === false ? 0.5 : 0.13); /* 12-20 해골 궁수 흐릿 지적·Gemini 처방: 빛 번짐 -50% */ /* 12-03 흐릿함: 빛 번짐 0.42→0.26 */ gl.uniform1f(fi.u.time, G.time || 0); gl.uniform1f(fi.u.vig, lookOf(th.look || th.room).vig != null ? lookOf(th.look || th.room).vig : 0.45); /* 12-03 Gemini: 너무 어두움 → 가장자리 0.55→0.45 */ gl.uniform1f(fi.u.grain, 0.022); gl.uniform2f(fi.u.scr, W, H);
  const grade = GL_GRADE[th.look || th.room] || [[0.98, 0.93, 0.85], [1.05, 1.0, 0.9]];
  { const p = G.p, f = p && p.alive ? p.hp / p.maxHp : 1; gl.uniform1f(fi.u.lowHp, f < 0.3 ? (0.3 - f) / 0.3 * 0.55 * (0.65 + 0.35 * Math.sin((G.time || 0) * 7)) + 0.12 : 0); }
  gl.uniform3fv(fi.u.tintS, grade[0]); gl.uniform3fv(fi.u.tintH, grade[1]);
  { const WVa = new Float32Array(16); let n = 0; // 큰 기술·우두머리 내려찍기 → 화면이 일렁이는 충격파
    for (const f of G.fx) { if (n >= 4) break; if (!(f.k === "ring" || f.k === "boltDown" || f.k === "sig") || (f.r || 0) < 140 || !f.max) continue; const k = clamp(f.t / f.max, 0, 1);
      const sx2 = f.x * view.s + view.ox + shx * view.s, sy2 = f.y * view.s + view.oy + shy * view.s, R = (f.r || 200) * (0.25 + 0.95 * k) * view.s;
      WVa.set([sx2, sy2, R, (1 - k) * (fxInk(f) ? 1 : 12) * (SAVE && SAVE.settings.shake === false ? 0.4 : 1) * view.dpr], n * 4); n++; }
    gl.uniform4fv(fi.u.WV, WVa); gl.uniform1i(fi.u.nW, n); }
  draw(null, W, H);
}

// 11-18 괴이한 방: 떠도는 혼불(도깨비불) — 위아래로 일렁이고 둘레에 작은 불씨가 돈다. 효과 층에 그려 블룸으로 빛남
function drawEvt(g, d) {
  const E = (typeof EVENTS !== "undefined" && EVENTS[d.k]) || { ic: "❔", name: "괴이한 기운" }, t = G.time, y = d.y - 66 + Math.sin(t * 2.2) * 8;
  if (d.used) { /* 12-06 사용자 "맵과 이질감": 다 쓴 물건이 25% 반투명 유령 석등 + 깨진 글씨로 남음 → 불 꺼진 석등(불투명·어둡게)만, 빛·글씨 없음 */
    g.save(); g.fillStyle = "rgba(0,0,0,0.4)"; g.beginPath(); g.ellipse(d.x, d.y + 10, 46, 12, 0, 0, 7); g.fill();
    const li0 = IMG.obj_evt; if (li0 && li0.naturalWidth) { const h = 130, w = h * li0.naturalWidth / li0.naturalHeight; g.filter = "saturate(0.4) brightness(0.55)"; g.drawImage(li0, d.x - w / 2, d.y + 12 - h, w, h); g.filter = "none"; }
    g.restore(); return; }
  g.save(); g.globalCompositeOperation = "lighter";
  const R = 58 + Math.sin(t * 3.1) * 6, gr = g.createRadialGradient(d.x, y, 2, d.x, y, R);
  gr.addColorStop(0, "rgba(220,240,255,0.95)"); gr.addColorStop(0.25, "rgba(120,170,255,0.75)"); gr.addColorStop(0.6, "rgba(180,100,133,0.28)"); gr.addColorStop(1, "rgba(128,63,90,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(d.x, y, R, 0, 7); g.fill();
  for (let i = 0; i < 7; i++) { const q = t * 1.4 + i * 0.9, rx = d.x + Math.cos(q) * 62, ry = y + Math.sin(q) * 22 - 6; const s = 5 + Math.sin(t * 5 + i) * 2;
    const g2 = g.createRadialGradient(rx, ry, 0, rx, ry, s * 3); g2.addColorStop(0, "rgba(190,220,255,0.9)"); g2.addColorStop(1, "rgba(204,141,167,0)"); g.fillStyle = g2; g.beginPath(); g.arc(rx, ry, s * 3, 0, 7); g.fill(); }
  g.globalCompositeOperation = "source-over"; g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(d.x, d.y + 10, 46, 12, 0, 0, 7); g.fill();
  const li = IMG.obj_evt; if (li && li.naturalWidth) { const h = 130, w = h * li.naturalWidth / li.naturalHeight; g.drawImage(li, d.x - w / 2, d.y + 12 - h, w, h); } else { g.font = "42px serif"; g.textAlign = "center"; g.fillText(E.ic, d.x, y + 14); }
  g.textAlign = "center"; g.font = '400 19px "Do Hyeon"'; g.lineWidth = 4; g.lineJoin = "round"; g.strokeStyle = "#000"; const tx = d.used ? E.name : E.name + " · 다가가기"; g.strokeText(tx, d.x, d.y + 44); g.fillStyle = d.used ? "#b2a5aa" : "#eed9e2"; g.fillText(tx, d.x, d.y + 44);
  g.restore();
}

// 11-18 상점 진열 (다시 진열 때도 씀)
function shopBuy(u, d) {
  u.gold -= d.price; d.sold = true; sfx("coin");
  if (d.what === "herb") healUnit(u, u.maxHp * 0.4);
  else if (d.what === "item" && d.k === "coin") { if (u.remote) NET.reward({ coin: 1 }); else gainCoin(1, "원정 상점"); }
  else if (d.what === "item") { u.baseMods.push(SHOP_ITEMS[d.k].m); (u.shopItems = u.shopItems || []).push(d.k); recalc(u); addText(u.x, u.y - 100, SHOP_ITEMS[d.k].name + "!", "#ffe08a", 22); }
  else if (d.what === "act") { G.drops.push({ type: "act", k: d.k, x: u.x, y: u.y + 90 }); }
  else { takeBoon(u, d.k); addText(u.x, u.y - 100, BOONS[d.k].name + "!", "#e2bdcc", 22); }
  saveGame();
}
// 11-19 보부상: 혼자 할 땐 바닥에 물건을 깔지 않고, 보부상에게 다가가면 상점 창이 열림 (위 문으로 들어오다 다시 진열 종을 밟던 문제)
const shopNpc = () => !(G.opt && G.opt.multi);
function makeStock() { const out = []; stockShop(out); return out; }
function drawMerchant(g, d) {
  const im = IMG.npc_bobusang, t = G.time, near = G.p && Math.hypot(G.p.x - d.x, G.p.y - d.y) < 170;
  g.save(); g.fillStyle = "rgba(0,0,0,0.42)"; g.beginPath(); g.ellipse(d.x, d.y + 8, 62, 16, 0, 0, 7); g.fill();
  const gr = g.createRadialGradient(d.x, d.y - 70, 4, d.x, d.y - 70, 150); gr.addColorStop(0, "rgba(255,210,130,0.22)"); gr.addColorStop(1, "rgba(255,180,90,0)"); g.fillStyle = gr; g.beginPath(); g.arc(d.x, d.y - 70, 150, 0, 7); g.fill();
  if (im && im.complete && im.naturalWidth) { const h = 190, w = h * im.naturalWidth / im.naturalHeight, by = Math.sin(t * 2) * 2; g.drawImage(im, d.x - w / 2, d.y - h + 10 + by, w, h); }
  // 그림이 아직 없으면 빛만 (이모지 금지)
  g.font = '400 20px "Do Hyeon"'; g.textAlign = "center"; g.lineWidth = 4; g.strokeStyle = "#000"; const tx = near ? "보부상 · 다가가면 상점" : "보부상";
  g.strokeText(tx, d.x, d.y + 36); g.fillStyle = "#ffe08a"; g.fillText(tx, d.x, d.y + 36);
  g.restore();
}
/* 12-04 Gemini 66차: 보부상 물건 중 지금 가장 급한 하나에 '지금 추천' — 체력 절반 아래면 약초, 품속이 비면 품속 물건, 아니면 살 수 있는 강화 */
function shopRec() { if (!G || !G.p) return null; const gold = G.p.gold || 0, L = G.drops.filter((d) => d.type === "shop" && !d.sold && d.price <= gold); if (!L.length) return null; const f = (w) => L.find((d) => d.what === w); return (G.p.hp < G.p.maxHp * 0.5 && f("herb")) || (!G.p.active && f("act")) || f("boon") || null; }
function shopPm() { return (1 + (G.mode === "endless" ? G.endlessN / 12 : G.floor - 1) * 0.45) * ((typeof dailyRule === "function" && dailyRule("shop")) || 1); }
function stockShop(out) {
  const pm = shopPm();
  const stat = ["speed", "power", "armor", "eye", "wind"].sort(() => Math.random() - 0.5).slice(0, 2);
  const bk = rollBoons(1, G.p.lvl)[0];
  const list = [{ what: "herb" }, { what: "item", k: stat[0] }, { what: "item", k: stat[1] }, ...(bk ? [{ what: "boon", k: bk, price: 140 }] : []), { what: "act", k: rollActive(), price: 120 }, Math.random() < 0.35 ? { what: "item", k: "coin" } : { what: "herb" }];
  list.forEach((it, i) => { const x = RW / 2 + ((i % 3) - 1) * 260, y = RH / 2 - 60 + Math.floor(i / 3) * 210;
    const base = it.price || (it.what === "herb" ? SHOP_ITEMS.herb.price : SHOP_ITEMS[it.k].price);
    (out || G.drops).push(Object.assign({ type: "shop", price: Math.round(base * (it.k === "coin" ? 1 : pm)), x, y }, it)); });
}
function drawForge(g, d) {
  const im = IMG.obj_forge, M = ASSETS.meta && ASSETS.meta.obj_forge;
  if (im && im.naturalWidth) { const H = 210, sc = M ? H * M.s : H / im.naturalHeight; g.save(); if (d.used) g.filter = "grayscale(0.7) brightness(0.65)"; itemShadow(g, "obj_forge", d.x - (M ? M.fx * sc : im.naturalWidth * sc / 2), d.y + 40 - (M ? M.fy * sc : im.naturalHeight * sc), im.naturalWidth * sc, im.naturalHeight * sc); g.drawImage(itemTone(im, "obj_forge"), d.x - (M ? M.fx * sc : im.naturalWidth * sc / 2), d.y + 40 - (M ? M.fy * sc : im.naturalHeight * sc), im.naturalWidth * sc, im.naturalHeight * sc); g.restore(); }
  g.save(); g.font = '400 18px "Do Hyeon"'; g.textAlign = "center"; g.lineWidth = 4; g.strokeStyle = "#000"; const tx = d.used ? "불이 꺼진 대장간" : `떠돌이 대장간 · 엽전 ${d.price}`; if (!(d._tipSeen && performance.now() - d._tipSeen < 250)) itemLabel(g, tx, d.x, d.y + 70, d.used ? "#a8a49c" : (G.p && G.p.gold || 0) >= d.price ? "#ffe08a" : "#c9b9a4"); g.restore();
}
// 11-21 보호막: 가는 선 → 발밑 부적 결계(천천히 도는 고리, 밝은 글씨만 빛나게) + 몸 둘레 옅은 빛막. 보호막이 많을수록 진하게
function drawWard(g, u) {
  if (u.kind === "hero") return; /* 12-25 C1(GPT·Gemini): 보호막 거품이 영웅 몸을 누렇게 덮음 → 발밑 문양(drawWardRing)만 */
  const k = Math.min(1, u.shield / Math.max(1, u.maxHp * 0.35)), t = G.time, pul = 0.75 + Math.sin(t * 3) * 0.12, im = IMG.fx_ward;
  g.save();
  const bub = g.createRadialGradient(u.x, u.y - 40, 10, u.x, u.y - 40, 58); bub.addColorStop(0, "rgba(240,214,150,0)"); bub.addColorStop(0.75, `rgba(232,196,120,${0.10 + 0.12 * k})`); bub.addColorStop(1, "rgba(232,196,120,0)"); /* 12-09 세 AI 효과 검수: 하늘색 보호막 = 시안 네온 → 한지·금빛 */
  g.fillStyle = bub; g.beginPath(); g.arc(u.x, u.y - 40, 58, 0, 7); g.fill();
  g.restore();
}
// 11-27 발밑 결계 고리 — 캐릭터를 그리기 전에 그려 발 아래 깔림 (서 있을 때 고리가 몸 위에 얹혀 보이던 것)
function drawWardRing(g, u) {
  const k = Math.min(1, u.shield / Math.max(1, u.maxHp * 0.35)), t = G.time, pul = 0.75 + Math.sin(t * 3) * 0.12, im = IMG.fx_ward;
  g.save(); g.translate(u.x, u.y + u.r * 0.6); g.scale(1, 0.42);
  if (im && (im.naturalWidth || im.width)) { g.rotate(t * 0.6); g.globalCompositeOperation = "lighter"; g.globalAlpha = u.kind === "hero" ? 0.35 : (0.4 + 0.4 * k) * pul; const R = 66; g.drawImage(tintAny(im, "fx_ward", "sepia(1) saturate(1.6) brightness(0.95)"), -R, -R, R * 2, R * 2); } /* 12-09 세 AI: 푸르게 보이던 보호막 고리 → 금빛 */
  else { g.strokeStyle = `rgba(232,196,120,${0.3 + 0.3 * k})`; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 54, 0, 7); g.stroke(); }
  g.restore();
}
function drawShopRe(g, d) {
  const t = G.time, y = d.y - 30 + Math.sin(t * 3) * 3; if (G.p && Math.hypot(G.p.x - d.x, G.p.y - d.y) > 100) d.away = true; // 한 번 쓰면 떨어졌다 와야 다시
  g.save(); g.fillStyle = "rgba(0,0,0,0.4)"; g.beginPath(); g.ellipse(d.x, d.y + 6, 34, 10, 0, 0, 7); g.fill();
  const gr = g.createRadialGradient(d.x, y, 2, d.x, y, 40); gr.addColorStop(0, "rgba(255,230,150,0.55)"); gr.addColorStop(1, "rgba(255,200,90,0)"); g.fillStyle = gr; g.beginPath(); g.arc(d.x, y, 40, 0, 7); g.fill();
  { const bi = IMG.ui_ic_sound; if (bi && bi.naturalWidth) g.drawImage(bi, d.x - 24, y - 24, 48, 48); } g.textAlign = "center"; // 11-20 2.7.15: 이모지 종 → 수묵 종 그림
  g.font = '400 18px "Do Hyeon"'; g.lineWidth = 4; g.strokeStyle = "#000"; const tx = `다시 진열 · 엽전 ${d.price}`; g.strokeText(tx, d.x, d.y + 34); g.fillStyle = (G.p.gold || 0) >= d.price ? "#ffe08a" : "#a99"; g.fillText(tx, d.x, d.y + 34);
  g.restore();
}

// ===== 12-10 우두머리 봉인 표식 (세 AI 절충안: 설화가 싸우는 규칙이 되게) =====
// 우두머리 싸움 중 바닥에 설화 표식이 차례로 나타남 → 표식 안에 잠깐 서면 한 칸. 다 채운 채 쓰러뜨리면 '봉인' → 요괴록 도감 붉은 도장 + 10번 토벌 보너스 바로 열림.
// 마지막 일격·공격 금지 같은 조건은 폰에서 잘못 누르기 쉬워 뺌(GPT·Gemini 교차 반박). 실패해도 벌 없음.
const SEAL = {
  b_boss: { n: 3, g: "力", c: "#c19a3e", hint: "씨름판 금 안에서 맞서면 봉인", at: "boss" },
  b_boss2: { n: 3, g: "水", c: "#4f7f9a", hint: "우물물 표식을 밟아 불을 꺼라", at: "edge" },
  b_boss3: { n: 3, g: "火", c: "#c0442a", hint: "아궁이 불 표식을 밟아 추위를 녹여라", at: "any" },
  b_boss4: { n: 3, g: "鹽", c: "#e8e2d2", hint: "소금 표식을 밟아 독을 씻어라", at: "any" },
  b_boss5: { n: 3, g: "名", c: "#b4442a", hint: "명부 이름 표식이 사라지기 전에 밟아라", at: "near", life: 3.6 },
  b_boss6: { n: 4, g: "門", c: "#8fa3a8", hint: "동서남북 문 표식을 하나씩 밟아라", at: "four" },
};
/* 12-27 GPT 결정·디렉터 원고: 1장(집) 우두머리는 '대들보 귀신' — 대사가 "네 기둥에 표식이 있어! 동서남북 하나씩 밟아!"인데 2장 도깨비 이름과 씨름판 표식이 나오던 것 → 이름·표식을 원고대로(몸 그림은 디렉터 승인 대기) */
const SEAL_HOUSE = { n: 4, g: "柱", c: "#c19a3e", hint: "네 기둥 표식을 동서남북 하나씩 밟아라", at: "four" };
const isHouseBoss = (b) => !!(b && b.type === "b_boss" && !b.mini && G && G.mode === "story" && typeof STORY7 !== "undefined" && STORY7 && G.floor === 1);
const sealDef = (b) => (b ? (isHouseBoss(b) ? SEAL_HOUSE : SEAL[b.type]) : null);
function sealOn() { return G && G.mode !== "duel" && G.mode !== "practice" && !(G.opt && G.opt.multi); }
function sealStart(b) {
  G.seals = []; const S = sealDef(b); if (!S || b.mini || !sealOn()) { b.seal = null; return; }
  b.seal = { got: 0, n: S.n, next: 3.5, done: false };
  try { document.fonts && document.fonts.load('800 56px "Gowun Batang"', S.g).catch(() => {}); /* 12-27 인터넷이 끊겨 글꼴을 못 받아도 오류로 올리지 않음 */ } catch (e) {} /* 캔버스 한자 글꼴 미리 불러오기 */
  if (S.at === "four") { const cx = RW / 2, cy = RH / 2 + 40, dx = (BR - BL) * 0.29, dy = (BB - BT) * 0.25; /* 12-27 폰에서 위 표식이 우두머리 이름에, 오른쪽 표식이 기술 단추 글에 가려 안쪽으로 */ [[0, -dy], [0, dy], [-dx, 0], [dx, 0]].forEach(([x, y]) => G.seals.push({ x: cx + x, y: cy + y, r: 62, t: 0, life: 1e9, st: 0 })); b.seal.next = 1e9; }
}
function sealSpot(b, S) { /* 12-10: 실제 화면에서 조이스틱·오른손 버튼·위 체력바 자리를 피함(10번까지 다시 고름) */
  const W = innerWidth, H = innerHeight, d = view.dpr || 1, bad = (q) => { const sx = (q.x * view.s + view.ox) / d, sy = (q.y * view.s + view.oy) / d; return sx < 60 || sy < 120 || sx > W - 60 || sy > H - 50 || (sx > W - 300 && sy > H - 260) || (sx < 250 && sy > H - 240); };
  let q; for (let i = 0; i < 10; i++) { q = sealSpot0(b, S); q = { x: clamp(q.x, BL + 80, BR - 80), y: clamp(q.y, BT + 80, BB - 80) }; if (!bad(q)) return q; }
  return { x: clamp((G.p ? G.p.x : RW / 2) * 0.5 + RW / 4, BL + 80, BR - 80), y: clamp((G.p ? G.p.y : RH / 2) - 120, BT + 80, BB - 80) }; }
function sealSpot0(b, S) {
  const rx = () => BL + 90 + Math.random() * (BR - BL - 180), ry = () => BT + 90 + Math.random() * (BB - BT - 180);
  if (S.at === "boss") { const a = Math.random() * 6.28; return { x: clamp(b.x + Math.cos(a) * 90, BL + 60, BR - 60), y: clamp(b.y + Math.sin(a) * 70, BT + 60, BB - 60) }; }
  if (S.at === "edge") { const s = Math.random() < 0.5; return s ? { x: Math.random() < 0.5 ? BL + 80 : BR - 80, y: BT + 90 + Math.random() * (BB - BT) * 0.45 } : { x: rx(), y: BT + 80 }; }
  if (S.at === "near" && G.p) { const a = Math.random() * 6.28; return { x: clamp(G.p.x + Math.cos(a) * 170, BL + 60, BR - 60), y: clamp(G.p.y + Math.sin(a) * 130, BT + 60, BB - 60) }; }
  return { x: rx(), y: ry() };
}
function sealUpdate(dt) {
  const b = G.bossUnit; if (!b || !b.alive || !b.seal || b.seal.done || !G.p) return; const S = sealDef(b);
  b.seal.next -= dt;
  if (b.seal.next <= 0 && !G.seals.some((s) => !s.st)) { const p = sealSpot(b, S); G.seals.push({ x: p.x, y: p.y, r: 62, t: 0, life: S.life || 7, st: 0 }); b.seal.next = 5.5; }
  for (const s of G.seals) {
    s.t += dt; if (s.st) continue;
    if (s.t > s.life) { s.st = 2; continue; }
    if (Math.hypot(G.p.x - s.x, G.p.y - s.y) < s.r + 10) { s.on = (s.on || 0) + dt; if (s.on >= 0.45) { s.st = 1; s.t = 0; b.seal.got++; sfx && sfx("zone"); addText(s.x, s.y - 40, `봉인 ${b.seal.got}/${b.seal.n}`, S.c, 22); if (b.seal.got >= b.seal.n) { b.seal.done = true; addText(b.x, b.y - 150, "봉인 준비 · 쓰러뜨리면 요괴록에!", "#f3d9a0", 24); G.shake = Math.max(G.shake || 0, 6); } } }
    else s.on = Math.max(0, (s.on || 0) - dt);
  }
  G.seals = G.seals.filter((s) => !(s.st && s.t > 0.8));
}
function drawSeals(g, top) { /* top: 글자·채움은 바닥 후처리·캐릭터 위에 그림(12-10 관문: 글자 뭉개짐·보스에 가림) */
  const b = G.bossUnit; if (!G.seals || !G.seals.length || !b || !b.seal) return; const S = sealDef(b); if (!S) return;
  for (const s of G.seals) {
    const k = s.st === 1 ? 1 + s.t * 1.2 : s.st === 2 ? 1 : Math.min(1, s.t * 3), a = s.st ? Math.max(0, 1 - s.t / 0.8) : s.life < 1e8 && s.life - s.t < 1.2 ? 0.45 + 0.45 * Math.abs(Math.sin(s.t * 9)) : 0.9;
    g.save(); g.translate(s.x, s.y); g.globalAlpha = a; g.scale(k, k * 0.62);
    if (!top) {
    { g.fillStyle = "rgba(16,11,8,.32)"; g.beginPath(); g.arc(0, 0, s.r + 6, 0, 6.283); g.fill(); } { const pu = 0.55 + 0.45 * Math.sin(G.time * 4); const gr = g.createRadialGradient(0, 0, 4, 0, 0, s.r * 1.5); gr.addColorStop(0, S.c + "aa"); gr.addColorStop(0.6, S.c + "44"); gr.addColorStop(1, S.c + "00"); g.globalAlpha = a * (0.55 + 0.35 * pu); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, s.r * 1.5, 0, 6.283); g.fill(); g.globalAlpha = a; /* 12-10 관문: 바닥에 묻힘 → 색 빛 바탕 + 맥박 */
      if (!s.st) { g.lineWidth = 3.5; g.strokeStyle = S.c; g.globalAlpha = a * (1 - (G.time * 0.8 % 1)); g.beginPath(); g.arc(0, 0, s.r * (1 + (G.time * 0.8 % 1) * 0.5), 0, 6.283); g.stroke(); g.globalAlpha = a; } }
    g.lineWidth = 3; g.strokeStyle = "rgba(20,14,10,.4)"; g.beginPath(); g.arc(0, 0, s.r + 3, 0, 6.283); g.stroke();
    g.shadowColor = S.c; g.shadowBlur = 14; g.lineWidth = 7; g.strokeStyle = S.c; g.beginPath(); g.arc(0, 0, s.r, 0, 6.283); g.stroke(); g.shadowBlur = 0; g.lineWidth = 3.5; g.strokeStyle = "rgba(255,244,220,.75)"; g.setLineDash([10, 8]); g.lineDashOffset = -G.time * 18; g.beginPath(); g.arc(0, 0, s.r - 8, 0, 6.283); g.stroke(); g.setLineDash([]);
    }
    if (!top) { g.restore(); continue; }
    if (s.on && !s.st) { const q = Math.min(1, s.on / 0.45); g.save(); g.scale(1, 1 / 0.62); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 7; i++) { const ph = (G.time * 1.3 + i / 7) % 1, px = Math.sin(i * 2.4 + G.time) * s.r * 0.7; g.globalAlpha = a * q * (1 - ph) * 0.8; g.fillStyle = "#ffe2a0"; g.beginPath(); g.arc(px, -ph * 90, 3 + 2 * (1 - ph), 0, 6.283); g.fill(); } g.restore(); g.globalAlpha = a; /* 12-10 관문: 서 있는 동안 빛이 올라옴(표식↔칸 연결) */
      g.fillStyle = S.c; g.globalAlpha = a * 0.35; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, s.r, -1.57, -1.57 + 6.283 * Math.min(1, s.on / 0.45)); g.fill(); g.globalAlpha = a; }
    g.scale(1, 1 / 0.62); g.font = '900 68px "Gowun Batang", "Noto Serif KR", serif'; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 3; g.lineJoin = "round"; g.strokeStyle = "rgba(14,9,6,.98)"; /* 12-10 관문 9차: 금 무늬는 읽기 방해라 뺌, 테두리만 조금 굵게 */ g.globalAlpha = a * 0.55; g.globalCompositeOperation = "lighter"; g.shadowColor = "rgba(255,226,160,.9)"; g.shadowBlur = 18; g.fillStyle = "rgba(255,226,160,.35)"; g.fillText(S.g, 0, 0); g.shadowBlur = 0; g.globalCompositeOperation = "source-over"; g.globalAlpha = a * 0.92; /* 바닥에서 올라오는 빛(12-10 관문 FIT) */ g.save(); g.globalAlpha = a * 0.75; g.fillStyle = "rgba(10,6,4,.95)"; g.shadowColor = "rgba(0,0,0,.95)"; g.shadowBlur = 12; g.fillText(S.g, 2, 4); g.restore(); /* 12-10 관문 7차: 바닥에 붙는 그늘(AO) */ g.strokeText(S.g, 0, 0); /* 12-10: 굵은 테두리·같은 색 번짐이 획 많은 한자(鹽)를 메워 뭉갬 → 얇은 먹 테두리 + 번짐 없이 */ { const gr = g.createLinearGradient(0, -34, 0, 34); gr.addColorStop(0, "#f6e8c8"); gr.addColorStop(1, "#cfb489"); g.fillStyle = gr; } g.fillText(S.g, 0, 0); /* 12-10 관문 7차: 새하얀 글자 → 한지·바닥빛 톤 */
    g.restore();
  }
}
function sealFinish(b) {
  if (!b || !b.seal) return; const ok = b.seal.done; G.seals = [];
  if (!ok) return;
  SAVE.sealed = SAVE.sealed || {}; const first = !SAVE.sealed[b.type]; SAVE.sealed[b.type] = (SAVE.sealed[b.type] || 0) + 1;
  SAVE.kb = SAVE.kb || {}; if ((SAVE.kb[b.type] || 0) < 10) SAVE.kb[b.type] = 10;
  G.banner = { text: "봉인", sub: first ? `${b.name} — 요괴록에 붉은 도장이 찍혔다 · 도감 피해 +5% 열림` : `${b.name} — 다시 요괴록에`, t: 2.6, boss: true };
  G.fx.push({ k: "ring", x: b.x, y: b.y, r: 40, t: 0, max: 0.9, col: "#b4442a" });
  if (typeof track === "function") track("boss_seal", { boss: b.type, first: first ? 1 : 0 });
}

;(window.__JV = window.__JV || {})["js/engine.js"] = "ac80a8e0dd";
