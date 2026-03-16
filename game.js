const $ = (id) => document.getElementById(id);
const canvas = $("gameCanvas");
const ctx = canvas.getContext("2d");
const ui = {
  leftScore: $("leftScore"), rightScore: $("rightScore"), leftName: $("leftName"), rightName: $("rightName"),
  leftCtrl: $("leftControl"), rightCtrl: $("rightControl"), timer: $("timerText"), statusLeft: $("statusLeft"),
  statusRight: $("statusRight"), legendLeft: $("legendLeft"), legendRight: $("legendRight"), draftNotice: $("draftNotice"),
  leftCount: $("leftTeamCount"), rightCount: $("rightTeamCount"), leftRoster: $("leftRoster"), rightRoster: $("rightRoster"),
  pool: $("characterPool"), leftLang: $("leftLanguage"), rightLang: $("rightLanguage"),
};

const tr = {
  en: { heroTag:"Team Side",heroTitle:"Street Football Draft",heroIntro:"Pick 3 of 8 characters and build a stat-balanced team.",languageLabel:"Language",teamLabel:"Team",moveLabel:"Move",passLabel:"Pass",shootLabel:"Shoot",slideLabel:"Slide",draftPoolLabel:"Character Pool",leftTeam:"Team Left",rightTeam:"Team Right",draftPrompt:"Pick any 3 characters for each side",draftReady:"Press Space when both teams have 3 players",pressStart:"Draft 3 players to start",readyStatus:"Ready for kickoff",playing:"Match live",leftGoal:"Left team scores!",rightGoal:"Right team scores!",leftWin:"Full time. Left team wins!",rightWin:"Full time. Right team wins!",draw:"Full time. Draw game!",kickOff:"Kick Off",matchOver:"Match Over",restartHint:"Press Space to start or restart",legendLeft:"Control switches to the teammate who has the ball.",legendRight:"Loose balls can be stolen, intercepted, or won with a slide tackle.",controlled:"Control",none:"none",need:"Need 3 players",addLeft:"Add Left",addRight:"Add Right",remove:"Remove",pass:"Pass",defense:"Def",attack:"Atk",shoot:"Shot",skill:"Skill",steal:"steals the ball",intercept:"cuts out the pass",slideWin:"wins it with a slide",roleFinisher:"Finisher",rolePlaymaker:"Playmaker",roleAnchor:"Anchor",roleSprinter:"Sprinter",roleStopper:"Stopper",roleSniper:"Sniper",roleEngine:"Engine",roleArtist:"Artist"},
  zh: { heroTag:"球队区域",heroTitle:"街头足球选人",heroIntro:"从8名角色中各选3人，组成有属性分工的队伍。",languageLabel:"语言",teamLabel:"队伍",moveLabel:"移动",passLabel:"传球",shootLabel:"射门",slideLabel:"滑铲",draftPoolLabel:"角色池",leftTeam:"左队",rightTeam:"右队",draftPrompt:"双方都可以从8名角色中选择3人",draftReady:"双方选满3人后按空格开始",pressStart:"先各选3名球员",readyStatus:"可以开球了",playing:"比赛进行中",leftGoal:"左队进球！",rightGoal:"右队进球！",leftWin:"比赛结束，左队获胜！",rightWin:"比赛结束，右队获胜！",draw:"比赛结束，平局！",kickOff:"开球",matchOver:"比赛结束",restartHint:"按空格开始或重新开始",legendLeft:"你会始终控制本队持球的那名球员。",legendRight:"飞行中的传球可以被抢断、拦截，或通过滑铲夺回。",controlled:"控制",none:"无",need:"还差3人",addLeft:"加入左队",addRight:"加入右队",remove:"移除",pass:"传",defense:"防",attack:"攻",shoot:"射",skill:"技",steal:"断下了球",intercept:"拦截了传球",slideWin:"滑铲抢到了球",roleFinisher:"终结者",rolePlaymaker:"组织者",roleAnchor:"后腰",roleSprinter:"突击手",roleStopper:"拦截者",roleSniper:"神射手",roleEngine:"发动机",roleArtist:"技巧师"},
  th: { heroTag:"ฝั่งทีม",heroTitle:"ดราฟต์สตรีทฟุตบอล",heroIntro:"เลือก 3 จาก 8 ตัวละครเพื่อสร้างทีมที่มีค่าสถานะแตกต่างกัน",languageLabel:"ภาษา",teamLabel:"ทีม",moveLabel:"เคลื่อนที่",passLabel:"ส่ง",shootLabel:"ยิง",slideLabel:"สไลด์",draftPoolLabel:"ตัวละคร",leftTeam:"ทีมซ้าย",rightTeam:"ทีมขวา",draftPrompt:"แต่ละฝั่งเลือกตัวละครได้ 3 คนจาก 8 คน",draftReady:"เมื่อครบ 3 คนทั้งสองฝั่ง กด Space เพื่อเริ่ม",pressStart:"เลือกผู้เล่นฝั่งละ 3 คนก่อน",readyStatus:"พร้อมเริ่มเกม",playing:"การแข่งขันเริ่มแล้ว",leftGoal:"ทีมซ้ายทำประตู!",rightGoal:"ทีมขวาทำประตู!",leftWin:"จบเกม ทีมซ้ายชนะ!",rightWin:"จบเกม ทีมขวาชนะ!",draw:"จบเกม เสมอ!",kickOff:"เริ่มเกม",matchOver:"จบการแข่งขัน",restartHint:"กด Space เพื่อเริ่มหรือเริ่มใหม่",legendLeft:"การควบคุมจะสลับไปหาผู้เล่นที่ครองบอลอยู่เสมอ",legendRight:"บอลจ่ายสามารถถูกแย่ง ตัดทาง หรือชนะด้วยสไลด์แท็กเกิล",controlled:"ควบคุม",none:"ไม่มี",need:"ต้องการ 3 คน",addLeft:"เพิ่มทีมซ้าย",addRight:"เพิ่มทีมขวา",remove:"ลบ",pass:"ส่ง",defense:"รับ",attack:"บุก",shoot:"ยิง",skill:"สกิล",steal:"แย่งบอลได้",intercept:"ตัดบอลได้",slideWin:"สไลด์แล้วชนะบอล",roleFinisher:"ตัวจบสกอร์",rolePlaymaker:"เพลย์เมกเกอร์",roleAnchor:"ตัวคุมเกม",roleSprinter:"ตัวสปีด",roleStopper:"ตัวหยุดเกม",roleSniper:"มือยิงไกล",roleEngine:"เครื่องจักร",roleArtist:"สายเทคนิค"},
  ja: { heroTag:"チーム側",heroTitle:"ストリートサッカードラフト",heroIntro:"8人の中から3人を選び、能力の違うチームを作れます。",languageLabel:"言語",teamLabel:"チーム",moveLabel:"移動",passLabel:"パス",shootLabel:"シュート",slideLabel:"スライド",draftPoolLabel:"キャラクター",leftTeam:"左チーム",rightTeam:"右チーム",draftPrompt:"両チームとも8人から3人選択できます",draftReady:"両チーム3人そろったらSpaceで開始",pressStart:"先に各チーム3人選んでください",readyStatus:"キックオフ準備完了",playing:"試合中",leftGoal:"左チームのゴール！",rightGoal:"右チームのゴール！",leftWin:"試合終了、左チームの勝ち！",rightWin:"試合終了、右チームの勝ち！",draw:"試合終了、引き分け！",kickOff:"キックオフ",matchOver:"試合終了",restartHint:"Spaceで開始または再開",legendLeft:"操作は常にボールを持っている味方に切り替わります。",legendRight:"浮いたパスはカット、奪取、スライディングで奪えます。",controlled:"操作中",none:"なし",need:"3人必要",addLeft:"左へ追加",addRight:"右へ追加",remove:"外す",pass:"パス",defense:"守",attack:"攻",shoot:"射",skill:"技",steal:"ボールを奪った",intercept:"パスをカットした",slideWin:"スライディングで奪った",roleFinisher:"フィニッシャー",rolePlaymaker:"司令塔",roleAnchor:"アンカー",roleSprinter:"スプリンター",roleStopper:"ストッパー",roleSniper:"スナイパー",roleEngine:"エンジン",roleArtist:"アーティスト"},
  ko: { heroTag:"팀 구역",heroTitle:"스트리트 축구 드래프트",heroIntro:"8명의 캐릭터 중 3명을 골라 능력치가 다른 팀을 만드세요.",languageLabel:"언어",teamLabel:"팀",moveLabel:"이동",passLabel:"패스",shootLabel:"슛",slideLabel:"슬라이드",draftPoolLabel:"캐릭터 풀",leftTeam:"왼쪽 팀",rightTeam:"오른쪽 팀",draftPrompt:"양쪽 모두 8명 중 3명을 선택할 수 있습니다",draftReady:"양쪽이 3명씩 고르면 Space로 시작",pressStart:"각 팀 3명을 먼저 고르세요",readyStatus:"킥오프 준비 완료",playing:"경기 진행 중",leftGoal:"왼쪽 팀 득점!",rightGoal:"오른쪽 팀 득점!",leftWin:"경기 종료, 왼쪽 팀 승리!",rightWin:"경기 종료, 오른쪽 팀 승리!",draw:"경기 종료, 무승부!",kickOff:"킥오프",matchOver:"경기 종료",restartHint:"Space로 시작 또는 다시 시작",legendLeft:"컨트롤은 항상 볼을 가진 같은 팀 선수에게 넘어갑니다.",legendRight:"떠 있는 패스는 가로채기, 태클, 슬라이드로 끊을 수 있습니다.",controlled:"조작",none:"없음",need:"3명 필요",addLeft:"왼쪽 추가",addRight:"오른쪽 추가",remove:"제거",pass:"패스",defense:"수비",attack:"공격",shoot:"슛",skill:"기술",steal:"볼을 빼앗음",intercept:"패스를 차단함",slideWin:"슬라이드로 따냄",roleFinisher:"피니셔",rolePlaymaker:"플레이메이커",roleAnchor:"앵커",roleSprinter:"스프린터",roleStopper:"스토퍼",roleSniper:"스나이퍼",roleEngine:"엔진",roleArtist:"아티스트"},
};

const rosterPool = [
  { id:"blaze", name:"Blaze", role:"roleFinisher", pass:59, defense:48, attack:85, shoot:91, skill:74, color:"#f97316" },
  { id:"echo", name:"Echo", role:"rolePlaymaker", pass:92, defense:58, attack:74, shoot:71, skill:88, color:"#38bdf8" },
  { id:"titan", name:"Titan", role:"roleAnchor", pass:66, defense:90, attack:55, shoot:63, skill:57, color:"#94a3b8" },
  { id:"nova", name:"Nova", role:"roleSprinter", pass:72, defense:56, attack:89, shoot:76, skill:80, color:"#fde047" },
  { id:"vanta", name:"Vanta", role:"roleStopper", pass:61, defense:93, attack:60, shoot:58, skill:64, color:"#c084fc" },
  { id:"ace", name:"Ace", role:"roleSniper", pass:70, defense:49, attack:82, shoot:95, skill:78, color:"#fb7185" },
  { id:"pulse", name:"Pulse", role:"roleEngine", pass:84, defense:77, attack:73, shoot:69, skill:75, color:"#4ade80" },
  { id:"mira", name:"Mira", role:"roleArtist", pass:88, defense:52, attack:79, shoot:72, skill:94, color:"#2dd4bf" },
];

const cfg = { w: canvas.width, h: canvas.height, inset: 36, goal: 190, r: 19, br: 12, match: 90 };
const keys = new Set(), assigned = new Map();
const state = { running:false, over:false, time:cfg.match, leftScore:0, rightScore:0, last:0, pause:0, leftLanguage:"zh", rightLanguage:"en", status:"pressStart", event:"", ready:false };
const teams = {
  left: { key:"leftLanguage", roster:[], players:[], control:0, controls:{up:"w",down:"s",left:"a",right:"d",pass:"f",shoot:"g",slide:"h"}, form:[{x:.26,y:.5},{x:.16,y:.26},{x:.16,y:.74}], targetX:cfg.w-6 },
  right:{ key:"rightLanguage",roster:[],players:[],control:0,controls:{up:"arrowup",down:"arrowdown",left:"arrowleft",right:"arrowright",pass:",",shoot:".",slide:"/"},form:[{x:.74,y:.5},{x:.84,y:.26},{x:.84,y:.74}],targetX:6 },
};
const ball = { x:cfg.w*.5, y:cfg.h*.5, vx:0, vy:0, ownerTeam:null, ownerIndex:null };

const lang = (side) => state[teams[side].key];
const tt = (side, key) => tr[lang(side)][key];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const speed = (p) => 185 + p.template.attack * 1.45;
const supportSpeed = (p) => 130 + (p.template.attack + p.template.defense) * 0.78;
const passPow = (p) => 260 + p.template.pass * 4.1;
const shotPow = (p) => 330 + p.template.shoot * 4.7;
const touch = (p) => .16 + p.template.skill / 620;
const stealR = (p) => 20 + p.template.defense * .18;

function blurPickers() { ui.leftLang.blur(); ui.rightLang.blur(); }
function setStatus(key, event = "") { state.status = key; state.event = event; ui.statusLeft.textContent = event ? `${tt("left", key)} - ${event}` : tt("left", key); ui.statusRight.textContent = event ? `${tt("right", key)} - ${event}` : tt("right", key); }
function playerLabel(side) { return tt(side, side === "left" ? "leftTeam" : "rightTeam"); }
function mkPlayer(template, side, slot) { const f = teams[side].form[slot]; return { template, side, slot, x:cfg.w*f.x, y:cfg.h*f.y, radius:cfg.r, slide:0, cool:0, fx:side==="left"?1:-1, fy:0 }; }
function playerAt(side, i) { return teams[side].players[i] || null; }

function syncText() {
  document.querySelectorAll("[data-i18n]").forEach((n) => { const side = n.dataset.side === "right" ? "right" : "left"; n.textContent = tt(side, n.dataset.i18n); });
  ui.leftName.textContent = playerLabel("left");
  ui.rightName.textContent = playerLabel("right");
  ui.legendLeft.textContent = tt("left", "legendLeft");
  ui.legendRight.textContent = tt("right", "legendRight");
  renderRosters();
  renderPool();
  updateReady();
  updateControlText();
}

function updateReady() {
  state.ready = teams.left.roster.length === 3 && teams.right.roster.length === 3;
  ui.draftNotice.textContent = tt("left", state.ready ? "draftReady" : "draftPrompt");
  if (!state.running) setStatus(state.ready ? "readyStatus" : "pressStart");
}

function renderPool() {
  ui.pool.innerHTML = "";
  rosterPool.forEach((c) => {
    const take = assigned.get(c.id) || {};
    const card = document.createElement("article");
    card.className = "character-card";
    card.innerHTML = `<header><h3>${c.name}</h3><span class="role-pill">${tt("left", c.role)}</span></header>
      <div class="stat-grid">
        <div><span>${tt("left","pass")}</span><strong>${c.pass}</strong></div>
        <div><span>${tt("left","defense")}</span><strong>${c.defense}</strong></div>
        <div><span>${tt("left","attack")}</span><strong>${c.attack}</strong></div>
        <div><span>${tt("left","shoot")}</span><strong>${c.shoot}</strong></div>
        <div><span>${tt("left","skill")}</span><strong>${c.skill}</strong></div>
      </div>
      <div class="assign-row">
        <button ${take.left || teams.left.roster.length >= 3 ? "disabled" : ""} data-char="${c.id}" data-team="left">${tt("left","addLeft")}</button>
        <button class="alt" ${take.right || teams.right.roster.length >= 3 ? "disabled" : ""} data-char="${c.id}" data-team="right">${tt("right","addRight")}</button>
      </div>`;
    ui.pool.appendChild(card);
  });
}

function renderTeam(side) {
  const team = teams[side], wrap = side === "left" ? ui.leftRoster : ui.rightRoster, count = side === "left" ? ui.leftCount : ui.rightCount;
  count.textContent = `${team.roster.length} / 3`;
  wrap.innerHTML = "";
  if (!team.roster.length) { wrap.innerHTML = `<div class="roster-card"><small>${tt(side,"need")}</small></div>`; return; }
  team.roster.forEach((c) => {
    const card = document.createElement("article");
    card.className = "roster-card";
    card.innerHTML = `<header><h3>${c.name}</h3><span class="role-pill">${tt(side, c.role)}</span></header>
      <div class="stat-grid">
        <div><span>${tt(side,"pass")}</span><strong>${c.pass}</strong></div>
        <div><span>${tt(side,"defense")}</span><strong>${c.defense}</strong></div>
        <div><span>${tt(side,"attack")}</span><strong>${c.attack}</strong></div>
        <div><span>${tt(side,"shoot")}</span><strong>${c.shoot}</strong></div>
        <div><span>${tt(side,"skill")}</span><strong>${c.skill}</strong></div>
      </div>
      <button data-remove="${c.id}" data-team="${side}">${tt(side,"remove")}</button>`;
    wrap.appendChild(card);
  });
}

function renderRosters() { renderTeam("left"); renderTeam("right"); }
function rebuild(side) { teams[side].players = teams[side].roster.map((c, i) => mkPlayer(c, side, i)); teams[side].control = 0; updateControlText(); }

function updateControlText() {
  const l = teams.left.players[teams.left.control], r = teams.right.players[teams.right.control];
  ui.leftCtrl.textContent = `${tt("left","controlled")}: ${l ? l.template.name : tt("left","none")}`;
  ui.rightCtrl.textContent = `${tt("right","controlled")}: ${r ? r.template.name : tt("right","none")}`;
}

function assignChar(side, id) {
  if (teams[side].roster.length >= 3) return;
  const c = rosterPool.find((x) => x.id === id); if (!c) return;
  const mark = assigned.get(id) || {}; if (mark[side]) return;
  mark[side] = true; assigned.set(id, mark); teams[side].roster.push(c); rebuild(side); syncText(); reset();
}

function removeChar(side, id) {
  teams[side].roster = teams[side].roster.filter((c) => c.id !== id);
  const mark = assigned.get(id) || {}; mark[side] = false; assigned.set(id, mark); rebuild(side); syncText(); if (!state.running) reset();
}

function reset(k = 0) {
  ["left","right"].forEach((side) => teams[side].players.forEach((p) => { const f = teams[side].form[p.slot]; p.x = cfg.w * f.x; p.y = cfg.h * f.y; p.slide = 0; p.cool = 0; p.fx = side === "left" ? 1 : -1; p.fy = 0; }));
  ball.x = cfg.w * .5 + k * 18; ball.y = cfg.h * .5; ball.vx = k * 90; ball.vy = 0; ball.ownerTeam = null; ball.ownerIndex = null;
}

function restart() {
  if (!state.ready) { setStatus("pressStart"); return; }
  state.running = true; state.over = false; state.time = cfg.match; state.leftScore = 0; state.rightScore = 0; state.pause = 0; reset(); setStatus("playing"); updateHud();
}

function updateHud() { ui.leftScore.textContent = state.leftScore; ui.rightScore.textContent = state.rightScore; ui.timer.textContent = Math.ceil(state.time); updateControlText(); }
function own(side, i) { ball.ownerTeam = side; ball.ownerIndex = i; teams[side].control = i; }
function looseFrom(p, vx, vy) { ball.ownerTeam = null; ball.ownerIndex = null; ball.vx = vx; ball.vy = vy; ball.x = p.x + p.fx * (p.radius + cfg.br + 4); ball.y = p.y + p.fy * (p.radius + cfg.br + 4); }

function aim(team, p) {
  let dx = 0, dy = 0;
  if (keys.has(team.controls.up)) dy -= 1;
  if (keys.has(team.controls.down)) dy += 1;
  if (keys.has(team.controls.left)) dx -= 1;
  if (keys.has(team.controls.right)) dx += 1;
  if (!dx && !dy) return { x: p.fx || (team === teams.left ? 1 : -1), y: p.fy || 0 };
  const len = Math.hypot(dx, dy); return { x: dx / len, y: dy / len };
}

function forwardMate(team, p) {
  return team.players.filter((m) => m !== p).map((m) => ({ m, s: dist(m, p) + Math.abs(m.y - p.y) * .45 - ((team === teams.left ? m.x - p.x : p.x - m.x) * .3) })).sort((a, b) => a.s - b.s)[0]?.m || null;
}

function doPass(side) {
  if (ball.ownerTeam !== side) return;
  const team = teams[side], p = playerAt(side, ball.ownerIndex); if (!p) return;
  const mate = forwardMate(team, p), v = mate ? { x: mate.x - p.x, y: mate.y - p.y } : aim(team, p), len = Math.hypot(v.x, v.y) || 1, f = passPow(p);
  looseFrom(p, v.x / len * f, v.y / len * f);
}

function doShoot(side) {
  if (ball.ownerTeam !== side) return;
  const p = playerAt(side, ball.ownerIndex); if (!p) return;
  const tx = teams[side].targetX, ty = cfg.h / 2 + (Math.random() * 90 - 45) * (1 - p.template.skill / 120), dx = tx - p.x, dy = ty - p.y, len = Math.hypot(dx, dy) || 1, f = shotPow(p);
  looseFrom(p, dx / len * f, dy / len * f);
}

function doSlide(side) { const p = teams[side].players[teams[side].control]; if (p && p.cool <= 0) { p.slide = .26; p.cool = .9; } }

function moveControl(team, p, dt) {
  let dx = 0, dy = 0;
  if (keys.has(team.controls.up)) dy -= 1;
  if (keys.has(team.controls.down)) dy += 1;
  if (keys.has(team.controls.left)) dx -= 1;
  if (keys.has(team.controls.right)) dx += 1;
  if (dx || dy) { const len = Math.hypot(dx, dy); dx /= len; dy /= len; p.fx = dx; p.fy = dy; }
  const s = speed(p) * (p.slide > 0 ? 1.42 : 1);
  p.x = clamp(p.x + dx * s * dt, cfg.inset + p.radius, cfg.w - cfg.inset - p.radius);
  p.y = clamp(p.y + dy * s * dt, cfg.inset + p.radius, cfg.h - cfg.inset - p.radius);
}

function supportSpot(team, p) {
  const c = team.players[team.control], f = team.form[p.slot];
  let x = cfg.w * f.x, y = cfg.h * f.y;
  if (ball.ownerTeam === (team === teams.left ? "left" : "right")) { x += team === teams.left ? 100 : -100; y += (p.slot - 1) * 60; }
  else { x += team === teams.left ? 28 : -28; y += (ball.y - y) * .12; }
  if (c && ball.ownerTeam === (team === teams.left ? "left" : "right")) { x = (x + c.x * .34) / 1.34; y = (y + c.y * .18) / 1.18; }
  return { x, y };
}

function moveSupport(team, p, dt) {
  const t = supportSpot(team, p), dx = t.x - p.x, dy = t.y - p.y, len = Math.hypot(dx, dy);
  if (len < 2) return;
  const s = supportSpeed(p); p.x = clamp(p.x + dx / len * s * dt, cfg.inset + p.radius, cfg.w - cfg.inset - p.radius); p.y = clamp(p.y + dy / len * s * dt, cfg.inset + p.radius, cfg.h - cfg.inset - p.radius); p.fx = dx / len; p.fy = dy / len;
}

function updateTeam(side, dt) {
  const team = teams[side], other = side === "left" ? "right" : "left";
  if (ball.ownerTeam === side && ball.ownerIndex !== null) team.control = ball.ownerIndex;
  else if (team.players.length) team.control = team.players.map((p, i) => ({ i, s: dist(p, ball) - p.template.defense * .2 })).sort((a, b) => a.s - b.s)[0].i;
  team.players.forEach((p, i) => {
    p.slide = Math.max(0, p.slide - dt); p.cool = Math.max(0, p.cool - dt);
    i === team.control ? moveControl(team, p, dt) : moveSupport(team, p, dt);
    if (ball.ownerTeam === side && ball.ownerIndex === i) {
      const lead = p.radius + cfg.br + 2; ball.x += ((p.x + p.fx * lead) - ball.x) * touch(p); ball.y += ((p.y + p.fy * lead) - ball.y) * touch(p); ball.vx = 0; ball.vy = 0;
    }
    const loose = p.radius + cfg.br + stealR(p);
    if (ball.ownerTeam === null && dist(p, ball) < loose) { own(side, i); ball.x = p.x; ball.y = p.y; setStatus("playing", `${p.template.name} ${tt(side,"intercept")}`); }
    const enemy = ball.ownerTeam && ball.ownerTeam !== side ? playerAt(ball.ownerTeam, ball.ownerIndex) : null;
    if (enemy && dist(p, enemy) < p.radius + enemy.radius + stealR(p) * (p.slide > 0 ? 1.45 : .8)) { own(side, i); ball.x = p.x; ball.y = p.y; setStatus("playing", `${p.template.name} ${tt(side, p.slide > 0 ? "slideWin" : "steal")}`); }
    teams[other].players.forEach((e) => { if (dist(p, e) < p.radius + e.radius) { const dx = e.x - p.x || 1, dy = e.y - p.y || 0, len = Math.hypot(dx, dy); e.x = clamp(e.x + dx / len * 2.4, cfg.inset + e.radius, cfg.w - cfg.inset - e.radius); e.y = clamp(e.y + dy / len * 2.4, cfg.inset + e.radius, cfg.h - cfg.inset - e.radius); } });
  });
}

function score(side) {
  if (side === "left") { state.leftScore += 1; setStatus("leftGoal"); reset(-1); }
  else { state.rightScore += 1; setStatus("rightGoal"); reset(1); }
  state.pause = 1.2; updateHud();
}

function looseBall(dt) {
  if (ball.ownerTeam !== null) return;
  ball.x += ball.vx * dt; ball.y += ball.vy * dt; ball.vx *= .992; ball.vy *= .992;
  const top = cfg.inset + cfg.br, bottom = cfg.h - cfg.inset - cfg.br;
  if (ball.y <= top) { ball.y = top; ball.vy *= -.9; }
  if (ball.y >= bottom) { ball.y = bottom; ball.vy *= -.9; }
  const gt = cfg.h / 2 - cfg.goal / 2, gb = cfg.h / 2 + cfg.goal / 2, lane = ball.y > gt && ball.y < gb;
  if (!lane && ball.x <= cfg.inset + cfg.br) { ball.x = cfg.inset + cfg.br; ball.vx *= -.92; }
  if (!lane && ball.x >= cfg.w - cfg.inset - cfg.br) { ball.x = cfg.w - cfg.inset - cfg.br; ball.vx *= -.92; }
  if (lane && ball.x < 8) score("right");
  if (lane && ball.x > cfg.w - 8) score("left");
}

function finish() { state.running = false; state.over = true; setStatus(state.leftScore > state.rightScore ? "leftWin" : state.rightScore > state.leftScore ? "rightWin" : "draw"); }

function pitch() {
  const i = cfg.inset, cx = cfg.w / 2, cy = cfg.h / 2; ctx.clearRect(0,0,cfg.w,cfg.h);
  for (let n = 0; n < 12; n += 1) { ctx.fillStyle = n % 2 === 0 ? "rgba(255,255,255,0.045)" : "rgba(0,0,0,0.018)"; ctx.fillRect(i + n * 84, i, 84, cfg.h - i * 2); }
  ctx.strokeStyle = "rgba(255,255,255,0.78)"; ctx.lineWidth = 4; ctx.strokeRect(i, i, cfg.w - i * 2, cfg.h - i * 2);
  ctx.beginPath(); ctx.moveTo(cx, i); ctx.lineTo(cx, cfg.h - i); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, 72, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeRect(i, cy - 120, 140, 240); ctx.strokeRect(cfg.w - i - 140, cy - 120, 140, 240);
  ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(0, cy - cfg.goal / 2, i, cfg.goal); ctx.fillRect(cfg.w - i, cy - cfg.goal / 2, i, cfg.goal);
}

function drawPlayer(p, active) {
  ctx.beginPath(); ctx.fillStyle = "rgba(0,0,0,0.22)"; ctx.arc(p.x + 4, p.y + 5, p.radius, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.fillStyle = p.template.color; ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.strokeStyle = active ? "#ffffff" : "rgba(255,255,255,0.35)"; ctx.lineWidth = active ? 4 : 2; ctx.arc(p.x, p.y, p.radius + (active ? 7 : 4), 0, Math.PI * 2); ctx.stroke();
  if (p.slide > 0) { ctx.beginPath(); ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 3; ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.fx * 26, p.y + p.fy * 26); ctx.stroke(); }
  ctx.fillStyle = "#06131f"; ctx.font = "700 12px 'Noto Sans SC'"; ctx.textAlign = "center"; ctx.fillText(p.template.name, p.x, p.y - p.radius - 10);
}

function drawBall() {
  ctx.beginPath(); ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.arc(ball.x + 3, ball.y + 4, cfg.br, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.fillStyle = "#f8fafc"; ctx.arc(ball.x, ball.y, cfg.br, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 2; ctx.arc(ball.x, ball.y, cfg.br - 3, 0, Math.PI * 2); ctx.stroke();
}

function overlay() {
  if (state.running) return;
  ctx.fillStyle = "rgba(3,10,20,0.46)"; ctx.fillRect(0,0,cfg.w,cfg.h); ctx.textAlign = "center"; ctx.fillStyle = "#fff";
  ctx.font = "bold 54px 'Bebas Neue'"; ctx.fillText(tr[state.leftLanguage][state.over ? "matchOver" : "kickOff"], cfg.w / 2, cfg.h / 2 - 30);
  ctx.font = "600 22px 'Noto Sans SC'"; ctx.fillStyle = "#d8f3e7"; ctx.fillText(tr[state.leftLanguage].restartHint, cfg.w / 2, cfg.h / 2 + 12); ctx.fillText(tr[state.rightLanguage].restartHint, cfg.w / 2, cfg.h / 2 + 44);
}

function render() {
  pitch();
  ["left","right"].forEach((side) => teams[side].players.forEach((p, i) => drawPlayer(p, i === teams[side].control)));
  drawBall();
  overlay();
}

function step(dt) {
  if (!state.running) { render(); return; }
  if (state.pause > 0) state.pause = Math.max(0, state.pause - dt);
  else { updateTeam("left", dt); updateTeam("right", dt); looseBall(dt); }
  state.time = Math.max(0, state.time - dt);
  if (state.time === 0) finish();
  updateHud(); render();
}

function loop(ts) { if (!state.last) state.last = ts; const dt = Math.min((ts - state.last) / 1000, .033); state.last = ts; step(dt); requestAnimationFrame(loop); }
function keyOf(e) { return e.key === " " ? "space" : e.key.toLowerCase(); }

ui.pool.addEventListener("click", (e) => { const b = e.target.closest("button[data-char]"); if (b) assignChar(b.dataset.team, b.dataset.char); });
ui.leftRoster.addEventListener("click", (e) => { const b = e.target.closest("button[data-remove]"); if (b) removeChar("left", b.dataset.remove); });
ui.rightRoster.addEventListener("click", (e) => { const b = e.target.closest("button[data-remove]"); if (b) removeChar("right", b.dataset.remove); });

window.addEventListener("keydown", (e) => {
  const k = keyOf(e), handled = ["w","a","s","d","f","g","h","arrowup","arrowdown","arrowleft","arrowright",",",".","/","space"];
  if (handled.includes(k)) { e.preventDefault(); blurPickers(); }
  keys.add(k);
  if (k === "space" && !state.running) restart();
  if (!state.running) return;
  if (k === teams.left.controls.pass) doPass("left");
  else if (k === teams.left.controls.shoot) doShoot("left");
  else if (k === teams.left.controls.slide) doSlide("left");
  else if (k === teams.right.controls.pass) doPass("right");
  else if (k === teams.right.controls.shoot) doShoot("right");
  else if (k === teams.right.controls.slide) doSlide("right");
});

window.addEventListener("keyup", (e) => keys.delete(keyOf(e)));
ui.leftLang.addEventListener("change", (e) => { state.leftLanguage = e.target.value; syncText(); blurPickers(); });
ui.rightLang.addEventListener("change", (e) => { state.rightLanguage = e.target.value; syncText(); blurPickers(); });

ui.leftLang.value = state.leftLanguage;
ui.rightLang.value = state.rightLanguage;
assignChar("left", "blaze"); assignChar("left", "echo"); assignChar("left", "titan");
assignChar("right", "nova"); assignChar("right", "ace"); assignChar("right", "pulse");
updateHud(); syncText(); reset(); render(); requestAnimationFrame(loop);
