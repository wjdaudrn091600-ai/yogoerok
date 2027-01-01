// ===== 수집품 (사용자 요청 11-10) =====
// 칭호 30 (가챠 10 · 미션 10 · 특수 5 · 스토리 5)
// 아티팩트 55 (가챠 15 · 미션 20 · 특수 10 = 45, + 스토리 10 — 스토리 진행으로만 얻음, 효과는 모든 모드)
// 펫 40 (가챠 10 · 미션 15 · 특수 5 · 랜덤 드롭 5 · 스토리 5)
// how: gacha 가챠 / mission 미션 / special 특수 미션 / story 스토리 / drop 랜덤 획득.  c: 조건 { stat, n, text }
const HOW_NAME = { gacha: "뽑기", mission: "임무", special: "특수 임무", story: "스토리", drop: "랜덤 획득", secret: "숨은 보상", shop: "등불 상점" };
const A_ = (name, rar, desc, m, how, c, en) => ({ name, rar, desc, m, how, c, en, img: null });
const ARTIFACTS = {
  // --- 가챠 15 ---
  a_whet: A_("숫돌", 1, "공격력 +6%", { atk: 0.06 }, "gacha", null, "a whetstone with a sharp blade edge"),
  a_sandal: A_("짚신", 1, "이동 속도 +7%", { spd: 0.07 }, "gacha", null, "a pair of woven straw sandals"),
  a_pouch: A_("약초 주머니", 1, "최대 체력 +8%", { hp: 0.08 }, "gacha", null, "a cloth pouch of healing herbs"),
  a_coin: A_("복 엽전", 1, "엽전 획득 +20%", { gold: 0.2 }, "gacha", null, "an old Korean brass coin with a square hole on a red string"),
  a_badge: A_("포졸 패", 1, "받는 피해 -5%", { dr: 0.05 }, "gacha", null, "a wooden Joseon guard identification tag"),
  a_wick: A_("긴 심지", 2, "시야 밝기 +25%, 치명타 +4%", { light: 0.25, crit: 0.04 }, "gacha", null, "a long glowing lantern wick on a small brass holder"),
  a_scroll: A_("병법서", 2, "기술 대기 -8%", { cdr: 0.08 }, "gacha", null, "a rolled ancient war strategy scroll"),
  a_talis: A_("호신 부적", 2, "방마다 체력 10% 보호막", { shieldRoom: 0.1 }, "gacha", null, "a yellow paper protective talisman with red ink"),
  a_bell: A_("풍경", 2, "공격 속도 +10%", { as: 0.1 }, "gacha", null, "a bronze temple wind chime bell"),
  a_charm: A_("노리개", 2, "치명타 +7%", { crit: 0.07 }, "gacha", null, "a colorful Korean norigae tassel ornament with jade"),
  a_mirror: A_("청동 거울", 3, "맞으면 공격자에게 120% 반사, 받는 피해 -5%", { thorns: 1.2, dr: 0.05 }, "gacha", null, "an ancient round bronze mirror with engraved patterns"),
  a_fang: A_("범 송곳니", 3, "치명타 피해 +30%, 치명타 +5%", { critdmg: 0.3, crit: 0.05 }, "gacha", null, "a large tiger fang necklace"),
  a_pearl: A_("여의주", 3, "비기 대기 -18%, 기술 대기 -5%", { ultcd: 0.18, cdr: 0.05 }, "gacha", null, "a glowing dragon pearl orb with swirling mist"),
  a_crown: A_("금관", 4, "공격력 +15%, 최대 체력 +15%, 엽전 +25%", { atk: 0.15, hp: 0.15, gold: 0.25 }, "gacha", null, "a Silla golden crown with jade ornaments"),
  a_wing: A_("삼족오 깃", 4, "한 판에 한 번 쓰러져도 체력 45%로 일어남", { revive: 1 }, "gacha", null, "a glowing golden feather of the three-legged sun crow"),
  // --- 미션 20 ---
  a_arrowhead: A_("사냥꾼 화살촉", 1, "공격력 +5%", { atk: 0.05 }, "mission", { stat: "kills", n: 100, text: "요괴 100마리" }, "an iron arrowhead on a leather cord"),
  a_skullneck: A_("해골 목걸이", 2, "치명타 +5%", { crit: 0.05 }, "mission", { stat: "kills", n: 500, text: "요괴 500마리" }, "a necklace of small carved bone skulls"),
  a_hundred: A_("천인참 칼날", 3, "공격력 +12%", { atk: 0.12 }, "mission", { stat: "kills", n: 2000, text: "요괴 2000마리" }, "a broken legendary sword blade glowing red"),
  a_horn: A_("우두머리의 뿔", 2, "우두머리에게 주는 피해 +10%", { bossDmg: 0.1 }, "mission", { stat: "bosses", n: 5, text: "우두머리 5마리" }, "a large curved demon horn"),
  a_warhorn: A_("왕의 뿔피리", 3, "우두머리 피해 +20%, 공격력 +5%", { bossDmg: 0.2, atk: 0.05 }, "mission", { stat: "bosses", n: 20, text: "우두머리 20마리" }, "an ornate royal war horn with gold bands"),
  a_staff: A_("나그네 지팡이", 1, "이동 속도 +8%", { spd: 0.08 }, "mission", { stat: "rooms", n: 50, text: "방 50개 정리" }, "a gnarled wooden traveler's walking staff with a gourd"),
  a_map: A_("미궁 지도", 2, "이동 +10%, 기술 대기 -5%", { spd: 0.1, cdr: 0.05 }, "mission", { stat: "rooms", n: 200, text: "방 200개 정리" }, "an old rolled parchment dungeon map"),
  a_woodsword: A_("수련 목검", 1, "공격 속도 +8%", { as: 0.08 }, "mission", { stat: "maxLevel", n: 15, text: "한 판 레벨 15" }, "a wooden practice sword"),
  a_beads: A_("깨달음 염주", 2, "기술 대기 -10%", { cdr: 0.1 }, "mission", { stat: "maxLevel", n: 30, text: "한 판 레벨 30" }, "a Buddhist prayer bead bracelet glowing softly"),
  a_hourglass: A_("무한 모래시계", 2, "비기 대기 -10%", { ultcd: 0.1 }, "mission", { stat: "endlessBest", n: 15, text: "무한의 방 15번째 방" }, "an ornate hourglass with glowing sand"),
  a_lamp: A_("끝없는 등잔", 3, "밝기 +30%, 초당 체력 0.3% 회복", { light: 0.3, regen: 0.003 }, "mission", { stat: "endlessBest", n: 40, text: "무한의 방 40번째 방" }, "a small clay oil lamp with an eternal flame"),
  a_gloves: A_("결투 장갑", 1, "치명타 +6%", { crit: 0.06 }, "mission", { stat: "duelWins", n: 3, text: "1대1 대전 3승" }, "a pair of leather dueling gauntlets"),
  a_belt: A_("승자의 띠", 3, "공격력 +8%, 최대 체력 +8%", { atk: 0.08, hp: 0.08 }, "mission", { stat: "duelWins", n: 12, text: "1대1 대전 12승" }, "a champion's red silk belt with a gold buckle"),
  a_luckcharm: A_("뽑기 행운 부적", 2, "엽전 +25%, 은전 드롭 +10%", { gold: 0.25, coinLuck: 0.1 }, "mission", { stat: "pulls", n: 30, text: "뽑기 30번" }, "a lucky golden pig charm"),
  a_box: A_("수집가 상자", 1, "최대 체력 +10%", { hp: 0.1 }, "mission", { stat: "charsOwned", n: 6, text: "영웅 6명" }, "a lacquered mother-of-pearl treasure box"),
  a_banner: A_("영웅의 깃발", 3, "공격력 +7%, 받는 피해 -5%", { atk: 0.07, dr: 0.05 }, "mission", { stat: "charsOwned", n: 12, text: "영웅 12명" }, "a small heroic war banner with a tiger emblem"),
  a_mark: A_("정예 사냥 표식", 2, "치명타 피해 +25%", { critdmg: 0.25 }, "mission", { stat: "elites", n: 30, text: "정예 요괴 30마리" }, "a carved bone hunting mark token with claw scratches"),
  a_key: A_("보물 사냥꾼 열쇠", 2, "엽전 +30%, 은전 드롭 +15%", { gold: 0.3, coinLuck: 0.15 }, "mission", { stat: "chests", n: 20, text: "보물상자 20개" }, "an ornate golden treasure key"),
  a_book: A_("기술 수련서", 2, "기술 대기 -7%", { cdr: 0.07 }, "mission", { stat: "skillsUsed", n: 500, text: "기술 500번 사용" }, "a thick martial arts technique manual book"),
  a_knot: A_("동료의 매듭", 1, "초당 체력 0.2% 회복, 최대 체력 +6%", { regen: 0.002, hp: 0.06 }, "mission", { stat: "multiPlays", n: 3, text: "멀티 3번" }, "a Korean decorative maedeup friendship knot"),
  // --- 특수 미션 10 ---
  a_jade: A_("무결의 옥", 3, "받는 피해 -10%", { dr: 0.1 }, "special", { stat: "noHitFloor", n: 1, text: "맞지 않고 관문 끝내기" }, "a flawless white jade disc"),
  a_bloodoath: A_("피의 서약", 3, "피해의 4% 흡혈", { ls: 0.04 }, "special", { stat: "bossLowHp", n: 1, text: "체력 15% 이하로 우두머리 처치" }, "a blood-red oath dagger"),
  a_galebell: A_("질풍 방울", 3, "이동 +10%, 공격 속도 +8%", { spd: 0.1, as: 0.08 }, "special", { stat: "fastClear", n: 3, text: "10초 안에 방 정리 3번" }, "a silver bell with wind swirls"),
  a_ironheart: A_("강철 심장", 3, "최대 체력 +15%", { hp: 0.15 }, "special", { stat: "bossHighHp", n: 3, text: "체력 60% 이상으로 우두머리 3번" }, "a glowing iron heart amulet"),
  a_sunmirror: A_("태양 거울", 4, "공격력 +10%, 치명타 +5%", { atk: 0.1, crit: 0.05 }, "special", { stat: "storyClear", n: 1, text: "스토리 완료" }, "a radiant golden sun mirror"),
  a_undying: A_("불사의 깃", 4, "한 판에 한 번 쓰러져도 일어남", { revive: 1 }, "special", { stat: "deaths", n: 10, text: "10번 쓰러지기" }, "a phoenix feather wrapped in red thread"),
  a_drumstick: A_("천둥 북채", 4, "치명타 때 번개가 3명에게 튐", { critArc: 1 }, "special", { stat: "endlessBest", n: 30, text: "무한의 방 30번째 방" }, "a pair of thunder drumsticks crackling with lightning"),
  a_corpseflower: A_("시체꽃", 3, "적이 죽을 때 주변 100% 폭발", { corpse: 1 }, "special", { stat: "kills", n: 1000, text: "요괴 1000마리" }, "an eerie dark red corpse flower"),
  a_reaperclaw: A_("사신의 손톱", 4, "체력 8% 이하 적을 25% 확률로 즉시 처치", { execute: 0.08 }, "special", { stat: "bosses", n: 30, text: "우두머리 30마리" }, "a long black reaper claw"),
  a_echobell: A_("메아리 종", 4, "기술 사용 시 15% 확률로 대기 초기화", { echo: 0.15 }, "special", { stat: "skillsUsed", n: 2000, text: "기술 2000번 사용" }, "a temple bell emitting glowing sound rings"),
  // --- 스토리 10 (스토리 진행으로만 얻음, 효과는 모든 모드) ---
  s_bless: A_("달래 할멈의 부적", 2, "최대 체력 +10%, 초당 체력 0.3% 회복", { hp: 0.1, regen: 0.003 }, "story", { stat: "story_start", n: 1, text: "스토리 시작" }, "an old grandmother's handmade cloth charm"),
  s_shard: A_("깨진 등잔 조각", 2, "공격력 +8%, 밝기 +20%", { atk: 0.08, light: 0.2 }, "story", { stat: "story_boss1", n: 1, text: "1장 우두머리" }, "a cracked lantern glass shard glowing amber"),
  s_helm: A_("서리 장군 투구", 3, "받는 피해 -10%, 최대 체력 +8%", { dr: 0.1, hp: 0.08 }, "story", { stat: "story_boss2", n: 1, text: "2장 우두머리" }, "a frost general's ice-covered helmet"),
  s_chain: A_("불꽃 귀신의 사슬", 3, "공격력 +14%, 기본 공격 불태움", { atk: 0.14, burn: 1 }, "story", { stat: "story_boss3", n: 1, text: "3장 우두머리" }, "a burning chain wreathed in flames"),
  s_toadcrown: A_("두꺼비 왕관", 3, "흡혈 3%, 최대 체력 +10%", { ls: 0.03, hp: 0.1 }, "story", { stat: "story_boss4", n: 1, text: "4장 우두머리" }, "a small slimy golden toad king crown"),
  s_ledger: A_("염라의 명부", 4, "체력 10% 이하 적 25% 확률 즉시 처치, 치명타 +6%", { execute: 0.1, crit: 0.06 }, "story", { stat: "story_boss5", n: 1, text: "5장 우두머리" }, "the underworld king's black ledger book with purple flames"),
  s_oil: A_("훔친 등기름", 2, "공격 속도 +8%, 초당 체력 0.3% 회복", { as: 0.08, regen: 0.003 }, "story", { stat: "storyMini", n: 3, text: "스토리 중간 우두머리 3마리" }, "a small jar of stolen lamp oil"),
  s_mask: A_("도깨비 탈", 3, "치명타 +10%, 엽전 +15%", { crit: 0.1, gold: 0.15 }, "story", { stat: "storyMini", n: 8, text: "스토리 중간 우두머리 8마리" }, "a red Korean dokkaebi goblin mask"),
  s_wing: A_("반디의 날개", 2, "이동 속도 +8%", { spd: 0.08 }, "story", { stat: "story_floor2", n: 1, text: "스토리 2장 도달" }, "a pair of tiny glowing firefly wings"),
  s_gat: A_("무영의 갓", 4, "공격력 +12%, 최대 체력 +12%, 받는 피해 -6%", { atk: 0.12, hp: 0.12, dr: 0.06 }, "story", { stat: "storyClear", n: 2, text: "스토리 2번 완료" }, "a traditional Korean black horsehair gat hat"),
};
const ART_KEYS = Object.keys(ARTIFACTS);
const isStoryArt = (k) => ARTIFACTS[k] && ARTIFACTS[k].how === "story";

// 펫 40
const P_ = (name, rar, desc, pet, m, how, c, en) => ({ name, rar, desc, pet, m: m || null, how, c, en, img: null });
const PETS = {
  // --- 가챠 10 ---
  p_dog: P_("삽살이", 1, "1.4초마다 물기 (공격력 50%)", { kind: "melee", t: 1.4, d: 0.5 }, null, "gacha", null, "a cute fluffy Korean sapsali shaggy dog puppy"),
  p_cat: P_("고양이 나비", 1, "엽전 +25%, 가끔 엽전 물어옴", { kind: "gold", t: 6 }, { gold: 0.25 }, "gacha", null, "a cute chubby orange tabby cat with a tiny coin pouch"),
  p_bird: P_("까치", 2, "1.1초마다 깃털 (공격력 55%)", { kind: "shoot", t: 1.1, d: 0.55 }, null, "gacha", null, "a cute small Korean magpie bird"),
  p_turtle: P_("돌거북", 2, "받는 피해 -8%, 10초마다 보호막 6%", { kind: "shield", t: 10, v: 0.06 }, { dr: 0.08 }, "gacha", null, "a cute small stone-shelled turtle"),
  p_goblin: P_("꼬마 도깨비", 3, "2초마다 방망이 폭발 (120%), 은전 드롭 +30%", { kind: "slam", t: 2, d: 1.2 }, { coinLuck: 0.3 }, "gacha", null, "a cute tiny Korean dokkaebi goblin with a club"),
  p_fox: P_("아기 여우", 3, "0.9초마다 여우불 (60%, 따라감)", { kind: "shoot", t: 0.9, d: 0.6, home: true }, null, "gacha", null, "a cute baby fox with two tails and a blue flame"),
  p_dragon: P_("아기 이무기", 4, "1.2초마다 여의주 빛 (90%), 공격력 +6%", { kind: "shoot", t: 1.2, d: 0.9, pierce: true }, { atk: 0.06 }, "gacha", null, "a cute baby imugi serpent dragon holding a pearl"),
  p_haetae: P_("아기 해태", 4, "8초마다 보호막 10%, 공격력 +5%", { kind: "shield", t: 8, v: 0.1 }, { atk: 0.05 }, "gacha", null, "a cute baby haetae, the Korean lion-like guardian beast with a horn"),
  p_phoenix: P_("봉황 병아리", 4, "6초마다 체력 6% 회복", { kind: "heal", t: 6, v: 0.06 }, null, "gacha", null, "a cute baby phoenix chick with rainbow flame feathers"),
  p_girin: P_("아기 기린", 3, "8초마다 체력 5% 회복 + 보호막 5%", { kind: "heal", t: 8, v: 0.05, sh: 0.05 }, { hp: 0.05 }, "gacha", null, "a cute baby qilin"),
  p_bulgasari: P_("아기 불가사리", 3, "받는 피해 -10%, 2초마다 땅 내려치기 (110%)", { kind: "slam", t: 2, d: 1.1 }, { dr: 0.1 }, "gacha", null, "a cute baby bulgasari"),
  p_samjok: P_("아기 삼족오", 4, "1초마다 태양 깃털 (80%, 꿰뚫음), 치명타 +5%", { kind: "shoot", t: 1.0, d: 0.8, pierce: true }, { crit: 0.05 }, "gacha", null, "a cute baby three-legged sun crow"),
  // 숨은 우두머리 펫 (11-12): 층 우두머리 100번 처치 — 얻기 전에는 목록·미션에 안 보임
  p_bossking: P_("꼬마 도깨비 왕", 4, "공격력 +10%, 2초마다 방망이 내려치기 (주변 150%·기절)", { kind: "slam", t: 2, d: 1.5, stun: 0.5 }, { atk: 0.1 }, "secret", { stat: "floorBossKills", n: 100, text: "장 우두머리 100번 처치" }, "a cute chibi baby version of the Shadow Dokkaebi King: tiny horned dokkaebi with a broken black gat hat, black robe and a little studded club with violet dokkaebi-fire"),
  p_yongma: P_("아기 용마", 4, "이동 속도 +12%, 1.6초마다 번개 사슬 4명 (70%)", { kind: "chain", t: 1.6, d: 0.7 }, { spd: 0.12 }, "gacha", null, "a cute baby dragon-horse"),
  p_whitetiger: P_("백호 새끼", 3, "1초마다 할퀴기 (공격력 90%)", { kind: "melee", t: 1.0, d: 0.9 }, null, "gacha", null, "a cute white tiger cub with blue stripes"),
  // --- 미션 15 ---
  p_squirrel: P_("다람쥐", 1, "엽전 +15%, 가끔 엽전 물어옴", { kind: "gold", t: 7 }, { gold: 0.15 }, "mission", { stat: "kills", n: 100, text: "요괴 100마리" }, "a cute chipmunk holding an acorn"),
  p_owl: P_("부엉이", 1, "1.3초마다 깃털 (공격력 45%)", { kind: "shoot", t: 1.3, d: 0.45 }, null, "mission", { stat: "rooms", n: 50, text: "방 50개" }, "a cute round horned owl"),
  p_mole: P_("두더지", 1, "엽전 +20%", { kind: "gold", t: 5 }, { gold: 0.2 }, "mission", { stat: "chests", n: 10, text: "보물상자 10개" }, "a cute mole with tiny goggles and a shovel"),
  p_firefly: P_("반딧불이", 1, "밝기 +30%, 1.5초마다 빛 (40%)", { kind: "shoot", t: 1.5, d: 0.4, home: true }, { light: 0.3 }, "mission", { stat: "skillsUsed", n: 100, text: "기술 100번" }, "a cute big glowing firefly"),
  p_goose: P_("거위", 2, "1.2초마다 쪼기 (공격력 60%)", { kind: "melee", t: 1.2, d: 0.6 }, null, "mission", { stat: "endlessBest", n: 10, text: "무한의 방 10번째 방" }, "a cute angry white goose"),
  p_rabbit: P_("옥토끼", 2, "이동 속도 +8%", { kind: "none" }, { spd: 0.08 }, "mission", { stat: "maxLevel", n: 10, text: "한 판 레벨 10" }, "a cute jade moon rabbit with a pestle"),
  p_raccoon: P_("너구리", 2, "은전 드롭 +20%", { kind: "gold", t: 8 }, { coinLuck: 0.2 }, "mission", { stat: "pulls", n: 20, text: "뽑기 20번" }, "a cute raccoon dog (neoguri) with a leaf on its head"),
  p_otter: P_("수달", 2, "1초마다 조약돌 (공격력 50%)", { kind: "shoot", t: 1.0, d: 0.5 }, null, "mission", { stat: "rooms", n: 150, text: "방 150개" }, "a cute river otter holding a pebble"),
  p_crane: P_("두루미", 3, "7초마다 체력 5% 회복", { kind: "heal", t: 7, v: 0.05 }, null, "mission", { stat: "bosses", n: 12, text: "우두머리 12마리" }, "a cute red-crowned crane chick"),
  p_bear: P_("반달곰 새끼", 3, "2.2초마다 땅 내려치기 (130%)", { kind: "slam", t: 2.2, d: 1.3 }, null, "mission", { stat: "kills", n: 800, text: "요괴 800마리" }, "a cute Asiatic black bear cub with a white moon mark"),
  p_hawk: P_("송골매", 3, "0.8초마다 급강하 (공격력 55%)", { kind: "shoot", t: 0.8, d: 0.55 }, null, "mission", { stat: "elites", n: 20, text: "정예 20마리" }, "a cute small falcon"),
  p_deer: P_("꽃사슴", 2, "초당 체력 0.3% 회복", { kind: "none" }, { regen: 0.003 }, "mission", { stat: "charsOwned", n: 5, text: "영웅 5명" }, "a cute spotted fawn with flowers"),
  p_boar: P_("아기 멧돼지", 2, "1.1초마다 들이받기 (70%)", { kind: "melee", t: 1.1, d: 0.7 }, null, "mission", { stat: "kills", n: 300, text: "요괴 300마리" }, "a cute striped baby wild boar"),
  p_bat: P_("꼬마 박쥐", 2, "흡혈 2%, 1.2초마다 물기 (45%)", { kind: "shoot", t: 1.2, d: 0.45, home: true }, { ls: 0.02 }, "mission", { stat: "skillsUsed", n: 300, text: "기술 300번" }, "a cute little fruit bat"),
  p_monkey: P_("원숭이", 2, "1초마다 열매 던지기 (50%)", { kind: "shoot", t: 1.0, d: 0.5 }, null, "mission", { stat: "elites", n: 8, text: "정예 8마리" }, "a cute little monkey holding a peach"),
  // --- 특수 미션 5 ---
  p_firefox: P_("불여우", 4, "0.8초마다 불꽃 (70%, 불태움)", { kind: "shoot", t: 0.8, d: 0.7, burn: true, home: true }, null, "special", { stat: "noHitFloor", n: 1, text: "맞지 않고 관문 끝내기" }, "a cute fire fox made of flames"),
  p_icesprite: P_("얼음 정령", 4, "3초마다 주변 적 1초 얼림", { kind: "freeze", t: 3, d: 0.4 }, null, "special", { stat: "bossHighHp", n: 2, text: "체력 60% 이상으로 우두머리 2번" }, "a cute small ice spirit made of crystals"),
  p_thunderbird: P_("번개 새", 4, "1.6초마다 번개 사슬 4명 (60%)", { kind: "chain", t: 1.6, d: 0.6 }, null, "special", { stat: "fastClear", n: 5, text: "10초 안에 방 정리 5번" }, "a cute thunderbird chick crackling with lightning"),
  p_shadowcat: P_("그림자 고양이", 4, "치명타 +8%, 치명타 피해 +20%", { kind: "melee", t: 1.0, d: 0.6 }, { crit: 0.08, critdmg: 0.2 }, "special", { stat: "bossLowHp", n: 2, text: "체력 15% 이하로 우두머리 2번" }, "a cute black shadow cat with glowing purple eyes"),
  p_goldtoad: P_("황금 두꺼비", 4, "엽전 +50%, 은전 드롭 +30%", { kind: "gold", t: 4 }, { gold: 0.5, coinLuck: 0.3 }, "special", { stat: "endlessBest", n: 35, text: "무한의 방 35번째 방" }, "a cute golden toad sitting on coins"),
  // --- 랜덤 획득 5 (몬스터 0.2% · 정예 2% · 우두머리 5%) ---
  p_wisp: P_("도깨비불 정령", 2, "1초마다 불씨 (50%, 따라감)", { kind: "shoot", t: 1.0, d: 0.5, home: true }, null, "drop", null, "a cute tiny blue dokkaebi fire spirit"),
  p_skeldog: P_("해골 강아지", 2, "1.2초마다 물기 (65%)", { kind: "melee", t: 1.2, d: 0.65 }, null, "drop", null, "a cute little skeleton puppy"),
  p_slime: P_("아기 점액", 2, "9초마다 보호막 7%", { kind: "shield", t: 9, v: 0.07 }, null, "drop", null, "a cute tiny purple slime blob"),
  p_batfairy: P_("박쥐 요정", 3, "흡혈 3%", { kind: "none" }, { ls: 0.03 }, "drop", null, "a cute bat fairy with tiny wings"),
  p_stonespirit: P_("돌 정령", 3, "받는 피해 -10%", { kind: "none" }, { dr: 0.1 }, "drop", null, "a cute small stone golem spirit with glowing runes"),
  // --- 스토리 5 ---
  p_bandi: P_("반디", 2, "밝기 +40%, 1.3초마다 빛 (50%)", { kind: "shoot", t: 1.3, d: 0.5, home: true }, { light: 0.4 }, "story", { stat: "story_start", n: 1, text: "스토리 시작" }, "a cute glowing firefly spirit girl, tiny"),
  p_halmicat: P_("할멈의 고양이", 2, "8초마다 체력 4% 회복", { kind: "heal", t: 8, v: 0.04 }, null, "story", { stat: "story_boss1", n: 1, text: "1장 우두머리" }, "a cute old grey cat wearing a tiny hanbok vest"),
  p_frostfox: P_("서리 여우", 3, "3.5초마다 주변 적 얼림", { kind: "freeze", t: 3.5, d: 0.3 }, null, "story", { stat: "story_boss2", n: 1, text: "2장 우두머리" }, "a cute frost fox with icy blue fur"),
  p_salamander: P_("화염 도롱뇽", 3, "0.9초마다 불꽃 (60%, 불태움)", { kind: "shoot", t: 0.9, d: 0.6, burn: true }, null, "story", { stat: "story_boss3", n: 1, text: "3장 우두머리" }, "a cute fire salamander with glowing lava spots"),
  p_crow: P_("저승 까마귀", 4, "1.4초마다 번개 사슬 5명 (70%)", { kind: "chain", t: 1.4, d: 0.7, n: 5 }, { crit: 0.05 }, "story", { stat: "story_boss5", n: 1, text: "5장 우두머리" }, "a cute underworld crow with purple soul flames"),
};
const PET_KEYS = Object.keys(PETS);
const PET_DROP = { mob: 0.002, elite: 0.02, boss: 0.05 };

// 칭호 30
const T_ = (name, rar, desc, m, how, c) => ({ name, rar, desc, m, how, c });
const TITLES = {
  // --- 가챠 10 ---
  t_walker: T_("어둠 걷는 자", 1, "이동 속도 +4%", { spd: 0.04 }, "gacha"),
  t_lucky: T_("운수 좋은 날", 1, "엽전 +15%", { gold: 0.15 }, "gacha"),
  t_iron: T_("무쇠 심장", 1, "받는 피해 -3%", { dr: 0.03 }, "gacha"),
  t_swift: T_("번개 손", 2, "공격 속도 +7%", { as: 0.07 }, "gacha"),
  t_sage: T_("도를 깨친 자", 2, "기술 대기 -6%", { cdr: 0.06 }, "gacha"),
  t_hawk: T_("매의 눈동자", 2, "치명타 +5%", { crit: 0.05 }, "gacha"),
  t_lamp: T_("꺼지지 않는 등불", 2, "초당 체력 0.2% 회복, 밝기 +15%", { regen: 0.002, light: 0.15 }, "gacha"),
  t_coin: T_("엽전 부자", 3, "엽전 +30%, 은전 드롭 +15%", { gold: 0.3, coinLuck: 0.15 }, "gacha"),
  t_storm: T_("폭풍을 부르는 자", 3, "비기 대기 -12%", { ultcd: 0.12 }, "gacha"),
  t_heaven: T_("하늘이 고른 자", 4, "공격력 +8%, 치명타 +5%, 치명타 피해 +15%", { atk: 0.08, crit: 0.05, critdmg: 0.15 }, "gacha"),
  // --- 미션 10 ---
  t_first: T_("첫 사냥꾼", 1, "공격력 +3%", { atk: 0.03 }, "mission", { stat: "kills", n: 50, text: "요괴 50마리" }),
  t_hundred: T_("백인참", 2, "공격력 +5%", { atk: 0.05 }, "mission", { stat: "kills", n: 500, text: "요괴 500마리" }),
  t_slayer: T_("우두머리 잡는 자", 3, "우두머리에게 주는 피해 +15%", { bossDmg: 0.15 }, "mission", { stat: "bosses", n: 10, text: "우두머리 10마리" }),
  t_explorer: T_("미궁 탐험가", 2, "이동 +5%, 엽전 +10%", { spd: 0.05, gold: 0.1 }, "mission", { stat: "rooms", n: 100, text: "방 100개" }),
  t_veteran: T_("백전노장", 3, "최대 체력 +8%", { hp: 0.08 }, "mission", { stat: "maxLevel", n: 25, text: "한 판 레벨 25" }),
  t_endless: T_("끝없는 도전자", 3, "비기 대기 -8%, 공격력 +4%", { ultcd: 0.08, atk: 0.04 }, "mission", { stat: "endlessBest", n: 25, text: "무한의 방 25번째 방" }),
  t_duelist: T_("결투의 달인", 3, "치명타 +6%", { crit: 0.06 }, "mission", { stat: "duelWins", n: 10, text: "1대1 10승" }),
  t_collector: T_("수집가", 2, "은전 드롭 +15%", { coinLuck: 0.15 }, "mission", { stat: "charsOwned", n: 10, text: "영웅 10명" }),
  t_gambler: T_("뽑기의 신", 3, "엽전 +20%, 은전 드롭 +10%", { gold: 0.2, coinLuck: 0.1 }, "mission", { stat: "pulls", n: 100, text: "뽑기 100번" }),
  t_together: T_("함께하는 등불", 2, "초당 체력 0.3% 회복", { regen: 0.003 }, "mission", { stat: "multiPlays", n: 5, text: "멀티 5번" }),
  // --- 특수 미션 5 ---
  t_flawless: T_("무결", 4, "받는 피해 -8%", { dr: 0.08 }, "special", { stat: "noHitFloor", n: 3, text: "맞지 않고 관문 3번" }),
  t_brink: T_("벼랑 끝의 승리", 4, "흡혈 3%, 공격력 +5%", { ls: 0.03, atk: 0.05 }, "special", { stat: "bossLowHp", n: 3, text: "체력 15% 이하로 우두머리 3번" }),
  t_gale: T_("질풍", 3, "이동 +8%, 공격 속도 +6%", { spd: 0.08, as: 0.06 }, "special", { stat: "fastClear", n: 10, text: "10초 안에 방 정리 10번" }),
  t_unyielding: T_("불굴", 3, "최대 체력 +10%", { hp: 0.1 }, "special", { stat: "deaths", n: 20, text: "20번 쓰러지기" }),
  t_legend: T_("전설의 사냥꾼", 4, "치명타 피해 +30%", { critdmg: 0.3 }, "special", { stat: "elites", n: 100, text: "정예 100마리" }),
  // --- 스토리 5 ---
  // 요괴록 도감 층 완성 (11-12)
  t_dex1: T_("석굴의 기록자", 2, "공격력 +4%", { atk: 0.04 }, "special", { stat: "dex_f1", n: 11, text: "1·2장 도감 11종 완성" }),
  t_dex2: T_("서리의 기록자", 2, "최대 체력 +4%", { hp: 0.04 }, "special", { stat: "dex_f2", n: 11, text: "3장 도감 11종 완성" }),
  t_dex3: T_("불길의 기록자", 3, "공격력 +5%", { atk: 0.05 }, "special", { stat: "dex_f3", n: 11, text: "4장 도감 11종 완성" }),
  t_dex4: T_("늪의 기록자", 3, "치명타 +5%", { crit: 0.05 }, "special", { stat: "dex_f4", n: 11, text: "5장 도감 11종 완성" }),
  t_dex5: T_("요괴록의 주인", 4, "공격력 +8%, 최대 체력 +8%", { atk: 0.08, hp: 0.08 }, "special", { stat: "dexAll", n: 55, text: "요괴록 도감 55종 채우기" }),
  t_patron: T_("등불 후원자", 1, "능력치 없음 — 만든 이를 응원한 표식", {}, "shop", { stat: "patron", n: 1, text: "등불 후원" }), // 11-22 응원 상품
  t_cbt: T_("첫 등불 길잡이", 3, "엽전 +10%, 이동 속도 +3%", { gold: 0.1, spd: 0.03 }, "special", { stat: "cbtDays", n: 14, text: "시험판 14일 출석" }), // 11-22 CBT 참여 보상
  t_new: T_("초보 토벌꾼", 1, "최대 체력 +3%", { hp: 0.03 }, "story", { stat: "story_start", n: 1, text: "스토리 시작" }),
  t_cave: T_("석굴을 지난 자", 2, "받는 피해 -4%", { dr: 0.04 }, "story", { stat: "story_floor2", n: 1, text: "스토리 2장 도달" }),
  t_flame: T_("불길을 넘은 자", 3, "공격력 +6%", { atk: 0.06 }, "story", { stat: "story_floor4", n: 1, text: "스토리 4장 도달" }),
  t_dawn: T_("새벽을 연 사람", 4, "치명타 +6%, 치명타 피해 +25%", { crit: 0.06, critdmg: 0.25 }, "story", { stat: "storyClear", n: 1, text: "스토리 완료" }),
  t_king: T_("미궁의 왕", 4, "공격력 +8%, 최대 체력 +8%, 기술 대기 -6%", { atk: 0.08, hp: 0.08, cdr: 0.06 }, "story", { stat: "storyClear", n: 3, text: "스토리 3번 완료" }),
};
const TITLE_KEYS = Object.keys(TITLES);
const gachaPool = (T) => Object.keys(T).filter((k) => T[k].how === "gacha");

for (const k of ART_KEYS) ARTIFACTS[k].img = "ic_" + k;
for (const k of PET_KEYS) PETS[k].img = "ic_" + k;

// 11-20 설명 글 컨셉 대개편 (gen_concept_text.py 가 만듦 — 직접 고치지 말고 캐시 수정 뒤 다시 실행)
const CONCEPT_TEXT = {
"boon:evo_atk": {
"name": "청룡언월 각성",
"lore": "사흘 벼린 칼날에 마침내 청룡이 내려앉았다 하지.",
"desc": "공격력 +25%, 치명타 피해 +25%"
},
"boon:evo_hp": {
"name": "해태 가죽 각성",
"lore": "불을 먹는 해태가 제 가죽을 내주었다는 이야기라.",
"desc": "최대 체력 +25%, 받는 피해 -8%"
},
"boon:evo_crit": {
"name": "삼족오의 눈 각성",
"lore": "해 속 세 발 까마귀의 눈이 깃들면 빗나가는 법이 없다지.",
"desc": "치명타 확률 +10%, 치명타 피해 +30%"
},
"boon:evo_cdr": {
"name": "도사의 부적함 각성",
"lore": "전우치가 두고 간 부적함이라, 주문이 쉴 새 없이 돈다.",
"desc": "기술 대기 -12%, 메아리 +15%"
},
"boon:evo_as": {
"name": "비호의 발톱 각성",
"lore": "날아다니는 범의 발톱이 손끝에 돋았다 하더라.",
"desc": "공격 속도 +30%, 이동 속도 +8%"
},
"boon:evo_regen": {
"name": "천년 산삼 각성",
"lore": "산신령이 숨겨 둔 천년 산삼 한 뿌리라 한다.",
"desc": "초당 체력 0.8% 회복, 최대 체력 +10%"
},
"boon:atk": {
"name": "날 선 칼",
"lore": "대장간 불에 사흘 밤낮 벼려 서슬이 시퍼레진 칼이라 한다.",
"desc": "공격력 +12%"
},
"boon:hp": {
"name": "두꺼운 갑옷",
"lore": "산군의 발톱도 튕겨냈다는 쇠비늘 갑옷이 고갯마루에 전하지.",
"desc": "최대 체력 +15%"
},
"boon:spd": {
"name": "바람 신발",
"lore": "신고 달리면 한양 천 리도 하룻밤이라 하더라.",
"desc": "이동 속도 +10%"
},
"boon:as": {
"name": "가벼운 손",
"lore": "소매 속에서 손이 먼저 나간다더니 눈 깜짝할 새였지.",
"desc": "기본 공격 속도 +15%"
},
"boon:crit": {
"name": "매의 눈",
"lore": "백 걸음 밖 반딧불도 놓치지 않는 매의 눈이라 하지.",
"desc": "치명타 확률 +8%"
},
"boon:cdr": {
"name": "부적 다발",
"lore": "무당이 붉은 먹으로 쓴 부적 한 다발이면 주문이 절로 돈다.",
"desc": "기술 대기시간 -8%"
},
"boon:dr": {
"name": "돌 피부",
"lore": "돌장승 곁에서 자란 아이는 살갗이 돌 같다지.",
"desc": "받는 피해 -7%"
},
"boon:regen": {
"name": "약초 주머니",
"lore": "산삼 뿌리 말린 약초 주머니를 품으면 상처가 절로 아물더라.",
"desc": "1초마다 최대 체력의 0.4% 회복"
},
"boon:gold": {
"name": "복주머니",
"lore": "복주머니 끈을 맨 날엔 엽전이 비 오듯 쏟아졌다더라.",
"desc": "엽전 획득 +30%"
},
"boon:critdmg": {
"name": "급소 찌르기",
"lore": "급소를 한 번 찔린 귀신은 다시 일어난 적이 없다지.",
"desc": "치명타 확률 +4%, 치명타 피해 +35%"
},
"boon:ls": {
"name": "피의 맹세",
"lore": "피로 맺은 맹세는 어긴 자의 목숨을 가져간다 하지.",
"desc": "준 피해의 4%만큼 체력을 빨아들임"
},
"boon:thorns": {
"name": "가시 갑옷",
"lore": "가시나무 숲에서 갑옷을 지은 대장장이의 손이 성할 날 없었지.",
"desc": "맞으면 때린 요괴에게 내 공격력의 150% 피해"
},
"boon:multi": {
"name": "갈래 기운",
"lore": "한 줄기 기운이 갈래갈래 흩어져 날아간다 하지.",
"desc": "기본 공격이 한 발 더 나감. 단, 둘 다 같은 적에 맞으면 추가 한 발은 피해가 30%로 줄어듦"
},
"boon:wide": {
"name": "넓은 베기",
"lore": "한 번 휘두르면 풀밭이 눕고 귀신도 물러선다지.",
"desc": "공격·폭발 범위 +18%"
},
"boon:burn": {
"name": "불씨 깃든 칼",
"lore": "도깨비불을 칼날에 앉히면 닿는 것마다 타들어 간다지.",
"desc": "기본 공격에 맞은 적이 불탐. 3초 동안 공격력의 100% 피해"
},
"boon:chill": {
"name": "서릿발 칼",
"lore": "삼동 서릿발을 먹인 칼은 닿기만 해도 몸이 얼어붙는다.",
"desc": "기본 공격에 맞은 적이 1초 동안 35% 느려짐"
},
"boon:shieldRoom": {
"name": "호신 부적",
"lore": "문턱을 넘을 때마다 호신 부적이 은은히 빛났다.",
"desc": "방에 들어갈 때마다 체력 15%만큼 보호막"
},
"boon:ultcd": {
"name": "깨달음",
"lore": "참선 삼 년에 문득 한 소식을 얻으니 천지가 환하더라.",
"desc": "비기 대기 -20%"
},
"boon:arc": {
"name": "꼬리 문 벼락",
"lore": "벼락이 한 놈을 치면 곁의 놈에게 꼬리를 문다지.",
"desc": "치명타가 터지면 번개가 3명에게 튐 (한 명당 공격력의 80%)"
},
"boon:explode": {
"name": "송장 불벼락",
"lore": "한 맺힌 원귀가 스러질 때 송장이 터져 불벼락이 쳤다.",
"desc": "적이 죽으면 터져서 주변에 공격력의 100% 피해"
},
"boon:glass": {
"name": "깨질 옥검",
"lore": "옥으로 빚은 칼은 천하를 가르나 한 번 부딪히면 깨진다지.",
"desc": "공격력 +40%, 받는 피해 +15%"
},
"boon:execute": {
"name": "저승사자 낫",
"lore": "저승사자가 낫을 들면 명이 다한 자는 이름이 지워진다지.",
"desc": "체력 12% 이하 적을 맞힐 때마다 25% 확률로 즉시 처치 (우두머리 제외)"
},
"boon:echo": {
"name": "산울림",
"lore": "빈 골짜기에서 외친 주문이 산울림 되어 되돌아오더라.",
"desc": "기술을 쓸 때 25% 확률로 대기 초기화"
},
"boon:duo_blade": {
"name": "검귀의 눈",
"lore": "칼 쓰는 귀신은 눈빛만으로도 약점을 꿰뚫는다 하지.",
"desc": "[조합] 매의 눈+급소 찌르기 → 치명타 +10%, 치명타 피해 +40%"
},
"boon:duo_thorn": {
"name": "가시 철벽",
"lore": "가시 돋친 성벽 앞에선 호랑이도 꼬리를 말았다지.",
"desc": "[조합] 가시 갑옷+돌 피부 → 받는 피해 -10%, 반사 +100%"
},
"boon:duo_blood": {
"name": "피바람",
"lore": "피비린 바람이 한바탕 불면 칼춤이 멎을 줄 몰랐다지.",
"desc": "[조합] 피의 맹세+가벼운 손 → 피해 흡수 +3%, 공격 속도 +20%"
},
"boon:duo_flame": {
"name": "불꽃 회오리",
"lore": "불길이 칼끝을 타고 돌며 온 들판을 붉게 휩쓸었다지.",
"desc": "[조합] 불씨 깃든 칼+넓은 베기 → 공격력 +15%, 범위 +15%"
},
"boon:duo_sage": {
"name": "도사의 경지",
"lore": "부적과 산울림을 다스리는 도사는 시간마저 접는다지.",
"desc": "[조합] 부적 다발+산울림 → 기술 대기 -10%, 산울림 +10%"
},
"boon:phoenixPerk": {
"name": "봉황 깃털",
"lore": "잿더미 속에서도 다시 날아오른 봉황의 깃털이라지.",
"desc": "한 번 쓰러져도 체력 45%로 일어남"
},
"active:ac_earth_bolt": {
"name": "지신 구슬",
"lore": "지신이 노하면 흙덩이가 솟구쳐 적을 쓰러뜨린다지.",
"desc": "구슬 1발이 각각 220% 피해를 주고 기절시킴"
},
"active:ac_frost_chain": {
"name": "서리 사슬",
"lore": "북녘 원귀가 끌고 다녔다는 얼음 사슬은 한 번 울면 사방이 언다지.",
"desc": "적 5명에게 튀며 각 160%"
},
"active:ac_thunder_ward": {
"name": "벽력 결계",
"lore": "뇌공이 부적 둘레에 벼락을 둘러 사악한 것을 막았다지.",
"desc": "내 자리에 결계를 펼침 (안에서 받는 피해 -28%, 적에게 초당 90%)"
},
"active:ac_wind_dash": {
"name": "질풍 돌격",
"lore": "산바람을 타고 내달리면 고갯길도 한달음이라 하였다.",
"desc": "돌진 200% + 끝에 120% 폭발 · 밀쳐냄"
},
"active:ac_poison_field": {
"name": "독안개",
"lore": "독버섯 숲에서 피어오른 안개는 닿는 이마다 시들게 했다지.",
"desc": "가리킨 곳에 5초간 독안개 (초당 130%)"
},
"active:ac_poison_dash": {
"name": "독무 질주",
"lore": "독사 요괴가 지나간 자리엔 풀도 눕고 냄새만 남았다지.",
"desc": "돌진 200% + 끝에 120% 폭발 · 중독"
},
"active:ac_fire_field": {
"name": "불바다",
"lore": "도깨비불이 번져 한밤 들판이 온통 붉게 타올랐다지.",
"desc": "가리킨 곳에 5초간 불바다 (초당 130%)"
},
"active:ac_wind_beam": {
"name": "바람 가르기",
"lore": "대숲을 가르던 매서운 바람이 한 줄기 칼날이 되었다지.",
"desc": "일직선으로 쏘는 바람줄기 340%"
},
"active:ac_wind_field": {
"name": "돌개바람",
"lore": "고개 너머 돌개바람이 한자리에 눌러앉아 떠나지 않았다지.",
"desc": "가리킨 곳에 5초간 돌개바람 (초당 130%)"
},
"active:ac_light_bolt": {
"name": "서광 구슬",
"lore": "새벽 절집 등불에서 떨어진 빛 한 알이 어둠을 꿰뚫었다지.",
"desc": "구슬 1발 각 220%, 체력 6% 회복"
},
"active:ac_fire_burst": {
"name": "홍염 작렬",
"lore": "성난 불의 요괴가 숨을 몰아 내쉬면 사방이 화르르 탔다지.",
"desc": "주변 240% 폭발 · 불태움"
},
"active:ac_dark_chain": {
"name": "저승 사슬",
"lore": "저승사자의 허리춤에서 풀려난 사슬은 이름을 부르며 따른다지.",
"desc": "적 5명에게 튀며 각 160%"
},
"active:ac_water_chain": {
"name": "물귀신 사슬",
"lore": "깊은 소의 물귀신은 사슬처럼 발목을 휘감아 끌어당긴다지.",
"desc": "적 5명에게 튀며 각 160%"
},
"active:ac_earth_beam": {
"name": "지맥 관통",
"lore": "산맥의 뼈대를 타고 솟은 기운이 한 줄로 땅을 갈랐다지.",
"desc": "일직선으로 쏘는 땅기운 줄기 340%"
},
"active:ac_dark_bolt": {
"name": "흡혼 구슬",
"lore": "굶주린 혼이 뭉친 검은 구슬은 맞은 이의 기운을 빨아 먹는다지.",
"desc": "구슬 1발 각 220% · 피를 빨아 회복"
},
"active:ac_dark_ward": {
"name": "야음 결계",
"lore": "해 진 뒤 무당이 먹물로 금을 그으면 밤이 담이 된다지.",
"desc": "내 자리에 결계를 펼침 (안에서 받는 피해 -28%, 적에게 초당 90%)"
},
"active:ac_poison_beam": {
"name": "독룡 줄기",
"lore": "독룡이 내뱉은 숨결이 한 줄기로 뻗어 숲을 시들게 했다지.",
"desc": "일직선으로 쏘는 독기 줄기 340%"
},
"active:ac_frost_ward": {
"name": "설한 결계",
"lore": "겨울 산신이 눈서리로 둘러친 울타리엔 잡귀도 못 든다지.",
"desc": "내 자리에 결계를 펼침 (안에서 받는 피해 -28%, 적에게 초당 90%)"
},
"active:ac_frost_bless": {
"name": "서리 가호",
"lore": "눈 내린 서낭당 앞에서 빌면 서릿발 같은 기운이 깃든다지.",
"desc": "7초간 공격력 +15%·공격 속도 +10%, 체력 8% 회복"
},
"active:ac_wind_orbit": {
"name": "풍륜 부적",
"lore": "무당이 날린 부적이 바람을 타고 몸을 맴돌았다지.",
"desc": "7초 동안 4개가 몸을 돌며 각 85%"
},
"active:ac_water_dash": {
"name": "급류 돌격",
"lore": "장마철 여울물이 불어나듯 거침없이 몰아쳤다고 전한다.",
"desc": "돌진 200% + 끝에 120% 폭발 · 느려짐·밀쳐냄"
},
"active:ac_earth_burst": {
"name": "땅울음",
"lore": "땅속에 잠자던 지신이 깨어나 발을 구르면 산도 휘청였다지.",
"desc": "주변 240% 폭발 · 기절"
},
"active:ac_thunder_burst": {
"name": "날벼락",
"lore": "하늘이 노하여 내리친 날벼락에 마을 느티나무가 쪼개졌다지.",
"desc": "주변 240% 폭발 · 짧은 기절"
},
"active:ac_dark_field": {
"name": "흑암 늪",
"lore": "달 없는 밤 늪가에 고인 어둠은 발을 붙들고 놓지 않는다지.",
"desc": "가리킨 곳에 5초간 어둠이 깔림 (초당 130%)"
},
"active:ac_dark_rain": {
"name": "먹물비",
"lore": "먹구름 아래 검은 빗방울이 지붕을 두드리면 화를 입는다지.",
"desc": "가리킨 곳 주변에 5번 떨어져 각 170%"
},
"active:ac_water_field": {
"name": "물귀신 늪",
"lore": "비 온 뒤 생긴 웅덩이마다 물귀신이 손을 뻗고 기다린다지.",
"desc": "가리킨 곳에 5초간 물늪이 고임 (초당 130%)"
},
"active:ac_frost_beam": {
"name": "서릿발",
"lore": "한겨울 처마 끝 서릿발이 곧게 뻗어 적을 꿰뚫었다지.",
"desc": "일직선으로 쏘는 서리 줄기 340%"
},
"active:ac_light_burst": {
"name": "해돋이",
"lore": "해돋이 때 절간 종소리와 함께 퍼진 빛이 어둠을 몰아냈다지.",
"desc": "주변 240% 폭발, 체력 6% 회복"
},
"active:ac_thunder_bless": {
"name": "뇌신 가호",
"lore": "뇌신께 정화수를 올리면 번갯불 같은 기운이 깃든다 하였다.",
"desc": "7초간 공격력 +15%·공격 속도 +10%, 체력 8% 회복"
},
"active:ac_soul_burst": {
"name": "혼불 작렬",
"lore": "터져 나온 혼불이 닿으면 낙인처럼 약한 곳이 드러난다지.",
"desc": "주변 240% 폭발 · 받는 피해 +20% 표식"
},
"active:ac_thunder_orbit": {
"name": "뇌공 구슬",
"lore": "뇌공이 구슬을 굴리자 번갯불이 주위를 빙글 맴돌았다지.",
"desc": "7초 동안 4개가 몸을 돌며 각 85%"
},
"active:ac_light_field": {
"name": "달빛 서린 터",
"lore": "보름달이 머문 자리에선 다친 짐승도 상처가 아문다 했지.",
"desc": "가리킨 곳에 5초간 달빛이 고인다 (초당 130%), 체력 6% 회복"
},
"active:ac_soul_orbit": {
"name": "혼불 맴돌이",
"lore": "혼불 네 개가 무당 곁을 맴돌며 밤새 지켰다 하지.",
"desc": "7초 동안 혼불 4개가 돌며 각 85%"
},
"active:ac_light_rain": {
"name": "별똥비",
"lore": "그믐밤 하늘이 갈라지며 별똥이 비처럼 쏟아졌다더라.",
"desc": "가리킨 곳 둘레에 5번 내리꽂혀 각 170%, 체력 6% 회복"
},
"active:ac_dark_beam": {
"name": "먹빛 줄기",
"lore": "붓끝에서 먹 한 획 그으니 어둠이 칼날처럼 곧게 뻗었다.",
"desc": "곧게 뻗는 먹빛 줄기 340%"
},
"active:ac_dark_burst": {
"name": "먹물 터짐",
"lore": "먹물 항아리가 깨지자 어둠이 사방으로 터져 나갔다.",
"desc": "주변 240% 폭발 · 흡혈"
},
"active:ac_dark_dash": {
"name": "그림자 달음",
"lore": "그림자는 주인보다 먼저 달려가 적의 목덜미를 문다.",
"desc": "돌진 200% + 끝에 120% 폭발 · 흡혈"
},
"active:ac_frost_dash": {
"name": "서리 달음",
"lore": "서릿발 밟고 달리면 지나온 길이 하얗게 얼어붙지.",
"desc": "돌진 200% + 끝에 120% 폭발 · 느려짐"
},
"active:ac_light_beam": {
"name": "달빛 줄기",
"lore": "달빛 한 줄기가 귀신 낀 골짜기를 곧게 갈랐다지.",
"desc": "곧게 뻗는 빛줄기 340%, 체력 6% 회복"
},
"active:ac_dark_bless": {
"name": "먹빛 가호",
"lore": "먹빛 두루마기 걸친 무당이 어둠의 가호를 빌었다.",
"desc": "7초 공격력 +15%·공격 속도 +10%, 체력 8% 회복"
},
"active:ac_soul_beam": {
"name": "혼불 줄기",
"lore": "저승길 밝히던 혼불이 한 줄로 모여 적을 꿰뚫었다.",
"desc": "곧게 뻗는 혼불 줄기 340%"
},
"active:ac_poison_bless": {
"name": "독기 가호",
"lore": "독초 달인 물로 부적을 적시면 몸에 독기가 돈다지.",
"desc": "7초 공격력 +15%·공격 속도 +10%, 체력 8% 회복"
},
"active:ac_thunder_field": {
"name": "벼락 서린 터",
"lore": "벼락 맞은 대추나무 아래엔 잡귀가 얼씬도 못 했다.",
"desc": "가리킨 곳에 5초간 벼락이 내린다 (초당 130%)"
},
"active:ac_fire_chain": {
"name": "불똥 사슬",
"lore": "도깨비불이 이 놈 저 놈 옮겨 붙으며 사슬처럼 이어졌다.",
"desc": "적 5명에게 튀며 각 160%"
},
"active:ac_wind_rain": {
"name": "바람 소나기",
"lore": "산마루 회오리가 한바탕 몰아치며 소나기처럼 내리쳤다.",
"desc": "가리킨 곳 둘레에 5번 내리꽂혀 각 170%"
},
"active:ac_earth_bless": {
"name": "지신 가호",
"lore": "산신령께 막걸리 올리니 땅이 든든히 받쳐 주었다.",
"desc": "7초 공격력 +15%·공격 속도 +10%, 체력 8% 회복"
},
"active:ac_earth_field": {
"name": "흙먼지 터",
"lore": "누런 흙먼지가 자욱한 곳엔 발 디딘 요괴가 오래 못 버텼다.",
"desc": "가리킨 곳에 5초간 흙먼지가 인다 (초당 130%)"
},
"active:ac_poison_chain": {
"name": "독기 사슬",
"lore": "독 묻은 침이 이 놈 저 놈 옮겨 가며 퍼져 나갔다.",
"desc": "적 5명에게 튀며 각 160%"
},
"active:ac_soul_bless": {
"name": "혼불 가호",
"lore": "혼불을 입에 머금고 빌면 넋이 한결 가벼워진다지.",
"desc": "7초 공격력 +15%·공격 속도 +10%, 체력 8% 회복"
},
"active:ac_light_chain": {
"name": "달빛 사슬",
"lore": "달빛이 고리처럼 이어져 어둠 속 요괴를 하나씩 엮었다.",
"desc": "적 5명에게 튀며 각 160%, 체력 6% 회복"
},
"active:ac_fire_bolt": {
"name": "벼린 불화살",
"lore": "대장간에서 벼린 부적 화살엔 불씨가 깃들어 있었다.",
"desc": "탄 1발 각 297% · 불태움"
},
"active:ac_wind_bolt": {
"name": "벼린 바람살",
"lore": "바람을 벼려 쏜 살은 맞은 요괴를 멀리 날려 보냈다.",
"desc": "탄 1발 각 297% · 밀쳐냄"
},
"active:ac_poison_bolt": {
"name": "벼린 독침",
"lore": "독을 먹여 벼린 침 한 방에 요괴도 스르르 시들었다.",
"desc": "탄 1발 각 297% · 중독"
},
"active:ac_soul_dash": {
"name": "벼린 혼달음",
"lore": "벼린 혼불이 적을 스치면 그 이름에 저승 낙인이 찍혔다.",
"desc": "돌진 270% + 끝에 162% 폭발 · 받는 피해 +20% 표식"
},
"active:ac_fire_ward": {
"name": "벼린 불결계",
"lore": "불씨를 빙 둘러 놓으니 잡귀는 다가서지도 못했다.",
"desc": "내 자리에 결계 (안에서 피해 -31%, 적 초당 122%)"
},
"active:ac_light_orbit": {
"name": "벼린 달무리",
"lore": "벼린 달무리 네 줄기가 밤새 주인 곁을 돌며 지켰다.",
"desc": "7초 동안 4개가 돌며 각 115%, 체력 8% 회복"
},
"active:ac_thunder_bolt": {
"name": "벼린 벼락살",
"lore": "벼락 맞은 쇠로 만든 살은 맞으면 한동안 넋을 잃는다지.",
"desc": "탄 1발 각 297% · 짧은 기절"
},
"active:ac_water_orbit": {
"name": "벼린 물맴이",
"lore": "개울물 구슬 네 개가 도르르 돌며 사악한 기운을 씻었다.",
"desc": "7초 동안 4개가 돌며 각 115%"
},
"active:ac_light_ward": {
"name": "벼린 달결계",
"lore": "달빛으로 친 금줄 안에선 귀신도 힘을 쓰지 못했다지.",
"desc": "내 자리에 결계 (안에서 피해 -31%, 적 초당 122%), 체력 8% 회복"
},
"active:ac_wind_bless": {
"name": "벼린 바람굿",
"lore": "바람굿 한 판에 풍신이 내려와 몸이 새털처럼 가벼웠다.",
"desc": "7초 공격력 +20%·공격 속도 +14%, 체력 11% 회복"
},
"active:ac_fire_beam": {
"name": "벼린 불줄기",
"lore": "벼린 화염이 한 줄로 뻗어 고목도 요괴도 재가 되었다.",
"desc": "곧게 뻗는 불줄기 459%"
},
"active:ac_water_rain": {
"name": "비수 소나기",
"lore": "처마 끝 빗방울이 칼날처럼 벼려져 내린다는 소나기 괴담이다.",
"desc": "가리킨 곳 주변에 6번 떨어져 각 230%"
},
"active:ac_wind_burst": {
"name": "칼바람",
"lore": "고갯마루 칼바람이 한꺼번에 터지면 갓도 날아간다지.",
"desc": "주변 324% 폭발 · 밀쳐냄"
},
"active:ac_earth_dash": {
"name": "바위치기",
"lore": "산신의 바위가 굴러 내려 길 위의 것을 모조리 짓눌렀다지.",
"desc": "돌진 270% + 끝에 162% 폭발 · 기절"
},
"active:ac_water_burst": {
"name": "물보라",
"lore": "용왕의 노여움이 물기둥으로 솟아 뭍것들을 밀어냈다 한다.",
"desc": "주변 324% 폭발 · 느려짐·밀쳐냄"
},
"active:ac_fire_orbit": {
"name": "도깨비불",
"lore": "도깨비불 네 덩이가 주인 곁을 맴돌며 밤길을 지켰다지.",
"desc": "7초 동안 4개가 돌며 각 115%"
},
"active:ac_frost_bolt": {
"name": "서리살",
"lore": "삼동 설한풍을 화살촉에 얼려 쏘았다는 사냥꾼의 이야기다.",
"desc": "서리 구슬 1발, 각 297% · 느려짐"
},
"active:ac_poison_rain": {
"name": "독침비",
"lore": "독초 달인 물이 먹구름에 섞여 내렸다는 흉흉한 소문이다.",
"desc": "가리킨 곳 주변에 6번 떨어져 각 230%"
},
"active:ac_dark_orbit": {
"name": "먹구슬",
"lore": "먹빛 어둠이 구슬이 되어 저승길 나그네를 따라 돈다지.",
"desc": "7초 동안 4개가 돌며 각 115%"
},
"active:ac_frost_burst": {
"name": "서리꽃",
"lore": "한지 창에 피던 서리꽃이 한순간에 사방으로 터져 번졌다.",
"desc": "주변 324% 폭발 · 느려짐"
},
"active:ac_fire_bless": {
"name": "불의 가호",
"lore": "무당이 불꽃 앞에 빌면 몸에 뜨거운 기운이 깃든다지.",
"desc": "7초 동안 공격력 +20%·공격 속도 +14%, 체력 11% 회복"
},
"active:ac_poison_orbit": {
"name": "독나비떼",
"lore": "독 묻은 나비 떼가 주인 둘레를 돌며 날개를 떤다지.",
"desc": "7초 동안 4개가 돌며 각 115%"
},
"active:ac_fire_dash": {
"name": "불수레",
"lore": "불수레가 고갯길을 내달리면 풀 한 포기 남지 않았다지.",
"desc": "돌진 270% + 끝에 162% 폭발 · 불태움"
},
"active:ac_frost_field": {
"name": "서리터",
"lore": "서리 귀신이 밟고 간 자리엔 풀도 얼어붙어 눈물만 남았다.",
"desc": "가리킨 곳에 5초간 서리가 내린 자리를 만든다 (초당 176%)"
},
"active:ac_thunder_beam": {
"name": "벼락줄기",
"lore": "뇌공이 북을 두드리면 하늘에서 한 줄기 불벼락이 꽂힌다.",
"desc": "곧게 뻗는 번개줄기 459%"
},
"active:ac_thunder_dash": {
"name": "뇌공 질주",
"lore": "번개를 타고 달린 장수가 닿는 곳마다 천둥이 울렸다지.",
"desc": "돌진 360% + 끝에 216% 폭발 · 짧은 기절"
},
"active:ac_frost_rain": {
"name": "얼음우박",
"lore": "한여름에도 삼십 리 밖까지 우박이 쏟아졌다는 괴이한 해다.",
"desc": "가리킨 곳 주변에 7번 떨어져 각 306%"
},
"active:ac_water_beam": {
"name": "용천수",
"lore": "용의 입에서 뿜은 물줄기가 바위도 꿰뚫었다고들 한다.",
"desc": "곧게 뿜는 물줄기 612%"
},
"active:ac_poison_ward": {
"name": "독안개진",
"lore": "독무가 자욱한 진 안에서는 범도 쉬이 들어서지 못했다지.",
"desc": "내 자리에 결계 (안에서 피해 -34%, 적 초당 162%)"
},
"active:ac_soul_rain": {
"name": "혼불비",
"lore": "스러진 혼불이 비처럼 쏟아져 원한을 갚으러 내려온다지.",
"desc": "가리킨 곳 주변에 7번 떨어져 각 306%"
},
"active:ac_poison_burst": {
"name": "독꽃",
"lore": "독버섯 갓이 터지면 퍼진 포자에 숲이 시들어 갔다지.",
"desc": "주변 432% 폭발 · 중독"
},
"active:ac_wind_chain": {
"name": "바람사슬",
"lore": "바람신이 던진 쇠사슬이 이놈 저놈을 줄줄이 꿰었다지.",
"desc": "적 7명에게 튀며 각 288%"
},
"active:ac_water_ward": {
"name": "수막진",
"lore": "물장막이 둘러서면 날 선 것도 무디어진다고 전해진다.",
"desc": "내 자리에 결계 (안에서 피해 -34%, 적 초당 162%)"
},
"active:ac_soul_ward": {
"name": "넋 울타리",
"lore": "죽은 이의 넋이 울타리 되어 산 사람을 에워싼다지.",
"desc": "내 자리에 결계 (안에서 피해 -34%, 적 초당 162%)"
},
"active:ac_earth_rain": {
"name": "낙석비",
"lore": "산이 노하면 돌덩이가 비처럼 쏟아진다는 말이 있다.",
"desc": "가리킨 곳 주변에 7번 떨어져 각 306%"
},
"active:ac_soul_bolt": {
"name": "넋화살",
"lore": "넋을 깎아 만든 화살에 맞으면 저승 문이 열려 보인다지.",
"desc": "구슬 2발, 각 396% · 받는 피해 +20% 표식"
},
"active:ac_soul_field": {
"name": "혼불밭",
"lore": "혼불이 모여 밭을 이루면 산 것은 발을 디디지 못한다.",
"desc": "가리킨 곳에 6초간 혼불이 서린 자리를 만든다 (초당 234%)"
},
"active:ac_earth_orbit": {
"name": "돌도깨비",
"lore": "바위 도깨비 다섯이 주인을 둘러싸고 덩실덩실 돌았다지.",
"desc": "8초 동안 5개가 돌며 각 153%"
},
"active:ac_light_dash": {
"name": "서광 질주",
"lore": "새벽 빛줄기를 타고 달리면 상처마저 아문다고 전한다.",
"desc": "돌진 360% + 끝에 216% 폭발, 체력 11% 회복"
},
"active:ac_frost_orbit": {
"name": "눈꽃 고리",
"lore": "눈꽃 다섯 송이가 찬바람을 두르고 주인을 맴돈다지.",
"desc": "8초 동안 5개가 돌며 각 153%"
},
"active:ac_earth_chain": {
"name": "산신 사슬",
"lore": "산신이 땅의 맥을 사슬 삼아 뭇 놈을 줄줄이 엮었다지.",
"desc": "적 8명에게 튀며 각 384%"
},
"active:ac_earth_ward": {
"name": "지신의 결계",
"lore": "지신이 발을 구르면 땅이 일어나 나그네를 감싼다지",
"desc": "내 자리에 결계 (안에서 받는 피해 -39%, 적 초당 216%)"
},
"active:ac_water_bolt": {
"name": "용왕 물구슬",
"lore": "용왕이 뱉은 물구슬은 바위도 뚫고 적을 밀어낸다지",
"desc": "탄 2발 각 528% · 느려짐·밀쳐냄"
},
"active:ac_water_bless": {
"name": "용왕의 가호",
"lore": "용왕이 내린 물 한 모금에 지친 몸이 다시 일어난다지",
"desc": "8초 동안 공격력 +36%·공격 속도 +24%, 체력 19% 회복"
},
"active:ac_wind_ward": {
"name": "풍백의 결계",
"lore": "풍백이 부채질하면 바람 담이 서서 화살도 비껴간다지",
"desc": "내 자리에 결계 (안에서 받는 피해 -39%, 적 초당 216%)"
},
"active:ac_soul_chain": {
"name": "넋 잇는 사슬",
"lore": "죽은 넋과 넋을 엮은 사슬이 산 자를 하나씩 휘감는다",
"desc": "적 8명에게 튀며 각 384%"
},
"active:ac_thunder_rain": {
"name": "낙뢰비",
"lore": "먹구름이 울면 하늘이 벼락을 쏟아 마을을 쓸었다지",
"desc": "가리킨 곳 주변에 8번 떨어지며 각 408%"
},
"active:ac_fire_rain": {
"name": "별똥비",
"lore": "개벽의 밤, 하늘이 찢겨 불별이 쏟아졌다 전한다",
"desc": "가리킨 곳 주변에 9번 떨어지며 각 544% + 마지막 대폭발 960%"
},
"active:ac_thunder_chain": {
"name": "뇌신의 사슬",
"lore": "뇌신이 사슬을 휘두르니 번개가 줄줄이 적을 꿰었다",
"desc": "적 9명에게 튀며 각 512% + 벼락 10번"
},
"active:ac_light_bless": {
"name": "봉황의 가호",
"lore": "재가 된 봉황이 불꽃으로 되살아나 곁을 지킨다지",
"desc": "9초 동안 공격력 +48%·공격 속도 +32%, 체력 26% 회복 + 5초 무적"
},
"active:bx_shadow": {
"name": "그림자 탈",
"lore": "그림자 우두머리가 벗어 둔 가면엔 아직 어둠이 살아 있다지",
"desc": "순간이동하며 그림자 고리 2번 (각 300%) → 그림자 분신 3명 12초 → 4초 무적"
},
"active:bx_flame": {
"name": "화귀의 사슬",
"lore": "불꽃 귀신이 끌던 사슬엔 꺼지지 않는 원한이 타오른다",
"desc": "불꽃 돌진 3연속 (각 260%) → 8초 동안 몸에 불길 (초당 300%) + 공격력 +40%"
},
"active:bx_frost": {
"name": "서리장군 창",
"lore": "서리 장군이 창을 꽂은 자리마다 겨울이 따라온다지",
"desc": "십자 얼음창 4방향 (각 450%) → 방 넓게 3초 얼림"
},
"active:bx_toad": {
"name": "독주머니",
"lore": "두꺼비 왕이 독주머니를 터뜨리면 늪이 되어 번진다지",
"desc": "가리킨 곳으로 뛰어올라 착지 400% → 독 늪 8초 (초당 350%, 크게 느려짐) + 흡혈 10%"
},
"active:bx_reaper": {
"name": "염라의 낫",
"lore": "염라가 낫을 한번 휘두르면 저승문이 활짝 열린다지",
"desc": "혼령 탄 소용돌이 (12발 각 200%) → 가리킨 곳에 저승문 6초 (초당 400%, 체력 25% 이하 25% 확률 즉사)"
},
"active:bx_golem": {
"name": "수문장 돌",
"lore": "수문장은 돌로 빚어져 끝내 버티면 산도 물러선다지",
"desc": "받는 피해 -50% 5초 + 퍼지는 지진 고리 3번 (각 400%, 기절) + 돌기둥 낙하 8번"
},
"skill:cq_rock": {
"name": "돌팔매",
"lore": "아이도 쥐는 돌 한 알이 도깨비 이마를 깬다지",
"desc": "돌을 던져 150% 피해"
},
"skill:cq_cut": {
"name": "짧은 베기",
"lore": "주막 칼잡이가 숨 한 번 쉴 새에 긋는 짧은 칼질이라",
"desc": "앞쪽 160% 피해"
},
"skill:cq_needle": {
"name": "독침",
"lore": "보부상 짐 속 독침 하나면 호랑이도 비틀댄다지",
"desc": "독침 140% + 4초 중독"
},
"skill:cq_spin": {
"name": "회전 베기",
"lore": "몸을 팽이처럼 돌리면 사방의 잡귀가 물러난다지",
"desc": "주변 170% 피해"
},
"skill:cq_volley": {
"name": "연발 화살",
"lore": "포수의 활시위가 울리면 화살이 줄지어 날아간다지",
"desc": "화살 4발 각 130%"
},
"skill:cq_fireball": {
"name": "불덩이",
"lore": "도깨비불을 둥글게 뭉쳐 던지면 닿는 곳에서 터진다지",
"desc": "부딪히면 폭발 240%"
},
"skill:cq_chain": {
"name": "번개 사슬",
"lore": "번개가 이 사람 저 사람 건너뛰며 죄를 묻는다지",
"desc": "번개가 6명에게 튀며 각 220%"
},
"skill:cq_flash": {
"name": "천둥 일섬",
"lore": "천둥이 울리자 하늘에서 한 줄기 빛이 내리꽂혔다",
"desc": "직선 광선 520% + 기절"
},
"skill:cw_hop": {
"name": "발 구르기",
"lore": "발을 쾅 구르면 땅이 튕겨 몸이 앞으로 나간다지",
"desc": "가리킨 곳 쪽으로 짧게 돌진"
},
"skill:cw_run": {
"name": "빠른 걸음",
"lore": "축지법을 익히기 전, 나그네가 먼저 배우는 걸음이라",
"desc": "3초 동안 이동 +45%"
},
"skill:cw_shadow": {
"name": "그림자 걸음",
"lore": "달빛 아래 제 그림자를 밟고 건너가는 요괴의 걸음이라",
"desc": "가리킨 곳으로 순간이동"
},
"skill:cw_rush": {
"name": "돌진 베기",
"lore": "칼을 앞세워 몸째 부딪치는 무사의 막무가내 칼질이라",
"desc": "돌진하며 150% 피해"
},
"skill:cw_burst": {
"name": "축지 폭발",
"lore": "축지로 사라졌다 내려앉는 자리마다 땅이 터진다지",
"desc": "순간이동 후 착지 180%"
},
"skill:cw_wind": {
"name": "바람 장막",
"lore": "바람이 몸을 두르면 칼도 화살도 스치고 지나간다지",
"desc": "4초 동안 이동 +30%, 받는 피해 -30%"
},
"skill:cw_bolt": {
"name": "번개 이동",
"lore": "번개가 되어 내달리는 동안엔 저승사자도 못 잡는다지",
"desc": "번개처럼 돌진 260%, 무적"
},
"skill:cw_time": {
"name": "축지법",
"lore": "도사가 한 걸음에 천 리를 접었다는 축지의 비법이라 전한다.",
"desc": "순간이동하며 주변 적을 2초 동안 멈추고, 1.5초 동안 무적"
},
"skill:ce_aid": {
"name": "쑥뜸 손길",
"lore": "주막 할멈이 쑥을 찧어 상처에 붙여 주던 손길이지.",
"desc": "체력 14% 회복"
},
"skill:ce_board": {
"name": "널판 방패",
"lore": "뱃사공이 부서진 널빤지 하나로 파도를 버텼다는 이야기지.",
"desc": "체력 18%만큼 보호막"
},
"skill:ce_frost": {
"name": "서리 고리",
"lore": "한겨울 서리 귀신이 숨을 불면 마을 우물도 얼어붙었다지.",
"desc": "주변 적을 1.2초 동안 얼리고 90% 피해"
},
"skill:ce_vine": {
"name": "가시 덩굴",
"lore": "무덤가 가시덩굴은 지나는 발목을 놓아주지 않는다 했다.",
"desc": "가리킨 곳에 4초 동안 덩굴이 돋아 적을 느리게 하고 초당 90% 피해"
},
"skill:ce_spring": {
"name": "약수터",
"lore": "깊은 산골 약수터에서는 지친 나그네도 기운을 얻었다지.",
"desc": "6초 동안 초당 체력 4% 회복"
},
"skill:ce_wall": {
"name": "철벽",
"lore": "장승처럼 꿈쩍 않고 버티면 어떤 칼날도 무뎌진다 하였다.",
"desc": "4초 동안 받는 피해 -55%"
},
"skill:ce_sanct": {
"name": "오색 금줄",
"lore": "무당이 오색 끈으로 둘러친 자리엔 잡귀가 들지 못했다.",
"desc": "5초 동안 결계를 펼침 (안에서 받는 피해 -40%, 적에게 초당 130% 피해)"
},
"skill:ce_immortal": {
"name": "불사의 맹세",
"lore": "저승사자 앞에서 목숨 걸고 맺은 맹세는 명부도 지운다지.",
"desc": "3초 동안 무적 + 체력 30% 회복"
},
"skill:cr_boom": {
"name": "벽력탄",
"lore": "묵은 화약 독이 터지자 팔도가 한밤에도 환했다고 한다.",
"desc": "주변에 380% 피해를 주는 폭발"
},
"skill:cr_dogs": {
"name": "원혼 부르기",
"lore": "억울히 죽은 넋들이 주인의 부름에 개처럼 달려 나온다.",
"desc": "원혼 3마리를 10초 동안 부림"
},
"skill:cr_meteor": {
"name": "별똥비",
"lore": "밤하늘의 별이 쏟아진 날, 고을마다 불기둥이 솟았다지.",
"desc": "가리킨 곳 주변에 별똥별 6개가 떨어져 각 280% 피해"
},
"skill:cr_storm": {
"name": "화살 소나기",
"lore": "활 잘 쏘던 장수의 원한이 바람 속에서 화살로 돈다지.",
"desc": "가리킨 곳에 5초 동안 화살 폭풍 (초당 220% 피해)"
},
"skill:cr_dragon": {
"name": "용화",
"lore": "승천 못 한 이무기가 토해 낸 불길이 산을 태웠다 한다.",
"desc": "길게 뻗는 불길로 650% 피해"
},
"skill:cr_march": {
"name": "백골 행렬",
"lore": "달 없는 밤이면 백골들이 줄지어 고갯길을 넘는다지.",
"desc": "해골 병사 5명을 12초 동안 부림"
},
"skill:cr_thunder": {
"name": "뇌신 강림",
"lore": "뇌공이 북을 치면 하늘이 갈라지고 악귀가 떨었다 하더라.",
"desc": "적에게 벼락 14번, 각 300% 피해"
},
"skill:cr_heaven": {
"name": "천지개벽",
"lore": "하늘과 땅이 다시 갈라지던 날의 태초 이야기라 전한다.",
"desc": "방 전체에 900% 피해 + 2.5초 기절"
},
"shop:herb": {
"name": "약초 한 줌",
"lore": "보부상 짐 속 약초 한 줌이 열 의원보다 낫다 했지.",
"desc": "체력 40% 회복"
},
"shop:speed": {
"name": "날쌘 영약",
"lore": "산삼 달인 물을 마시면 몸이 바람처럼 가벼워진다지.",
"desc": "이번 원정 동안 공격 속도 +15%"
},
"shop:power": {
"name": "괴력 부적",
"lore": "무당이 붉은 먹으로 그린 부적엔 장사의 힘이 깃든다.",
"desc": "이번 원정 동안 공격력 +10%"
},
"shop:armor": {
"name": "철갑",
"lore": "대장장이가 도깨비불로 벼려 낸 갑옷은 칼도 튕겨 냈다.",
"desc": "이번 원정 동안 최대 체력 +15%"
},
"shop:eye": {
"name": "매의 깃",
"lore": "천 리 밖 쥐 한 마리도 놓치지 않던 매의 깃이라 한다.",
"desc": "이번 원정 동안 치명타 +6%"
},
"shop:wind": {
"name": "바람 짚신",
"lore": "도깨비가 신고 달리면 발자국이 바람에 지워졌다지.",
"desc": "이번 원정 동안 이동 속도 +10%"
},
"shop:coin": {
"name": "뽑기 패",
"lore": "보부상이 복을 점치라며 슬쩍 쥐여 주는 뽑기 패다.",
"desc": "뽑기 패 1개"
},
"art:a_whet": {
"name": "숫돌",
"lore": "장터 대장간 숫돌에는 수많은 칼의 한이 갈려 있다지.",
"desc": "공격력 +6%"
},
"art:a_sandal": {
"name": "짚신",
"lore": "천 리 길 나선 나그네의 짚신은 닳을수록 가벼웠다지.",
"desc": "이동 속도 +7%"
},
"art:a_pouch": {
"name": "약초 주머니",
"lore": "주막 아낙이 허리춤에 달아 준 주머니에서 쑥 냄새가 난다.",
"desc": "최대 체력 +8%"
},
"art:a_coin": {
"name": "복 엽전",
"lore": "정월 첫날 복 자 새긴 엽전을 품으면 재물이 따른다지.",
"desc": "엽전 획득 +20%"
},
"art:a_badge": {
"name": "포졸 패",
"lore": "포졸 패를 찬 이에게는 잡귀도 함부로 덤비지 못했다.",
"desc": "받는 피해 -5%"
},
"art:a_wick": {
"name": "긴 심지",
"lore": "긴 심지 등불은 어둠 속 요괴의 눈빛까지 비춘다 하였다.",
"desc": "시야 밝기 +25%, 치명타 +4%"
},
"art:a_scroll": {
"name": "병법서",
"lore": "전장을 누빈 장수의 손때가 밴 책이라, 펼치면 길이 보인다고 하지.",
"desc": "기술 대기 -8%"
},
"art:a_talis": {
"name": "호신 부적",
"lore": "무당이 피로 쓴 붉은 글씨가 악귀의 발길을 막아 준다지.",
"desc": "방마다 체력의 10%만큼 보호막"
},
"art:a_bell": {
"name": "풍경",
"lore": "처마 끝 맑은 소리에 잡귀가 놀라 달아난다는 절집의 물건이라.",
"desc": "공격 속도 +10%"
},
"art:a_charm": {
"name": "노리개",
"lore": "고운 매듭 사이로 행운이 스민다 하여 아낙들이 품에 지녔다지.",
"desc": "치명타 +7%"
},
"art:a_mirror": {
"name": "청동 거울",
"lore": "요괴의 참모습을 비춘다는 거울이라, 흉한 기운도 되받아 낸다.",
"desc": "맞으면 때린 적에게 120%를 되돌리고, 받는 피해 -5%"
},
"art:a_fang": {
"name": "범 송곳니",
"lore": "산군의 송곳니를 몸에 지니면 범의 사나움이 깃든다 전해진다.",
"desc": "치명타 피해 +30%, 치명타 +5%"
},
"art:a_pearl": {
"name": "여의주",
"lore": "용이 품던 구슬이라, 뜻하는 대로 때가 흐른다 하였다.",
"desc": "비기 대기 -18%, 기술 대기 -5%"
},
"art:a_crown": {
"name": "금관",
"lore": "옛 왕의 무덤에서 나온 금빛 관이라, 쓴 자에게 복이 모인다지.",
"desc": "공격력 +15%, 최대 체력 +15%, 엽전 +25%"
},
"art:a_wing": {
"name": "삼족오 깃",
"lore": "해 속에 산다는 세 발 까마귀의 깃이라, 꺼진 목숨도 되살린다.",
"desc": "한 판에 한 번 쓰러져도 체력 45%로 일어남"
},
"art:a_arrowhead": {
"name": "사냥꾼 화살촉",
"lore": "늙은 포수가 호랑이 잡던 날 쓴 화살촉이 아직 날카롭다.",
"desc": "공격력 +5%"
},
"art:a_skullneck": {
"name": "해골 목걸이",
"lore": "무덤가 해골로 엮은 목걸이라, 한 번 걸면 눈빛이 달라진다지.",
"desc": "치명타 +5%"
},
"art:a_hundred": {
"name": "천인참 칼날",
"lore": "천 명의 목을 벴다는 칼의 파편이라, 날이 아직도 운다.",
"desc": "공격력 +12%"
},
"art:a_horn": {
"name": "대요괴의 뿔",
"lore": "팔도를 떨게 한 대요괴의 이마에서 부러진 뿔이라 전해진다.",
"desc": "우두머리 요괴에게 주는 피해 +10%"
},
"art:a_warhorn": {
"name": "군왕 각적",
"lore": "요괴 왕이 불던 뿔피리라, 소리가 울리면 큰 놈들도 움찔한다.",
"desc": "우두머리 요괴에게 주는 피해 +20%, 공격력 +5%"
},
"art:a_staff": {
"name": "나그네 지팡이",
"lore": "팔도를 떠돈 길손의 지팡이라, 짚으면 걸음이 가벼워진다지.",
"desc": "이동 속도 +8%"
},
"art:a_map": {
"name": "요괴굴 지도",
"lore": "보부상이 먹으로 그려 판 지도라, 굴의 길목이 빼곡히 적혔다.",
"desc": "이동 속도 +10%, 기술 대기 -5%"
},
"art:a_woodsword": {
"name": "수련 목검",
"lore": "산사 동자승이 닳도록 휘두른 목검이라 손에 착 감긴다지.",
"desc": "공격 속도 +8%"
},
"art:a_beads": {
"name": "깨달음 염주",
"lore": "백팔 번뇌를 굴리다 얻은 깨달음이 알알이 배어 있다 한다.",
"desc": "기술 대기 -10%"
},
"art:a_hourglass": {
"name": "만년 모래시계",
"lore": "한 알 떨어질 때마다 한 해가 간다는 저승 모래시계라 한다.",
"desc": "비기 대기 -10%"
},
"art:a_lamp": {
"name": "끝없는 등잔",
"lore": "기름이 마르지 않는 등잔이라, 불빛 아래선 상처도 아문다지.",
"desc": "밝기 +30%, 초당 체력 0.3% 회복"
},
"art:a_gloves": {
"name": "결투 깍지",
"lore": "명궁이 마지막 한 판에 끼었다는 엄지 깍지라고 전해진다.",
"desc": "치명타 +6%"
},
"art:a_belt": {
"name": "승전띠",
"lore": "싸움마다 이긴 장수가 두른 허리띠라, 두르면 기운이 솟는다.",
"desc": "공격력 +8%, 최대 체력 +8%"
},
"art:a_luckcharm": {
"name": "복 부적",
"lore": "주막 뒷방 무당이 복을 빌어 써 준 부적이라, 엽전이 따른다지.",
"desc": "엽전 +25%, 은전이 10% 더 자주 떨어짐"
},
"art:a_box": {
"name": "나무 궤",
"lore": "보부상이 온갖 잡동사니를 담아 다니던 낡은 궤짝이라 한다.",
"desc": "최대 체력 +10%"
},
"art:a_banner": {
"name": "의병 깃발",
"lore": "의병이 높이 든 깃발이라, 바라보면 겁이 사라진다 한다.",
"desc": "공격력 +7%, 받는 피해 -5%"
},
"art:a_mark": {
"name": "사냥 낙인",
"lore": "저승사자가 눈여겨본 자에게 찍는다는 붉은 낙인이라 한다.",
"desc": "치명타 피해 +25%"
},
"art:a_key": {
"name": "곳간 열쇠",
"lore": "도깨비 곳간을 열었다는 녹슨 열쇠라, 엽전 냄새를 잘 맡는다지.",
"desc": "엽전 +30%, 은전이 15% 더 자주 떨어짐"
},
"art:a_book": {
"name": "도술 비급",
"lore": "도사의 손때 묻은 비급이라, 읽을수록 손놀림이 빨라진다.",
"desc": "기술 대기 -7%"
},
"art:a_knot": {
"name": "동심 매듭",
"lore": "함께 걷는 이의 무사를 비는 동심결 매듭이라 한다.",
"desc": "초당 체력 0.2% 회복, 최대 체력 +6%"
},
"art:a_jade": {
"name": "무결의 옥",
"lore": "티 하나 없는 옥이라, 몸에 지니면 재앙이 비켜 간다지.",
"desc": "받는 피해 -10%"
},
"art:a_bloodoath": {
"name": "피의 맹세",
"lore": "맹세를 어긴 자의 피가 부적에 스며 마르지 않는다는 말이 있다.",
"desc": "준 피해의 4%만큼 체력을 되찾음"
},
"art:a_galebell": {
"name": "질풍 방울",
"lore": "방울이 울면 바람이 먼저 달려가 길을 연다고 보부상이 말하지.",
"desc": "이동 속도 +10%, 공격 속도 +8%"
},
"art:a_ironheart": {
"name": "무쇠 심장",
"lore": "대장간 불에 오래 달군 무쇠 심장은 칼날도 튕겨낸다지.",
"desc": "최대 체력 +15%"
},
"art:a_sunmirror": {
"name": "해돋이 거울",
"lore": "해 뜰 녘 첫 빛을 담은 거울이라 어둠 속 요괴도 눈을 못 뜬다.",
"desc": "공격력 +10%, 치명타 +5%"
},
"art:a_undying": {
"name": "불사의 깃",
"lore": "저승 문턱에서 돌아온 새가 떨군 깃이라 전해진다.",
"desc": "한 판에 한 번, 쓰러져도 다시 일어남"
},
"art:a_drumstick": {
"name": "천둥 북채",
"lore": "뇌공이 쥐던 북채로 두드리면 하늘이 먼저 운다고 한다.",
"desc": "치명타가 터질 때 번개가 3명에게 튐"
},
"art:a_corpseflower": {
"name": "시체꽃",
"lore": "주검 위에 핀 꽃은 지는 순간 붉은 숨을 터뜨린다고 한다.",
"desc": "적이 죽으면 주변이 100% 위력으로 폭발함"
},
"art:a_reaperclaw": {
"name": "저승사자 손톱",
"lore": "저승사자가 명부에 이름을 긋던 손톱 끝이라 하더라.",
"desc": "체력 8% 이하인 적을 25% 확률로 즉시 처치"
},
"art:a_echobell": {
"name": "산울림 종",
"lore": "산마루에서 울린 종소리는 끝내 되돌아와 다시 운다지.",
"desc": "기술을 쓸 때 15% 확률로 대기 시간 초기화"
},
"art:s_bless": {
"name": "달래 할멈의 부적",
"lore": "달래 할멈이 밤새 접어 건넨 부적이라 온기가 가시지 않는다.",
"desc": "최대 체력 +10%, 초당 체력 0.3% 회복"
},
"art:s_shard": {
"name": "깨진 등잔 조각",
"lore": "깨진 등잔 조각에도 남은 불씨가 길을 비춘다고 하지.",
"desc": "공격력 +8%, 밝기 +20%"
},
"art:s_helm": {
"name": "서리 장군 투구",
"lore": "서리 장군이 쓰던 투구라 쓰면 겨울바람도 비껴간다지.",
"desc": "받는 피해 -10%, 최대 체력 +8%"
},
"art:s_chain": {
"name": "불꽃 귀신의 사슬",
"lore": "불꽃 귀신이 끌고 다니던 사슬은 지금도 붉게 달아 있다.",
"desc": "공격력 +14%, 기본 공격이 적을 불태움"
},
"art:s_toadcrown": {
"name": "두꺼비 왕관",
"lore": "두꺼비 왕이 못에서 쓰던 관이라 쓴 자의 기운을 불린다지.",
"desc": "준 피해의 3%만큼 체력 회복, 최대 체력 +10%"
},
"art:s_ledger": {
"name": "염라의 명부",
"lore": "염라의 명부에 이름이 적히면 목숨은 이미 끝난 것이라.",
"desc": "체력 10% 이하인 적을 25% 확률로 즉시 처치, 치명타 +6%"
},
"art:s_oil": {
"name": "훔친 등기름",
"lore": "주막 등잔에서 몰래 훔친 기름이라 불꽃이 더 오래 탄다지.",
"desc": "공격 속도 +8%, 초당 체력 0.3% 회복"
},
"art:s_mask": {
"name": "도깨비 탈",
"lore": "도깨비 탈을 쓰면 복이 굴러들고 엽전이 절로 모인다지.",
"desc": "치명타 +10%, 엽전 획득 +15%"
},
"art:s_wing": {
"name": "반디의 날개",
"lore": "반디의 날개는 어둠 속에서도 가볍게 길을 찾아 날아간다.",
"desc": "이동 속도 +8%"
},
"art:s_gat": {
"name": "무영의 갓",
"lore": "무영이라는 떠돌이가 쓰던 갓이라 그림자조차 닿지 못했다.",
"desc": "공격력 +12%, 최대 체력 +12%, 받는 피해 -6%"
},
"pet:p_dog": {
"name": "삽살이",
"lore": "삽살개는 귀신을 쫓는다 하여 집집마다 마당을 지켰다.",
"desc": "1.4초마다 적을 물어뜯음 (공격력 50%)"
},
"pet:p_cat": {
"name": "고양이 나비",
"lore": "주막 고양이 나비는 엽전 냄새를 기가 막히게 맡는다지.",
"desc": "엽전 획득 +25%, 가끔 엽전을 물어옴"
},
"pet:p_bird": {
"name": "까치",
"lore": "아침 까치가 울면 반가운 손님이 온다는 말이 있지.",
"desc": "1.1초마다 깃털을 날림 (공격력 55%)"
},
"pet:p_turtle": {
"name": "돌거북",
"lore": "산처럼 느리고 바위처럼 단단한 거북이 길손을 지킨다지.",
"desc": "받는 피해 -8%, 10초마다 보호막 6%"
},
"pet:p_goblin": {
"name": "아기 도깨비",
"lore": "꼬마 도깨비가 방망이를 휘두르면 금은이 쏟아진다더라.",
"desc": "2초마다 방망이로 내리쳐 폭발 (120%), 은전이 30% 더 자주 떨어짐"
},
"pet:p_fox": {
"name": "아기 여우",
"lore": "구미호가 되기 전 아기 여우도 여우불은 제법 다룬다지.",
"desc": "0.9초마다 적을 따라가는 여우불을 날림 (60%)"
},
"pet:p_dragon": {
"name": "아기 이무기",
"lore": "용이 되지 못한 이무기도 여의주 빛 한 줄기는 품었다.",
"desc": "1.2초마다 여의주 빛을 쏨 (90%), 공격력 +6%"
},
"pet:p_haetae": {
"name": "아기 해태",
"lore": "해태는 시비를 가리고 화재를 막는 영물이라 전해진다.",
"desc": "8초마다 보호막 10%, 공격력 +5%"
},
"pet:p_phoenix": {
"name": "아기 봉황",
"lore": "봉황 알에서 갓 나온 병아리의 날갯짓에도 온기가 돈다.",
"desc": "6초마다 체력 6% 회복"
},
"pet:p_girin": {
"name": "아기 기린",
"lore": "기린이 지나간 풀은 밟히지 않고 상처도 아문다고 하지.",
"desc": "최대 체력 +5%. 8초마다 체력 5% 회복 + 보호막 5%"
},
"pet:p_bulgasari": {
"name": "아기 불가사리",
"lore": "쇠를 먹고 자란 불가사리는 땅을 내려치면 산이 울린다지.",
"desc": "받는 피해 -10%, 2초마다 땅을 내려침 (110%)"
},
"pet:p_samjok": {
"name": "아기 삼족오",
"lore": "해 속에 산다는 세 발 까마귀의 아직 솜털 가시지 않은 새끼라지.",
"desc": "1초마다 태양 깃털을 날려 80% 피해, 적을 꿰뚫음. 치명타 +5%"
},
"pet:p_bossking": {
"name": "아기 도깨비 왕",
"lore": "방망이 하나로 팔도 도깨비를 호령하던 왕의 철없는 막내라지.",
"desc": "공격력 +10%. 2초마다 방망이를 내려쳐 주변 적에게 150% 피해, 기절"
},
"pet:p_yongma": {
"name": "아기 용마",
"lore": "용이 되다 만 말이 한밤 냇가에서 번개를 먹고 자랐다지.",
"desc": "이동 속도 +12%. 1.6초마다 번개 사슬이 4명에게 70% 피해"
},
"pet:p_whitetiger": {
"name": "아기 백호",
"lore": "산신령이 타고 다닌다던 백호가 낳은 막내 새끼라지.",
"desc": "1초마다 할퀴어 공격력의 90% 피해"
},
"pet:p_squirrel": {
"name": "다람쥐",
"lore": "도토리 대신 엽전을 볼주머니에 숨겨 두는 영악한 놈이지.",
"desc": "엽전 +15%, 가끔 엽전을 물어옴"
},
"pet:p_owl": {
"name": "부엉이",
"lore": "밤이면 고목 위에서 저승길 지나는 이를 지켜본다는 새라지.",
"desc": "1.3초마다 깃털을 날려 공격력의 45% 피해"
},
"pet:p_mole": {
"name": "두더지",
"lore": "땅속 깊이 묻힌 엽전 냄새를 용케도 맡아 파낸다지.",
"desc": "엽전 +20%"
},
"pet:p_firefly": {
"name": "반딧불이",
"lore": "무덤가 혼불인 줄 놀라지 마라, 길 밝히는 작은 등불이지.",
"desc": "밝기 +30%. 1.5초마다 빛을 쏘아 40% 피해"
},
"pet:p_goose": {
"name": "거위",
"lore": "서낭당 앞을 지키며 낯선 이를 먼저 알아본다는 거위라지.",
"desc": "1.2초마다 쪼아서 공격력의 60% 피해"
},
"pet:p_rabbit": {
"name": "옥토끼",
"lore": "달 속에서 떡방아 찧다 내려온 하얀 토끼라 전해진다.",
"desc": "이동 속도 +8%"
},
"pet:p_raccoon": {
"name": "너구리",
"lore": "보부상 짐 사이를 드나들며 엽전 냄새를 따라다니는 놈이지.",
"desc": "은전이 20% 더 자주 떨어짐"
},
"pet:p_otter": {
"name": "수달",
"lore": "개울가 조약돌을 모아 두었다 요괴에게 던지는 재간둥이라지.",
"desc": "1초마다 조약돌을 던져 공격력의 50% 피해"
},
"pet:p_crane": {
"name": "참새",
"lore": "처마 밑 참새가 곁에서 짹짹이면 아픈 몸도 절로 가벼워진다지.",
"desc": "7초마다 체력 5% 회복"
},
"pet:p_bear": {
"name": "아기 반달곰",
"lore": "단군 어머니의 먼 후손이라 땅을 치는 힘이 남다르다지.",
"desc": "2.2초마다 땅을 내려쳐 130% 피해"
},
"pet:p_hawk": {
"name": "송골매",
"lore": "임금께 바치던 매의 핏줄이라 한번 노린 것은 놓치지 않지.",
"desc": "0.8초마다 급강하해 공격력의 55% 피해"
},
"pet:p_deer": {
"name": "꽃사슴",
"lore": "십장생의 하나로 걷는 곳마다 풀이 돋는다고 전해진다.",
"desc": "초당 체력 0.3% 회복"
},
"pet:p_boar": {
"name": "아기 멧돼지",
"lore": "산신 심부름을 가다 길을 잃고 요괴 소굴로 든 새끼지.",
"desc": "1.1초마다 들이받아 70% 피해"
},
"pet:p_bat": {
"name": "아기 박쥐",
"lore": "복을 부른다 해도 밤에 우는 소리는 영 섬뜩하다지.",
"desc": "흡혈 2%. 1.2초마다 물어서 45% 피해"
},
"pet:p_monkey": {
"name": "원숭이",
"lore": "산중 주막 뒤뜰 감나무에서 열매를 훔쳐 던지던 개구쟁이라지.",
"desc": "1초마다 열매를 던져 50% 피해"
},
"pet:p_firefox": {
"name": "불여우",
"lore": "꼬리 아홉 달리기 전부터 불씨를 품고 태어난 여우라지.",
"desc": "0.8초마다 불꽃을 쏘아 70% 피해, 불태움"
},
"pet:p_icesprite": {
"name": "서리동자",
"lore": "삼동 눈보라 속에서 태어나 입김만으로 개울을 얼린다지.",
"desc": "3초마다 주변 적을 1초 동안 얼림"
},
"pet:p_thunderbird": {
"name": "벼락새",
"lore": "먹구름 속에서 울다가 벼락을 타고 내려온다는 새라지.",
"desc": "1.6초마다 번개 사슬이 4명에게 60% 피해"
},
"pet:p_shadowcat": {
"name": "먹괭이",
"lore": "달 없는 밤 먹물 속에서 걸어 나와 소리 없이 노린다지.",
"desc": "치명타 +8%, 치명타 피해 +20%"
},
"pet:p_goldtoad": {
"name": "황금 두꺼비",
"lore": "복덩이로 불리며 집안에 들면 재물이 마르지 않는다 했지.",
"desc": "엽전 +50%, 은전이 30% 더 자주 떨어짐"
},
"pet:p_wisp": {
"name": "도깨비불",
"lore": "도깨비가 흘리고 간 불씨가 정을 붙여 따라다니게 되었다지.",
"desc": "1초마다 적을 따라가는 불씨를 날려 50% 피해"
},
"pet:p_skeldog": {
"name": "해골 삽살",
"lore": "저승길 어귀에서 주인을 기다리다 뼈만 남은 삽살개라지.",
"desc": "1.2초마다 물어서 65% 피해"
},
"pet:p_slime": {
"name": "물컹이",
"lore": "비 오는 날 우물가 이끼에서 스르르 솟은 말랑한 것이지.",
"desc": "9초마다 보호막 7%"
},
"pet:p_batfairy": {
"name": "복박쥐",
"lore": "복을 물어다 준다는 박쥐 중에 요술을 익힌 영물이라지.",
"desc": "흡혈 3%"
},
"pet:p_stonespirit": {
"name": "돌장승",
"lore": "고갯마루 돌무더기에 깃들어 길손을 지키는 돌의 넋이지.",
"desc": "받는 피해 -10%"
},
"pet:p_bandi": {
"name": "반디",
"lore": "반디 한 마리가 쓰러진 길손의 앞길을 밝혀 주었다 전한다.",
"desc": "밝기 +40%. 1.3초마다 빛을 쏘아 50% 피해"
},
"pet:p_halmicat": {
"name": "할멈의 고양이",
"lore": "할멈 무릎에서 졸던 고양이는 저승길도 제집 마당처럼 드나들었다더라",
"desc": "8초마다 체력 4% 회복"
},
"pet:p_frostfox": {
"name": "서리 여우",
"lore": "겨울 산 눈밭에 발자국 없이 나타나 입김으로 길손을 얼렸다는 여우다",
"desc": "3.5초마다 주변 적을 얼림"
},
"pet:p_salamander": {
"name": "불도롱",
"lore": "아궁이 불씨를 삼킨 도롱뇽이 천 년을 묵어 불을 뿜게 되었다지",
"desc": "0.9초마다 불꽃을 쏘아 불태움 (60%)"
},
"pet:p_crow": {
"name": "저승 까마귀",
"lore": "저승사자의 서찰을 물고 다니며 죽을 이의 지붕 위에서 운다는 까마귀다",
"desc": "치명타 +5%. 1.4초마다 번개 사슬이 적 5명을 침 (70%)"
},
"title:t_walker": {
"name": "어둠 걷는 자",
"lore": "달 없는 밤에도 등불 없이 고갯길을 넘는 이가 있었다지",
"desc": "이동 속도 +4%"
},
"title:t_lucky": {
"name": "운수 좋은 날",
"lore": "길 가다 엽전 꾸러미를 주운 날은 주막 국밥도 거저 얻었다지",
"desc": "엽전 +15%"
},
"title:t_iron": {
"name": "무쇠 심장",
"lore": "도깨비 방망이에 맞고도 웃었다는 사내의 가슴은 무쇠였다지",
"desc": "받는 피해 -3%"
},
"title:t_swift": {
"name": "번개 손",
"lore": "눈 한 번 깜짝할 새 부적 열 장을 던졌다는 무당의 손이라",
"desc": "공격 속도 +7%"
},
"title:t_sage": {
"name": "도를 깨친 자",
"lore": "삼 년 면벽 끝에 숨결 하나로 기운을 다스리게 된 이의 칭호다",
"desc": "기술 대기 -6%"
},
"title:t_hawk": {
"name": "매의 눈동자",
"lore": "백 걸음 밖 반딧불의 날갯짓도 놓치지 않았다는 눈이라지",
"desc": "치명타 +5%"
},
"title:t_patron": {
"name": "등불 후원자",
"lore": "꺼져 가는 등잔에 제 기름을 나눠 붓고 이름도 남기지 않았다는 이에게 내린 호패라",
"desc": "능력치 없음: 만든 이를 응원한 표식"
},
"title:t_cbt": {
"name": "첫 등불 길잡이",
"lore": "아무도 걷지 않은 고갯길에 처음 등불을 걸고 뒷사람 길을 밝힌 이에게 내린 호패라",
"desc": "엽전 +10%, 이동 속도 +3%"
},
"title:t_lamp": {
"name": "꺼지지 않는 등불",
"lore": "바람이 불고 비가 쏟아져도 끝내 꺼지지 않았다는 길잡이 등불이라",
"desc": "초당 체력 0.2% 회복, 밝기 +15%"
},
"title:t_coin": {
"name": "엽전 부자",
"lore": "엽전 꿰미가 대들보를 휘게 했다는 소문난 보부상 부자의 이름이라",
"desc": "엽전 +30%, 은전이 15% 더 자주 떨어짐"
},
"title:t_storm": {
"name": "폭풍을 부르는 자",
"lore": "손짓 한 번에 먹구름이 몰려와 팔도가 어두워졌다고 전하는 이다",
"desc": "비기 대기 -12%"
},
"title:t_heaven": {
"name": "하늘이 고른 자",
"lore": "하늘이 점지해 태어날 때 혼불이 세 번 번쩍였다고 전하는 이라",
"desc": "공격력 +8%, 치명타 +5%, 치명타 피해 +15%"
},
"title:t_first": {
"name": "첫 사냥꾼",
"lore": "요괴록에 처음으로 제 손으로 잡은 요괴를 적어 넣은 사냥꾼이라",
"desc": "공격력 +3%"
},
"title:t_hundred": {
"name": "백인참",
"lore": "요괴 백을 베고서야 칼집에 칼을 넣었다는 사냥꾼의 별칭이라",
"desc": "공격력 +5%"
},
"title:t_slayer": {
"name": "우두머리 잡이",
"lore": "고을마다 두려워하던 우두머리 요괴의 목을 거둔 이에게 붙는 말이라",
"desc": "우두머리에게 주는 피해 +15%"
},
"title:t_explorer": {
"name": "굴속 나그네",
"lore": "굴속 깊이 들어가 길을 그려 돌아온 나그네에게 붙던 이름이라",
"desc": "이동 속도 +5%, 엽전 +10%"
},
"title:t_veteran": {
"name": "백전노장",
"lore": "수많은 밤을 요괴와 싸우며 흉터마다 이야기를 새긴 노장이라",
"desc": "최대 체력 +8%"
},
"title:t_endless": {
"name": "끝없는 도전자",
"lore": "쓰러져도 등불 들고 다시 일어나 굴 밑바닥까지 걸어간 도전자라",
"desc": "비기 대기 -8%, 공격력 +4%"
},
"title:t_duelist": {
"name": "결투의 달인",
"lore": "칼끝이 닿기 전에 상대의 빈틈을 먼저 읽었다는 검객의 칭호다",
"desc": "치명타 +6%"
},
"title:t_collector": {
"name": "조각 줍는 이",
"lore": "찢겨 흩어진 요괴록 쪽을 하나둘 주워 모은 이에게 붙은 이름이라",
"desc": "은전이 15% 더 자주 떨어짐"
},
"title:t_gambler": {
"name": "신들린 제비",
"lore": "제비를 뽑을 때마다 신령이 손을 잡아 이끌었다는 소문이 돌았지",
"desc": "엽전 +20%, 은전이 10% 더 자주 떨어짐"
},
"title:t_together": {
"name": "함께하는 등불",
"lore": "혼자 든 등불은 약해도 둘이 들면 밤길이 환하다는 말이 있지",
"desc": "초당 체력 0.3% 회복"
},
"title:t_flawless": {
"name": "무결",
"lore": "싸움이 끝나도 옷깃에 흙 한 점 묻지 않았다는 사람의 칭호라",
"desc": "받는 피해 -8%"
},
"title:t_brink": {
"name": "벼랑 끝의 승리",
"lore": "숨이 넘어가던 벼랑 끝에서 적의 기운을 빼앗아 일어섰다지",
"desc": "입힌 피해의 3%만큼 체력 회복, 공격력 +5%"
},
"title:t_gale": {
"name": "질풍",
"lore": "고갯마루를 바람처럼 지나가 뒤늦게 나뭇잎만 흔들렸다지",
"desc": "이동 속도 +8%, 공격 속도 +6%"
},
"title:t_unyielding": {
"name": "불굴",
"lore": "아홉 번 쓰러져도 아홉 번 다시 일어선 이의 굳센 뜻이라",
"desc": "최대 체력 +10%"
},
"title:t_legend": {
"name": "전설의 사냥꾼",
"lore": "주막마다 그 이름을 읊으며 술잔을 올린다는 전설 속 사냥꾼이라",
"desc": "치명타 피해 +30%"
},
"title:t_dex1": {
"name": "석굴의 기록자",
"lore": "석굴 벽에 새겨진 요괴의 내력을 먹으로 옮겨 적은 이의 칭호다",
"desc": "공격력 +4%"
},
"title:t_dex2": {
"name": "서리의 기록자",
"lore": "서리 내린 고개의 요괴를 빠짐없이 적어 넣은 자에게 붙은 이름이라지.",
"desc": "최대 체력 +4%"
},
"title:t_dex3": {
"name": "불길의 기록자",
"lore": "불길 속 요괴의 이름까지 요괴록에 새겨 넣은 이에게 내린 호라지.",
"desc": "공격력 +5%"
},
"title:t_dex4": {
"name": "늪의 기록자",
"lore": "안개 낀 늪의 요괴까지 하나도 빼놓지 않고 적은 이를 이리 불렀다.",
"desc": "치명타 +5%"
},
"title:t_dex5": {
"name": "요괴록의 주인",
"lore": "찢긴 요괴록을 끝내 한 권으로 이어 낸 이만이 얻는 이름이라지.",
"desc": "공격력 +8%, 최대 체력 +8%"
},
"title:t_new": {
"name": "초보 토벌꾼",
"lore": "갓 등불을 받아 든 토벌꾼에게 주막 어른들이 붙여 준 이름이다.",
"desc": "최대 체력 +3%"
},
"title:t_cave": {
"name": "석굴을 지난 자",
"lore": "어둠 깊은 석굴에서 살아 나온 자는 몸이 돌처럼 단단해진다지.",
"desc": "받는 피해 -4%"
},
"title:t_flame": {
"name": "불길을 넘은 자",
"lore": "불길을 헤치고 걸어 나온 자의 소매엔 아직 불씨가 남았다지.",
"desc": "공격력 +6%"
},
"title:t_dawn": {
"name": "새벽을 연 사람",
"lore": "밤새 요괴와 맞서다 첫닭 울음과 함께 돌아선 이의 이름이다.",
"desc": "치명타 +6%, 치명타 피해 +25%"
},
"title:t_king": {
"name": "미궁의 왕",
"lore": "끝없는 미궁을 다스려 요괴들마저 고개를 숙였다고 전해진다.",
"desc": "공격력 +8%, 최대 체력 +8%, 기술 대기 -6%"
},
"curse:dark": {
"name": "어둠의 저주",
"lore": "저승 어귀의 먹구름이 눈앞을 덮으면 등불도 멀리 닿지 못한다지.",
"desc": "시야가 좁아져요"
},
"curse:blood": {
"name": "피의 저주",
"lore": "원혼의 핏빛 한이 몸에 스며 작은 상처도 깊어진다고 한다.",
"desc": "받는 피해 +25%"
},
"curse:wither": {
"name": "메마름의 저주",
"lore": "혼불이 말라붙은 땅에서는 어떤 약도 제 힘을 내지 못한다지.",
"desc": "회복 효과 절반"
},
"curse:haste": {
"name": "질주의 저주",
"lore": "도깨비 바람이 요괴의 발에 붙으면 그림자도 따라잡지 못한다.",
"desc": "요괴가 20% 빨라져요"
},
"curse:swarm": {
"name": "무리의 저주",
"lore": "한 마리를 베면 열이 몰려온다는 백귀야행의 저주라지.",
"desc": "방마다 요괴 +40%"
},
"curse:armor": {
"name": "강철의 저주",
"lore": "녹슨 갑옷 귀신이 요괴들 몸에 쇳빛 껍질을 입혀 놓았다고 한다.",
"desc": "요괴가 받는 피해 -20%"
},
"curse:grudge": {
"name": "원한의 저주",
"lore": "한 맺힌 채 쓰러진 요괴는 끝내 가만히 눕지 못한다지.",
"desc": "쓰러진 요괴가 잠시 뒤 터져요"
},
"curse:seal": {
"name": "봉인의 저주",
"lore": "무당이 붙인 붉은 봉인 부적이 손끝의 기운을 꽁꽁 묶는다지.",
"desc": "기술·품속 물건 대기 시간 +30%"
},
"hbasic:musa": {
"name": "환도 베기",
"lore": "강휘의 허리에 찬 낡은 환도는 요괴를 벨 때마다 날이 닳았다지.",
"desc": "환도를 휘둘러 앞의 적을 벤다"
},
"hsk:musa#0": {
"name": "베어 가르기",
"lore": "바람보다 먼저 길을 열고 지나간 자리엔 갈라진 그림자만 남았다.",
"desc": "앞으로 돌진하며 지나간 적에게 160% 피해"
},
"hsk:musa#1": {
"name": "회오리 베기",
"lore": "한 바퀴 돌면 사방의 귀신이 낙엽처럼 흩날렸다고 전해진다.",
"desc": "주변 적에게 200% 피해 + 밀쳐냄"
},
"hsk:musa#2": {
"name": "철벽 자세",
"lore": "두 발을 땅에 박고 칼을 세우면 성벽도 부럽지 않았다지.",
"desc": "4초 동안 받는 피해 -50%, 최대 체력 20% 보호막"
},
"hsk:musa#3": {
"name": "검기 폭풍",
"lore": "칼끝에서 일어난 푸른 검기가 폭풍이 되어 온 사방을 쓸었다.",
"desc": "2.4초 동안 주변을 8번 베어 각 130% 피해"
},
"hbasic:archer": {
"name": "각궁 사격",
"lore": "설아가 아끼는 뿔 활은 시위 소리만으로도 잡귀가 물러났다지.",
"desc": "각궁으로 화살을 쏘아 적을 맞힌다"
},
"hsk:archer#0": {
"name": "세 갈래 화살",
"lore": "한 번 시위를 당기면 화살이 꽃잎처럼 활짝 퍼졌다고 한다.",
"desc": "화살 5발을 부채꼴로 쏴 각 110% 피해"
},
"hsk:archer#1": {
"name": "바람 구르기",
"lore": "설아는 바람결에 몸을 맡겨 칼날 사이를 스치듯 빠져나갔다.",
"desc": "가리킨 쪽으로 구르며 잠깐 무적"
},
"hsk:archer#2": {
"name": "화살비",
"lore": "먹구름 낀 하늘에서 화살이 소나기처럼 쏟아졌다는 전설이라지.",
"desc": "가리킨 곳에 3초 동안 화살비 (초당 120% 피해, 적이 느려짐)"
},
"hsk:archer#3": {
"name": "천궁 일시",
"lore": "하늘을 겨눈 단 한 발이 온 요괴의 심장을 꿰뚫었다고 전한다.",
"desc": "모든 적을 꿰뚫는 거대한 화살 (650% 피해)"
},
"hbasic:spear": {
"name": "창 찌르기",
"lore": "도윤의 긴 창은 한 번 내지르면 어둠도 한 치 물러섰다지.",
"desc": "창을 곧게 내질러 앞의 적을 찌른다"
},
"hsk:spear#0": {
"name": "돌격 찌르기",
"lore": "창끝을 앞세워 달리면 막아선 귀신도 길을 비켰다고 한다.",
"desc": "길게 돌진하며 180% 피해"
},
"hsk:spear#1": {
"name": "창 휘두르기",
"lore": "긴 창자루가 크게 한 바퀴 돌면 무리가 우수수 나가떨어졌다지.",
"desc": "넓게 휘둘러 170% 피해 + 크게 밀쳐냄"
},
"hsk:spear#2": {
"name": "투창",
"lore": "한 번 던진 창은 돌아오지 않는다 했으나, 적을 다 꿰고서야 멈췄다지.",
"desc": "모든 적을 꿰뚫는 창을 던져 260% 피해, 느려짐"
},
"hsk:spear#3": {
"name": "백창진",
"lore": "하늘이 갈라지듯 창비가 내리니 진 안에 선 자 살아 나간 이 없다지.",
"desc": "가리킨 곳 주변에 창 14자루를 떨어뜨려 각 200% 피해"
},
"hbasic:monk": {
"name": "연타",
"lore": "맨주먹이 쉴 틈 없이 오가니 바위도 먼지가 되었다지.",
"desc": "주먹을 빠르게 연달아 내질러 가까운 적을 친다"
},
"hsk:monk#0": {
"name": "비룡각",
"lore": "한 번 솟구쳐 발을 뻗으면 용이 하늘을 가르는 듯했다지.",
"desc": "날아차기로 돌진 후 착지 폭발 150%+150%"
},
"hsk:monk#1": {
"name": "장풍",
"lore": "숨을 모아 내뻗은 손끝에서 산바람이 터져 나왔다 한다.",
"desc": "큰 기운 덩어리를 날려 220% 피해 + 밀쳐냄"
},
"hsk:monk#2": {
"name": "금강불괴",
"lore": "절간 쇠종처럼 몸이 울릴 뿐 어떤 칼날도 살을 못 뚫었다지.",
"desc": "5초 동안 받는 피해 -60%, 체력 12% 회복"
},
"hsk:monk#3": {
"name": "백렬권",
"lore": "한 호흡에 백 번을 친다던 소문, 허풍만은 아니었다지.",
"desc": "1.6초 동안 앞쪽을 16번 때려 각 90% 피해"
},
"hbasic:gunner": {
"name": "화승총",
"lore": "심지에 불을 붙이면 산 너머 호랑이도 걸음을 멈췄다지.",
"desc": "화승총을 쏘아 멀리 있는 적을 맞힌다"
},
"hsk:gunner#0": {
"name": "벌떼 사격",
"lore": "총구를 벗어난 쇳알이 벌떼처럼 흩어져 앞을 쓸었다지.",
"desc": "가까운 적에게 쇠알 7발, 각 70% 피해 + 밀쳐냄"
},
"hsk:gunner#1": {
"name": "화약 구르기",
"lore": "구른 자리마다 화약 냄새가 남더니 이내 펑 하고 터졌다지.",
"desc": "구르며 지나간 자리에 폭발 140%를 남김"
},
"hsk:gunner#2": {
"name": "화약 단지",
"lore": "단지 속 화약이 한꺼번에 터지면 주막 지붕이 날아간다 했다.",
"desc": "가리킨 곳에 단지를 던져 1초 뒤 큰 폭발 320% + 기절"
},
"hsk:gunner#3": {
"name": "홍이포 포격",
"lore": "서양 배를 막던 큰 대포가 이번엔 요괴 무리 위로 불을 뿜는다.",
"desc": "가리킨 곳 주변에 포탄 8발, 각 280% 피해"
},
"hbasic:priest": {
"name": "방울 물결",
"lore": "무녀가 방울을 흔들면 맑은 소리가 물결처럼 번져 나갔다지.",
"desc": "방울을 흔들어 퍼지는 소리로 가까운 적을 친다"
},
"hsk:priest#0": {
"name": "방울 울림",
"lore": "귀신도 방울 소리 앞에서는 잠시 얼어붙는다 하지.",
"desc": "주변 적 1.2초 기절 + 180% 피해"
},
"hsk:priest#1": {
"name": "살풀이춤",
"lore": "굿판에서 춤사위 하나로 맺힌 살을 풀어 몸을 돌보았다지.",
"desc": "체력 25% 회복"
},
"hsk:priest#2": {
"name": "오방기 결계",
"lore": "다섯 빛깔 깃발을 꽂으면 그 안은 요괴도 함부로 못 드는 땅이라.",
"desc": "자기 자리에 5초 결계 (적 느려짐·초당 140% 피해, 안에서 받는 피해 -30%)"
},
"hsk:priest#3": {
"name": "신내림",
"lore": "신이 몸에 내리면 무녀의 눈빛부터 달라진다고들 하지.",
"desc": "8초 동안 공격력 +60%·공격 속도 +40%, 체력 30% 회복"
},
"hbasic:necro": {
"name": "원혼 구슬",
"lore": "한 맺힌 넋이 뭉쳐 푸른 구슬이 되어 떠돈다지.",
"desc": "원혼이 깃든 구슬을 날려 적을 맞힌다"
},
"hsk:necro#0": {
"name": "원혼 부르기",
"lore": "무덤가에서 이름을 세 번 부르면 떠돌던 넋이 곁에 선다지.",
"desc": "원혼 2마리를 10초 동안 부름"
},
"hsk:necro#1": {
"name": "흡혼광",
"lore": "푸른 빛줄기가 산 자의 기운을 빨아 흑운의 몸에 채웠다지.",
"desc": "직선 광선 200% 피해, 맞힌 적마다 체력 3% 회복"
},
"hsk:necro#2": {
"name": "혼비백산",
"lore": "으스스한 기운이 번지면 담 큰 자도 다리가 풀렸다지.",
"desc": "주변 적 2초 동안 크게 느려짐 + 밀쳐냄"
},
"hsk:necro#3": {
"name": "백골 행렬",
"lore": "버려진 싸움터의 백골들이 북소리에 맞춰 일어섰다 한다.",
"desc": "해골 병사 6명을 12초 동안 부름"
},
"hbasic:assassin": {
"name": "쌍단검",
"lore": "달빛 아래 두 칼날이 엇갈리면 소리 없이 끝났다지.",
"desc": "두 단검으로 가까운 적을 빠르게 벤다"
},
"hsk:assassin#0": {
"name": "그림자 건너기",
"lore": "자객은 그림자에서 그림자로 건너뛰어 어느새 등 뒤에 선다지.",
"desc": "가리킨 곳으로 순간이동, 도착 지점 150% 피해"
},
"hsk:assassin#1": {
"name": "표창",
"lore": "소매 속에서 번쩍인 쇠별 셋이 어둠을 갈랐다지.",
"desc": "빠른 표창 3발, 각 100% 피해"
},
"hsk:assassin#2": {
"name": "그림자 두르기",
"lore": "숨을 죽이고 어둠에 몸을 섞으면 눈앞에 서도 보지 못한다지.",
"desc": "3초 동안 적이 놓치고, 이동 +40%, 다음 공격은 치명타"
},
"hsk:assassin#3": {
"name": "그림자 난도",
"lore": "한 줄기 검은 바람이 지나간 뒤에야 적들은 쓰러졌다지.",
"desc": "가까운 적 8명에게 차례로 날아가 각 260% 피해"
},
"hbasic:dosa": {
"name": "부적 던지기",
"lore": "붉은 먹으로 쓴 부적 한 장이 칼보다 매서울 때가 있다지.",
"desc": "부적을 던져 적을 맞힌다"
},
"hsk:dosa#0": {
"name": "화염 부적",
"lore": "주사로 불 화 자를 그리면 닿는 곳마다 불길이 일었다지.",
"desc": "부딪히면 폭발 200% 피해 + 불태움"
},
"hsk:dosa#1": {
"name": "축지법",
"lore": "땅을 접어 걷는다는 도사의 비술, 천 리도 한걸음이라.",
"desc": "가리킨 곳으로 순간이동"
},
"hsk:dosa#2": {
"name": "뇌우 부적",
"lore": "먹구름 낀 밤 도사가 부적을 사르면 번개가 줄줄이 내리꽂혔다지",
"desc": "번개가 적 6명에게 튀며 각각 170% 피해"
},
"hsk:dosa#3": {
"name": "오행진",
"lore": "오행의 기운으로 그은 진 안에선 요괴도 발이 무거워진다",
"desc": "가리킨 곳에 6초 동안 큰 진을 펼친다 (초당 220% 피해, 크게 느려짐)"
},
"hbasic:yinyang": {
"name": "음양 구슬",
"lore": "흑과 백이 맞물려 도는 구슬에 음양사의 숨결이 깃들었다",
"desc": "흑백 구슬을 날려 적을 맞힌다"
},
"hsk:yinyang#0": {
"name": "태극 구슬",
"lore": "흑백 두 빛이 얽혀 주인 곁을 맴도는 작은 태극이라지",
"desc": "8초 동안 흑백 구슬 4개가 주위를 돌며 피해를 준다 (각 90%)"
},
"hsk:yinyang#1": {
"name": "음양 반전",
"lore": "음이 양이 되고 양이 음이 되니 상처도 뒤집힌다는 말이 있지",
"desc": "주변에 160% 피해, 체력 10% 회복"
},
"hsk:yinyang#2": {
"name": "식신 부르기",
"lore": "오려 낸 종이에 이름을 불러 넣으면 식신이 걸어 나온다지",
"desc": "종이 식신 3마리를 9초 동안 부른다"
},
"hsk:yinyang#3": {
"name": "태극파천",
"lore": "하늘과 땅이 갈라지는 소리가 나더니 태극이 터졌다고 한다",
"desc": "가리킨 곳에 1.2초 뒤 거대한 폭발, 750% 피해와 기절"
},
"hbasic:summoner": {
"name": "영혼 화살",
"lore": "죽은 이의 넋을 시위에 얹어 쏘면 길 잃은 혼이 길을 찾는다",
"desc": "영혼 화살을 쏘아 적을 맞힌다"
},
"hsk:summoner#0": {
"name": "영호 소환",
"lore": "산신의 곁을 지키던 영험한 호랑이 넋이 부름에 응한다",
"desc": "영혼 호랑이를 14초 동안 부른다 (강함)"
},
"hsk:summoner#1": {
"name": "영조 소환",
"lore": "산 너머 먼 곳까지 눈 밝은 영혼 새가 날아 적을 쫓는다지",
"desc": "멀리서 쏘는 영혼 새 3마리를 10초 동안 부른다"
},
"hsk:summoner#2": {
"name": "영혼 연결",
"lore": "부리는 이와 부림받는 넋이 한 줄 실로 이어져 숨을 나눈다",
"desc": "체력 18% 회복, 부림 6초 동안 강화 (+60%)"
},
"hsk:summoner#3": {
"name": "사신수 강림",
"lore": "동서남북 네 방위를 지키는 신령이 한자리에 내려선다",
"desc": "청룡·백호·주작·현무를 13초 동안 부른다"
},
"hbasic:berserker": {
"name": "쌍도끼",
"lore": "산중 나무꾼 못지않게 거친 사내가 양손에 도끼를 쥐었다",
"desc": "양손의 도끼를 휘둘러 가까운 적을 벤다"
},
"hsk:berserker#0": {
"name": "도끼 던지기",
"lore": "던진 도끼가 바람을 가르고 요괴의 뼈마디를 꿰뚫는다",
"desc": "꿰뚫는 도끼를 던져 200% 피해"
},
"hsk:berserker#1": {
"name": "도약 내려찍기",
"lore": "산비탈을 박차고 솟은 사내가 땅이 울리도록 내려앉았다",
"desc": "가리킨 곳으로 뛰어올라 착지하며 240% 피해와 기절"
},
"hsk:berserker#2": {
"name": "광폭화",
"lore": "눈이 붉게 뒤집히면 사내는 아픔도 두려움도 잊는다고 한다",
"desc": "6초 동안 공격력 +50%, 공격 속도 +50%, 입힌 피해의 10%만큼 체력 회복"
},
"hsk:berserker#3": {
"name": "피의 회오리",
"lore": "도끼날이 붉은 바람을 일으키니 가까이 선 자가 없었다",
"desc": "3초 동안 회전하며 12번 각 150% 피해, 받는 피해 -40%"
},
"hbasic:moon": {
"name": "쌍월도",
"lore": "초승달 닮은 두 자루 칼이 달빛 아래 춤을 춘다지",
"desc": "두 자루 월도로 가까운 적을 벤다"
},
"hsk:moon#0": {
"name": "초승달 검기",
"lore": "칼끝에서 풀려난 달빛 한 줄기가 어둠을 가른다",
"desc": "꿰뚫는 초승달 검기로 190% 피해"
},
"hsk:moon#1": {
"name": "월광 보법",
"lore": "달빛 위를 걷듯 스치니 베인 줄도 모르고 쓰러진다지",
"desc": "가리킨 곳으로 미끄러지며 지나간 적에게 140% 피해, 그동안 무적"
},
"hsk:moon#2": {
"name": "만월",
"lore": "보름달이 차오르는 밤엔 검희의 칼도 가장 환히 빛난다",
"desc": "주변 220% 피해, 적 2초 동안 느려짐"
},
"hsk:moon#3": {
"name": "월하난무",
"lore": "달 아래 열 명을 차례로 베고 끝에 보름달을 터뜨린다",
"desc": "적 10명에게 차례로 베어들고 마지막에 만월 폭발"
},
"hbasic:thunder": {
"name": "뇌전 언월도",
"lore": "푸른 번개가 날을 타고 흐르는 장군의 큰 칼이다",
"desc": "번개 서린 언월도로 가까운 적을 벤다"
},
"hsk:thunder#0": {
"name": "뇌창",
"lore": "하늘이 내려 던진 번개 창 하나가 한 줄로 요괴를 꿰뚫는다",
"desc": "번개 창이 직선으로 날아가 220% 피해"
},
"hsk:thunder#1": {
"name": "벼락 강림",
"lore": "장군이 칼을 치켜들자 맑은 하늘에서 벼락이 떨어졌다",
"desc": "가리킨 곳에 벼락, 260% 피해와 1초 기절"
},
"hsk:thunder#2": {
"name": "천둥 갑옷",
"lore": "우레 소리가 몸에 감겨 쇠 갑옷보다 단단히 지켜 준다",
"desc": "6초 동안 받는 피해 -35%, 주변 적에게 초당 80% 감전"
},
"hsk:thunder#3": {
"name": "뇌신강림",
"lore": "뇌신이 노하자 팔도 하늘이 갈라지고 벼락이 비처럼 쏟아졌다",
"desc": "방 전체에 벼락 16번, 각 260% 피해"
},
"hbasic:fox": {
"name": "여우불",
"lore": "구미호가 입에 문 여우구슬에서 푸른 불꽃이 피어난다",
"desc": "푸른 여우불을 날려 적을 태운다"
},
"hsk:fox#0": {
"name": "여우불 부채",
"lore": "부채를 한 번 펼치면 푸른 혼불이 줄줄이 뒤를 쫓는다",
"desc": "푸른 불 7개가 따라가며 각 90% 피해"
},
"hsk:fox#1": {
"name": "매혹",
"lore": "여우의 눈과 마주친 이는 제 이름도 잊고 멍하니 서 있다지",
"desc": "맞은 적 2.2초 동안 홀려 멈춤 + 150% 피해"
},
"hsk:fox#2": {
"name": "꼬리 감추기",
"lore": "꼬리 아홉을 감추고 사라진 여우는 어느새 등 뒤에 서 있더라지.",
"desc": "가리킨 곳으로 순간이동, 1초 무적, 그 자리에 여우불 폭발 120%"
},
"hsk:fox#3": {
"name": "구미 여우불",
"lore": "구미호의 아홉 꼬리마다 여우불이 하나씩 깃들었다고 전하지.",
"desc": "10초 동안 여우불 9개가 돌다가 가까운 적을 쫓아감"
},
"hbasic:reaper": {
"name": "저승 사슬",
"lore": "저승차사의 사슬에 묶인 혼은 이승으로 돌아가지 못한다고 하지.",
"desc": "사슬을 휘둘러 가까운 적을 친다."
},
"hsk:reaper#0": {
"name": "사슬 당기기",
"lore": "던진 사슬이 한 번 감기면 이름 불린 혼은 끌려오고 만다.",
"desc": "사슬을 던져 맞은 적을 끌어오고 160% 피해"
},
"hsk:reaper#1": {
"name": "명부 기록",
"lore": "명부에 이름이 오른 자는 먹물이 마르기 전에 저승길에 선다.",
"desc": "가리킨 곳에 표식, 4초 동안 초당 160% 피해"
},
"hsk:reaper#2": {
"name": "혼 거두기",
"lore": "차사가 낫을 휘두르면 흩어진 혼이 그의 품으로 모여든다지.",
"desc": "주변 170% 피해, 맞힌 적마다 체력 4% 회복"
},
"hsk:reaper#3": {
"name": "저승문",
"lore": "닫힌 저승문이 열리면 목숨 얼마 안 남은 자부터 빨려 든다.",
"desc": "가리킨 곳에 5초 동안 저승문 (초당 300%, 체력 15% 이하 적 25% 확률 즉사)"
},
"hbasic:haerang": {
"name": "물결 베기",
"lore": "수군장의 칼끝이 지나간 자리엔 파도 같은 흔적만 남았다.",
"desc": "칼을 휘둘러 앞의 적을 물결처럼 벤다."
},
"hsk:haerang#0": {
"name": "물살 가르기",
"lore": "물살을 타고 적진을 가르는 수군장의 배는 멈출 줄 몰랐다.",
"desc": "물살처럼 돌진하며 170% 피해"
},
"hsk:haerang#1": {
"name": "거북 방패",
"lore": "거북 등딱지처럼 단단한 방패는 왜적의 칼도 튕겨 냈다지.",
"desc": "4초 동안 받는 피해 -50% + 보호막 25%"
},
"hsk:haerang#2": {
"name": "소용돌이",
"lore": "바다가 성이 나면 소용돌이가 일어 배도 사람도 삼킨다 했다.",
"desc": "4초 동안 내 주변 소용돌이 (초당 130%, 느려짐)"
},
"hsk:haerang#3": {
"name": "거북선 포격",
"lore": "거북선 용머리에서 불을 뿜자 온 바다가 화약 내로 가득했지.",
"desc": "적에게 포탄 10발, 각 280%"
},
"hbasic:danbi": {
"name": "사냥 화살",
"lore": "매사냥꾼의 화살은 바람 소리보다 먼저 날아간다 했지.",
"desc": "가까운 적을 향해 화살을 쏜다."
},
"hsk:danbi#0": {
"name": "매 날리기",
"lore": "휘파람 한 번이면 사냥매가 구름을 뚫고 내려온다 하더라.",
"desc": "사냥매 2마리를 10초 동안 부름"
},
"hsk:danbi#1": {
"name": "연달아 쏘기",
"lore": "시위를 놓는 손이 보이지 않아 화살이 줄지어 날았다 하지.",
"desc": "화살 4발, 각 120%"
},
"hsk:danbi#2": {
"name": "올가미 덫",
"lore": "산짐승도 요괴도 올가미 줄에 발이 걸리면 도망치지 못했지.",
"desc": "가리킨 곳에 5초 동안 덫 (크게 느려짐, 초당 100%)"
},
"hsk:danbi#3": {
"name": "매의 폭풍",
"lore": "하늘이 매 떼로 어두워지더니 화살이 비처럼 쏟아졌다더라.",
"desc": "2초 동안 따라가는 화살 24발, 각 140%"
},
"hbasic:cheonrang": {
"name": "백호 언월도",
"lore": "백호신장이 쥔 언월도는 달빛처럼 희고 호랑이 발톱처럼 날카롭다.",
"desc": "언월도를 크게 휘둘러 앞의 적을 벤다."
},
"hsk:cheonrang#0": {
"name": "백호 돌격",
"lore": "흰 호랑이가 내달리면 산도 길을 비켜 주었다고 전하지.",
"desc": "돌진 240% + 끝에 160% 폭발, 무적"
},
"hsk:cheonrang#1": {
"name": "백호의 포효",
"lore": "백호의 포효가 골짜기를 울리면 요괴도 다리가 풀렸다 하지.",
"desc": "넓게 140% + 1.2초 기절"
},
"hsk:cheonrang#2": {
"name": "백호 혼령",
"lore": "백호의 옛 혼령이 신장의 부름에 안개 속에서 걸어 나왔다.",
"desc": "백호 혼령을 12초 동안 부름"
},
"hsk:cheonrang#3": {
"name": "백호신 강림",
"lore": "서쪽의 수호신이 몸에 내리니 신장의 두 눈이 금빛으로 타올랐다.",
"desc": "10초 동안 공격력 +70%·공격 속도 +50%, 주변을 10번 각 180%"
},
"hbasic:hwaryeon": {
"name": "주작 불씨",
"lore": "주작의 날갯짓에서 떨어진 불씨는 꺼지지 않고 무녀 곁을 맴돈다.",
"desc": "가까운 적을 향해 불씨를 날린다."
},
"hsk:hwaryeon#0": {
"name": "주작 깃털",
"lore": "주작이 깃을 털자 붉은 깃털마다 불이 붙어 적을 좇았다지.",
"desc": "따라가는 불깃털 6개, 각 130% + 불태움"
},
"hsk:hwaryeon#1": {
"name": "불사의 날개",
"lore": "재가 된 새가 다시 날아오르듯 무녀도 불길 속에서 일어선다.",
"desc": "체력 20% 회복 + 1.5초 무적"
},
"hsk:hwaryeon#2": {
"name": "화염 방울진",
"lore": "무녀가 방울을 울리며 춤추면 땅에 붉은 불의 진이 그려졌다.",
"desc": "가리킨 곳에 5초 동안 불의 진 (초당 220%)"
},
"hsk:hwaryeon#3": {
"name": "주작 강림",
"lore": "남쪽 하늘이 갈라지고 주작이 내린 불벼락이 온 땅을 태웠다.",
"desc": "적에게 불벼락 12번 각 340% + 체력 25% 회복"
},
"hbasic:dolsoe": {
"name": "쇠스랑 찍기",
"lore": "논밭 갈던 쇠스랑도 의병의 손에 들리면 창이 되었다지.",
"desc": "쇠스랑을 내리찍어 앞의 적을 친다."
},
"hsk:dolsoe#0": {
"name": "논두렁 돌진",
"lore": "논두렁을 달리던 다리 힘으로 돌쇠는 적진까지 단숨에 뛰었다.",
"desc": "앞으로 돌진하며 150% 피해"
},
"hsk:dolsoe#1": {
"name": "쇠스랑 휘돌리기",
"lore": "쇠스랑을 휘휘 돌리면 볏단 베듯 적이 나가떨어졌다 하지.",
"desc": "주변 적에게 170% 피해"
},
"hsk:dolsoe#2": {
"name": "막걸리 한 사발",
"lore": "농사일 끝에 들이켜는 한 사발에 없던 힘도 솟는다 했지.",
"desc": "체력 20% 회복 + 5초 동안 공격력 +20%"
},
"hsk:dolsoe#3": {
"name": "의병 봉기",
"lore": "나라가 어지러우면 호미 든 이웃들이 하나둘 모여들었다.",
"desc": "의병 3명을 12초 동안 부름"
},
"hbasic:pojol": {
"name": "육모방망이",
"lore": "포졸의 허리춤에서 떠난 적 없는 여섯 모 난 몽둥이라.",
"desc": "방망이를 휘둘러 가까운 적을 친다"
},
"hsk:pojol#0": {
"name": "포승줄 던지기",
"lore": "한번 걸리면 도깨비도 풀지 못한다던 포도청의 붉은 줄이다.",
"desc": "줄을 던져 150% 피해 + 1초 기절"
},
"hsk:pojol#1": {
"name": "게 섰거라!",
"lore": "포졸이 외치면 달아나던 놈도 발이 땅에 붙는다지.",
"desc": "주변 적 1.2초 기절 + 120% 피해"
},
"hsk:pojol#2": {
"name": "순라 돌기",
"lore": "밤길을 도는 순라꾼의 발걸음은 귀신도 피해 갔다 한다.",
"desc": "6초 동안 이동 속도 +35%, 받는 피해 -20%"
},
"hsk:pojol#3": {
"name": "포도청 출동",
"lore": "북소리 울리면 포도청 문이 열리고 포졸들이 쏟아졌지.",
"desc": "적에게 방망이를 8번 내려치기, 각 220% 피해"
},
"hbasic:yakcho": {
"name": "약초 주머니",
"lore": "산을 오르내리며 캔 풀뿌리가 가득 든 낡은 주머니다.",
"desc": "약초를 던져 적을 맞힌다"
},
"hsk:yakcho#0": {
"name": "쑥 연기",
"lore": "쑥을 태운 연기는 잡귀를 쫓고 독한 기운도 흩는다 했다.",
"desc": "4초 동안 연기를 피워 초당 90% 피해, 적을 느리게 함"
},
"hsk:yakcho#1": {
"name": "독초 세 갈래",
"lore": "뿌리 셋 갈라진 독초는 한 모금에 범도 눕힌다 하더라.",
"desc": "독초 3발 각 120% 피해 + 중독"
},
"hsk:yakcho#2": {
"name": "인삼 달인 물",
"lore": "백 년 묵은 산삼을 달인 물은 죽다 산 이도 일으킨다.",
"desc": "체력 30% 회복"
},
"hsk:yakcho#3": {
"name": "백초 비",
"lore": "온갖 풀잎이 비처럼 쏟아지니 상처마저 아물었다는 전설이다.",
"desc": "약초 비 12번 각 180% 피해, 내 체력 15% 회복"
},
"hbasic:namu": {
"name": "도끼 던지기",
"lore": "나무 베던 손도끼도 던지면 날아가 적의 뼈를 가른다.",
"desc": "도끼를 던져 적을 맞힌다"
},
"hsk:namu#0": {
"name": "통나무 굴리기",
"lore": "산비탈에서 굴러 내린 통나무에 호랑이도 비켜섰다 한다.",
"desc": "꿰뚫는 통나무 200% 피해 + 밀쳐냄"
},
"hsk:namu#1": {
"name": "도끼 회오리",
"lore": "도끼를 휘두르면 바람이 일어 낙엽도 적도 흩날린다.",
"desc": "주변에 160% 피해를 2번 줌"
},
"hsk:namu#2": {
"name": "산사람 근성",
"lore": "산에서 자란 몸은 웬만한 매질엔 꿈쩍도 않는 법이지.",
"desc": "보호막 25% + 5초 동안 받는 피해 -25%"
},
"hsk:namu#3": {
"name": "금도끼 은도끼",
"lore": "산신령이 건넨 금도끼와 은도끼가 사방에서 날아든다.",
"desc": "금·은 도끼 10개를 사방으로 던져 각 260% 피해"
},
"hbasic:geommu": {
"name": "쌍검 춤",
"lore": "두 자루 칼이 나비처럼 날면 구경하던 이도 넋을 잃었다.",
"desc": "쌍검으로 가까운 적을 벤다"
},
"hsk:geommu#0": {
"name": "꽃잎 걸음",
"lore": "꽃잎 지듯 사뿐히 걸으면 어느새 적의 코앞에 서 있다.",
"desc": "순간이동 + 그 자리에 150% 피해"
},
"hsk:geommu#1": {
"name": "칼춤 연무",
"lore": "소맷자락 따라 칼빛이 번지면 연무처럼 아득해진다.",
"desc": "주변을 6번 베기, 각 60% 피해"
},
"hsk:geommu#2": {
"name": "부채 가림",
"lore": "활짝 편 부채 뒤로 모습을 감추면 칼날도 비껴간다.",
"desc": "2초 무적 + 5초 동안 공격 속도 +30%"
},
"hsk:geommu#3": {
"name": "진주성 검무",
"lore": "진주성에서 왜장을 안고 뛰어든 논개의 넋이 깃든 춤이라.",
"desc": "적 사이를 넘나들며 10번 베기, 각 200% 피해"
},
"hbasic:mudang": {
"name": "방울 소리",
"lore": "무당이 흔드는 방울이 울리면 귀신이 먼저 고개를 든다.",
"desc": "방울 소리의 기운을 날려 적을 맞힌다"
},
"hsk:mudang#0": {
"name": "오방기 휘날림",
"lore": "청·홍·황·백·흑 다섯 깃발이 사방의 잡귀를 몰아낸다.",
"desc": "다섯 색 깃발 5발, 각 110% 피해"
},
"hsk:mudang#1": {
"name": "작두 타기",
"lore": "시퍼런 작두날 위에서도 신이 내리면 발이 베이지 않는다.",
"desc": "3초 무적 + 주변에 초당 120% 피해"
},
"hsk:mudang#2": {
"name": "넋 달래기",
"lore": "한 맺힌 넋을 달래면 이승에 남아 곁을 지켜 준다.",
"desc": "혼령 2명을 10초 동안 부름"
},
"hsk:mudang#3": {
"name": "대굿",
"lore": "징과 꽹과리가 밤새 울리는 큰 굿판엔 잡귀도 발을 못 뗀다.",
"desc": "큰 굿판을 벌여 6초 동안 넓은 자리에 초당 200% 피해, 적을 느리게 함"
},
"hbasic:hwarang": {
"name": "화랑 검",
"lore": "신라 화랑이 허리에 차고 산천을 누비던 곧은 칼이다.",
"desc": "검으로 가까운 적을 벤다"
},
"hsk:hwarang#0": {
"name": "임전무퇴",
"lore": "싸움에 나서면 물러서지 않는다는 화랑의 세속오계다.",
"desc": "6초 동안 공격력 +30%, 받는 피해 -20%"
},
"hsk:hwarang#1": {
"name": "말발굽 돌격",
"lore": "사다함이 말을 달려 적진으로 뛰어들던 기세 그대로다.",
"desc": "길게 돌진하며 180% 피해"
},
"hsk:hwarang#2": {
"name": "풍월 검기",
"lore": "풍월을 읊조리며 휘두르면 검기가 바람처럼 갈라 나간다지.",
"desc": "적을 꿰뚫는 검기 3발, 각 150%"
},
"hsk:hwarang#3": {
"name": "신라의 별",
"lore": "새벽 하늘의 별이 화랑의 칼끝 따라 쏟아졌다고 전한다.",
"desc": "별빛이 7번 떨어져 각 300%"
},
"hbasic:eosa": {
"name": "마패 치기",
"lore": "임금이 내린 마패, 말 대신 악당의 머리를 먼저 울린다.",
"desc": "마패로 가까운 적을 내려친다."
},
"hsk:eosa#0": {
"name": "암행어사 출두야!",
"lore": "'출두야!' 외침 한마디에 탐관오리의 다리가 풀렸다지.",
"desc": "주변 적을 1.5초 기절시키고 160% 피해"
},
"hsk:eosa#1": {
"name": "마패 빛",
"lore": "마패에 새긴 말이 빛으로 달려 어둠을 뚫는다지.",
"desc": "적을 꿰뚫는 빛 220%"
},
"hsk:eosa#2": {
"name": "변복 잠행",
"lore": "남루한 옷 한 벌이면 어사도 길손으로 감쪽같이 사라지지.",
"desc": "4초 동안 몸을 숨기고, 다음 공격은 치명타, 이동 속도 +30%"
},
"hsk:eosa#3": {
"name": "역졸 총출동",
"lore": "마패를 높이 들면 역졸들이 사방에서 몰려든다지.",
"desc": "역졸 4명을 12초 동안 부리고, 적에게 낙인 6번 각 220%"
},
"hbasic:sorikun": {
"name": "북장단",
"lore": "북채 한 번에 장단이 터지면 잡귀도 어깨를 들썩인다지.",
"desc": "북을 두드려 가까운 적을 친다."
},
"hsk:sorikun#0": {
"name": "진양조",
"lore": "느릿한 진양조 가락에 산도 숨을 늦춘다고 하지.",
"desc": "느린 소리가 서린 자리를 5초간 만들어 초당 100% 피해, 적 느려짐"
},
"hsk:sorikun#1": {
"name": "휘모리",
"lore": "휘모리장단이 몰아치면 귀신도 박자를 놓친다지.",
"desc": "빠른 장단 8발, 각 80%"
},
"hsk:sorikun#2": {
"name": "얼씨구!",
"lore": "추임새 한마디에 지친 몸도 어깨춤이 절로 난다지.",
"desc": "6초 동안 공격 속도 +35%, 체력 15% 회복"
},
"hsk:sorikun#3": {
"name": "한바탕 판소리",
"lore": "한바탕 소리가 터지면 온 집이 들썩이고 귀신이 넋을 잃지.",
"desc": "온 방에 울리는 소리 400%, 1.5초 기절"
},
"hbasic:eulji": {
"name": "대장군 창",
"lore": "고구려 대장군이 쥔 창은 수나라 군사를 꿰뚫었다지.",
"desc": "창으로 가까운 적을 찌른다."
},
"hsk:eulji#0": {
"name": "살수 대첩",
"lore": "살수의 강물을 터뜨려 수나라 대군을 휩쓸었다고 전한다.",
"desc": "물살이 서린 자리를 5초간 만들어 초당 150% 피해, 적 느려짐, 밀쳐냄"
},
"hsk:eulji#1": {
"name": "철기 돌격",
"lore": "철갑 두른 말들이 달려 나가면 막을 자가 없었다지.",
"desc": "무적 상태로 돌진해 220%"
},
"hsk:eulji#2": {
"name": "고구려 군단",
"lore": "깃발 아래 고구려 병사들이 땅에서 일어선다고 하지.",
"desc": "고구려 병사 3명을 14초 동안 부린다"
},
"hsk:eulji#3": {
"name": "여수장우중문시",
"lore": "붓끝으로 적장을 꾸짖은 시 한 수가 십만 대군을 물렸다지.",
"desc": "적 장수를 꾸짖는 시: 온 방 500%, 8초 동안 공격력 +40%"
},
"hbasic:haemosu": {
"name": "햇살 화살",
"lore": "해모수가 쏜 햇살은 어둠 속 요괴의 눈을 먼저 태웠다지.",
"desc": "햇살 화살을 쏜다."
},
"hsk:haemosu#0": {
"name": "오룡거 질주",
"lore": "다섯 용이 끄는 수레가 하늘길을 내달렸다고 전한다.",
"desc": "다섯 용 수레로 돌진해 250%"
},
"hsk:haemosu#1": {
"name": "태양 화살비",
"lore": "해가 쏟아내는 빛줄기가 비 되어 내린다고 하지.",
"desc": "햇살 화살 9발, 각 130%"
},
"hsk:haemosu#2": {
"name": "천제의 가호",
"lore": "천제의 아들에게 하늘이 내려준 가호가 몸을 감싼다지.",
"desc": "8초 동안 공격력 +40%, 보호막 30%"
},
"hsk:haemosu#3": {
"name": "하늘 문 열림",
"lore": "하늘 문이 열리면 햇빛 기둥이 땅을 내리꽂았다지.",
"desc": "하늘에서 햇빛 기둥 14번, 각 380%"
},
"hbasic:jipsin": {
"name": "지푸라기 주먹",
"lore": "볏짚 속에 든 건 설움뿐, 그래도 주먹은 제법 맵다지.",
"desc": "짚으로 만든 주먹으로 가까운 적을 친다."
},
"hsk:jipsin#0": {
"name": "짚단 날리기",
"lore": "묶은 짚단을 풀어 던지면 바람 타고 날카롭게 날아간다지.",
"desc": "짚단 5발, 각 110%"
},
"hsk:jipsin#1": {
"name": "허수아비 바꿔치기",
"lore": "논두렁 허수아비가 대신 서고 장군은 어느새 저만치 있지.",
"desc": "순간이동, 떠난 자리에서 미끼가 터져 180%"
},
"hsk:jipsin#2": {
"name": "백 번 쓰러져도",
"lore": "백 번 쓰러져도 짚 한 줌 추스르면 다시 일어난다지.",
"desc": "체력 35% 회복, 5초 동안 받는 피해 -40%"
},
"hsk:jipsin#3": {
"name": "허수아비 군단",
"lore": "들판의 허수아비들이 장군 부름에 줄지어 걸어 나온다지.",
"desc": "허수아비 병사 5명을 14초 동안 부린다"
},
"hbasic:bong": {
"name": "발톱",
"lore": "고양이 발톱 같지만 요괴 가죽도 단번에 긁어낸다지.",
"desc": "발톱으로 가까운 적을 할퀸다."
},
"hsk:bong#0": {
"name": "야성의 할퀴기",
"lore": "들짐승의 피가 끓으면 발톱이 먼저 앞서 나간다지.",
"desc": "돌진하며 할퀴어 170% 피해"
},
"hsk:bong#1": {
"name": "달밤 도약",
"lore": "보름달 밤이면 담장 위도 한달음에 넘어간다지.",
"desc": "가리킨 곳으로 뛰어올라 착지 시 200% + 기절"
},
"hsk:bong#2": {
"name": "울부짖음",
"lore": "산중 호랑이를 닮은 울음 한 번에 숲의 짐승이 모두 숨을 죽였다지",
"desc": "주변 적을 1.5초 동안 겁먹어 느려지게 하고, 6초 동안 공격력 +35%"
},
"hsk:bong#3": {
"name": "야수 해방",
"lore": "묶어 둔 짐승의 넋을 풀자 여우불이 달무리처럼 몸을 감쌌다지",
"desc": "10초 동안 공격력 +60%, 공격 속도 +60%, 흡혈 8%. 주변에 여우불 6개가 맴돈다"
}
};

(function () {
  const T = { boon: typeof BOONS !== "undefined" && BOONS, active: typeof ACTIVES !== "undefined" && ACTIVES, skill: typeof SKILLS !== "undefined" && SKILLS, shop: typeof SHOP_ITEMS !== "undefined" && SHOP_ITEMS, art: typeof ARTIFACTS !== "undefined" && ARTIFACTS, pet: typeof PETS !== "undefined" && PETS, title: typeof TITLES !== "undefined" && TITLES, curse: typeof CURSES !== "undefined" && CURSES };
  const C = {}; for (const ch of (typeof CHARS !== "undefined" ? CHARS : [])) C[ch.id] = ch;
  for (const full in CONCEPT_TEXT) { const [cat, k] = full.split(":"), v = CONCEPT_TEXT[full]; let o = null;
    if (cat === "hbasic") o = C[k] && C[k].basic; else if (cat === "hsk") { const [id, i] = k.split("#"); o = C[id] && C[id].sk && C[id].sk[+i]; } else o = T[cat] && T[cat][k];
    if (!o) continue; o.name = v.name; o.desc = v.desc; o.lore = v.lore; }
  /* 12-31: 펫은 등급이 높을수록 공격·회복·보호막이 PET_RAR_MUL 배 — 글에도 실제 숫자가 나오게 (글은 곱하기 전 숫자로 적어 둠) */
  const fix = (d, v, r) => d.replace(/([\d.]+)%/g, (m, n) => (Math.abs(+n - v * 100) < 0.01 ? +(v * 100 * r).toFixed(v < 0.2 ? 1 : 0) + "%" : m));
  if (T.pet && typeof PET_RAR_MUL !== "undefined") for (const k in T.pet) { const P = T.pet[k], r = PET_RAR_MUL[P.rar] || 1, q = P.pet || {}, cut = P.desc.search(/\d[\d.]*초마다/); if (r === 1 || cut < 0) continue; const hd = P.desc.slice(0, cut), bd = P.desc.slice(cut); P.desc = hd + (q.d ? fix(bd, q.d, r) : q.v ? fix(bd, q.v, r) : bd); }
})();

// 11-21 출시 설정 한곳 (사용자: 정식 출시 때 ① 보상형 광고만 — 광고 보면 30분간 혼불 획득량 증가 ② 영웅은 처음 10명 정도만 공개)
// CBT 동안에는 둘 다 꺼 둠(on/limit: false). 정식 출시 때 켜고, 광고 업체 연결은 ADS.show 안에서.
const _now = () => (typeof NOW === "function" ? NOW() : Date.now()); // 11-26 시계 조작 막기(ui.js NOW)
// 11-26 구글 계정 로그인: Firebase 콘솔에서 Google 로그인을 켠 뒤 나오는 '웹 클라이언트 ID'를 넣으면 구글 버튼이 보인다(비어 있으면 게스트만)
const GAUTH = { webClientId: "" };
const ADS = { // 11-25 사용자: "광고를 넣을 만한 적절한 보상 광고" — AdMob 보상형만(사용자가 스스로 누를 때만), 끼어드는 광고 없음
  on: false,            // 정식 출시 때 true (AdMob 계정·광고 단위 ID 를 앱에 넣은 뒤). 꺼져 있으면 버튼이 하나도 안 보임
  buffMin: 30,          // 등불 축복 시간(분)
  soulMul: 1.5,         // 등불 축복 동안 판에서 얻는 혼불 ×1.5
  caps: { bless: 3, revive: 3, double: 5, pull: 1, reroll: 3 }, // 하루 횟수 — bless 등불 축복 · revive 쓰러지면 다시 일어나기(판당 1번) · double 판 끝 혼불 두 배 · pull 무료 뽑기 한 번 더
  names: { bless: "등불 축복", revive: "다시 일어나기", double: "혼불 두 배", pull: "무료 뽑기 한 번 더", reroll: "강화 다시 뽑기" },
  active() { return !!(typeof SAVE !== "undefined" && SAVE && SAVE.adBuffUntil && _now() < SAVE.adBuffUntil); },
  leftMin() { return this.active() ? Math.ceil((SAVE.adBuffUntil - _now()) / 60000) : 0; },
  app() { try { return !!(typeof window !== "undefined" && window.YogoApp && YogoApp.showRewarded && (!YogoApp.adsOn || YogoApp.adsOn())); } catch (e) { return false; } }, // 광고 없는 앱(plain 판)은 adsOn() false
  day() { const d = new Date(_now()).toDateString(); if (!SAVE.adDay || SAVE.adDay.d !== d) SAVE.adDay = { d }; return SAVE.adDay; },
  left(k) { if (typeof SAVE === "undefined" || !SAVE) return 0; return Math.max(0, (this.caps[k] || 0) - (this.day()[k] || 0)); },
  // 이 자리에 버튼을 보일지: 광고가 켜져 있고(앱 안이거나 '광고 없이 보상'을 샀고) 오늘 횟수가 남았을 때
  can(k) { return this.on && (this.app() || !!(SAVE && SAVE.noAds)) && this.left(k) > 0; },
  // 광고를 끝까지 보면 done(true). '광고 없이 보상'을 산 사람은 광고 없이 바로 true
  show(k, done) {
    if (typeof k === "function") { done = k; k = "bless"; }
    if (!this.can(k)) { done(false); return; }
    const fin = (ok) => { if (ok) { this.day()[k] = (this.day()[k] || 0) + 1; if (typeof saveGame === "function") saveGame(); } try { if (typeof track === "function") track(ok ? "ad_reward" : "ad_skip", { k, noAds: !!SAVE.noAds }); } catch (e) { } done(!!ok); };
    if (SAVE.noAds) { fin(true); return; }
    const snd = () => { try { if (typeof AC !== "undefined" && AC && AC.state === "suspended") AC.resume(); } catch (e) { } }; // 11-27 광고가 닫히면 소리 다시
    let ended = false; window.adDone = (ok) => { if (ended) return; ended = true; window.adDone = null; snd(); if (typeof G !== "undefined" && G && G._adHold) G._adHold = false; fin(ok === true || ok === "true"); };
    window.adFail = (why) => { if (ended) return; ended = true; window.adDone = null; snd(); if (typeof UI !== "undefined") UI.toast(why === "noFill" ? "지금은 볼 수 있는 광고가 없어요 — 잠시 뒤에 다시 해 주세요" : "광고를 불러오지 못했어요 — 잠시 뒤에 다시 해 주세요", 2800); done(false); };
    try { if (typeof music === "function" && typeof AC !== "undefined" && AC && AC.state === "running") AC.suspend(); } catch (e) { }
    try { YogoApp.showRewarded(k); } catch (e) { window.adFail("err"); }
  },
  privacyOn() { try { return !!(window.YogoApp && YogoApp.adPrivacyRequired && YogoApp.adPrivacyRequired()); } catch (e) { return false; } }, // 11-27 유럽 등 동의가 필요한 곳
  grant() { SAVE.adBuffUntil = _now() + this.buffMin * 60000; if (typeof saveGame === "function") saveGame(); },
};
// 11-29 공식 인스타그램 (공지 창·설정·정보 화면에서 엶)
const SNS = { insta: "https://www.instagram.com/yogoerok_game/", instaId: "@yogoerok_game" };
// 영웅 순차 공개는 data.js 의 LAUNCH(출시일) · LAUNCH_FIRST(첫날 10명) · LAUNCH_LATER(2주마다 2명) — LAUNCH 를 넣으면 켜짐(CBT 동안 null = 모두 공개)
// 11-22 함께하기 중계 서버(TURN). 폰 데이터망끼리 직접 연결이 안 될 때 이 서버를 거쳐 잇는다.
// 무료 중계 서비스 계정을 만든 뒤 받은 주소·이름·비밀번호를 turn 에 넣는다. 예: [{ urls: "turn:<주소>:443?transport=tcp", username: "...", credential: "..." }]
// 11-29 url 을 넣으면(server/turn 배포 주소) 게임이 시작할 때 하루짜리 접속값을 받아 turn 에 채움. 비어 있으면 중계 없이(직접 연결만)
const NET_ICE = { turn: [], url: "https://yogoerok-turn.wjdaudrn091600.workers.dev/" };
// 11-22 CBT(시험판) 14일 출석 · 판 끝 설문. 정식 출시 때 on: false (출석은 원래 7일 출석으로 돌아감)
// 하루를 걸러도 이어서 센다(연속이 아니어도 됨). 14일째 '첫 등불 길잡이' 칭호(t_cbt). Play 정식 출시 조건(테스터 12명이 14일 참여)을 돕는다.
const CBT = { on: true, days: 14,
  gifts: [["coin", 3], ["yeop", 300], ["soul", 20], ["coin", 3], ["yeop", 500], ["soul", 30], ["coin", 8], ["yeop", 600], ["soul", 40], ["coin", 4], ["yeop", 800], ["soul", 50], ["coin", 5], ["title", 10]],
  survey: [3, 12] }; // 몇 번째 판이 끝났을 때 설문을 보일지
// 11-22 유료 상품 (Google Play 결제, 앱에서만). CBT 동안 on: false → 상점에 안 보이고 살 수 없음.
// 정식 출시 때: ① 사용자가 고른 상품을 items 에 넣고 ② Play Console '인앱 상품'에 같은 id 로 등록 ③ on: true.
// kind: "once" 한 번만 사는 것(광고 없이 축복 등 — 다시 깔아도 '구매 복원'으로 되찾음) / "pack" 여러 번 사는 것(은전 묶음 등)
// give: { coins, gold(엽전), soul(혼불), noAds: true, title: "t_…", chars: ["…"] }  · img: 그림 키 · 후보 목록은 바탕화면 요괴록_출시준비\과금_후보.txt
// 11-27 verify: 영수증 확인 서버 주소(server/iap_verify, Cloudflare Workers). 비어 있으면 확인 없이 지급(시험용). 정식 판매 전 꼭 채우기
// 11-29 꼼수 방지 판정 서버(server/guard). on 을 false 로 하면 기록·제재 모두 멈춤
const GUARD = { on: true, url: "https://yogoerok-guard.wjdaudrn091600.workers.dev/" };
const IAP = { on: false, verify: "https://yogoerok-iap.wjdaudrn091600.workers.dev/", items: [ // 11-22 사용자: 후보 모두 넣고 가격은 '광고 없이 축복'만 4,400원으로 조정. 값은 Play Console 인앱 상품(같은 id)에서 정함
  { sku: "no_ads_bless", kind: "once", price: "5,900원", name: "광고 없이 보상", desc: "광고를 보지 않고 바로 보상을 받아요 — 등불 축복 · 다시 일어나기 · 혼불 두 배 · 무료 뽑기 한 번 더 · 강화 다시 뽑기 (하루 횟수는 같아요). 한 번 사면 계속.", img: "ui_soul", give: { noAds: true } },
  { sku: "no_ads_plus", kind: "once", price: "9,900원", covers: "no_ads_bless", name: "광고 없이 보상 플러스", desc: "'광고 없이 보상'에 은전 60 · 혼불 300 을 더한 묶음. 한 번 사면 계속.", img: "ui_soul", give: { noAds: true, coins: 60, soul: 300 } }, // covers: 이걸 사면 그 상품도 가진 것으로, 그 상품을 이미 샀으면 이 묶음은 안 보임
  { sku: "starter_pack", kind: "once", price: "5,900원", days7: true, name: "시작 꾸러미", desc: "첫 우두머리를 잡은 뒤 사흘 동안만 — 은전 60 · 엽전 3,000 · 혼불 300", img: "cur_coin", give: { coins: 60, gold: 3000, soul: 300 } },
  { sku: "tavern_pass_30", kind: "pack", price: "4,900원", name: "주막 단골패 (30일)", desc: "30일 동안 매일 은전 5 · 주막 창고 혼불 +50%. 다시 사면 30일 늘어나요.", img: "ui_store_jar", give: { pass30: true } },
  { sku: "season_plus", kind: "pack", price: "9,900원", season: true, name: "토벌 시즌 상급 보상", desc: "이번 달 시즌 모든 단계에 상급 보상(은전·혼불)을 더해요. 이미 받은 단계도 바로 더해 줘요.", img: "ui_soul", give: { seasonPlus: true } },
  { sku: "coin_10", kind: "pack", price: "1,200원", name: "은전 한 줌", desc: "은전 10", img: "cur_coin", give: { coins: 10 } },
  { sku: "coin_55", kind: "pack", price: "5,900원", name: "은전 꾸러미", desc: "은전 55 (덤 5)", img: "cur_coin", give: { coins: 55 } },
  { sku: "coin_120", kind: "pack", price: "12,000원", name: "은전 궤짝", desc: "은전 120 (덤 20)", img: "cur_coin", give: { coins: 120 } },
  { sku: "coin_350", kind: "pack", price: "33,000원", name: "은전 곳간", desc: "은전 350 (덤 75)", img: "cur_coin", give: { coins: 350 } },
  { sku: "patron", kind: "once", price: "1,100원", name: "등불 후원 (응원)", desc: "만든 이를 응원해요 — '등불 후원자' 칭호(능력치 없음)", img: "ic_t_patron", give: { title: "t_patron" } },
] }; // 영웅 꾸밈(스킨)은 스킨 그림이 생기면 추가

// 11-22 운영(업데이트·점검). 사용자: "정식 출시 뒤엔 일괄 업데이트, 업데이트 때 공지·플레이 막기·접속 때 안내, 점검이면 점검 중이라고".
// update: "auto" = CBT 지금처럼(판이 끝나면 저절로 새 판) / "batch" = 정식(새 판이 나오면 공지 → 새 판 시작을 막고 '업데이트' 창, 받은 뒤 새 내용 안내)
// 점검·필요한 앱 버전은 사이트의 ops.json 으로 켜고 끔(작은 파일, 2분마다 확인 — 서버비 없음): tools/ops.py maint on "메시지" --until "14:00" / maint off / minapp 16
const OPS = { update: "auto", pollSec: 120, anaSample: 1 }; // anaSample: 통계를 보낼 사람 비율(CBT 1 = 모두, 정식 출시 0.2 권장 — PostHog 무료 한도 월 100만 건)

// ===================== 11-27 결투 등급전 =====================
// 방식(다른 게임 조사 → 요괴록식): 다른 토벌꾼의 '그림자'(컴퓨터가 모는 상대)와 3판 2선승. 서로 레벨 10 · 제단·숙련·펫 없음(기존 1대1 대전과 같은 조건).
// 점수: 센 상대를 이기면 더 많이(엘로 방식) · 첫 다섯 판은 '첫 겨룸'(얻는 점수 두 배, 져도 안 잃음) · 3연승부터 덤 · 호패가 오른 직후 3판은 강등 보호 · 아래 두 호패는 내려가지 않음
// 달마다 새로 시작: 점수의 6할을 잇고, 그 달 가장 높았던 호패만큼 은전·혼불. 하루 첫 3승까지만 은전(점수는 제한 없음). 도중에 나가면 패배.
// 실시간 사람 대 사람 등급전은 중계·판정 서버가 있어야 공정(지금 함께하기는 방장 기기가 판정) → 서버를 둔 뒤 2단계로.
const RANK = { on: false, // 정식 출시 때 true
  tiers: [{ k: "namu", name: "나무 호패", at: 0, col: "#a9824f" }, { k: "hoe", name: "회양목 호패", at: 300, col: "#d8b46a" }, { k: "ppul", name: "뿔 호패", at: 600, col: "#8a9aa8" },
    { k: "sanga", name: "상아 호패", at: 900, col: "#efe6cf" }, { k: "mugwa", name: "무과 급제", at: 1200, col: "#c8432a" }, { k: "jangwon", name: "장원", at: 1500, col: "#f0b45a" }],
  place: 5, win: 24, lose: 16, streakAt: 3, streakBonus: 6, guard: 3, dayWins: 3, dayCoin: 2, keep: 0.6,
  reward: [[2, 60], [4, 120], [6, 200], [9, 320], [12, 450], [16, 600]] }; // 달 끝 보상 [은전, 혼불] — 가장 높았던 호패 차례대로
const rankOn = () => RANK.on || (typeof ACCOUNT !== "undefined" && typeof DEV_ID !== "undefined" && ACCOUNT === DEV_ID);
const rankSeason = () => { const d = new Date(_now()); return d.getFullYear() * 100 + d.getMonth() + 1; };
const rankTier = (rp) => { let i = 0; RANK.tiers.forEach((t, j) => { if (rp >= t.at) i = j; }); return i; };
function rankSt() { // 이번 달 기록. 달이 바뀌었으면 지난 달 보상을 주고 새로 시작
  const s = rankSeason(); let R = SAVE.rank;
  if (!R) R = SAVE.rank = { s, rp: 0, best: 0, n: 0, w: 0, l: 0, streak: 0, guard: 0 };
  if (R.s !== s) {
    const bt = rankTier(R.best || 0), rw = R.n > 0 ? RANK.reward[bt] : null;
    if (rw) { SAVE.coins += rw[0]; SAVE.soul = (SAVE.soul || 0) + rw[1]; }
    const rp = Math.floor((R.rp || 0) * RANK.keep);
    SAVE.rank = R = { s, rp, best: rp, n: 0, w: 0, l: 0, streak: 0, guard: 0, last: rw ? { s: R.s, tier: bt, coin: rw[0], soul: rw[1], seen: false } : null };
    if (typeof saveGame === "function") saveGame();
  }
  return R;
}
const RANK_N1 = ["달밤", "서릿발", "범바위", "솔바람", "먹구름", "새벽", "외나무", "갈대밭", "장터", "고갯마루", "나루터", "대숲", "눈보라", "안개골"], RANK_N2 = ["검객", "나그네", "포졸", "사냥꾼", "선비", "무사", "한량", "도령", "길잡이"];
function rankOpp() { // 내 점수 가까이의 그림자 상대: 점수가 높을수록 세고 빠르고 기술을 많이 듦
  const R = rankSt(), orp = Math.max(0, R.rp + Math.round((Math.random() * 2 - 1) * 90)), k = Math.min(1, orp / 1500);
  return { rp: orp, mul: +(0.72 + k * 0.6).toFixed(3), react: +(0.55 - k * 0.41).toFixed(3), eq: 0.2 + k * 0.7,
    name: RANK_N1[Math.floor(Math.random() * RANK_N1.length)] + " " + RANK_N2[Math.floor(Math.random() * RANK_N2.length)] + "의 그림자" };
}
function rankBegin(orp) { const R = rankSt(); R.pend = orp; if (typeof saveGame === "function") saveGame(); } // 판 도중에 앱을 끄면 다음에 들어올 때 패배로 적음
function rankApply(win, orp) {
  const R = rankSt(), rp0 = R.rp, t0 = rankTier(rp0), placing = R.n < RANK.place;
  const E = 1 / (1 + Math.pow(10, ((orp || rp0) - rp0) / 400)); let d, bonus = 0, guarded = false, coin = 0;
  if (win) {
    d = Math.max(12, Math.min(36, Math.round(RANK.win * 2 * (1 - E)))); if (placing) d *= 2;
    R.streak = (R.streak || 0) + 1; if (R.streak >= RANK.streakAt) { bonus = RANK.streakBonus; d += bonus; }
    R.w++; const day = new Date(_now()).toDateString(); if (!R.day || R.day.d !== day) R.day = { d: day, w: 0 }; if (R.day.w < RANK.dayWins) { R.day.w++; coin = RANK.dayCoin; }
  } else {
    d = placing ? 0 : -Math.max(8, Math.min(24, Math.round(RANK.lose * 2 * E))); R.streak = 0; R.l++;
    const floor = RANK.tiers[t0].at;
    if (rp0 + d < floor && (t0 <= 1 || R.guard > 0)) { d = floor - rp0; guarded = t0 > 1; }
    if (R.guard > 0) R.guard--;
  }
  R.rp = Math.max(0, rp0 + d); R.n++; R.best = Math.max(R.best || 0, R.rp); delete R.pend;
  const t1 = rankTier(R.rp); if (t1 > t0) R.guard = RANK.guard;
  if (typeof saveGame === "function") saveGame();
  try { if (typeof track === "function") track("rank_end", { win: !!win, d, rp: R.rp, tier: RANK.tiers[t1].k, n: R.n }); } catch (e) { }
  return { win: !!win, d, rp0, rp: R.rp, t0, t1, up: t1 > t0, down: t1 < t0, bonus, guarded, coin, placing, n: R.n, streak: R.streak };
}

// ===================== 11-29 꼼수 방지 (게임 쪽) — 서버: server/guard (yogoerok-guard) =====================
// 1) 저장 봉인: 저장할 때마다 은전·엽전·혼불·결제 수를 봉인값(_sg)으로 묶어 둔다. 휴대폰 저장 파일·클라우드 저장을 직접 고치면 봉인이 깨지거나, 봉인 뒤 재화가 비정상으로 불어남 → 기록
// 2) 속도 조작: 무한의 방 판의 시작·끝을 서버 시각으로 재서, 게임 시계가 실제보다 1.5배 넘게 빨리 갔거나 방을 사람이 깰 수 없는 속도로 내려가면 기록
// 3) 시계 조작: 기기 시계가 서버와 하루 넘게 다르면 가볍게 기록(날짜 보상은 이미 NOW()가 막음)
// 기록은 서버로 보내고, 서버가 정한 단계에 따라: 1 주의 안내 · 2 순위표 제외 · 3 정한 만큼 재화 회수 · 4 기간 정지 · 5 영구 정지
// 자동은 2단계까지만, 3단계부터는 운영자가 증거를 보고 정함(tools/guard_admin.py). 개발자 계정·이 PC 시험에는 아무것도 안 함
const GUARD_SALT = "ygr-lantern-1129-";
function gHash(str) { let h1 = 0xdeadbeef, h2 = 0x41c6ce57; for (let i = 0; i < str.length; i++) { const ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); } h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909); return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36); }
const gCore = (s) => ({ c: s.coins | 0, g: s.gold | 0, s: s.soul | 0, o: Object.keys(s.iapOrders || {}).length });
const gSealOf = (id, k) => gHash(GUARD_SALT + id + "|" + k.c + "|" + k.g + "|" + k.s + "|" + k.o);
// 실제 주소(사이트·앱)에서만. 이 PC 시험(localhost)은 localStorage ygr_guard_test=1 일 때만
function guardOn() { if (typeof GUARD === "undefined" || !GUARD.on || !GUARD.url) return false; if (typeof DEV_ID !== "undefined" && typeof ACCOUNT !== "undefined" && ACCOUNT === DEV_ID) return false; if (typeof MOBILE_ONLY !== "undefined" && !MOBILE_ONLY) { try { return localStorage.getItem("ygr_guard_test") === "1"; } catch (e) { return false; } } return true; }
let G_Q = []; try { G_Q = JSON.parse(localStorage.getItem("ygr_gq") || "[]") || []; } catch (e) { G_Q = []; }
const G_SEEN = {};
// 우편·쿠폰·운영 선물처럼 공식으로 준 재화는 다음 봉인 때 "급증"에서 뺌
let G_ALW = { c: 0, s: 0, g: 0 };
function guardAllow(c, s, g) { G_ALW.c += c | 0; G_ALW.s += s | 0; G_ALW.g += g | 0; }
function guardFlag(k, ev) {
  if (!guardOn() || G_SEEN[k]) return; G_SEEN[k] = 1;
  G_Q.push({ k, ev: ev || {} }); G_Q = G_Q.slice(-10); try { localStorage.setItem("ygr_gq", JSON.stringify(G_Q)); } catch (e) { }
  try { track("guard_flag", { k }); } catch (e) { }
  clearTimeout(guardFlag._t); guardFlag._t = setTimeout(guardSend, 3000);
}
// 저장 봉인 확인: 봉인값이 위조됐거나, 결제 없이 봉인 뒤 재화가 크게 불었으면 기록
function guardCheck(id, s, where) {
  if (!guardOn() || !s || !id || (typeof DEV_ID !== "undefined" && id === DEV_ID)) return;
  const g = s._sg;
  if (!g) { try { if (localStorage.getItem("ygr_sgk_" + id)) guardFlag("other", { why: "seal_missing", where }); } catch (e) { } return; }
  if (gSealOf(id, g) !== g.h) { guardFlag("seal_forged", { where, c: s.coins }); return; }
  const k = gCore(s); if (k.o !== g.o) return; // 그 사이 결제가 있었으면 재화가 늘어도 정상
  const al = where === "write" ? G_ALW : { c: 0, s: 0, g: 0 };
  const dc = k.c - g.c - al.c, ds = k.s - g.s - al.s, dg = k.g - g.g - al.g;
  if (dc > 3000) guardFlag("coin_edit", { where, d: dc, c: k.c }); else if (dc > 300) guardFlag("coin_jump", { where, d: dc, c: k.c });
  if (ds > 300000) guardFlag("soul_edit", { where, d: ds });
  if (dg > 200000) guardFlag("gold_edit", { where, d: dg });
}
// 저장 문자열에 봉인을 새로 찍어 돌려준다 (ui.js ls.set 이 저장 열쇠 dbm2_save_* 를 쓸 때 부름)
function guardSealStr(id, v) {
  if (!guardOn() || !id || (typeof DEV_ID !== "undefined" && id === DEV_ID)) return v;
  try {
    const s = JSON.parse(v); if (!s || typeof s !== "object") return v;
    guardCheck(id, s, "write");
    const k = gCore(s); k.h = gSealOf(id, k); s._sg = k;
    if (typeof SAVE !== "undefined" && SAVE && typeof ACCOUNT !== "undefined" && ACCOUNT === id) { SAVE._sg = k; G_ALW = { c: 0, s: 0, g: 0 }; }
    try { localStorage.setItem("ygr_sgk_" + id, "1"); } catch (e) { }
    return JSON.stringify(s);
  } catch (e) { return v; }
}
async function guardPost(body) {
  if (!guardOn() || typeof CLOUD === "undefined" || !CLOUD.on || !CLOUD.uid) return null;
  const tok = await CLOUD.token();
  const r = await fetch(GUARD.url, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + tok }, body: JSON.stringify(body) });
  return r.json();
}
async function guardSend() {
  if (!G_Q.length) return;
  try {
    const flags = G_Q.slice(0, 5), j = await guardPost({ op: "flag", flags, ver: typeof GAME_VERSION !== "undefined" ? GAME_VERSION : "" });
    if (j && j.ok) { G_Q = G_Q.slice(flags.length); try { localStorage.setItem("ygr_gq", JSON.stringify(G_Q)); } catch (e) { } guardApply(j.st); }
  } catch (e) { }
}
// 지금 단계 (서버에서 받은 것, 없으면 이 기기에 남긴 것 — 인터넷이 끊겨도 정지는 유지)
let G_ST = null;
function guardSt() { if (G_ST) return G_ST; try { return JSON.parse(localStorage.getItem("ygr_gs_" + ACCOUNT) || "null"); } catch (e) { return null; } }
function guardLv() { if (!guardOn()) return 0; const s = guardSt(); if (!s) return 0; if (s.lv === 4 && s.until && (typeof NOW === "function" ? NOW() : Date.now()) > s.until) return 2; return s.lv || 0; }
const G_TXT = {
  1: ["토벌 기록 확인 안내", "게임 기록에서 정상적이지 않은 부분이 발견되었습니다. 저장 파일 변경, 속도 조작 프로그램 사용은 이용약관에 따라 제재 대상입니다. 정상적으로 즐기고 계셨다면 이 안내는 무시하셔도 됩니다."],
  2: ["순위표 제외 안내", "비정상 기록이 확인되어 주간 순위표에서 제외되었습니다. 혼자 하는 원정은 그대로 즐길 수 있습니다."],
  3: ["재화 회수 안내", "비정상적으로 얻은 재화를 확인하여 회수했습니다. 순위표 제외도 함께 적용됩니다."],
  4: ["이용 정지 안내", "이용약관 위반으로 정해진 기간 동안 이용이 정지되었습니다."],
  5: ["영구 이용 정지 안내", "이용약관을 반복하여 위반하여 이용이 영구 정지되었습니다."],
};
function guardNotice(st, force) {
  if (!st || !st.lv || !G_TXT[st.lv]) return;
  const key = "ygr_gn_" + ACCOUNT, sig = st.lv + "|" + (st.until || 0) + "|" + (st.tid || 0);
  if (!force && localStorage.getItem(key) === sig) return;
  try { localStorage.setItem(key, sig); } catch (e) { }
  const [h, p] = G_TXT[st.lv], until = st.lv === 4 && st.until ? `<p style="text-align:center"><b>정지 끝: ${new Date(st.until).toLocaleString()}</b></p>` : "";
  const why = st.reason && !/^자동/.test(st.reason) ? `<p class="muted" style="text-align:center">사유: ${esc(st.reason)}</p>` : "";
  const block = st.lv >= 4;
  UI.modal(`<h2>${esc(h)}</h2><p style="text-align:center;line-height:1.7">${esc(p)}</p>${until}${why}<p class="muted" style="text-align:center">잘못된 조치라고 생각되면 ${esc(SUPPORT.mail)} 로 계정 아이디와 함께 알려 주세요.</p><div class="center">${block ? "" : '<button class="btn gold" id="gnok">확인</button>'}</div>`);
  const b = document.getElementById("gnok"); if (b) b.onclick = () => UI.closeModal();
}
function guardApply(st) {
  if (!guardOn() || typeof ACCOUNT === "undefined" || !ACCOUNT) return;
  G_ST = st || { lv: 0 }; try { localStorage.setItem("ygr_gs_" + ACCOUNT, JSON.stringify(G_ST)); } catch (e) { }
  if (st && st.lv === 3 && st.take && st.tid && SAVE && (SAVE.gTook || 0) !== st.tid) { // 회수 (한 번만)
    const t = st.take; SAVE.coins = Math.max(0, (SAVE.coins || 0) - (t.coins || 0)); SAVE.soul = Math.max(0, (SAVE.soul || 0) - (t.soul || 0)); SAVE.gold = Math.max(0, (SAVE.gold || 0) - (t.gold || 0));
    SAVE.gTook = st.tid; saveGame(); try { CLOUD.push(true); } catch (e) { }
    guardPost({ op: "took", tid: st.tid }).catch(() => { });
  }
  if (!(typeof G !== "undefined" && G)) guardNotice(st);
}
// 새 판 막기 (기간·영구 정지) — UI.startRun 맨 앞에서 부름
function guardGate() { const lv = guardLv(); if (lv >= 4) { guardNotice(guardSt(), true); return true; } return false; }
// 순위표에서 숨길 계정 (서버 공개 목록, 10분 보관)
let G_HID = null, G_HID_T = 0;
function guardHiddenLoad() { if (!guardOn() || Date.now() - G_HID_T < 600000) return; G_HID_T = Date.now(); fetch(GUARD.url + "?hidden=1").then((r) => r.json()).then((a) => { if (Array.isArray(a)) G_HID = new Set(a); }).catch(() => { }); }
function guardHidden(uid) { return !!(G_HID && G_HID.has(uid)); }
// 시작 인사: 서버 단계·서버 시각 받기 (로그인 뒤, 30분마다)
async function guardHello() {
  if (!guardOn()) return; guardHiddenLoad();
  try {
    const j = await guardPost({ op: "hello" }); if (!j || !j.ok) return;
    if (j.now && Math.abs(j.now - Date.now()) > 864e5 && !localStorage.getItem("ygr_gclk_" + new Date().toDateString())) { try { localStorage.setItem("ygr_gclk_" + new Date().toDateString(), "1"); } catch (e) { } guardFlag("clock", { d: Math.round((Date.now() - j.now) / 36e5) }); }
    guardApply(j.st); guardSend();
  } catch (e) { }
}
setInterval(() => { try { if (typeof SAVE !== "undefined" && SAVE) guardHello(); } catch (e) { } }, 30 * 60000);
// 판 시작·끝을 서버 시각으로 (무한의 방만 — 순위표에 오르는 판)
let G_RUN = null;
async function guardRunStart(opt) {
  G_RUN = null; if (!guardOn() || !opt || opt.mode !== "endless" || opt.multi || opt.daily) return;
  const run = { p0: performance.now(), s0: 0 }; G_RUN = run;
  try { const j = await guardPost({ op: "hello" }); if (j && j.now) run.s0 = j.now; } catch (e) { }
}
async function guardRunEnd(r) {
  const run = G_RUN; G_RUN = null; if (!run || !run.s0 || !r || r.mode !== "endless") return;
  try {
    const j = await guardPost({ op: "hello" }); if (!j || !j.now) return;
    const sv = (j.now - run.s0) / 1000, cl = (performance.now() - run.p0) / 1000, rooms = r.endless || 0;
    if (sv > 60 && cl / sv > 1.5) guardFlag("speed", { cl: Math.round(cl), sv: Math.round(sv), rooms });
    if (rooms >= 10 && sv < rooms * 3) guardFlag("board_fast", { rooms, sv: Math.round(sv) });
  } catch (e) { }
}

// ===================== 11-29 우편함 · 쿠폰 (상업 모바일 게임 표준) =====================
// 가져온 곳: 한국 모바일 게임 공통의 '우편함'(점검 보상·출시 기념 선물·사과 보상을 기간 안에 받기)과 '쿠폰 입력'(SNS 이벤트 쿠폰).
// 왜: 점검·오류 보상을 앱 업데이트 없이 줄 수 있고, 인스타그램 @yogoerok_game 쿠폰 이벤트로 새 사람을 데려오고 돌아오게 함.
// 내용은 사이트 ops.json 의 mail · coupons (tools/ops.py mail/coupon 으로 바꿈 → 2분 안에 모든 기기). 서버비 0.
// 한 계정에 한 번씩(SAVE.mailGot · SAVE.coupons). 날짜는 기기 시계 조작을 막는 NOW() 로, 한국 시각 기준.
const MAIL_GIFT = { coins: ["cur_coin", "은전"], soul: ["ui_soul", "혼불"], gold: ["cur_yeop", "엽전"] };
const kst = (d, end) => Date.parse(d + (end ? "T23:59:59+09:00" : "T00:00:00+09:00"));
function mailOpen(m, now) { return m && m.id && (!m.from || now >= kst(m.from)) && (!m.until || now <= kst(m.until, true)); }
function mailList() {
  if (typeof OPS_ST === "undefined" || !SAVE) return [];
  const now = NOW(), got = SAVE.mailGot || {};
  return (OPS_ST.mail || []).filter((m) => mailOpen(m, now)).map((m) => ({ ...m, got: !!got[m.id] }));
}
function mailNew() { try { return mailList().some((m) => !m.got); } catch (e) { return false; } }
function mailBadge() { const b = document.getElementById("mailb"); if (!b) return; const has = mailNew(), dot = b.querySelector(".ndot"); if (has && !dot) b.insertAdjacentHTML("beforeend", '<i class="ndot"></i>'); else if (!has && dot) dot.remove(); }
// 선물 주기 → 받은 목록 [그림, 이름, 수]
function giftGive(g) {
  const got = []; g = g || {};
  if (typeof guardAllow === "function") guardAllow(g.coins || 0, g.soul || 0, g.gold || 0); // 공식 선물은 '은전 급증'으로 보지 않음
  if (g.coins) { SAVE.coins += g.coins | 0; got.push([...MAIL_GIFT.coins, g.coins | 0]); }
  if (g.soul) { SAVE.soul = (SAVE.soul || 0) + (g.soul | 0); got.push([...MAIL_GIFT.soul, g.soul | 0]); }
  if (g.gold) { SAVE.gold += g.gold | 0; got.push([...MAIL_GIFT.gold, g.gold | 0]); }
  if (g.title && typeof TITLES !== "undefined" && TITLES[g.title]) { SAVE.titles[g.title] = 1; got.push(["ic_" + g.title, TITLES[g.title].name, 1]); }
  return got;
}
const giftText = (g) => Object.keys(MAIL_GIFT).filter((k) => g && g[k]).map((k) => `${imgSrc(MAIL_GIFT[k][0]) ? `<img class="emoi" src="${imgSrc(MAIL_GIFT[k][0])}" alt="">` : ""}${MAIL_GIFT[k][1]} ${g[k]}`).join(" · ") + (g && g.title && typeof TITLES !== "undefined" && TITLES[g.title] ? ` · 칭호 「${esc(TITLES[g.title].name)}」` : "");
function mailTake(ids) {
  const L = mailList().filter((m) => !m.got && ids.includes(m.id)); if (!L.length) return;
  SAVE.mailGot = SAVE.mailGot || {}; let got = [];
  for (const m of L) { SAVE.mailGot[m.id] = NOW(); got = got.concat(giftGive(m.gift)); try { track("mail_take", { id: m.id }); } catch (e) { } }
  // 오래된 받은 기록은 정리(목록에 없는 것만, 1년 지난 것)
  for (const k in SAVE.mailGot) if (NOW() - SAVE.mailGot[k] > 365 * 864e5) delete SAVE.mailGot[k];
  saveGame(); try { CLOUD.push(true); } catch (e) { }
  // 같은 종류는 합쳐서 보여 줌
  const sum = {}; for (const [ic, nm, n] of got) { const k = ic + "|" + nm; sum[k] = (sum[k] || 0) + n; }
  UI.loot(L.length > 1 ? `우편 ${L.length}통을 받았어요` : L[0].title, Object.entries(sum).map(([k, n]) => [...k.split("|"), n]));
}
// 쿠폰: ops.json 에는 쿠폰 글자 대신 해시만 둠(공개 전에 들여다봐도 모르게). 틀린 입력은 10분에 5번까지
let CP_TRY = [];
function couponHash(code) { return gHash("cp-" + code); }
function couponTry(raw) {
  const code = String(raw || "").trim().toUpperCase().replace(/[\s-]/g, "");
  if (!/^[A-Z0-9가-힣]{4,20}$/.test(code)) return "쿠폰 번호를 다시 확인해 주세요";
  CP_TRY = CP_TRY.filter((t) => Date.now() - t < 600000); if (CP_TRY.length >= 5) return "잠시 뒤 다시 입력해 주세요";
  const h = couponHash(code), now = NOW(), c = ((typeof OPS_ST !== "undefined" && OPS_ST.coupons) || []).find((x) => x && x.h === h);
  if (!c) { CP_TRY.push(Date.now()); return "없는 쿠폰이에요"; }
  if ((c.from && now < kst(c.from)) || (c.until && now > kst(c.until, true))) return "사용 기간이 아닌 쿠폰이에요";
  SAVE.coupons = SAVE.coupons || {}; if (SAVE.coupons[h]) return "이미 받은 쿠폰이에요";
  SAVE.coupons[h] = NOW(); const got = giftGive(c.gift); saveGame(); try { CLOUD.push(true); } catch (e) { } try { track("coupon_ok", { n: c.name || "" }); } catch (e) { }
  UI.loot(c.name ? `쿠폰: ${c.name}` : "쿠폰 선물", got); return null;
}
function uiMailbox() { // ui.js 보다 먼저 읽히므로 UI 에 직접 붙이지 않음(UI 가 아직 없음)
  const L = mailList(), left = (m) => { if (!m.until) return ""; const d = Math.floor((kst(m.until, true) - NOW()) / 864e5); return d < 1 ? "오늘까지" : `${d}일 남음`; };
  const rows = L.length ? L.map((m) => `<div class="card mailc${m.got ? " got" : ""}"><div class="mailt"><b>${esc(m.title || "선물")}</b><small class="muted">${m.got ? "받음" : left(m)}</small></div>${m.body ? `<p class="muted">${esc(m.body)}</p>` : ""}<div class="mailg">${giftText(m.gift)}</div>${m.got ? "" : `<button class="btn gold sm" data-mid="${esc(m.id)}">받기</button>`}</div>`).join("") : `<div class="mailempty" style="background-image:url(${imgSrc("ui_mail_empty")})"><p>지금은 도착한 우편이 없어요.<br><small>점검 보상이나 기념 선물이 오면 까치가 물어다 놓아요.</small></p></div>`;
  const any = L.some((m) => !m.got);
  UI.frame("우편함", `<div style="max-width:640px;margin:0 auto">
    <div class="card cpbox"><b>쿠폰 입력</b><p class="muted">공식 인스타그램 이벤트에서 쿠폰을 받을 수 있어요. <b>${esc((typeof SNS !== "undefined" && SNS.instaId) || "")}</b></p><div class="cprow"><input id="cpin" maxlength="24" autocomplete="off" placeholder="쿠폰 번호"><button class="btn" id="cpgo">받기</button></div><small id="cpmsg" class="muted"></small></div>
    ${any ? '<div class="center"><button class="btn gold" id="mailall">모두 받기</button></div>' : ""}${rows}</div>`, () => UI.menu());
  document.querySelectorAll("[data-mid]").forEach((b) => (b.onclick = () => { mailTake([b.dataset.mid]); uiMailbox(); }));
  if ($("#mailall")) $("#mailall").onclick = () => { mailTake(L.filter((m) => !m.got).map((m) => m.id)); uiMailbox(); };
  $("#cpgo").onclick = () => { const e = couponTry($("#cpin").value); if (e) $("#cpmsg").textContent = e; else uiMailbox(); };
  $("#cpin").onkeydown = (ev) => { if (ev.key === "Enter") $("#cpgo").click(); };
}

// 11-21 영어 사전 (gen_i18n.py 가 만듦 — 고칠 땐 art_raw/i18n_en_cache.json 고치고 다시 실행)
const I18N_EN = {"내 둘레를 치는 기술이 {0}초 뒤 한 번 더 터짐 (원래 피해의 {1}%). 맞은 요괴를 밀쳐 냄": "Skills that hit around you burst again after {0}s ({1}% of their damage), knocking yokai back", "날리는 기술이 양옆으로 한 발씩 더 나감 (한 발 피해 {0}%). 맞은 요괴는 {1}% 느려짐": "Thrown skills fire one more to each side ({0}% damage each). Yokai hit are slowed by {1}%", "바닥에 까는 기술이 {0}% 넓어짐. 그 안의 요괴는 받는 피해 {1}% 증가": "Placed skills grow {0}% wider. Yokai inside take {1}% more damage", "순간 이동하면 떠난 자리가 터짐 (공격력의 {0}%). 맞은 요괴는 {1}초 기절": "Blinking makes the spot you left explode ({0}% of Attack), stunning yokai for {1}s", "빛줄기·벼락 기술이 옆의 요괴 하나에게 튐 (원래 피해의 {0}%). {1}초 기절": "Beam and lightning skills jump to one nearby yokai ({0}% of their damage), stunning it for {1}s", "몸을 지키는 기술을 쓰면 둘레 요괴가 {0}초 동안 {1}% 느려짐": "Protective skills slow nearby yokai by {1}% for {0}s", "체력이 가득 차고 남은 회복의 절반이 보호막이 됨": "Half of any healing beyond full HP becomes a shield", "소환 기술이 한 마리 더 부름": "Summoning skills call one more", "기본 공격에 맞은 적이 {0}초 동안 {1}% 느려짐": "Basic attacks slow enemies by {1}% for {0}s", "치명타가 터지면 번개가 {0}명에게 튐 (한 명당 공격력의 {1}%)": "On a critical hit, lightning jumps to {0} enemies ({1}% of Attack each)", "적이 죽으면 터져서 주변에 공격력의 {0}% 피해": "Slain enemies explode for {0}% of Attack nearby", "맞으면 때린 요괴에게 내 공격력의 {0}% 피해": "When hit, deal {0}% of your Attack to the attacker", "{0}초마다 최대 체력의 {1}% 회복": "Restore {1}% of max HP every {0}s", "기술 대기시간 -{0}%": "Skill cooldown -{0}%", "[오방 부적] 붉은 부적 {0}+누런 부적 {1} → 공격력 +{2}%, 맞으면 때린 요괴에게 공격력의 {3}% 피해": "[Five-Color Talisman] Red Talisman {0} + Yellow Talisman {1} → Attack +{2}%, deal {3}% of Attack to attackers when hit", "강화 대신 엽전 +{0}": "Take +{0} coins instead", "스토리에서 만나요": "Meet them in the story", "매듭 추": "Knot Weight", "등불 장대": "Lantern Pole", "다가가기": "Come closer", "숨은 오방 카드 — 부적 색을 모아서 열렸어요": "Hidden Obang card — unlocked by matching talisman colors", "무료 뽑기 한 번 더": "One more free draw", "지금은 볼 수 있는 광고가 없어요 — 잠시 뒤에 다시 해 주세요": "No ad is available right now — please try again in a moment", "광고를 불러오지 못했어요 — 잠시 뒤에 다시 해 주세요": "Couldn't load the ad — please try again in a moment", "\"배짱이 좋구나.\" 엽전 +{0}": "\"You have nerve.\" Coins +{0}", "\"이 아래엔 두꺼비가 왕 노릇을 한다오.\" 혼불 +{0}": "\"Down below, a toad plays king.\" Soulfire +{0}", "\"갚을 때까지 살아 돌아와요.\" 엽전 +{0}": "\"Come back alive until you pay me back.\" Coins +{0}", "\"옳거니!\" 장승이 길을 비킨다 · 엽전 +{0} · 혼불 +{1}": "\"Well said!\" The jangseung steps aside · Coins +{0} · Soulfire +{1}", "같은 색 부적 {0}장 + 짝 색 {1}장 → 숨은 오방 카드가 나와요": "{0} talismans of one color + {1} of its pair → a hidden Obang card appears", "'광고 없이 보상'에 은전 {0} · 혼불 {1} 을 더한 묶음. 한 번 사면 계속.": "Ad-free rewards plus Jade {0} and Soulfire {1}. Buy once, keep forever.", "첫 우두머리를 잡은 뒤 사흘 동안만 — 은전 {0} · 엽전 {1} · 혼불 {2}": "Only for three days after your first boss — Jade {0} · Coins {1} · Soulfire {2}", "{0}일 동안 매일 은전 {1} · 주막 창고 혼불 +{2}%. 다시 사면 {3}일 늘어나요.": "Jade {1} every day for {0} days · Tavern storage Soulfire +{2}%. Buy again to add {3} days.", "이번 달 시즌 모든 단계에 상급 보상(은전·혼불)을 더해요. 이미 받은 단계도 바로 더해 줘요.": "Adds premium rewards (Jade, Soulfire) to every tier of this month's season, including tiers you already claimed.", "은전 한 줌": "Handful of Jade", "은전 꾸러미": "Pouch of Jade", "은전 궤짝": "Chest of Jade", "은전 곳간": "Vault of Jade", "은전 {0} (덤 {1})": "Jade {0} ({1} bonus)","품속 물건 버튼으로 써요": "Use with the Pocket Item button", "대기 {0}초": "Cooldown {0}s", "가격 엽전 {0}": "Price {0} coins", "내 엽전 {0}": "You have {0}", "밟으면 사요": "Step on it to buy", "모자라요": "Not enough coins", "{0}층 {1}/{2} 관문": "Floor {0} · Gate {1}/{2}", "{0}층 ({1}회차) {2}/{3} 관문": "Floor {0} (Loop {1}) · Gate {2}/{3}", "{0}번째 방": "Room {0}", "{0}라운드": "Round {0}", "🔒 잠금 중이라 줍지 않아요 (멈춤 창에서 풀기)": "🔒 Locked, so not picked up (unlock in the pause menu)", "강화 (Common)": "Blessing (Common)", "강화 (Rare)": "Blessing (Rare)", "강화 (Epic)": "Blessing (Epic)", "강화 (Legendary)": "Blessing (Legendary)", "강화 (Boss)": "Blessing (Boss)","그림자 기운":"Shadow element","빛·번개에 약해요":"Weak to light and lightning","서리 기운":"Frost element","불·번개에 약해요":"Weak to fire and lightning","불 기운":"Fire element","물·서리에 약해요":"Weak to water and frost","독 기운":"Poison element","바람·빛에 약해요":"Weak to wind and light","저승 기운":"Underworld element","빛·불에 약해요":"Weak to light and fire","{0} 관문":"Gate {0}","{0}/{1} 관문":"Gate {0}/{1}","{0}장 {1}관문":"Chapter {0}, Gate {1}","{0}장 중간 우두머리":"Chapter {0} Mid-Boss","다섯 빛":"Five Lights","소원: 강화 둘":"Wish: two Blessings","쿠폰 번호":"Coupon code","쿠폰 입력":"Enter Coupon","공식 인스타그램 이벤트에서 쿠폰을 받을 수 있어요.":"You can get coupons from events on our official Instagram.","점검 보상이나 기념 선물이 오면 까치가 물어다 놓아요.":"When maintenance rewards or gifts arrive, the magpie brings them here.","지금은 도착한 우편이 없어요.":"No mail has arrived yet.","친구가 생기면 '부르기' 한 번으로 같은 판에 들어와요.":"Once you have friends, one tap on 'Invite' brings them into your run.","함께하기의 '아무나와'로 만난 토벌꾼은 대기방에서 '친구 맺기'를 눌러요.":"To befriend a hunter you met via 'With Anyone', tap 'Add Friend' in the lobby.","이번 주 무한의 방":"This week's Endless Rooms","피의 저주 (받는 피해 +{0}%)":"Curse of Blood (damage taken +{0}%)","질주의 저주 (요괴가 {0}% 빨라져요)":"Curse of Swiftness (yokai {0}% faster)","무리의 저주 (방마다 요괴 +{0}%)":"Curse of the Horde (+{0}% yokai per room)","강철의 저주 (요괴가 받는 피해 -{0}%)":"Curse of Iron (yokai take {0}% less damage)","봉인의 저주 (기술·품속 물건 대기 시간 +{0}%)":"Curse of Sealing (Skill & Pocket Item cooldown +{0}%)","어둠의 저주 (시야가 좁아져요)":"Curse of Darkness (your vision narrows)","메마름의 저주 (회복 효과 절반)":"Curse of Drought (healing halved)","원한의 저주 (쓰러진 요괴가 잠시 뒤 터져요)":"Curse of Grudge (fallen yokai explode shortly after)","공격력 +{0}%, 맞으면 공격자에게 내 공격력 {1}% 반사":"ATK +{0}%, reflect {1}% of your ATK to attackers when hit","火 붉은 부적":"火 Red Talisman","金 흰 부적":"金 White Talisman","붉은 부적":"Red Talisman","흰 부적":"White Talisman","풀려난 요괴록을 다시 묶는 이야기 · 도달 {0}장":"Rebinding the scattered Yogoerok · Reached Chapter {0}","모든 영웅 공통 · 아직 못 본 조합 {0}가지":"Shared by all heroes · {0} synergies not yet seen","{0}/{1} · 다음 단계까지 약 {2}판 · 이 영웅 공격력·체력 +{3}% (판을 할수록 올라요)":"{0}/{1} · ~{2} runs to next tier · This hero's ATK & HP +{3}% (grows as you play)","기술·품속 물건 대기 시간 +{0}%":"Skill & Pocket Item cooldown +{0}%","출발 · {0}장 · 보통":"Start · Chapter {0} · Normal","등급별":"By Grade","얻는 방법별":"By Source","하급 · +{0}":"Crude · +{0}","비기 대기 -{0}%, 기술 대기 -{1}%":"Ultimate cooldown -{0}%, Skill cooldown -{1}%","비기 대기 -{0}%":"Ultimate cooldown -{0}%","얻는 법: 특수 임무 · 맞지 않고 관문 끝내기":"How to get: Special Mission · Clear a Gate without being hit","얻는 법: 스토리 · {0}장 우두머리":"How to get: Story · Chapter {0} Boss","얻는 법: 스토리 · 스토리 중간 우두머리 {0}마리":"How to get: Story · Defeat {0} Story mid-bosses","가기":"Go","괴이한 방 {0}번":"Strange Room {0} times","오늘의 괴담 도전":"Daily Tale Challenge","우두머리 토벌전 완료":"Boss Hunt Complete","Music: 한입 미스터리 channel gugak · Chapter music·SFX·boss voices":"Music: Korean traditional music from the Hanip Mystery channel · Chapter music, sound effects, boss voices","· 레벨이 오를 때 강화는":"· For level-up blessings,","다음 단계까지 경험 {0}":"{0} EXP to next tier","장 이야기 다시 보기":"Replay Chapter Story","아래 확률은 게임이 실제로 뽑을 때 쓰는 값에서 자동으로 만든 표예요. 뽑기는 게임 안 재화(은전·엽전)로만 하며, 현재 현금 결제는 없어요.":"The rates below are tables generated automatically from the values the game actually uses when summoning. Summons use in-game currency only (jade and coins), and there are currently no cash payments.","🎰 영웅 뽑기 ({0}회 은전 {1} · {2}회 {3})":"🎰 Hero Summon ({0}× Jade {1} · {2}× {3})","🏺 보물 뽑기 ({0}회 은전 {1} · {2}회 {3})":"🏺 Relic Summon ({0}× Jade {1} · {2}× {3})","하급":"Crude","🐾 펫 뽑기 ({0}회 은전 {1} · {2}회 {3})":"🐾 Pet Summon ({0}× Jade {1} · {2}× {3})","🏷 칭호 뽑기 ({0}회 은전 {1} · {2}회 {3})":"🏷 Title Summon ({0}× Jade {1} · {2}× {3})","보물 뽑기 ({0}회 은전 {1} · {2}회 {3})":"Relic Summon ({0}× Jade {1} · {2}× {3})","영웅 뽑기 ({0}회 은전 {1} · {2}회 {3})":"Hero Summon ({0}× Jade {1} · {2}× {3})","펫 뽑기 ({0}회 은전 {1} · {2}회 {3})":"Pet Summon ({0}× Jade {1} · {2}× {3})","칭호 뽑기 ({0}회 은전 {1} · {2}회 {3})":"Title Summon ({0}× Jade {1} · {2}× {3})","♾️ 무한의 방 · {0}층 {1}/{2} 관문 · {3}번째 방 · 쉬움 · 그림자 기운":"♾️ Endless Rooms · Floor {0} · Gate {1}/{2} · Room {3} · Easy · Shadow element","무한의 방 · {0}층 {1}/{2} 관문 · {3}번째 방 · 쉬움 · 그림자 기운":"Endless Rooms · Floor {0} · Gate {1}/{2} · Room {3} · Easy · Shadow element","강화 '넓어지는 결계': 깔아 두는 기술이 {0}% 넓어지고, 안의 요괴가 {1}% 더 아파한다":"Blessing 'Widening Barrier': placed skills grow {0}% wider, and yokai inside take {1}% more damage","강화 '불길 자취'·'매의 눈'. 대신 판 내내 봉인의 저주 (기술·품속 물건 대기 시간 +{0}%)":"Blessings 'Flame Trail' · 'Hawk Eye'. In return, a Curse of Sealing lingers all run (Skill & Pocket Item cooldown +{0}%)","이번 주 기세 · 무리의 저주(방마다 요괴 +{0}%) · 보상 {1}배":"This Week's Momentum · Curse of the Horde (+{0}% yokai per room) · Rewards ×{1}","무한의 방 {0}층":"Endless Rooms Floor {0}","얼굴 = 지금 있는 방 · 나무패 = 방 종류(우두머리·중간 우두머리·상점·우물·보물·센 요괴·괴이한 방·시련) · 붉은 문 = 홍살문 · 흐린 방은 안 가 본 방":"Face = your current room · Wooden tag = room type (Boss · Mid-Boss · Shop · Well · Relic · Strong Yokai · Strange Room · Trial) · Red door = Red Gate · Dim rooms = not yet visited","갈래 부적":"Forked Talisman","부적 한 장이 셋으로 갈라져 날아간다.":"A single talisman splits into three and flies out.","날리는 기술이 양옆으로 하나씩 더 나가({0}%) 맞은 요괴 발을 묶는다":"Thrown skills fire one more to each side ({0}%), rooting the yokai they hit","검은 부적":"Black Talisman","水 검은 부적":"水 Black Talisman","장":" cards","「비를 부르는 부적」":"「Rain-Calling Talisman」","초당 체력 {0}% 회복, 기술 대기 -{1}%":"Restore {0}% HP per second, Skill cooldown -{1}%","푸른 부적":"Blue Talisman","木 푸른 부적":"木 Blue Talisman","{0}% 엽전 +{1}·강화 하나 / {2}% 체력 -{3}% · 몸이 성해 유리":"{0}% coins +{1} · one blessing / {2}% HP -{3}% · Better at high HP","도깨비들이 윷놀이 한 판에 끼워 준다. \"던져 보게! 나온 만큼 챙겨 주지.\"":"The dokkaebi let you join a round of yut. \"Go on, throw! You'll get as much as you roll.\"","미궁 한가운데 등불 켠 주막이 있다. 주모가 국자를 휘두르며 웃는다. \"이런 데서 장사가 되냐고요? 목숨 건 손님이 제일 후하거든요.\"":"A lantern-lit tavern stands in the heart of the labyrinth. The innkeeper waves her ladle and laughs. \"Business, in a place like this? Folk with their lives on the line pay the best.\"","층 우두머리 · 근거리 · 그림자 속성":"Floor Boss · Melee · Shadow","〔K〕 넋은 혼불이 되어 남으니까, 제단에 바치고 다시 내려가 봐요.":"〔K〕 spirits linger as Soulfire, so offer them at the altar and head back down.","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 〔K〕 넋은 혼불이 되어 남으니까, 제단에 바치고 다시 내려가 봐요.":"Welcome, hunter. You have the look of someone fresh from their first trip into the labyrinth. It's all right if you fall — 〔K〕 spirits linger as Soulfire, so offer them at the altar and head back down.","· 임무 보상":"· Mission Reward","[조합] 부적 다발+산울림 → 기술 대기 -{0}%, 산울림 +{1}%":"[Synergy] Talisman Bundle + Mountain Echo → Skill cooldown -{0}%, Mountain Echo +{1}%","청룡언월 각성":"Awakened Azure Dragon Glaive","사흘 벼린 칼날에 마침내 청룡이 내려앉았다 하지.":"They say an azure dragon at last came to rest on a blade honed for three days.","해태 가죽 각성":"Awakened Haetae Hide","불을 먹는 해태가 제 가죽을 내주었다는 이야기라.":"The tale goes that the fire-eating haetae gave up its own hide.","삼족오의 눈 각성":"Awakened Eye of the Samjogo","해 속 세 발 까마귀의 눈이 깃들면 빗나가는 법이 없다지.":"Once the eye of the sun's three-legged crow dwells in you, they say, no shot ever misses.","도사의 부적함 각성":"Awakened Taoist's Talisman Case","기술 대기 -{0}%, 메아리 +{1}%":"Skill cooldown -{0}%, Echo +{1}%","전우치가 두고 간 부적함이라, 주문이 쉴 새 없이 돈다.":"Jeon Uchi left this talisman case behind, and its spells turn without rest.","비호의 발톱 각성":"Awakened Flying Tiger Claws","날아다니는 범의 발톱이 손끝에 돋았다 하더라.":"They say the claws of a flying tiger sprouted from the fingertips.","천년 산삼 각성":"Awakened Thousand-Year Ginseng","산신령이 숨겨 둔 천년 산삼 한 뿌리라 한다.":"A single root of thousand-year wild ginseng, they say, hidden away by the mountain spirit.","불길 자취":"Flame Trail","내달린 길목마다 칼바람이 한 번 더 스치더라.":"Along every path you dashed, a blade wind swept through once more.","돌진으로 스친 요괴를 한 번 더 벰 (돌진 피해의 {0}%). 멈춘 뒤 잠깐 다치지 않음":"Dashes strike grazed yokai once more ({0}% of dash damage). You can't be hurt for a moment after stopping","메아리 파동":"Echo Wave","한 번 울린 기운이 산울림처럼 되돌아온다.":"Power rung out once comes back like a mountain echo.","둘레를 치는 기술이 잠시 뒤 한 번 더 울려({0}%) 요괴를 밀쳐 낸다":"Area skills ring out once more a moment later ({0}%), knocking yokai back","쇠가죽 울림":"Ironhide Roar","몸을 굳히며 내지른 기합에 요괴 발목이 묶인다.":"The shout you let out as you steel your body binds the yokai's feet.","몸을 다지는 기술을 쓰면 둘레 요괴가 느려진다 ({0}%, {1}초)":"Body-hardening skills slow nearby yokai ({0}%, {1}s)","넘치는 기운":"Overflowing Vigor","가득 찬 기운이 넘쳐 몸을 감싼다.":"Brimming vigor spills over and wraps around you.","넘친 회복의 절반이 보호막이 된다":"Half of excess healing becomes a shield","넓어지는 결계":"Widening Barrier","땅에 그은 결계가 넓어지며 요괴 숨통을 죈다.":"The barrier drawn on the ground spreads wide and chokes the yokai.","깔아 두는 기술이 {0}% 넓어지고, 안의 요괴가 {1}% 더 아파한다":"Placed skills grow {0}% wider, and yokai inside take {1}% more damage","잔상 폭발":"Afterimage Burst","몸이 떠난 자리에 남은 그림자가 뒤늦게 터진다.":"The shadow left behind where you stood bursts a beat later.","순간 옮겨 가면 떠난 자리가 터져({0}%) 요괴가 잠깐 얼어붙는다":"Blinking away makes the spot you left explode ({0}%), briefly freezing yokai","겹몸 부름":"Twin Summoning","그림자 속에서 같은 벗이 하나 더 일어난다.":"From the shadows, one more of the same companion rises.","부르는 기술이 한 마리 더 부른다":"Summoning skills call one more","벼락 갈래":"Forked Lightning","내리친 벼락이 곁의 요괴에게 갈라져 튄다.":"The lightning you bring down forks onto the yokai nearby.","빛줄기·벼락 기술이 맞힌 요괴 곁 하나에게 튀어({0}%) 잠깐 굳힌다":"Beam and lightning skills arc to one yokai beside the target ({0}%), briefly stunning it","비를 부르는 부적":"Rain-Calling Talisman","목":"Wood","수":"Water","가뭄 든 고을에서 무당이 쓰던 기우 부적. 빗줄기가 상처를 씻는다.":"A rain-calling talisman shamans used in drought-stricken villages. Its rain washes wounds clean.","[오방 부적] 푸른 부적 {0}+검은 부적 {1} → 초당 체력 {2}% 회복, 기술 대기 -{3}%":"[Five-Color Talisman] Blue Talisman {0} + Black Talisman {1} → Restore {2}% HP per second, Skill cooldown -{3}%","장승의 쇠못":"Jangseung's Iron Nail","토":"Earth","금":"Metal","마을 어귀 장승에 박아 둔 쇠못. 경계를 넘는 것은 꿰뚫린다.":"An iron nail driven into the jangseung at the village entrance. Whatever crosses the boundary is pierced.","[오방 부적] 누런 부적 {0}+흰 부적 {1} → 받는 피해 -{2}%, 치명타 피해 +{3}%":"[Five-Color Talisman] Yellow Talisman {0} + White Talisman {1} → Damage taken -{2}%, Crit damage +{3}%","남문 불도장":"South Gate Fire Seal","화":"Fire","도성 남문은 불의 문. 그 문지방에 찍은 붉은 도장은 요괴를 태운다.":"The capital's South Gate is the gate of fire. The red seal stamped on its threshold burns yokai.","[오방 부적] 붉은 부적 {0}+누런 부적 {1} → 공격력 +{2}%, 맞으면 공격자에게 내 공격력 {3}% 반사":"[Five-Color Talisman] Red Talisman {0} + Yellow Talisman {1} → ATK +{2}%, reflect {3}% of your ATK to attackers when hit","맞지 않고 관문 끝내기":"Clear a Gate without being hit","스토리 중간 우두머리 {0}마리":"Defeat {0} Story mid-bosses","비기 대기 -{0}%, 공격력 +{1}%":"Ultimate cooldown -{0}%, ATK +{1}%","맞지 않고 관문 {0}번":"Clear {0} Gates without being hit","능력치 없음: 만든 이를 응원한 표식":"No stats: a mark of supporting the creator","저주 관문 {0}번":"Clear {0} Cursed Gates","스토리 {0}장 도달 + 저주 관문 {1}번":"Reach Story Chapter {0} + Clear {1} Cursed Gates","스토리 전체 완료 + 무한의 방 {0}번째 방 + 우두머리 토벌전 완료":"Complete the whole Story + Reach Room {0} in Endless Rooms + Complete the Boss Hunt","아궁이에서 검은 불이 타고 있었다. 장작도 없이, 소리도 없이. 아침마다 대충 놓던 정화수 그릇이 깨져 있었다.\n검은 불 속에서 쪽 찐 머리에 앞치마를 두른 무언가가 일어섰다. 머리 위로 먹 글씨가 떠올랐다. 재를 먹는 불귀.\n반디: \"요괴야! 바닥의 물 자국을 밟아. 그 위에선 검은 불이 수그러들어!\"":"A black fire burned in the hearth, with no wood and no sound. The bowl of offering water I set out so carelessly each morning lay broken.\nFrom the black flames rose a thing with a pinned bun and an apron. Words in ink surfaced above its head: Ash-Eating Fire Wraith.\nBandi: \"It's a yokai! Step on the water stains on the floor. The black fire dies down there!\"","뒷산 석굴에서 도깨비들이 패를 갈라 싸우고 있었다. 서로를 '왕'이라 부른다. 누가 진짜 왕인지 이름이 뒤섞여 버렸다.\n반디: \"이쪽을 치면 저쪽이 덤벼. 한 무리씩!\"":"In a stone cave behind the village, the dokkaebi had split into warring bands. Each side hailed its own \"King.\" Their names were so muddled that none could say who the true king was.\nBandi: \"Hit one side and the other jumps you. One band at a time!\"","동구 밖 석빙고에서 서리가 뿜어져 나와 시냇물이 한여름 밤에 얼었다. 얼음이 마을 우물 쪽으로 번진다.\n반디: \"우물까지 얼면 마을 물이 끊겨! 서둘러!\"":"Frost poured from the stone icehouse beyond the village gate, and the stream froze on a midsummer night. Now the ice creeps toward the village well.\nBandi: \"If the well freezes, the village loses its water! Hurry!\"","장날 밤, 대장간 불이 지붕보다 높이 치솟아 장터로 번졌다. 불가사리 떼가 장꾼들의 쇠붙이를 노린다.\n반디: \"갇힌 장꾼들부터 빼내!\"":"On market night, the Forge fire leapt higher than the roof and spread through the market. A swarm of bulgasari hungers for the merchants' iron.\nBandi: \"Get the trapped merchants out first!\"","미나리꽝이 썩은 늪이 되었다. 안개 속에서 아홉 꼬리 여인이 물 위를 걸어왔다. 머리 위 먹 글씨는 '사람을 홀리는 여우'.\n구미호: \"길을 알려 줄까? 두꺼비 왕은 서쪽 갈대밭에 있단다.\"":"The water parsley field had become a rotting swamp. Out of the mist, a woman with nine tails came walking across the water. The ink above her head read \"The Fox Who Bewitches Men.\"\nGumiho: \"Shall I show you the way? The Toad King waits in the western reeds, my dear.\"","마을 끝 상엿집 마룻바닥 아래로 끝없는 돌계단이 나 있었다. 저승길이다.\n반디: \"…저승 기운 때문인가. 빛이 자꾸 흐려져.\"":"Beneath the floor of the bier house at the village edge, an endless stone stair led down. The road to the underworld.\nBandi: \"...Is it the air of the underworld? My light keeps fading.\"","마을로 돌아오는 길, 장승 앞에 흑필회가 기다리고 있었다. 석빙고의 아전, 떠돌이 필사꾼, 처음 보는 몰락 양반 차림의 사내.\n셋이 동시에 붓을 휘두르자 장승의 얼굴이 검게 덧칠되었다. 마을을 닫는 장승.":"On the road home, the Black Brush Society waited before the jangseung: the clerk from the stone icehouse, a wandering copyist, and a stranger dressed as a fallen yangban.\nThe three swung their brushes as one, and black overpainting covered the jangseung's face. The Jangseung That Seals the Village.","부엌의 불귀는 책에 빨려 들어가기 전, 깨진 정화수 그릇 쪽으로 손을 뻗었다.\n나: \"…왜 그쪽으로 손을 뻗었을까.\"\n장독대. 독마다 금이 가며 검은 장이 흘러나온다. 독이 다 깨지기 전에 장 귀신을 막아야 한다.\n쓰러진 독 귀신이 손가락으로 땅에 말 마(午) 자를 그었다. 말날. 장 담그는 날. 올봄 할멈이 앓느라 장을 못 담갔던 게 떠올랐다.":"Before the book drew it in, the kitchen's fire wraith reached toward the broken bowl of offering water.\nMe: \"...Why did it reach for that?\"\nThe jar terrace. Jar after jar cracks, and black sauce seeps out. The sauce ghost must be stopped before every jar breaks.\nThe fallen jar ghost traced the character for Horse (午) on the ground. Horse Day, the day for making sauce. I remembered: Granny was ill this spring and never made any.","곳간에서 쥐 떼가 쏟아져 나왔다. 그 뒤에서 비늘마다 먹이 번진 구렁이가 똬리를 틀고 있었다. 곡식을 훔치는 구렁이.\n반디: \"봉인해! 책에 묶는 게 법도야.\"":"Rats came pouring from the granary. Behind them coiled a great serpent, ink bleeding across every scale. The Grain-Stealing Serpent.\nBandi: \"Seal it! The law is to bind it in the book.\"","구렁이가 쓰러지자 곳간 안쪽에 우리 집 곡식이 하나도 빠짐없이 쌓여 있었다. 훔친 게 아니라 지키고 있었던 것이다.\n반디: \"먹에 물들면 다 이상한 짓을 해. 그래서 묶는 거야.\"\n측신 각시: \"…삼천이백열둘, 삼천이백열셋… 아이고! 너 때문에 까먹었잖아!\"\n측신 각시: \"너 옆에 그거. 냄새 나. 묵은 벼루 냄새.\"\n반디: \"무, 무슨 냄새!\"\n측신 각시: \"아니다, 됐어. 뒷간 귀신이 냄새 타령하면 웃기지. 삼천이백… 아, 또 까먹었다.\"":"When the serpent fell, there at the back of the granary lay all our grain, not one kernel missing. It had not been stealing. It had been guarding.\nBandi: \"Once the ink stains them, they all act strangely. That's why we bind them.\"\nMaiden Cheuksin: \"...Three thousand two hundred twelve, three thousand two hundred thirteen... Aigo! You made me lose count!\"\nMaiden Cheuksin: \"That thing beside you. It smells. Like a stale inkstone.\"\nBandi: \"Wh-what smell?!\"\nMaiden Cheuksin: \"No, never mind. A privy ghost fussing about smells is a joke. Three thousand two hundred... ah, lost it again.\"","대청에 들어서자 집 전체가 비틀렸다. 대들보의 상량문이 검게 번져 있었다. 집 전체를 짊어진 듯한 늙은 대감이 내려왔다. 집을 무너뜨리는 대들보 귀신.\n반디: \"네 기둥에 표식이 있어! 동서남북 하나씩 밟아!\"":"As I stepped into the main hall, the whole house twisted. The blessing written on the great beam had bled black. Down came an old lord who seemed to bear the entire house on his back. The Beam Ghost That Topples Houses.\nBandi: \"There are marks at the four pillars! Step on each: east, west, south, north!\"","성주 대감: \"…너는… 등불 장의 아이가…\"\n반디: \"얼른 봉인해!\"\n나: \"방금 뭐라고 했어?\"\n반디: \"먹에 물들면 헛소리를 해.\"\n다섯 장이 돌아오자 할멈이 눈을 떴다. 할멈은 첫 장 '재를 먹는 불귀'에 등불을 가까이 댔다. 검은 글씨 아래로 희미하게 다른 글씨가 비쳤다.\n달래 할멈: \"조왕 할미는… 무사하시냐. 얘야, 이 책은 누가 고쳐 쓰고 있다. 그리고 맨 끝 장에 있는 그것이…\"\n할멈의 손등에서 먹이 확 번졌다. 할멈은 다시 깊은 잠에 빠졌다. 사당 마루 밑에는 검은 붓 자국과 하얀 등잔 재가 남아 있었다.\n반디: \"나머지 장들은 마을로 흩어졌어. 다 찾아야 할머니가 깨어나셔.\"\n나: \"조왕 할미, 터주 대감, 업 구렁이, 측신 각시, 성주 대감. …갔다 올게요.\"":"Seongju Daegam: \"...You... the lantern maker's child...\"\nBandi: \"Seal it, quick!\"\nMe: \"What did he just say?\"\nBandi: \"The ink makes them babble nonsense.\"\nWhen five pages had returned, Granny opened her eyes. She held the lantern close to the first page, \"Ash-Eating Fire Wraith.\" Faint beneath the black letters, other writing showed through.\nGrandma Dallae: \"Is Jowang Halmi... safe? Child, someone is rewriting this book. And that thing on the very last page...\"\nThe ink surged across Granny's hands, and she sank back into deep sleep. Under the shrine floor remained black brushstrokes and white lamp ash.\nBandi: \"The other pages scattered across the village. Granny won't wake until we find them all.\"\nMe: \"Jowang Halmi, Teoju Daegam, Eop Serpent, Maiden Cheuksin, Seongju Daegam. ...I'll be back.\"","굽이마다 도깨비를 막던 삿갓 쓴 남자가 돌아보았다.\n무영: \"무영이라 불러라. 떠돌이 토벌꾼이다. 이 마을에 먹 냄새가 퍼져서 왔다.\"\n무영: \"벽에 찍힌 저 손바닥 먹 자국은 만지지 마라. 이름을 덮어쓰는 먹이다. 나는 이런 먹을 십 년째 쫓고 있다.\"\n나: \"왜요?\"\n무영: \"…잃어버린 게 있어서.\"":"The man in the bamboo hat, who had held off dokkaebi at every bend, turned around.\nMuyeong: \"Call me Muyeong. A wandering yokai hunter. The smell of ink over this village drew me.\"\nMuyeong: \"Don't touch that inky handprint on the wall. That ink writes over names. I've been hunting it for ten years.\"\nMe: \"Why?\"\nMuyeong: \"...Because I lost something.\"","반디: \"여긴 바람이 안 드는데 등불이 흔들려. 빨리 묶자.\"\n무영: \"책 정령치고는 서두르는군.\"":"Bandi: \"No wind gets in here, yet the lantern's flickering. Let's bind it fast.\"\nMuyeong: \"For a book spirit, you're in quite a hurry.\"","석굴 맨 안쪽, 깨진 갓을 쓴 도깨비 왕이 방망이를 들고 앉아 있다. 머리 위 먹 글씨는 '아이를 홀리는 도깨비 왕'.\n무영: \"씨름판 안에서 맞서라. 도깨비는 힘겨루기를 피하는 놈을 얕본다.\"":"Deep in the stone cave sits the Dokkaebi King, broken gat on his head, club in hand. Inked above him: 'Dokkaebi King Who Bewitches Children.'\nMuyeong: \"Face him inside the wrestling ring. Dokkaebi scorn those who shy from a test of strength.\"","도깨비 왕은 씨름에 진 도깨비답게 껄껄 웃더니, 다 닳은 관솔불 하나를 내 손에 쥐여 주었다. 밤길 잃은 아이에게 쥐여 주듯이.\n그러고는 말없이 책 속으로 들어갔다. 반디의 빛이 또 조금 밝아졌다.\n나: \"…아이를 홀리는 도깨비가, 왜.\"":"The Dokkaebi King laughed heartily, as a dokkaebi bested at wrestling should, and pressed a burnt-down pine-knot torch into my hand, as one would for a child lost on a night road.\nThen, without a word, he stepped into the book. Bandi's light grew a little brighter once more.\nMe: \"…Why would a dokkaebi who bewitches children do that?\"","검은 갓을 쓴 사람들이 길을 막았다. 낡은 아전 옷, 떠돌이 필사꾼 행색. 손에는 먹을 머금은 커다란 붓.\n무영: \"흑필회다. 이름을 잃은 자들이 모인 무리다.\"\n흑필회 아전: \"나는 호적에서 지워진 사람이다. 서리가 붓 한 번 그었더니 없는 사람이 되더군. 이름은 종이 위의 먹일 뿐. 다시 쓰면 그만이다.\"\n흑필회 아전: \"그분은 우리가 잃은 이름을 다시 적어 주실 거다.\"":"Figures in black gat bar the way: worn clerks' robes, the look of wandering scribes. In their hands, great brushes heavy with ink.\nMuyeong: \"The Black Brush Society. A band of those who have lost their names.\"\nBlack Brush Clerk: \"I was struck from the family register. One stroke of a clerk's brush, and I no longer existed. A name is only ink on paper. It need only be written again.\"\nBlack Brush Clerk: \"That one will write our lost names anew.\"","흑필회는 허공에 검은 획을 긋고 사라졌다. 바닥에 종잇조각 하나. 지워진 이름들이 빼곡히 적힌 명단이었다.\n나: \"그분이… 누구야?\"":"The Black Brush Society slashed a black stroke through the air and vanished. On the ground lay a scrap of paper, a list crowded with erased names.\nMe: \"Who is… 'that one'?\"","갑옷에서 먹이 흘러내렸다. 늙은 군관이었다. 그는 말을 하지 못하고, 얼어붙은 손으로 석빙고 문밖을 가리켰다.\n마을 아이들이 여름마다 얼음을 받아 가던 자리였다.":"Ink ran off the armor. Beneath was an old officer. Unable to speak, he pointed a frozen hand beyond the stone icehouse door.\nIt was where the village children came each summer to receive their ice.","쇳물 위에 흰 도포에 검은 갓을 쓴 남자가 서 있었다. 먹을 머금은 듯 검은 입술. 장꾼들이 '먹선비'라고 수군거렸다.\n무영의 얼굴이 굳었다. 처음 보는 표정이었다.":"Upon the molten iron stood a man in a white robe and black gat, his lips dark as if steeped in ink. The marketgoers whispered, 'The Ink Scholar.'\nMuyeong's face hardened. I had never seen him look that way.","먹선비 연: \"연이라 한다. 오늘은 싸우러 온 게 아니다. 인사를 하러 왔지.\"\n먹선비 연: \"그날 밤 매듭을 푼 손이 이 손이로구나. 네가 풀었다고 믿느냐?\"\n나: \"…제가 풀었어요.\"\n먹선비 연: \"그래. 그렇게 믿어라. 그게 편하겠지.\"\n연은 붓으로 검은 획을 요괴로 바꿔 던지고 사라졌다.":"Yeon the Ink Scholar: \"I am called Yeon. I have not come to fight today, only to pay my respects.\"\nYeon the Ink Scholar: \"So this is the hand that undid the knot that night. Do you believe it was you who undid it?\"\nMe: \"…I did undo it.\"\nYeon the Ink Scholar: \"Yes. Believe that. It will be easier for you.\"\nWith his brush, Yeon turned a black stroke into yokai, flung them forth, and vanished.","쇳물 위에 글씨 한 줄이 식어 가고 있었다. 다섯 번째 매듭은 쉬웠느냐.\n나: \"아는 사람이에요?\"\n무영은 대답하지 않았다.":"A line of writing lay cooling on the molten iron: 'Was the fifth knot easy?'\nMe: \"Do you know him?\"\nMuyeong did not answer.","가장 큰 화로 속에서 불 도깨비 왕이 쇠못 박힌 방망이를 꺼낸다.\n반디: \"우물물 표식으로 불을 꺼 가며 싸워!\"":"From the largest furnace, the Fire Dokkaebi King draws an iron-studded club.\nBandi: \"Use the well-water marks to douse the flames as you fight!\"","쓰러진 도깨비 왕 곁에 빈 막걸리 사발이 굴러다녔다.\n장꾼: \"대장장이 영감이 첫 쇠 뽑을 때마다 화로에 한 사발씩 올리던 건데…\"":"Empty makgeolli bowls rolled about beside the fallen Dokkaebi King.\nMarketgoer: \"The old smith used to offer a bowl to the furnace every time he drew the first iron…\"","서쪽은 진흙 구덩이와 독 안개뿐이었다.\n반디: \"여우 말대로 왔는데… 함정이야!\"":"To the west lay nothing but mud pits and poison mist.\nBandi: \"We came where the fox told us… It's a trap!\"","구미호: \"…홀린 게 아니야… 서쪽으로 가지 말라고… 거긴 깊다고… 말이 거꾸로 나와…\"\n무영: \"동쪽이다.\"":"Gumiho: \"…I wasn't bewitching you… I meant don't go west… it's deep there… my words come out backward…\"\nMuyeong: \"East it is.\"","동쪽 늪 바닥에서 동전 목걸이를 단 두꺼비 왕이 솟아올랐다.\n반디: \"소금 표식을 밟아! 독이 씻겨!\"":"From the bottom of the eastern swamp rose the Toad King, a necklace of coins about him.\nBandi: \"Step on the salt marks! They wash off the poison!\"","두꺼비 왕이 토해 낸 장을 등불 아래 펼쳤다. 이번에는 덧바른 먹 아래 원래 글씨가 또렷했다. 시조의 단정한 글씨.\n시냇물을 지키는 늙은 두꺼비 신. 가뭄 든 해에는 제 몸의 물을 짜내 논에 흘려 주었다. 묶지 말 것. 이름만 적어 기억할 것.\n그 위에, 시큼한 먹으로 거칠게 덧칠한 글씨. 돈을 삼키는 두꺼비.\n나: \"반디야, 넌 책에 살았잖아. 몰랐어?\"\n반디: \"…난 잠들어 있었어. 아주 오래. 그러니까 더 빨리 다 묶어야 해. 누가 또 덧칠하기 전에.\"":"I spread the page the Toad King spat up beneath the lantern. This time the first writing showed clearly under the overpainting, in our founder's neat hand.\nAn old toad god who guards the stream. In years of drought, it wrung water from its own body to fill the paddies. Do not bind it. Only write its name and remember.\nOver it, roughly daubed in sour-smelling ink: 'Toad That Swallows Money.'\nMe: \"Bandi, you lived in the book. Didn't you know?\"\nBandi: \"…I was asleep. For a very long time. That's why we must bind them all faster, before someone paints over more.\"","판관: \"이름을 모르는 자는 이 문을 지날 수 없다.\"":"Magistrate: \"None who know not the names may pass this gate.\"","지하 궁궐 옥좌. 저승사자는 칼을 뽑지 않았다. 대신 물었다.\n저승사자: \"사당 집 아이야. 네가 봉인한 부엌 불귀. 그 원래 이름이 무엇이냐.\"\n나: \"…조왕 할미.\"\n저승사자: \"장독대 귀신은. 곳간 구렁이는. 대들보 귀신은.\"\n나: \"터주 대감. 업 구렁이. 성주 대감. …제가 우리 집 신들을 책에 가뒀어요.\"":"The throne of the underworld palace. The jeoseung saja did not draw his sword. Instead, he asked a question.\nJeoseung Saja: \"Child of the shrine house. The kitchen fire ghost you sealed: what was its true name?\"\nMe: \"…Jowang Halmi.\"\nJeoseung Saja: \"And the ghost of the jar terrace? The serpent of the storehouse? The ghost of the roof beam?\"\nMe: \"Teoju Daegam. The Eop Serpent. Seongju Daegam. …I locked my own household gods in the book.\"","저승사자: \"너의 시조는 사람을 해치는 것만 묶었다. 누군가 몇백 년 동안 책장에 먹을 덧칠해 신들을 '요괴'로 바꿔 끌어들였다.\"\n저승사자: \"말로 배운 것은 금방 잊는다. 내 앞에서 버텨 보아라.\"":"Jeoseung Saja: \"Your founder bound only those that harmed people. For hundreds of years, someone has been inking over the pages, turning gods into 'yokai' and drawing them in.\"\nJeoseung Saja: \"What is learned by words is soon forgotten. Stand your ground before me.\"","저승사자: \"진짜 요괴는 책에 묶어 두고, 덧칠된 신은 먹을 씻고 원래 이름을 불러 보내 주어라. 그것을 위령이라 한다. 가려내는 것이 사당지기의 일이다.\"\n반디: \"위령은 위험해. 이름을 잘못 부르면 령이 찢어져. 봉인이 법도야.\"\n저승사자: \"맞는 말이다. 큰 신들은 이름 조각이 없으면 아직 못 보낸다. 작은 것부터 해 보아라.\"\n가장 작은 이름부터 불렀다. 석빙고의 늙은 군관. 먹이 씻겨 나가고 군관이 책 밖으로 걸어 나왔다.\n늙은 군관: \"아이들 여름 얼음… 이제야 생각났구나.\"\n저승사자: \"그리고 아이야. 곁에 있는 것의 이름도 언젠가 불러 보아라.\"":"Jeoseung Saja: \"Bind the true yokai. For the overpainted gods, wash away the ink, call their true names, and send them on. This is called Laying to Rest. Telling them apart is the Shrine Keeper's duty.\"\nBandi: \"Laying to Rest is dangerous. Call a wrong name and the spirit tears apart. Sealing is the rule.\"\nJeoseung Saja: \"True enough. You cannot yet send off the great gods without the shards of their names. Begin with the lesser ones.\"\nI called the humblest name first: the old officer of the stone icehouse. The ink washed away, and he walked out of the book.\nOld Officer: \"The children's summer ice… Now at last I remember.\"\nJeoseung Saja: \"And child, someday, call the name of the one at your side, too.\"","무영: \"붓부터 쳐 내라. 덧칠할 틈을 주지 마.\"\n무영이 처음으로 칼을 들고 나란히 섰다.":"Muyeong: \"Strike down the brushes first. Give them no chance at overpainting.\"\nFor the first time, Muyeong drew his blade and stood at my side.","흑필회 필사꾼: \"책을 다 모으면 네 할멈이 깨어난다고? 누가 그러더냐.\"":"Black Brush Scribe: \"Gather the whole book and your granny will wake? Who told you that?\"","몰락 양반: \"우리 집안 이름은 족보에서 파였다. 역적 하나 났다고 삼대가 지워졌지. 그분은 다시 적어 주겠다고 하셨다.\"":"Fallen Yangban: \"Our family name was gouged from the genealogy. One traitor, and three generations were erased. He promised to write us back in.\"","몰락 양반: \"꼬마야, 그 책… 다 모으면 누가 기뻐할지 생각은 해 봤느냐.\"\n장승의 먹을 씻어 내자 두 장승이 원래 얼굴로 돌아왔다. 천하대장군, 지하여장군. 나는 이름을 한 번 더 불렀다. 이번엔 대충이 아니었다.\n사당에서 되찾은 장들을 책에 묶었다. 이상했다. 봉인한 장들의 가장자리에서 검은 먹이 조금씩 번지고 있었다. 위령으로 보낸 군관의 장만 깨끗했다.\n반디: \"책이 낫는 중이야. 장이 다 모이면 할머니도 깨어나실 거야.\"\n그날 밤, 책 맨 끝의 빈 장 위로 검은 먹이 저절로 스며 나와 한 줄을 썼다.\n???: \"잘했다, 작은 문지기야. 다음 종이는 더 넓구나.\"\n먹은 연기가 되어 장승 사이를 지나, 고을로 가는 길로 낮게 깔려 흘러갔다.\n무영: \"나는 저 먹을 따라간다. 너는?\"\n반디: \"고을로 가자. 장이 아직 많이 남았어.\"\n{0}부 · 집과 마을":"Fallen Yangban: \"Little one, that book… have you thought who will rejoice once it is whole?\"\nWhen I washed the ink from the jangseung, both regained their true faces. Cheonha Daejanggun. Jiha Yeojanggun. I called their names once more. This time, I did not mumble them.\nI bound the pages won back at the shrine into the book. Something was strange. Black ink was slowly creeping from the edges of the sealed pages. Only the page of the officer I had laid to rest was clean.\nBandi: \"The book is healing. When all its pages are gathered, Grandmother will wake, too.\"\nThat night, black ink seeped unbidden onto the blank last page and wrote a single line.\n???: \"Well done, little gatekeeper. The next sheet is wider still.\"\nThe ink turned to smoke, slipped between the jangseung, and crept low along the road to the county town.\nMuyeong: \"I'm following that ink. And you?\"\nBandi: \"To the county town, then. Many pages are still missing.\"\nPart {0} · Home and Village","끝이 아니다. {0}부 고을로 이어진다.":"Not the end. The tale goes on in Part {0}: The County Town.","몰락 양반: \"꼬마야, 그 책… 다 모으면 누가 기뻐할지 생각은 해 봤느냐.\"\n장승의 먹을 씻어 내자 두 장승이 원래 얼굴로 돌아왔다. 천하대장군, 지하여장군. 나는 이름을 한 번 더 불렀다. 이번엔 대충이 아니었다.\n사당에서 되찾은 장들을 책에 묶었다. 이상했다. 봉인한 장들의 가장자리에서 검은 먹이 조금씩 번지고 있었다. 위령으로 보낸 군관의 장만 깨끗했다.\n반디: \"책이 낫는 중이야. 장이 다 모이면 할머니도 깨어나실 거야.\"\n그날 밤, 책 맨 끝의 빈 장 위로 검은 먹이 저절로 스며 나와 한 줄을 썼다.\n???: \"잘했다, 작은 문지기야. 다음 종이는 더 넓구나.\"\n먹은 연기가 되어 장승 사이를 지나, 고을로 가는 길로 낮게 깔려 흘러갔다.\n무영: \"나는 저 먹을 따라간다. 너는?\"\n반디: \"고을로 가자. 장이 아직 많이 남았어.\"\n{0}부 · 집과 마을 — 끝이 아니다. {1}부 고을로 이어진다.":"Fallen Yangban: \"Little one, that book… have you thought who will rejoice once it is whole?\"\nWhen I washed the ink from the jangseung, both regained their true faces. Cheonha Daejanggun. Jiha Yeojanggun. I called their names once more. This time, I did not mumble them.\nI bound the pages won back at the shrine into the book. Something was strange. Black ink was slowly creeping from the edges of the sealed pages. Only the page of the officer I had laid to rest was clean.\nBandi: \"The book is healing. When all its pages are gathered, Grandmother will wake, too.\"\nThat night, black ink seeped unbidden onto the blank last page and wrote a single line.\n???: \"Well done, little gatekeeper. The next sheet is wider still.\"\nThe ink turned to smoke, slipped between the jangseung, and crept low along the road to the county town.\nMuyeong: \"I'm following that ink. And you?\"\nBandi: \"To the county town, then. Many pages are still missing.\"\nPart {0} · Home and Village — not the end. The tale goes on in Part {1}: The County Town.","석굴 갈림길에서 도깨비 두 패가 한꺼번에 몰려왔다. 그때 붉은 댕기를 맨 젊은 무사가 그 한가운데로 뛰어들었다.\n강휘: \"길은 내가 연다. 너는 저 안쪽 우두머리만 보고 가라.\"\n나: \"혼자서 저 많은 걸요?\"\n강휘: \"칼은 앞만 베면 된다. 뒤는 네 등불이 비춰 주겠지.\"\n무사의 칼이 지나간 자리로 좁은 길이 열렸다. 반디가 그 길을 따라 먼저 날아갔다.\n강휘: \"장터 대장간에 칼을 맡겨 둔다. 또 길이 막히거든 거기로 찾아와라.\"":"At a fork in the stone cave, two bands of dokkaebi swarmed in at once. Then a young warrior with a red hair ribbon leapt into their very midst.\nGanghwi: \"I'll open the way. You keep your eyes on the chief in the back, and go.\"\nMe: \"All of those, by yourself?\"\nGanghwi: \"A blade need only cut what's ahead. Your lantern will light what's behind.\"\nWhere the warrior's blade had passed, a narrow path opened. Bandi flew down it first.\nGanghwi: \"I'll be leaving my sword at the market Forge. If your way is blocked again, come find me there.\"","얼음 기둥 너머에서 화살 하나가 날아와, 기둥 위쪽의 검은 먹 실만 끊고 지나갔다. 활을 든 여인이 얼음 언덕 위에서 내려왔다.\n설아: \"먹 실만 끊으면 얼음이 녹아. 사람은 다치지 않고.\"\n설아: \"실은 내가 끊을게. 녹아 나오는 사람들을 밖으로 데려가 줘. 셋을 세면 한 사람씩 꺼내 줘.\"\n나: \"하나, 둘…\"\n하나, 둘, 셋. 화살이 날았고, 얼음 속 군사 하나가 숨을 몰아쉬며 쓰러졌다. 나는 그 팔을 어깨에 걸었다.\n설아: \"손이 차구나. 다 끝나면 화롯가에서 녹여.\"":"An arrow flew from beyond the ice pillar and severed only the black ink threads at its top. A woman bearing a bow came down from the icy rise.\nSeola: \"Cut just the ink threads and the ice melts. No one gets hurt.\"\nSeola: \"I'll cut the threads. You lead the people out as they thaw. On the count of three, pull them out one by one.\"\nMe: \"One, two…\"\nOn three the arrow flew, and a soldier tumbled from the ice, gasping for breath. I slung his arm over my shoulder.\nSeola: \"Your hands are cold. When this is all over, warm them by the brazier.\"","연이 남기고 간 불가사리들이 장꾼들의 수레로 몰려들었다. 그 앞에 긴 창을 든 이가 버티고 섰다.\n도윤: \"수레 뒤로! 이 창 안쪽으로는 한 놈도 못 들어온다.\"\n지붕 위에서 탕, 하고 화약 터지는 소리가 났다. 맨 앞 불가사리의 철 껍질이 깨졌다.\n철매: \"껍질은 내가 깬다. 깨진 틈에 네 등불을 비춰. 거기가 숨 쉬는 구멍이야.\"\n나: \"비췄어요!\"\n나는 등불을 깨진 틈에 바짝 들이댔다. 불빛이 스며들자 불가사리가 삼킨 쇠붙이를 토해 내고 주저앉았다. 장꾼들이 그제야 숨을 돌렸다.\n도윤: \"장날은 지켰다. 다음 장날엔 국밥 한 그릇 사게.\"":"The bulgasari Yeon had left behind swarmed the merchants' carts. Before them, someone with a long spear stood firm.\nDoyun: \"Get behind the carts! Not one of them gets past this spear.\"\nBang! Gunpowder cracked from a rooftop. The iron shell of the foremost bulgasari split.\nCheolmae: \"I'll break their shells. Shine your lantern into the cracks. That's where they breathe.\"\nMe: \"Shining it now!\"\nI thrust my lantern close to the crack. As the light seeped in, the bulgasari spat up the iron it had swallowed and sank down. Only then did the merchants breathe again.\nDoyun: \"Market day is saved. Next market day, you can buy me a bowl of gukbap.\"","독 안개 속에서 누군가 내 소매를 잡아끌었다. 약초 바구니를 멘 아이였다.\n초롱: \"숨 참아. 이 잎을 씹어. 쓰지만 안개가 목을 상하게 하진 못해.\"\n나: \"너는 왜 여기 있어?\"\n초롱: \"이 개울 미나리가 우리 집 약값을 대던 풀이었거든. 늪이 되고 나서 하나도 못 캐.\"\n초롱: \"안개 짙은 데는 내가 맡을게. 너는 늪 주인을 찾아.\"\n아이가 지나간 자리마다 쑥 태우는 연기가 피어올라, 독 안개가 조금씩 물러났다.":"In the poison mist, someone tugged at my sleeve. It was a child with an herb basket.\nChorong: \"Hold your breath. Chew this leaf. It's bitter, but the mist can't hurt your throat.\"\nMe: \"Why are you here?\"\nChorong: \"The water parsley in this stream paid for my family's medicine. Since it turned to swamp, I can't pick a single sprig.\"\nChorong: \"I'll handle where the mist is thick. You find the master of the swamp.\"\nWherever the child passed, smoke of burning mugwort rose, and little by little the poison mist drew back.","판관의 문 앞에서 방울 소리가 났다. 흰 옷의 무녀가 계단 아래에서 천천히 올라왔다.\n연화: \"저승 문은 억지로 여는 게 아니야. 이름을 대야 열려.\"\n나: \"제 이름이요?\"\n연화: \"너의 이름, 그리고 네가 지켜야 할 이들의 이름. 방울을 흔들 테니, 소리가 멎을 때마다 하나씩 불러.\"\n방울이 멎을 때마다 나는 내 이름과 집 식구들의 이름을 차례로 불렀다. 판관의 문이 천천히 열렸다.\n연화: \"잘 기억해 둬. 이름을 부르는 일은, 언젠가 보내 주는 일이 되니까.\"":"Bells chimed before the Magistrate's gate. A shaman in white slowly climbed the steps from below.\nYeonhwa: \"The gates of the underworld aren't to be forced. They open when you give a name.\"\nMe: \"My name?\"\nYeonhwa: \"Your name, and the names of those you must protect. I'll shake my bells. Each time they fall silent, call one.\"\nEach time the bells fell silent, I called my own name, then the names of my family, one by one. The Magistrate's gate slowly opened.\nYeonhwa: \"Remember this well. To call a name is, someday, to let someone go.\"","장승 앞으로 누런 부적 한 장이 바람을 타고 날아와 붙었다. 부적 둘레만 덧칠된 먹이 조금 묽어졌다.\n청운: \"덧칠은 씻을 수 있다. 다만 부적은 먹을 묽게 할 뿐이고, 이름을 불러 주는 건 네 몫이다.\"\n나: \"다 씻으려면 얼마나 걸려요?\"\n청운: \"흑필회가 붓을 드는 동안은 끝이 없지. 그러니 붓부터.\"\n나는 등불을 들어 부적 둘레에 드러난 먹줄을 비추었다. 먹줄 끝에 필사꾼의 붓끝이 보였다. 무영이 칼을 들었고, 도사가 부적을 날렸고, 나는 그 붓끝을 향해 달려들었다.":"A yellow talisman rode the wind and clung to the front of the jangseung. Only around it did the overpainted ink grow a little thinner.\nCheongun: \"The overpainting can be washed away. But a talisman only thins the ink. Calling the name falls to you.\"\nMe: \"How long to wash it all off?\"\nCheongun: \"There's no end while the Black Brush Society wields its brushes. So, the brushes first.\"\nI raised my lantern to the ink line laid bare around the talisman. At its end I saw the tip of a scribe's brush. Muyeong raised his sword, the Taoist sage sent talismans flying, and I rushed at that brush tip.","그날 새벽, 고을 쪽 길에서 바닷바람 냄새를 풍기는 수군 장수가 말을 몰고 왔다. 말발굽에 엉겨 붙은 먹 덩이가 꿈틀대자, 장수는 둥근 방패로 그것을 밀어내고 칼을 한 번 그어 끊었다.\n해랑: \"사당지기가 여기 있느냐. 포구에 먹이 번졌다. 바닷물이 검게 물들고, 그물에 이름 없는 것들이 걸려 올라온다.\"\n나: \"바다까지요?\"\n해랑: \"고을 너머 포구까지 그 먹이 흘러갔다. 고을에서 다시 보자. 그때는 네 책이 필요할 거다.\"\n장수는 말머리를 돌려 새벽 안개 속으로 사라졌다.":"At dawn that day, a naval commander smelling of sea wind rode up the road from town. When a clot of ink stuck to the horse's hoof began to writhe, the commander shoved it off with a round shield and cut it apart with one stroke.\nHaerang: \"Is the Shrine Keeper here? Ink has spread to the harbor. The sea is turning black, and the nets haul up nameless things.\"\nMe: \"Even to the sea?\"\nHaerang: \"That ink has flowed past the town, all the way to the harbor. We'll meet again in town. By then, I'll need that book of yours.\"\nThe commander turned the horse about and vanished into the dawn mist.","[특수] 체력 {0}% 이상 남긴 채 우두머리 처치":"[Special] Defeat a boss with {0}% HP or more left","[특수] 내 체력 {0}% 이하에서 우두머리 처치":"[Special] Defeat a boss at {0}% HP or less","[특수] 맞지 않고 관문 하나 끝내기":"[Special] Clear a Gate without being hit","[특수] 스토리 {0}층 최종우두머리 처치":"[Special] Defeat the final boss of Story Floor {0}","연격 {0}: 천하무쌍":"{0} combo: Peerless Under Heaven","한 영웅 숙련 {0}단":"Reach Mastery Lv.{0} with one hero","완벽 회피 {0}번: 바람의 몸놀림":"{0} Perfect Dodges: Wind's Grace","한 영웅 숙련 {0}단 (옥 표식)":"Reach Mastery Lv.{0} with one hero (Jade Mark)","[숨은 업적] 장 우두머리 {0}번 처치: 우두머리 펫 '아기 도깨비 왕' 획득":"[Hidden] Defeat chapter bosses {0} times: get the boss pet 'Baby Dokkaebi King'","품속 물건 잠금":"Lock Pocket Item","품속 잠금":"Lock item","품속 잠금 켜짐":"Item locked","멈춤 창에서 풀어요":"unlock it in the pause menu","멈춤 창에서 풀기":"unlock in the pause menu","강화 '불길 자취'·'가시 갑옷'. 대신 판 내내 원한의 저주 (쓰러진 요괴가 잠시 뒤 터져요)":"Blessings 'Flame Trail' · 'Thorn Armor'. In return, a Curse of Grudge lingers all run (fallen yokai explode after a moment)","누런 부적":"Yellow Talisman","土 누런 부적":"土 Yellow Talisman","「장승의 쇠못」":"「Jangseung's Iron Nail」","「남문 불도장」":"「South Gate Fire Seal」","{0}번째 방 · 그림자 기운":"Room {0} · Shadow element","✨ {0}번 기술이 '날선'으로 바뀜 · 위력 +{1}%": "✨ Skill {0} gains Keen · Power +{1}%","✨ {0}번 기술이 '날선'으로 바뀜 · 대기 -{1}% · 위력 +{2}%": "✨ Skill {0} gains Keen · Cooldown -{1}% · Power +{2}%","✨ {0}번 기술이 '깊은'으로 바뀜 · 위력 +{1}%":"✨ Skill {0} becomes 'Deep' · Power +{1}%","✨ {0}번 기술이 '깊은'으로 바뀜 · 대기 -{1}% · 위력 +{2}%":"✨ Skill {0} becomes 'Deep' · Cooldown -{1}% · Power +{2}%","✨ {0}번 기술이 '극(極)'으로 바뀜 · 위력 +{1}%":"✨ Skill {0} becomes 'Apex' · Power +{1}%","✨ {0}번 기술이 '극(極)'으로 바뀜 · 대기 -{1}% · 위력 +{2}%":"✨ Skill {0} becomes 'Apex' · Cooldown -{1}% · Power +{2}%","✨ {0}번 기술이 '각성'으로 바뀜 · 위력 +{1}%":"✨ Skill {0} becomes 'Awakened' · Power +{1}%","✨ {0}번 기술이 '각성'으로 바뀜 · 대기 -{1}% · 위력 +{2}%":"✨ Skill {0} becomes 'Awakened' · Cooldown -{1}% · Power +{2}%","✨ 모든 기술이 '초월'으로 바뀜 · 위력 +{0}%":"✨ All skills become 'Transcendent' · Power +{0}%","✨ 모든 기술이 '초월'으로 바뀜 · 대기 -{0}% · 위력 +{1}%":"✨ All skills become 'Transcendent' · Cooldown -{0}% · Power +{1}%","장착 기술":"Equipped Skills","📜 이 영웅 기술 바꾸기":"📜 Change Hero Skills","{0}번 기술이 '날선'으로 바뀜 · 위력 +{1}%":"Skill {0} becomes Keen · Power +{1}%","{0}번 기술이 '날선'으로 바뀜 · 대기 -{1}% · 위력 +{2}%":"Skill {0} becomes Keen · Cooldown -{1}% · Power +{2}%","{0}번 기술이 '깊은'으로 바뀜 · 위력 +{1}%":"Skill {0} becomes Deep · Power +{1}%","{0}번 기술이 '깊은'으로 바뀜 · 대기 -{1}% · 위력 +{2}%":"Skill {0} becomes Deep · Cooldown -{1}% · Power +{2}%","{0}번 기술이 '극(極)'으로 바뀜 · 위력 +{1}%":"Skill {0} becomes Apex · Power +{1}%","{0}번 기술이 '극(極)'으로 바뀜 · 대기 -{1}% · 위력 +{2}%":"Skill {0} becomes Apex · Cooldown -{1}% · Power +{2}%","{0}번 기술이 '각성'으로 바뀜 · 위력 +{1}%":"Skill {0} becomes Awakened · Power +{1}%","{0}번 기술이 '각성'으로 바뀜 · 대기 -{1}% · 위력 +{2}%":"Skill {0} becomes Awakened · Cooldown -{1}% · Power +{2}%","모든 기술이 '초월'으로 바뀜 · 위력 +{0}%":"All skills become Transcendent · Power +{0}%","모든 기술이 '초월'으로 바뀜 · 대기 -{0}% · 위력 +{1}%":"All skills become Transcendent · Cooldown -{0}% · Power +{1}%","이 영웅 기술 바꾸기":"Change Hero Skills","기술 대기 -{0}%":"Skill Cooldown -{0}%","얻는 법: 임무 · 우두머리 {0}마리":"How to get: Mission · Defeat {0} bosses","이동 속도 +{0}%, 기술 대기 -{1}%":"Move Speed +{0}%, Skill cooldown -{1}%","얻는 법: 임무 · 기술 {0}번 사용":"How to get: Mission · Use skills {0} times","얻는 법: 특수 임무 · 체력 {0}% 이하로 우두머리 처치":"How to get: Special Mission · Defeat a boss with HP at {0}% or below","얻는 법: 특수 임무 · 체력 {0}% 이상으로 우두머리 {1}번":"How to get: Special Mission · Defeat a boss {1} times with HP at {0}% or above","얻는 법: 특수 임무 · 우두머리 {0}마리":"How to get: Special Mission · Defeat {0} bosses","기술을 쓸 때 {0}% 확률로 대기 시간 초기화":"{0}% chance to reset cooldown when using a skill","얻는 법: 특수 임무 · 기술 {0}번 사용":"How to get: Special Mission · Use skills {0} times","우두머리 {0}마리":"Defeat {0} bosses","이동 속도 +{0}% · 기술 대기 -{1}%":"Move speed +{0}% · Skill cooldown -{1}%","기술 대기 -{0}% · 공격력 +{1}%":"Skill cooldown -{0}% · ATK +{1}%","품속 물건 잠금 (L)":"Active Item Lock (L)","✨ undefined번 기술이 'undefined'으로 바뀜 · 위력 +{0}%":"✨ Skill undefined becomes 'undefined' · Power +{0}%","이동 속도 +NaN% · 기술 대기 -NaN%":"Move speed +NaN% · Skill cooldown -NaN%","✨ undefined번 기술이 'undefined'으로 바뀜 · 대기 -{0}% · 위력 +{1}%":"✨ Skill undefined becomes 'undefined' · Cooldown -{0}% · Power +{1}%","undefined번 기술이 'undefined'으로 바뀜 · 위력 +{0}%":"Skill undefined becomes 'undefined' · Power +{0}%","undefined번 기술이 'undefined'으로 바뀜 · 대기 -{0}% · 위력 +{1}%":"Skill #undefined becomes 'undefined' · Cooldown -{0}% · Power +{1}%","체력 {0}% 이하 적을 맞힐 때마다 {1}% 확률로 즉시 처치 (우두머리 제외)":"{1}% chance to instantly slay enemies at {0}% HP or below (not bosses)","기술을 쓸 때 {0}% 확률로 대기 초기화":"{0}% chance to reset cooldown when using a skill","기술 {0}번 사용":"Use skills {0} times","체력 {0}% 이하로 우두머리 처치":"Defeat a boss at {0}% HP or less","체력 {0}% 이상으로 우두머리 {1}번":"Defeat a boss with {0}%+ HP, {1} times","{0}장 우두머리":"Chapter {0} boss","장 우두머리 {0}번 처치":"Defeat chapter bosses {0} times","기술 {0}번":"Use skills {0} times","체력 {0}% 이하로 우두머리 {1}번":"Defeat a boss {1} times at {0}% HP or less","우두머리에게 주는 피해 +{0}%":"Damage to Bosses +{0}%","공격력 +{0}%, 최대 체력 +{1}%, 기술 대기 -{2}%":"ATK +{0}%, Max HP +{1}%, skill cooldown -{2}%","우두머리 {0}마리 처치 (누적)":"Defeat {0} bosses (cumulative)","체력 {0}% 이상 남기고 우두머리 {1}번 + 방 {2}개":"Defeat bosses {1} times with {0}%+ HP left + clear {2} rooms","체력 {0}% 이하로 우두머리 {1}번 + {2}번 쓰러지기":"Defeat bosses {1} times at {0}% HP or lower + fall {2} times","스토리 {0}장 도달 + 기술 {1}번 사용":"Reach Story Chapter {0} + use skills {1} times","우두머리 첫 처치":"Defeat your first boss","우두머리 {0}마리 처치":"Defeat {0} bosses","우두머리 전용":"Boss Only","게임 화면":"Game Screen","요괴록":"Yogoerok","조선 요괴 토벌기":"Joseon Yokai Hunt","아이디: {0}":"ID: {0}","개발자":"Developer","PC 앱 설치":"Install PC App","로그아웃":"Log Out","지금 영웅":"Current Hero","강휘":"Ganghwi","무사":"Warrior","주말 혼불 축제":"Weekend Soulfire Festival","· 오늘은 판에서 얻는 혼불":"· Soulfire earned per run today","{0}배":"×{0}","오늘의 괴담":"Daily Tale","오늘의 영웅":"Hero of the Day","흑운 · 강령술사":"Black Cloud · Necromancer","바람 걸음 — 이동 속도 +{0}% · 재사용 -{1}%":"Wind Step — Move Speed +{0}% · Cooldown -{1}%","거인의 밤 — 정예 요괴 {0}배":"Night of Giants — Elite yokai ×{0}","오늘 첫 도전":"First Run Today","보상 ×{0}":"Loot ×{0}","주막 창고":"Tavern Storehouse","쉬는 동안에도 혼불이 쌓여요 · 시간당 {0}":"Soulfire gathers even while you rest · {0} per hour","쌓이는 중":"Gathering","출정":"Set Out","스토리":"Story","다섯 장의 이야기 · 도달 {0}장":"A tale in five chapters · Reached Chapter {0}","무한의 방":"Endless Rooms","끝없이 내려가는 방":"Rooms that descend forever","보스 레이드":"Boss Raid","장 보스 다섯 연속":"Five Chapter Bosses in a row","{0}대{1} 대전":"{0}v{1} Duel","{0}판 {1}선승 · {2}승":"Best of {0}, first to {1} · {2} wins","연습장":"Training Ground","모든 영웅 체험 · 허수아비":"Try every hero · Scarecrow","개발자 맵":"Developer Map","보스·상점·스킬 확인":"Check bosses, shops, skills","오늘의 토벌령":"Today's Bounty","지정 요괴를 토벌하면 코인 {0} · 셋 다 토벌하면 코인 +{1}, 강화 조각 +{2} (매일 새로)":"Defeat the marked yokai for {0} jade · Defeat all three for +{1} jade and +{2} blessing shards (renews daily)","물귀신":"Water Ghost","{0}장 중간보스":"Chapter {0} Mid-Boss","불여우":"Fire Fox","불꽃 귀신":"Flame Ghost","{0}장 보스":"Chapter {0} boss","영웅":"Heroes","스킬":"Skills","뽑기":"Summon","무료":"Free","소지품":"Belongings","혼불 제단":"Soulfire Altar","토벌 시즌":"Hunt Season","임무":"Missions","도감":"Bestiary","기록":"Records","함께하기":"Co-op","도움말":"Help","설정":"Settings","출석 {0}일째":"Day {0} Attendance","{0}일 ✓":"Day {0} ✓","{0}일":"Day {0}","코인 +{0}":"Jade +{0}","매일 들어오면 받아요. {0}일 연속이면 큰 보상":"Claim daily when you log in. Hit a {0}-day streak for a big reward.","받기":"Claim","요괴록 · 조선 요괴 토벌기":"Yogoerok · Chronicle of the Joseon Yokai Hunt","아이디":"ID","비밀번호":"Password","닉네임":"Nickname","(새 계정 만들 때 · {0}자까지, 나중에 설정에서 바꿀 수 있어요)":"(For new accounts · up to {0} characters, changeable later in Settings)","게임에서 보일 이름":"Name shown in game","자동 로그인 (다음부터 바로 시작)":"Auto login (start instantly next time)","로그인":"Log In","새 계정 만들기":"Create Account","▶ 바로 시작 (게스트)":"▶ Quick Start (Guest)","☁️ 같은 아이디로 로그인하면 PC·폰 어디서든 이어서 해요 · v{0}":"☁️ Log in with the same ID to continue on PC or phone · v{0}","바로 시작 (게스트)":"Quick Start (Guest)","같은 아이디로 로그인하면 PC·폰 어디서든 이어서 해요 · v{0}":"Log in with the same ID to continue on PC or phone · v{0}","오늘 할 일":"Today's Tasks","{0}개 남음":"{0} left","출석":"Check-in","무료 뽑기":"Free Summon","토벌령 {0}/{1}":"Bounty {0}/{1}","← 뒤로":"← Back","📖 스토리 모드 · 영웅 선택":"📖 Story Mode · Choose Hero","코인":"Jade","SS급":"Rank SS","천랑":"Cheonrang","백호신장":"White Tiger General","추천":"Pick","화련":"Hwaryeon","주작무녀":"Vermilion Bird Shaman","해모수":"Haemosu","천제의 아들":"Son of the Heavenly Emperor","S급":"Rank S","월영":"Woleong","월하검희":"Moonlit Sword Gisaeng","천뢰":"Cheonroe","뇌전장군":"Thunder General","여우비":"Yeouobi","구미호":"Gumiho","명부":"Myeongbu","저승차사":"Jeoseung Saja","을지문덕":"Eulji Mundeok","고구려 대장군":"Goguryeo Grand General","A급":"Rank A","해랑":"Haerang","수군장":"Naval Commander","단비":"Danbi","매사냥꾼":"Falconer","이몽룡":"Yi Mongryong","암행어사":"Secret Royal Inspector","소리":"Sori","소리꾼":"Pansori Singer","특수 임무":"Special Mission","짚신":"Jipsin","허수아비 장군":"Scarecrow General","봉냥이":"Bongnyang-i","수인":"Beastkin","B급":"Rank B","연화":"Yeonhwa","무녀":"Shaman","흑운":"Heugun","강령술사":"Necromancer","야명":"Yamyeong","자객":"Assassin","층 도달":"Floor Reached","청운":"Cheongun","도사":"Taoist Sage","백야":"Baekya","음양사":"Yin-Yang Master","소담":"Sodam","소환사":"Summoner","거칠":"Geochil","광전사":"Berserker","설화":"Seolhwa","검무 기생":"Sword-Dance Gisaeng","만신":"Mansin","큰무당":"High Shaman","사다함":"Sadaham","화랑":"Hwarang","C급":"Rank C","기본":"Basic","임무 해금":"Unlock via Quest","설아":"Seola","궁수":"Archer","도윤":"Doyun","창병":"Spearman","무진":"Mujin","권법가":"Martial Artist","철매":"Cheolmae","포수":"Musketeer","돌쇠":"Dolsoe","의병 농부":"Militia Farmer","삼식":"Samsik","포졸":"Constable","초롱":"Chorong","약초꾼":"Herbalist","곰배":"Gombae","나무꾼":"Woodcutter","강휘 · 무사":"Ganghwi · Warrior","“칼은 무겁게, 마음은 가볍게. 그게 내 아버지의 가르침이었다.”":"\"Heavy blade, light heart. That was my father's teaching.\"","체력 {0} · 공격 {1} · 이동 {2} · 근접 · 사거리 {3} · 속성":"HP {0} · ATK {1} · Speed {2} · Melee · Range {3} · Element","불":"Fire","숙련 Lv.{0}":"Mastery Lv.{0}","{0}/{1} · 이 영웅 공격력·체력 +{2}% (판을 할수록 올라요)":"{0}/{1} · This hero's ATK & HP +{2}% (grows as you play)","강화 +{0}":"Blessing +{0}","조각 {0} / 다음 강화 {1} · 성공 {2}% · 단계마다 공격·체력 +{3}%":"Shards {0} / Next blessing {1} · Success {2}% · Each tier: ATK & HP +{3}%","강화":"Blessing","전직":"Class Advance","정보":"Info","좌클릭":"Left Click","환도 베기":"Hwando Slash","기본 공격 · {0}초":"Basic attack · {0}s","베어 가르기":"Cleaving Slash","· {0}초":"· {0}s","바람보다 먼저 길을 열고 지나간 자리엔 갈라진 그림자만 남았다.":"He opened the path before the wind, and only split shadows remained where he passed.","앞으로 돌진하며 지나간 적에게 {0}% 피해":"Dash forward, dealing {0}% damage to enemies passed through","회오리 베기":"Whirlwind Slash","한 바퀴 돌면 사방의 귀신이 낙엽처럼 흩날렸다고 전해진다.":"They say one full turn scattered the ghosts on every side like fallen leaves.","주변 적에게 {0}% 피해 + 밀쳐냄":"Deal {0}% damage to nearby enemies + knockback","철벽 자세":"Iron Wall Stance","두 발을 땅에 박고 칼을 세우면 성벽도 부럽지 않았다지.":"Feet planted, blade raised, even a fortress wall would have envied him.","{0}초 동안 받는 피해 -{1}%, 최대 체력 {2}% 보호막":"Damage taken -{1}% for {0}s, plus a shield worth {2}% max HP","검기 폭풍":"Sword Qi Storm","칼끝에서 일어난 푸른 검기가 폭풍이 되어 온 사방을 쓸었다.":"Blue sword qi rose from the blade's tip, grew into a storm, and swept in every direction.","{0}초 동안 주변을 {1}번 베어 각 {2}% 피해":"Slash nearby foes {1} times over {0}s, each hit dealing {2}% damage","원정 중 레벨이 되면 둘 중 하나를 골라요 (그 원정 동안)":"When you level up during a run, choose one of two (for that run only)","{0}차":"Tier {0}","검호":"Blade Master","공격력 +{0}% · 치명타 피해 +{1}%":"ATK +{0}% · Critical hit damage +{1}%","✨ {0}번 스킬이 '날선'으로 바뀜 · 위력 +{1}%": "✨ Skill {0} gains Keen · Power +{1}%","철벽무사":"Ironwall Warrior","최대 체력 +{0}% · 받는 피해 -{1}% · 반사 {2}%":"Max HP +{0}% · Damage taken -{1}% · Reflect {2}%","✨ {0}번 스킬이 '날선'으로 바뀜 · 대기 -{1}% · 위력 +{2}%": "✨ Skill {0} gains Keen · Cooldown -{1}% · Power +{2}%","검성":"Sword Sage","✨ {0}번 스킬이 '깊은'으로 바뀜 · 위력 +{1}%":"✨ Skill {0} becomes 'Deep' · Power +{1}%","불괴장군":"Unbroken General","✨ {0}번 스킬이 '깊은'으로 바뀜 · 대기 -{1}% · 위력 +{2}%":"✨ Skill {0} becomes 'Deep' · Cooldown -{1}% · Power +{2}%","검신":"Sword God","✨ {0}번 스킬이 '극(極)'으로 바뀜 · 위력 +{1}%":"✨ Skill {0} becomes 'Apex' · Power +{1}%","천하대장군":"Great General of the Realm","✨ {0}번 스킬이 '극(極)'으로 바뀜 · 대기 -{1}% · 위력 +{2}%":"✨ Skill {0} becomes 'Apex' · Cooldown -{1}% · Power +{2}%","{0}차 각성":"Tier {0} Awakening","검선":"Sword Immortal","✨ {0}번 스킬이 '각성'으로 바뀜 · 위력 +{1}%":"✨ Skill {0} becomes 'Awakened' · Power +{1}%","금강대장군":"Diamond Great General","✨ {0}번 스킬이 '각성'으로 바뀜 · 대기 -{1}% · 위력 +{2}%":"✨ Skill {0} becomes 'Awakened' · Cooldown -{1}% · Power +{2}%","{0}차 초월":"Tier {0} Transcendence","검제":"Sword Emperor","✨ 모든 스킬이 '초월'으로 바뀜 · 위력 +{0}%":"✨ All skills become 'Transcendent' · Power +{0}%","만고대장군":"Eternal Great General","✨ 모든 스킬이 '초월'으로 바뀜 · 대기 -{0}% · 위력 +{1}%":"✨ All skills become 'Transcendent' · Cooldown -{0}% · Power +{1}%","등급":"Rank","(기본 능력 ×{0})":"(Base stats ×{0})","얻는 법":"How to Get","속성":"Element","· 공격 방식":"· Attack Style","근접":"Melee","· 사거리":"· Range","근접 투지":"Melee Grit","받는 피해 -{0}% · 최대 체력 +{1}% · 흡혈 {2}% · 이동 속도 +{3}%":"Damage taken -{0}% · Max HP +{1}% · Lifesteal {2}% · Move speed +{3}%","조각":"Shards","· 강화":"· Blessing","장착 스킬":"Equipped Skills","/{0} 칸 바꿈":"/{0} slots changed","시작 장:":"Start Chapter:","{0}장":"Chapter {0}","난이도:":"Difficulty:","쉬움":"Easy","보통":"Normal","어려움":"Hard","매우 어려움":"Very Hard","보상(엽전·경험·혼불) 쉬움 ×{0} · 보통 ×{1} · 어려움 ×{2} · 매우 어려움 ×{3}":"Rewards (coins · EXP · Soulfire): Easy ×{0} · Normal ×{1} · Hard ×{2} · Very Hard ×{3}","금기 계약":"Taboo Pact","저주를 걸고 내려가면 하나마다 혼불 +{0}%":"Descend under curses: +{0}% Soulfire for each","시야가 좁아져요":"Your vision narrows","어둠":"Darkness","받는 피해 +{0}%":"Damage taken +{0}%","피":"Blood","회복 효과 절반":"Healing halved","메마름":"Drought","요괴가 {0}% 빨라져요":"Yokai are {0}% faster","질주":"Rush","방마다 요괴 +{0}%":"Yokai +{0}% per room","무리":"Horde","요괴가 받는 피해 -{0}%":"Yokai take -{0}% damage","강철":"Steel","쓰러진 요괴가 잠시 뒤 터져요":"Fallen yokai explode shortly after","원한":"Grudge","스킬·액티브 대기 시간 +{0}%":"Skill & active item cooldown +{0}%","봉인":"Seal","고르지 않으면 평소처럼":"Skip to play as usual","이 영웅로 출발 ▶":"Start with This Hero ▶","📜 이 영웅 스킬 바꾸기":"📜 Change Hero Skills","이 영웅로 출발":"Start with This Hero","스토리 모드 · 영웅 선택":"Story Mode · Choose Hero","{0}번 스킬이 '날선'으로 바뀜 · 위력 +{1}%":"Skill {0} becomes Keen · Power +{1}%","{0}번 스킬이 '날선'으로 바뀜 · 대기 -{1}% · 위력 +{2}%":"Skill {0} becomes Keen · Cooldown -{1}% · Power +{2}%","{0}번 스킬이 '깊은'으로 바뀜 · 위력 +{1}%":"Skill {0} becomes Deep · Power +{1}%","{0}번 스킬이 '깊은'으로 바뀜 · 대기 -{1}% · 위력 +{2}%":"Skill {0} becomes Deep · Cooldown -{1}% · Power +{2}%","{0}번 스킬이 '극(極)'으로 바뀜 · 위력 +{1}%":"Skill {0} becomes Apex · Power +{1}%","{0}번 스킬이 '극(極)'으로 바뀜 · 대기 -{1}% · 위력 +{2}%":"Skill {0} becomes Apex · Cooldown -{1}% · Power +{2}%","{0}번 스킬이 '각성'으로 바뀜 · 위력 +{1}%":"Skill {0} becomes Awakened · Power +{1}%","{0}번 스킬이 '각성'으로 바뀜 · 대기 -{1}% · 위력 +{2}%":"Skill {0} becomes Awakened · Cooldown -{1}% · Power +{2}%","모든 스킬이 '초월'으로 바뀜 · 위력 +{0}%":"All skills become Transcendent · Power +{0}%","모든 스킬이 '초월'으로 바뀜 · 대기 -{0}% · 위력 +{1}%":"All skills become Transcendent · Cooldown -{0}% · Power +{1}%","이 영웅 스킬 바꾸기":"Change Hero Skills","🧑 영웅":"🧑 Heroes","📜 스킬":"📜 Skills","🔮 보물":"🔮 Relics","🐾 펫":"🐾 Pets","🏷️ 칭호":"🏷️ Titles","⭐ 이번 주 길한 영웅 · 해랑 (수군장)":"⭐ This Week's Featured Hero · Haerang (Naval Commander)","A급 영웅이 나오면":"When a Grade A hero appears,","확률로 해랑 · {0}일 뒤 바뀜":"chance it's Haerang · Changes in {0} days","🧑 영웅 뽑기":"🧑 Hero Summon","모두 모았어요!":"All collected!","백호신장 · 보유":"White Tiger General · Owned","주작무녀 · 보유":"Vermilion Bird Shaman · Owned","천제의 아들 · 보유":"Son of Heaven · Owned","월하검희 · 보유":"Moonlit Sword Maiden · Owned","뇌전장군 · 보유":"Thunder General · Owned","구미호 · 보유":"Gumiho · Owned","저승차사 · 보유":"Jeoseung Saja · Owned","고구려 대장군 · 보유":"Goguryeo Grand General · Owned","수군장 · 보유":"Naval Commander · Owned","매사냥꾼 · 보유":"Falconer · Owned","암행어사 · 보유":"Secret Royal Inspector · Owned","소리꾼 · 보유":"Pansori Singer · Owned","검무 기생 · 보유":"Sword-Dance Gisaeng · Owned","큰무당 · 보유":"Grand Shaman · Owned","화랑 · 보유":"Hwarang · Owned","의병 농부 · 보유":"Righteous Army Farmer · Owned","포졸 · 보유":"Constable · Owned","약초꾼 · 보유":"Herbalist · Owned","나무꾼 · 보유":"Woodcutter · Owned","{0}% · 조각 {1}~{2}개 (해금 {3}개) · 바로 획득 {4}%":"{0}% · {1}~{2} shards ({3} to unlock) · Instant {4}%","나머지: 가진 영웅 조각 {0}~{1}개 (강화용)":"Otherwise: {0}~{1} shards of an owned hero (for upgrades)","보장까지 {0}회 · 지금":"Pity in {0} Summons · Now","회째":"th Summon","오늘 무료 {0}회":"{0} free today","{0}회 ·":"{0}× ·","🪙 코인: 원정 성적 · 요괴·상자·보스 · 임무 · 출석 ·":"🪙 Jade: Expedition Results · Yokai·Chests·Bosses · Missions · Attendance ·","🎲 확률 보기":"🎲 View Odds","보물":"Relics","펫":"Pets","칭호":"Titles","이번 주 길한 영웅 · 해랑 (수군장)":"This Week's Featured Hero · Haerang (Naval Commander)","영웅 뽑기":"Hero Summon","코인: 원정 성적 · 요괴·상자·보스 · 임무 · 출석 ·":"Jade: Expedition Results · Yokai·Chests·Bosses · Missions · Attendance ·","확률 보기":"View Odds","보물 · 펫 · 칭호":"Relics · Pets · Titles","보물 {0}":"Relics {0}","눌러서 끼우고 빼요 · 대전에서는 적용 안 돼요":"Tap to equip or remove · Not applied in Duels","🔮 보물 {0}/{1}":"🔮 Relics {0}/{1}","🐾 펫 {0}/{1}":"🐾 Pets {0}/{1}","🏷️ 칭호 {0}/{1}":"🏷️ Titles {0}/{1}","숫돌":"Whetstone","일반 · +{0}":"Common · +{0}","장터 대장간 숫돌에는 수많은 칼의 한이 갈려 있다지.":"They say the whetstone at the market forge is ground with the sorrows of countless blades.","공격력 +{0}%":"Attack +{0}%","조각 {0}/{1} · 성공 {2}%":"Shards {0}/{1} · Success {2}%","얻는 법: 뽑기":"How to get: Summon","천 리 길 나선 나그네의 짚신은 닳을수록 가벼웠다지.":"The straw sandals of a traveler on a thousand-li road grew lighter the more they wore thin.","이동 속도 +{0}%":"Move Speed +{0}%","약초 주머니":"Herb Pouch","주막 아낙이 허리춤에 달아 준 주머니에서 쑥 냄새가 난다.":"The pouch the tavern woman tied at your waist smells of mugwort.","최대 체력 +{0}%":"Max HP +{0}%","복 엽전":"Fortune Coin","정월 첫날 복 자 새긴 엽전을 품으면 재물이 따른다지.":"Keep a coin engraved with the character for fortune on the first day of the new year, and wealth will follow.","엽전 획득 +{0}%":"Coin Gain +{0}%","포졸 패":"Constable's Tag","포졸 패를 찬 이에게는 잡귀도 함부로 덤비지 못했다.":"Even lesser spirits dared not lunge at one who wore a constable's tag.","받는 피해 -{0}%":"Damage Taken -{0}%","긴 심지":"Long Wick","희귀 · +{0}":"Rare · +{0}","긴 심지 등불은 어둠 속 요괴의 눈빛까지 비춘다 하였다.":"A lantern with a long wick is said to light even the gleaming eyes of yokai in the dark.","시야 밝기 +{0}%, 치명타 +{1}%":"Vision Brightness +{0}%, Critical Hit +{1}%","병법서":"Art of War","전장을 누빈 장수의 손때가 밴 책이라, 펼치면 길이 보인다고 하지.":"Worn by the hands of a general who strode the battlefield, this book is said to show you the way once opened.","스킬 대기 -{0}%":"Skill Cooldown -{0}%","호신 부적":"Guardian Talisman","무당이 피로 쓴 붉은 글씨가 악귀의 발길을 막아 준다지.":"The red characters a shaman wrote in blood are said to bar the path of evil spirits.","방마다 체력의 {0}%만큼 보호막":"Shield of {0}% of HP each room","풍경":"Wind Chime","처마 끝 맑은 소리에 잡귀가 놀라 달아난다는 절집의 물건이라.":"A temple charm whose clear ring at the eaves sends lesser spirits fleeing in fright.","공격 속도 +{0}%":"Attack Speed +{0}%","노리개":"Norigae","고운 매듭 사이로 행운이 스민다 하여 아낙들이 품에 지녔다지.":"Luck is said to seep through its fine knots, so women kept it close to their hearts.","치명타 +{0}%":"Critical Hit +{0}%","청동 거울":"Bronze Mirror","영웅 · +{0}":"Hero · +{0}","요괴의 참모습을 비춘다는 거울이라, 흉한 기운도 되받아 낸다.":"A mirror said to reveal a yokai's true form, it casts baleful energy right back.","맞으면 때린 적에게 {0}%를 되돌리고, 받는 피해 -{1}%":"When hit, reflect {0}% back to the attacker; Damage Taken -{1}%","범 송곳니":"Tiger Fang","산군의 송곳니를 몸에 지니면 범의 사나움이 깃든다 전해진다.":"Carry the fang of the Mountain Lord, and the tiger's ferocity will dwell within you, so the tale goes.","치명타 피해 +{0}%, 치명타 +{1}%":"Critical Damage +{0}%, Critical Hit +{1}%","여의주":"Yeouiju","용이 품던 구슬이라, 뜻하는 대로 때가 흐른다 하였다.":"A pearl once held by a dragon, it is said to bend time to your will.","궁극기(R) 대기 -{0}%, 스킬 대기 -{1}%":"Ultimate (R) Cooldown -{0}%, Skill Cooldown -{1}%","금관":"Golden Crown","전설 · +{0}":"Legendary · +{0}","옛 왕의 무덤에서 나온 금빛 관이라, 쓴 자에게 복이 모인다지.":"A golden crown from an ancient king's tomb. They say fortune gathers to whoever wears it.","공격력 +{0}%, 최대 체력 +{1}%, 엽전 +{2}%":"ATK +{0}%, Max HP +{1}%, Coins +{2}%","삼족오 깃":"Samjogo Feather","해 속에 산다는 세 발 까마귀의 깃이라, 꺼진 목숨도 되살린다.":"A feather of the three-legged crow said to dwell in the sun. It can rekindle a life already snuffed out.","한 판에 한 번 쓰러져도 체력 {0}%로 일어남":"Once per run, rise again with {0}% HP after falling","사냥꾼 화살촉":"Hunter's Arrowhead","늙은 포수가 호랑이 잡던 날 쓴 화살촉이 아직 날카롭다.":"The arrowhead an old hunter used the day he felled the tiger is still sharp.","얻는 법: 임무 · 요괴 {0}마리":"How to get: Mission · Defeat {0} yokai","해골 목걸이":"Skull Necklace","무덤가 해골로 엮은 목걸이라, 한 번 걸면 눈빛이 달라진다지.":"A necklace strung from skulls of the graveyard. They say your gaze changes once you put it on.","천인참 칼날":"Blade of a Thousand Heads","천 명의 목을 벴다는 칼의 파편이라, 날이 아직도 운다.":"A shard of a sword that took a thousand heads. Its edge still weeps.","대요괴의 뿔":"Great Yokai's Horn","팔도를 떨게 한 대요괴의 이마에서 부러진 뿔이라 전해진다.":"Said to be the horn snapped from the brow of a great yokai who made all eight provinces tremble.","우두머리 요괴에게 주는 피해 +{0}%":"Damage to boss yokai +{0}%","얻는 법: 임무 · 보스 {0}마리":"How to get: Mission · Defeat {0} bosses","군왕 각적":"Warlord's Horn","요괴 왕이 불던 뿔피리라, 소리가 울리면 큰 놈들도 움찔한다.":"A horn once blown by a yokai king. When it sounds, even the big ones flinch.","우두머리 요괴에게 주는 피해 +{0}%, 공격력 +{1}%":"Damage to boss yokai +{0}%, ATK +{1}%","나그네 지팡이":"Wanderer's Staff","팔도를 떠돈 길손의 지팡이라, 짚으면 걸음이 가벼워진다지.":"The staff of a traveler who roamed all eight provinces. Lean on it and your steps grow light.","얻는 법: 임무 · 방 {0}개 정리":"How to get: Mission · Clear {0} rooms","요괴굴 지도":"Yokai Den Map","보부상이 먹으로 그려 판 지도라, 굴의 길목이 빼곡히 적혔다.":"A map a peddler drew in ink and sold. Every passage of the den is crowded onto it.","이동 속도 +{0}%, 스킬 대기 -{1}%":"Move Speed +{0}%, Skill cooldown -{1}%","수련 목검":"Training Wooden Sword","산사 동자승이 닳도록 휘두른 목검이라 손에 착 감긴다지.":"A wooden sword swung worn by a young monk at a mountain temple. It fits the hand perfectly.","얻는 법: 임무 · 한 판 레벨 {0}":"How to get: Mission · Reach level {0} in a run","깨달음 염주":"Enlightenment Beads","백팔 번뇌를 굴리다 얻은 깨달음이 알알이 배어 있다 한다.":"Said to hold, bead by bead, the enlightenment won by counting the hundred and eight torments.","만년 모래시계":"Ten-Thousand-Year Hourglass","한 알 떨어질 때마다 한 해가 간다는 저승 모래시계라 한다.":"An hourglass of the underworld, where each falling grain is said to mark a year.","궁극기(R) 대기 -{0}%":"Ultimate (R) cooldown -{0}%","얻는 법: 임무 · 무한의 방 {0}번째 방":"How to get: Mission · Reach Endless Rooms room {0}","끝없는 등잔":"Everlasting Lamp","기름이 마르지 않는 등잔이라, 불빛 아래선 상처도 아문다지.":"A lamp whose oil never runs dry. Beneath its glow, even wounds are said to close.","밝기 +{0}%, 초당 체력 {1}% 회복":"Brightness +{0}%, Restore {1}% HP per second","결투 깍지":"Duelist's Thumb Ring","명궁이 마지막 한 판에 끼었다는 엄지 깍지라고 전해진다.":"Said to be the thumb ring a master archer wore in his final match.","얻는 법: 임무 · {0}대{1} 대전 {2}승":"How to get: Mission · Win {2} {0}v{1} Duels","승전띠":"Victory Sash","싸움마다 이긴 장수가 두른 허리띠라, 두르면 기운이 솟는다.":"The sash of a general who won every battle. Tie it on and your spirit surges.","복 부적":"Fortune Talisman","주막 뒷방 무당이 복을 빌어 써 준 부적이라, 엽전이 따른다지.":"A talisman a shaman in the tavern's back room wrote with a prayer for luck. Coins are said to follow it.","엽전 +{0}%, 떨어지는 엽전 +{1}%":"Coins +{0}%, Dropped coins +{1}%","얻는 법: 임무 · 뽑기 {0}번":"How to get: Mission · Summon {0} times","나무 궤":"Wooden Chest","보부상이 온갖 잡동사니를 담아 다니던 낡은 궤짝이라 한다.":"An old chest in which a peddler carried all manner of odds and ends.","얻는 법: 임무 · 영웅 {0}명":"How to get: Mission · Own {0} heroes","의병 깃발":"Righteous Army Banner","의병이 높이 든 깃발이라, 바라보면 겁이 사라진다 한다.":"A banner raised high by the righteous army. Gaze upon it and fear is said to vanish.","공격력 +{0}%, 받는 피해 -{1}%":"ATK +{0}%, Damage taken -{1}%","사냥 낙인":"Hunter's Brand","저승사자가 눈여겨본 자에게 찍는다는 붉은 낙인이라 한다.":"A red brand the jeoseung saja is said to burn into those it has marked.","치명타 피해 +{0}%":"Critical hit damage +{0}%","얻는 법: 임무 · 정예 요괴 {0}마리":"How to get: Mission · Defeat {0} elite yokai","곳간 열쇠":"Storehouse Key","도깨비 곳간을 열었다는 녹슨 열쇠라, 엽전 냄새를 잘 맡는다지.":"A rusty key said to have opened a dokkaebi's storehouse. It has a nose for brass coins.","얻는 법: 임무 · 보물상자 {0}개":"How to get: Mission · Open {0} treasure chests","도술 비급":"Sorcery Manual","도사의 손때 묻은 비급이라, 읽을수록 손놀림이 빨라진다.":"Worn by a Taoist sage's own hands, this manual quickens your fingers the more you read it.","얻는 법: 임무 · 스킬 {0}번 사용":"How to get: Mission · Use skills {0} times","동심 매듭":"Twin-Heart Knot","함께 걷는 이의 무사를 비는 동심결 매듭이라 한다.":"They say this dongsimgyeol knot carries a prayer for the safety of whoever walks beside you.","초당 체력 {0}% 회복, 최대 체력 +{1}%":"Restore {0}% HP per second, Max HP +{1}%","얻는 법: 임무 · 멀티 {0}번":"How to get: Mission · Play multiplayer {0} times","무결의 옥":"Flawless Jade","티 하나 없는 옥이라, 몸에 지니면 재앙이 비켜 간다지.":"Jade without a single flaw. Carry it, and calamity is said to pass you by.","얻는 법: 특수 임무 · 맞지 않고 스테이지 끝내기":"How to get: Special Mission · Clear a Stage without taking damage","피의 맹세":"Blood Oath","맹세를 어긴 자의 피가 부적에 스며 마르지 않는다는 말이 있다.":"They say the blood of an oath-breaker seeps into the talisman and never dries.","준 피해의 {0}%만큼 체력을 되찾음":"Recover HP equal to {0}% of damage dealt","얻는 법: 특수 임무 · 체력 {0}% 이하로 보스 처치":"How to get: Special Mission · Defeat a boss with HP at {0}% or below","질풍 방울":"Gale Bell","방울이 울면 바람이 먼저 달려가 길을 연다고 보부상이 말하지.":"The Peddlers say that when this bell rings, the wind runs ahead to clear the road.","이동 속도 +{0}%, 공격 속도 +{1}%":"Move Speed +{0}%, Attack Speed +{1}%","얻는 법: 특수 임무 · {0}초 안에 방 정리 {1}번":"How to get: Special Mission · Clear {1} rooms within {0} seconds","무쇠 심장":"Iron Heart","대장간 불에 오래 달군 무쇠 심장은 칼날도 튕겨낸다지.":"An iron heart long tempered in Forge fire, said to turn away even blades.","얻는 법: 특수 임무 · 체력 {0}% 이상으로 보스 {1}번":"How to get: Special Mission · Defeat a boss {1} times with HP at {0}% or above","해돋이 거울":"Sunrise Mirror","해 뜰 녘 첫 빛을 담은 거울이라 어둠 속 요괴도 눈을 못 뜬다.":"A mirror that holds the first light of dawn. Even yokai in the dark cannot open their eyes before it.","공격력 +{0}%, 치명타 +{1}%":"Attack +{0}%, Critical Hit +{1}%","얻는 법: 특수 임무 · 스토리 완료":"How to get: Special Mission · Complete the story","불사의 깃":"Feather of Deathlessness","저승 문턱에서 돌아온 새가 떨군 깃이라 전해진다.":"Legend says a bird returned from the threshold of the underworld and let this feather fall.","한 판에 한 번, 쓰러져도 다시 일어남":"Once per run, rise again after falling","얻는 법: 특수 임무 · {0}번 쓰러지기":"How to get: Special Mission · Fall {0} times","천둥 북채":"Thunder Drumstick","뇌공이 쥐던 북채로 두드리면 하늘이 먼저 운다고 한다.":"Strike with the drumstick once held by the Thunder Lord, and the heavens are said to weep first.","치명타가 터질 때 번개가 {0}명에게 튐":"On a critical hit, lightning jumps to {0} enemies","얻는 법: 특수 임무 · 무한의 방 {0}번째 방":"How to get: Special Mission · Reach room {0} in Endless Rooms","시체꽃":"Corpse Flower","주검 위에 핀 꽃은 지는 순간 붉은 숨을 터뜨린다고 한다.":"A flower that blooms on the dead is said to burst with a crimson breath the moment it wilts.","적이 죽으면 주변이 {0}% 위력으로 폭발함":"When an enemy dies, it explodes nearby for {0}% power","얻는 법: 특수 임무 · 요괴 {0}마리":"How to get: Special Mission · Defeat {0} yokai","저승사자 손톱":"Jeoseung Saja's Nail","저승사자가 명부에 이름을 긋던 손톱 끝이라 하더라.":"They say this is the nail tip with which a jeoseung saja struck names from the ledger.","체력 {0}% 이하인 적을 {1}% 확률로 즉시 처치":"{1}% chance to instantly slay enemies with HP at {0}% or below","얻는 법: 특수 임무 · 보스 {0}마리":"How to get: Special Mission · Defeat {0} bosses","산울림 종":"Echo Bell","산마루에서 울린 종소리는 끝내 되돌아와 다시 운다지.":"A bell tolled on the mountain ridge always returns in the end, and rings once more.","스킬을 쓸 때 {0}% 확률로 대기 시간 초기화":"{0}% chance to reset cooldown when using a skill","얻는 법: 특수 임무 · 스킬 {0}번 사용":"How to get: Special Mission · Use skills {0} times","스토리 (스토리를 진행해야만 얻어요)":"Story (Only obtainable by progressing the story)","달래 할멈의 부적":"Grandma Dallae's Talisman","달래 할멈이 밤새 접어 건넨 부적이라 온기가 가시지 않는다.":"Grandma Dallae folded this talisman all night long before handing it over, and its warmth has yet to fade.","최대 체력 +{0}%, 초당 체력 {1}% 회복":"Max HP +{0}%, Restore {1}% HP per second","얻는 법: 스토리 · 스토리 시작":"How to get: Story · Begin the story","깨진 등잔 조각":"Broken Lantern Shard","깨진 등잔 조각에도 남은 불씨가 길을 비춘다고 하지.":"Even a broken lantern shard keeps a lingering ember to light the way, so they say.","공격력 +{0}%, 밝기 +{1}%":"Attack +{0}%, Brightness +{1}%","얻는 법: 스토리 · {0}층 최종보스":"How to get: Story · Final boss of Floor {0}","서리 장군 투구":"Frost General's Helm","서리 장군이 쓰던 투구라 쓰면 겨울바람도 비껴간다지.":"Worn by the Frost General, this helm lets even the winter wind slip past you.","받는 피해 -{0}%, 최대 체력 +{1}%":"Damage Taken -{0}%, Max HP +{1}%","불꽃 귀신의 사슬":"Flame Ghost's Chain","불꽃 귀신이 끌고 다니던 사슬은 지금도 붉게 달아 있다.":"The chain the flame ghost dragged behind it still glows red-hot.","공격력 +{0}%, 기본 공격이 적을 불태움":"Attack +{0}%, Basic attacks burn enemies","두꺼비 왕관":"Toad King's Crown","두꺼비 왕이 못에서 쓰던 관이라 쓴 자의 기운을 불린다지.":"Once worn by the Toad King in his pond, they say it swells the energy of whoever wears it.","준 피해의 {0}%만큼 체력 회복, 최대 체력 +{1}%":"Heal for {0}% of damage dealt, Max HP +{1}%","염라의 명부":"Yeomra's Ledger","염라의 명부에 이름이 적히면 목숨은 이미 끝난 것이라.":"Once your name is written in Yeomra's Ledger, your life is already over.","체력 {0}% 이하인 적을 {1}% 확률로 즉시 처치, 치명타 +{2}%":"{1}% chance to instantly slay enemies at {0}% HP or below, critical hit +{2}%","훔친 등기름":"Stolen Lamp Oil","주막 등잔에서 몰래 훔친 기름이라 불꽃이 더 오래 탄다지.":"Oil sneaked from a tavern lamp, they say its flame burns all the longer.","공격 속도 +{0}%, 초당 체력 {1}% 회복":"Attack speed +{0}%, recover {1}% HP per second","얻는 법: 스토리 · 스토리 중간보스 {0}마리":"How to get: Story · Defeat {0} Story mid-bosses","도깨비 탈":"Dokkaebi Mask","도깨비 탈을 쓰면 복이 굴러들고 엽전이 절로 모인다지.":"Wear a dokkaebi mask, they say, and fortune rolls in while brass coins gather by themselves.","치명타 +{0}%, 엽전 획득 +{1}%":"Critical hit +{0}%, coin gain +{1}%","반디의 날개":"Firefly's Wing","반디의 날개는 어둠 속에서도 가볍게 길을 찾아 날아간다.":"The firefly's wing flits lightly through the dark and always finds its way.","얻는 법: 스토리 · 스토리 {0}층 도달":"How to get: Story · Reach Floor {0} in Story","무영의 갓":"Muyeong's Gat","무영이라는 떠돌이가 쓰던 갓이라 그림자조차 닿지 못했다.":"A hat once worn by a wanderer named Muyeong, so not even a shadow could touch him.","공격력 +{0}%, 최대 체력 +{1}%, 받는 피해 -{2}%":"Attack +{0}%, Max HP +{1}%, damage taken -{2}%","얻는 법: 스토리 · 스토리 {0}번 완료":"How to get: Story · Complete Story {0} times","보물 {0}/{1}":"Relics {0}/{1}","펫 {0}/{1}":"Pets {0}/{1}","칭호 {0}/{1}":"Titles {0}/{1}","📅 일일":"📅 Daily","🗓️ 주간":"🗓️ Weekly","📆 월간":"📆 Monthly","🏆 업적":"🏆 Achievements","🔓 영웅 해금":"🔓 Unlock Heroes","🎁 모두 받기 ({0})":"🎁 Claim All ({0})","일일 임무는 매일 새로 시작해요.":"Daily quests reset every day.","요괴 {0}마리":"Defeat {0} yokai","방 {0}개 정리":"Clear {0} rooms","보스 {0}마리":"Defeat {0} bosses","스킬 {0}번":"Use skills {0} times","보물상자 {0}개":"Open {0} chests","일일":"Daily","주간":"Weekly","월간":"Monthly","업적":"Achievements","영웅 해금":"Unlock Heroes","모두 받기 ({0})":"Claim All ({0})","주간 임무는 매주 새로 시작해요.":"Weekly quests reset every week.","보스 레이드 완료":"Boss Raid cleared","{0}대{1} {2}승":"{0}v{1} · {2} wins","바꾸기":"Change","아이디: {0} (로그인할 때만 써요)":"ID: {0} (only used to log in)","배경 음악":"Music","음악 크기":"Music Volume","효과음 크기":"SFX Volume","보스 음악 크기":"Boss Music Volume","(보통 음악 대비)":"(relative to normal music)","음성":"Voice","보스·이야기":"Boss & Story","화면":"Display","화면 확대":"Zoom","({0} = 방 전체)":"({0} = whole room)","화면 흔들림":"Screen Shake","흔들림 세기":"Shake Intensity","피해 숫자 보이기":"Show Damage Numbers","타격 멈칫":"Hit Stop","치명타·처치 순간":"Critical Hits · Kills","효과 밝기":"Effect Brightness","(번쩍임이 부담되면 낮추세요)":"(Lower this if flashing bothers you)","글자 크게":"Large Text","작은 휴대폰에서 읽기 편하게":"Easier to read on small phones","공격 예고 진하게":"Bold Attack Warnings","붉은 공격 영역에 굵은 노란 테두리 — 작은 화면·색이 잘 안 보일 때":"Adds a thick yellow outline to red attack zones — for small screens or trouble seeing colors","조작 · 도움":"Controls · Assist","자동 공격":"Auto Attack","켜면 근처 요괴를 기본 공격으로 알아서 공격 — 스킬·구르기는 직접":"When on, your basic attack hits nearby yokai automatically — skills and dodge rolls stay manual","도움 모드":"Assist Mode","쓰러질 때마다 받는 피해 -{0}%, 최대 -{1}% · 스토리·무한의 방, 지금 -{2}%":"Each defeat reduces damage taken by {0}%, up to -{1}% · Story & Endless Rooms, now -{2}%","엽전·코인 줍기 범위":"Coin & Jade Pickup Range","진동":"Vibration","앱·게임패드: 크게 맞거나 보스를 쓰러뜨릴 때":"App/gamepad: when hit hard or when a boss falls","그래픽 · 성능":"Graphics · Performance","고급 그래픽":"High-End Graphics","실시간 조명·빛 번짐·색 보정 — 끊기면 끄세요":"Real-time lighting, bloom, color grading — turn off if it stutters","저사양 모드":"Low-Spec Mode","화면 선명도·불빛·파편 줄이기 — 폰이 끊길 때":"Reduces sharpness, lights, and debris — for when your phone lags","절전 모드":"Power Saver","초당 {0}번 그리기 — 휴대폰이 뜨겁거나 배터리를 아낄 때":"Draws {0} frames per second — for hot phones or saving battery","정보 보내기":"Data Sharing","익명 통계·오류 보내기":"Send anonymous stats & errors","게임 개선용 · 아이디·닉네임은 보내지 않아요":"Used to improve the game · Your ID and nickname are never sent","그림 내려받기":"Download Art","필요한 것만 먼저 받는 중 (판마다 필요한 그림만)":"Downloading only what's needed first (just the art for each run)","남은 그림 모두 받기 (약 {0}MB)":"Download All Remaining Art (about {0}MB)","필요한 것만 받기":"Download Only What's Needed","키 설정":"Key Bindings","📜 정보 · 확률 · 약관 · 계정":"📜 Info · Odds · Terms · Account","의견 보내기":"Send Feedback","음악: 한입 미스터리 채널 국악 · 장별 음악·효과음·보스 음성":"Music: Korean traditional music from the Hanip Mystery channel · Chapter music, sound effects, boss voices","게임 판: v{0}":"Game Version: v{0}","정보 · 확률 · 약관 · 계정":"Info · Odds · Terms · Account","플레이 방법":"How to Play","조작":"Controls","이동":"Move","(방향키도 돼요)":"(Arrow keys work too)","기본 공격":"Basic Attack","또는":"or","왼 Shift":"Left Shift","— 마우스 쪽으로, 누르고 있으면 계속":"— toward the mouse; hold to keep attacking","우클릭":"Right-click","— 마우스 쪽으로 나가요":"— fires toward the mouse","구르기":"Dodge Roll","(잠깐 무적) · 액티브":"(brief invincibility) · Active Item","· 멈춤":"· Pause","· 레벨업 강화는":"· For level-up blessings,","키는 설정 → 키 설정에서 바꿀 수 있어요.":"You can change keys in Settings → Key Bindings.","게임패드":"Gamepad","왼스틱 이동 · 오른스틱 조준 · A 공격 · B 구르기 · X/Y/RB/RT 스킬 · LB 액티브 · LT 표적 바꾸기 · Start 멈춤":"Left stick move · Right stick aim · A attack · B dodge roll · X/Y/RB/RT skills · LB active item · LT switch target · Start pause","방과 문":"Rooms & Doors","요괴가 있는 방에 들어가면 다 쓰러뜨릴 때까지 문이 잠겨요. 정리하면 문 안으로 걸어가 다음 방으로.":"When you enter a room with yokai, the doors stay locked until all are defeated. Once it's clear, walk through a door to the next room.","붉은 영역":"Red zones","은 곧 공격이 떨어지는 자리 — 밖으로 피하거나 구르세요.":"mark where an attack is about to land — step out or dodge roll.","방마다 보물 상자·약수 우물(체력 가득)·보부상(상점)·괴이한 방(설화 속 선택)·시련의 방이 섞여 나와요.":"Rooms vary: relic chests, healing spring wells (full HP), Peddlers (shop), Strange Rooms (choices from folk tales), and trial rooms.","이야기(스토리)":"Story","다섯 장, 장마다 {0}스테이지 — {1}번째에 중간보스, {2}번째에 장 보스. 보스를 쓰러뜨리면 홍살문 안에 {3}초 서서 다음으로.":"Five Chapters, {0} Stages each — a mini-boss at Stage {1}, a Chapter boss at Stage {2}. After defeating a boss, stand inside the Red Gate for {3} seconds to move on.","장 사이사이 이야기 장면이 나오고, 앞 장 보스를 쓰러뜨리면 이야기 지도에서 다음 장이 열려요.":"Story scenes play between chapters. Defeat the previous Chapter's boss to unlock the next one on the story map.","스테이지를 넘어갈 때 체력 {0}% 회복 (매우 어려움은 회복 없음).":"Recover {0}% HP when moving to the next Stage (no recovery on Very Hard).","무한의 방 · 보스 레이드":"Endless Rooms · Boss Raid","무한의 방: 문을 골라 끝없이 내려가요. {0}번째 방마다 보스.":"Endless Rooms: Pick a door and descend without end. A boss awaits every {0}th room.","보스 레이드: 장 보스 {0}마리를 차례로. 보스를 쓰러뜨릴 때마다 강화 하나, 보부상에게 엽전으로 정비하고 홍살문에 서면 다음 보스가 나와요.":"Boss Raid: Face {0} Chapter bosses in turn. Each boss you defeat grants one blessing. Restock with coins at the Peddler, then stand at the Red Gate to summon the next boss.","성장":"Growth","레벨이 오르면 강화 셋 중 하나를 골라요. 같은 강화를 겹치면 레벨이 올라요. 짝이 맞는 두 강화를 모으면 조합 강화가 나와요.":"When you level up, choose one of three blessings. Taking the same blessing again raises its level. Collect two matching blessings to unlock a combo blessing.","액티브는 하나만 들 수 있어요. 같은 것을 또 주우면 레벨 업.":"You can carry only one active item. Pick up the same one again to level it up.","판이 끝나도 혼불이 남아요 — 혼불 제단에서 모든 영웅을 강하게.":"Soulfire remains after a run ends — strengthen every hero at the Soulfire Altar.","근접 영웅은 기본 특성 '근접 투지'로 피해의 일부를 체력으로 흡수해요(흡혈). '피의 맹세' 같은 강화·전직으로 더 늘어요.":"Melee heroes have the base trait 'Melee Fury', absorbing part of their damage as HP (lifesteal). Blessings like 'Blood Oath' and class advances increase it further.","엽전과 코인":"Coins and Jade","엽전: 판 안에서만 쓰는 돈 — 보부상에게 물건을 사요.":"Brass coins: Money used only within a run — buy goods from the Peddler.","코인: 판이 끝나도 남아요 — 뽑기(영웅·스킬·보물·펫·칭호)에 써요.":"Jade coins: They remain after a run — spend them on Summons (heroes, skills, relics, pets, titles).","함께하기 · 친구와 함께":"Co-op · With Friends","방 만들기 (방장)":"Create Room (Host)","모드를 고르면 방 코드가 나와요 · 친구에게 코드를 알려 주세요":"Pick a mode to get a room code · Share the code with your friend","스토리 협동":"Story Co-op","둘이서 다섯 장의 이야기를":"Five Chapters, Together","무한의 방 협동":"Endless Rooms Co-op","보스 레이드 협동":"Boss Raid Co-op","레벨 {0} · {1}판 {2}선승":"Level {0} · Best of {1}, first to {2}","코드로 참가":"Join by Code","친구가 알려 준 방 코드 {0}자리를 넣어요":"Enter the {0}-digit room code your friend gave you","방 코드 {0}자리":"{0}-digit room code","참가":"Join","안내":"Info","인터넷이 필요해요. 둘 다 같은 버전(오른쪽 아래 숫자)이어야 해요.":"Internet required. Both players must have the same version (number at bottom right).","협동: 두 사람이 같은 방에서 함께 싸워요. 둘이면 요괴가 조금 더 많고 튼튼해져요. 한 명이 쓰러지면 다음 스테이지에서 체력 {0}%로 일어나요.":"Co-op: Two players fight together in the same room. With two, yokai are a bit more numerous and sturdier. If one falls, they rise again at {0}% HP in the next Stage.","경험치는 둘 다 받고, 엽전·코인은 주운 사람이 가져요. 상인은 방장만 이용해요.":"Both players receive EXP; coins and jade go to whoever picks them up. Only the host can use the Peddler.","{0}대{1} 대전: 친구와 레벨 {2}으로 맞춰 {3}판 {4}선승 (보물·펫·칭호 빠짐).":"{0}v{1} Duel: Match levels with a friend at Level {2}, best of {3}, first to {4} (relics, pets, and titles excluded).","'바꾸기'를 누른 뒤 원하는 키나 마우스 버튼을 누르세요. 다른 동작과 겹치면 서로 바뀌고, 그만두려면 Esc 를 누르세요. (방향키는 언제나 이동으로도 쓸 수 있어요)":"Press 'Change', then press the key or mouse button you want. If it overlaps another action, the two swap. Press Esc to cancel. (Arrow keys can always be used for movement.)","화면 버튼":"On-Screen Buttons","대기 -{0}%":"Cooldown -{0}%","5단이 된 기술은 더 나오지 않아요":"Lv.5 skills no longer appear","이 칸의 기술은 모두 5단이에요":"Every skill in this slot is Lv.5","남은 단이 10회보다 적어요 · 1회로 뽑아 주세요":"Fewer than 10 levels left · Please draw one at a time","5단이 된 기술은 더 나오지 않아요. 나올 기술이 없는 등급의 확률은 남은 등급 가운데 가장 낮은 등급에 더해져요.":"Lv.5 skills no longer appear. If a grade has no skills left, its chance is added to the lowest grade that still has some.","도중에 꺼진 판의 보상":"Rewards from your interrupted run","지난 토벌 시즌의 남은 보상":"Unclaimed rewards from last Hunt Season","다른 창에서 하고 있어요":"Playing in another window","같은 진행을 다른 창에서 열었어요. 진행이 섞이지 않게 이 창은 멈췄어요.":"The same progress was opened in another window. This one is paused so your progress stays safe.","이 창에서 이어 하기":"Continue in this window","스킬 버튼 크기":"Skill Button Size","조이스틱 크기":"Joystick Size","(폰)":"(Phone)","버튼 투명도":"Button Opacity","(낮을수록 투명)":"(lower = more transparent)","버튼 기본값":"Reset Buttons","위로 이동":"Move Up","아래로 이동":"Move Down","왼쪽 이동":"Move Left","오른쪽 이동":"Move Right","기본 공격 (보조키)":"Basic Attack (Alt)","스킬 {0}":"Skill {0}","스킬 {0} (궁극기)":"Skill {0} (Ultimate)","스킬 {0} (보조키)":"Skill {0} (Alt)","구르기 (회피)":"Dodge Roll","액티브":"Active Item","액티브 잠금 / 풀기":"Lock / Unlock Active","대상 고정 (타겟팅)":"Lock On (Targeting)","멈춤 메뉴":"Pause Menu","기본값으로":"Reset to Default","완료":"Done","등불 사당의 제단":"Lantern Shrine Altar","쓰러뜨린 요괴의 넋은 혼불이 되어 남아요. 판에서 쓰러져도 혼불은 그대로 — 바쳐서 토벌대 모두를 강하게.":"The souls of fallen yokai linger as Soulfire. Even if you fall in a run, your Soulfire remains — offer it to strengthen the entire hunting party.","가진 혼불":"Soulfire Owned","· 지금까지 모은 혼불 {0}":"· Total Soulfire collected: {0}","등불 심지":"Lantern Wick","아직 없음":"None yet","다음:":"Next:","벼린 날":"Honed Edge","길한 점괘":"Auspicious Omen","치명타 확률 +{0}%":"Critical hit chance +{0}%","날랜 걸음":"Swift Stride","혼불 갑주":"Soulfire Armor","엽전 주머니":"Coin Pouch","판 시작 엽전 +{0}":"Starting coins +{0}","운명의 실":"Thread of Fate","레벨 업 강화 다시 뽑기 {0}번 (판마다)":"Level-up blessing rerolls: {0} (per run)","넷째 부적":"Fourth Talisman","레벨 업 때 강화를 {0}개 중에서 골라요":"Choose from {0} blessings on level-up","저승 뱃사공의 덤":"Ferryman's Bonus","판마다 한 번, 쓰러져도 다시 일어나요":"Once per run, rise again even after you fall","넋 거두기":"Soul Harvest","판에서 얻는 혼불 +{0}%":"Soulfire gained per run +{0}%","제단 강화는 모든 영웅에게 적용돼요 ({0}대{1} 대전·함께하기 제외)":"Altar blessings apply to all heroes (except {0}v{1} Duel · Co-op)","📜 토벌 기록":"📜 Hunt Records","주간 순위표 (무한의 방)":"Weekly Leaderboard (Endless Rooms)","최근 {0}판 · 가장 많이 잡은 판 {1}마리 · 최고 연격 {2} · 최고 무한의 방 {3}":"Last {0} runs · Most kills in a run: {1} · Best combo {2} · Best Endless Rooms {3}","아직 기록이 없어요. 첫 토벌을 떠나 보세요!":"No records yet. Set out on your first hunt!","토벌 기록":"Hunt Records","📜 이야기 다시 보기":"📜 Replay Story","찢긴 요괴록 이야기 {0}/{1} · 장면을 누르면 음성과 함께 다시 봐요":"Torn Yogoerok tales {0}/{1} · Tap a scene to replay it with voice","찢어진 요괴록":"The Torn Yogoerok","첫째 마당 · 잊힌 석굴":"Act One · The Forgotten Grotto","긁힌 이름":"The Scratched Name","석굴 한복판":"Heart of the Grotto","궁궐 같은 석굴":"The Palace-like Grotto","그림자 도깨비 왕":"Shadow Dokkaebi King","첫째 장을 되찾다":"Chapter One Reclaimed","둘째 마당 · 얼어붙은 동굴":"Act Two · The Frozen Cave","얼음 속 병사들":"Soldiers in the Ice","얼음 골짜기":"Ice Valley","녹슨 깃발":"Rusted Banner","서리 장군":"Frost General","장군의 이름":"The General's Name","셋째 마당 · 불타는 대장간":"Act Three · The Burning Forge","낯익은 칼":"A Familiar Blade","쇠 먹는 짐승":"Iron-Eating Beast","무영의 거래":"Muyeong's Bargain","불 도깨비 왕":"Fire Dokkaebi King","타지 않는 장":"The Page That Won't Burn","넷째 마당 · 독 안개 늪":"Act Four · Poison Mist Swamp","이름 장터":"The Name Market","안개 속의 미소":"A Smile in the Mist","엽전 세는 소리":"The Sound of Counting Coins","늪 두꺼비 왕":"Swamp Toad King","걷히는 안개":"The Lifting Mist","다섯째 마당 · 저승 궁궐":"Act Five · Palace of the Underworld","??? — 아직 가 보지 못한 이야기":"??? — A tale not yet reached","이야기 다시 보기":"Replay Story","🏮 토벌 시즌":"🏮 Bounty Season","{0}월 토벌 시즌":"Month {0} Bounty Season","1월 토벌 시즌":"January Bounty Season","2월 토벌 시즌":"February Bounty Season","3월 토벌 시즌":"March Bounty Season","4월 토벌 시즌":"April Bounty Season","5월 토벌 시즌":"May Bounty Season","6월 토벌 시즌":"June Bounty Season","7월 토벌 시즌":"July Bounty Season","8월 토벌 시즌":"August Bounty Season","9월 토벌 시즌":"September Bounty Season","10월 토벌 시즌":"October Bounty Season","11월 토벌 시즌":"November Bounty Season","12월 토벌 시즌":"December Bounty Season","판을 할 때마다 경험이 쌓여요 (방·처치·완주·오늘의 괴담). 시즌은 {0}일 뒤 새로 시작해요.":"Every run earns experience (rooms · kills · clears · Daily Tale). A new season begins in {0} days.","/{0}단계":"/Tier {0}","다음 단계까지 {0}":"{0} to next tier","코인 {0}":"{0} Jade","혼불 {0}":"Soulfire {0}","가진 영웅 조각 {0}":"{0} shards of an owned hero","코인 {0} · 혼불 {1}":"Jade {0} · Soulfire {1}","코인 {0} · 혼불 {1} · 시즌 완주!":"Jade {0} · Soulfire {1} · Season complete!","📖 이야기 지도":"📖 Story Map","잊힌 석굴":"Forgotten Grotto","얼어붙은 동굴":"Frozen Cave","불타는 대장간":"Burning Forge","독 안개 늪":"Poison Mist Swamp","저승 궁궐":"Underworld Palace","요괴 속성: 그림자 · 약점 빛·번개 · 보스 그림자 우두머리":"Yokai element: Shadow · Weak to Light·Lightning · Boss: Shadow Chieftain","다시 걷기":"Walk Again","서장 다시 보기":"Replay Prologue","이야기 지도":"Story Map","요괴 속성: 불 · 약점 물·서리 · 보스 불꽃 귀신":"Yokai element: Fire · Weak to Water·Frost · Boss: Flame Ghost","불편했던 곳, 좋았던 곳, 바라는 것 무엇이든 적어 주세요. 아이디·닉네임은 함께 보내지 않아요.":"Tell us anything: what felt off, what you liked, what you wish for. Your ID and nickname are not sent with it.","버그":"Bug","밸런스(어려움·쉬움)":"Balance (too hard/easy)","그림·소리":"Art & Sound","재미·제안":"Fun & Ideas","기타":"Other","예) {0}장 보스 방에서 화면이 멈췄어요 / 궁수가 너무 약해요":"e.g. The screen froze in the Chapter {0} boss room / The archer is too weak","함께 가는 정보: 게임 버전 {0} · 기기 종류 · 지금 모드":"Sent along: game version {0} · device type · current mode","보내기":"Send","닫기":"Close","그림 받는 방식":"Art Download Mode","한 번 받은 그림은 기기에 보관돼 다음부터 바로 열려요. 언제든 설정에서 바꿀 수 있어요.":"Art you download is stored on your device and opens instantly next time. You can change this anytime in Settings.","전체 받기":"Download All","약 {0}MB · 와이파이 권장":"About {0}MB · Wi-Fi recommended","지금 뒤에서 모두 받아 두고, 받는 동안에도 바로 플레이할 수 있어요. 다 받으면 어떤 모드든 기다림 없이 시작해요.":"Downloads everything in the background, and you can play right away in the meantime. Once it's done, every mode starts with no waiting.","필요한 것만 먼저":"Essentials First","판마다 약 {0}~{1}MB · 데이터 절약":"About {0}–{1}MB per run · Saves data","판에 들어갈 때 그 판에 필요한 그림만 받아요. 나머지는 플레이하면서 조금씩 받고, 설정에서 '남은 그림 모두 받기'로 언제든 더 받을 수 있어요.":"Only the art needed for a run is downloaded when you enter it. The rest arrives bit by bit as you play, and you can fetch it all anytime with 'Download Remaining Art' in Settings.","🎲 확률 공개":"🎲 Summon Rates","📄 이용약관":"📄 Terms of Service","🔒 개인정보":"🔒 Privacy","🎨 크레딧·라이선스":"🎨 Credits & Licenses","🐞 버그 신고":"🐞 Report a Bug","👤 계정":"👤 Account","아래 확률은 게임이 실제로 뽑을 때 쓰는 값에서 자동으로 만든 표예요. 뽑기는 게임 안 재화(코인·엽전)로만 하며, 현재 현금 결제는 없어요.":"The rates below are tables generated automatically from the values the game actually uses when summoning. Summons use in-game currency only (jade coins and brass coins), and there are currently no cash payments.","🎰 영웅 뽑기 ({0}회 코인 {1} · {2}회 {3})":"🎰 Hero Summon ({0}× jade {1} · {2}× {3})","결과":"Result","{0}회 확률":"{0}× Rate","영웅 {0}명당":"Per hero (of {0})","내용":"Details","SS급 영웅 ({0}명)":"SS-rank Heroes ({0})","조각 {0}~{1}개 (해금 {2}개) · 아직 없는 영웅이면 {3}% 확률로 바로 해금":"{0}–{1} shards (unlock needs {2}) · If you don't own the hero yet, {3}% chance to unlock instantly","S급 영웅 ({0}명)":"S-rank Heroes ({0})","A급 영웅 ({0}명)":"A-rank Heroes ({0})","B급 영웅 ({0}명)":"B-rank Heroes ({0})","C급 영웅 ({0}명)":"C-rank Heroes ({0})","가진 영웅 조각 {0}~{1}개":"{0}–{1} shards of an owned hero","강화 재료":"Blessing materials","보장: 영웅이 {0}번 연속 안 나오면 {1}번째에 반드시 영웅 (A급 {2}% · S급 {3}% · SS급 {4}%). 영웅이 나오면 보장 횟수는 {5}으로 돌아가요.":"Pity: If no hero appears {0} times in a row, a hero is guaranteed on pull #{1} (A-rank {2}% · S-rank {3}% · SS-rank {4}%). When a hero appears, the pity count resets to {5}.","⭐ 이번 주 길한 영웅: 해랑(A급) — A급이 나오면 {0}%는 해랑, 나머지는 같은 등급 다른 영웅이 고르게. {1}회 해랑 확률 {2}%":"⭐ This Week's Featured Hero: Haerang (A-rank) — When an A-rank appears, {0}% of the time it's Haerang; otherwise another hero of the same rank is chosen evenly. {1}× Haerang rate {2}%","영웅 목록":"Hero List","SS: 천랑, 화련, 해모수":"SS: Cheonrang, Hwaryeon, Haemosu","S: 월영, 천뢰, 여우비, 명부, 을지문덕":"S: Woryeong, Cheonroe, Yeoubi, Myeongbu, Eulji Mundeok","A: 해랑, 단비, 이몽룡, 소리":"A: Haerang, Danbi, Yi Mongryong, Sori","B: 설화, 만신, 사다함":"B: Seolhwa, Mansin, Sadaham","C: 돌쇠, 삼식, 초롱, 곰배":"C: Dolsoe, Samsik, Chorong, Gombae","📜 스킬 뽑기 (칸마다 따로)":"📜 Skill Summon (separate per slot)","칸":"Slot","D급":"Rank D","{0}종 · {1}종당 {2}%":"{0} types · {2}% per {1} type(s)","R (궁극기)":"R (Ultimate)","🏺 보물 뽑기 ({0}회 코인 {1} · {2}회 {3})":"🏺 Summon Relic ({0}× jade {1} · {2}× {3})","종류":"Types","전설":"Legendary","희귀":"Rare","일반":"Common","🐾 펫 뽑기 ({0}회 코인 {1} · {2}회 {3})":"🐾 Summon Pet ({0}× jade {1} · {2}× {3})","🏷 칭호 뽑기 ({0}회 코인 {1} · {2}회 {3})":"🏷 Summon Title ({0}× jade {1} · {2}× {3})","{0}회 뽑기: 보물·펫·칭호는 {1}번째까지 희귀 이상이 없으면 {2}번째가 희귀 이상으로 바뀌어요.":"{0}× Summon: for relics, pets, and titles, if no Rare or better appears by pull #{1}, pull #{2} becomes Rare or better (pity).","⬆️ 강화 성공 확률":"⬆️ Blessing Success Rate","영웅 강화(최대 +{0})·보물·펫 강화(최대 +{1}) 모두 이 표를 따라요. 실패하면 단계는 그대로이고 쓴 조각은 사라져요.":"Hero blessings (max +{0}) and relic/pet blessings (max +{1}) all follow this table. On failure, the level stays the same and the shards used are lost.","이용약관":"Terms of Service","크레딧·라이선스":"Credits · Licenses","버그 신고":"Report Bug","보물 뽑기 ({0}회 코인 {1} · {2}회 {3})":"Summon Relic ({0}× jade {1} · {2}× {3})","확률 공개":"Drop Rates","개인정보":"Privacy","계정":"Account","영웅 뽑기 ({0}회 코인 {1} · {2}회 {3})":"Summon Hero ({0}× jade {1} · {2}× {3})","이번 주 길한 영웅: 해랑(A급) — A급이 나오면 {0}%는 해랑, 나머지는 같은 등급 다른 영웅이 고르게. {1}회 해랑 확률 {2}%":"This week's Featured Hero: Haerang (Rank A) — when a Rank A comes up, {0}% is Haerang; the rest is split evenly among other heroes of the same rank. {1}× Haerang chance: {2}%","스킬 뽑기 (칸마다 따로)":"Summon Skill (per slot)","펫 뽑기 ({0}회 코인 {1} · {2}회 {3})":"Summon Pet ({0}× jade {1} · {2}× {3})","칭호 뽑기 ({0}회 코인 {1} · {2}회 {3})":"Summon Title ({0}× jade {1} · {2}× {3})","강화 성공 확률":"Blessing Success Rate","이용약관 (요약)":"Terms of Service (Summary)","요괴록(이하 '게임')은 요괴록 개발팀가 제공하며, 게임을 이용하면 이 약관에 동의한 것으로 봐요.":"Yogoerok (the \"Game\") is provided by the Yogoerok dev team. By playing the Game, you agree to these terms.","계정은 본인만 써야 하며 남에게 팔거나 빌려주면 안 돼요. 비밀번호 관리 책임은 이용자에게 있어요.":"Your account is for your use only and must not be sold or lent to others. You are responsible for keeping your password safe.","코인·엽전·조각·물건 등 게임 안 재화는 게임 안에서만 쓰는 것으로, 현금으로 바꾸거나 다른 사람에게 팔 수 없어요.":"In-game goods such as jade, coins, shards, and items are for use inside the Game only and cannot be exchanged for cash or sold to others.","버그·해킹 도구·자동 프로그램으로 얻은 재화나 기록은 회수하거나 계정 이용을 제한할 수 있어요.":"Goods or records gained through bugs, hacking tools, or automated programs may be taken back, and account access may be restricted.","멀티플레이에서 욕설·괴롭힘·부적절한 닉네임은 금지이며, 닉네임은 바꾸도록 요청하거나 제한할 수 있어요.":"Profanity, harassment, and inappropriate nicknames are forbidden in multiplayer. We may ask you to change your nickname or restrict it.","게임은 업데이트로 내용·밸런스·확률이 바뀔 수 있고, 확률이 바뀌면 이 화면의 확률표가 함께 바뀌어요.":"Updates may change the Game's content, balance, and rates. If rates change, the rate table on this screen changes with them.","서비스를 끝낼 때는 최소 {0}일 전에 게임 안에서 알려요.":"If the service ends, we will announce it in the Game at least {0} days in advance.","문의: jmg{0}@gmail.com":"Contact: jmg{0}@gmail.com","개인정보 처리방침":"Privacy Policy","모으는 정보":"Information We Collect",": 아이디(로그인용 — 이메일 모양 번호로 바꿔 저장), 비밀번호(암호화되어 저장, 개발자도 볼 수 없음), 닉네임, 게임 진행 저장 데이터. 실명·전화번호·실제 이메일은 받지 않아요.":": ID (for login — stored converted into an email-style number), password (stored encrypted; even the developer cannot see it), nickname, and game save data. We do not collect your real name, phone number, or real email.","쓰는 곳":"How We Use It",": 로그인, 여러 기기에서 이어 하기(클라우드 저장), 멀티플레이 상대에게 닉네임 표시.":": Login, continuing play across devices (cloud save), and showing your nickname to multiplayer opponents.","맡기는 곳":"Entrusted Services",": Google Firebase(로그인·저장, 미국 등 Google 서버). 멀티플레이는 PeerJS 연결 서버를 거쳐 기기끼리 직접 연결돼 상대에게 IP 주소가 보일 수 있어요. 글꼴은 Google Fonts 에서 받아요.":": Google Firebase (login and saving; Google servers in the US and elsewhere). Multiplayer connects devices directly via the PeerJS connection server, so your IP address may be visible to your opponent. Fonts are loaded from Google Fonts.","통계·오류 보고":"Stats & Error Reports","무작위 기기 번호로만":"by random device ID only","모아요. 아이디·닉네임·IP 주소는 저장하지 않아요. 설정 → 「익명 통계·오류 보내기」에서 끌 수 있어요. 보관: 오류 보고 약 {0}일, 사용 통계 약 {1}년.":". We do not store your ID, nickname, or IP address. You can turn this off in Settings → \"Send Anonymous Stats & Errors\". Retention: error reports about {0} days, usage stats about {1} years.","나라 밖으로 옮겨지는 정보":"Data Transferred Abroad",": 게임을 하는 동안 인터넷으로 수시로 보내져요. Google LLC(미국, Firebase — 로그인·저장, 계정 삭제 때까지) · Functional Software, Inc.(미국, Sentry — 오류 보고, 약 {0}일) · PostHog, Inc.(미국, 사용 통계, 약 {1}년). 원하지 않으면 통계·오류 보고를 끄거나 계정을 지우면 돼요.":": Sent over the internet from time to time while you play. Google LLC (US, Firebase — login and saving, until account deletion) · Functional Software, Inc. (US, Sentry — error reports, about {0} days) · PostHog, Inc. (US, usage stats, about {1} years). If you prefer not to, turn off stats and error reports or delete your account.",": 직접 적어 보낸 글과 게임 버전·기기 종류·모드만 오류 보고와 같은 곳(Sentry, 미국)으로 가요. 아이디·닉네임은 보내지 않아요. 약 {0}일 보관.":": Only the text you write yourself, plus the game version, device type, and mode, goes to the same place as error reports (Sentry, US). Your ID and nickname are not sent. Kept for about {0} days.","순위표":"Leaderboard",": 순위표가 열리면 무한의 방 기록과 닉네임·영웅이 다른 이용자에게 보여요.":": When the leaderboard is open, your Endless Rooms record, nickname, and hero are shown to other players.","보관 기간":"Retention Period",": 계정을 지울 때까지. 설정 → 정보 → 계정 삭제에서 언제든 바로 지울 수 있고, 지우면 서버의 저장 데이터와 로그인 정보가 함께 지워져요.":": Until you delete your account. You can delete it instantly at any time in Settings → Info → Delete Account, which also erases your server save data and login information.","만 {0}세 미만":"Under Age {0}",": 보호자 동의 없이 가입하지 않도록 해 주세요.":": Please do not sign up without a guardian's consent.","문의·열람·정정·삭제 요청":"Inquiries · Access · Correction · Deletion Requests","만든 것들 · 라이선스":"Credits · Licenses","AI 사용 고지":"AI Use Notice",": 영웅·요괴·배경 그림 일부와 동작 프레임은 생성형 AI(Google Gemini)로 만든 뒤 사람이 고르고 다듬었어요. 음악은 Google Lyria, 음성·효과음은 ElevenLabs 로 만들었어요.":": Some hero, yokai, and background art and animation frames were made with generative AI (Google Gemini), then selected and refined by hand. Music was made with Google Lyria, and voices and sound effects with ElevenLabs.","{0}D 동작: Adobe Mixamo (게임 사용 허용) · {1}D 렌더: Blender":"{0}D motion: Adobe Mixamo (game use permitted) · {1}D render: Blender","그림 확대: Real-ESRGAN (BSD-{0}-Clause) · 바닥 입체 지도: Depth Anything V{1} Small (Apache-{2})":"Image upscaling: Real-ESRGAN (BSD-{0}-Clause) · Floor depth map: Depth Anything V{1} Small (Apache-{2})","글꼴: East Sea Dokdo · Song Myung · Nanum Brush Script · Yeon Sung · Do Hyeon · Gowun Dodum (SIL Open Font License {0})":"Fonts: East Sea Dokdo · Song Myung · Nanum Brush Script · Yeon Sung · Do Hyeon · Gowun Dodum (SIL Open Font License {0})","멀티플레이 연결: PeerJS (MIT) · 로그인·저장: Google Firebase":"Multiplayer connection: PeerJS (MIT) · Login & saves: Google Firebase","게임 기획·프로그래밍·검수: 요괴록 개발팀":"Game design, programming, QA: Yogoerok Dev Team","아이디:":"ID:","· 닉네임:":"· Nickname:","계정 삭제":"Delete Account","이 계정의 서버 저장 데이터와 로그인 정보, 이 기기의 저장을 모두 지워요.":"Erases this account's server data and login info, plus everything saved on this device.","되돌릴 수 없어요.":"This can't be undone.","확인을 위해 아이디를 그대로 적어 주세요":"Type your ID exactly to confirm","아래 내용을 복사해서 문의처로 보내 주세요. 아이디·비밀번호는 들어가지 않아요.":"Copy the text below and send it to support. Your ID and password are not included.","📋 복사":"📋 Copy","복사":"Copy","📖 요괴록 도감":"📖 Yogoerok Bestiary","{0}/{1} · 잡은 요괴를 누르면 설화와 토벌 요령이 열려요 ({2}번: 요령 · {3}번: 토벌 완료 도장)":"{0}/{1} · Tap a slain yokai to open its tale and hunting tips (#{2}: tips · #{3}: Bounty-cleared stamp)","{0}장 · 잊힌 석굴":"Chapter {0} · Forgotten Grotto","장 보스 · 근거리 ·":"Chapter Boss · Melee ·","그림자":"Shadow","중간보스 · 근거리 ·":"Mid-boss · Melee ·","중간보스 · 원거리 ·":"Mid-boss · Ranged ·","{0}장 · 얼어붙은 동굴":"Chapter {0} · Frozen Cave","장 보스 · 원거리 ·":"Chapter Boss · Ranged ·","서리":"Frost","{0}장 · 불타는 대장간":"Chapter {0} · Burning Forge","{0}장 · 독 안개 늪":"Chapter {0} · Poison Mist Swamp","독":"Poison","{0}장 · 저승 궁궐":"Chapter {0} · Underworld Palace","저승":"Underworld","일반 요괴":"Common Yokai","아직 못 만남":"Not yet met","엘리트 특성":"Elite Traits","엘리트 요괴 머리 위에 이름이 보여요":"Names appear above elite yokai","신속":"Swift","빠르게 움직임":"Moves fast","받는 피해 {0}% 줄임":"Takes {0}% less damage","분열":"Splitting","쓰러지면 작은 요괴 둘로 갈라짐":"Splits into two small yokai when slain","폭발":"Explosive","쓰러지면 잠시 뒤 폭발 — 피하세요":"Explodes shortly after falling — dodge it","재생":"Regenerating","체력이 계속 차오름":"Health keeps refilling","흡혈":"Lifesteal","때릴 때마다 체력을 빨아들임 — 맞지 않는 게 최선":"Drains health with every hit — best not to get hit","보호막":"Shield","몇 초마다 파란 보호막 — 깨지면 그때 몰아치기":"Blue shield every few seconds — strike hard once it breaks","순간이동":"Teleport","가까이 순간이동 — 나타난 자리를 바로 치기":"Teleports close — hit where it appears","조합 강화":"Synergy Blessings","두 강화를 모두 가지면 레벨업 때 나와요":"Appears on level-up if you have both blessings","매의 눈 + 급소 찌르기":"Hawk Eye + Vital Strike","가시 갑옷 + 돌 피부":"Thorn Armor + Stone Skin","피의 맹세 + 가벼운 손":"Blood Oath + Light Hands","불씨 깃든 칼 + 넓은 베기":"Ember Blade + Wide Slash","부적 다발 + 산울림":"Talisman Bundle + Mountain Echo","요괴록 도감":"Yogoerok Bestiary","주간 순위표":"Weekly Leaderboard","무한의 방 · 이번 주 가장 깊이 내려간 방 · 월요일마다 새로 · 내 기록 아직 없음":"Endless Rooms · Deepest room reached this week · Resets every Monday · No record yet","불러오는 중…":"Loading…","순위표는 로그인(계정 연동)해야 볼 수 있어요.":"You need to log in (link an account) to view the leaderboard.","설아 · 궁수":"Seola · Archer","“바람 소리를 읽으면 화살은 저절로 간다.”":"“Read the voice of the wind, and the arrow finds its own way.”","체력 {0} · 공격 {1} · 이동 {2} · 원거리 · 사거리 {3} · 속성":"HP {0} · ATK {1} · Move {2} · Ranged · Range {3} · Element","물":"Water","각궁 사격":"Horn Bow Shot","세 갈래 화살":"Triple Arrow","한 번 시위를 당기면 화살이 꽃잎처럼 활짝 퍼졌다고 한다.":"They say a single pull of the string sent arrows blooming outward like petals.","화살 {0}발을 부채꼴로 쏴 각 {1}% 피해":"Fire {0} arrows in a fan, each dealing {1}% damage","바람 구르기":"Wind Roll","설아는 바람결에 몸을 맡겨 칼날 사이를 스치듯 빠져나갔다.":"Seola gave herself to the wind and slipped between the blades as if brushing past them.","가리킨 쪽으로 구르며 잠깐 무적":"Dodge roll toward the target direction with brief invincibility","화살비":"Arrow Rain","먹구름 낀 하늘에서 화살이 소나기처럼 쏟아졌다는 전설이라지.":"Legend says arrows poured down like a squall from the storm-clouded sky.","가리킨 곳에 {0}초 동안 화살비 (초당 {1}% 피해, 적이 느려짐)":"Arrow rain on the target area for {0}s ({1}% damage per second, slows enemies)","천궁 일시":"Heavenly Bow Shot","하늘을 겨눈 단 한 발이 온 요괴의 심장을 꿰뚫었다고 전한다.":"It is told that a single shot aimed at the heavens pierced the heart of every yokai.","모든 적을 꿰뚫는 거대한 화살 ({0}% 피해)":"A giant arrow that pierces all enemies ({0}% damage)","신궁":"Divine Archer","치명타 확률 +{0}% · 기본 공격 속도 +{1}%":"Critical hit chance +{0}% · Basic attack speed +{1}%","바람사수":"Wind Marksman","이동 속도 +{0}% · 스킬 대기 -{1}%":"Move speed +{0}% · Skill cooldown -{1}%","천궁수":"Sky Archer","폭풍궁사":"Storm Archer","궁신":"Archery God","천풍궁주":"Lord of Heaven's Wind Bow","신궁선":"Divine Bow Sage","풍백궁주":"Lord of the Wind Spirit Bow","천궁제":"Emperor of the Heavenly Bow","천풍신궁":"Heavenwind Divine Bow","요괴 {0}마리 처치 (누적)":"Defeat {0} yokai (cumulative)","원거리":"Ranged","거리 유지":"Keep Distance","공격력 -{0}% (멀리서 안전하게 싸우는 대가)":"ATK -{0}% (the price of fighting safely from afar)","만신 · 큰무당":"Mansin · Grand Shaman","“굿판엔 산 사람과 죽은 사람이 함께 서지.”":"“At a gut ritual, the living and the dead stand side by side.”","방울 소리":"Bell Chime","오방기 휘날림":"Five Banners Flutter","청·홍·황·백·흑 다섯 깃발이 사방의 잡귀를 몰아낸다.":"Five flags of blue, red, yellow, white, and black drive off stray spirits from every direction.","다섯 색 깃발 {0}발, 각 {1}% 피해":"{0} five-colored banners, each dealing {1}% damage","작두 타기":"Blade Dance","시퍼런 작두날 위에서도 신이 내리면 발이 베이지 않는다.":"Once the spirit descends, not even a razor-sharp blade will cut the feet.","{0}초 무적 + 주변에 초당 {1}% 피해":"{0}s invincibility + {1}% damage per second to nearby enemies","넋 달래기":"Soothe the Souls","한 맺힌 넋을 달래면 이승에 남아 곁을 지켜 준다.":"Soothe a soul bound by sorrow, and it will linger in this world to guard your side.","혼령 {0}명을 {1}초 동안 부름":"Summon {0} spirits for {1}s","대굿":"Grand Gut","징과 꽹과리가 밤새 울리는 큰 굿판엔 잡귀도 발을 못 뗀다.":"At a great ritual where gongs and kkwaenggwari ring all night, even stray spirits cannot move a foot.","큰 굿판을 벌여 {0}초 동안 넓은 자리에 초당 {1}% 피해, 적을 느리게 함":"Hold a grand ritual for {0}s, dealing {1}% damage per second over a wide area and slowing enemies","당골":"Danggol","스킬 대기 -{0}% · 공격력 +{1}%":"Skill cooldown -{0}% · ATK +{1}%","점바치":"Fortune Teller","방마다 보호막 {0}% · 초당 체력 {1}% 회복":"Shield {0}% each room · Recover {1}% HP per second","큰만신":"Great Mansin","작두무당":"Blade Shaman","국무당":"State Shaman","신어미":"Spirit Mother","나라만신":"National Mansin","대신어미":"Grand Spirit Mother","바리공주":"Princess Bari","천신어미":"Heavenly Spirit Mother","영웅 뽑기 · 조각 {0}개":"Hero Summon · {0} shards","여우비 · 구미호":"Yeoubi · Gumiho","“천 년을 기다렸어. 사람의 마음 하나 알려고.”":"“I waited a thousand years, just to understand one human heart.”","여우불":"Foxfire","여우불 부채":"Foxfire Fan","부채를 한 번 펼치면 푸른 혼불이 줄줄이 뒤를 쫓는다":"Open the fan once, and blue Soulfire trails after it in a line.","푸른 불 {0}개가 따라가며 각 {1}% 피해":"{0} blue flames follow, each dealing {1}% damage","매혹":"Charm","여우의 눈과 마주친 이는 제 이름도 잊고 멍하니 서 있다지":"They say whoever meets a fox's eyes forgets their own name and stands there dazed.","맞은 적 {0}초 동안 홀려 멈춤 + {1}% 피해":"Enemies hit are enthralled and frozen for {0}s + {1}% damage","꼬리 감추기":"Hidden Tails","꼬리 아홉을 감추고 사라진 여우는 어느새 등 뒤에 서 있더라지.":"The fox that hid her nine tails and vanished was said to be standing right behind you before you knew it.","가리킨 곳으로 순간이동, {0}초 무적, 그 자리에 여우불 폭발 {1}%":"Teleport to the targeted spot, invulnerable for {0}s, then foxfire explodes there for {1}%","구미 여우불":"Nine-Tail Foxfire","구미호의 아홉 꼬리마다 여우불이 하나씩 깃들었다고 전하지.":"It is told that a foxfire dwells in each of the gumiho's nine tails.","{0}초 동안 여우불 {1}개가 돌다가 가까운 적을 쫓아감":"For {0}s, {1} foxfires orbit you, then chase nearby enemies","여우불사":"Foxfire Adept","공격력 +{0}% · 치명타 확률 +{1}%":"Attack +{0}% · Critical Hit Chance +{1}%","매혹술사":"Charmcaster","이동 속도 +{0}% · 흡혈 {1}%":"Move Speed +{0}% · Lifesteal {1}%","천호":"Celestial Fox","대매혹사":"Grand Charmer","구미신":"Nine-Tail Deity","천호신녀":"Celestial Fox Priestess","천년구미":"Thousand-Year Nine-Tails","천호선녀":"Celestial Fox Maiden","구미천신":"Nine-Tail Heavenly God","만년천호":"Ten-Thousand-Year Celestial Fox","미궁으로 내려가는 중":"Descending into the labyrinth","약수 우물은 체력을 가득 채워 줘요":"Healing spring wells fully restore your HP","그림 없이 먼저 들어가기":"Enter Without Art","{0}% 아래로 내려가면 분노":"Rage below {0}% HP","분노":"Rage","엽전 — 원정 중 상점에서 써요":"Coins — spend them at shops during an expedition","엽전":"Coins","멈춤 · 소리 · 키 설정 (Esc)":"Pause · Sound · Keys (Esc)","액티브 잠금 (L)":"Active Item Lock (L)","{0} 스테이지 · 요괴 속성: 그림자 (약점 빛·번개)":"Stage {0} · Yokai Element: Shadow (weak to Light · Lightning)","{0}장 · 잊힌 석굴 · {1}/{2} 스테이지 · 그림자 속성":"Chapter {0} · Forgotten Grotto · Stage {1}/{2} · Shadow Element","서낭당 소원":"Seonang Shrine Wish","미궁 들머리 서낭당에 정화수 한 그릇을 올린다. 소원은 하나만 빌 수 있다.":"You set a bowl of clear water before the Seonang Shrine at the labyrinth's mouth. Only one wish may be made.","기운을 주소서":"Grant Me Strength","강화 '두꺼운 갑옷' — 최대 체력 +{0}%":"Blessing 'Thick Armor' — Max HP +{0}%","재물을 주소서":"Grant Me Fortune","엽전 {0}":"{0} coins","몸 성히 해 주소서":"Keep Me Whole","이번 원정 최대 체력 +{0}%":"Max HP +{0}% this expedition","큰 것을 주소서":"Grant Me Greatness","강화 '피의 맹세'·'넓은 베기' — 대신 판 내내 무리의 저주 (방마다 요괴 +{0}%)":"Blessings 'Blood Oath' · 'Wide Slash' — but a Horde Curse lingers all run (+{0}% yokai per room)","{0}~{1} 키로도 고를 수 있어요":"You can also choose with keys {0}–{1}","잠시 후 고를 수 있어요…":"You can choose in a moment…","숨 한 번, 시위 한 번.":"One breath, one bowstring.","{0}장 {1}스테이지":"Chapter {0} · Stage {1}","궁수 · Lv.{0}":"Archer · Lv.{0}","공격력":"Attack","체력":"HP","치명타":"Critical Hit","받는 피해":"Damage Taken","스킬 대기":"Skill Cooldown","이번 판 강화":"Blessings This Run","{0}개":"×{0}","아직 고른 강화가 없어요":"No blessings chosen yet","강화를 누르면 설명이 나와요":"Tap a blessing to see its description","액티브 없음 — 요괴·상자·보부상에게서 얻어요":"No active item — get one from yokai, chests, or Peddlers","계속하기":"Resume","저장 후 나가기":"Save & Exit","원정 그만두기":"Abandon Run","저장하면":"If you save,","부터 레벨·물건 그대로 이어서 해요":" — you'll pick up from there with your level and items intact","소리 · 키 설정":"Sound · Keys","🗺️ 지도":"🗺️ Map","닫기 (M)":"Close (M)","지도":"Map","기운이 차오른다":"Energy swells","레벨 {0}":"Level {0}","강화를 하나 고르세요":"Choose a blessing","날 선 칼":"Keen Blade","새 강화":"New Blessing","대장간 불에 사흘 밤낮 벼려 서슬이 시퍼레진 칼이라 한다.":"They say this blade was forged three days and nights in the smithy fire, until its edge turned a deep, cold blue.","두꺼운 갑옷":"Thick Armor","산군의 발톱도 튕겨냈다는 쇠비늘 갑옷이 고갯마루에 전하지.":"A suit of iron-scale armor that even the Mountain Lord's claws could not pierce is told of up on the mountain pass.","산삼 뿌리 말린 약초 주머니를 품으면 상처가 절로 아물더라.":"Keep a pouch of dried wild ginseng root close, and your wounds will mend on their own.","초당 체력 {0}% 회복":"Restore {0}% HP per second","넘기기 · 엽전 +{0}":"Skip · Coins +{0}","보부상":"Peddler","어서 오시오, 토벌꾼 양반! 등짐 풀어 놓을 테니 천천히 보시구려.":"Welcome, good bounty hunter! I'll unpack my pack, so take your time looking.","내 엽전":"My Coins","소모품":"Consumables","회복 약초":"Healing Herb","체력 {0}% 회복":"Restore {0}% HP","찜하면 다시 진열해도 남아요":"Marked items stay after a restock","찜": "Keep","장비 · 이번 원정 동안":"Gear · This run","바람 짚신":"Wind Sandals","이번 원정 동안 이동 속도 +{0}%":"Move speed +{0}% for this run","철갑":"Iron Armor","이번 원정 동안 최대 체력 +{0}%":"Max HP +{0}% for this run","강화 · 희귀":"Blessing · Rare","깨달음":"Enlightenment","액티브 · 기본":"Active Item · Common","낙석비":"Rockfall Rain","가리킨 곳 주변에 {0}번 떨어져 각 {1}%":"Falls {0} times around the target, {1}% each","뽑기 패":"Summon Token","뽑기 패 {0}개":"{0} Summon Tokens","🔔 다시 진열 · 엽전 {0}":"🔔 Restock · {0} coins","나가기 (Esc)":"Leave (Esc)","다시 진열 · 엽전 {0}":"Restock · {0} coins","떠돌이 대장간":"Wandering Forge","녹일 강화를 고르면 엽전":"Choose a blessing to melt down. It costs coins","을 내고, 새 강화 셋 중 하나로 다시 벼려요. (한 단계만 녹아요)":" to reforge it into one of three new blessings. (Only one tier melts away.)","그만두기":"Cancel","설아 · 궁수 — 한 갈래를 골라요 (이번 원정 동안)":"Seola · Archer — Choose a path (this run)","🗡️ 공격의 길":"🗡️ Path of Offense","치명타 확률 +NaN% · 기본 공격 속도 +NaN%":"Critical hit chance +NaN% · Basic attack speed +NaN%","✨ undefined번 스킬이 'undefined'으로 바뀜 · 위력 +{0}%":"✨ Skill undefined becomes 'undefined' · Power +{0}%","🛡️ 수호·기술의 길": "🛡️ Way of Guard & Skill","이동 속도 +NaN% · 스킬 대기 -NaN%":"Move speed +NaN% · Skill cooldown -NaN%","✨ undefined번 스킬이 'undefined'으로 바뀜 · 대기 -{0}% · 위력 +{1}%":"✨ Skill undefined becomes 'undefined' · Cooldown -{0}% · Power +{1}%","공격의 길":"Path of Offense","undefined번 스킬이 'undefined'으로 바뀜 · 위력 +{0}%":"Skill undefined becomes 'undefined' · Power +{0}%","수호·기술의 길":"Path of Guardian & Skill","undefined번 스킬이 'undefined'으로 바뀜 · 대기 -{0}% · 위력 +{1}%":"Skill #undefined becomes 'undefined' · Cooldown -{0}% · Power +{1}%","도깨비 씨름판":"Dokkaebi Wrestling Ring","모닥불 가에서 외뿔 도깨비가 씨름 상대를 찾고 있다. \"이기면 내 금은보화를 주지! 지면… 네 기운을 좀 얻어 가겠다!\"":"By the campfire, a one-horned dokkaebi is looking for a wrestling opponent. \"Win, and I'll give you my gold and silver! Lose... and I'll take a bit of your energy!\"","씨름 한판!":"Wrestle!","{0}% 엽전 +{1}·강화 하나 / {2}% 체력 -{3}%":"{0}% coins +{1} · one blessing / {2}% HP -{3}%","메밀묵을 바친다":"Offer Buckwheat Jelly","엽전 -{0} → 강화 하나":"Coins -{0} → one blessing","조용히 지나간다":"Slip Past Quietly","아무 일도 없음":"Nothing happens","구미호의 여우 구슬":"The Gumiho's Fox Bead","어둠 속에서 고운 여인이 푸른 구슬을 내민다. \"이 구슬을 머금으면 힘이 솟을 거예요… 대신 조금, 아주 조금만 생기를 주세요.\"":"From the darkness, a lovely woman holds out a blue bead. \"Hold this bead in your mouth and strength will surge... In return, give me a little, just a little of your life.\"","구슬을 받는다":"Take the Bead","이번 판 공격력 +{0}%, 최대 체력 -{1}%":"This run: ATK +{0}%, Max HP -{1}%","부적을 꺼내 쫓는다":"Drive Her Off with a Talisman","장승의 물음":"The Jangseung's Question","천하대장군과 지하여장군이 길을 막고 묻는다. \"우리 땅의 이야기를 아는 자만 지나가라.\"":"The General of Heaven and the General of the Underworld block the road and ask, \"Only one who knows the tales of our land may pass.\"","마을 어귀에 서서 마을을 지킨다는 나무·돌 기둥은?":"What wooden or stone post stands at a village entrance to guard it?","석등":"Stone lantern","장승":"Jangseung","굴뚝":"Chimney","삼신할미의 실타래":"Samsin Halmi's Thread","희미한 등불 아래 할머니가 실을 감고 있다. \"먼 길 가는구나. 무엇이 필요하냐?\"":"Beneath a dim lantern, an old grandmother winds thread. \"You travel a long road, child. What do you need?\"","기운을 북돋아 주세요":"Lift My Spirits","강화 하나 고르기":"Choose one blessing","상처를 돌봐 주세요":"Tend My Wounds","체력 전부 회복 + 보호막 {0}%":"Fully restore HP + {0}% shield","저승사자의 장부":"The Reaper's Ledger","검은 갓을 쓴 저승사자가 장부를 넘긴다. \"네 이름이 아직 여기 없구나. 원한다면 한 줄 지워 주지… 값은 받겠다.\"":"A jeoseung saja in a black gat turns the pages of his ledger. \"Your name is not written here yet. If you wish, I can strike a line for you... but I'll take a price.\"","이름을 지워 달라":"Strike My Name","이번 판 쓰러져도 한 번 다시 일어남, 최대 체력 -{0}%":"This run: rise once after falling, Max HP -{0}%","필요 없다":"No Need","엽전 +{0} (저승사자가 길 값을 놓고 감)":"Coins +{0} (the reaper leaves a toll behind)","떠도는 보부상":"Wandering Peddler","등짐을 진 보부상이 쉬어 가는 중이다. \"요괴 잡는 데 쓸 만한 물건이 있소. 싸게 드리리다.\"":"A peddler with a pack on his back is resting. \"I've got goods fit for hunting yokai. I'll give you a fair price.\"","물건을 산다":"Buy Goods","엽전 -{0} → 액티브 기술 하나":"Coins -{0} → one active item","약초를 산다":"Buy Herbs","엽전 -{0} → 약초 {1}개":"Coins -{0} → {1} herbs","길만 묻는다":"Just Ask the Way","혼불 +{0}":"Soulfire +{0}","정화수 한 그릇":"Bowl of Pure Water","장독대 위에 정화수가 놓여 있다. 누군가 소원을 빌다 떠난 자리다.":"A bowl of pure water sits atop the jar stand. Someone made a wish here and left.","엽전 +{0}":"Coins +{0}","요괴를 물리칠 힘을 주소서":"Grant Me Strength Against Yokai","이번 판 치명타 +{0}%":"This run: critical hit +{0}%","들썩이는 궤짝":"Rattling Chest","자물쇠 달린 궤짝이 저 혼자 들썩인다. 안에서 무언가 긁는 소리가 난다…":"A locked chest rattles on its own. Something is scratching from inside...","열어 본다":"Open It","보물 또는 요괴! (요괴면 쓰러뜨린 뒤 큰 보상)":"Relic or yokai! (If a yokai, great reward once defeated)","부적을 붙여 봉인한다":"Seal with a Talisman","달빛 우물":"Moonlit Well","우물 속에 달이 두 개 떠 있다. 하나는 하늘의 달, 하나는… 우물 바닥에서 손짓하는 무언가.":"Two moons float in the well. One is the moon in the sky; the other... something beckoning from the bottom of the well.","두레박을 내린다":"Lower the Bucket","{0}% 체력 전부 회복 / {1}% 물귀신이 잡아당겨 체력 -{2}%":"{0}% fully restore HP / {1}% a water ghost drags you down, HP -{2}%","동전을 던져 소원을 빈다":"Toss a Coin and Wish","엽전 -{0} → 이번 판 행운(치명타 +{1}%)":"Coins -{0} → luck this run (critical hit +{1}%)","뚜껑을 덮는다":"Cover the Well","해태의 시험":"The Haetae's Trial","불을 먹는다는 해태가 앞을 막는다. \"정직한 자에게는 복을, 거짓된 자에게는 벌을.\"":"The haetae, said to devour fire, blocks the way. \"Fortune for the honest, punishment for the false.\"","가진 엽전을 모두 내보인다":"Show all your coins","엽전이 {0} 이상이면 두 배로(최대 +{1}), 아니면 강화 하나":"{0}+ coins: doubled (max +{1}); otherwise, one blessing","조금 숨긴다":"Hide a few","{0}% 엽전 +{1} / {2}% 엽전 절반 잃음":"{0}% +{1} coins / {2}% lose half your coins","꺼지지 않는 화로":"The Unquenched Brazier","대장간 귀신이 버리고 간 화로에 아직 불씨가 살아 있다. 무기를 달구면 더 날카로워질 것 같다.":"An ember still lives in the brazier the forge ghost left behind. Heat your weapon in it, and it may grow sharper.","무기를 달군다":"Heat your weapon","체력 -{0}% → 이번 판 공격력 +{1}%":"HP -{0}% → ATK +{1}% this run","손을 녹인다":"Warm your hands","까치의 보은":"The Magpie's Gratitude","날개를 다친 까치가 퍼덕이고 있다. 옛이야기 속 까치는 은혜를 꼭 갚는다고 했다.":"A magpie with an injured wing flutters on the ground. In the old tales, a magpie always repays a kindness.","약초로 날개를 감싸 준다":"Wrap its wing with herbs","갈 길이 바쁘다":"Hurry on your way","도깨비 윷판":"Dokkaebi Yut Game","도깨비들이 윷을 던지며 내기를 하고 있다. \"한 판 끼어 볼 텐가? 걸고 싶은 만큼 걸어!\"":"The dokkaebi are casting yut sticks and placing bets. \"Care to join a round? Wager as much as you dare!\"","엽전 {0}을 건다":"Wager {0} coins","윷({0}칸)·모({1}칸)면 엽전 +{2}, 도·개·걸이면 잃음":"Yut ({0} spaces) or Mo ({1} spaces): +{2} coins; Do, Gae, or Geol: lose your wager","구경만 한다":"Just watch","굿판의 무당":"The Shaman's Ritual","어둠 속에서 굿판이 벌어지고 있다. 무당이 북을 치며 묻는다. \"무슨 액을 막아 줄꼬?\"":"A ritual is underway in the darkness. The shaman beats her drum and asks, \"What misfortune shall I ward off?\"","몸의 액을 막아 주오":"Ward off harm to my body","이번 판 받는 피해 -{0}%":"Damage taken -{0}% this run","재물의 액을 막아 주오":"Ward off loss of fortune","이번 판 엽전 획득 +{0}%":"Coin gain +{0}% this run","앞길의 액을 막아 주오":"Ward off trouble ahead","이번 판 이동 속도 +{0}%":"Move speed +{0}% this run","장 보스 · 근거리 · 그림자 속성":"Chapter Boss · Melee · Shadow","그림자 우두머리":"Shadow Chieftain","연격":"Combo","무적":"Invincible","좋아!":"Nice!","거침없이":"Unstoppable","쓰러졌습니다":"You have fallen","주모 홍매":"Innkeeper Hongmae","이야기 값 · 혼불 +{0}":"Story fee · Soulfire +{0}","설아 숙련":"Seola Mastery","+{0} 경험 · 다음까지 {1}":"+{0} EXP · {1} to next","피해 기록":"Damage Log","초당 {0}":"{0}/sec","다음엔":"Next time","구르기(Space)는 잠깐 무적이에요. 붉은 영역이 사라지기 직전에 굴러 보세요.":"Dodge roll (Space) grants brief invincibility. Try rolling just before the red zone vanishes.","{0}장 {1}":"Chapter {0} {1}","도달":"Reached","처치":"Defeated","최대 연격":"Max Combo","레벨":"Level","코인 보상":"Jade Reward","🔥 혼불":"🔥 Soulfire","{0}장 도달":"Reached Chapter {0}","다음 목표":"Next Goal","혼불 제단 · 엽전 주머니 {0}단계":"Soulfire Altar · Coin Pouch Tier {0}","임무 · 방 {0}개 정리":"Mission · Clear {0} rooms","🎯 받을 수 있는 임무 보상이 있어요!":"🎯 Mission rewards are ready to claim!","다시 도전":"Try Again","처음 화면":"Main Menu","📸 기록 카드":"📸 Record Card","기록 카드":"Record Card","혼불":"Soulfire","받을 수 있는 임무 보상이 있어요!":"Mission rewards are ready to claim!","어서":"Hurry","어서 와":"Come on in","어서 와요,":"Welcome,","어서 와요, 토":"Welcome, hun","어서 와요, 토벌꾼":"Welcome, hunter","어서 와요, 토벌꾼 양":"Welcome, hunter, si","어서 와요, 토벌꾼 양반.":"Welcome, hunter.","어서 와요, 토벌꾼 양반. 미":"Welcome, hunter. The lab","어서 와요, 토벌꾼 양반. 미궁에":"Welcome, hunter. Into the labyrinth","어서 와요, 토벌꾼 양반. 미궁에 처":"Welcome, hunter. Into the labyrinth for the fir","어서 와요, 토벌꾼 양반. 미궁에 처음":"Welcome, hunter. Into the labyrinth for the first time","어서 와요, 토벌꾼 양반. 미궁에 처음 들어":"Welcome, hunter. You went into the labyrinth for the first time","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다":"Welcome, hunter. You went into the labyrinth for the first time and","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나":"Welcome, hunter. You went into the labyrinth for the first time and came","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온":"Welcome, hunter. You went into the labyrinth for the first time and came out","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네.":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth.","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. If you fa","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's o","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 —":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay —","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit, as Soulfire","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불이":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit, as Soulfire","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불이 되어":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit becomes Soulfire","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불이 되어 남":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit becomes Soulfire and rem","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불이 되어 남으니":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit becomes Soulfire and remains, so","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불이 되어 남으니까,":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit becomes Soulfire and remains, so,","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불이 되어 남으니까, 제":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit becomes Soulfire and remains, so the al","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불이 되어 남으니까, 제단에":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit becomes Soulfire and remains, so at the altar","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불이 되어 남으니까, 제단에 바":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit becomes Soulfire and remains, so at the altar off","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불이 되어 남으니까, 제단에 바치고":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit becomes Soulfire and remains, so offer it at the altar and","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불이 되어 남으니까, 제단에 바치고 다":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit becomes Soulfire and remains, so offer it at the altar and go","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불이 되어 남으니까, 제단에 바치고 다시":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit becomes Soulfire and remains, so offer it at the altar and then, again","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불이 되어 남으니까, 제단에 바치고 다시 내려":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit becomes Soulfire and remains, so offer it at the altar and head back dow","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불이 되어 남으니까, 제단에 바치고 다시 내려가":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit becomes Soulfire and remains, so offer it at the altar and head back down","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불이 되어 남으니까, 제단에 바치고 다시 내려가 봐요":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit becomes Soulfire and remains, so offer it at the altar and head back down, go on","어서 와요, 토벌꾼 양반. 미궁에 처음 들어갔다 나온 얼굴이네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불이 되어 남으니까, 제단에 바치고 다시 내려가 봐요.":"Welcome, hunter. You have the face of one fresh from their first trip into the labyrinth. Even if you fall, it's okay — a yokai's spirit becomes Soulfire and remains, so offer it at the altar and head back down.","오류: Script error.  · v{0}":"Error: Script error.  · v{0}","바람 신발":"Wind Shoes","신고 달리면 한양 천 리도 하룻밤이라 하더라.":"They say that in these shoes, even the thousand li to Hanyang is a single night's run.","가벼운 손":"Nimble Hands","기본 공격 속도 +{0}%":"Basic attack speed +{0}%","소매 속에서 손이 먼저 나간다더니 눈 깜짝할 새였지.":"They say the hand leaps from the sleeve before you know it—quick as a blink.","매의 눈":"Hawk Eye","백 걸음 밖 반딧불도 놓치지 않는 매의 눈이라 하지.":"A hawk's eye, they say, that misses not even a firefly a hundred paces away.","부적 다발":"Talisman Bundle","무당이 붉은 먹으로 쓴 부적 한 다발이면 주문이 절로 돈다.":"With a bundle of talismans inked in red by a shaman, the spells cast themselves.","돌 피부":"Stone Skin","돌장승 곁에서 자란 아이는 살갗이 돌 같다지.":"A child raised beside a stone totem pole, they say, grows skin hard as stone.","복주머니":"Lucky Pouch","복주머니 끈을 맨 날엔 엽전이 비 오듯 쏟아졌다더라.":"The day the lucky pouch was tied, they say, brass coins poured down like rain.","급소 찌르기":"Vital Strike","급소를 한 번 찔린 귀신은 다시 일어난 적이 없다지.":"A ghost struck once in its weak spot, they say, has never risen again.","준 피해의 {0}%만큼 체력을 빨아들임":"Drains HP equal to {0}% of damage dealt","피로 맺은 맹세는 어긴 자의 목숨을 가져간다 하지.":"An oath sealed in blood, they say, claims the life of whoever breaks it.","가시 갑옷":"Thorn Armor","맞으면 때린 자에게 내 공격력의 {0}%를 되돌려줌":"When hit, reflect {0}% of your attack damage to the attacker","가시나무 숲에서 갑옷을 지은 대장장이의 손이 성할 날 없었지.":"The smith who forged armor in the thornwood never had a day of unscarred hands.","갈래 기운":"Forked Energy","기본 공격이 한 발 더 나감. 단, 둘 다 같은 적에 맞으면 추가 한 발은 피해가 {0}%로 줄어듦":"Basic attack fires one extra shot, but it deals only {0}% damage if both hit the same enemy","화살 +{0} (원거리 기본 공격)":"Arrows +{0} (ranged basic attack)","한 줄기 기운이 갈래갈래 흩어져 날아간다 하지.":"They say a single strand of energy splits and scatters in flight.","넓은 베기":"Wide Slash","공격·폭발 범위 +{0}%":"Attack and explosion area +{0}%","근접 공격 범위 +{0}%, 폭발 범위 +{1}%":"Melee range +{0}%, blast radius +{1}%","한 번 휘두르면 풀밭이 눕고 귀신도 물러선다지.":"One sweep lays the grass flat, and even ghosts step back.","불씨 깃든 칼":"Ember Blade","기본 공격에 맞은 적이 불탐. {0}초 동안 공격력의 {1}% 피해":"Basic attacks set enemies on fire for {1}% of Attack over {0}s","도깨비불을 칼날에 앉히면 닿는 것마다 타들어 간다지.":"Set a dokkaebi fire upon the blade, and all it touches smolders away.","서릿발 칼":"Frostbite Blade","기본 공격이 적을 {0}초 동안 느리게 만듦":"Basic attacks slow enemies for {0}s","삼동 서릿발을 먹인 칼은 닿기만 해도 몸이 얼어붙는다.":"A blade fed on the frost of midwinter freezes the body at a mere touch.","방에 들어갈 때마다 체력 {0}%만큼 보호막":"Gain a shield equal to {0}% of HP on entering a room","문턱을 넘을 때마다 호신 부적이 은은히 빛났다.":"Each time one crossed a threshold, the protective talisman glowed softly.","참선 삼 년에 문득 한 소식을 얻으니 천지가 환하더라.":"After three years of meditation, sudden enlightenment came, and heaven and earth grew bright.","꼬리 문 벼락":"Trailing Thunderbolt","치명타가 터지면 번개가 {0}명에게 튐 ({1}%)":"On a critical hit, lightning jumps to {0} enemies ({1}%)","벼락이 한 놈을 치면 곁의 놈에게 꼬리를 문다지.":"When thunder strikes one foe, it bites on to the next at its side.","송장 불벼락":"Corpse Firestorm","적이 죽으면 주변에 {0}% 폭발":"Slain enemies explode for {0}% damage nearby","한 맺힌 원귀가 스러질 때 송장이 터져 불벼락이 쳤다.":"When a vengeful ghost fell, the corpse burst and fire thundered down.","깨질 옥검":"Brittle Jade Sword","공격력 +{0}%, 받는 피해 +{1}%":"Attack +{0}%, damage taken +{1}%","옥으로 빚은 칼은 천하를 가르나 한 번 부딪히면 깨진다지.":"A jade blade can cleave the world, yet one clash shatters it.","저승사자 낫":"Reaper's Scythe","체력 {0}% 이하 적을 맞힐 때마다 {1}% 확률로 즉시 처치 (보스 제외)":"{1}% chance to instantly slay enemies at {0}% HP or below (not bosses)","저승사자가 낫을 들면 명이 다한 자는 이름이 지워진다지.":"When the jeoseung saja raises his scythe, the names of the doomed are wiped away.","산울림":"Mountain Echo","스킬을 쓸 때 {0}% 확률로 대기 초기화":"{0}% chance to reset cooldown when using a skill","빈 골짜기에서 외친 주문이 산울림 되어 되돌아오더라.":"A spell shouted into an empty valley came back as a mountain echo.","검귀의 눈":"Sword Ghost's Eye","[조합] 매의 눈+급소 찌르기 → 치명타 +{0}%, 치명타 피해 +{1}%":"[Synergy] Hawk Eye + Vital Strike → Crit chance +{0}%, crit damage +{1}%","칼 쓰는 귀신은 눈빛만으로도 약점을 꿰뚫는다 하지.":"They say a sword-wielding ghost pierces any weakness with a glance alone.","가시 철벽":"Thorn Bulwark","[조합] 가시 갑옷+돌 피부 → 받는 피해 -{0}%, 반사 +{1}%":"[Synergy] Thorn Armor + Stone Skin → Damage taken -{0}%, reflect +{1}%","가시 돋친 성벽 앞에선 호랑이도 꼬리를 말았다지.":"Before a thorn-studded wall, even the tiger tucked its tail.","피바람":"Blood Wind","[조합] 피의 맹세+가벼운 손 → 피해 흡수 +{0}%, 공격 속도 +{1}%":"[Synergy] Blood Oath + Nimble Hands → Lifesteal +{0}%, attack speed +{1}%","피비린 바람이 한바탕 불면 칼춤이 멎을 줄 몰랐다지.":"Once the blood-reeking wind began to blow, the sword dance would not stop.","불꽃 회오리":"Flame Whirlwind","[조합] 불씨 깃든 칼+넓은 베기 → 공격력 +{0}%, 범위 +{1}%":"[Synergy] Ember Blade + Wide Slash → Attack +{0}%, range +{1}%","불길이 칼끝을 타고 돌며 온 들판을 붉게 휩쓸었다지.":"Flames coiled along the blade's tip and swept the whole field red.","도사의 경지":"Taoist Sage's Realm","부적과 산울림을 다스리는 도사는 시간마저 접는다지.":"The Taoist sage who commands talismans and echoes folds even time itself.","봉황 깃털":"Phoenix Feather","한 번 쓰러져도 체력 {0}%로 일어남":"Revive with {0}% HP after falling once","잿더미 속에서도 다시 날아오른 봉황의 깃털이라지.":"They say it is a feather of the phoenix that rose again from the ashes.","서리 사슬":"Frost Chain","적 {0}명에게 튀며 각 {1}%":"Bounces to {0} enemies, {1}% each","북녘 원귀가 끌고 다녔다는 얼음 사슬은 한 번 울면 사방이 언다지.":"The ice chain dragged by a northern vengeful ghost freezes all around when it rings but once.","벽력 결계":"Thunderclap Ward","내 자리에 결계를 펼침 (안에서 받는 피해 -{0}%, 적에게 초당 {1}%)":"Deploy a ward at your spot (damage taken inside -{0}%, deals {1}% per second to enemies)","뇌공이 부적 둘레에 벼락을 둘러 사악한 것을 막았다지.":"The Lord of Thunder ringed the talisman with lightning to ward off evil.","질풍 돌격":"Gale Charge","돌진 {0}% + 끝에 {1}% 폭발 · 밀쳐냄":"Dash {0}% + {1}% blast at the end · knockback","산바람을 타고 내달리면 고갯길도 한달음이라 하였다.":"Ride the mountain wind, and even a steep pass is crossed in a single breath.","독안개":"Poison Mist","가리킨 곳에 {0}초간 독안개 (초당 {1}%)":"Poison mist at target for {0}s ({1}% per sec)","독버섯 숲에서 피어오른 안개는 닿는 이마다 시들게 했다지.":"They say the mist rising from the poison-mushroom forest withered all it touched.","독무 질주":"Toxic Dash","돌진 {0}% + 끝에 {1}% 폭발 · 중독":"Dash {0}% + {1}% blast at the end · Poison","독사 요괴가 지나간 자리엔 풀도 눕고 냄새만 남았다지.":"They say where the viper yokai passed, the grass lay flat and only the stench remained.","불바다":"Sea of Fire","가리킨 곳에 {0}초간 불바다 (초당 {1}%)":"Sea of fire at target for {0}s ({1}% per sec)","도깨비불이 번져 한밤 들판이 온통 붉게 타올랐다지.":"They say dokkaebi fire spread until the midnight fields blazed red.","바람 가르기":"Wind Slash","일직선으로 쏘는 바람줄기 {0}%":"Straight wind stream {0}%","대숲을 가르던 매서운 바람이 한 줄기 칼날이 되었다지.":"They say the biting wind that split the bamboo grove became a single blade.","흡혼 구슬":"Soul-Drain Orb","구슬 {0}발 각 {1}% · 피를 빨아 회복":"{0} orbs, {1}% each · Lifesteal","굶주린 혼이 뭉친 검은 구슬은 맞은 이의 기운을 빨아 먹는다지.":"They say the black orbs, formed of starving souls, suck the energy from whoever they strike.","돌개바람":"Whirlwind","가리킨 곳에 {0}초간 돌개바람 (초당 {1}%)":"Whirlwind at target for {0}s ({1}% per sec)","고개 너머 돌개바람이 한자리에 눌러앉아 떠나지 않았다지.":"They say a whirlwind beyond the pass settled in one spot and never left.","홍염 작렬":"Crimson Blaze","주변 {0}% 폭발 · 불태움":"{0}% blast around you · Burn","성난 불의 요괴가 숨을 몰아 내쉬면 사방이 화르르 탔다지.":"They say when the enraged fire yokai exhaled, everything around went up in flames.","독룡 줄기":"Venom Dragon Beam","일직선으로 쏘는 독기 줄기 {0}%":"Straight venom stream {0}%","독룡이 내뱉은 숨결이 한 줄기로 뻗어 숲을 시들게 했다지.":"They say the venom dragon's breath shot out in one stream and withered the forest.","설한 결계":"Frostbound Ward","겨울 산신이 눈서리로 둘러친 울타리엔 잡귀도 못 든다지.":"They say not even lesser spirits can enter the fence of snow and frost the winter mountain god raised.","서리 가호":"Frost Blessing","{0}초간 공격력 +{1}%·공격 속도 +{2}%, 체력 {3}% 회복":"{0}s: ATK +{1}%, attack speed +{2}%, restore {3}% HP","눈 내린 서낭당 앞에서 빌면 서릿발 같은 기운이 깃든다지.":"They say praying before a snow-covered Seonang Shrine fills you with frost-sharp energy.","풍륜 부적":"Wind Wheel Talisman","{0}초 동안 {1}개가 몸을 돌며 각 {2}%":"For {0}s, {1} orbit you, {2}% each","무당이 날린 부적이 바람을 타고 몸을 맴돌았다지.":"They say the talismans the shaman cast rode the wind and circled around her.","날벼락":"Thunderbolt","주변 {0}% 폭발 · 짧은 기절":"{0}% blast around you · Short stun","하늘이 노하여 내리친 날벼락에 마을 느티나무가 쪼개졌다지.":"They say a thunderbolt struck down by the angry heavens split the village zelkova tree.","서릿발":"Frost Spike","일직선으로 쏘는 서리 줄기 {0}%":"Straight frost stream {0}%","한겨울 처마 끝 서릿발이 곧게 뻗어 적을 꿰뚫었다지.":"They say a midwinter frost spike from the eaves shot straight out and pierced the foe.","뇌신 가호":"Thunder God's Blessing","뇌신께 정화수를 올리면 번갯불 같은 기운이 깃든다 하였다.":"It was said that offering clear water to the Thunder God fills you with lightning-like energy.","뇌공 구슬":"Thunder Orb","뇌공이 구슬을 굴리자 번갯불이 주위를 빙글 맴돌았다지.":"They say when the Thunder Lord rolled his orbs, lightning swirled round and round.","서리 달음":"Frost Dash","돌진 {0}% + 끝에 {1}% 폭발 · 느려짐":"Dash {0}% + {1}% blast at the end · Slow","서릿발 밟고 달리면 지나온 길이 하얗게 얼어붙지.":"Run across the frost, and the path behind you freezes white.","독기 가호":"Venom Blessing","{0}초 공격력 +{1}%·공격 속도 +{2}%, 체력 {3}% 회복":"{0}s: ATK +{1}%, attack speed +{2}%, restore {3}% HP","독초 달인 물로 부적을 적시면 몸에 독기가 돈다지.":"They say soaking a talisman in water boiled with poison herbs sends venom coursing through your body.","산이 노하면 돌덩이가 비처럼 쏟아진다는 말이 있다.":"There's a saying that when the mountain is angered, boulders pour down like rain.","용천수":"Dragon Spring","곧게 뿜는 물줄기 {0}%":"Straight water jet {0}%","용의 입에서 뿜은 물줄기가 바위도 꿰뚫었다고들 한다.":"They say the water jet spewed from the dragon's mouth pierced even solid rock.","벼락 서린 터":"Lightning Ground","가리킨 곳에 {0}초간 벼락이 내린다 (초당 {1}%)":"Lightning strikes target for {0}s ({1}% per sec)","벼락 맞은 대추나무 아래엔 잡귀가 얼씬도 못 했다.":"Beneath a jujube tree struck by lightning, not even a lesser spirit dared to show itself.","지신 구슬":"Earth Spirit Orb","구슬 {0}발이 각각 {1}% 피해를 주고 기절시킴":"{0} orbs deal {1}% damage each and stun","지신이 노하면 흙덩이가 솟구쳐 적을 쓰러뜨린다지.":"They say when the earth spirit is angered, clods of earth surge up and fell the foe.","불똥 사슬":"Ember Chain","도깨비불이 이 놈 저 놈 옮겨 붙으며 사슬처럼 이어졌다.":"Dokkaebi fire leapt from one foe to the next, linking them like a chain.","흑암 늪":"Blackshade Mire","가리킨 곳에 {0}초간 어둠이 깔림 (초당 {1}%)":"Darkness settles on the target area for {0}s ({1}% per sec)","달 없는 밤 늪가에 고인 어둠은 발을 붙들고 놓지 않는다지.":"They say the darkness pooled by the marsh on a moonless night seizes your feet and never lets go.","바람 소나기":"Wind Shower","가리킨 곳 둘레에 {0}번 내리꽂혀 각 {1}%":"Strikes around the target area {0} times, {1}% each","산마루 회오리가 한바탕 몰아치며 소나기처럼 내리쳤다.":"A whirlwind from the mountain ridge swept in and lashed down like a sudden shower.","먹물비":"Inkrain","먹구름 아래 검은 빗방울이 지붕을 두드리면 화를 입는다지.":"They say that when black raindrops beat upon the roof beneath dark clouds, misfortune follows.","벼린 물맴이":"Honed Whirligig","{0}초 동안 {1}개가 돌며 각 {2}%":"{1} orbit for {0}s, {2}% each","개울물 구슬 네 개가 도르르 돌며 사악한 기운을 씻었다.":"Four beads of brook water spun round and washed away the wicked energy.","저승 사슬":"Underworld Chains","저승사자의 허리춤에서 풀려난 사슬은 이름을 부르며 따른다지.":"They say chains loosed from a jeoseung saja's waist follow you, calling out your name.","별똥비":"Meteor Shower","가리킨 곳 둘레에 {0}번 내리꽂혀 각 {1}%, 체력 {2}% 회복":"Strikes around the target area {0} times, {1}% each, restores {2}% HP","그믐밤 하늘이 갈라지며 별똥이 비처럼 쏟아졌다더라.":"On a moonless night the sky split open, and shooting stars poured down like rain, so it is told.","혼불 가호":"Soulfire Grace","혼불을 입에 머금고 빌면 넋이 한결 가벼워진다지.":"They say that if you hold a soulfire in your mouth and pray, your spirit grows much lighter.","그림자 달음":"Shadow Dash","돌진 {0}% + 끝에 {1}% 폭발 · 흡혈":"Dash {0}% + {1}% blast at the end · Lifesteal","그림자는 주인보다 먼저 달려가 적의 목덜미를 문다.":"A shadow runs ahead of its master and bites the foe at the nape of the neck.","독기 사슬":"Venom Chain","독 묻은 침이 이 놈 저 놈 옮겨 가며 퍼져 나갔다.":"The venom-laced spit leapt from one wretch to the next and spread.","물보라":"Spray","주변 {0}% 폭발 · 느려짐·밀쳐냄":"{0}% blast around you · Slow · Knockback","용왕의 노여움이 물기둥으로 솟아 뭍것들을 밀어냈다 한다.":"The Dragon King's wrath is said to have risen as pillars of water and shoved back the creatures of the land.","달빛 서린 터":"Moonlit Ground","가리킨 곳에 {0}초간 달빛이 고인다 (초당 {1}%), 체력 {2}% 회복":"Moonlight pools on the target area for {0}s ({1}% per sec), restores {2}% HP","보름달이 머문 자리에선 다친 짐승도 상처가 아문다 했지.":"They say that even wounded beasts find their wounds closing where the full moon lingers.","넋화살":"Soul Arrow","구슬 {0}발, 각 {1}% · 받는 피해 +{2}% 표식":"{0} orbs, {1}% each · Mark: +{2}% damage taken","넋을 깎아 만든 화살에 맞으면 저승 문이 열려 보인다지.":"They say that if you are struck by an arrow carved from a soul, you will glimpse the gates of the underworld swing open.","벼린 불화살":"Honed Fire Arrow","탄 {0}발 각 {1}% · 불태움":"{0} shots, {1}% each · Burn","대장간에서 벼린 부적 화살엔 불씨가 깃들어 있었다.":"A spark of fire dwelt within the talisman arrow honed at the forge.","벼린 바람살":"Honed Wind Arrow","탄 {0}발 각 {1}% · 밀쳐냄":"{0} shots, {1}% each · Knockback","바람을 벼려 쏜 살은 맞은 요괴를 멀리 날려 보냈다.":"The arrow, honed from the wind itself, sent any yokai it struck flying far away.","벼린 독침":"Honed Poison Needle","탄 {0}발 각 {1}% · 중독":"{0} shots, {1}% each · Poison","독을 먹여 벼린 침 한 방에 요괴도 스르르 시들었다.":"One jab of the poison-fed needle, and even a yokai withered away.","벼린 불결계":"Honed Fire Ward","내 자리에 결계 (안에서 피해 -{0}%, 적 초당 {1}%)":"Ward at your position (-{0}% damage taken inside, enemies take {1}% per sec)","불씨를 빙 둘러 놓으니 잡귀는 다가서지도 못했다.":"With embers laid in a ring around, not even the lesser spirits could draw near.","야음 결계":"Nightfall Ward","해 진 뒤 무당이 먹물로 금을 그으면 밤이 담이 된다지.":"They say that when a shaman draws a line in ink after sunset, the night itself becomes a wall.","넋 잇는 사슬":"Soul-Linking Chain","죽은 넋과 넋을 엮은 사슬이 산 자를 하나씩 휘감는다":"A chain woven from the souls of the dead coils around the living, one by one","벼린 벼락살":"Honed Thunder Arrow","탄 {0}발 각 {1}% · 짧은 기절":"{0} shots, {1}% each · Short stun","벼락 맞은 쇠로 만든 살은 맞으면 한동안 넋을 잃는다지.":"They say that anyone struck by an arrow made of lightning-struck iron loses their senses for a while.","먹구슬":"Ink Orb","먹빛 어둠이 구슬이 되어 저승길 나그네를 따라 돈다지.":"They say the ink-black darkness becomes an orb and circles the traveler on the road to the underworld.","해돋이":"Sunrise","주변 {0}% 폭발, 체력 {1}% 회복":"{0}% blast around you, restores {1}% HP","해돋이 때 절간 종소리와 함께 퍼진 빛이 어둠을 몰아냈다지.":"They say the light that spread with the temple bell at sunrise drove the darkness away.","벼린 바람굿":"Honed Wind Rite","바람굿 한 판에 풍신이 내려와 몸이 새털처럼 가벼웠다.":"At one round of the wind rite the wind god descended, and the body felt light as a feather.","벼린 불줄기":"Honed Flame Stream","곧게 뻗는 불줄기 {0}%":"Straight stream of fire {0}%","벼린 화염이 한 줄로 뻗어 고목도 요괴도 재가 되었다.":"A honed blaze stretched in a single line, and ancient trees and yokai alike turned to ash.","칼바람":"Blade Wind","주변 {0}% 폭발 · 밀쳐냄":"{0}% nearby blast · Knockback","고갯마루 칼바람이 한꺼번에 터지면 갓도 날아간다지.":"They say when the blade winds of the mountain pass burst all at once, even your gat is blown away.","먹빛 가호":"Ink Ward","먹빛 두루마기 걸친 무당이 어둠의 가호를 빌었다.":"A shaman in an ink-black durumagi prayed for the protection of darkness.","도깨비불":"Dokkaebi Fire","도깨비불 네 덩이가 주인 곁을 맴돌며 밤길을 지켰다지.":"Four dokkaebi fires circled their master, guarding the night road, so they say.","서광 질주":"Dawn Dash","돌진 {0}% + 끝에 {1}% 폭발, 체력 {2}% 회복":"Dash {0}% + {1}% blast at the end, restore {2}% HP","새벽 빛줄기를 타고 달리면 상처마저 아문다고 전한다.":"It is told that if you ride the beam of dawn light, even your wounds will heal.","서리살":"Frost Arrow","서리 구슬 {0}발, 각 {1}% · 느려짐":"{0} frost orbs, {1}% each · Slow","삼동 설한풍을 화살촉에 얼려 쏘았다는 사냥꾼의 이야기다.":"The tale of a hunter who froze the bitter midwinter wind onto his arrowheads and let fly.","먹물 터짐":"Ink Burst","주변 {0}% 폭발 · 흡혈":"{0}% nearby blast · Lifesteal","먹물 항아리가 깨지자 어둠이 사방으로 터져 나갔다.":"When the ink jar shattered, darkness burst out in every direction.","서광 구슬":"Dawn Orb","구슬 {0}발 각 {1}%, 체력 {2}% 회복":"{0} orbs, {1}% each, restore {2}% HP","새벽 절집 등불에서 떨어진 빛 한 알이 어둠을 꿰뚫었다지.":"A single grain of light fallen from a temple lantern at dawn pierced the darkness, they say.","독침비":"Poison Needle Rain","독초 달인 물이 먹구름에 섞여 내렸다는 흉흉한 소문이다.":"An ominous rumor says water brewed from poison herbs mixed with the dark clouds and rained down.","서리꽃":"Frost Bloom","주변 {0}% 폭발 · 느려짐":"{0}% nearby blast · Slow","한지 창에 피던 서리꽃이 한순간에 사방으로 터져 번졌다.":"Frost flowers blooming on the hanji window burst and spread in every direction in an instant.","혼불비":"Soulfire Rain","스러진 혼불이 비처럼 쏟아져 원한을 갚으러 내려온다지.":"Fallen soulfires pour down like rain, come to repay their grudges, they say.","불의 가호":"Flame Ward","{0}초 동안 공격력 +{1}%·공격 속도 +{2}%, 체력 {3}% 회복":"For {0}s: ATK +{1}% · Attack Speed +{2}%, restore {3}% HP","무당이 불꽃 앞에 빌면 몸에 뜨거운 기운이 깃든다지.":"When a shaman prays before the flames, a burning energy settles into the body.","지신의 결계":"Earth Spirit Barrier","내 자리에 결계 (안에서 받는 피해 -{0}%, 적 초당 {1}%)":"Barrier at your spot (damage taken inside -{0}%, enemies take {1}% per second)","지신이 발을 구르면 땅이 일어나 나그네를 감싼다지":"When the earth spirit stamps its foot, the ground rises to cradle the wanderer.","달빛 줄기":"Moonbeam","곧게 뻗는 빛줄기 {0}%, 체력 {1}% 회복":"Straight beam {0}%, restore {1}% HP","달빛 한 줄기가 귀신 낀 골짜기를 곧게 갈랐다지.":"A single ray of moonlight split the haunted valley clean through, they say.","독나비떼":"Poison Butterflies","독 묻은 나비 떼가 주인 둘레를 돌며 날개를 떤다지.":"A swarm of venom-dusted butterflies circles their master, wings aquiver, they say.","불수레":"Fire Cart","돌진 {0}% + 끝에 {1}% 폭발 · 불태움":"Dash {0}% + {1}% blast at the end · Burn","불수레가 고갯길을 내달리면 풀 한 포기 남지 않았다지.":"When the fire cart raced down the mountain road, not a blade of grass was left.","서리터":"Frost Ground","가리킨 곳에 {0}초간 서리가 내린 자리를 만든다 (초당 {1}%)":"Creates frosted ground at the target spot for {0}s ({1}% per second)","서리 귀신이 밟고 간 자리엔 풀도 얼어붙어 눈물만 남았다.":"Where the frost ghost trod, even the grass froze, leaving only tears.","넋 울타리":"Spirit Fence","죽은 이의 넋이 울타리 되어 산 사람을 에워싼다지.":"The souls of the dead become a fence and surround the living, they say.","벼락줄기":"Thunderbolt","곧게 뻗는 번개줄기 {0}%":"Straight lightning bolt {0}%","뇌공이 북을 두드리면 하늘에서 한 줄기 불벼락이 꽂힌다.":"When the Thunder Lord beats his drum, a bolt of fiery lightning strikes down from the sky.","뇌공 질주":"Thunder Dash","돌진 {0}% + 끝에 {1}% 폭발 · 짧은 기절":"Dash {0}% + {1}% blast at the end · Brief stun","번개를 타고 달린 장수가 닿는 곳마다 천둥이 울렸다지.":"A general who rode the lightning made thunder roar wherever he touched down, they say.","얼음우박":"Ice Hail","한여름에도 삼십 리 밖까지 우박이 쏟아졌다는 괴이한 해다.":"A strange year, they say, when hail poured down even in midsummer, as far as thirty li around.","독안개진":"Poison Mist Formation","독무가 자욱한 진 안에서는 범도 쉬이 들어서지 못했다지.":"Not even a tiger could easily enter a formation thick with poison mist.","독꽃":"Poison Bloom","주변 {0}% 폭발 · 중독":"{0}% nearby blast · Poison","독버섯 갓이 터지면 퍼진 포자에 숲이 시들어 갔다지.":"When a poison mushroom's cap burst, the spreading spores withered the forest.","바람사슬":"Wind Chain","바람신이 던진 쇠사슬이 이놈 저놈을 줄줄이 꿰었다지.":"They say the chains flung by the Wind God strung one foe after another.","눈꽃 고리":"Snowflake Ring","눈꽃 다섯 송이가 찬바람을 두르고 주인을 맴돈다지.":"Five snowflakes, wrapped in cold wind, are said to circle their master.","풍백의 결계":"Pungbaek's Ward","풍백이 부채질하면 바람 담이 서서 화살도 비껴간다지":"When Pungbaek fans the air, a wall of wind rises and even arrows glance aside.","달빛 사슬":"Moonlight Chain","적 {0}명에게 튀며 각 {1}%, 체력 {2}% 회복":"Bounces to {0} enemies for {1}% each, restoring {2}% HP","달빛이 고리처럼 이어져 어둠 속 요괴를 하나씩 엮었다.":"Moonlight linked like rings and bound the yokai of the dark, one by one.","낙뢰비":"Thunderfall","가리킨 곳 주변에 {0}번 떨어지며 각 {1}%":"Strikes {0} times around the target spot for {1}% each","먹구름이 울면 하늘이 벼락을 쏟아 마을을 쓸었다지":"When the black clouds wailed, the sky poured out lightning and swept the village.","혼불 맴돌이":"Soulfire Orbit","{0}초 동안 혼불 {1}개가 돌며 각 {2}%":"For {0}s, {1} Soulfires orbit you for {2}% each","혼불 네 개가 무당 곁을 맴돌며 밤새 지켰다 하지.":"Four Soulfires circled the shaman and kept watch through the night, they say.","먹빛 줄기":"Ink Streak","곧게 뻗는 먹빛 줄기 {0}%":"A straight streak of ink for {0}%","붓끝에서 먹 한 획 그으니 어둠이 칼날처럼 곧게 뻗었다.":"One stroke of ink from the brush tip, and the darkness stretched straight as a blade.","물귀신 사슬":"Water Ghost Chain","깊은 소의 물귀신은 사슬처럼 발목을 휘감아 끌어당긴다지.":"The water ghost of the deep pool coils round ankles like a chain and drags them down, they say.","땅울음":"Earthcry","주변 {0}% 폭발 · 기절":"Explodes nearby for {0}% · Stun","땅속에 잠자던 지신이 깨어나 발을 구르면 산도 휘청였다지.":"When the earth spirit sleeping underground awoke and stamped its foot, even the mountains swayed.","물귀신 늪":"Water Ghost Mire","가리킨 곳에 {0}초간 물늪이 고임 (초당 {1}%)":"Creates a watery mire at the target spot for {0}s ({1}% per sec)","비 온 뒤 생긴 웅덩이마다 물귀신이 손을 뻗고 기다린다지.":"In every puddle left after the rain, a water ghost waits with outstretched hand.","돌도깨비":"Stone Dokkaebi","바위 도깨비 다섯이 주인을 둘러싸고 덩실덩실 돌았다지.":"Five rock dokkaebi, they say, danced merrily in a ring around their master.","용왕 물구슬":"Dragon King's Water Orb","탄 {0}발 각 {1}% · 느려짐·밀쳐냄":"{0} orbs for {1}% each · Slow · Knockback","용왕이 뱉은 물구슬은 바위도 뚫고 적을 밀어낸다지":"The water orbs spat by the Dragon King pierce even rock and push foes away.","벼린 달결계":"Honed Moon Ward","내 자리에 결계 (안에서 피해 -{0}%, 적 초당 {1}%), 체력 {2}% 회복":"Ward at your spot (damage taken -{0}% inside, enemies take {1}% per sec), restores {2}% HP","달빛으로 친 금줄 안에선 귀신도 힘을 쓰지 못했다지.":"Within the sacred rope woven of moonlight, even ghosts could not use their power.","비수 소나기":"Dagger Downpour","처마 끝 빗방울이 칼날처럼 벼려져 내린다는 소나기 괴담이다.":"A tale of a downpour in which raindrops from the eaves are honed into blades as they fall.","혼불밭":"Soulfire Field","가리킨 곳에 {0}초간 혼불이 서린 자리를 만든다 (초당 {1}%)":"Creates a Soulfire-haunted patch at the target spot for {0}s ({1}% per sec)","혼불이 모여 밭을 이루면 산 것은 발을 디디지 못한다.":"When Soulfires gather into a field, no living thing can set foot there.","급류 돌격":"Torrent Charge","돌진 {0}% + 끝에 {1}% 폭발 · 느려짐·밀쳐냄":"Charge for {0}% + {1}% explosion at the end · Slow · Knockback","장마철 여울물이 불어나듯 거침없이 몰아쳤다고 전한다.":"It is told that it rushed on unchecked, like rapids swelling in the monsoon.","벼린 혼달음":"Honed Soul Dash","돌진 {0}% + 끝에 {1}% 폭발 · 받는 피해 +{2}% 표식":"Charge for {0}% + {1}% explosion at the end · Mark: damage taken +{2}%","벼린 혼불이 적을 스치면 그 이름에 저승 낙인이 찍혔다.":"When a honed Soulfire grazed a foe, the brand of the underworld was seared upon its name.","벼린 달무리":"Honed Moon Halo","{0}초 동안 {1}개가 돌며 각 {2}%, 체력 {3}% 회복":"For {0}s, {1} orbs circle you for {2}% each, restoring {3}% HP","벼린 달무리 네 줄기가 밤새 주인 곁을 돌며 지켰다.":"Four rays of the honed moon halo circled their master and guarded them all night.","용왕의 가호":"Dragon King's Grace","용왕이 내린 물 한 모금에 지친 몸이 다시 일어난다지":"One sip of water granted by the Dragon King, and the weary body rises once more.","혼불 작렬":"Soulfire Burst","주변 {0}% 폭발 · 받는 피해 +{1}% 표식":"Explodes nearby for {0}% · Mark: damage taken +{1}%","터져 나온 혼불이 닿으면 낙인처럼 약한 곳이 드러난다지.":"Where the bursting Soulfire touches, weak spots are revealed like a brand.","산신 사슬":"Mountain Spirit Chain","산신이 땅의 맥을 사슬 삼아 뭇 놈을 줄줄이 엮었다지.":"The Mountain Spirit took the veins of the earth for chains and bound the whole lot in a row.","흙먼지 터":"Dust Ground","가리킨 곳에 {0}초간 흙먼지가 인다 (초당 {1}%)":"Dust rises at the target spot for {0}s ({1}% per sec)","누런 흙먼지가 자욱한 곳엔 발 디딘 요괴가 오래 못 버텼다.":"No yokai that set foot in the thick yellow dust lasted long.","지맥 관통":"Earthvein Pierce","일직선으로 쏘는 땅기운 줄기 {0}%":"A straight beam of earth energy for {0}%","산맥의 뼈대를 타고 솟은 기운이 한 줄로 땅을 갈랐다지.":"Energy rising along the bones of the mountain range split the earth in a single line.","바위치기":"Rock Smash","돌진 {0}% + 끝에 {1}% 폭발 · 기절":"Charge {0}% + {1}% blast at the end · Stun","산신의 바위가 굴러 내려 길 위의 것을 모조리 짓눌렀다지.":"They say the Mountain God's boulder rolled down and crushed everything on the road.","지신 가호":"Earth Spirit's Favor","산신령께 막걸리 올리니 땅이 든든히 받쳐 주었다.":"An offering of makgeolli to the mountain spirit, and the earth held firm beneath their feet.","수막진":"Water Veil Ward","물장막이 둘러서면 날 선 것도 무디어진다고 전해진다.":"It is told that when the water veil rises, even the sharpest blade grows dull.","혼불 줄기":"Soulfire Stream","곧게 뻗는 혼불 줄기 {0}%":"Straight Soulfire stream {0}%","저승길 밝히던 혼불이 한 줄로 모여 적을 꿰뚫었다.":"The Soulfire that lit the road to the underworld gathered into one line and pierced the foe.","가리킨 곳 주변에 {0}번 떨어지며 각 {1}% + 마지막 대폭발 {2}%":"Falls {0} times around the target, {1}% each + final massive explosion {2}%","개벽의 밤, 하늘이 찢겨 불별이 쏟아졌다 전한다":"They say on the night of the world's dawning, the sky tore open and stars of fire poured down.","뇌신의 사슬":"Thunder God's Chain","적 {0}명에게 튀며 각 {1}% + 벼락 {2}번":"Chains to {0} enemies, {1}% each + {2} lightning strikes","뇌신이 사슬을 휘두르니 번개가 줄줄이 적을 꿰었다":"The Thunder God swung his chain, and lightning pierced the foes one after another.","봉황의 가호":"Phoenix's Blessing","{0}초 동안 공격력 +{1}%·공격 속도 +{2}%, 체력 {3}% 회복 + {4}초 무적":"For {0}s: ATK +{1}%, Attack Speed +{2}%, restore {3}% HP + {4}s invincibility","재가 된 봉황이 불꽃으로 되살아나 곁을 지킨다지":"They say the phoenix, turned to ash, was reborn in flame and stands guard at your side.","그림자 탈":"Shadow Mask","순간이동하며 그림자 고리 {0}번 (각 {1}%) → 그림자 분신 {2}명 {3}초 → {4}초 무적":"Teleport with {0} shadow rings ({1}% each) → {2} shadow clones for {3}s → {4}s invincibility","그림자 우두머리가 벗어 둔 가면엔 아직 어둠이 살아 있다지":"They say the mask shed by the shadow chieftain still holds living darkness.","화귀의 사슬":"Fire Ghost's Chain","불꽃 돌진 {0}연속 (각 {1}%) → {2}초 동안 몸에 불길 (초당 {3}%) + 공격력 +{4}%":"{0} flame charges in a row ({1}% each) → body ablaze for {2}s ({3}% per sec) + ATK +{4}%","불꽃 귀신이 끌던 사슬엔 꺼지지 않는 원한이 타오른다":"An unquenchable grudge still burns in the chain the fire ghost dragged.","서리장군 창":"Frost General's Spear","십자 얼음창 {0}방향 (각 {1}%) → 방 넓게 {2}초 얼림":"Cross ice spears in {0} directions ({1}% each) → freezes a wide area of the room for {2}s","서리 장군이 창을 꽂은 자리마다 겨울이 따라온다지":"They say winter follows wherever the Frost General plants his spear.","독주머니":"Venom Sac","가리킨 곳으로 뛰어올라 착지 {0}% → 독 늪 {1}초 (초당 {2}%, 크게 느려짐) + 흡혈 {3}%":"Leap to the target, landing {0}% → poison swamp for {1}s ({2}% per sec, heavy slow) + {3}% lifesteal","두꺼비 왕이 독주머니를 터뜨리면 늪이 되어 번진다지":"They say when the Toad King bursts his venom sac, it spreads into a swamp.","염라의 낫":"Yeomra's Scythe","혼령 탄 소용돌이 ({0}발 각 {1}%) → 가리킨 곳에 저승문 {2}초 (초당 {3}%, 체력 {4}% 이하 {5}% 확률 즉사)":"Spirit vortex ({0} shots, {1}% each) → underworld gate at the target for {2}s ({3}% per sec, {5}% chance of instant kill at {4}% HP or below)","염라가 낫을 한번 휘두르면 저승문이 활짝 열린다지":"They say with a single swing of Yeomra's scythe, the gates of the underworld swing wide.","수문장 돌":"Gatekeeper's Stone","받는 피해 -{0}% {1}초 + 퍼지는 지진 고리 {2}번 (각 {3}%, 기절) + 돌기둥 낙하 {4}번":"Damage taken -{0}% for {1}s + {2} spreading quake rings ({3}% each, Stun) + {4} falling stone pillars","수문장은 돌로 빚어져 끝내 버티면 산도 물러선다지":"They say the gatekeeper is carved of stone, and if he holds out, even mountains yield.","돌팔매":"Stone Throw","돌을 던져 {0}% 피해":"Throw a stone for {0}% damage","아이도 쥐는 돌 한 알이 도깨비 이마를 깬다지":"They say even a child's pebble can crack a dokkaebi's brow.","짧은 베기":"Short Slash","앞쪽 {0}% 피해":"{0}% damage ahead","주막 칼잡이가 숨 한 번 쉴 새에 긋는 짧은 칼질이라":"A short cut the tavern swordsman makes in the space of a single breath.","독침":"Poison Needle","독침 {0}% + {1}초 중독":"Poison needle {0}% + poison for {1}s","보부상 짐 속 독침 하나면 호랑이도 비틀댄다지":"They say a single poison needle from a peddler's pack can stagger even a tiger.","회전 베기":"Spin Slash","주변 {0}% 피해":"{0}% damage around you","몸을 팽이처럼 돌리면 사방의 잡귀가 물러난다지":"They say when you spin like a top, the lesser spirits on all sides fall back.","연발 화살":"Rapid Arrows","화살 {0}발 각 {1}%":"{0} arrows, {1}% each","포수의 활시위가 울리면 화살이 줄지어 날아간다지":"They say when the hunter's bowstring sings, arrows fly out in a line.","불덩이":"Fireball","부딪히면 폭발 {0}%":"Explodes on impact {0}%","도깨비불을 둥글게 뭉쳐 던지면 닿는 곳에서 터진다지":"They say a dokkaebi fire rolled into a ball bursts wherever it lands.","번개 사슬":"Chain Lightning","번개가 {0}명에게 튀며 각 {1}%":"Lightning jumps to {0} enemies, {1}% each","번개가 이 사람 저 사람 건너뛰며 죄를 묻는다지":"They say the lightning leaps from one to the next, demanding an answer for their sins.","천둥 일섬":"Thunder Flash","직선 광선 {0}% + 기절":"Straight beam {0}% + Stun","천둥이 울리자 하늘에서 한 줄기 빛이 내리꽂혔다":"Thunder rumbled, and a single shaft of light struck down from the heavens.","발 구르기":"Stomp Dash","가리킨 곳 쪽으로 짧게 돌진":"Dash a short distance toward the target","발을 쾅 구르면 땅이 튕겨 몸이 앞으로 나간다지":"They say a mighty stomp makes the earth spring you forward.","빠른 걸음":"Swift Stride","{0}초 동안 이동 +{1}%":"Move speed +{1}% for {0}s","축지법을 익히기 전, 나그네가 먼저 배우는 걸음이라":"The first pace a wanderer learns before mastering the art of shrinking the earth.","그림자 걸음":"Shadow Step","가리킨 곳으로 순간이동":"Teleport to the target","달빛 아래 제 그림자를 밟고 건너가는 요괴의 걸음이라":"The stride of a yokai who crosses the night by stepping on its own shadow beneath the moon.","돌진 베기":"Charging Slash","돌진하며 {0}% 피해":"Dash forward, dealing {0}% damage","칼을 앞세워 몸째 부딪치는 무사의 막무가내 칼질이라":"A reckless warrior's blow, blade first and body right behind it.","축지 폭발":"Earthshrink Blast","순간이동 후 착지 {0}%":"{0}% damage on landing after teleport","축지로 사라졌다 내려앉는 자리마다 땅이 터진다지":"They say the ground bursts wherever one lands after vanishing in a shrunken stride.","바람 장막":"Wind Veil","{0}초 동안 이동 +{1}%, 받는 피해 -{2}%":"Move speed +{1}%, damage taken -{2}% for {0}s","바람이 몸을 두르면 칼도 화살도 스치고 지나간다지":"They say when the wind wraps your body, blades and arrows merely graze past.","번개 이동":"Lightning Rush","번개처럼 돌진 {0}%, 무적":"Dash like lightning, dealing {0}% damage; invulnerable","번개가 되어 내달리는 동안엔 저승사자도 못 잡는다지":"Even the jeoseung saja cannot catch you while you race as lightning.","축지법":"Shrinking the Earth","순간이동하며 주변 적을 {0}초 동안 멈추고, {1}초 동안 무적":"Teleport, freezing nearby enemies for {0}s; invulnerable for {1}s","도사가 한 걸음에 천 리를 접었다는 축지의 비법이라 전한다.":"It is told to be the Taoist sage's secret art of folding a thousand li into a single step.","쑥뜸 손길":"Mugwort Touch","주막 할멈이 쑥을 찧어 상처에 붙여 주던 손길이지.":"The touch of the old Tavern granny, pressing pounded mugwort onto your wounds.","널판 방패":"Plank Shield","체력 {0}%만큼 보호막":"Shield equal to {0}% of HP","뱃사공이 부서진 널빤지 하나로 파도를 버텼다는 이야기지.":"The tale of a boatman who weathered the waves on one broken plank.","서리 고리":"Frost Ring","주변 적을 {0}초 동안 얼리고 {1}% 피해":"Freeze nearby enemies for {0}s and deal {1}% damage","한겨울 서리 귀신이 숨을 불면 마을 우물도 얼어붙었다지.":"When the midwinter frost ghost exhaled, even the village well froze over.","가시 덩굴":"Thorn Vines","가리킨 곳에 {0}초 동안 덩굴이 돋아 적을 느리게 하고 초당 {1}% 피해":"Vines sprout at the target for {0}s, slowing enemies and dealing {1}% damage per second","무덤가 가시덩굴은 지나는 발목을 놓아주지 않는다 했다.":"They say thorn vines by the graves never let go of a passing ankle.","약수터":"Healing Spring","{0}초 동안 초당 체력 {1}% 회복":"Restore {1}% HP per second for {0}s","깊은 산골 약수터에서는 지친 나그네도 기운을 얻었다지.":"At a healing spring deep in the mountains, even the weariest wanderer regains strength.","철벽":"Iron Wall","{0}초 동안 받는 피해 -{1}%":"Damage taken -{1}% for {0}s","장승처럼 꿈쩍 않고 버티면 어떤 칼날도 무뎌진다 하였다.":"Stand unmoving as a jangseung, and any blade, they said, will dull.","오색 금줄":"Five-Color Rope","{0}초 동안 결계를 펼침 (안에서 받는 피해 -{1}%, 적에게 초당 {2}% 피해)":"Cast a barrier for {0}s (damage taken inside -{1}%, enemies take {2}% damage per second)","무당이 오색 끈으로 둘러친 자리엔 잡귀가 들지 못했다.":"No lesser spirit could enter the ground the shaman ringed with five-colored cord.","불사의 맹세":"Oath of Immortality","{0}초 동안 무적 + 체력 {1}% 회복":"Invulnerable for {0}s + restore {1}% HP","저승사자 앞에서 목숨 걸고 맺은 맹세는 명부도 지운다지.":"They say an oath sworn with your life before the jeoseung saja can erase a name from the ledger of the dead.","벽력탄":"Thunderbolt Bomb","주변에 {0}% 피해를 주는 폭발":"Explosion dealing {0}% damage to nearby enemies","묵은 화약 독이 터지자 팔도가 한밤에도 환했다고 한다.":"When the old powder jar burst, they say all eight provinces glowed bright at midnight.","원혼 부르기":"Summon Vengeful Spirits","원혼 {0}마리를 {1}초 동안 부림":"Command {0} vengeful spirits for {1}s","억울히 죽은 넋들이 주인의 부름에 개처럼 달려 나온다.":"Souls who died with grievance rush out like hounds at their master's call.","가리킨 곳 주변에 별똥별 {0}개가 떨어져 각 {1}% 피해":"{0} shooting stars fall around the target, each dealing {1}% damage","밤하늘의 별이 쏟아진 날, 고을마다 불기둥이 솟았다지.":"The night the stars rained down, pillars of fire rose in every village.","화살 소나기":"Arrow Shower","가리킨 곳에 {0}초 동안 화살 폭풍 (초당 {1}% 피해)":"Arrow storm at the target for {0}s ({1}% damage per second)","활 잘 쏘던 장수의 원한이 바람 속에서 화살로 돈다지.":"They say the grudge of a master-archer general still circles in the wind as arrows.","용화":"Dragon Fire","길게 뻗는 불길로 {0}% 피해":"Long stream of flame dealing {0}% damage","승천 못 한 이무기가 토해 낸 불길이 산을 태웠다 한다.":"They say the flames spat out by an imugi that never ascended burned the mountain.","백골 행렬":"Procession of Bones","해골 병사 {0}명을 {1}초 동안 부림":"Command {0} skeleton soldiers for {1}s","달 없는 밤이면 백골들이 줄지어 고갯길을 넘는다지.":"On moonless nights, they say, the white bones cross the mountain pass in file.","뇌신 강림":"Thunder God's Descent","적에게 벼락 {0}번, 각 {1}% 피해":"Lightning strikes enemies {0} times, {1}% damage each","뇌공이 북을 치면 하늘이 갈라지고 악귀가 떨었다 하더라.":"When the Thunder Lord beat his drums, the heavens split and evil spirits trembled.","천지개벽":"Cleaving of Heaven and Earth","방 전체에 {0}% 피해 + {1}초 기절":"{0}% damage to the whole room + {1}s stun","하늘과 땅이 다시 갈라지던 날의 태초 이야기라 전한다.":"A tale from the dawn of time, they say, of the day heaven and earth parted anew.","삼단 베기":"Triple Slash","앞쪽을 세 번 베어 각 {0}%":"Slash ahead 3 times, {0}% each","일도양단":"One-Stroke Split","거대한 검기 {0}% (모든 적 꿰뚫음)":"Giant sword wave {0}% (pierces all enemies)","연환 구르기":"Rolling Volley","구르며 화살 {0}발 (각 {1}%)":"Dodge roll and fire {0} arrows ({1}% each)","만궁 난사":"Full-Draw Barrage","{0}초 동안 화살 {1}발이 사방으로 (각 {2}%, 따라감)":"For {0}s, fire {1} arrows in all directions ({2}% each, homing)","창벽":"Spear Wall","{0}초 동안 받는 피해 -{1}%, 반사 {2}%":"For {0}s, damage taken -{1}%, reflect {2}%","용아창":"Dragon Fang Spear","세 번 찌르는 긴 창격 각 {0}%":"Long spear thrusts 3 times, {0}% each","섬전보":"Lightning Step","번개처럼 두 번 돌진 (각 {0}%)":"Dash twice like lightning ({0}% each)","천수관음장":"Thousand-Hand Palm","{0}초 동안 주변을 {1}번 각 {2}%":"For {0}s, strike surroundings {1} times, {2}% each","연막탄":"Smoke Bomb","자리에 연막 {0}초 (적 느려짐, 안에서 피해 -{1}%)":"Smoke cloud for {0}s (enemies slowed, damage taken inside -{1}%)","관통탄":"Piercing Shot","모두 꿰뚫는 탄 {0}%":"Shot piercing all enemies {0}%","오색 방울":"Five-Color Bells","따라가는 방울 {0}개 각 {1}%":"{0} homing bells, {1}% each","천신 강림":"Heavenly Descent","{0}초 동안 받는 피해 -{1}%, 초당 체력 {2}% 회복, 주변 초당 {3}%":"For {0}s, damage taken -{1}%, recover {2}% HP per sec, {3}% per sec to nearby enemies","뼈 감옥":"Bone Prison","커서의 적 {0}초 가둠 + {1}%":"Trap enemies at cursor for {0}s + {1}%","망령 걸음":"Wraith Step","순간이동 후 원혼 {0}마리":"Teleport, then summon {0} vengeful spirits","앞쪽 {0}%, 반드시 치명타":"{0}% ahead, always a critical hit","천살":"Heaven's Slaughter","모든 적에게 차례로 날아가 각 {0}%":"Fly to every enemy in turn, {0}% each","부적 결계":"Talisman Ward","보호막 {0}% + {1}초 동안 피해 -{2}%":"Shield {0}% + damage taken -{2}% for {1}s","삼매진화":"Samadhi Fire","따라가는 화염 부적 {0}장 각 {1}% 폭발":"{0} homing flame talismans, {1}% explosion each","음양 바꾸기":"Yin-Yang Swap","순간이동, 떠난 자리·도착 자리 {0}% 폭발":"Teleport; explodes for {0}% at both departure and arrival points","팔괘진":"Eight Trigrams Formation","{0}초 동안 구슬 {1}개가 돌며 각 {2}%":"For {0}s, {1} orbs circle you, {2}% each","영혼 늑대":"Spirit Wolves","영혼 늑대 {0}마리 {1}초":"{0} spirit wolves for {1}s","황룡 소환":"Summon Yellow Dragon","황룡을 {0}초 동안 부름 (매우 강함)":"Call the Yellow Dragon for {0}s (very strong)","피의 함성":"Blood Cry","주변 적 {0}초 기절, {1}초 동안 공격력 +{2}%":"Stun nearby enemies for {0}s, ATK +{2}% for {1}s","대지 가르기":"Earthsplitter","땅을 갈라 직선 {0}%":"Split the ground in a line, {0}%","달그림자":"Moon Shadow","{0}초 무적, 끝나면 주변 {1}%":"Invincible for {0}s, then {1}% to nearby enemies","삼월참":"Three Moons Slash","초승달 검기 {0}개 각 {1}%":"{0} crescent sword waves, {1}% each","뇌광 돌격":"Thunder Charge","번개 돌진 {0}% + 끝에 벼락":"Lightning dash {0}% + lightning strike at the end","피뢰침":"Lightning Rod","커서에 {0}초 피뢰침 (초당 {1}% 감전)":"Lightning rod at cursor for {0}s ({1}% shock per sec)","여우 둔갑":"Fox Guise","{0}초 동안 이동 +{1}%, 은신":"Move speed +{1}% and stealth for {0}s","구미호 본색":"Gumiho's True Form","{0}초 동안 공격력 +{1}%, 여우불 {2}개 회전":"ATK +{1}% for {0}s, {2} fox fires orbit you","저승 걸음":"Netherworld Stride","돌진하며 지나간 적 {0}%, 무적":"Dash through enemies for {0}% damage, invincible","명부 낙인":"Brand of the Ledger","주변 적 {0}초 느려짐 + {1}초 동안 받는 피해 +{2}%":"Nearby enemies slowed for {0}s + take {2}% more damage for {1}s","약초 한 줌":"Handful of Herbs","보부상 짐 속 약초 한 줌이 열 의원보다 낫다 했지.":"They say a handful of herbs from a peddler's pack beats ten physicians.","날쌘 영약":"Swift Elixir","이번 원정 동안 공격 속도 +{0}%":"Attack speed +{0}% for this expedition","산삼 달인 물을 마시면 몸이 바람처럼 가벼워진다지.":"Drink a wild ginseng decoction, and your body turns light as the wind.","괴력 부적":"Talisman of Might","이번 원정 동안 공격력 +{0}%":"ATK +{0}% for this expedition","무당이 붉은 먹으로 그린 부적엔 장사의 힘이 깃든다.":"A talisman drawn by a shaman in red ink holds a strongman's might.","대장장이가 도깨비불로 벼려 낸 갑옷은 칼도 튕겨 냈다.":"Armor forged by a blacksmith in dokkaebi fire turned even blades aside.","매의 깃":"Hawk Feather","이번 원정 동안 치명타 +{0}%":"Critical hit +{0}% for this expedition","천 리 밖 쥐 한 마리도 놓치지 않던 매의 깃이라 한다.":"Said to be the feather of a hawk that never missed a mouse a thousand li away.","도깨비가 신고 달리면 발자국이 바람에 지워졌다지.":"When a dokkaebi ran in them, his footprints were erased by the wind.","보부상이 복을 점치라며 슬쩍 쥐여 주는 뽑기 패다.":"A summon token the peddler slips into your hand, telling you to try your luck.","한 판 레벨 {0}":"Run Level {0}","무한의 방 {0}번째 방":"Reach room {0} in Endless Rooms","{0}대{1} 대전 {2}승":"{0}v{1} Duel: {2} wins","뽑기 {0}번":"Summon {0} times","영웅 {0}명":"{0} heroes","정예 요괴 {0}마리":"{0} elite yokai","스킬 {0}번 사용":"Use skills {0} times","멀티 {0}번":"Multiplayer {0} times","맞지 않고 스테이지 끝내기":"Clear a Stage without being hit","체력 {0}% 이하로 보스 처치":"Defeat a boss at {0}% HP or less","{0}초 안에 방 정리 {1}번":"Clear a room within {0}s, {1} times","체력 {0}% 이상으로 보스 {1}번":"Defeat a boss with {0}%+ HP, {1} times","스토리 완료":"Complete the story","{0}번 쓰러지기":"Fall {0} times","스토리 시작":"Begin the story","{0}층 최종보스":"Floor {0} final boss","스토리 중간보스 {0}마리":"Defeat {0} story mid-bosses","스토리 {0}층 도달":"Reach Floor {0} in the story","스토리 {0}번 완료":"Complete the story {0} times","삽살이":"Sapsali","{0}초마다 적을 물어뜯음 (공격력 {1}%)":"Bites an enemy every {0}s ({1}% ATK)","삽살개는 귀신을 쫓는다 하여 집집마다 마당을 지켰다.":"Sapsal hounds were said to drive off ghosts, and guarded the yard of every home.","고양이 나비":"Nabi the Cat","엽전 획득 +{0}%, 가끔 엽전을 물어옴":"Coin gain +{0}%, sometimes fetches coins","주막 고양이 나비는 엽전 냄새를 기가 막히게 맡는다지.":"Nabi, the tavern cat, has a marvelous nose for brass coins.","까치":"Magpie","{0}초마다 깃털을 날림 (공격력 {1}%)":"Flings feathers every {0}s ({1}% ATK)","아침 까치가 울면 반가운 손님이 온다는 말이 있지.":"They say when a magpie calls at dawn, a welcome guest is on the way.","돌거북":"Stone Turtle","받는 피해 -{0}%, {1}초마다 보호막 {2}%":"Damage taken -{0}%, shield {2}% every {1}s","산처럼 느리고 바위처럼 단단한 거북이 길손을 지킨다지.":"Slow as a mountain and hard as rock, the turtle guards the weary traveler.","아기 도깨비":"Baby Dokkaebi","{0}초마다 방망이로 내리쳐 폭발 ({1}%), 엽전 획득 +{2}%":"Slams its club every {0}s for an explosion ({1}%), coin gain +{2}%","꼬마 도깨비가 방망이를 휘두르면 금은이 쏟아진다더라.":"They say when a little dokkaebi swings his club, gold and silver come pouring out.","아기 여우":"Baby Fox","{0}초마다 적을 따라가는 여우불을 날림 ({1}%)":"Every {0}s, launches homing foxfire ({1}%)","구미호가 되기 전 아기 여우도 여우불은 제법 다룬다지.":"Even before becoming a gumiho, a fox cub is said to handle foxfire quite well.","아기 이무기":"Baby Imugi","{0}초마다 여의주 빛을 쏨 ({1}%), 공격력 +{2}%":"Every {0}s, fires a beam of orb light ({1}%). ATK +{2}%","용이 되지 못한 이무기도 여의주 빛 한 줄기는 품었다.":"Even an imugi that never became a dragon kept a single ray of the wish-orb's light.","아기 해태":"Baby Haetae","{0}초마다 보호막 {1}%, 공격력 +{2}%":"Every {0}s, shield {1}%. ATK +{2}%","해태는 시비를 가리고 화재를 막는 영물이라 전해진다.":"The haetae is said to be a sacred beast that judges right from wrong and wards off fire.","아기 봉황":"Baby Phoenix","{0}초마다 체력 {1}% 회복":"Every {0}s, restores {1}% HP","봉황 알에서 갓 나온 병아리의 날갯짓에도 온기가 돈다.":"Even the flutter of a chick fresh from a phoenix egg carries a gentle warmth.","아기 기린":"Baby Qilin","{0}초마다 체력 {1}% 회복 + 보호막 {2}%":"Every {0}s, restores {1}% HP + shield {2}%","기린이 지나간 풀은 밟히지 않고 상처도 아문다고 하지.":"They say the grass a qilin passes is never trampled, and wounds close in its wake.","아기 불가사리":"Baby Bulgasari","받는 피해 -{0}%, {1}초마다 땅을 내려침 ({2}%)":"Damage taken -{0}%. Every {1}s, slams the ground ({2}%)","쇠를 먹고 자란 불가사리는 땅을 내려치면 산이 울린다지.":"Raised on iron, a bulgasari is said to make the mountains ring when it strikes the earth.","아기 삼족오":"Baby Samjogo","{0}초마다 태양 깃털을 날려 {1}% 피해, 적을 꿰뚫음. 치명타 +{2}%":"Every {0}s, hurls a sun feather for {1}% damage, piercing enemies. Critical hit +{2}%","해 속에 산다는 세 발 까마귀의 아직 솜털 가시지 않은 새끼라지.":"A fledgling of the three-legged crow that lives in the sun, still clad in down.","아기 도깨비 왕":"Baby Dokkaebi King","공격력 +{0}%. {1}초마다 방망이를 내려쳐 주변 적에게 {2}% 피해, 기절":"ATK +{0}%. Every {1}s, smashes a club down, dealing {2}% damage to nearby enemies and stunning them","층 보스 {0}번 처치":"Defeat Floor bosses {0} times","방망이 하나로 팔도 도깨비를 호령하던 왕의 철없는 막내라지.":"The carefree youngest child of the king who ruled every dokkaebi in the land with a single club.","아기 용마":"Baby Dragon Horse","이동 속도 +{0}%. {1}초마다 번개 사슬이 {2}명에게 {3}% 피해":"Move speed +{0}%. Every {1}s, chain lightning hits {2} enemies for {3}% damage","용이 되다 만 말이 한밤 냇가에서 번개를 먹고 자랐다지.":"A horse that almost became a dragon, raised on lightning by a midnight stream.","아기 백호":"Baby White Tiger","{0}초마다 할퀴어 공격력의 {1}% 피해":"Every {0}s, claws for {1}% of ATK as damage","산신령이 타고 다닌다던 백호가 낳은 막내 새끼라지.":"The youngest cub of the white tiger the Mountain Spirit is said to ride.","다람쥐":"Squirrel","엽전 +{0}%, 가끔 엽전을 물어옴":"Coins +{0}%. Occasionally fetches coins","도토리 대신 엽전을 볼주머니에 숨겨 두는 영악한 놈이지.":"A cunning little rascal who stuffs his cheeks with coins instead of acorns.","부엉이":"Owl","{0}초마다 깃털을 날려 공격력의 {1}% 피해":"Every {0}s, hurls a feather for {1}% of ATK as damage","방 {0}개":"Clear {0} rooms","밤이면 고목 위에서 저승길 지나는 이를 지켜본다는 새라지.":"A bird said to watch from an old tree at night as travelers pass along the road to the underworld.","두더지":"Mole","엽전 +{0}%":"Coins +{0}%","땅속 깊이 묻힌 엽전 냄새를 용케도 맡아 파낸다지.":"Somehow it sniffs out coins buried deep underground and digs them up.","반딧불이":"Firefly","밝기 +{0}%. {1}초마다 빛을 쏘아 {2}% 피해":"Brightness +{0}%. Every {1}s, fires light for {2}% damage","무덤가 혼불인 줄 놀라지 마라, 길 밝히는 작은 등불이지.":"Don't be startled, thinking it a Soulfire by the graves. It's just a little lantern lighting your way.","거위":"Goose","{0}초마다 쪼아서 공격력의 {1}% 피해":"Every {0}s, pecks for {1}% of ATK as damage","서낭당 앞을 지키며 낯선 이를 먼저 알아본다는 거위라지.":"A goose said to guard the front of the Seonang Shrine and spot strangers first.","옥토끼":"Jade Rabbit","달 속에서 떡방아 찧다 내려온 하얀 토끼라 전해진다.":"They say this white rabbit came down from the moon, where it pounded rice cakes.","너구리":"Raccoon Dog","떨어지는 엽전 +{0}%":"Dropped coins +{0}%","보부상 짐 사이를 드나들며 엽전 냄새를 따라다니는 놈이지.":"A rascal that slips in and out of the Peddler's packs, following the scent of coins.","수달":"Otter","{0}초마다 조약돌을 던져 공격력의 {1}% 피해":"Every {0}s, throws a pebble for {1}% of ATK as damage","개울가 조약돌을 모아 두었다 요괴에게 던지는 재간둥이라지.":"A clever little thing that gathers pebbles by the brook and hurls them at yokai.","참새":"Sparrow","처마 밑 참새가 곁에서 짹짹이면 아픈 몸도 절로 가벼워진다지.":"They say when a sparrow chirps beside you under the eaves, an aching body grows light on its own.","아기 반달곰":"Baby Moon Bear","{0}초마다 땅을 내려쳐 {1}% 피해":"Every {0}s, slams the ground for {1}% damage","단군 어머니의 먼 후손이라 땅을 치는 힘이 남다르다지.":"A distant descendant of Dangun's mother, they say, with an uncommon power to strike the earth.","송골매":"Gyrfalcon","{0}초마다 급강하해 공격력의 {1}% 피해":"Dives every {0}s for {1}% of ATK as damage","정예 {0}마리":"Defeat {0} elites","임금께 바치던 매의 핏줄이라 한번 노린 것은 놓치지 않지.":"Of the blood of hawks offered to the king, it never loses what it has set its eyes on.","꽃사슴":"Spotted Deer","십장생의 하나로 걷는 곳마다 풀이 돋는다고 전해진다.":"One of the Ten Symbols of Longevity; grass is said to sprout wherever it walks.","아기 멧돼지":"Baby Boar","{0}초마다 들이받아 {1}% 피해":"Rams every {0}s for {1}% damage","산신 심부름을 가다 길을 잃고 요괴 소굴로 든 새끼지.":"A piglet sent on an errand for the Mountain Spirit, who lost its way and wandered into a yokai den.","아기 박쥐":"Baby Bat","흡혈 {0}%. {1}초마다 물어서 {2}% 피해":"Lifesteal {0}%. Bites every {1}s for {2}% damage","복을 부른다 해도 밤에 우는 소리는 영 섬뜩하다지.":"Though said to bring fortune, its cry in the night is downright chilling.","원숭이":"Monkey","{0}초마다 열매를 던져 {1}% 피해":"Throws fruit every {0}s for {1}% damage","산중 주막 뒤뜰 감나무에서 열매를 훔쳐 던지던 개구쟁이라지.":"A rascal who stole persimmons from the tree in a mountain tavern's back yard and pelted folk with them.","{0}초마다 불꽃을 쏘아 {1}% 피해, 불태움":"Fires a flame every {0}s for {1}% damage, burns","꼬리 아홉 달리기 전부터 불씨를 품고 태어난 여우라지.":"A fox born with an ember in its heart, long before it grew nine tails.","서리동자":"Frost Boy","{0}초마다 주변 적을 {1}초 동안 얼림":"Freezes nearby enemies for {1}s every {0}s","삼동 눈보라 속에서 태어나 입김만으로 개울을 얼린다지.":"Born in the blizzards of deep winter, it can freeze a stream with its breath alone.","벼락새":"Thunderbird","{0}초마다 번개 사슬이 {1}명에게 {2}% 피해":"Every {0}s, chain lightning hits {1} enemies for {2}% damage","먹구름 속에서 울다가 벼락을 타고 내려온다는 새라지.":"A bird that cries within the storm clouds and descends riding the lightning.","먹괭이":"Ink Cat","치명타 +{0}%, 치명타 피해 +{1}%":"Critical hit +{0}%, critical damage +{1}%","체력 {0}% 이하로 보스 {1}번":"Defeat a boss {1} times at {0}% HP or less","달 없는 밤 먹물 속에서 걸어 나와 소리 없이 노린다지.":"On moonless nights it walks out of the ink and stalks in silence.","황금 두꺼비":"Golden Toad","복덩이로 불리며 집안에 들면 재물이 마르지 않는다 했지.":"Called a bundle of luck; once it enters a house, wealth never runs dry.","{0}초마다 적을 따라가는 불씨를 날려 {1}% 피해":"Launches a homing ember every {0}s for {1}% damage","도깨비가 흘리고 간 불씨가 정을 붙여 따라다니게 되었다지.":"An ember dropped by a dokkaebi grew fond of folk and began to follow them.","해골 삽살":"Skull Sapsal","{0}초마다 물어서 {1}% 피해":"Bites every {0}s for {1}% damage","저승길 어귀에서 주인을 기다리다 뼈만 남은 삽살개라지.":"A sapsal hound that waited for its master at the mouth of the road to the underworld until only bones remained.","물컹이":"Squishy","{0}초마다 보호막 {1}%":"Shield {1}% every {0}s","비 오는 날 우물가 이끼에서 스르르 솟은 말랑한 것이지.":"A soft thing that slid up from the moss by the well on a rainy day.","복박쥐":"Fortune Bat","흡혈 {0}%":"Lifesteal {0}%","복을 물어다 준다는 박쥐 중에 요술을 익힌 영물이라지.":"Among the bats said to carry fortune in their mouths, this one is a spirit beast that learned sorcery.","돌장승":"Stone Jangseung","고갯마루 돌무더기에 깃들어 길손을 지키는 돌의 넋이지.":"A stone spirit dwelling in the cairn at the mountain pass, guarding travelers.","반디":"Bandi","반디 한 마리가 쓰러진 길손의 앞길을 밝혀 주었다 전한다.":"It is told that a single firefly lit the way ahead for a fallen traveler.","할멈의 고양이":"Granny's Cat","할멈 무릎에서 졸던 고양이는 저승길도 제집 마당처럼 드나들었다더라":"The cat that dozed on Granny's lap came and went on the road to the underworld as if it were her own yard.","서리 여우":"Frost Fox","{0}초마다 주변 적을 얼림":"Freezes nearby enemies every {0}s","겨울 산 눈밭에 발자국 없이 나타나 입김으로 길손을 얼렸다는 여우다":"A fox that appeared on the snowfields of winter mountains without leaving a track and froze travelers with its breath.","불도롱":"Fire Newt","{0}초마다 불꽃을 쏘아 불태움 ({1}%)":"Fires a flame every {0}s, burns ({1}%)","아궁이 불씨를 삼킨 도롱뇽이 천 년을 묵어 불을 뿜게 되었다지":"A salamander that swallowed an ember from the hearth, and after a thousand years learned to breathe fire.","저승 까마귀":"Underworld Crow","{0}초마다 번개 사슬이 적 {1}명을 침 ({2}%)":"Every {0}s, chain lightning strikes {1} enemies ({2}%)","저승사자의 서찰을 물고 다니며 죽을 이의 지붕 위에서 운다는 까마귀다":"A crow that carries the reaper's letters and caws on the roof of one fated to die.","어둠 걷는 자":"Walker in Darkness","달 없는 밤에도 등불 없이 고갯길을 넘는 이가 있었다지":"There was one who crossed the mountain pass even on moonless nights, without a lantern.","운수 좋은 날":"A Lucky Day","길 가다 엽전 꾸러미를 주운 날은 주막 국밥도 거저 얻었다지":"On the day one found a string of brass coins on the road, even the tavern's gukbap came free.","도깨비 방망이에 맞고도 웃었다는 사내의 가슴은 무쇠였다지":"They say the man who laughed even when struck by a dokkaebi's club had a chest of solid iron.","번개 손":"Lightning Hand","눈 한 번 깜짝할 새 부적 열 장을 던졌다는 무당의 손이라":"The hand of a shaman said to have thrown ten talismans in the blink of an eye.","도를 깨친 자":"The Enlightened","삼 년 면벽 끝에 숨결 하나로 기운을 다스리게 된 이의 칭호다":"The title of one who, after three years facing a wall, learned to govern energy with a single breath.","매의 눈동자":"Hawk's Eye","백 걸음 밖 반딧불의 날갯짓도 놓치지 않았다는 눈이라지":"They say these eyes missed not even a firefly's wingbeat a hundred paces away.","꺼지지 않는 등불":"Undying Lantern","초당 체력 {0}% 회복, 밝기 +{1}%":"Restore {0}% HP per second, Brightness +{1}%","바람이 불고 비가 쏟아져도 끝내 꺼지지 않았다는 길잡이 등불이라":"A guiding lantern that never went out, though wind blew and rain poured down.","엽전 부자":"Coin Tycoon","엽전 +{0}%, 엽전 떨어짐 +{1}%":"Coins +{0}%, Coin Drops +{1}%","엽전 꿰미가 대들보를 휘게 했다는 소문난 보부상 부자의 이름이라":"The name of a famed rich Peddler, whose strings of coins were said to bend the rafters.","폭풍을 부르는 자":"Stormcaller","손짓 한 번에 먹구름이 몰려와 팔도가 어두워졌다고 전하는 이다":"It is told that at a single wave of this one's hand, dark clouds gathered and all eight provinces fell into shadow.","하늘이 고른 자":"Heaven's Chosen","공격력 +{0}%, 치명타 +{1}%, 치명타 피해 +{2}%":"ATK +{0}%, Critical Hit +{1}%, Critical Damage +{2}%","하늘이 점지해 태어날 때 혼불이 세 번 번쩍였다고 전하는 이라":"Chosen by Heaven, it is said that Soulfire flashed three times at this one's birth.","첫 사냥꾼":"First Hunter","요괴록에 처음으로 제 손으로 잡은 요괴를 적어 넣은 사냥꾼이라":"A hunter who first wrote in the Yogoerok a yokai caught by their own hand.","백인참":"Hundred-Slayer","요괴 백을 베고서야 칼집에 칼을 넣었다는 사냥꾼의 별칭이라":"The nickname of a hunter who sheathed their blade only after cutting down a hundred yokai.","우두머리 잡이":"Chief Slayer","보스에게 주는 피해 +{0}%":"Damage to Bosses +{0}%","고을마다 두려워하던 우두머리 요괴의 목을 거둔 이에게 붙는 말이라":"A name given to one who claimed the head of a chief yokai that every village feared.","굴속 나그네":"Cave Wanderer","이동 속도 +{0}%, 엽전 +{1}%":"Move Speed +{0}%, Coins +{1}%","굴속 깊이 들어가 길을 그려 돌아온 나그네에게 붙던 이름이라":"A name given to the wanderer who went deep into the caves and returned with a map of the way.","백전노장":"Battle-Hardened Veteran","수많은 밤을 요괴와 싸우며 흉터마다 이야기를 새긴 노장이라":"A veteran who fought yokai through countless nights, with a story carved into every scar.","끝없는 도전자":"Endless Challenger","궁극기(R) 대기 -{0}%, 공격력 +{1}%":"Ultimate (R) Cooldown -{0}%, ATK +{1}%","쓰러져도 등불 들고 다시 일어나 굴 밑바닥까지 걸어간 도전자라":"A challenger who, though felled, rose again with lantern in hand and walked to the very bottom of the cave.","결투의 달인":"Duel Master","칼끝이 닿기 전에 상대의 빈틈을 먼저 읽었다는 검객의 칭호다":"The title of a swordsman who read his foe's opening before the blade's tip ever touched.","조각 줍는 이":"Shard Gatherer","엽전 떨어짐 +{0}%":"Coin Drops +{0}%","찢겨 흩어진 요괴록 쪽을 하나둘 주워 모은 이에게 붙은 이름이라":"A name given to one who gathered, one by one, the torn and scattered pages of the Yogoerok.","신들린 제비":"Spirit-Touched Lot","제비를 뽑을 때마다 신령이 손을 잡아 이끌었다는 소문이 돌았지":"Rumor had it that every time they drew lots, a spirit guided their hand.","함께하는 등불":"Shared Lantern","혼자 든 등불은 약해도 둘이 들면 밤길이 환하다는 말이 있지":"They say a lantern held alone is faint, but when two hold it, the night road shines bright.","무결":"Flawless","맞지 않고 스테이지 {0}번":"Clear {0} Stages without being hit","싸움이 끝나도 옷깃에 흙 한 점 묻지 않았다는 사람의 칭호라":"The title of one whose collar bore not a speck of dust even after the battle was done.","벼랑 끝의 승리":"Victory at the Brink","입힌 피해의 {0}%만큼 체력 회복, 공격력 +{1}%":"Restore HP equal to {0}% of damage dealt, ATK +{1}%","숨이 넘어가던 벼랑 끝에서 적의 기운을 빼앗아 일어섰다지":"They say that at the cliff's edge, with their last breath fading, they seized the foe's energy and rose again.","질풍":"Gale","고갯마루를 바람처럼 지나가 뒤늦게 나뭇잎만 흔들렸다지":"They passed over the mountain pass like the wind, and only afterward did the leaves tremble.","불굴":"Indomitable","아홉 번 쓰러져도 아홉 번 다시 일어선 이의 굳센 뜻이라":"The unyielding will of one who fell nine times and rose nine times again.","전설의 사냥꾼":"Legendary Hunter","주막마다 그 이름을 읊으며 술잔을 올린다는 전설 속 사냥꾼이라":"A hunter of legend, whose name is spoken in every Tavern as cups are raised in toast.","석굴의 기록자":"Chronicler of the Grotto","{0}층 도감 {1}종 완성":"Floor {0} Bestiary: {1} entries complete","석굴 벽에 새겨진 요괴의 내력을 먹으로 옮겨 적은 이의 칭호다":"The title of one who copied in ink the histories of yokai carved upon the grotto walls.","서리의 기록자":"Chronicler of the Frost","서리 내린 고개의 요괴를 빠짐없이 적어 넣은 자에게 붙은 이름이라지.":"They say this name was given to one who recorded every yokai of the frost-covered pass, without omission.","불길의 기록자":"Chronicler of the Flames","불길 속 요괴의 이름까지 요괴록에 새겨 넣은 이에게 내린 호라지.":"A title bestowed on one who inscribed even the names of yokai in the flames into the Yogoerok.","늪의 기록자":"Chronicler of the Marsh","안개 낀 늪의 요괴까지 하나도 빼놓지 않고 적은 이를 이리 불렀다.":"So they called one who recorded every yokai of the misty marsh, leaving none out.","요괴록의 주인":"Master of the Yogoerok","요괴록 도감 {0}종 모두 완성":"Complete all {0} Yogoerok Bestiary entries","찢긴 요괴록을 끝내 한 권으로 이어 낸 이만이 얻는 이름이라지.":"They say only one who mends the torn Yogoerok into a single volume earns this name.","초보 토벌꾼":"Novice Hunter","갓 등불을 받아 든 토벌꾼에게 주막 어른들이 붙여 준 이름이다.":"The name the Tavern elders give a hunter who has just taken up a lantern.","석굴을 지난 자":"One Who Passed the Grotto","어둠 깊은 석굴에서 살아 나온 자는 몸이 돌처럼 단단해진다지.":"They say one who walks out of the deep, dark grotto alive grows hard as stone.","불길을 넘은 자":"One Who Crossed the Flames","불길을 헤치고 걸어 나온 자의 소매엔 아직 불씨가 남았다지.":"They say embers still cling to the sleeves of one who walked out through the flames.","새벽을 연 사람":"Dawnbringer","밤새 요괴와 맞서다 첫닭 울음과 함께 돌아선 이의 이름이다.":"The name of one who fought yokai all night and turned homeward at the first rooster's crow.","미궁의 왕":"King of the Labyrinth","공격력 +{0}%, 최대 체력 +{1}%, 스킬 대기 -{2}%":"ATK +{0}%, Max HP +{1}%, skill cooldown -{2}%","끝없는 미궁을 다스려 요괴들마저 고개를 숙였다고 전해진다.":"It is told that he ruled the endless labyrinth until even the yokai bowed their heads.","어둠의 저주":"Curse of Darkness","저승 어귀의 먹구름이 눈앞을 덮으면 등불도 멀리 닿지 못한다지.":"When the black clouds at the gates of the underworld veil your sight, even a lantern's light won't reach far.","피의 저주":"Curse of Blood","원혼의 핏빛 한이 몸에 스며 작은 상처도 깊어진다고 한다.":"The blood-red grudge of vengeful spirits seeps into the body, and even small wounds run deep.","메마름의 저주":"Curse of Drought","혼불이 말라붙은 땅에서는 어떤 약도 제 힘을 내지 못한다지.":"They say on land where Soulfire has dried up, no medicine works as it should.","질주의 저주":"Curse of Swiftness","도깨비 바람이 요괴의 발에 붙으면 그림자도 따라잡지 못한다.":"When the dokkaebi wind clings to a yokai's feet, not even its shadow can keep up.","무리의 저주":"Curse of the Horde","한 마리를 베면 열이 몰려온다는 백귀야행의 저주라지.":"The curse of the Hundred Demons' Parade, they say: cut down one and ten more come swarming.","강철의 저주":"Curse of Iron","녹슨 갑옷 귀신이 요괴들 몸에 쇳빛 껍질을 입혀 놓았다고 한다.":"A ghost of rusted armor is said to have clad the yokai in shells of iron.","원한의 저주":"Curse of Grudge","한 맺힌 채 쓰러진 요괴는 끝내 가만히 눕지 못한다지.":"They say a yokai that falls full of grudge never lies still.","봉인의 저주":"Curse of Sealing","무당이 붙인 붉은 봉인 부적이 손끝의 기운을 꽁꽁 묶는다지.":"A red sealing talisman placed by a shaman binds the energy at your fingertips tight.","환도를 휘둘러 앞의 적을 벤다":"Swing the hwando to slash enemies ahead","강휘의 허리에 찬 낡은 환도는 요괴를 벨 때마다 날이 닳았다지.":"Ganghwi's old hwando at his hip wore thinner with every yokai it cut.","각궁으로 화살을 쏘아 적을 맞힌다":"Fire arrows from the horn bow to hit enemies","설아가 아끼는 뿔 활은 시위 소리만으로도 잡귀가 물러났다지.":"Seola's cherished horn bow—the twang of its string alone sent lesser spirits fleeing.","보스 {0}마리 처치 (누적)":"Defeat {0} bosses (cumulative)","근접(긴)":"Melee (Long)","창 찌르기":"Spear Thrust","창을 곧게 내질러 앞의 적을 찌른다":"Thrust the spear straight to pierce enemies ahead","도윤의 긴 창은 한 번 내지르면 어둠도 한 치 물러섰다지.":"With every thrust of Doyun's long spear, the darkness gave way by an inch.","돌격 찌르기":"Charging Thrust","길게 돌진하며 {0}% 피해":"Dash far forward for {0}% damage","창끝을 앞세워 달리면 막아선 귀신도 길을 비켰다고 한다.":"Run with the spear tip leading, and even ghosts standing in the way would step aside.","창 휘두르기":"Spear Sweep","넓게 휘둘러 {0}% 피해 + 크게 밀쳐냄":"Sweep wide for {0}% damage + heavy knockback","긴 창자루가 크게 한 바퀴 돌면 무리가 우수수 나가떨어졌다지.":"When the long shaft came around in a great circle, the horde fell in droves.","투창":"Spear Throw","모든 적을 꿰뚫는 창을 던져 {0}% 피해, 느려짐":"Hurl a spear piercing all enemies for {0}% damage, slows","한 번 던진 창은 돌아오지 않는다 했으나, 적을 다 꿰고서야 멈췄다지.":"They say a thrown spear never returns—this one stopped only after skewering every foe.","백창진":"Hundred Spear Formation","가리킨 곳 주변에 창 {0}자루를 떨어뜨려 각 {1}% 피해":"Rain {0} spears around the target area, each dealing {1}% damage","하늘이 갈라지듯 창비가 내리니 진 안에 선 자 살아 나간 이 없다지.":"The spear-rain fell as if the sky had split; none who stood within the formation walked out alive.","방 {0}개 정리 (누적)":"Clear {0} rooms (cumulative)","연타":"Flurry","주먹을 빠르게 연달아 내질러 가까운 적을 친다":"Throw rapid punches to strike nearby enemies","맨주먹이 쉴 틈 없이 오가니 바위도 먼지가 되었다지.":"Bare fists flew without a moment's rest, and even boulders turned to dust.","비룡각":"Flying Dragon Kick","날아차기로 돌진 후 착지 폭발 {0}%+{1}%":"Dash with a flying kick, then landing blast {0}%+{1}%","한 번 솟구쳐 발을 뻗으면 용이 하늘을 가르는 듯했다지.":"They say one leap and a kick looked like a dragon splitting the sky.","장풍":"Palm Blast","큰 기운 덩어리를 날려 {0}% 피해 + 밀쳐냄":"Hurl a great mass of energy: {0}% damage + knockback","숨을 모아 내뻗은 손끝에서 산바람이 터져 나왔다 한다.":"They say a mountain gale burst from fingertips thrust out after a held breath.","금강불괴":"Diamond Body","{0}초 동안 받는 피해 -{1}%, 체력 {2}% 회복":"Damage taken -{1}% for {0}s, restore {2}% HP","절간 쇠종처럼 몸이 울릴 뿐 어떤 칼날도 살을 못 뚫었다지.":"The body merely rang like a temple bell, and no blade could pierce the flesh.","백렬권":"Hundred-Strike Fist","{0}초 동안 앞쪽을 {1}번 때려 각 {2}% 피해":"Strike ahead {1} times over {0}s, {2}% damage each","한 호흡에 백 번을 친다던 소문, 허풍만은 아니었다지.":"The rumor of a hundred blows in a single breath was no mere boast.","한 판에서 레벨 {0} 달성":"Reach level {0} in a single run","화승총":"Matchlock","화승총을 쏘아 멀리 있는 적을 맞힌다":"Fire a matchlock to hit distant enemies","심지에 불을 붙이면 산 너머 호랑이도 걸음을 멈췄다지.":"Once the fuse was lit, even a tiger beyond the mountain halted in its tracks.","벌떼 사격":"Swarm Shot","가까운 적에게 쇠알 {0}발, 각 {1}% 피해 + 밀쳐냄":"Fire {0} iron pellets at nearby enemies, {1}% damage each + knockback","총구를 벗어난 쇳알이 벌떼처럼 흩어져 앞을 쓸었다지.":"Pellets leaving the muzzle scattered like a swarm of bees and swept the field ahead.","화약 구르기":"Powder Roll","구르며 지나간 자리에 폭발 {0}%를 남김":"Leave {0}% explosions along your roll path","구른 자리마다 화약 냄새가 남더니 이내 펑 하고 터졌다지.":"A whiff of gunpowder lingered wherever he rolled, then burst with a bang.","화약 단지":"Powder Jar","가리킨 곳에 단지를 던져 {0}초 뒤 큰 폭발 {1}% + 기절":"Throw a jar at the target; after {0}s, a big explosion: {1}% damage + stun","단지 속 화약이 한꺼번에 터지면 주막 지붕이 날아간다 했다.":"They say when the powder in the jar goes off all at once, it blows the Tavern roof away.","홍이포 포격":"Hongipo Barrage","가리킨 곳 주변에 포탄 {0}발, 각 {1}% 피해":"Fire {0} cannonballs around the target, {1}% damage each","서양 배를 막던 큰 대포가 이번엔 요괴 무리 위로 불을 뿜는다.":"The great cannon that once held off foreign ships now spits fire upon a horde of yokai.","체력 {0}% 이상 남기고 보스 {1}번 + 방 {2}개":"Defeat bosses {1} times with {0}%+ HP left + clear {2} rooms","방울 물결":"Bell Ripple","방울을 흔들어 퍼지는 소리로 가까운 적을 친다":"Shake the bell and strike nearby enemies with the spreading sound","무녀가 방울을 흔들면 맑은 소리가 물결처럼 번져 나갔다지.":"When the shaman shook her bell, a clear sound spread outward like ripples.","방울 울림":"Bell Toll","주변 적 {0}초 기절 + {1}% 피해":"Stun nearby enemies for {0}s + {1}% damage","귀신도 방울 소리 앞에서는 잠시 얼어붙는다 하지.":"They say even ghosts freeze for a moment before the sound of the bell.","살풀이춤":"Salpuri Dance","굿판에서 춤사위 하나로 맺힌 살을 풀어 몸을 돌보았다지.":"At the gut ritual, a single dance move loosed the knotted curse and soothed the body.","오방기 결계":"Five-Direction Barrier","자기 자리에 {0}초 결계 (적 느려짐·초당 {1}% 피해, 안에서 받는 피해 -{2}%)":"Barrier at your spot for {0}s (enemies slowed, {1}% damage/s, damage taken inside -{2}%)","다섯 빛깔 깃발을 꽂으면 그 안은 요괴도 함부로 못 드는 땅이라.":"Plant the five-colored flags, and even yokai dare not set foot within.","신내림":"Spirit Possession","신이 몸에 내리면 무녀의 눈빛부터 달라진다고들 하지.":"They say when a god descends upon her, the shaman's gaze changes first.","체력 {0}% 이하로 보스 {1}번 + {2}번 쓰러지기":"Defeat bosses {1} times at {0}% HP or lower + fall {2} times","원혼 구슬":"Vengeful Orb","원혼이 깃든 구슬을 날려 적을 맞힌다":"Hurl an orb haunted by a vengeful spirit to hit enemies","한 맺힌 넋이 뭉쳐 푸른 구슬이 되어 떠돈다지.":"Grudge-bound souls gather into a blue orb and drift about.","원혼 {0}마리를 {1}초 동안 부름":"Summon {0} vengeful spirits for {1}s","무덤가에서 이름을 세 번 부르면 떠돌던 넋이 곁에 선다지.":"Call a name three times at the grave, and a wandering soul stands beside you.","흡혼광":"Soul-Drain Beam","직선 광선 {0}% 피해, 맞힌 적마다 체력 {1}% 회복":"Straight beam: {0}% damage, restore {1}% HP per enemy hit","푸른 빛줄기가 산 자의 기운을 빨아 흑운의 몸에 채웠다지.":"The blue beam drained the energy of the living and filled Heugun's body with it.","혼비백산":"Scatter in Terror","주변 적 {0}초 동안 크게 느려짐 + 밀쳐냄":"Nearby enemies greatly slowed for {0}s + knockback","으스스한 기운이 번지면 담 큰 자도 다리가 풀렸다지.":"When the eerie chill spread, even the boldest felt their legs give way.","해골 병사 {0}명을 {1}초 동안 부름":"Summon {0} skeleton soldiers for {1}s","버려진 싸움터의 백골들이 북소리에 맞춰 일어섰다 한다.":"They say white bones from a forsaken battlefield rose to the beat of a drum.","{0}초 안에 방 정리 {1}번 + 정예 {2}마리":"Clear {1} rooms + {2} elites within {0}s","쌍단검":"Twin Daggers","두 단검으로 가까운 적을 빠르게 벤다":"Slash nearby enemies rapidly with two daggers","달빛 아래 두 칼날이 엇갈리면 소리 없이 끝났다지.":"When two blades crossed beneath the moonlight, it ended without a sound.","그림자 건너기":"Shadow Crossing","가리킨 곳으로 순간이동, 도착 지점 {0}% 피해":"Teleport to the target, {0}% damage at arrival point","자객은 그림자에서 그림자로 건너뛰어 어느새 등 뒤에 선다지.":"They say an assassin leaps from shadow to shadow and is standing behind you before you know it.","표창":"Throwing Stars","빠른 표창 {0}발, 각 {1}% 피해":"{0} swift throwing stars, {1}% damage each","소매 속에서 번쩍인 쇠별 셋이 어둠을 갈랐다지.":"Three iron stars flashed from a sleeve and split the dark, so the tale goes.","그림자 두르기":"Shadow Cloak","{0}초 동안 적이 놓치고, 이동 +{1}%, 다음 공격은 치명타":"Enemies miss for {0}s, Move Speed +{1}%, next attack is a critical hit","숨을 죽이고 어둠에 몸을 섞으면 눈앞에 서도 보지 못한다지.":"Hold your breath and melt into the dark, and they say even one standing before you will not see you.","그림자 난도":"Shadow Slaughter","가까운 적 {0}명에게 차례로 날아가 각 {1}% 피해":"Dash through {0} nearby enemies in turn, {1}% damage each","한 줄기 검은 바람이 지나간 뒤에야 적들은 쓰러졌다지.":"Only after a single black wind had passed did the foes fall, so they say.","저주 스테이지 {0}번":"Cursed Stage {0} times","스토리 {0}층 도달 + 저주 스테이지 {1}번":"Reach Story Floor {0} + Cursed Stage {1} times","부적 던지기":"Talisman Throw","부적을 던져 적을 맞힌다":"Hurl a talisman to strike enemies","붉은 먹으로 쓴 부적 한 장이 칼보다 매서울 때가 있다지.":"At times, a single talisman inked in red is said to cut sharper than any blade.","화염 부적":"Flame Talisman","부딪히면 폭발 {0}% 피해 + 불태움":"Explodes on impact for {0}% damage + burn","주사로 불 화 자를 그리면 닿는 곳마다 불길이 일었다지.":"When the character for fire was drawn in cinnabar, flames rose wherever it touched, they say.","땅을 접어 걷는다는 도사의 비술, 천 리도 한걸음이라.":"A Taoist sage's secret art of folding the earth beneath his feet—a thousand li in a single step.","뇌우 부적":"Thunderstorm Talisman","번개가 적 {0}명에게 튀며 각각 {1}% 피해":"Lightning chains to {0} enemies, {1}% damage each","먹구름 낀 밤 도사가 부적을 사르면 번개가 줄줄이 내리꽂혔다지":"On a night of dark clouds, when the sage burned a talisman, lightning struck down one bolt after another, they say.","오행진":"Five Elements Array","가리킨 곳에 {0}초 동안 큰 진을 펼친다 (초당 {1}% 피해, 크게 느려짐)":"Spread a great array at the target for {0}s ({1}% damage per second, heavily slows)","오행의 기운으로 그은 진 안에선 요괴도 발이 무거워진다":"Within an array drawn with the energy of the five elements, even yokai grow heavy of foot.","스토리 {0}층 도달 + 스킬 {1}번 사용":"Reach Story Floor {0} + use skills {1} times","음양 구슬":"Yin-Yang Orb","흑백 구슬을 날려 적을 맞힌다":"Fling a black-and-white orb to strike enemies","흑과 백이 맞물려 도는 구슬에 음양사의 숨결이 깃들었다":"The breath of a yin-yang master dwells in this orb, black and white turning in each other's grip.","태극 구슬":"Taegeuk Orbs","{0}초 동안 흑백 구슬 {1}개가 주위를 돌며 피해를 준다 (각 {2}%)":"For {0}s, {1} black-and-white orbs circle you and deal damage ({2}% each)","흑백 두 빛이 얽혀 주인 곁을 맴도는 작은 태극이라지":"A tiny taegeuk, they say, of black and white light entwined, circling its master.","음양 반전":"Yin-Yang Reversal","주변에 {0}% 피해, 체력 {1}% 회복":"{0}% damage to nearby enemies, restore {1}% HP","음이 양이 되고 양이 음이 되니 상처도 뒤집힌다는 말이 있지":"When yin becomes yang and yang becomes yin, even wounds are turned over, so the saying goes.","식신 부르기":"Summon Shikigami","종이 식신 {0}마리를 {1}초 동안 부른다":"Summon {0} paper shikigami for {1}s","오려 낸 종이에 이름을 불러 넣으면 식신이 걸어 나온다지":"Call a name into a cut-out of paper, and a shikigami steps forth, they say.","태극파천":"Taegeuk Heaven-Splitter","가리킨 곳에 {0}초 뒤 거대한 폭발, {1}% 피해와 기절":"After {0}s, a massive explosion at the target: {1}% damage and stun","하늘과 땅이 갈라지는 소리가 나더니 태극이 터졌다고 한다":"They say a sound of heaven and earth splitting rang out, and then the taegeuk burst.","펫 {0}종":"{0} pet types","스토리 {0}층 도달 + 펫 {1}종 모으기":"Reach Story Floor {0} + collect {1} pet types","영혼 화살":"Spirit Arrow","영혼 화살을 쏘아 적을 맞힌다":"Fire a spirit arrow to strike enemies","죽은 이의 넋을 시위에 얹어 쏘면 길 잃은 혼이 길을 찾는다":"Set a dead soul upon the bowstring and loose it, and the lost spirit finds its way.","영호 소환":"Summon Spirit Tiger","영혼 호랑이를 {0}초 동안 부른다 (강함)":"Summon a spirit tiger for {0}s (powerful)","산신의 곁을 지키던 영험한 호랑이 넋이 부름에 응한다":"The sacred tiger spirit that once guarded the mountain god's side answers the call.","영조 소환":"Summon Spirit Birds","멀리서 쏘는 영혼 새 {0}마리를 {1}초 동안 부른다":"Summon {0} ranged spirit birds for {1}s","산 너머 먼 곳까지 눈 밝은 영혼 새가 날아 적을 쫓는다지":"Spirit birds with keen eyes fly beyond the mountains to hunt down foes, they say.","영혼 연결":"Spirit Link","체력 {0}% 회복, 부림 {1}초 동안 강화 (+{2}%)":"Restore {0}% HP, empower your summons for {1}s (+{2}%)","부리는 이와 부림받는 넋이 한 줄 실로 이어져 숨을 나눈다":"Master and bound soul are joined by a single thread, sharing one breath.","사신수 강림":"Descent of the Four Guardians","청룡·백호·주작·현무를 {0}초 동안 부른다":"Summon the Azure Dragon, White Tiger, Vermilion Bird, and Black Tortoise for {0}s","동서남북 네 방위를 지키는 신령이 한자리에 내려선다":"The spirits who guard the four directions—east, west, south, and north—descend upon a single spot.","스토리 {0}층 도달 + 정예 {1}마리":"Reach Story Floor {0} + defeat {1} elites","쌍도끼":"Twin Axes","양손의 도끼를 휘둘러 가까운 적을 벤다":"Swing your axes to cleave nearby enemies","산중 나무꾼 못지않게 거친 사내가 양손에 도끼를 쥐었다":"A man as rough as any mountain woodcutter grips an axe in each hand.","도끼 던지기":"Axe Throw","꿰뚫는 도끼를 던져 {0}% 피해":"Hurl a piercing axe for {0}% damage","던진 도끼가 바람을 가르고 요괴의 뼈마디를 꿰뚫는다":"The hurled axe splits the wind and pierces the yokai to the bone.","도약 내려찍기":"Leaping Slam","가리킨 곳으로 뛰어올라 착지하며 {0}% 피해와 기절":"Leap to the target area and land for {0}% damage and a stun","산비탈을 박차고 솟은 사내가 땅이 울리도록 내려앉았다":"Kicking off the mountainside, the man soared, then crashed down until the earth rang.","광폭화":"Berserk","{0}초 동안 공격력 +{1}%, 공격 속도 +{2}%, 입힌 피해의 {3}%만큼 체력 회복":"For {0}s: attack +{1}%, attack speed +{2}%, heal {3}% of damage dealt","눈이 붉게 뒤집히면 사내는 아픔도 두려움도 잊는다고 한다":"They say that once his eyes roll red, the man forgets both pain and fear.","피의 회오리":"Blood Whirlwind","{0}초 동안 회전하며 {1}번 각 {2}% 피해, 받는 피해 -{3}%":"Spin for {0}s, hitting {1} times for {2}% damage each; damage taken -{3}%","도끼날이 붉은 바람을 일으키니 가까이 선 자가 없었다":"The axe blades stirred a crimson wind, and none dared stand close.","쌍월도":"Twin Crescent Blades","두 자루 월도로 가까운 적을 벤다":"Slash nearby enemies with two crescent blades","초승달 닮은 두 자루 칼이 달빛 아래 춤을 춘다지":"Two blades shaped like crescent moons are said to dance beneath the moonlight.","초승달 검기":"Crescent Wave","꿰뚫는 초승달 검기로 {0}% 피해":"Piercing crescent sword energy deals {0}% damage","칼끝에서 풀려난 달빛 한 줄기가 어둠을 가른다":"A single ray of moonlight, freed from the blade's tip, cleaves the dark.","월광 보법":"Moonlight Step","가리킨 곳으로 미끄러지며 지나간 적에게 {0}% 피해, 그동안 무적":"Glide to the target area, dealing {0}% damage to enemies passed; invincible meanwhile","달빛 위를 걷듯 스치니 베인 줄도 모르고 쓰러진다지":"They pass as if walking on moonlight, and foes fall without knowing they were cut.","만월":"Full Moon","주변 {0}% 피해, 적 {1}초 동안 느려짐":"{0}% damage around you; enemies slowed for {1}s","보름달이 차오르는 밤엔 검희의 칼도 가장 환히 빛난다":"On nights when the full moon swells, Geomhui's blade shines brightest.","월하난무":"Moonlit Frenzy","적 {0}명에게 차례로 베어들고 마지막에 만월 폭발":"Slash {0} enemies in turn, then end with a Full Moon explosion","달 아래 열 명을 차례로 베고 끝에 보름달을 터뜨린다":"Beneath the moon she cuts down ten in turn, then bursts the full moon at the end.","뇌전 언월도":"Thunder Glaive","번개 서린 언월도로 가까운 적을 벤다":"Slash nearby enemies with a lightning-wreathed glaive","푸른 번개가 날을 타고 흐르는 장군의 큰 칼이다":"The general's great blade, with blue lightning flowing along its edge.","뇌창":"Thunder Spear","번개 창이 직선으로 날아가 {0}% 피해":"A lightning spear flies in a straight line for {0}% damage","하늘이 내려 던진 번개 창 하나가 한 줄로 요괴를 꿰뚫는다":"A lightning spear hurled down from the heavens pierces the yokai in a single line.","벼락 강림":"Lightning Descent","가리킨 곳에 벼락, {0}% 피해와 {1}초 기절":"Lightning strikes the target area for {0}% damage and a {1}s stun","장군이 칼을 치켜들자 맑은 하늘에서 벼락이 떨어졌다":"When the general raised his blade, lightning fell from a clear sky.","천둥 갑옷":"Thunder Armor","{0}초 동안 받는 피해 -{1}%, 주변 적에게 초당 {2}% 감전":"For {0}s: damage taken -{1}%, shock nearby enemies for {2}% per second","우레 소리가 몸에 감겨 쇠 갑옷보다 단단히 지켜 준다":"The roar of thunder wraps around the body, guarding it better than iron armor.","뇌신강림":"Thunder God's Descent","방 전체에 벼락 {0}번, 각 {1}% 피해":"Lightning strikes the whole room {0} times for {1}% damage each","뇌신이 노하자 팔도 하늘이 갈라지고 벼락이 비처럼 쏟아졌다":"When the Thunder God raged, the skies over all eight provinces split and lightning poured down like rain.","푸른 여우불을 날려 적을 태운다":"Hurl blue foxfire to burn enemies","구미호가 입에 문 여우구슬에서 푸른 불꽃이 피어난다":"Blue flames bloom from the fox bead the gumiho holds in her mouth.","사슬을 휘둘러 가까운 적을 친다.":"Swing a chain to strike nearby enemies.","저승차사의 사슬에 묶인 혼은 이승으로 돌아가지 못한다고 하지.":"A soul bound by the jeoseung saja's chain can never return to this world, they say.","사슬 당기기":"Chain Pull","사슬을 던져 맞은 적을 끌어오고 {0}% 피해":"Throw a chain to pull in the enemy hit and deal {0}% damage","던진 사슬이 한 번 감기면 이름 불린 혼은 끌려오고 만다.":"Once the thrown chain coils, the soul whose name is called is dragged in.","명부 기록":"Ledger Entry","가리킨 곳에 표식, {0}초 동안 초당 {1}% 피해":"Mark the target area for {0}s, dealing {1}% damage per second","명부에 이름이 오른 자는 먹물이 마르기 전에 저승길에 선다.":"Whoever's name is written in the ledger stands on the road to the underworld before the ink dries.","혼 거두기":"Soul Harvest","주변 {0}% 피해, 맞힌 적마다 체력 {1}% 회복":"{0}% damage around you; heal {1}% HP per enemy hit","차사가 낫을 휘두르면 흩어진 혼이 그의 품으로 모여든다지.":"When the reaper swings his scythe, scattered souls are said to gather into his arms.","저승문":"Underworld Gate","가리킨 곳에 {0}초 동안 저승문 (초당 {1}%, 체력 {2}% 이하 적 {3}% 확률 즉사)":"Open an Underworld Gate at the target area for {0}s ({1}% per second; enemies below {2}% HP have a {3}% chance of instant death)","닫힌 저승문이 열리면 목숨 얼마 안 남은 자부터 빨려 든다.":"When the shut gate of the underworld opens, those with little life left are drawn in first.","물결 베기":"Wave Slash","칼을 휘둘러 앞의 적을 물결처럼 벤다.":"Swing your blade to cut down enemies ahead like a rolling wave.","수군장의 칼끝이 지나간 자리엔 파도 같은 흔적만 남았다.":"Where the naval commander's blade passed, only a trace like a wave remained.","물살 가르기":"Tide Cleave","물살처럼 돌진하며 {0}% 피해":"Charge like a current, dealing {0}% damage","물살을 타고 적진을 가르는 수군장의 배는 멈출 줄 몰랐다.":"Riding the current through the enemy ranks, the commander's ship knew no stopping.","거북 방패":"Turtle Shield","{0}초 동안 받는 피해 -{1}% + 보호막 {2}%":"Damage taken -{1}% for {0}s + {2}% shield","거북 등딱지처럼 단단한 방패는 왜적의 칼도 튕겨 냈다지.":"Hard as a turtle's shell, the shield is said to have turned aside even the invaders' blades.","소용돌이":"Whirlpool","{0}초 동안 내 주변 소용돌이 (초당 {1}%, 느려짐)":"Whirlpool around you for {0}s ({1}% per sec, slows)","바다가 성이 나면 소용돌이가 일어 배도 사람도 삼킨다 했다.":"When the sea grows wrathful, whirlpools rise and swallow ships and men alike.","거북선 포격":"Turtle Ship Barrage","적에게 포탄 {0}발, 각 {1}%":"{0} cannonballs at enemies, {1}% each","거북선 용머리에서 불을 뿜자 온 바다가 화약 내로 가득했지.":"When fire spat from the turtle ship's dragon head, the whole sea reeked of gunpowder.","사냥 화살":"Hunting Arrow","가까운 적을 향해 화살을 쏜다.":"Fire an arrow at a nearby enemy.","매사냥꾼의 화살은 바람 소리보다 먼저 날아간다 했지.":"They say the falconer's arrow flies ahead of the sound of the wind.","매 날리기":"Release Hawks","사냥매 {0}마리를 {1}초 동안 부름":"Summon {0} hunting hawks for {1}s","휘파람 한 번이면 사냥매가 구름을 뚫고 내려온다 하더라.":"One whistle, and the hunting hawks are said to pierce the clouds and descend.","연달아 쏘기":"Rapid Fire","화살 {0}발, 각 {1}%":"{0} arrows, {1}% each","시위를 놓는 손이 보이지 않아 화살이 줄지어 날았다 하지.":"The hand releasing the string could not be seen, and the arrows flew in a line.","올가미 덫":"Snare Trap","가리킨 곳에 {0}초 동안 덫 (크게 느려짐, 초당 {1}%)":"Trap at target spot for {0}s (heavy slow, {1}% per sec)","산짐승도 요괴도 올가미 줄에 발이 걸리면 도망치지 못했지.":"Beast or yokai, once a foot caught the snare, none could escape.","매의 폭풍":"Hawk Storm","{0}초 동안 따라가는 화살 {1}발, 각 {2}%":"{1} homing arrows over {0}s, {2}% each","하늘이 매 떼로 어두워지더니 화살이 비처럼 쏟아졌다더라.":"The sky darkened with a flock of hawks, and arrows poured down like rain.","백호 언월도":"White Tiger Glaive","언월도를 크게 휘둘러 앞의 적을 벤다.":"Swing the glaive wide to cut down enemies ahead.","백호신장이 쥔 언월도는 달빛처럼 희고 호랑이 발톱처럼 날카롭다.":"The glaive in the White Tiger General's grip is pale as moonlight and sharp as a tiger's claw.","백호 돌격":"White Tiger Charge","돌진 {0}% + 끝에 {1}% 폭발, 무적":"Charge for {0}% + {1}% blast at the end, invincible","흰 호랑이가 내달리면 산도 길을 비켜 주었다고 전하지.":"It is told that when the white tiger ran, even mountains made way.","백호의 포효":"White Tiger's Roar","넓게 {0}% + {1}초 기절":"Wide area {0}% + {1}s stun","백호의 포효가 골짜기를 울리면 요괴도 다리가 풀렸다 하지.":"When the White Tiger's roar echoed through the valley, even yokai went weak at the knees.","백호 혼령":"White Tiger Spirit","백호 혼령을 {0}초 동안 부름":"Summon the White Tiger Spirit for {0}s","백호의 옛 혼령이 신장의 부름에 안개 속에서 걸어 나왔다.":"At the General's call, the White Tiger's ancient spirit strode out of the mist.","백호신 강림":"White Tiger Descent","{0}초 동안 공격력 +{1}%·공격 속도 +{2}%, 주변을 {3}번 각 {4}%":"For {0}s: attack +{1}%, attack speed +{2}%, strike surroundings {3} times, {4}% each","서쪽의 수호신이 몸에 내리니 신장의 두 눈이 금빛으로 타올랐다.":"As the guardian of the west descended upon him, the General's eyes blazed gold.","주작 불씨":"Vermilion Ember","가까운 적을 향해 불씨를 날린다.":"Hurl an ember at a nearby enemy.","주작의 날갯짓에서 떨어진 불씨는 꺼지지 않고 무녀 곁을 맴돈다.":"Embers shed from the Vermilion Bird's wingbeats never die out, but drift around the shaman.","주작 깃털":"Vermilion Feather","따라가는 불깃털 {0}개, 각 {1}% + 불태움":"{0} homing fire feathers, {1}% each + burn","주작이 깃을 털자 붉은 깃털마다 불이 붙어 적을 좇았다지.":"When the Vermilion Bird shook its plumage, every red feather caught fire and chased the foe.","불사의 날개":"Wings of Rebirth","체력 {0}% 회복 + {1}초 무적":"Restore {0}% HP + {1}s invincibility","재가 된 새가 다시 날아오르듯 무녀도 불길 속에서 일어선다.":"Like a bird turned to ash taking wing again, the shaman rises from the flames.","화염 방울진":"Bell of Flames","가리킨 곳에 {0}초 동안 불의 진 (초당 {1}%)":"Fire formation at target spot for {0}s ({1}% per sec)","무녀가 방울을 울리며 춤추면 땅에 붉은 불의 진이 그려졌다.":"As the shaman danced, ringing her bells, a crimson formation of fire was traced upon the ground.","주작 강림":"Vermilion Bird Descent","적에게 불벼락 {0}번 각 {1}% + 체력 {2}% 회복":"{0} fire bolts at enemies, {1}% each + restore {2}% HP","남쪽 하늘이 갈라지고 주작이 내린 불벼락이 온 땅을 태웠다.":"The southern sky split open, and the fire the Vermilion Bird sent down scorched the whole land.","쇠스랑 찍기":"Pitchfork Strike","쇠스랑을 내리찍어 앞의 적을 친다.":"Slam the pitchfork down on the enemy ahead.","논밭 갈던 쇠스랑도 의병의 손에 들리면 창이 되었다지.":"They say even a pitchfork that tilled the fields became a spear in a righteous soldier's hand.","논두렁 돌진":"Paddy Dash","앞으로 돌진하며 {0}% 피해":"Dash forward, dealing {0}% damage","논두렁을 달리던 다리 힘으로 돌쇠는 적진까지 단숨에 뛰었다.":"With the legs that once raced along the paddy ridges, Dolsoe leapt into the enemy ranks in a single bound.","쇠스랑 휘돌리기":"Pitchfork Whirl","주변 적에게 {0}% 피해":"{0}% damage to nearby enemies","쇠스랑을 휘휘 돌리면 볏단 베듯 적이 나가떨어졌다 하지.":"Spin the pitchfork round and round, and the foes fell like cut sheaves of rice.","막걸리 한 사발":"Bowl of Makgeolli","체력 {0}% 회복 + {1}초 동안 공격력 +{2}%":"Restore {0}% HP + {2}% attack for {1}s","농사일 끝에 들이켜는 한 사발에 없던 힘도 솟는다 했지.":"A bowl gulped down after the farm work, they say, brings strength from nowhere.","의병 봉기":"Righteous Uprising","의병 {0}명을 {1}초 동안 부름":"Summon {0} militiamen for {1}s","나라가 어지러우면 호미 든 이웃들이 하나둘 모여들었다.":"When the land fell into chaos, neighbors with hoes in hand gathered one by one.","육모방망이":"Hexagonal Truncheon","방망이를 휘둘러 가까운 적을 친다":"Swing the truncheon at nearby enemies","포졸의 허리춤에서 떠난 적 없는 여섯 모 난 몽둥이라.":"A six-sided club that has never left a constable's waist.","포승줄 던지기":"Rope Throw","줄을 던져 {0}% 피해 + {1}초 기절":"Throw a rope for {0}% damage + {1}s stun","한번 걸리면 도깨비도 풀지 못한다던 포도청의 붉은 줄이다.":"The red cord of the constabulary—once caught, not even a dokkaebi can break free.","게 섰거라!":"Halt!","포졸이 외치면 달아나던 놈도 발이 땅에 붙는다지.":"When a constable shouts, even a fleeing rogue's feet are rooted to the ground.","순라 돌기":"Night Patrol","{0}초 동안 이동 속도 +{1}%, 받는 피해 -{2}%":"Move speed +{1}%, damage taken -{2}% for {0}s","밤길을 도는 순라꾼의 발걸음은 귀신도 피해 갔다 한다.":"Even ghosts, they say, stepped aside from the footsteps of the night watchman.","포도청 출동":"Constabulary Dispatch","적에게 방망이를 {0}번 내려치기, 각 {1}% 피해":"Strike the enemy {0} times with the truncheon, {1}% damage each","북소리 울리면 포도청 문이 열리고 포졸들이 쏟아졌지.":"When the drum sounded, the constabulary gates flew open and constables poured out.","약초를 던져 적을 맞힌다":"Throw herbs at enemies","산을 오르내리며 캔 풀뿌리가 가득 든 낡은 주머니다.":"A worn pouch full of roots dug up while wandering the mountains.","쑥 연기":"Mugwort Smoke","{0}초 동안 연기를 피워 초당 {1}% 피해, 적을 느리게 함":"Release smoke for {0}s, dealing {1}% damage per second and slowing enemies","쑥을 태운 연기는 잡귀를 쫓고 독한 기운도 흩는다 했다.":"The smoke of burning mugwort drives off lesser spirits and scatters foul vapors.","독초 세 갈래":"Triple Poison Herb","독초 {0}발 각 {1}% 피해 + 중독":"{0} poison herbs, {1}% damage each + poison","뿌리 셋 갈라진 독초는 한 모금에 범도 눕힌다 하더라.":"A poison herb with three-forked roots, they say, fells even a tiger in a single sip.","인삼 달인 물":"Ginseng Decoction","백 년 묵은 산삼을 달인 물은 죽다 산 이도 일으킨다.":"Water simmered from hundred-year wild ginseng can raise even one who has crawled back from death.","백초 비":"Hundred-Herb Rain","약초 비 {0}번 각 {1}% 피해, 내 체력 {2}% 회복":"{0} herb rains, {1}% damage each, restore {2}% HP","온갖 풀잎이 비처럼 쏟아지니 상처마저 아물었다는 전설이다.":"Legend tells of leaves of every herb pouring down like rain, so that even wounds closed.","중거리":"Mid-Range","도끼를 던져 적을 맞힌다":"Throw an axe at enemies","나무 베던 손도끼도 던지면 날아가 적의 뼈를 가른다.":"Even a woodcutter's hatchet, once thrown, flies on to split an enemy's bones.","통나무 굴리기":"Log Roll","꿰뚫는 통나무 {0}% 피해 + 밀쳐냄":"Piercing log, {0}% damage + knockback","산비탈에서 굴러 내린 통나무에 호랑이도 비켜섰다 한다.":"They say even tigers stepped aside from a log rolling down the mountain slope.","도끼 회오리":"Axe Whirlwind","주변에 {0}% 피해를 {1}번 줌":"Deal {0}% damage {1} times around you","도끼를 휘두르면 바람이 일어 낙엽도 적도 흩날린다.":"Swing the axe and the wind rises, scattering fallen leaves and foes alike.","산사람 근성":"Mountain Grit","보호막 {0}% + {1}초 동안 받는 피해 -{2}%":"{0}% shield + damage taken -{2}% for {1}s","산에서 자란 몸은 웬만한 매질엔 꿈쩍도 않는 법이지.":"A body raised in the mountains won't flinch at an ordinary beating.","금도끼 은도끼":"Golden Axe, Silver Axe","금·은 도끼 {0}개를 사방으로 던져 각 {1}% 피해":"Hurl {0} gold and silver axes in all directions, {1}% damage each","산신령이 건넨 금도끼와 은도끼가 사방에서 날아든다.":"The gold and silver axes offered by the mountain spirit fly in from every side.","쌍검 춤":"Twin Blade Dance","쌍검으로 가까운 적을 벤다":"Slash nearby enemies with twin swords","두 자루 칼이 나비처럼 날면 구경하던 이도 넋을 잃었다.":"When the two blades fluttered like butterflies, even the onlookers were left entranced.","꽃잎 걸음":"Petal Step","순간이동 + 그 자리에 {0}% 피해":"Teleport + {0}% damage at the spot","꽃잎 지듯 사뿐히 걸으면 어느새 적의 코앞에 서 있다.":"Step light as a falling petal, and you stand before your foe before they know it.","칼춤 연무":"Sword Dance Mist","주변을 {0}번 베기, 각 {1}% 피해":"Slash around {0} times, {1}% damage each","소맷자락 따라 칼빛이 번지면 연무처럼 아득해진다.":"As blade-light trails the sleeve, all fades like drifting mist.","부채 가림":"Fan Veil","{0}초 무적 + {1}초 동안 공격 속도 +{2}%":"{0}s invincible + {2}% attack speed for {1}s","활짝 편 부채 뒤로 모습을 감추면 칼날도 비껴간다.":"Hide behind the opened fan, and even blades glance away.","진주성 검무":"Jinju Fortress Sword Dance","적 사이를 넘나들며 {0}번 베기, 각 {1}% 피해":"Weave through enemies, slashing {0} times, {1}% damage each","진주성에서 왜장을 안고 뛰어든 논개의 넋이 깃든 춤이라.":"A dance haunted by the spirit of Nongae, who leapt into the river clasping the enemy general at Jinju Fortress.","방울 소리의 기운을 날려 적을 맞힌다":"Hurl the energy of the bell's chime at enemies","무당이 흔드는 방울이 울리면 귀신이 먼저 고개를 든다.":"When the shaman's bells ring, the ghosts are first to raise their heads.","화랑 검":"Hwarang Sword","검으로 가까운 적을 벤다":"Slash nearby enemies with the sword","신라 화랑이 허리에 차고 산천을 누비던 곧은 칼이다.":"A straight blade the Silla Hwarang wore at the waist as they roamed mountains and rivers.","임전무퇴":"Never Retreat in Battle","{0}초 동안 공격력 +{1}%, 받는 피해 -{2}%":"{0}s: attack +{1}%, damage taken -{2}%","싸움에 나서면 물러서지 않는다는 화랑의 세속오계다.":"One of the Hwarang's Five Precepts: once in battle, never step back.","말발굽 돌격":"Hoofbeat Charge","사다함이 말을 달려 적진으로 뛰어들던 기세 그대로다.":"The very fury of Sadaham, spurring his horse into the enemy lines.","풍월 검기":"Wind-Moon Sword Qi","적을 꿰뚫는 검기 {0}발, 각 {1}%":"{0} sword qi blasts pierce enemies, {1}% each","풍월을 읊조리며 휘두르면 검기가 바람처럼 갈라 나간다지.":"Chant of wind and moon as you swing, and the sword qi parts the air like a gale.","신라의 별":"Star of Silla","별빛이 {0}번 떨어져 각 {1}%":"Starlight falls {0} times, {1}% each","새벽 하늘의 별이 화랑의 칼끝 따라 쏟아졌다고 전한다.":"They say the stars of the dawn sky poured down along the Hwarang's blade tip.","마패 치기":"Mapae Strike","마패로 가까운 적을 내려친다.":"Strike nearby enemies with the mapae.","임금이 내린 마패, 말 대신 악당의 머리를 먼저 울린다.":"The king's mapae—before any horse, it rings a villain's head.","암행어사 출두야!":"Secret Inspector Arrives!","주변 적을 {0}초 기절시키고 {1}% 피해":"Stun nearby enemies for {0}s and deal {1}% damage","'출두야!' 외침 한마디에 탐관오리의 다리가 풀렸다지.":"At a single cry of \"Chuldu-ya!\", the corrupt official's legs gave out.","마패 빛":"Mapae Light","적을 꿰뚫는 빛 {0}%":"Piercing light, {0}% damage","마패에 새긴 말이 빛으로 달려 어둠을 뚫는다지.":"The horse engraved on the mapae gallops forth as light, piercing the dark.","변복 잠행":"Disguised Sneak","{0}초 동안 몸을 숨기고, 다음 공격은 치명타, 이동 속도 +{1}%":"Hide for {0}s; next attack is a critical hit; move speed +{1}%","남루한 옷 한 벌이면 어사도 길손으로 감쪽같이 사라지지.":"In a set of ragged clothes, even an inspector vanishes into a mere wayfarer.","역졸 총출동":"Runners Mobilized","역졸 {0}명을 {1}초 동안 부리고, 적에게 낙인 {2}번 각 {3}%":"Command {0} runners for {1}s; brand enemies {2} times, {3}% each","마패를 높이 들면 역졸들이 사방에서 몰려든다지.":"Raise the mapae high, and the runners rush in from every side.","북장단":"Drum Rhythm","북을 두드려 가까운 적을 친다.":"Beat the drum to strike nearby enemies.","북채 한 번에 장단이 터지면 잡귀도 어깨를 들썩인다지.":"When one stroke of the drumstick bursts into rhythm, even lesser spirits sway their shoulders.","진양조":"Jinyangjo","느린 소리가 서린 자리를 {0}초간 만들어 초당 {1}% 피해, 적 느려짐":"Create a zone of slow sound for {0}s: {1}% damage per second, slows enemies","느릿한 진양조 가락에 산도 숨을 늦춘다고 하지.":"They say even the mountains slow their breath to the languid jinyangjo tune.","휘모리":"Hwimori","빠른 장단 {0}발, 각 {1}%":"{0} rapid beats, {1}% each","휘모리장단이 몰아치면 귀신도 박자를 놓친다지.":"When the hwimori rhythm storms in, even ghosts lose the beat.","얼씨구!":"Eolssigu!","{0}초 동안 공격 속도 +{1}%, 체력 {2}% 회복":"{0}s: attack speed +{1}%, restore {2}% HP","추임새 한마디에 지친 몸도 어깨춤이 절로 난다지.":"At a single cheer, even a weary body breaks into a shoulder dance.","한바탕 판소리":"Grand Pansori","온 방에 울리는 소리 {0}%, {1}초 기절":"Sound resounds through the room, {0}% damage, {1}s stun","한바탕 소리가 터지면 온 집이 들썩이고 귀신이 넋을 잃지.":"When the great song bursts forth, the whole house shakes and ghosts lose their wits.","대장군 창":"General's Spear","창으로 가까운 적을 찌른다.":"Thrust at nearby enemies with the spear.","고구려 대장군이 쥔 창은 수나라 군사를 꿰뚫었다지.":"The spear of the Goguryeo grand general is said to have pierced the Sui army.","살수 대첩":"Battle of Salsu","물살이 서린 자리를 {0}초간 만들어 초당 {1}% 피해, 적 느려짐, 밀쳐냄":"Create a rushing-water zone for {0}s: {1}% damage per second, slows and knocks back enemies","살수의 강물을 터뜨려 수나라 대군을 휩쓸었다고 전한다.":"They say the river Salsu was unleashed and swept away the great Sui host.","철기 돌격":"Iron Cavalry Charge","무적 상태로 돌진해 {0}%":"Charge while invincible for {0}%","철갑 두른 말들이 달려 나가면 막을 자가 없었다지.":"When the armored horses thundered forth, none could stand in their way.","고구려 군단":"Goguryeo Legion","고구려 병사 {0}명을 {1}초 동안 부린다":"Command {0} Goguryeo soldiers for {1}s","깃발 아래 고구려 병사들이 땅에서 일어선다고 하지.":"Beneath the banner, Goguryeo soldiers are said to rise from the earth.","여수장우중문시":"Poem to General Yu Zhongwen","적 장수를 꾸짖는 시: 온 방 {0}%, {1}초 동안 공격력 +{2}%":"A poem rebuking the enemy general: {0}% to the whole room, ATK +{2}% for {1}s","붓끝으로 적장을 꾸짖은 시 한 수가 십만 대군을 물렸다지.":"A single poem, brushed to scold the enemy general, is said to have turned back a hundred thousand troops.","햇살 화살":"Sunray Arrow","햇살 화살을 쏜다.":"Fire a sunray arrow.","해모수가 쏜 햇살은 어둠 속 요괴의 눈을 먼저 태웠다지.":"The sunlight Haemosu loosed is said to have scorched the eyes of yokai in the dark first.","오룡거 질주":"Five-Dragon Chariot Dash","다섯 용 수레로 돌진해 {0}%":"Charge in a five-dragon chariot for {0}%","다섯 용이 끄는 수레가 하늘길을 내달렸다고 전한다.":"They say the chariot drawn by five dragons raced along the road of heaven.","태양 화살비":"Sun Arrow Rain","햇살 화살 {0}발, 각 {1}%":"{0} sunray arrows, {1}% each","해가 쏟아내는 빛줄기가 비 되어 내린다고 하지.":"The beams the sun pours out are said to fall like rain.","천제의 가호":"Heavenly Emperor's Favor","{0}초 동안 공격력 +{1}%, 보호막 {2}%":"ATK +{1}% and {2}% shield for {0}s","천제의 아들에게 하늘이 내려준 가호가 몸을 감싼다지.":"The protection Heaven granted the Heavenly Emperor's son is said to wrap around his body.","하늘 문 열림":"Gates of Heaven Open","하늘에서 햇빛 기둥 {0}번, 각 {1}%":"{0} sunlight pillars from the sky, {1}% each","하늘 문이 열리면 햇빛 기둥이 땅을 내리꽂았다지.":"When the gates of heaven opened, pillars of sunlight are said to have struck down upon the earth.","연습장 허수아비 {0}번 쓰러뜨리기":"Defeat Training Ground scarecrows {0} times","스토리 전체 클리어":"Clear the entire story","??? (숨은 영웅)":"??? (Hidden Hero)","지푸라기 주먹":"Straw Fist","짚으로 만든 주먹으로 가까운 적을 친다.":"Strike nearby enemies with a fist of straw.","볏짚 속에 든 건 설움뿐, 그래도 주먹은 제법 맵다지.":"Only sorrow is stuffed inside the straw, yet the fist hits plenty hard, they say.","짚단 날리기":"Straw Bundle Toss","짚단 {0}발, 각 {1}%":"{0} straw bundles, {1}% each","묶은 짚단을 풀어 던지면 바람 타고 날카롭게 날아간다지.":"Hurled loose, the bound straw is said to ride the wind and fly sharp.","허수아비 바꿔치기":"Scarecrow Swap","순간이동, 떠난 자리에서 미끼가 터져 {0}%":"Teleport; a decoy left behind explodes for {0}%","논두렁 허수아비가 대신 서고 장군은 어느새 저만치 있지.":"A scarecrow from the paddy ridge stands in his place, and the general is already far off.","백 번 쓰러져도":"Though Felled a Hundred Times","체력 {0}% 회복, {1}초 동안 받는 피해 -{2}%":"Restore {0}% HP; damage taken -{2}% for {1}s","백 번 쓰러져도 짚 한 줌 추스르면 다시 일어난다지.":"Even felled a hundred times, gather a handful of straw and he rises again, they say.","허수아비 군단":"Scarecrow Legion","허수아비 병사 {0}명을 {1}초 동안 부린다":"Command {0} scarecrow soldiers for {1}s","들판의 허수아비들이 장군 부름에 줄지어 걸어 나온다지.":"At the general's call, the scarecrows of the field are said to march out in rows.","스토리 전체 완료":"Story fully completed","스토리 전체 완료 + 무한의 방 {0}번째 방 + 보스 레이드 완료":"Complete the entire story + reach Endless Rooms room {0} + complete Boss Raid","근접/원거리":"Melee/Ranged","늑대인간":"Werewolf","늑대 발톱":"Wolf Claw","여우 구슬":"Fox Bead","발톱":"Claw","발톱으로 가까운 적을 할퀸다.":"Slash nearby enemies with claws.","고양이 발톱 같지만 요괴 가죽도 단번에 긁어낸다지.":"It looks like a cat's claw, yet it is said to rake through yokai hide in one stroke.","야성의 할퀴기":"Feral Slash","돌진하며 할퀴어 {0}% 피해":"Dash and slash for {0}% damage","들짐승의 피가 끓으면 발톱이 먼저 앞서 나간다지.":"When the blood of the wild beast boils, the claws are said to strike first.","달밤 도약":"Moonlit Leap","가리킨 곳으로 뛰어올라 착지 시 {0}% + 기절":"Leap to the target spot; landing deals {0}% + stun","보름달 밤이면 담장 위도 한달음에 넘어간다지.":"They say that on a full-moon night, even a high wall is cleared in a single bound.","울부짖음":"Howl","주변 적을 {0}초 동안 겁먹어 느려지게 하고, {1}초 동안 공격력 +{2}%":"Frightens nearby enemies, slowing them for {0}s. ATK +{2}% for {1}s","산중 호랑이를 닮은 울음 한 번에 숲의 짐승이 모두 숨을 죽였다지":"One cry like a mountain tiger's, and every beast in the forest held its breath.","야수 해방":"Beast Unleashed","{0}초 동안 공격력 +{1}%, 공격 속도 +{2}%, 흡혈 {3}%. 주변에 여우불 {4}개가 맴돈다":"For {0}s: ATK +{1}%, Attack Speed +{2}%, lifesteal {3}%. {4} foxfires orbit you.","묶어 둔 짐승의 넋을 풀자 여우불이 달무리처럼 몸을 감쌌다지":"Once the bound beast's spirit was freed, foxfire wrapped around the body like a halo around the moon.","먹물 요괴":"Ink Yokai","피박쥐":"Blood Bat","해골 궁수":"Skeleton Archer","돌 도깨비":"Stone Dokkaebi","그림자 자객":"Shadow Assassin","꼬마 도깨비":"Little Dokkaebi","꼭두 인형":"Kkokdu Puppet","종이 귀신":"Paper Ghost","장승 요괴":"Jangseung Yokai","독두꺼비":"Poison Toad","각시탈 원귀":"Gaksital Vengeful Spirit","솟대 까마귀":"Sotdae Crow","둔갑 너구리":"Shapeshifting Raccoon Dog","저승 염라 사자":"Yeomra's Jeoseung Saja","돌 수문장":"Stone Gatekeeper","이무기":"Imugi","불가사리":"Bulgasari","장산범":"Jangsanbeom","어둑시니":"Eodeoksini","강철이":"Gangcheori","그슨대":"Geuseundae","두억시니":"Dueoksini","외다리 도깨비":"One-Legged Dokkaebi","박쥐 요괴왕":"Bat Yokai King","두더지 장군":"Mole General","객귀":"Gaekgwi","도깨비불 무리":"Dokkaebi Fire Swarm","석장승":"Stone Jangseung","동장군":"General Winter","설귀":"Snow Ghost","백곰 신장":"White Bear Guardian","빙호":"Ice Tiger","서리 늑대 우두머리":"Frost Wolf Alpha","고드름 궁수 귀신":"Icicle Archer Ghost","눈 도깨비":"Snow Dokkaebi","서리 학":"Frost Crane","성난 조왕신":"Wrathful Jowangsin","불개":"Bulgae","쇠도깨비 대장장이":"Iron Dokkaebi Smith","화차 귀신":"Hwacha Ghost","용암 두꺼비":"Lava Toad","대장장이 원귀":"Smith's Vengeful Spirit","화조":"Fire Bird","왕지네":"Giant Centipede","거미 여인":"Spider Woman","구렁이":"Great Serpent","달걀귀신":"Egg Ghost","버섯 요괴":"Mushroom Yokai","거머리 요괴":"Leech Yokai","독두꺼비 장군":"Poison Toad General","망량":"Mangryang","강림도령":"Gangnim Doryeong","우두마면":"Udumamyeon","저승 판관":"Jeoseung Judge","해치 수문장":"Haetae Gatekeeper","원귀 장수":"Vengeful General","손각시":"Songaksi","몽달귀신":"Mongdal Ghost","처녀귀신":"Maiden Ghost","저승 문지기 거인":"Underworld Gatekeeper Giant","마을 뒷산, 오래된 무덤 석굴. 돌 틈마다 도깨비불이 깜빡인다.\n반디: \"첫째 장의 냄새가 나. 아주 가까워.\"\n달래 할멈: \"첫째 장은 그림자 도깨비 왕이 직접 쥐고 있다. 졸개들이 석굴 곳곳을 지키고 있을 게다.\"\n달래 할멈: \"등불을 꺼뜨리지 마라. 이 아래 어둠은 사람의 이름부터 잊게 만드니.\"\n나: \"이름을 잊는다고요?\"\n달래 할멈: \"다녀오면 알려 주마. 어서 가거라.\"":"The old tomb grotto on the hill behind the village. Dokkaebi fire flickers in every crack of the stone.\nBandi: \"I can smell the first chapter. It's very close.\"\nGrandma Dallae: \"The Shadow Dokkaebi King holds the first chapter himself. His minions will be guarding every corner of the grotto.\"\nGrandma Dallae: \"Don't let your lantern go out. The darkness down there makes people forget their own names first.\"\nMe: \"Forget their names?\"\nGrandma Dallae: \"I'll tell you when you come back. Now go.\"","해설":"Narration","마을 뒷산, 오래된 무덤 석굴. 돌 틈마다 도깨비불이 깜빡인다.":"The old tomb grotto on the hill behind the village. Dokkaebi fire flickers in every crack of the stone.","첫째 장의 냄새가 나. 아주 가까워.":"I can smell the first chapter. It's very close.","달래 할멈":"Grandma Dallae","첫째 장은 그림자 도깨비 왕이 직접 쥐고 있다. 졸개들이 석굴 곳곳을 지키고 있을 게다.":"The Shadow Dokkaebi King holds the first chapter himself. His minions will be guarding every corner of the grotto.","등불을 꺼뜨리지 마라. 이 아래 어둠은 사람의 이름부터 잊게 만드니.":"Don't let your lantern go out. The darkness down there makes people forget their own names first.","나":"Me","이름을 잊는다고요?":"Forget their names?","다녀오면 알려 주마. 어서 가거라.":"I'll tell you when you come back. Now go.","숨을 쉬면 입김이 그대로 얼어붙는 동굴.\n반디: \"둘째 장은 얼음 동굴의 장군이 갑옷 속에 품었대. 동장군과 눈 귀신이 그 장군을 따른다나 봐.\"\n무영: \"이 동굴의 장군은 원래 요괴가 아니었다.\"\n나: \"그럼 사람이었어요?\"\n무영: \"이 땅을 지키다 눈 속에서 얼어 죽은 장수다. 원한이 그를 붙잡고 있다.\"":"A cave where your breath freezes the moment it leaves your lips.\nBandi: \"They say the general of the ice cave hides the second chapter inside his armor. General Winter and the snow ghosts follow him.\"\nMuyeong: \"The general of this cave was not always a yokai.\"\nMe: \"Then he was a man?\"\nMuyeong: \"A commander who froze to death in the snow, defending this land. Now his bitterness holds him here.\"","숨을 쉬면 입김이 그대로 얼어붙는 동굴.":"A cave where your breath freezes the moment it leaves your lips.","둘째 장은 얼음 동굴의 장군이 갑옷 속에 품었대. 동장군과 눈 귀신이 그 장군을 따른다나 봐.":"They say the general of the ice cave hides the second chapter inside his armor. General Winter and the snow ghosts follow him.","무영":"Muyeong","이 동굴의 장군은 원래 요괴가 아니었다.":"The general of this cave was not always a yokai.","그럼 사람이었어요?":"Then he was a man?","이 땅을 지키다 눈 속에서 얼어 죽은 장수다. 원한이 그를 붙잡고 있다.":"A commander who froze to death in the snow, defending this land. Now his bitterness holds him here.","요괴들이 무기를 벼리는 지하 대장간. 망치 소리가 심장처럼 울린다.\n무영: \"셋째 장은 불 도깨비 왕의 화로 속에 있다. 여기부터는 진짜다.\"\n반디: \"요괴들이 무기를 만들고 있어. 누구랑 싸우려는 거지?\"\n무영: \"사람이겠지. 미궁 밖으로 나갈 준비를 하는 거다.\"":"An underground forge where yokai temper their weapons. The hammering pounds like a heartbeat.\nMuyeong: \"The third chapter lies in the Fire Dokkaebi King's furnace. From here on, it's the real thing.\"\nBandi: \"The yokai are making weapons. Who are they planning to fight?\"\nMuyeong: \"Humans, I'd wager. They're preparing to march out of the labyrinth.\"","요괴들이 무기를 벼리는 지하 대장간. 망치 소리가 심장처럼 울린다.":"An underground forge where yokai temper their weapons. The hammering pounds like a heartbeat.","셋째 장은 불 도깨비 왕의 화로 속에 있다. 여기부터는 진짜다.":"The third chapter lies in the Fire Dokkaebi King's furnace. From here on, it's the real thing.","요괴들이 무기를 만들고 있어. 누구랑 싸우려는 거지?":"The yokai are making weapons. Who are they planning to fight?","사람이겠지. 미궁 밖으로 나갈 준비를 하는 거다.":"Humans, I'd wager. They're preparing to march out of the labyrinth.","썩은 물과 독 안개가 빛마저 삼키는 늪.\n반디: \"넷째 장은 늪 두꺼비 왕이 통째로 삼켜 버렸어. 구미호랑 물귀신도 이 늪에 산대.\"\n무영: \"안개 속에서는 눈보다 귀를 믿어라. 그리고 아무 약속도 하지 마라.\"":"A swamp where rotten water and poison mist swallow even the light.\nBandi: \"The Swamp Toad King swallowed the fourth chapter whole. They say gumiho and water ghosts live in this swamp too.\"\nMuyeong: \"In the mist, trust your ears over your eyes. And make no promises to anyone.\"","썩은 물과 독 안개가 빛마저 삼키는 늪.":"A swamp where rotten water and poison mist swallow even the light.","넷째 장은 늪 두꺼비 왕이 통째로 삼켜 버렸어. 구미호랑 물귀신도 이 늪에 산대.":"The Swamp Toad King swallowed the fourth chapter whole. They say gumiho and water ghosts live in this swamp too.","안개 속에서는 눈보다 귀를 믿어라. 그리고 아무 약속도 하지 마라.":"In the mist, trust your ears over your eyes. And make no promises to anyone.","미궁의 맨 아래. 산 사람이 와서는 안 되는 곳.\n저승사자가 마지막 장을 명부 사이에 끼워 두고, 요괴록의 주인을 기다리고 있다.\n반디: \"여기 너무 조용해. 내 빛도 작아지는 것 같아.\"\n나: \"반디, 내 등불 옆에 붙어 있어.\"":"The very bottom of the labyrinth. A place no living soul should come.\nThe jeoseung saja has tucked the last chapter among the ledgers of the dead, and waits for the master of the Yogoerok.\nBandi: \"It's so quiet here. Even my light feels like it's shrinking.\"\nMe: \"Bandi, stay close to my lantern.\"","미궁의 맨 아래. 산 사람이 와서는 안 되는 곳.":"The very bottom of the labyrinth. A place no living soul should come.","저승사자가 마지막 장을 명부 사이에 끼워 두고, 요괴록의 주인을 기다리고 있다.":"The jeoseung saja has tucked the last chapter among the ledgers of the dead, and waits for the master of the Yogoerok.","여기 너무 조용해. 내 빛도 작아지는 것 같아.":"It's so quiet here. Even my light feels like it's shrinking.","반디, 내 등불 옆에 붙어 있어.":"Bandi, stay close to my lantern.","조선 팔도의 요괴를 붓으로 묶어 둔 책이 있었다. 사람들은 그 책을 요괴록이라 불렀다.\n어느 그믐밤, 책을 모셔 둔 사당에 검은 바람이 불어닥쳤다.\n그림자 도깨비 왕: \"이까짓 종이 쪼가리에 우리가 몇백 년을 갇혀 있었단 말이냐!\"\n책은 다섯 갈래로 찢겼고, 풀려난 요괴들은 땅 밑 미궁으로 숨어들었다.\n달래 할멈: \"늦었구나. 아니, 아직 늦지 않았다. 네가 왔으니.\"\n달래 할멈: \"찢긴 장을 모두 되찾아 다시 묶어라. 그러지 못하면 요괴가 이 땅을 덮는다.\"\n반디: \"안녕! 나는 이 책의 정령 반디야. 찢긴 장이 있는 곳은 내가 느낄 수 있어.\"\n나: \"길을 알려 줘. 내가 다녀올게.\"":"There was once a book that bound the yokai of all eight provinces of Joseon with a brush. People called it the Yogoerok.\nOn a moonless night, a black wind swept into the shrine where the book was kept.\nShadow Dokkaebi King: \"Hundreds of years, locked away by a scrap of paper like this!\"\nThe book was torn into five parts, and the freed yokai slipped into the labyrinth beneath the earth.\nGrandma Dallae: \"You're late. No... not too late. Not now that you're here.\"\nGrandma Dallae: \"Win back every torn chapter and bind them anew. If you fail, the yokai will cover this land.\"\nBandi: \"Hello! I'm Bandi, the spirit of this book. I can sense where the torn chapters are.\"\nMe: \"Show me the way. I'll go.\"","조선 팔도의 요괴를 붓으로 묶어 둔 책이 있었다. 사람들은 그 책을 요괴록이라 불렀다.":"There was once a book that bound the yokai of all eight provinces of Joseon with a brush. People called it the Yogoerok.","어느 그믐밤, 책을 모셔 둔 사당에 검은 바람이 불어닥쳤다.":"On a moonless night, a black wind swept into the shrine where the book was kept.","이까짓 종이 쪼가리에 우리가 몇백 년을 갇혀 있었단 말이냐!":"Hundreds of years, locked away by a scrap of paper like this!","책은 다섯 갈래로 찢겼고, 풀려난 요괴들은 땅 밑 미궁으로 숨어들었다.":"The book was torn into five parts, and the freed yokai slipped into the labyrinth beneath the earth.","늦었구나. 아니, 아직 늦지 않았다. 네가 왔으니.":"You're late. No... not too late. Not now that you're here.","찢긴 장을 모두 되찾아 다시 묶어라. 그러지 못하면 요괴가 이 땅을 덮는다.":"Win back every torn chapter and bind them anew. If you fail, the yokai will cover this land.","안녕! 나는 이 책의 정령 반디야. 찢긴 장이 있는 곳은 내가 느낄 수 있어.":"Hello! I'm Bandi, the spirit of this book. I can sense where the torn chapters are.","길을 알려 줘. 내가 다녀올게.":"Show me the way. I'll go.","어둠 속에서 두억시니와 외다리 도깨비가 길을 막아선다.\n반디: \"이 녀석들, 찢어진 첫째 장의 기운을 먹고 덩치가 커졌어!\"\n무영: \"큰 놈일수록 발밑이 느리다. 옆으로 돌아라.\"\n나: \"하나씩 묶어 두자.\"":"Out of the darkness, a dueoksini and a one-legged dokkaebi block the path.\nBandi: \"These guys fed on the energy of the torn first chapter and grew huge!\"\nMuyeong: \"The bigger they are, the slower their feet. Circle around them.\"\nMe: \"Let's bind them one by one.\"","어둠 속에서 두억시니와 외다리 도깨비가 길을 막아선다.":"Out of the darkness, a dueoksini and a one-legged dokkaebi block the path.","이 녀석들, 찢어진 첫째 장의 기운을 먹고 덩치가 커졌어!":"These guys fed on the energy of the torn first chapter and grew huge!","큰 놈일수록 발밑이 느리다. 옆으로 돌아라.":"The bigger they are, the slower their feet. Circle around them.","하나씩 묶어 두자.":"Let's bind them one by one.","석굴 맨 안쪽. 검은 도포에 깨진 갓을 쓴 도깨비 왕이 방망이를 어깨에 걸쳤다.\n그림자 도깨비 왕: \"책 따위로 우리를 다시 묶겠다고?\"\n그림자 도깨비 왕: \"금 나와라 뚝딱! 아니지, 너의 목이나 나와라!\"\n반디: \"저 방망이를 부러뜨리면 첫째 장이 풀려날 거야!\"":"Deep within the grotto, the dokkaebi king in a black robe and a cracked gat rests his club on his shoulder.\nShadow Dokkaebi King: \"You think a mere book can bind us again?\"\nShadow Dokkaebi King: \"Gold, come out, ttukttak! Ah, no... how about your head instead!\"\nBandi: \"If we break that club, the first chapter will be freed!\"","석굴 맨 안쪽. 검은 도포에 깨진 갓을 쓴 도깨비 왕이 방망이를 어깨에 걸쳤다.":"Deep within the grotto, the dokkaebi king in a black robe and a cracked gat rests his club on his shoulder.","책 따위로 우리를 다시 묶겠다고?":"You think a mere book can bind us again?","금 나와라 뚝딱! 아니지, 너의 목이나 나와라!":"Gold, come out, ttukttak! Ah, no... how about your head instead!","저 방망이를 부러뜨리면 첫째 장이 풀려날 거야!":"If we break that club, the first chapter will be freed!","방망이가 부러지자 찢긴 첫째 장이 반딧불처럼 날아와 책에 붙었다.\n그림자 도깨비 왕: \"웃기지 마라. 책을 찢게 만든 건 내가 아니다. 진짜 주인은 저 아래에 있지.\"\n반디: \"진짜 주인? 무슨 소리야?\"\n무영: \"신경 쓰지 마라. 요괴는 지는 순간에도 거짓말을 한다.\"\n하지만 무영의 손은 칼자루를 꽉 쥐고 있었다.\n반디: \"아래층에서 찬 바람이 불어와. 둘째 장이야.\"":"As the club snapped, the torn first chapter drifted over like a firefly and fastened itself to the book.\nShadow Dokkaebi King: \"Don't make me laugh. I'm not the one who made the book tear. The true master is down below.\"\nBandi: \"The true master? What does he mean?\"\nMuyeong: \"Pay it no mind. Yokai lie even in the moment of defeat.\"\nYet Muyeong's hand gripped his sword hilt tightly.\nBandi: \"A cold wind is blowing up from the floor below. It's the second chapter.\"","방망이가 부러지자 찢긴 첫째 장이 반딧불처럼 날아와 책에 붙었다.":"As the club snapped, the torn first chapter drifted over like a firefly and fastened itself to the book.","웃기지 마라. 책을 찢게 만든 건 내가 아니다. 진짜 주인은 저 아래에 있지.":"Don't make me laugh. I'm not the one who made the book tear. The true master is down below.","진짜 주인? 무슨 소리야?":"The true master? What are you talking about?","신경 쓰지 마라. 요괴는 지는 순간에도 거짓말을 한다.":"Pay it no mind. A yokai lies even in the moment of defeat.","하지만 무영의 손은 칼자루를 꽉 쥐고 있었다.":"Yet Muyeong's hand was gripping his sword hilt tight.","아래층에서 찬 바람이 불어와. 둘째 장이야.":"A cold wind is blowing up from the floor below. It's Chapter Two.","흰 털을 늘어뜨린 장산범이 누군가의 목소리를 흉내 내며 부른다.\n장산범: \"이리 와. 이리 와 보렴.\"\n반디: \"할멈 목소리야! 할멈이 여기 왜?\"\n무영: \"대답하지 마라. 저 소리는 사람이 아니다.\"":"A white-furred Jangsanbeom calls out, mimicking someone's voice.\nJangsanbeom: \"Come here. Come here, child.\"\nBandi: \"That's Grandma's voice! Why is she here?\"\nMuyeong: \"Don't answer. That sound is not a person.\"","흰 털을 늘어뜨린 장산범이 누군가의 목소리를 흉내 내며 부른다.":"A white-furred Jangsanbeom calls out, mimicking someone's voice.","이리 와. 이리 와 보렴.":"Come here. Come here, child.","할멈 목소리야! 할멈이 여기 왜?":"That's Grandma's voice! Why is she here?","대답하지 마라. 저 소리는 사람이 아니다.":"Don't answer. That sound is not a person.","얼어붙은 두정갑, 고드름이 맺힌 월도. 원한을 품고 죽은 장군이 일어선다.\n서리 장군: \"이 땅을 지키다 얼어 죽은 나를, 너희가 기억이나 하느냐!\"\n나: \"기억하려고 왔습니다. 당신 부대의 깃발도 가져왔어요.\"\n서리 장군: \"깃발이라고? 거짓말 마라! 칼로 증명해라!\"":"Frozen studded armor, a crescent blade hung with icicles. A general who died in bitter resentment rises.\nFrost General: \"I froze to death guarding this land. Do you even remember me?!\"\nMe: \"I came to remember. I even brought your regiment's banner.\"\nFrost General: \"A banner? Don't lie to me! Prove it with your blade!\"","얼어붙은 두정갑, 고드름이 맺힌 월도. 원한을 품고 죽은 장군이 일어선다.":"Frozen studded armor, a crescent blade hung with icicles. A general who died in bitter resentment rises.","이 땅을 지키다 얼어 죽은 나를, 너희가 기억이나 하느냐!":"I froze to death guarding this land. Do you even remember me?!","기억하려고 왔습니다. 당신 부대의 깃발도 가져왔어요.":"I came to remember. I even brought your regiment's banner.","깃발이라고? 거짓말 마라! 칼로 증명해라!":"A banner? Don't lie to me! Prove it with your blade!","얼음이 녹으며 장군의 원한도 함께 풀려 갔다.\n서리 장군: \"내 이름을 불러 준 이가 있었구나. 고맙다, 토벌꾼.\"\n장군은 둘째 장을 내밀고, 병사들의 그림자와 함께 눈처럼 흩어졌다.\n무영: \"다음은 불이다. 쇠가 녹는 냄새가 올라오는군.\"":"As the ice melted, the general's grudge thawed with it.\nFrost General: \"So someone did call out my name. Thank you, bounty hunter.\"\nThe general held out Chapter Two, then scattered like snow along with his soldiers' shadows.\nMuyeong: \"Fire is next. I smell melting iron rising.\"","얼음이 녹으며 장군의 원한도 함께 풀려 갔다.":"As the ice melted, the general's grudge thawed with it.","내 이름을 불러 준 이가 있었구나. 고맙다, 토벌꾼.":"So someone did call out my name. Thank you, bounty hunter.","장군은 둘째 장을 내밀고, 병사들의 그림자와 함께 눈처럼 흩어졌다.":"The general held out Chapter Two, then scattered like snow along with his soldiers' shadows.","다음은 불이다. 쇠가 녹는 냄새가 올라오는군.":"Fire is next. I smell melting iron rising.","쇠를 먹고 자라는 불가사리가 모루를 통째로 삼키고 있다.\n반디: \"저 녀석이 대장간 무쇠를 다 먹으면 칼도 안 들어가!\"\n무영: \"그 전에 끝낸다. 따라와라.\"":"A bulgasari, grown fat on iron, is swallowing an anvil whole.\nBandi: \"If that thing eats all the forge's iron, our blades won't cut at all!\"\nMuyeong: \"We finish it before then. Follow me.\"","쇠를 먹고 자라는 불가사리가 모루를 통째로 삼키고 있다.":"A bulgasari, grown fat on iron, is swallowing an anvil whole.","저 녀석이 대장간 무쇠를 다 먹으면 칼도 안 들어가!":"If that thing eats all the forge's iron, our blades won't cut at all!","그 전에 끝낸다. 따라와라.":"We finish it before then. Follow me.","용암 같은 갈기, 불타는 붉은 옷. 불 도깨비 왕이 쇠못 박힌 방망이를 화로에서 꺼낸다.\n불 도깨비 왕: \"셋째 장? 이 불 속에 던져 넣었지. 꺼내 가 보시게!\"\n불 도깨비 왕: \"이름 없는 사냥꾼도 왔구먼. 이번엔 무엇을 팔러 왔나?\"\n무영: \"입 다물어라.\"":"A mane like lava, robes of blazing red. The Fire Dokkaebi King pulls an iron-studded club from the furnace.\nFire Dokkaebi King: \"Chapter Three? I threw it into this fire. Go on, fetch it out!\"\nFire Dokkaebi King: \"The nameless hunter has come too, eh? What are you here to sell this time?\"\nMuyeong: \"Shut your mouth.\"","용암 같은 갈기, 불타는 붉은 옷. 불 도깨비 왕이 쇠못 박힌 방망이를 화로에서 꺼낸다.":"A mane like lava, robes of blazing red. The Fire Dokkaebi King pulls an iron-studded club from the furnace.","셋째 장? 이 불 속에 던져 넣었지. 꺼내 가 보시게!":"Chapter Three? I threw it into this fire. Go on, fetch it out!","이름 없는 사냥꾼도 왔구먼. 이번엔 무엇을 팔러 왔나?":"The nameless hunter has come too, eh? What are you here to sell this time?","입 다물어라.":"Shut your mouth.","화로가 식자 잿더미 속에서 타지 않은 셋째 장이 나왔다. 요괴록은 불에 타지 않는다.\n반디: \"셋째 장 뒷면에, 이름이 비어 있는 칸이 하나 있어.\"\n달래 할멈: \"들리느냐. 이제 늪이다. 숨을 아껴라.\"\n달래 할멈: \"그리고 무영에게 전해라. 빈칸은 언젠가 채워진다고.\"":"When the furnace cooled, an unburnt Chapter Three emerged from the ashes. The Yogoerok does not burn.\nBandi: \"On the back of Chapter Three, there's one blank space where a name should be.\"\nGrandma Dallae: \"Can you hear me? A swamp lies ahead now. Save your breath.\"\nGrandma Dallae: \"And tell Muyeong this: a blank space is filled in someday.\"","화로가 식자 잿더미 속에서 타지 않은 셋째 장이 나왔다. 요괴록은 불에 타지 않는다.":"When the furnace cooled, an unburnt Chapter Three emerged from the ashes. The Yogoerok does not burn.","셋째 장 뒷면에, 이름이 비어 있는 칸이 하나 있어.":"On the back of Chapter Three, there's one blank space where a name should be.","들리느냐. 이제 늪이다. 숨을 아껴라.":"Can you hear me? A swamp lies ahead now. Save your breath.","그리고 무영에게 전해라. 빈칸은 언젠가 채워진다고.":"And tell Muyeong this: a blank space is filled in someday.","아홉 꼬리를 늘어뜨린 여인이 안개 속에서 웃는다. 구미호다.\n구미호: \"요괴록에 다시 갇히느니, 너의 간을 먹고 사람이 되겠다.\"\n구미호: \"아니면 거래할까? 저 사냥꾼의 이름을 찾아 주지. 대신 그 책을 내놓으렴.\"\n무영: \"들을 것 없다. 칼을 뽑아라.\"":"A woman trailing nine tails laughs in the mist. A gumiho.\nGumiho: \"Rather than be sealed in the Yogoerok again, I'll eat your liver and become human.\"\nGumiho: \"Or shall we bargain? I'll find that hunter's name for you. In exchange, hand over that book.\"\nMuyeong: \"Don't listen. Draw your blade.\"","아홉 꼬리를 늘어뜨린 여인이 안개 속에서 웃는다. 구미호다.":"A woman trailing nine tails laughs in the mist. A gumiho.","요괴록에 다시 갇히느니, 너의 간을 먹고 사람이 되겠다.":"Rather than be sealed in the Yogoerok again, I'll eat your liver and become human.","아니면 거래할까? 저 사냥꾼의 이름을 찾아 주지. 대신 그 책을 내놓으렴.":"Or shall we bargain? I'll find that hunter's name for you. In exchange, hand over that book.","들을 것 없다. 칼을 뽑아라.":"Don't listen. Draw your blade.","동전 목걸이를 주렁주렁 단 거대한 금두꺼비가 갓을 쓰고 앉아 있다.\n늪 두꺼비 왕: \"개굴! 그 장은 아주 맛있었지. 너도 맛 좀 볼까?\"":"A giant golden toad, draped in strings of coins, sits wearing a gat.\nSwamp Toad King: \"Ribbit! That chapter was delicious. Care for a taste yourself?\"","동전 목걸이를 주렁주렁 단 거대한 금두꺼비가 갓을 쓰고 앉아 있다.":"A giant golden toad, draped in strings of coins, sits wearing a gat.","개굴! 그 장은 아주 맛있었지. 너도 맛 좀 볼까?":"Ribbit! That chapter was delicious. Care for a taste yourself?","두꺼비 왕이 넷째 장을 토하자, 늪의 안개가 걷혔다.\n반디: \"마지막 장은 저승에 있어. 살아 있는 사람은 못 가는 곳인데.\"\n무영: \"요괴를 쫓는 자는 이미 반쯤 저승 사람이다. 가자.\"\n무영: \"이번엔 끝까지 간다. 이번엔 혼자가 아니니까.\"":"When the Toad King spat out Chapter Four, the swamp mist lifted.\nBandi: \"The last chapter is in the underworld. The living can't go there.\"\nMuyeong: \"One who hunts yokai is already half a dweller of the underworld. Let's go.\"\nMuyeong: \"This time I go all the way. This time, I'm not alone.\"","두꺼비 왕이 넷째 장을 토하자, 늪의 안개가 걷혔다.":"When the Toad King spat out Chapter Four, the swamp mist lifted.","마지막 장은 저승에 있어. 살아 있는 사람은 못 가는 곳인데.":"The last chapter is in the underworld. The living can't go there.","요괴를 쫓는 자는 이미 반쯤 저승 사람이다. 가자.":"One who hunts yokai is already half a dweller of the underworld. Let's go.","이번엔 끝까지 간다. 이번엔 혼자가 아니니까.":"This time I go all the way. This time, I'm not alone.","저승의 문지기들":"Gatekeepers of the Underworld","소머리와 말머리를 한 옥졸, 붓을 든 판관, 해치 수문장이 길을 막는다.\n판관: \"이름이 명부에 없는 자는 이 문을 지날 수 없다.\"\n판관: \"거기, 이름 없는 사냥꾼. 너는 십 년 전에 이미 값을 치렀다. 돌아가라.\"\n무영: \"이번엔 값을 받으러 왔다.\"":"Ox-headed and horse-headed jailers, a brush-wielding magistrate, and a haetae gate guardian block the path.\nMagistrate: \"None whose name is absent from the register may pass this gate.\"\nMagistrate: \"You there, nameless hunter. You already paid your price ten years ago. Turn back.\"\nMuyeong: \"This time, I've come to collect.\"","소머리와 말머리를 한 옥졸, 붓을 든 판관, 해치 수문장이 길을 막는다.":"Ox-headed and horse-headed jailers, a brush-wielding magistrate, and a haetae gate guardian block the path.","판관":"Magistrate","이름이 명부에 없는 자는 이 문을 지날 수 없다.":"None whose name is absent from the register may pass this gate.","거기, 이름 없는 사냥꾼. 너는 십 년 전에 이미 값을 치렀다. 돌아가라.":"You there, nameless hunter. You already paid your price ten years ago. Turn back.","이번엔 값을 받으러 왔다.":"This time, I've come to collect.","저승사자":"Jeoseung Saja","검은 갓, 검은 도포, 붉은 오랏줄. 저승사자가 명부를 펼친다.\n저승사자: \"요괴록에 묶인 것들도, 그 책을 쥔 너도, 결국은 모두 내 장부에 적힌다.\"\n저승사자: \"사냥꾼. 이번엔 무엇을 내놓겠느냐. 남은 것은 목숨뿐일 텐데.\"\n나: \"이번엔 아무것도 내놓지 않아. 되찾으러 왔으니까.\"":"A black gat, a black robe, a crimson rope. The Jeoseung Saja unfurls the register.\nJeoseung Saja: \"Those bound in the Yogoerok, and you who hold that book—all will be written in my ledger in the end.\"\nJeoseung Saja: \"Hunter. What will you give up this time? Only your life remains.\"\nMe: \"I'll give up nothing this time. I came to take it back.\"","검은 갓, 검은 도포, 붉은 오랏줄. 저승사자가 명부를 펼친다.":"A black gat, a black robe, a crimson rope. The Jeoseung Saja unfurls the register.","요괴록에 묶인 것들도, 그 책을 쥔 너도, 결국은 모두 내 장부에 적힌다.":"Those bound in the Yogoerok, and you who hold that book—all will be written in my ledger in the end.","사냥꾼. 이번엔 무엇을 내놓겠느냐. 남은 것은 목숨뿐일 텐데.":"Hunter. What will you give up this time? Only your life remains.","이번엔 아무것도 내놓지 않아. 되찾으러 왔으니까.":"I'll give up nothing this time. I came to take it back.","다섯째 장":"Chapter Five","명부가 덮이고, 다섯째 장이 마지막으로 요괴록에 묶였다.\n토벌꾼은 판관의 붓을 들어, 셋째 장 뒷면의 빈칸에 한 글자씩 이름을 적었다.\n반디: \"무영. 아니, 이제 진짜 이름으로 불러야겠네.\"\n무영: \"오래 잊고 있었다. 내 이름이 이렇게 생겼었군.\"\n찢어졌던 책이 한 권으로 붙으며, 미궁의 요괴들이 한 줄기 빛이 되어 책 속으로 빨려 들어갔다.":"The registry closed, and the fifth chapter was bound into the Yogoerok at last.\nThe hunter took up the magistrate's brush and wrote a name, one character at a time, in the blank space on the back of the third chapter.\nBandi: \"Muyeong. No, now we have to call you by your true name.\"\nMuyeong: \"I forgot it for so long. So this is what my name looks like.\"\nAs the torn book joined into one volume, the yokai of the labyrinth turned into a single stream of light and were drawn into its pages.","명부가 덮이고, 다섯째 장이 마지막으로 요괴록에 묶였다.":"The registry closed, and the fifth chapter was bound into the Yogoerok at last.","토벌꾼은 판관의 붓을 들어, 셋째 장 뒷면의 빈칸에 한 글자씩 이름을 적었다.":"The hunter took up the magistrate's brush and wrote a name, one character at a time, in the blank space on the back of the third chapter.","무영. 아니, 이제 진짜 이름으로 불러야겠네.":"Muyeong. No, now we have to call you by your true name.","오래 잊고 있었다. 내 이름이 이렇게 생겼었군.":"I forgot it for so long. So this is what my name looks like.","찢어졌던 책이 한 권으로 붙으며, 미궁의 요괴들이 한 줄기 빛이 되어 책 속으로 빨려 들어갔다.":"As the torn book joined into one volume, the yokai of the labyrinth turned into a single stream of light and were drawn into its pages.","다시 묶인 요괴록":"The Yogoerok, Bound Anew","토벌꾼이 미궁을 나서자 마을에 아침 해가 떠올랐다.\n달래 할멈: \"잘했다. 다섯 장이 모두 돌아왔구나.\"\n달래 할멈: \"하지만 기억해라. 요괴록은 언제든 다시 찢어질 수 있는 책이란다.\"\n반디: \"그땐 또 같이 가면 되지! 그렇지?\"\n미궁 깊은 곳에서는 아직 책에 묶이지 않은 요괴들이 끝없이 몰려오고 있었다.":"As the hunter stepped out of the labyrinth, the morning sun rose over the village.\nGranny Dallae: \"Well done. All five chapters have come home.\"\nGranny Dallae: \"But remember this: the Yogoerok is a book that can be torn apart again at any time.\"\nBandi: \"Then we'll just go together again! Right?\"\nDeep in the labyrinth, yokai not yet bound to the book kept pouring forth without end.","토벌꾼이 미궁을 나서자 마을에 아침 해가 떠올랐다.":"As the hunter stepped out of the labyrinth, the morning sun rose over the village.","잘했다. 다섯 장이 모두 돌아왔구나.":"Well done. All five chapters have come home.","하지만 기억해라. 요괴록은 언제든 다시 찢어질 수 있는 책이란다.":"But remember this: the Yogoerok is a book that can be torn apart again at any time.","그땐 또 같이 가면 되지! 그렇지?":"Then we'll just go together again! Right?","미궁 깊은 곳에서는 아직 책에 묶이지 않은 요괴들이 끝없이 몰려오고 있었다.":"Deep in the labyrinth, yokai not yet bound to the book kept pouring forth without end.","석굴 벽에 누군가 칼끝으로 새긴 표식이 남아 있다.\n반디: \"이거, 요괴 토벌꾼의 표식이야. 오래전에도 누가 여기 내려왔었나 봐.\"\n표식 옆에 이름이 하나 적혀 있었지만, 긁혀서 읽을 수가 없었다.\n무영: \"남의 이름을 들여다보는 취미라도 있나.\"\n반디: \"깜짝이야! 누, 누구세요?\"\n무영: \"무영이라 불러라. 너희보다 먼저 이 미궁을 쫓던 사람이다.\"\n무영: \"그림자 도깨비 왕은 등불이 흔들릴 때 덤빈다. 발걸음을 멈추지 마라.\"":"A mark carved with a blade's tip remains on the cave wall.\nBandi: \"This is a yokai hunter's mark. Someone must have come down here long ago, too.\"\nA name had been written beside the mark, but it was scratched out and unreadable.\nMuyeong: \"Do you make a hobby of peering at other people's names?\"\nBandi: \"Eek! Wh-who are you?\"\nMuyeong: \"Call me Muyeong. I chased this labyrinth before you ever did.\"\nMuyeong: \"The Shadow Dokkaebi King strikes when the lantern flickers. Never stop moving.\"","석굴 벽에 누군가 칼끝으로 새긴 표식이 남아 있다.":"A mark carved with a blade's tip remains on the cave wall.","이거, 요괴 토벌꾼의 표식이야. 오래전에도 누가 여기 내려왔었나 봐.":"This is a yokai hunter's mark. Someone must have come down here long ago, too.","표식 옆에 이름이 하나 적혀 있었지만, 긁혀서 읽을 수가 없었다.":"A name had been written beside the mark, but it was scratched out and unreadable.","남의 이름을 들여다보는 취미라도 있나.":"Do you make a hobby of peering at other people's names?","깜짝이야! 누, 누구세요?":"Eek! Wh-who are you?","무영이라 불러라. 너희보다 먼저 이 미궁을 쫓던 사람이다.":"Call me Muyeong. I chased this labyrinth before you ever did.","그림자 도깨비 왕은 등불이 흔들릴 때 덤빈다. 발걸음을 멈추지 마라.":"The Shadow Dokkaebi King strikes when the lantern flickers. Never stop moving.","깊이 들어갈수록 석굴은 무덤이 아니라 궁궐처럼 넓어졌다.\n반디: \"저기 봐. 찢긴 종이 조각이 불빛을 따라 날고 있어.\"\n무영: \"첫째 장이 우릴 부르는 거다. 그리고 그 녀석도.\"\n멀리서 방망이로 바위를 두드리는 소리가 울렸다. 쿵, 쿵.":"The deeper they went, the more the cave widened, not like a tomb but like a palace.\nBandi: \"Look there. Scraps of torn paper are flying along the light.\"\nMuyeong: \"The first chapter is calling us. And so is that fellow.\"\nFrom afar came the sound of a club pounding on rock. Thud, thud.","깊이 들어갈수록 석굴은 무덤이 아니라 궁궐처럼 넓어졌다.":"The deeper they went, the more the cave widened, not like a tomb but like a palace.","저기 봐. 찢긴 종이 조각이 불빛을 따라 날고 있어.":"Look there. Scraps of torn paper are flying along the light.","첫째 장이 우릴 부르는 거다. 그리고 그 녀석도.":"The first chapter is calling us. And so is that fellow.","멀리서 방망이로 바위를 두드리는 소리가 울렸다. 쿵, 쿵.":"From afar came the sound of a club pounding on rock. Thud, thud.","얼음 벽 속에 병사들의 그림자가 줄지어 서 있다. 모두 창을 든 채 굳어 있었다.\n반디: \"다들 기다리는 것 같아. 누가 데리러 오기를.\"\n무영: \"아무도 오지 않았지. 그게 이 동굴이 얼어붙은 이유다.\"":"Shadows of soldiers stand in rows within the ice walls, all frozen with spears in hand.\nBandi: \"They seem to be waiting. For someone to come and fetch them.\"\nMuyeong: \"No one ever came. That is why this cave froze over.\"","얼음 벽 속에 병사들의 그림자가 줄지어 서 있다. 모두 창을 든 채 굳어 있었다.":"Shadows of soldiers stand in rows within the ice walls, all frozen with spears in hand.","다들 기다리는 것 같아. 누가 데리러 오기를.":"They seem to be waiting. For someone to come and fetch them.","아무도 오지 않았지. 그게 이 동굴이 얼어붙은 이유다.":"No one ever came. That is why this cave froze over.","동굴 깊은 곳, 녹슨 깃발 하나가 얼음에 꽂혀 있다.\n반디: \"깃발에 글자가 수놓여 있어. 이건 장군이 이끌던 부대의 이름이야.\"\n나: \"이 깃발, 가져가서 장군에게 보여 주자.\"\n무영: \"칼보다 마음이 먼저 나가는군. 나쁘지 않다.\"":"Deep in the cave, a rusted banner is planted in the ice.\nBandi: \"There are characters embroidered on the banner. It's the name of the unit the general led.\"\nMe: \"Let's take this banner and show it to the general.\"\nMuyeong: \"Your heart moves before your blade. Not bad.\"","동굴 깊은 곳, 녹슨 깃발 하나가 얼음에 꽂혀 있다.":"Deep in the cave, a rusted banner is planted in the ice.","깃발에 글자가 수놓여 있어. 이건 장군이 이끌던 부대의 이름이야.":"There are characters embroidered on the banner. It's the name of the unit the general led.","이 깃발, 가져가서 장군에게 보여 주자.":"Let's take this banner and show it to the general.","칼보다 마음이 먼저 나가는군. 나쁘지 않다.":"Your heart moves before your blade. Not bad.","모루 위에 반쯤 만들다 만 칼 한 자루가 놓여 있다. 손잡이에 낯익은 무늬가 새겨져 있었다.\n반디: \"무영, 이거 무영 칼이랑 무늬가 똑같아!\"\n무영: \"옛날에 잃어버린 칼이다. 신경 쓰지 마라.\"\n반디: \"신경 쓰지 말라는 말, 오늘만 세 번째야.\"":"A half-forged sword lies on the anvil. A familiar pattern is carved into its hilt.\nBandi: \"Muyeong, this pattern is exactly the same as your sword's!\"\nMuyeong: \"A blade I lost long ago. Pay it no mind.\"\nBandi: \"That's the third time today you've told me not to mind.\"","모루 위에 반쯤 만들다 만 칼 한 자루가 놓여 있다. 손잡이에 낯익은 무늬가 새겨져 있었다.":"A half-forged sword lies on the anvil. A familiar pattern is carved into its hilt.","무영, 이거 무영 칼이랑 무늬가 똑같아!":"Muyeong, this pattern is exactly the same as your sword's!","옛날에 잃어버린 칼이다. 신경 쓰지 마라.":"A blade I lost long ago. Pay it no mind.","신경 쓰지 말라는 말, 오늘만 세 번째야.":"That's the third time today you've told me not to mind.","용암이 흐르는 다리 위에서 무영이 걸음을 멈췄다.\n무영: \"들어 둬라. 십 년 전, 나도 너처럼 요괴록의 장을 쫓았다.\"\n무영: \"마지막 장 앞에서 나는 졌다. 그리고 저승사자와 거래를 했지.\"\n나: \"무슨 거래였어요?\"\n무영: \"내 이름을 주고, 목숨을 받았다. 그래서 나는 이름이 없다.\"\n반디: \"그래서 석굴 표식의 이름이 긁혀 있었던 거구나.\"":"On a bridge over flowing lava, Muyeong stopped walking.\nMuyeong: \"Listen well. Ten years ago, I too chased the chapters of the Yogoerok, just as you do.\"\nMuyeong: \"I lost before the final chapter. And I made a bargain with a jeoseung saja.\"\nMe: \"What kind of bargain?\"\nMuyeong: \"I gave my name and received my life. That is why I have no name.\"\nBandi: \"So that's why the name on the cave mark was scratched out.\"","용암이 흐르는 다리 위에서 무영이 걸음을 멈췄다.":"On a bridge over flowing lava, Muyeong stopped walking.","들어 둬라. 십 년 전, 나도 너처럼 요괴록의 장을 쫓았다.":"Listen well. Ten years ago, I too chased the chapters of the Yogoerok, just as you do.","마지막 장 앞에서 나는 졌다. 그리고 저승사자와 거래를 했지.":"I lost before the final chapter. And I made a bargain with a jeoseung saja.","무슨 거래였어요?":"What kind of bargain?","내 이름을 주고, 목숨을 받았다. 그래서 나는 이름이 없다.":"I gave my name and received my life. That is why I have no name.","그래서 석굴 표식의 이름이 긁혀 있었던 거구나.":"So that's why the name on the cave mark was scratched out.","안개 너머로 장터 불빛이 보인다. 늪 한가운데 열린 요괴들의 장이다.\n반디: \"저기 봐, 사람 그림자도 있어!\"\n무영: \"사람이 아니다. 이름을 팔아 버린 자들이지. 여기선 이름이 엽전 대신 쓰인다.\"\n나: \"무영, 당신 이름도 여기서 팔렸어요?\"\n무영: \"아니. 내 이름은 더 비싼 곳에 있다.\"":"Beyond the mist, the lights of a market glimmer. It is a yokai market, open in the heart of the swamp.\nBandi: \"Look, there are human shadows too!\"\nMuyeong: \"They're not human. They're those who sold off their names. Here, names are used in place of brass coins.\"\nMe: \"Muyeong, was your name sold here too?\"\nMuyeong: \"No. My name lies somewhere far more costly.\"","안개 너머로 장터 불빛이 보인다. 늪 한가운데 열린 요괴들의 장이다.":"Beyond the mist, the lights of a market glimmer. It is a yokai market, open in the heart of the swamp.","저기 봐, 사람 그림자도 있어!":"Look, there are human shadows too!","사람이 아니다. 이름을 팔아 버린 자들이지. 여기선 이름이 엽전 대신 쓰인다.":"They're not human. They're those who sold off their names. Here, names are used in place of brass coins.","무영, 당신 이름도 여기서 팔렸어요?":"Muyeong, was your name sold here too?","아니. 내 이름은 더 비싼 곳에 있다.":"No. My name lies somewhere far more costly.","늪 바닥이 울렁이며 거대한 동전 소리가 들려온다.\n반디: \"저 소리, 두꺼비 왕이 엽전을 세고 있어.\"\n무영: \"녀석은 욕심이 많다. 배가 부르면 느려지지.\"\n나: \"그럼 배부르게 해 주고 끝내자.\"":"The swamp floor heaves, and the clatter of enormous coins rises from below.\nBandi: \"That sound, it's the Toad King counting his brass coins.\"\nMuyeong: \"The brute is greedy. When his belly is full, he slows down.\"\nMe: \"Then let's feed him his fill and end this.\"","늪 바닥이 울렁이며 거대한 동전 소리가 들려온다.":"The swamp floor heaves, and the clatter of enormous coins rises from below.","저 소리, 두꺼비 왕이 엽전을 세고 있어.":"That sound, it's the Toad King counting his brass coins.","녀석은 욕심이 많다. 배가 부르면 느려지지.":"The brute is greedy. When his belly is full, he slows down.","그럼 배부르게 해 주고 끝내자.":"Then let's feed him his fill and end this.","명부의 서고":"The Registry Archive","끝없는 서고. 선반마다 사람들의 이름이 적힌 명부가 빼곡하다.\n반디: \"무영, 그럼 무영 이름도 여기 어딘가 있는 거야?\"\n무영: \"있었겠지. 지금은 지워진 자리만 남았을 거다.\"\n나: \"지워진 자리라도 찾으면, 다시 쓸 수 있지 않을까요.\"":"An endless archive. Every shelf is packed with registries bearing people's names.\nBandi: \"Muyeong, then is your name somewhere in here too?\"\nMuyeong: \"It must have been. Only an erased gap remains now, I'd wager.\"\nMe: \"Even if we only find the erased gap, couldn't we write it in again?\"","끝없는 서고. 선반마다 사람들의 이름이 적힌 명부가 빼곡하다.":"An endless archive. Every shelf is crammed with registers inscribed with people's names.","무영, 그럼 무영 이름도 여기 어딘가 있는 거야?":"Muyeong, so is your name somewhere in here too?","있었겠지. 지금은 지워진 자리만 남았을 거다.":"It would have been. Now only the erased spot must remain.","지워진 자리라도 찾으면, 다시 쓸 수 있지 않을까요.":"If we find even the erased spot, couldn't it be written again?","판관의 붓":"Judge's Brush","판관의 붓이 바닥에 떨어졌다. 붓끝에서 먹물 한 방울이 번져 글자가 되었다.\n반디: \"이 붓, 요괴록을 처음 쓴 붓이랑 같은 기운이야!\"\n나: \"이 붓이라면 빈칸을 채울 수 있어요. 무영, 당신 이름을요.\"\n무영: \"먼저 저승사자부터다.\"":"The Judge's Brush fell to the floor. A drop of ink spread from its tip and became a character.\nBandi: \"This brush has the same energy as the one that first wrote the Yogoerok!\"\nMe: \"With this brush, we can fill in the blank. Your name, Muyeong.\"\nMuyeong: \"The jeoseung saja come first.\"","판관의 붓이 바닥에 떨어졌다. 붓끝에서 먹물 한 방울이 번져 글자가 되었다.":"The Judge's Brush fell to the floor. A drop of ink spread from its tip and became a character.","이 붓, 요괴록을 처음 쓴 붓이랑 같은 기운이야!":"This brush has the same energy as the one that first wrote the Yogoerok!","이 붓이라면 빈칸을 채울 수 있어요. 무영, 당신 이름을요.":"With this brush, we can fill in the blank. Your name, Muyeong.","먼저 저승사자부터다.":"The jeoseung saja come first.","요괴 {0}마리 처치":"Defeat {0} yokai","보스 첫 처치":"Defeat your first boss","보스 {0}마리 처치":"Defeat {0} bosses","한 판에서 레벨 {0}":"Reach level {0} in one run","무한의 방 {0}번째 방 도달":"Reach room {0} in Endless Rooms","{0}대{1} 대전 첫 승리":"Win your first {0}v{1} Duel","뽑기 {0}번 뽑기":"Summon {0} times","영웅 {0}명 모으기":"Collect {0} heroes","[특수] 요괴 {0}마리 이상 방을 {1}초 안에 정리":"[Special] Clear a room of {0}+ yokai within {1}s","요괴록 {0}층 도감 완성 ({1}종)":"Complete the Yogoerok Floor {0} Bestiary ({1} types)","괴이한 방 {0}번 만나기":"Encounter {0} Strange Rooms","시련의 방 {0}번 통과":"Clear {0} Trial Rooms","오늘의 괴담 {0}번 도전":"Attempt the Daily Tale {0} times","연격 {0} 이어 가기":"Keep a {0} combo going","연격 {0} — 천하무쌍":"{0} combo — Peerless Under Heaven","혼불 {0} 모으기 (누적)":"Collect {0} Soulfire (total)","한 영웅 숙련 Lv.{0}":"Reach Mastery Lv.{0} with one hero","완벽 회피 {0}번":"Perform {0} Perfect Dodges","완벽 회피 {0}번 — 바람의 몸놀림":"{0} Perfect Dodges — Wind's Grace","한 영웅 숙련 Lv.{0} (옥 표식)":"Reach Mastery Lv.{0} with one hero (Jade Mark)","[숨은 업적] 허수아비 {0}번 쓰러뜨리기 (+ 스토리 클리어 시 숨은 영웅 '짚신' 해금)":"[Hidden] Knock down scarecrows {0} times (+ Clear the story to unlock hidden hero 'Jipsin')","구르기(Space) 중에는 공격을 맞지 않아요":"You can't be hit while dodge rolling (Space)","붉은 영역은 곧 공격이 떨어지는 자리예요":"Red zones mark where an attack is about to land","보부상에게 다가가면 상점이 열려요":"Approach the Peddler to open the shop","혼불은 혼불 제단에서 모든 영웅을 강하게 해요":"Soulfire strengthens all heroes at the Soulfire Altar","같은 강화를 겹치면 레벨이 올라요":"Stacking the same blessing raises its level","요괴마다 약한 속성이 있어요 — 층 이름 아래를 보세요":"Each yokai has a weak element — check below the floor name","보스 전용":"Boss Only","번개":"Lightning","바람":"Wind","빛":"Light","대지":"Earth","혼":"Soul","저급":"Crude","중급":"Fine","상급":"Master","특급":"Grand","정월 대보름에 부스럼을 막으려고 깨무는 것은?":"What do you crack open on the first full moon to ward off boils?","부럼":"Bureom (nuts)","송편":"Songpyeon","떡국":"Tteokguk","추석에 빚어 먹는 떡은?":"Which rice cake is shaped and eaten at Chuseok?","시루떡":"Sirutteok","인절미":"Injeolmi","두드리면 원하는 것이 나온다는 도깨비의 물건은?":"Which dokkaebi item gives you whatever you wish for when struck?","도깨비방망이":"Dokkaebi Club","요술 거울":"Magic Mirror","비단 부채":"Silk Fan","구미호의 꼬리는 몇 개일까?":"How many tails does a gumiho have?","아홉 개":"Nine","일곱 개":"Seven","다섯 개":"Five","'해와 달이 된 오누이'에서 오누이를 쫓은 짐승은?":"In \"The Sun and the Moon,\" what beast chased the siblings?","호랑이":"Tiger","여우":"Fox","곰":"Bear","견우와 직녀가 오작교에서 만나는 날은?":"On what day do Gyeonu and Jiknyeo meet on the Magpie Bridge?","칠월 칠석":"Chilseok (7th day of the 7th month)","단오":"Dano","동지":"Dongji","동짓날 귀신을 쫓으려고 먹는 음식은?":"What food is eaten on Dongji to ward off ghosts?","팥죽":"Red bean porridge","미역국":"Seaweed soup","수정과":"Sujeonggwa","아기가 태어나고 자라는 것을 돌본다는 신은?":"Which spirit watches over the birth and growth of children?","삼신할미":"Samsin Grandmother","조왕신":"Kitchen God","용왕":"Dragon King","설날 아침에 먹는 음식은?":"What food is eaten on Lunar New Year morning?","냉면":"Naengmyeon","삼계탕":"Samgyetang","칼은 무겁게, 마음은 가볍게. 그게 내 아버지의 가르침이었다.":"Heavy blade, light heart. That was my father's teaching.","앞장서겠소. 뒤는 맡기지.":"I'll take the lead. The rear is yours.","바람 소리를 읽으면 화살은 저절로 간다.":"Read the voice of the wind, and the arrow flies on its own.","창끝이 닿는 데까지가 내 땅이다.":"Wherever my spear tip reaches is my land.","길이에서 이기면 반은 이긴 거요.":"Win on reach, and you've won half the fight.","주먹은 미움이 아니라 고요에서 나온다.":"The fist springs not from hatred, but from stillness.","나무아미타불… 그럼 시작해 볼까.":"Namu Amitabul... Shall we begin?","화약 냄새가 나야 잠이 온다니까.":"I can't sleep without the smell of gunpowder.","심지 붙였어. 다들 귀 막아!":"Fuse is lit. Cover your ears, everyone!","방울이 울리면, 길 잃은 넋도 돌아온다.":"When the bells ring, even lost souls find their way home.","신령님, 오늘도 길을 밝혀 주소서.":"Spirits above, light my path once more today.","죽은 자는 거짓말을 하지 않지. 산 자보다 낫다.":"The dead never lie. Better company than the living.","일어나라. 아직 할 일이 남았다.":"Rise. There is still work to be done.","달이 없는 밤이 내 편이다.":"A moonless night is my ally.","…소리 내지 마.":"...Make no sound.","부적 한 장에 하늘과 땅의 이치가 다 들었다.":"A single talisman holds all the laws of heaven and earth.","급급여율령!":"Quick, quick, as the law commands!","음이 다하면 양이 오고, 양이 다하면 음이 온다.":"When yin ends, yang begins; when yang ends, yin returns.","오늘의 점괘는… 대길.":"Today's fortune is... great luck.","난 혼자 싸운 적이 없어. 늘 친구들이 있었지.":"I've never fought alone. I've always had friends.","얘들아, 나와!":"Come out, everyone!","생각은 끝나고 하는 거다.":"Think after it's over.","으아아아! 덤벼라!":"Aaaah! Come at me!","달빛 아래 한 번의 칼춤이면 충분해요.":"One sword dance beneath the moonlight is all I need.","달이 밝네요. 베기 좋은 밤이에요.":"The moon is bright. A fine night for cutting.","하늘이 노하면, 내가 그 노여움이다.":"When the heavens rage, I am that rage.","천둥 소리가 들리면 이미 늦은 거다.":"If you hear the thunder, it's already too late.","천 년을 기다렸어. 사람의 마음 하나 알려고.":"I waited a thousand years, just to understand one human heart.","여우비 오는 날엔 조심하는 게 좋아.":"Be careful on days of fox rain.","명부에 적힌 이름은 지워지지 않는다. 대개는.":"A name written in the registry is never erased. Usually.","때가 되었다.":"The time has come.","바다에서 살아남은 놈은 어디서든 살아남지.":"Whoever survives the sea can survive anywhere.","닻 올려라!":"Weigh anchor!","매가 먼저 본다. 나는 따라갈 뿐.":"The hawk sees first. I merely follow.","가자, 해동청.":"Let's go, Haedongcheong.","백두의 눈보라가 나를 길렀다.":"The blizzards of Baekdu raised me.","산의 주인이 내려간다.":"The lord of the mountain descends.","재가 되어도 다시 피어나는 게 주작이에요.":"Even turned to ash, the Vermilion Bird blooms again.","불꽃이여, 춤을 춰라.":"Flames, dance!","논밭 지키던 낫으로 나라도 지킨다.":"The sickle that guarded our fields will guard the realm.","이까짓 거, 모내기보다 쉽지!":"This? Easier than planting rice!","순라 돌다 보면 별의별 놈을 다 만나지.":"Walk the night patrol long enough and you'll meet all sorts.","독도 약도 한 뿌리에서 나와요.":"Poison and remedy grow from the same root.","다치면 말해요. 약은 넉넉해요.":"Tell me if you're hurt. I have plenty of medicine.","나무는 결 따라 쪼개야 잘 쪼개지는 법.":"Wood splits best along its grain.","어디, 한 번 패 볼까.":"Now, shall we give it a good whack?","춤이 칼이 되고, 칼이 춤이 되는 거예요.":"The dance becomes the blade, and the blade becomes the dance.","장단 맞춰 주세요.":"Keep the rhythm for me.","굿판엔 산 사람과 죽은 사람이 함께 서지.":"At a gut ritual, the living and the dead stand side by side.","어허, 신이 내리신다!":"Ahh, the spirit descends!","세속오계, 그중 임전무퇴.":"The Five Commandments of the Hwarang: never retreat in battle.","물러서지 않는다.":"I will not retreat.","마패 하나면 탐관오리도 요괴도 다 무릎 꿇지.":"One mapae seal, and corrupt officials and yokai alike kneel.","한 소리에 울고, 한 소리에 웃게 하는 게 소리꾼이오.":"A sorikkun makes you weep with one note and laugh with the next.","얼씨구, 한번 놀아 보세!":"Eolssigu! Let's make merry!","싸움에서 이기려면 먼저 마음에서 이겨야 한다.":"To win the battle, first win within your heart.","적의 계략은 이미 읽었다.":"I've already read the enemy's scheme.","하늘의 수레를 타고 내려온 지 오래구나.":"It's been long since I came down in the chariot of heaven.","하늘이 보고 있다.":"Heaven is watching.","새를 쫓던 허수아비가 이젠 요괴를 쫓는다네.":"The scarecrow that chased birds now chases yokai.","바람아, 도와다오!":"Wind, lend me your aid!","봉인 속에서 오래 잤더니 몸이 근질근질해.":"After sleeping so long in the seal, my body is itching to move.","냥! 아니, 크르릉!":"Meow! No, I mean—grrrowl!","화면 버튼 설정":"On-Screen Button Settings","왼쪽 아래 원":"The circle at bottom left","을 끌어서 이동해요.":"Drag it to move.","오른쪽 큰 칼 버튼":"The big sword button on the right","을 누르고 있으면 기본 공격 — 가장 가까운 요괴를 알아서 노려요.":"Hold it to attack — it automatically targets the nearest yokai.","작은 버튼":"Small buttons","은 스킬,":"is a skill,","는 궁극기,":"is the ultimate,","는 잠깐 무적,":"is brief invincibility,","는 주운 물건이에요.":"is your active item.","요괴를 손가락으로 누르면 그 요괴를 노려요(표적 고정).":"Tap a yokai with your finger to target it (target lock).","오른쪽 위 멈춤 버튼으로 멈추고, 설정의":"Pause with the top-right button. In Settings, turn on","을 켜면 공격 버튼을 누르지 않아도 돼요.":"and you won't need to press the attack button.","버튼이 작거나 가리면 설정 →":"If buttons are too small or in the way: Settings →","에서 크기·투명도를 바꿔요.":"to change size and opacity.","키보드를 연결했다면: 키 설정":"Keyboard connected? Key Settings","강화 '날 선 칼' — 공격력 +{0}%":"Blessing 'Keen Blade' — ATK +{0}%","강화 '불씨 깃든 칼'·'날 선 칼' — 대신 판 내내 강철의 저주 (요괴가 받는 피해 -{0}%)":"Blessings 'Emberforged Blade'·'Keen Blade' — instead, Curse of Steel for the whole run (yokai take -{0}% damage)","소리 · 화면 버튼 설정":"Sound · On-Screen Buttons","이 약초는 저 아랫마을 심마니한테서 떼 온 거요.":"I got this herb from a ginseng digger in the village below.","강화 · 일반":"Blessing · Common","구르기(구르기 버튼)는 잠깐 무적이에요. 붉은 영역이 사라지기 직전에 굴러 보세요.":"Dodge roll (the dodge roll button) grants brief invincibility. Roll just before the red zone disappears.","공격력 +{0}%, 최대 체력 +{1}%":"Attack +{0}%, Max HP +{1}%",": 켜져 있어요. 오류 보고(Sentry)는 오류가 난 때의 오류 내용·게임 버전·기기와 브라우저 종류·지금 모드를, 사용 통계(PostHog)는 판 시작·끝 같은 게임 안 행동을":": On. Error reports (Sentry) collect the error details, game version, device and browser type, and current mode when an error occurs. Usage stats (PostHog) collect in-game actions such as run start and end","소리·음악":"Sound & Music","언어 · Language":"Language · 언어","서장":"Prologue","자동":"Auto","지난 대사":"Past Dialogue","건너뛰기":"Skip","길을 알려 줘. 내가 다녀올":"Show me the way. I'll go and come back","WASD 로 움직여 보세요":"Move with WASD","마우스 왼쪽(또는 왼 Shift)으로 마우스 쪽을 공격해요":"Attack toward the cursor with Left Mouse (or Left Shift)","스킬: 마우스 오른쪽 · Q · E — 하나 써 보세요":"Skills: Right Mouse · Q · E — try one","임무 · 한 영웅 숙련 Lv.{0}":"Mission · Reach Mastery Lv.{0} with one hero","무한의 방 · {0}층 {1}스테이지":"Endless Rooms · Floor {0} Stage {1}","층마다 {0}스테이지 · 스테이지 끝마다 중간보스 · {1}스테이지에 층보스":"{0} Stages per Floor · Mid-boss at the end of each Stage · Floor boss at Stage {1}","♾️ 무한의 방 · {0}층 {1}/{2} 스테이지 · {3}번째 방 · 그림자 속성":"♾️ Endless Rooms · Floor {0} · Stage {1}/{2} · Room {3} · Shadow element","무한의 방 · {0}층 {1}/{2} 스테이지 · {3}번째 방 · 그림자 속성":"Endless Rooms · Floor {0} · Stage {1}/{2} · Room {3} · Shadow element","만신 숙련":"Grand Shaman Mastery","번째 방":"Room","보스 {0}마리를 차례로 · 사이마다 보부상과 다음 보스 홍살문":"Face {0} bosses in turn · A Peddler and a Red Gate to the next boss between fights","⚔️ {0}차 전직 · Lv.{1}":"⚔️ Class Advance {0} · Lv.{1}","여우비 · 구미호 — 한 갈래를 골라요 (이번 원정 동안)":"Yeoubi · Gumiho — Choose a path (for this expedition)","{0}차 전직 · Lv.{1}":"Class Advance {0} · Lv.{1}","🐉 보스 레이드 · {0} / {1}":"🐉 Boss Raid · {0} / {1}","매의 눈 Lv.{0}: 치명타 확률 +{1}% ×{2}":"Hawk Eye Lv.{0}: Critical hit chance +{1}% ×{2}","서릿발 칼 Lv.{0}: 기본 공격이 적을 {1}초 동안 느리게 만듦 ×{2}":"Frostblade Lv.{0}: Basic attacks slow enemies for {1}s ×{2}","보스 레이드 · {0} / {1}":"Boss Raid · {0} / {1}","{0}차 전직 · 여우비":"Class Advance {0} · Yeoubi","{0} / {1} · 그림자 우두머리":"{0} / {1} · Shadow Chieftain","일당백":"One Against a Hundred","신들린 칼":"Possessed Blade","분노!":"Rage!","그림자 우두머리의 공격이 빨라집니다":"The Shadow Chieftain attacks faster","도감 등록!":"Added to Bestiary!","천하무쌍":"Peerless","쓰러졌다…":"Fallen…","레이드 실패":"Raid Failed","여우비 숙련":"Yeoubi Mastery","강화·특성":"Blessings · Traits","날선 여우불 부채":"Keen Foxfire Fan","쓰러뜨린 것":"Defeated","· 가장 아팠던 것":"· Hurt Most By","(받은 피해의 {0}%)":"({0}% of damage taken)","연속 베기 — 세 번째 휘두름이 가장 셉니다. 두 번 맞은 뒤 뒤로 구르세요.":"Chain Slash — the third swing hits hardest. After taking two, dodge roll back.","보스 처치":"Boss Defeated","이번 판: 📖 새 요괴 피박쥐·솟대 까마귀·해골 궁수":"This run: 📖 New yokai: Blood Bat · Sotdae Crow · Skeleton Archer","임무 · 연격 {0} — 천하무쌍":"Mission · {0} combo — Peerless","새 요괴 피박쥐·솟대 까마귀·해골 궁수":"New yokai: Blood Bat · Sotdae Crow · Skeleton Archer","가벼운 손 Lv.{0}: 기본 공격 속도 +{1}% ×{2}":"Nimble Hands Lv.{0}: Basic attack speed +{1}% ×{2}","산울림 Lv.{0}: 스킬을 쓸 때 {1}% 확률로 대기 초기화 ×{2}":"Mountain Echo Lv.{0}: {1}% chance to reset cooldowns when using a skill ×{2}","메아리!":"Echo!","층 보스들을 줄줄이 상대하다니 배짱 한번 좋네. 다음엔 펫이랑 보물도 잘 맞춰 가요.":"Taking on the Floor bosses one after another—you've got guts. Next time, bring pets and relics that suit each other well.","소담 숙련":"Sodam Mastery","📖 새 요괴":"📖 New yokai","새 요괴":"New yokai","이번 판":"This run","그믐밤 요괴록을 찢은 장본인. 깨진 갓 아래 얼굴은 아무도 본 적이 없고, 방망이로 땅을 치면 그림자가 사람 수만큼 갈라진다.":"The one who tore apart the Yogoerok on the moonless night. No one has ever seen the face beneath the broken gat, and when the club strikes the ground, shadows split apart, one for every person present.","그믐밤 요괴록을 찢은 장본인.":"The one who tore apart the Yogoerok on the moonless night.","북방을 지키다 눈보라 속에 얼어 죽은 장군. 아무도 기억해 주지 않은 원한이 갑옷째 얼어붙어 다시 일어섰다.":"A general who froze to death in a blizzard while guarding the northern border. His grudge, remembered by no one, froze into his armor and rose again.","북방을 지키다 눈보라 속에 얼어 죽은 장군.":"A general who froze to death in a blizzard guarding the north.","대장간 화로에 버려진 불씨들이 모여 귀신이 되었다. 쇠가 녹는 냄새를 좋아하고, 화가 나면 하늘에서 불덩이를 부른다.":"Embers cast aside in the forge's furnace gathered and became a ghost. It loves the smell of melting iron, and when angered, it calls fireballs down from the sky.","대장간 화로에 버려진 불씨들이 모여 귀신이 되었다.":"Embers cast aside in the forge's furnace gathered and became a ghost.","늪을 통째로 삼키고 왕이 된 두꺼비. 넷째 장을 배 속에 넣고 독 안개로 늪을 덮었다. 혀가 몸길이의 세 배라는 소문이 있다.":"A toad that swallowed the whole swamp and became its king. It took Chapter Four into its belly and blanketed the marsh in poison mist. Rumor says its tongue is three times its body length.","늪을 통째로 삼키고 왕이 된 두꺼비.":"A toad that swallowed the whole swamp and became its king.","저승 명부를 들고 다니는 염라의 사자. 산 사람의 이름을 부르면 넋이 대답하고 끌려간다고 한다. 마지막 장을 명부 사이에 끼워 두었다.":"A jeoseung saja of Yeomra who carries the ledger of the underworld. They say when he calls a living person's name, the soul answers and is dragged away. He tucked the final chapter between the ledger's pages.","저승 명부를 들고 다니는 염라의 사자.":"A jeoseung saja of Yeomra who carries the ledger of the underworld.","석굴 입구를 천 년 동안 지킨 돌 수문장. 누가 지키라고 했는지는 잊었지만 지키는 일만은 잊지 않았다.":"A stone gatekeeper who has guarded the cave entrance for a thousand years. It has forgotten who ordered it to stand guard, but never forgot the guarding.","석굴 입구를 천 년 동안 지킨 돌 수문장.":"A stone gatekeeper who guarded the cave entrance for a thousand years.","천 년을 살아 꼬리 아홉을 얻은 여우. 사람의 간 백 개를 먹으면 사람이 된다는 말을 아직도 믿고 있다.":"A fox that lived a thousand years and earned nine tails. It still believes that eating a hundred human livers will make it human.","천 년을 살아 꼬리 아홉을 얻은 여우.":"A fox that lived a thousand years and earned nine tails.","용이 되지 못한 큰 구렁이. 여의주를 얻지 못한 원망으로 얼음 골짜기에 똬리를 틀었다.":"A great serpent that never became a dragon. Bitter at never winning the wish-granting pearl, it coiled itself in the ice valley.","용이 되지 못한 큰 구렁이.":"A great serpent that never became a dragon.","쇠붙이를 먹고 자라는 짐승. 바늘 하나로 시작해 성문 쇠빗장까지 삼켰다는 옛이야기가 있다. 불로도 죽지 않는다 하여 '불가살이'.":"A beast that grows by eating metal. An old tale says it began with a single needle and ended up swallowing even the iron bolt of a castle gate. Not even fire can kill it, hence the name 'bulgasari.'","쇠붙이를 먹고 자라는 짐승.":"A beast that grows by eating metal.","흰 털이 긴 산짐승. 사람 목소리를 흉내 내어 '이리 와' 하고 부른다. 대답하면 안 된다.":"A long-furred white mountain beast. It mimics human voices and calls, \"Come here.\" Never answer.","흰 털이 긴 산짐승.":"A long-furred white mountain beast.","어둠이 뭉쳐 생긴 요괴. 쳐다볼수록 커지고, 고개를 숙이면 작아진다는 어둑시니.":"A yokai born from clotted darkness. The eodukshini grows the more you stare at it, and shrinks when you bow your head.","어둠이 뭉쳐 생긴 요괴.":"A yokai born from clotted darkness.","지나가는 곳마다 가뭄이 든다는 쇠 기운의 용. 강철이가 지나간 들판엔 풀 한 포기 남지 않는다.":"A dragon of iron energy said to bring drought wherever it passes. Not a single blade of grass remains in fields Gangcheori has crossed.","지나가는 곳마다 가뭄이 든다는 쇠 기운의 용.":"A dragon of iron energy that brings drought wherever it passes.","물에 빠져 죽은 넋. 혼자 가기 외로워 물가 사람의 발목을 잡아끈다.":"The soul of one who drowned. Too lonely to go alone, it grabs the ankles of those by the water and drags them in.","물에 빠져 죽은 넋.":"The soul of one who drowned.","밤길 사람 뒤를 소리 없이 따라오는 그슨대. 돌아보면 사라지고, 다시 걸으면 한 걸음 더 가까이 있다.":"The geuseundae silently follows travelers on night roads. Look back and it vanishes; walk on, and it is one step closer.","밤길 사람 뒤를 소리 없이 따라오는 그슨대.":"The geuseundae silently follows travelers on night roads.","사람 머리를 짓누르는 커다란 귀신. 밤에 가위눌리는 건 두억시니가 앉아서라고 한다.":"A huge ghost that presses down on people's heads. They say nightmare paralysis comes from a dueoksini sitting on you.","사람 머리를 짓누르는 커다란 귀신.":"A huge ghost that presses down on people's heads.","다리가 하나뿐인 도깨비. 씨름을 좋아해서, 왼쪽으로 넘기면 쉽게 이긴다는 비법이 전해진다.":"A one-legged dokkaebi. It loves ssireum wrestling, and the secret handed down says you can beat it easily by tipping it to the left.","다리가 하나뿐인 도깨비.":"A one-legged dokkaebi.","석굴 박쥐들이 우두머리를 따라 요괴가 되었다. 피 냄새를 맡으면 떼로 몰려든다.":"The cave bats followed their leader and became yokai. At the scent of blood, they swarm in flocks.","석굴 박쥐들이 우두머리를 따라 요괴가 되었다.":"The cave bats followed their leader and became yokai.","땅속 길을 다 안다는 두더지 장군. 석굴이 무너지지 않는 건 이 장군이 굴을 받쳐서라고도 한다.":"A mole general who knows every path underground. Some say the cave has not collapsed because this general holds up its tunnels.","땅속 길을 다 안다는 두더지 장군.":"A mole general who knows every path underground.","객지에서 죽어 고향에 돌아가지 못한 넋. 길 가는 사람에게 붙어 함께 가려 한다.":"The soul of one who died far from home and never returned. It clings to travelers, wanting to go along.","객지에서 죽어 고향에 돌아가지 못한 넋.":"The soul of one who died far from home and never returned.","비 오는 밤 들판에 떠다니는 푸른 불. 따라가면 길을 잃는다.":"A blue flame drifting over the fields on rainy nights. Follow it and you will lose your way.","비 오는 밤 들판에 떠다니는 푸른 불.":"A blue flame drifting over the fields on rainy nights.","마을을 지키던 돌장승이 요괴의 기운을 먹고 움직이기 시작했다. 본래는 착한 수호신이었다.":"The stone jangseung that guarded the village fed on yokai energy and began to move. It was once a kindly guardian.","마을을 지키던 돌장승이 요괴의 기운을 먹고 움직이기 시작했다.":"The stone jangseung that guarded the village fed on yokai energy and began to move.","겨울을 몰고 오는 동장군. 입김 한 번에 강물이 얼고, 성질이 나면 우박을 뿌린다.":"General Winter, who brings the cold season. One breath freezes a river, and in a temper he rains down hail.","겨울을 몰고 오는 동장군.":"General Winter, who brings the cold season.","눈보라 속에서 길을 잃은 사람이 된 귀신. 하얀 옷 때문에 눈 속에서 보이지 않는다.":"A ghost that was once a traveler lost in a blizzard. Its white clothes make it invisible in the snow.","눈보라 속에서 길을 잃은 사람이 된 귀신.":"A ghost that was once a traveler lost in a blizzard.","북쪽 산신을 모시던 흰 곰. 얼음 동굴에 갇혀 신장(神將)이 되었다.":"A white bear that served the northern mountain god. Trapped in an ice cave, it became a divine general.","북쪽 산신을 모시던 흰 곰.":"A white bear that served the northern mountain god.","얼음 구슬을 품은 여우. 구미호의 먼 친척이라 자랑하지만 꼬리는 하나다.":"A fox holding an ice orb. It boasts of being a distant relative of the gumiho, but it has only one tail.","얼음 구슬을 품은 여우.":"A fox holding an ice orb.","서리 늑대 무리의 우두머리. 달이 뜨면 무리를 불러 사냥한다.":"Leader of the frost wolf pack. When the moon rises, it calls the pack to hunt.","서리 늑대 무리의 우두머리.":"Leader of the frost wolf pack.","고드름을 화살 삼아 쏘는 궁수 귀신. 살아서 명궁이었으나 얼음 골짜기에서 길을 잃었다.":"An archer ghost who shoots icicles as arrows. A master archer in life, he lost his way in the ice valley.","고드름을 화살 삼아 쏘는 궁수 귀신.":"An archer ghost who shoots icicles as arrows.","눈사람에 깃든 장난꾸러기 도깨비. 뚝딱 소리와 함께 눈덩이를 굴려 온다.":"A mischievous dokkaebi dwelling in a snowman. With a thunk, it comes rolling snowballs your way.","눈사람에 깃든 장난꾸러기 도깨비.":"A mischievous dokkaebi dwelling in a snowman.","학 천 마리가 얼어붙어 하나가 된 요괴. 날갯짓마다 눈보라가 인다.":"A yokai formed when a thousand cranes froze into one. Every flap of its wings stirs up a blizzard.","학 천 마리가 얼어붙어 하나가 된 요괴.":"A yokai formed when a thousand cranes froze into one.","부엌을 지키는 조왕신이 대장간 불에 노해 성난 신이 되었다. 화로를 함부로 다루는 자를 용서하지 않는다.":"Jowang, the kitchen god, was enraged by the forge fire and became a wrathful deity. He forgives no one who handles the furnace carelessly.","부엌을 지키는 조왕신이 대장간 불에 노해 성난 신이 되었다.":"Jowang, the kitchen god, was enraged by the forge fire and became a wrathful deity.","해와 달을 삼키려다 뜨거워 뱉었다는 불개. 일식·월식이 불개 짓이라는 옛말이 있다.":"The fire dog that tried to swallow the sun and moon, then spat them out, burned. Old tales blame eclipses on its mischief.","해와 달을 삼키려다 뜨거워 뱉었다는 불개.":"The fire dog that tried to swallow the sun and moon, then spat them out, burned.","대장간 쇠붙이에 깃든 도깨비. 망치질 소리에 맞춰 춤추듯 싸운다.":"A dokkaebi dwelling in forge iron. It fights as if dancing to the ring of the hammer.","대장간 쇠붙이에 깃든 도깨비.":"A dokkaebi dwelling in forge iron.","불타는 수레를 끄는 귀신. 죄 많은 넋을 실어 나른다는 화차.":"A ghost that pulls a blazing cart. The hwacha is said to carry sinful souls away.","불타는 수레를 끄는 귀신.":"A ghost that pulls a blazing cart.","불을 머금은 여우. 꼬리를 흔들면 도깨비불이 튄다.":"A fox that holds fire within. When it swishes its tail, goblin flames fly.","불을 머금은 여우.":"A fox that holds fire within.","용암 속에서 사는 두꺼비. 늪 두꺼비 왕의 사촌이라는데, 서로 사이가 나쁘다.":"A toad that lives in lava. Said to be cousin to the Swamp Toad King, though the two hate each other.","용암 속에서 사는 두꺼비.":"A toad that lives in lava.","칼을 다 벼리지 못하고 죽은 대장장이의 원귀. 아직도 모루 앞을 떠나지 못한다.":"The vengeful ghost of a smith who died before finishing his blade. He still cannot leave the anvil.","칼을 다 벼리지 못하고 죽은 대장장이의 원귀.":"The vengeful ghost of a smith who died before finishing his blade.","불꽃 깃털의 새. 지나간 하늘에 붉은 줄이 남는다.":"A bird with feathers of flame. A red streak lingers in the sky where it passes.","불꽃 깃털의 새.":"A bird with feathers of flame.","사람 키보다 긴 왕지네. 닭이 천적이라 닭 울음소리를 싫어한다.":"A giant centipede longer than a man is tall. Chickens are its natural enemy, so it loathes their crowing.","사람 키보다 긴 왕지네.":"A giant centipede longer than a man is tall.","늪가 오두막에 사는 거미 여인. 길 잃은 나그네를 묵어 가라 붙잡는다.":"A spider woman living in a hut by the swamp. She waylays lost travelers, bidding them stay the night.","늪가 오두막에 사는 거미 여인.":"A spider woman living in a hut by the swamp.","곳간을 지키던 업구렁이가 늪으로 쫓겨나 사나워졌다.":"The guardian serpent that once kept the granary was driven into the swamp, and grew savage.","얼굴에 눈·코·입이 없는 달걀귀신. 원한이 너무 깊어 얼굴마저 지워졌다.":"An egg ghost with no eyes, nose, or mouth. Its grudge ran so deep that even its face was erased.","얼굴에 눈·코·입이 없는 달걀귀신.":"An egg ghost with no eyes, nose, or mouth.","독 안개를 먹고 자란 버섯 요괴. 포자를 뿜어 늪을 넓힌다.":"A mushroom yokai raised on poison mist. It spews spores to spread the swamp.","독 안개를 먹고 자란 버섯 요괴.":"A mushroom yokai raised on poison mist.","늪의 피를 빨아 몸집이 커진 거머리 요괴.":"A leech yokai grown fat on the blood of the swamp.","두꺼비 왕의 오른팔 장군. 등의 혹마다 독이 가득하다.":"The Toad King's right-hand general. Every wart on his back brims with poison.","두꺼비 왕의 오른팔 장군.":"The Toad King's right-hand general.","물과 숲의 정령 망량. 사람 흉내를 내어 길을 묻고는 엉뚱한 길을 알려 준다.":"Mangnyang, spirit of water and forest. It mimics a person, asks the way, then points you down the wrong path.","물과 숲의 정령 망량.":"Mangnyang, spirit of water and forest.","저승차사 가운데 으뜸이라는 강림도령. 염라대왕도 함부로 못 한다는 담력의 차사.":"Gangnim Doryeong, foremost of the jeoseung saja. A reaper so bold that even King Yeomra dares not cross him.","저승차사 가운데 으뜸이라는 강림도령.":"Gangnim Doryeong, foremost of the jeoseung saja.","소 머리와 말 얼굴의 저승 옥졸. 둘이 늘 함께 다닌다.":"Ox-Head and Horse-Face, jailers of the underworld. The two always walk together.","소 머리와 말 얼굴의 저승 옥졸.":"Ox-Head and Horse-Face, jailers of the underworld.","망자의 죄를 저울질하는 저승 판관. 붓 한 획에 지옥과 극락이 갈린다.":"The underworld judge who weighs the sins of the dead. One stroke of his brush divides hell from paradise.","망자의 죄를 저울질하는 저승 판관.":"The underworld judge who weighs the sins of the dead.","옳고 그름을 가린다는 상상의 짐승 해치. 저승 문을 지키며 거짓말쟁이를 들이받는다.":"The haetae, a legendary beast said to tell right from wrong. It guards the gates of the underworld and gores liars.","옳고 그름을 가린다는 상상의 짐승 해치.":"The haetae, a legendary beast said to tell right from wrong.","억울하게 죽은 장수의 원귀. 아직 끝나지 않은 싸움을 계속하고 있다.":"The vengeful ghost of a general who died wronged. He fights on in a battle that never ended.","억울하게 죽은 장수의 원귀.":"The vengeful ghost of a general who died wronged.","혼례를 못 치르고 죽은 손각시. 신부 옷차림 그대로 저승을 떠돈다.":"A songakshi, a maiden who died before her wedding. She wanders the underworld still in her bridal garb.","혼례를 못 치르고 죽은 손각시.":"A songakshi, a maiden who died before her wedding.","장가를 못 가고 죽은 총각 귀신 몽달귀신. 짝을 찾아 헤맨다.":"Mongdal, the ghost of a bachelor who died unwed. He roams in search of a bride.","장가를 못 가고 죽은 총각 귀신 몽달귀신.":"Mongdal, the ghost of a bachelor who died unwed.","긴 머리를 풀어 헤친 처녀귀신. 한을 풀어 줄 사람을 기다린다.":"A maiden ghost with long, unbound hair. She waits for someone to ease her sorrow.","긴 머리를 풀어 헤친 처녀귀신.":"A maiden ghost with long, unbound hair.","저승 소식을 이승에 전한다는 까마귀. 지붕 위에서 울면 누군가 떠난다고 했다.":"A crow said to carry word from the underworld. When it cried from a rooftop, they said someone would soon depart.","저승 소식을 이승에 전한다는 까마귀.":"A crow said to carry word from the underworld.","저승 맨 바깥 문을 지키는 거인. 산 사람의 발소리는 천 리 밖에서도 듣는다.":"A giant guarding the outermost gate of the underworld. He can hear a living man's footsteps from a thousand li away.","저승 맨 바깥 문을 지키는 거인.":"A giant guarding the outermost gate of the underworld.","벼루에 엎질러진 먹물이 요괴록의 기운을 먹고 굴러다닌다.":"Ink spilled from an inkstone feeds on the energy of Yogoerok and rolls about.","피 냄새를 따라 날아드는 박쥐 떼.":"A swarm of bats drawn by the scent of blood.","석굴에 묻힌 옛 병사의 뼈가 활을 들었다.":"The bones of an old soldier buried in a stone cave have taken up a bow.","돌무더기에 깃든 도깨비. 몸통 박치기를 좋아한다.":"A dokkaebi dwelling in a pile of stones. It loves to charge headlong.","돌무더기에 깃든 도깨비.":"A dokkaebi dwelling in a pile of stones.","들판의 도깨비불이 주술을 배웠다.":"A will-o'-the-wisp of the fields has learned sorcery.","그림자 도깨비 왕의 그림자에서 떨어져 나온 자객.":"An assassin split off from the shadow of the Shadow Dokkaebi King.","키는 작아도 심술은 큰 꼬마 도깨비.":"A small dokkaebi, short in stature but big on spite.","상여를 장식하던 꼭두 인형이 혼자 걸어 다닌다.":"A kkokdu figure that once adorned a funeral bier now walks on its own.","찢긴 요괴록 종이가 바람을 타고 귀신이 되었다.":"A torn page of Yogoerok rode the wind and became a ghost.","마을 어귀 장승이 요괴 기운에 홀려 돌진한다.":"A jangseung from the village gate, bewitched by yokai energy, charges forward.","늪의 독을 품은 두꺼비.":"A toad full of swamp poison.","각시탈을 쓴 원귀. 탈 속 얼굴은 아무도 모른다.":"A vengeful ghost in a gaksi mask. No one knows the face beneath.","각시탈을 쓴 원귀.":"A vengeful ghost in a gaksi mask.","솟대 위에 앉아 있던 나무 새가 까마귀 요괴가 되었다.":"The wooden bird perched atop the sotdae has become a crow yokai.","사람으로 둔갑하는 너구리. 순식간에 자리를 바꾼다.":"A tanuki that shapeshifts into a human. It swaps places in the blink of an eye.","사람으로 둔갑하는 너구리.":"A tanuki that shapeshifts into a human.","장 도달":"Chapter Reached","얻는 법: 스토리 · 스토리 {0}장 도달":"How to get: Story · Reach Chapter {0} in Story","스토리 {0}장 도달":"Reach Chapter {0} in the story","스토리 {0}장 도달 + 저주 스테이지 {1}번":"Reach Story Chapter {0} + Cursed Stage {1} times","스토리 {0}장 도달 + 스킬 {1}번 사용":"Reach Story Chapter {0} + use skills {1} times","스토리 {0}장 도달 + 펫 {1}종 모으기":"Reach Story Chapter {0} + collect {1} pet types","스토리 {0}장 도달 + 정예 {1}마리":"Reach Story Chapter {0} + defeat {1} elites","요괴록 {0}장 도감 완성 ({1}종)":"Complete the Yogoerok Chapter {0} Bestiary ({1} types)","요괴마다 약한 속성이 있어요 — 장 이름 아래를 보세요":"Each yokai has a weak element — check below the chapter name","장 보스들을 줄줄이 상대하다니 배짱 한번 좋네. 다음엔 펫이랑 보물도 잘 맞춰 가요.":"Taking on the Chapter bosses one after another—you've got guts. Next time, bring pets and relics that suit each other well.","이 아래엔 두꺼비가 왕 노릇을 한다오.":"Down below, a toad plays at being king.","엽전만 있으면 요괴 잡을 물건은 다 있소이다.":"Got coins? Then I've got everything you need to hunt yokai.","엽전 {0} · 모자라요":"{0} coins · Not enough","엽전이 모자라요":"Not enough coins","이번 원정 동안 계속 적용":"Lasts for this whole run","토벌 시즌 경험 +{0}":"Hunt Season XP +{0}","공지":"Notices","새 영웅 합류":"New Hero Joins","눌러서 계속":"Tap to continue","눌러서 계속 · {0}/{1}":"Tap to continue · {0}/{1}","{0}급":"Rank {0}","이 영웅으로 출발 ▶":"Start with This Hero ▶","이 영웅으로 출발":"Start with This Hero","구르기 버튼으로 구르는 동안에는 공격을 맞지 않아요":"You can't be hit while rolling with the roll button","설치·낙하·순간이동 스킬은 자리를 고를 수 있어요.":"Placed, falling and teleport skills let you choose a spot.","스킬 버튼을 끌어서":"Drag the skill button","자리를 고르고 떼면 시전 (그냥 누르면 가까운 적에게)":"to choose a spot, then release to cast (just tap to target the nearest enemy)","구르기 버튼":"roll button","오른쪽 위":"Tap the","작은 지도":"mini-map","를 누르면":"at the top right to","공격":"Attack","오른쪽 큰 칼 버튼 (누르고 있으면 연속, 가까운 요괴 쪽으로)":"Big sword button on the right (hold to keep attacking, aims at the nearest yokai)","스킬 버튼을 끌어 자리를 고르고 떼면 시전":"Drag the skill button to choose a spot, then release to cast","액티브 칸의 자물쇠를 눌러 풀어요":"tap the lock on the active slot to unlock","자물쇠를 눌러 풀기":"tap the lock to unlock","멈춤 · 소리":"Pause · Sound","나가기":"Leave","장 보스 {0}번 처치":"Defeat chapter bosses {0} times","보물상자":"Treasure Chest","옛 토벌꾼이 남긴 상자":"Chest left by an old hunter","안내 화살표":"Guide Arrow","보스·출구가 바로 옆 방일 때와 홍살문이 열렸을 때만 길을 가리켜요":"Points the way only when the boss or exit is in the next room, or when the Red Gate opens","구석구석 탐험 완료":"Fully Explored","등불 축복 받기":"Get Lantern Blessing","등불 축복":"Lantern Blessing","짧은 광고를 보면 {0}분 동안 혼불 ×{1}":"Watch a short ad for Soulfire ×{1} for {0} min","혼불 ×{0} · {1}분 남음":"Soulfire ×{0} · {1} min left","등불 축복 ×{0}":"Lantern Blessing ×{0}","시험판 출석 {0}일째":"Test Build Check-in — Day {0}","시험판 기간에 열나흘을 들르면 '첫 등불 길잡이' 칭호를 드려요. 하루를 걸러도 이어서 세요.":"Visit on 14 days during the test to earn the title 'First Lantern Guide'. Missed days don't reset your count.","시험판 출석":"Test Check-in","첫 등불 길잡이":"First Lantern Guide","엽전 +{0}%, 이동 속도 +{1}%":"Yeop +{0}%, Move Speed +{1}%","시험판 {0}일 출석":"Check in on {0} days of the test","아무도 걷지 않은 고갯길에 처음 등불을 걸고 뒷사람 길을 밝힌 이에게 내린 호패라":"A tally granted to the one who first hung a lantern on an untrodden pass, lighting the way for those who followed.","시험판 한마디":"A Word on the Test","— 고르기만 해도 돼요":"— just tapping is fine","재미":"Fun","가장 좋았던 것":"Best part","그만두고 싶던 순간":"When I wanted to quit","싸움 손맛":"Combat feel","영웅 모으기":"Collecting heroes","이야기":"Story","그림·음악":"Art & music","너무 어려움":"Too hard","지루함":"Boring","조작이 불편":"Awkward controls","끊김·느림":"Lag / slow","뭘 할지 모르겠음":"Didn't know what to do","없었음":"Never","한 줄 더 남기기 (안 적어도 돼요)":"Add a line (optional)","다음에":"Later","별이나 하나라도 골라 주세요":"Please pick at least one","고마워요! 다음 판에 꼭 반영할게요":"Thank you! We'll put it to use","연결이 오래 걸려요 — 조금만 기다려 주세요":"Connecting is taking a while — please wait a moment","연결이 오래 걸려요 — 둘 다 같은 와이파이에 있으면 더 잘 이어져요":"Connecting is taking a while — it works best when you're both on the same Wi-Fi","점검 중이에요":"Under Maintenance","더 좋은 요괴록을 위해 잠시 손보고 있어요.":"We're making Yogoerok better. Please check back soon.","끝나는 때: {0}":"Ends: {0}","점검이 끝나면 이 화면이 저절로 닫혀요.":"This screen closes by itself when maintenance ends.","다시 확인":"Check again","곧 점검이 시작돼요 — 이번 판을 마치면 접속이 잠시 닫혀요":"Maintenance starts soon — the game will close briefly after this run","점검이 끝났어요 — 다시 즐겨 주세요":"Maintenance is over — enjoy!","지금은 점검 중이 아니에요":"Not under maintenance right now","업데이트 안내":"Update Available","진행은 안전하게 저장돼요.":"Your progress is saved safely.","지금 업데이트":"Update now","앱 업데이트가 필요해요":"App update required","Play 스토어에서 요괴록 앱을 업데이트해 주세요. 진행은 그대로 남아 있어요.":"Please update Yogoerok on the Play Store. Your progress stays as it is.","Play 스토어 열기":"Open Play Store","알림":"Notifications","알림 받기":"Get notifications","밤 9시부터 아침 9시까지는 보내지 않아요":"Nothing is sent between 9 PM and 9 AM","주막 창고가 가득 찼을 때":"When the Tavern Storehouse is full","쉬는 동안 쌓인 혼불을 받으러 올 때":"Time to collect the Soulfire that piled up","출석 보상":"Check-in reward","다음 날 저녁 7시":"7 PM the next day","오랜만에":"Haven't seen you","사흘 동안 들르지 않았을 때 한 번":"Once, after 3 days away","알림은 Play 스토어에서 받은 앱에서 쓸 수 있어요.":"Notifications are available in the app from the Play Store.","폰에서 '알림 허용'을 눌러 주세요":"Please tap 'Allow' for notifications on your phone","알림을 받을까요?":"Turn on notifications?","받을래요":"Yes, please","괜찮아요":"No thanks","주막 창고가 가득 찼어요":"The Tavern Storehouse is full","오늘의 출석 보상이 기다려요":"Today's check-in reward is waiting","등불 상점":"Lantern Shop","구매 복원":"Restore purchases","환불·청약철회 안내":"Refunds & withdrawal","가지고 있어요":"Owned","값 불러오는 중":"Loading price","광고 없이 축복":"Blessing Without Ads","시작 꾸러미":"Starter Bundle","주막 단골패 (30일)":"Tavern Regular's Pass (30 days)","토벌 시즌 상급 보상":"Hunt Season Premium Rewards","코인 한 줌":"Handful of Jade","코인 꾸러미":"Pouch of Jade","코인 궤짝":"Chest of Jade","코인 곳간":"Storehouse of Jade","등불 후원 (응원)":"Lantern Patron (support)","등불 후원자":"Lantern Patron","주막 단골패":"Tavern Regular Pass","주막 단골패 {0}일 남음":"Tavern Regular Pass — {0} days left","시즌 상급 보상":"Season Premium Rewards","상급 +코인 {0}":"Premium +{0} Coins","상급 +은전 {0}":"Premium +{0} Jade","능력치 없음 — 만든 이를 응원한 표식":"No stats — a mark of supporting the creator","꺼져 가는 등잔에 제 기름을 나눠 붓고 이름도 남기지 않았다는 이에게 내린 호패라":"A tally granted to one who poured their own oil into a dying lamp and left no name.","등불 후원":"Lantern patron","스킬 장착":"Equip Skills","같은 스킬을 또 뽑으면 Lv.업 (피해 +{0}%, 최대 Lv.{1})":"Summon the same skill again to level it up (damage +{0}%, max Lv.{1})","{0}번 칸":"Slot {0}","앞으로 돌진하며 지나간 적에게 {0}% 피해 · {1}초":"Dash forward, dealing {0}% damage to enemies in your path · {1}s","직선 광선 {0}% + 기절 · {1}초":"Straight beam {0}% + stun · {1}s","번개가 {0}명에게 튀며 각 {1}% · {2}초":"Lightning chains to {0} enemies for {1}% each · {2}s","화살 {0}발 각 {1}% · {2}초":"{0} arrows, {1}% each · {2}s","부딪히면 폭발 {0}% · {1}초":"Explodes on impact for {0}% · {1}s","고유":"Unique","앞쪽을 세 번 베어 각 {0}% · {1}초":"Slash three times in front, {0}% each · {1}s","독침 {0}% + {1}초 중독 · {2}초":"Poison needle {0}% + {1}s poison · {2}s","주변 {0}% 피해 · {1}초":"{0}% damage around you · {1}s","돌을 던져 {0}% 피해 · {1}초":"Throw a stone for {0}% damage · {1}s","앞쪽 {0}% 피해 · {1}초":"{0}% damage in front · {1}s","주변 적에게 {0}% 피해 + 밀쳐냄 · {1}초":"{0}% damage to nearby enemies + knockback · {1}s","순간이동하며 주변 적을 {0}초 동안 멈추고, {1}초 동안 무적 · {2}초":"Teleport, freezing nearby enemies for {0}s and becoming invincible for {1}s · {2}s","번개처럼 돌진 {0}%, 무적 · {1}초":"Dash like lightning for {0}%, invincible · {1}s","순간이동 후 착지 {0}% · {1}초":"Teleport and land for {0}% · {1}s","{0}초 동안 이동 +{1}%, 받는 피해 -{2}% · {3}초":"For {0}s: move speed +{1}%, damage taken -{2}% · {3}s","가리킨 곳으로 순간이동 · {0}초":"Teleport to the target spot · {0}s","돌진하며 {0}% 피해 · {1}초":"Dash for {0}% damage · {1}s","가리킨 곳 쪽으로 짧게 돌진 · {0}초":"Short dash toward the target spot · {0}s","{0}초 동안 이동 +{1}% · {2}초":"For {0}s: move speed +{1}% · {2}s","{0}초 동안 받는 피해 -{1}%, 최대 체력 {2}% 보호막 · {3}초":"For {0}s: damage taken -{1}%, shield worth {2}% of max HP · {3}s","{0}초 동안 무적 + 체력 {1}% 회복 · {2}초":"Invincible for {0}s + restore {1}% HP · {2}s","{0}초 동안 결계를 펼침 (안에서 받는 피해 -{1}%, 적에게 초당 {2}% 피해) · {3}초":"Raise a ward for {0}s (damage taken inside -{1}%, {2}% damage per second to enemies) · {3}s","{0}초 동안 초당 체력 {1}% 회복 · {2}초":"Restore {1}% HP per second for {0}s · {2}s","{0}초 동안 받는 피해 -{1}% · {2}초":"For {0}s: damage taken -{1}% · {2}s","주변 적을 {0}초 동안 얼리고 {1}% 피해 · {2}초":"Freeze nearby enemies for {0}s and deal {1}% damage · {2}s","가리킨 곳에 {0}초 동안 덩굴이 돋아 적을 느리게 하고 초당 {1}% 피해 · {2}초":"Vines sprout at the target spot for {0}s, slowing enemies and dealing {1}% damage per second · {2}s","체력 {0}% 회복 · {1}초":"Restore {0}% HP · {1}s","체력 {0}%만큼 보호막 · {1}초":"Shield worth {0}% of HP · {1}s","{0}번 칸 · 궁극기":"Slot {0} · Ultimate","{0}초 동안 주변을 {1}번 베어 각 {2}% 피해 · {3}초":"For {0}s, slash around you {1} times for {2}% each · {3}s","방 전체에 {0}% 피해 + {1}초 기절 · {2}초":"{0}% damage to the whole room + {1}s stun · {2}s","거대한 검기 {0}% (모든 적 꿰뚫음) · {1}초":"Giant sword wave {0}% (pierces all enemies) · {1}s","적에게 벼락 {0}번, 각 {1}% 피해 · {2}초":"{0} lightning strikes, {1}% each · {2}s","길게 뻗는 불길로 {0}% 피해 · {1}초":"A long jet of flame for {0}% damage · {1}s","해골 병사 {0}명을 {1}초 동안 부림 · {2}초":"Command {0} skeleton soldiers for {1}s · {2}s","가리킨 곳 주변에 별똥별 {0}개가 떨어져 각 {1}% 피해 · {2}초":"{0} falling stars strike around the target spot for {1}% each · {2}s","가리킨 곳에 {0}초 동안 화살 폭풍 (초당 {1}% 피해) · {2}초":"Arrow storm at the target spot for {0}s ({1}% damage per second) · {2}s","주변에 {0}% 피해를 주는 폭발 · {1}초":"An explosion dealing {0}% damage around you · {1}s","원혼 {0}마리를 {1}초 동안 부림 · {2}초":"Command {0} vengeful spirits for {1}s · {2}s","서비스를 끝낼 때는 최소 {0}일 전에 게임 안에서 알려요. 그때 남아 있는 유료 코인은 관련 법에 따라 환불해요.":"If the service ends, we will announce it in the game at least {0} days ahead. Paid coins remaining at that time are refunded as the law requires.","유료 상품":"Paid items","유료로 산 코인은 산 날부터 {0}년 동안 쓸 수 있어요. 환불된 결제로 받은 재화는 회수할 수 있어요.":"Paid coins can be used for {0} years from the purchase date. Goods received from a refunded payment may be taken back.","미성년자가 법정대리인 동의 없이 결제했다면 본인이나 법정대리인이 취소할 수 있어요.":"If a minor paid without a legal guardian's consent, the minor or the guardian may cancel the purchase.","보상형 광고":"Rewarded ads",": 원할 때만 광고를 보고 보상을 받아요(하루 횟수 제한). 판 도중에 저절로 나오는 광고는 없어요.":": You watch an ad only when you choose to, and receive a reward (daily limits apply). No ads appear on their own during a run.","광고(앱)":"Ads (app)",": 보상형 광고는 Google AdMob 이 보여 주며, 광고를 위해 기기의 광고 ID·대략적인 위치(IP 기준)·기기 정보를 Google 이 처리해요(미국). 폰 설정 → 개인정보 보호 → 광고에서 광고 ID 를 지우거나 맞춤 광고를 끌 수 있어요.":": Rewarded ads are shown by Google AdMob. To show ads, Google processes your device's advertising ID, approximate location (by IP) and device information (in the USA). You can delete the advertising ID or turn off personalized ads in your phone's Settings → Privacy → Ads.","결제(앱)":"Payments (app)",": 결제는 Google Play 가 처리하며, 게임은 주문 번호와 산 상품만 계정에 저장해요. 카드 정보는 받지 않아요.":": Payments are handled by Google Play. The game stores only the order number and the item you bought in your account. We never receive card details.","강화 '바람 신발' — 이동 속도 +{0}%":"Blessing 'Wind Shoes' — move speed +{0}%","강화 '깨달음'·'송장 불벼락' — 대신 판 내내 강철의 저주 (요괴가 받는 피해 -{0}%)":"Blessings 'Enlightenment' and 'Corpse Fire Bolt' — in return, the Curse of Steel for the whole run (yokai take -{0}% damage)","부드럽게 하려고 고급 그래픽을 껐어요":"High-quality graphics were turned off to keep the game smooth","강화 '부적 다발' — 스킬 대기 -{0}%":"Blessing 'Talisman Bundle' — skill cooldown -{0}%","강화 '급소 찌르기'·'깨달음' — 대신 판 내내 피의 저주 (받는 피해 +{0}%)":"Blessings 'Vital Strike' and 'Enlightenment' — in return, the Curse of Blood for the whole run (damage taken +{0}%)","구글 계정으로 시작":"Continue with Google","다른 기기에서도 같은 구글 계정으로 이어서 해요":"Pick up where you left off on any device with the same Google account","게스트로 바로 시작":"Play as Guest","게스트로 이어서 하기":"Continue as Guest","가입 없이 바로 시작해요":"Start right away, no sign-up","가입 없이 바로 시작해요 · 나중에 설정에서 구글 계정에 연동할 수 있어요":"Start right away, no sign-up · you can link a Google account later in Settings","☁️ 구글 계정 확인 중…":"☁️ Checking Google account…","☁️ 준비 중…":"☁️ Getting ready…","구글 계정에 연동됨":"Linked to Google account","기기를 바꾸거나 앱을 지워도, 로그인 화면에서 구글 계정으로 시작을 누르면 이어서 해요.":"Even if you change devices or delete the app, tap Continue with Google on the login screen to keep playing.","게스트로 하는 중":"Playing as Guest","구글 계정 연동":"Link Google Account","구글 계정에 연동하면 기기를 바꾸거나 앱을 지워도 진행이 남아요.":"Link a Google account to keep your progress when you change devices or delete the app.","이미 쓰고 있는 구글 계정이에요":"This Google account is already in use","이 구글 계정에는 다른 진행이 저장돼 있어요.":"This Google account already has other progress saved.","그 진행으로 바꿔서 이어 할까요?":"Switch to that progress and continue?","지금 하던 진행은 이 기기에 남고, 그 구글 계정과 합쳐지지는 않아요.":"Your current progress stays on this device and is not merged into that Google account.","그 진행으로 바꾸기":"Switch to that progress","구글 계정에 연동했어요 — 이제 다른 기기에서도 이어서 해요":"Google account linked — you can now continue on other devices","로그인 화면에서 구글 계정으로 시작을 누르면 이어서 해요.":"Tap Continue with Google on the login screen to keep playing.","구글 계정을 골라 주세요":"Choose a Google account","구글 계정 고르기를 그만뒀어요":"Google sign-in was cancelled","인터넷 연결을 확인해 주세요":"Please check your internet connection","앱을 최신으로 업데이트하면 구글 계정을 쓸 수 있어요":"Update the app to use a Google account","이 기기에 로그인된 구글 계정이 없어요 — 기기 설정에서 구글 계정을 먼저 넣어 주세요":"No Google account on this device — add one in your device settings first","구글 계정을 확인하지 못했어요 — 잠시 뒤 다시 해 주세요":"Could not verify the Google account — please try again shortly","구글 로그인은 아직 준비 중이에요":"Google sign-in is not available yet","인터넷에 연결된 뒤 다시 해 주세요":"Please try again once you are online","▶ 광고 보고 다시 뽑기":"▶ Watch ad to reroll","다시 뽑기":"Reroll","강화 다시 뽑기":"Blessing Reroll","광고 없이 보상 플러스":"No-Ad Rewards Plus","'광고 없이 보상'에 코인 {0} · 혼불 {1} 을 더한 묶음. 한 번 사면 계속.":"'No-Ad Rewards' plus {0} coins and {1} soulfire. Buy once, keep forever.","광고를 보지 않고 바로 보상을 받아요 — 등불 축복 · 다시 일어나기 · 혼불 두 배 · 무료 뽑기 한 번 더 · 강화 다시 뽑기 (하루 횟수는 같아요). 한 번 사면 계속.":"Get rewards instantly without watching ads — Lantern Blessing · Rise Again · Double Soulfire · Extra Free Summon · Blessing Reroll (daily limits stay the same). Buy once, keep forever.","첫 보스를 잡은 뒤 사흘 동안만 — 코인 {0} · 엽전 {1} · 혼불 {2}":"Only for three days after your first boss — {0} coins · {1} yeopjeon · {2} soulfire","사업자 정보":"Business information","광고 없이 보상":"No-Ad Rewards","주막 단골패 ({0}일)":"Tavern Regular's Pass ({0} days)","{0}일 동안 매일 코인 {1} · 주막 창고 혼불 +{2}%. 다시 사면 {3}일 늘어나요.":"For {0} days: {1} Jade every day · Tavern Storehouse Soulfire +{2}%. Buying again adds {3} more days.","이번 달 시즌 모든 단계에 상급 보상(코인·혼불)을 더해요. 이미 받은 단계도 바로 더해 줘요.":"Adds premium rewards (Jade · Soulfire) to every tier of this month's season. Tiers you already claimed are granted at once.","코인 {0} (덤 {1})":"{0} Jade ({1} bonus)","만든 이를 응원해요 — '등불 후원자' 칭호(능력치 없음)":"Cheer on the maker — 'Lantern Patron' title (no stats)","유료 상품은 Play 스토어에서 받은 앱에서 살 수 있어요.":"Paid items can be bought in the app from the Play Store.","결제는 Google Play 로 해요. 산 상품은 계정에 저장돼요. 코인·꾸러미는 사면 바로 들어와 일부를 쓰면, 단골패는 기간이 시작되면 청약철회가 제한될 수 있어요.":"Payments go through Google Play. Purchases are saved to your account. Withdrawal may be limited once Jade or bundles are partly spent, or once a pass period has begun.","이번 주 길한 영웅":"This week's Featured Hero","누구와 함께할까요":"Who will you play with?","친구와":"With Friends","방 코드나 초대로":"By room code or invite","아무나와":"With Anyone","같은 모드를 찾는 토벌꾼과 바로":"Match right away with a hunter looking for the same mode","모드를 고르면 방 코드가 나와요 — 코드를 알려 주거나 친구를 불러요":"Pick a mode to get a room code — share the code or call a friend","모드를 고르면 같은 모드를 찾는 토벌꾼과 이어 줘요":"Pick a mode and we'll match you with a hunter looking for the same one","친구 목록":"Friends","친구 목록 · 새 신청 {0}":"Friends · {0} new request(s)","친구 목록 · {0}명":"Friends · {0}","아무나와: 같은 모드를 고른 다른 토벌꾼과 바로 이어 줘요. 기다리는 사람이 없으면 내가 방을 열고 기다려요. 함께한 뒤 대기방에서 '친구 맺기'를 누를 수 있어요.":"With Anyone: matches you right away with another hunter who picked the same mode. If nobody is waiting, you open a room and wait. Afterwards you can tap 'Add Friend' in the lobby.","친구":"Friends","내 친구 코드":"My Friend Code","코드 복사":"Copy Code","이 코드를 알려 주면 친구가 신청을 보낼 수 있어요.":"Share this code so a friend can send you a request.","친구 맺기":"Add Friend","코드 일곱 자리":"7-letter code","친구 코드 일곱 자리":"7-letter friend code","신청 보내기":"Send Request","신청은 둘 다 게임을 켜 둔 때에 전해져요. 모르는 사람과 함께한 뒤에는 대기방에서 '친구 맺기'를 누르면 돼요.":"Requests are delivered while both of you have the game open. After playing with someone new, tap 'Add Friend' in the lobby.","받은 신청":"Requests","친구 신청":"Friend request","거절":"Decline","확인 중…":"Checking…","부르기":"Invite","지우기":"Remove","쉬는 중":"Offline","접속 중":"Online","대기방에 있음":"In a lobby","원정 중":"On a run","한 번 더 누르면 지워요":"Tap again to remove","함께할 모드를 고르면 방을 만들고 부름을 보내요":"Pick a mode — we'll open a room and send the invite","아직 친구가 없어요.":"No friends yet.","왼쪽에서 코드를 넣어 신청을 보내거나, 내 코드를 알려 주세요.":"Enter a code on the left to send a request, or share your own code.","친구에게 이 코드를 알려 주거나 아래에서 친구를 불러요":"Share this code with a friend, or invite one below","함께 출발 ▶":"Start Together ▶","함께 출발":"Start Together","친구 부르기":"Invite a Friend","친구가 게임을 켜 두고 처음 화면에 있으면 부름이 바로 떠요.":"If your friend has the game open on the main screen, the invite pops up right away.","아직 친구가 없어요 — 함께하기 첫 화면의 친구 목록에서 코드를 주고받아 맺어요.":"No friends yet — exchange codes in Friends on the Play Together screen.","참가 · 아무나와":"Joining · With Anyone","같은 모드를 찾는 토벌꾼을 찾고 있어요…":"Looking for a hunter who wants the same mode…","같은 모드를 찾는 토벌꾼을 기다리고 있어요":"Waiting for a hunter who wants the same mode","짝을 찾았어요 — 준비되면 출발하세요":"Match found — start when you're ready","짝 찾는 중":"Finding a match","함께할 토벌꾼":"Your Partner","친구의 부름":"A Friend Calls","님이":"invites you to","에 불렀어요.":".","함께 가기":"Join","신청을 보냈어요 — 상대가 받으면 친구가 돼요":"Request sent — you'll be friends once they accept","친구가 됐어요":"You're now friends","지금 접속해 있지 않아요 — 친구가 게임을 켜 둔 때에 다시 보내 주세요":"They're not online — try again when your friend has the game open","친구 코드 일곱 자리를 넣어 주세요":"Enter a 7-letter friend code","내 코드예요":"That's your own code","이미 친구예요":"Already friends","친구는 {0}명까지 맺을 수 있어요":"You can have up to {0} friends","상대가 받은 신청이 너무 많아요":"They have too many pending requests","먼저 방을 만들어 주세요":"Open a room first","친구 코드를 복사했어요":"Friend code copied","지금은 빈 자리가 없어요 — 잠시 뒤에 다시 찾아 주세요":"No open spot right now — try again in a moment","상대가 나갔어요 — 다시 찾아요":"Your partner left — searching again","방장이 괴이한 방을 살피는 동안 강화 하나를 골라요":"While the host explores the strange room, pick one boon","벼릴 강화가 아직 없어요":"No boon to reforge yet","결투 등급전":"Ranked Duel","등급전":"Ranked","겨루기:":"Match:","연습 · 쉬움":"Practice · Easy","연습 · 보통":"Practice · Normal","연습 · 어려움":"Practice · Hard","오늘 코인 받는 승리는 다 채웠습니다":"Today's Jade wins are used up","강등 보호로 호패를 지켰습니다":"Demotion shield kept your tag","{0}점":"{0} pts","첫 겨룸 {0}/{1}":"Placement {0}/{1}","{0}연승":"{0}-win streak","이번 달 {0}승 {1}패":"This month {0}W {1}L","오늘 코인 받는 승리 {0}/{1}":"Jade wins today {0}/{1}","오늘 은전 받는 승리 {0}/{1}":"Jade wins today {0}/{1}","가장 높은 자리에 올랐습니다":"You've reached the top","가장 높은 자리":"Top rank","등급전 규칙":"Ranked Rules","다른 토벌꾼의 그림자와 세 판을 겨뤄 두 판을 먼저 이기면 승리. 서로 레벨 {0}, 제단·숙련·펫 없이 같은 조건입니다.":"Fight the shadow of another hunter — best of three. Both at level {0}, no Altar, Mastery or pets: equal terms.","이기면 점수를 얻고 지면 잃습니다. 센 상대를 이길수록 많이 얻고, 세 번 내리 이기면 덤이 붙습니다. 처음 다섯 판은 '첫 겨룸' — 얻는 점수가 두 배이고 져도 잃지 않습니다.":"Win to gain points, lose to drop them. Beating stronger opponents gives more, and three wins in a row add a bonus. Your first five matches are placements — double gains and no loss on defeat.","호패가 오른 뒤 세 판은 져도 내려가지 않고, 나무·회양목 호패는 내려가는 일이 없습니다.":"After a promotion you can't drop for three matches, and Wooden and Boxwood tags never drop.","달마다 새로 시작합니다. 점수의 여섯 할을 잇고, 그 달 가장 높았던 호패만큼 코인과 혼불을 받습니다. 겨루다 나가면 진 것으로 적습니다.":"A new season starts every month. You keep 60% of your points and receive Jade and Soulfire for your highest tag that month. Leaving a match counts as a loss.","첫 겨룸 {0}/{1} — 점수 두 배":"Placement {0}/{1} — double points","첫 겨룸 {0}/{1} — 져도 잃지 않음":"Placement {0}/{1} — no loss","{0}연승 덤 +{1}":"{0}-win streak bonus +{1}","길 안내 화살표":"Path Guide Arrow","방을 정리하면 다음에 갈 곳을 화살표로 가리켜요 — 보스·출구가 옆 방일 때와 홍살문이 열렸을 때. 멈춤 화면에서도 켜고 끌 수 있어요":"After clearing a room, an arrow points where to go next — when the boss or exit is next door and when the red gate opens. You can also toggle it on the pause screen","크게 맞거나 보스를 쓰러뜨릴 때":"On heavy hits and boss kills","설정 — 소리 · 길 안내 · 화면 버튼":"Settings — Sound · Path Guide · Buttons","음성 (보스·이야기)":"Voice (bosses · story)","기술 버튼 크기":"Skill button size","이동 패드 크기":"Move pad size","지난 등급전을 끝내지 않고 나가 진 것으로 적었습니다 ({0}점)":"You left your last ranked match — counted as a loss ({0} pts)","한 번 더 벼렸다":"reforged once more","{0}대{1} 대전 · 영웅 선택":"{0}v{1} Duel · Choose Hero","⚔️ {0}대{1} 대전 · 영웅 선택":"⚔️ {0}v{1} Duel · Choose Hero","나 (방장)":"Me (Host)","방장":"Host","방장 ·":"Host ·","기다리는 중…":"Waiting…","내 영웅 고르기":"Choose My Hero","(눌러서 바꾸기 · 보물·펫·칭호·스킬 장착도 그대로 가져가요)":"(tap to change · your relics, pet, title and equipped skills come along)","{0}명":"{0}","체력 {0} · 공격 {1} · 이동 {2} · 근접":"HP {0} · ATK {1} · Move {2} · Melee","방장 · 📖 스토리 협동":"Host · 📖 Story Co-op","방장 · 🐉 보스 레이드 협동":"Host · 🐉 Boss Raid Co-op","방장 · ♾️ 무한의 방 협동":"Host · ♾️ Endless Co-op","방장 · ⚔️ {0}대{1} 대전":"Host · ⚔️ {0}v{1} Duel","나무 호패":"Wooden Tag","나무 호패까지 {0}점":"{0} pts to Wooden Tag","나무 호패까지 -{0}점":"{0} pts to Wooden Tag","호패가 올랐습니다 — 나무 호패":"Promoted — Wooden Tag","호패가 내려갔습니다 — 나무 호패":"Demoted — Wooden Tag","등급전 · 나무 호패 {0}점":"Ranked · Wooden Tag {0} pts","지난 달 등급전 — 나무 호패":"Last month's Ranked — Wooden Tag","회양목 호패":"Boxwood Tag","회양목 호패까지 {0}점":"{0} pts to Boxwood Tag","회양목 호패까지 -{0}점":"{0} pts to Boxwood Tag","호패가 올랐습니다 — 회양목 호패":"Promoted — Boxwood Tag","호패가 내려갔습니다 — 회양목 호패":"Demoted — Boxwood Tag","등급전 · 회양목 호패 {0}점":"Ranked · Boxwood Tag {0} pts","지난 달 등급전 — 회양목 호패":"Last month's Ranked — Boxwood Tag","뿔 호패":"Horn Tag","뿔 호패까지 {0}점":"{0} pts to Horn Tag","뿔 호패까지 -{0}점":"{0} pts to Horn Tag","호패가 올랐습니다 — 뿔 호패":"Promoted — Horn Tag","호패가 내려갔습니다 — 뿔 호패":"Demoted — Horn Tag","등급전 · 뿔 호패 {0}점":"Ranked · Horn Tag {0} pts","지난 달 등급전 — 뿔 호패":"Last month's Ranked — Horn Tag","상아 호패":"Ivory Tag","상아 호패까지 {0}점":"{0} pts to Ivory Tag","상아 호패까지 -{0}점":"{0} pts to Ivory Tag","호패가 올랐습니다 — 상아 호패":"Promoted — Ivory Tag","호패가 내려갔습니다 — 상아 호패":"Demoted — Ivory Tag","등급전 · 상아 호패 {0}점":"Ranked · Ivory Tag {0} pts","지난 달 등급전 — 상아 호패":"Last month's Ranked — Ivory Tag","무과 급제":"Military Graduate","무과 급제까지 {0}점":"{0} pts to Military Graduate","무과 급제까지 -{0}점":"{0} pts to Military Graduate","호패가 올랐습니다 — 무과 급제":"Promoted — Military Graduate","호패가 내려갔습니다 — 무과 급제":"Demoted — Military Graduate","등급전 · 무과 급제 {0}점":"Ranked · Military Graduate {0} pts","지난 달 등급전 — 무과 급제":"Last month's Ranked — Military Graduate","장원":"Top Graduate","장원까지 {0}점":"{0} pts to Top Graduate","장원까지 -{0}점":"{0} pts to Top Graduate","호패가 올랐습니다 — 장원":"Promoted — Top Graduate","호패가 내려갔습니다 — 장원":"Demoted — Top Graduate","등급전 · 장원 {0}점":"Ranked · Top Graduate {0} pts","지난 달 등급전 — 장원":"Last month's Ranked — Top Graduate","이야기 시작":"Story Begins","첫 겨룸 {0}/{1} — 점수 두 배 · 오늘 코인 받는 승리는 다 채웠습니다":"Placement {0}/{1} — double points · Today's Jade wins are used up","공식 인스타그램":"Official Instagram","새 소식":"News","인스타그램 @yogoerok_game":"Instagram @yogoerok_game","새 소식 · 인스타그램 @yogoerok_game":"News · Instagram @yogoerok_game","인스타그램에서 @yogoerok_game 를 찾아 주세요":"Find @yogoerok_game on Instagram","화질":"Graphics","고화질":"High","절전":"Battery Saver","실시간 조명·빛 번짐·색 보정까지 모두 — 최신 휴대폰":"Real-time lighting, bloom and color grading — newer phones","그림은 그대로, 무거운 빛 효과만 빼요 — 대부분의 휴대폰":"Same art, without the heavy light effects — most phones","선명도·불빛·파편을 줄이고 덜 자주 그려요 — 끊기거나 휴대폰이 뜨거울 때":"Lower sharpness, lights and debris, fewer frames — if it stutters or the phone gets hot","화질: 고화질":"Graphics: High","화질: 보통":"Graphics: Normal","화질: 절전":"Graphics: Battery Saver","싸움 화면":"Combat View","끔":"Off","약하게":"Low","세게":"Strong","피해 숫자":"Damage Numbers","판 안에서도 멈춤 화면의 '설정'에서 소리·화질·화면을 바로 바꿀 수 있어요.":"You can also change sound, graphics and view from Settings on the pause screen during a run.","화면이 자주 끊겨서 화질을 '절전'으로 바꿨어요 — 설정에서 바꿀 수 있어요":"The screen stuttered often, so Graphics was set to Battery Saver — change it in Settings","방을 정리하면 다음에 갈 곳을 화살표로 가리켜요 — 보스·출구가 옆 방일 때와 홍살문이 열렸을 때":"After you clear a room, an arrow points where to go — when the boss or exit is next door and when the gate opens","⭐ 이번 주 길한 영웅 · 천랑 (백호신장)":"⭐ This Week's Featured Hero · Cheonrang (White Tiger General)","이번 주 길한 영웅 · 천랑 (백호신장)":"This Week's Featured Hero · Cheonrang (White Tiger General)","SS급 영웅이 나오면":"When a Grade SS hero appears,","S급 영웅이 나오면":"When a Grade S hero appears,","확률로 천랑 · {0}일 뒤 바뀜":"chance it's Cheonrang · Changes in {0} days","한국어":"한국어","Language · 언어":"Language · 언어","부정 이용":"Cheating",": 저장 파일 고치기, 속도·메모리 조작 프로그램, 버그 악용, 자동 프로그램은 금지예요. 게임은 이런 흔적(재화가 비정상으로 늘어남, 게임 시간이 실제보다 빨리 흐름 등)을 자동으로 살피고, 정도에 따라 ① 주의 안내 ② 순위표 제외 ③ 부정하게 얻은 재화 회수 ④ 기간 정지 ⑤ 영구 정지를 할 수 있어요. ③부터는 운영자가 기록을 직접 확인한 뒤 정하며, 잘못된 조치라면 문의로 다시 확인을 요청할 수 있어요.":": Editing save files, speed or memory hacking tools, exploiting bugs, and bots are prohibited. The game automatically watches for signs of these (currency growing abnormally, game time running faster than real time, etc.) and, depending on severity, may ① send a warning ② remove you from leaderboards ③ reclaim improperly gained currency ④ suspend the account for a period ⑤ ban it permanently. From ③ onward, an operator reviews the records before deciding, and you can ask us to review a mistaken action through the contact address.","문의: wjdaudrn{0}@gmail.com":"Contact: wjdaudrn{0}@gmail.com","부정 이용 확인":"Cheat detection",": 로그인한 계정 번호(무작위 번호)와 함께, 의심되는 기록(재화 변화량·판 진행 시간·게임 버전)만 Cloudflare, Inc.(미국) 서버로 보내 제재 여부를 정해요. 닉네임·IP 주소는 저장하지 않아요. 기록은 최대 {0}일 보관하고 계정을 지우면 함께 지울 수 있어요.":": Only suspicious records (currency changes, run duration, game version) are sent, together with your signed-in account number (a random number), to Cloudflare, Inc. (USA) servers to decide on any action. Nicknames and IP addresses are not stored. Records are kept for up to {0} days and can be deleted along with your account.","새 소식:":"News:","강화 '호신 부적'·'송장 불벼락' — 대신 판 내내 봉인의 저주 (스킬·액티브 대기 시간 +{0}%)":"Blessings 'Guardian Talisman' · 'Corpse Firestorm' — but a Curse of Sealing lingers all run (skill & active item cooldown +{0}%)","강화 '깨질 옥검'·'갈래 기운' — 대신 판 내내 봉인의 저주 (스킬·액티브 대기 시간 +{0}%)":"Blessings 'Brittle Jade Sword' · 'Forked Energy' — but a Curse of Sealing lingers all run (skill & active item cooldown +{0}%)","강화 '가벼운 손' — 기본 공격 속도 +{0}%":"Blessing 'Nimble Hands' — Basic attack speed +{0}%","설정 — 소리 · 화질 · 화면 · 키":"Settings — Sound · Graphics · Display · Keys","설정 — 소리 · 화질 · 화면":"Settings — Sound · Graphics · Display","조선 팔도의 요괴를 붓으로 묶어 둔 책이 있었다. 사람들은 그 책을 요괴록이라 불렀다.\n어느 그믐밤, 책을 모셔 둔 사당에 검은 바람이 불어닥쳤다.\n그림자 도깨비 왕: \"이까짓 종이 쪼가리에 우리가 몇백 년을 갇혀 있었단 말이냐!\"\n책은 다섯 갈래로 찢겼고, 풀려난 요괴들은 땅 밑 미궁으로 숨어들었다.\n달래 할멈: \"늦었구나. 아니, 아직 늦지 않았다. 이렇게 와 주었으니.\"\n달래 할멈: \"찢긴 장을 모두 되찾아 다시 묶어라. 그러지 못하면 요괴가 이 땅을 덮는다.\"\n반디: \"안녕! 나는 이 책의 정령 반디야. 찢긴 장이 있는 곳은 내가 느낄 수 있어.\"\n나: \"길을 알려 줘. 내가 다녀올게.\"":"There was once a book that bound the yokai of all eight provinces of Joseon with a brush. People called it the Yogoerok.\nOn a moonless night, a black wind swept into the shrine where the book was kept.\nShadow Dokkaebi King: \"Hundreds of years, locked away by a scrap of paper like this!\"\nThe book was torn into five parts, and the freed yokai slipped into the labyrinth beneath the earth.\nGrandma Dallae: \"You're late. No... not too late. Not now that you're here.\"\nGrandma Dallae: \"Win back every torn chapter and bind them anew. If you fail, the yokai will cover this land.\"\nBandi: \"Hello! I'm Bandi, the spirit of this book. I can sense where the torn chapters are.\"\nMe: \"Show me the way. I'll go.\"","늦었구나. 아니, 아직 늦지 않았다. 이렇게 와 주었으니.":"You're late. No... not too late. Not now that you're here.","오품":"Rank C","사품":"Rank B","삼품":"Rank A","이품":"Rank S","일품":"Rank SS","아궁이에서 검은 불이 타고 있었다. 장작도 없이, 소리도 없이. 아침마다 대충 놓던 정화수 그릇이 깨져 있었다.":"A black fire burned in the hearth, with no wood and no sound. The bowl of offering water I set out so carelessly each morning lay broken.","검은 불 속에서 쪽 찐 머리에 앞치마를 두른 무언가가 일어섰다. 머리 위로 먹 글씨가 떠올랐다. 재를 먹는 불귀.":"From the black flames rose a thing with a pinned bun and an apron. Words in ink surfaced above its head: Ash-Eating Fire Wraith.","요괴야! 바닥에 물 자국 보이지? 그걸 밟아! 그 위에선 검은 불이 수그러들어!":"It's a yokai! Step on the water stains on the floor. The black fire dies down there!","뒷산 석굴에서 도깨비들이 패를 갈라 싸우고 있었다. 서로를 '왕'이라 부른다. 누가 진짜 왕인지 이름이 뒤섞여 버렸다.":"In a stone cave behind the village, the dokkaebi had split into warring bands. Each side hailed its own \"King.\" Their names were so muddled that none could say who the true king was.","한쪽을 치면 다른 쪽이 덤벼! 한 무리씩 상대해!":"Hit one side and the other jumps you. One band at a time!","동구 밖 석빙고에서 서리가 뿜어져 나와 시냇물이 한여름 밤에 얼었다. 얼음이 마을 우물 쪽으로 번진다.":"Frost poured from the stone icehouse beyond the village gate, and the stream froze on a midsummer night. Now the ice creeps toward the village well.","우물까지 얼면 마을에 마실 물이 없어! 서둘러!":"If the well freezes, the village loses its water! Hurry!","장날 밤, 대장간 불이 지붕보다 높이 치솟아 장터로 번졌다. 불가사리 떼가 장꾼들의 쇠붙이를 노린다.":"On market night, the Forge fire leapt higher than the roof and spread through the market. A swarm of bulgasari hungers for the merchants' iron.","갇힌 장꾼들부터 구하자!":"Get the trapped merchants out first!","미나리꽝이 썩은 늪이 되었다. 안개 속에서 아홉 꼬리 여인이 물 위를 걸어왔다. 머리 위 먹 글씨는 '사람을 홀리는 여우'.":"The water parsley field had become a rotting swamp. Out of the mist, a woman with nine tails came walking across the water. The ink above her head read \"The Fox Who Bewitches Men.\"","길을 알려 줄까? 두꺼비 왕은 서쪽 갈대밭에 있단다.":"Shall I show you the way? The Toad King waits in the western reeds, my dear.","마을 끝 상엿집 마룻바닥 아래로 끝없는 돌계단이 나 있었다. 저승길이다.":"Beneath the floor of the bier house at the village edge, an endless stone stair led down. The road to the underworld.","저승 기운 때문인가… 내 빛이 자꾸 흐려져.":"...Is it the air of the underworld? My light keeps fading.","마을로 돌아오는 길, 장승 앞에 흑필회가 기다리고 있었다. 석빙고의 아전, 떠돌이 필사꾼, 처음 보는 몰락 양반 차림의 사내.":"On the road home, the Black Brush Society waited before the jangseung: the clerk from the stone icehouse, a wandering copyist, and a stranger dressed as a Fallen Yangban.","셋이 동시에 붓을 휘두르자 장승의 얼굴이 검게 덧칠되었다. 마을을 닫는 장승.":"The three swung their brushes as one, and black overpainting covered the jangseung's face. The Jangseung That Seals the Village.","마을에서 제일 오래된 집, 그 뒤 작은 사당. 오방색 다섯 끈으로 묶인 검은 궤짝 안에 시조께서 요괴를 붓으로 묶어 둔 책, 요괴록이 있다.":"Behind the oldest house in the village stands a small shrine. There, in a black chest tied with cords of the five sacred colors, lies the Yogoerok, the book in which our first ancestor bound the yokai with a brush.","이름을 대충 부르면 그분들도 대충 듣는다. 다시. 조왕 할미, 터주 대감, 업 구렁이, 측신 각시, 성주 대감.":"Mumble their names, and they'll only half listen. Again. Jowang Halmi, Teoju Daegam, Eop Serpent, Maiden Cheuksin, Seongju Daegam.","보이지도 않는데 무슨 상관이에요.":"I can't even see them. What does it matter?","그믐 전날, 할멈이 앓아누워 제사를 처음으로 걸렀다. 해 질 녘 사당 마당엔 낯선 신발 자국과 시큼한 먹 냄새. 나는 빗자루로 쓸어 버렸다.":"The day before the dark moon, Granny fell ill and, for the first time, the rite was missed. At dusk the shrine yard held strange footprints and the sour smell of ink. I swept them away with a broom.","…반디야… 숨이 막혀… 매듭이 조여… 풀어 줘…":"...Bandi... I can't breathe... the knots are so tight... set me free...","조금만 보고 바로 다시 묶으면 돼.":"Just one little peek, then I'll tie it right back up.","푸른 매듭은 손이 떨렸다. 그런데 붉은 매듭부터는 이상하게 떨리지 않았다. 마지막 검은 매듭이 풀리는 순간 등불이 꺼졌다.":"My hands shook at the blue knot. Yet from the red knot on, strangely, they were still. The moment the last black knot came loose, the lantern died.","책장들이 새 떼처럼 날아올랐다. 몇 장은 멀리 가지 못하고 집 안으로 쏟아져 들어갔다. 부엌으로, 장독대로, 곳간으로, 대청으로.":"The pages took wing like a flock of birds. Some did not get far, and came pouring into the house: into the kitchen, the jar terrace, the granary, the main hall.","휴, 살았다! 고마워. 나는 이 책의 정령 반디야.":"Phew, saved! Thank you. I'm Bandi, the spirit of this book.","책장이 다 날아갔어… 내가 풀어서.":"All the pages flew away... because I untied it.","괜찮아. 이 책은 사당지기 핏줄만 다시 묶을 수 있어. 내가 도와줄게.":"It's all right. Only the hands of the Shrine Keeper's bloodline can bind this book again. I'll help you.","마당에서 쿵 소리. 할멈이 날아가는 책장의 먹 기운을 맞고 쓰러져 있었다. 손등이 먹물처럼 검게 물들어 있었다.":"A thud from the yard. Struck by ink from the flying pages, Granny had collapsed. The backs of her hands were stained black.","집 안에 떨어진 책장을 다 찾으면 먹이 걷힐 거야. 서둘러, 부엌 쪽이야!":"It'll lift once we recover the pages that fell in the house. Hurry. The kitchen!","부엌의 불귀는 책에 빨려 들어가기 전, 깨진 정화수 그릇 쪽으로 손을 뻗었다.":"Before the book drew it in, the kitchen's fire wraith reached toward the broken bowl of offering water.","…왜 그쪽으로 손을 뻗었을까.":"...Why did it reach for that?","장독대. 독마다 금이 가며 검은 장이 흘러나온다. 독이 다 깨지기 전에 장 귀신을 막아야 한다.":"The jar terrace. Jar after jar cracks, and black sauce seeps out. The sauce ghost must be stopped before every jar breaks.","쓰러진 독 귀신이 손가락으로 땅에 말 마(午) 자를 그었다. 말날. 장 담그는 날. 올봄 할멈이 앓느라 장을 못 담갔던 게 떠올랐다.":"The fallen jar ghost traced the character for Horse (午) on the ground. Horse Day, the day for making sauce. I remembered: Granny was ill this spring and never made any.","곳간에서 쥐 떼가 쏟아져 나왔다. 그 뒤에서 비늘마다 먹이 번진 구렁이가 똬리를 틀고 있었다. 곡식을 훔치는 구렁이.":"Rats came pouring from the granary. Behind them coiled a great serpent, ink bleeding across every scale. The Grain-Stealing Serpent.","봉인해! 책에 묶는 게 법도야.":"Seal it! The law is to bind it in the book.","구렁이가 쓰러지자 곳간 안쪽에 우리 집 곡식이 하나도 빠짐없이 쌓여 있었다. 훔친 게 아니라 지키고 있었던 것이다.":"When the serpent fell, there at the back of the granary lay all our grain, not one kernel missing. It had not been stealing. It had been guarding.","먹에 물들면 다 이상한 짓을 해. 그래서 묶는 거야.":"Once the ink stains them, they all act strangely. That's why we bind them.","측신 각시":"Maiden Cheuksin","…삼천이백열둘, 삼천이백열셋… 아이고! 너 때문에 까먹었잖아!":"...Three thousand two hundred twelve, three thousand two hundred thirteen... Aigo! You made me lose count!","네 옆에 그거, 냄새 나. 오래 묵은 벼루 냄새.":"That thing beside you. It smells. Like a stale inkstone.","무, 무슨 냄새!":"Wh-what smell?!","아니다, 됐어. 뒷간 귀신이 냄새 타령하면 웃기지. 삼천이백… 아, 또 까먹었다.":"No, never mind. A privy ghost fussing about smells is a joke. Three thousand two hundred... ah, lost it again.","대청에 들어서자 집 전체가 비틀렸다. 대들보의 상량문이 검게 번져 있었다. 집 전체를 짊어진 듯한 늙은 대감이 내려왔다. 집을 무너뜨리는 대들보 귀신.":"As I stepped into the main hall, the whole house twisted. The blessing written on the great beam had bled black. Down came an old lord who seemed to bear the entire house on his back. The Beam Ghost That Topples Houses.","기둥 네 개에 표식이 있어! 동서남북 하나씩 밟아!":"There are marks at the four pillars! Step on each: east, west, south, north!","성주 대감":"Seongju Daegam","…너는… 등불 장의 아이가…":"...You... the lantern maker's child...","얼른 봉인해!":"Seal it, quick!","방금 뭐라고 했어?":"What did he just say?","먹에 물들면 헛소리를 해.":"The ink makes them babble nonsense.","다섯 장이 돌아오자 할멈이 눈을 떴다. 할멈은 첫 장 '재를 먹는 불귀'에 등불을 가까이 댔다. 검은 글씨 아래로 희미하게 다른 글씨가 비쳤다.":"When five pages had returned, Granny opened her eyes. She held the lantern close to the first page, \"Ash-Eating Fire Wraith.\" Faint beneath the black letters, other writing showed through.","조왕 할미는… 무사하시냐. 얘야, 이 책은 누가 고쳐 쓰고 있다. 그리고 맨 끝 장에 있는 그것이…":"Is Jowang Halmi... safe? Child, someone is rewriting this book. And that thing on the very last page...","할멈의 손등에서 먹이 확 번졌다. 할멈은 다시 깊은 잠에 빠졌다. 사당 마루 밑에는 검은 붓 자국과 하얀 등잔 재가 남아 있었다.":"The ink surged across Granny's hands, and she sank back into deep sleep. Under the shrine floor remained black brushstrokes and white lamp ash.","나머지 책장은 마을로 흩어졌어. 다 찾아야 할머니가 깨어나셔.":"The other pages scattered across the village. Granny won't wake until we find them all.","조왕 할미, 터주 대감, 업 구렁이, 측신 각시, 성주 대감. …갔다 올게요.":"Jowang Halmi, Teoju Daegam, Eop Serpent, Maiden Cheuksin, Seongju Daegam. ...I'll be back.","굽이마다 도깨비를 막던 삿갓 쓴 남자가 돌아보았다.":"The man in the bamboo hat, who had held off dokkaebi at every bend, turned around.","무영이라고 불러라. 떠돌이 토벌꾼이다. 먹 냄새를 따라 이 마을까지 왔다.":"Call me Muyeong. A wandering yokai hunter. The smell of ink over this village drew me.","벽에 찍힌 저 먹 손자국, 만지지 마라. 이름을 덮어쓰는 먹이다. 난 저걸 십 년째 쫓고 있다.":"Don't touch that inky handprint on the wall. That ink writes over names. I've been hunting it for ten years.","왜요?":"Why?","…잃어버린 게 있어서.":"...Because I lost something.","두 패의 도깨비 우두머리가 한꺼번에 덤빈다. 서로 자기가 왕이라며.":"The chiefs of both dokkaebi bands attack at once, each claiming to be king.","바람도 안 드는데 등불이 흔들려. 빨리 묶자.":"No wind gets in here, yet the lantern's flickering. Let's bind it fast.","책 정령치고는 서두르는군.":"For a book spirit, you're in quite a hurry.","석굴 맨 안쪽, 깨진 갓을 쓴 도깨비 왕이 방망이를 들고 앉아 있다. 머리 위 먹 글씨는 '아이를 홀리는 도깨비 왕'.":"Deep in the stone cave sits the Dokkaebi King, broken gat on his head, club in hand. Inked above him: 'Dokkaebi King Who Bewitches Children.'","씨름판 안에서 붙어라. 도깨비는 힘겨루기를 피하는 놈을 얕본다.":"Face him inside the wrestling ring. Dokkaebi scorn those who shy from a test of strength.","도깨비 왕은 씨름에 진 도깨비답게 껄껄 웃더니, 다 닳은 관솔불 하나를 내 손에 쥐여 주었다. 밤길 잃은 아이에게 쥐여 주듯이.":"The Dokkaebi King laughed heartily, as a dokkaebi bested at wrestling should, and pressed a burnt-down pine-knot torch into my hand, as one would for a child lost on a night road.","그러고는 말없이 책 속으로 들어갔다. 반디의 빛이 또 조금 밝아졌다.":"Then, without a word, he stepped into the book. Bandi's light grew a little brighter once more.","…아이를 홀리는 도깨비가, 왜.":"…Why would a dokkaebi who bewitches children do that?","얼음 기둥마다 빙고를 지키던 군사들이 갇혀 있다. 얼음 속으로 검은 먹이 실처럼 번져 있다.":"The soldiers who guarded the icehouse are trapped in pillars of ice. Black ink spreads through it like threads.","검은 갓을 쓴 사람들이 길을 막았다. 낡은 아전 옷, 떠돌이 필사꾼 행색. 손에는 먹을 머금은 커다란 붓.":"Figures in black gat bar the way, dressed in worn clerks' robes like wandering scribes. In their hands, great brushes heavy with ink.","흑필회다. 이름을 잃은 자들이지.":"The Black Brush Society. A band of those who have lost their names.","흑필회 아전":"Black Brush Clerk","난 호적에서 지워진 사람이다. 서리가 붓 한 번 그으니 없는 사람이 되더군. 이름? 종이 위의 먹일 뿐이야. 다시 쓰면 그만이지.":"I was struck from the family register. One stroke of a clerk's brush, and I no longer existed. A name is only ink on paper. It need only be written again.","그분은 우리가 잃은 이름을 다시 적어 주실 거다.":"That one will write our lost names anew.","흑필회는 허공에 검은 획을 긋고 사라졌다. 바닥에 종잇조각 하나. 지워진 이름들이 빼곡히 적힌 명단이었다.":"The Black Brush Society slashed a black stroke through the air and vanished. On the ground lay a scrap of paper, a list crowded with erased names.","그분이… 누구야?":"Who is… 'that one'?","가장 깊은 얼음방. 서리 낀 갑옷의 장군이 일어선다. 얼음이 우물에 닿기 전에.":"The deepest ice chamber. A general in frosted armor rises. Stop him before the ice reaches the well.","갑옷에서 먹이 흘러내렸다. 늙은 군관이었다. 그는 말을 하지 못하고, 얼어붙은 손으로 석빙고 문밖을 가리켰다.":"Ink ran off the armor. Beneath was an old officer. Unable to speak, he pointed a frozen hand beyond the stone icehouse door.","마을 아이들이 여름마다 얼음을 받아 가던 자리였다.":"It was where the village children came each summer to receive their ice.","쇳물 위에 흰 도포에 검은 갓을 쓴 남자가 서 있었다. 먹을 머금은 듯 검은 입술. 장꾼들이 '먹선비'라고 수군거렸다.":"Upon the molten iron stood a man in a white robe and black gat, his lips dark as if steeped in ink. The marketgoers whispered, 'The Ink Scholar.'","무영의 얼굴이 굳었다. 처음 보는 표정이었다.":"Muyeong's face hardened. I had never seen him look that way.","먹선비 연":"Yeon the Ink Scholar","연이라고 한다. 오늘은 싸우러 온 게 아니야. 인사나 하러 왔지.":"I am called Yeon. I have not come to fight today, only to pay my respects.","그날 밤 매듭을 푼 게 이 손이로구나. 정말 네가 풀었다고 믿느냐?":"So this is the hand that undid the knot that night. Do you believe it was you who undid it?","…제가 풀었어요.":"…I did undo it.","그래. 그렇게 믿어라. 그게 편하겠지.":"Yes. Believe that. It will be easier for you.","연은 붓으로 검은 획을 요괴로 바꿔 던지고 사라졌다.":"With his brush, Yeon turned a black stroke into yokai, flung them forth, and vanished.","쇳물 위에 글씨 한 줄이 식어 가고 있었다. 다섯 번째 매듭은 쉬웠느냐.":"A line of writing lay cooling on the molten iron: 'Was the fifth knot easy?'","아는 사람이에요?":"Do you know him?","무영은 대답하지 않았다.":"Muyeong did not answer.","가장 큰 화로 속에서 불 도깨비 왕이 쇠못 박힌 방망이를 꺼낸다.":"From the largest furnace, the Fire Dokkaebi King draws an iron-studded club.","우물물 표식으로 불을 꺼 가며 싸워!":"Use the well-water marks to douse the flames as you fight!","쓰러진 도깨비 왕 곁에 빈 막걸리 사발이 굴러다녔다.":"Empty makgeolli bowls rolled about beside the fallen Dokkaebi King.","장꾼":"Marketgoer","대장장이 영감님이 쇠를 처음 뽑는 날이면, 화로 앞에 꼭 한 사발씩 올리던 건데…":"The old smith used to offer a bowl to the furnace every time he drew the first iron…","서쪽은 진흙 구덩이와 독 안개뿐이었다.":"To the west lay nothing but mud pits and poison mist.","여우 말대로 왔는데… 함정이야!":"We came where the fox told us… It's a trap!","여우가 '피해!' 하면 꼬리를 휘두르지 않고, '가만히 있어!' 하면 꼬리를 내리친다. 말과 반대로 움직여야 산다.":"When the fox cries 'Dodge!', her tail stays put. When she cries 'Hold still!', it slams down. Do the opposite of her words to live.","…홀린 게 아니야… 서쪽으로 가지 말라고… 거긴 깊다고… 말이 거꾸로 나와…":"…I wasn't bewitching you… I meant don't go west… it's deep there… my words come out backward…","동쪽이다.":"East it is.","동쪽 늪 바닥에서 동전 목걸이를 단 두꺼비 왕이 솟아올랐다.":"From the bottom of the eastern swamp rose the Toad King, a necklace of coins about him.","소금 표식을 밟아! 독이 씻겨!":"Step on the salt marks! They wash off the poison!","두꺼비 왕이 토해 낸 장을 등불 아래 펼쳤다. 이번에는 덧바른 먹 아래 원래 글씨가 또렷했다. 시조의 단정한 글씨.":"I spread the page the Toad King spat up beneath the lantern. This time the first writing showed clearly under the overpainting, in our founder's neat hand.","시냇물을 지키는 늙은 두꺼비 신. 가뭄 든 해에는 제 몸의 물을 짜내 논에 흘려 주었다. 묶지 말 것. 이름만 적어 기억할 것.":"An old toad god who guards the stream. In years of drought, it wrung water from its own body to fill the paddies. Do not bind it. Only write its name and remember.","그 위에, 시큼한 먹으로 거칠게 덧칠한 글씨. 돈을 삼키는 두꺼비.":"Over it, roughly daubed in sour-smelling ink: 'Toad That Swallows Money.'","반디야, 넌 책에 살았잖아. 몰랐어?":"Bandi, you lived in the book. Didn't you know?","…난 잠들어 있었어. 아주 오래. 그러니까 더 빨리 다 묶어야 해. 누가 또 덧칠하기 전에.":"…I was asleep. For a very long time. That's why we must bind them all faster, before someone paints over more.","이름을 모르는 자는 이 문을 지날 수 없다.":"None who know not the names may pass this gate.","소머리 옥졸과 말머리 옥졸이 길을 막는다.":"The ox-headed and horse-headed jailers bar the way.","지하 궁궐 옥좌. 저승사자는 칼을 뽑지 않았다. 대신 물었다.":"The throne of the underworld palace. The jeoseung saja did not draw his sword. Instead, he asked a question.","사당 집 아이야. 네가 봉인한 부엌 불귀. 그 원래 이름이 무엇이냐.":"Child of the shrine house. The kitchen fire ghost you sealed: what was its true name?","…조왕 할미.":"…Jowang Halmi.","장독대 귀신은. 곳간 구렁이는. 대들보 귀신은.":"And the ghost of the jar terrace? The serpent of the storehouse? The ghost of the roof beam?","터주 대감. 업 구렁이. 성주 대감. …제가 우리 집 신들을 책에 가뒀어요.":"Teoju Daegam. The Eop Serpent. Seongju Daegam. …I locked my own household gods in the book.","사당의 시조는 사람을 해치는 것만 묶었다. 그런데 누군가 몇백 년 동안 책장에 먹을 덧칠했다. 신들을 요괴로 바꿔 끌어들인 것이다.":"The founder of the shrine bound only those that harmed people. For hundreds of years, someone has been inking over the pages, turning gods into 'yokai' and drawing them in.","말로 배운 것은 금방 잊는다. 내 앞에서 버텨 보아라.":"What is learned by words is soon forgotten. Stand your ground before me.","진짜 요괴는 책에 묶어 두어라. 덧칠된 신은 먹을 씻고, 원래 이름을 불러 보내 주어라. 그것을 위령이라 한다. 가려내는 것이 사당지기의 일이다.":"Bind the true yokai. For the overpainted gods, wash away the ink, call their true names, and send them on. This is called Laying to Rest. Telling them apart is the Shrine Keeper's duty.","위령은 위험해. 이름을 잘못 부르면 령이 찢어져. 봉인이 법도야.":"Laying to Rest is dangerous. Call a wrong name and the spirit tears apart. Sealing is the rule.","맞는 말이다. 큰 신들은 이름 조각이 없으면 아직 못 보낸다. 작은 것부터 해 보아라.":"True enough. You cannot yet send off the great gods without the shards of their names. Begin with the lesser ones.","가장 작은 이름부터 불렀다. 석빙고의 늙은 군관. 먹이 씻겨 나가고 군관이 책 밖으로 걸어 나왔다.":"I called the humblest name first: the old officer of the stone icehouse. The ink washed away, and he walked out of the book.","늙은 군관":"Old Officer","아이들 여름 얼음… 이제야 생각났구나.":"The children's summer ice… Now at last I remember.","그리고 아이야. 곁에 있는 것의 이름도 언젠가 불러 보아라.":"And child, someday, call the name of the one at your side, too.","붓부터 쳐 내라. 덧칠할 틈을 주지 마.":"Strike down the brushes first. Give them no chance at overpainting.","무영이 처음으로 칼을 들고 나란히 섰다.":"For the first time, Muyeong drew his blade and stood at my side.","흑필회가 바닥에 붓질을 할 때마다 쓰러진 도깨비들이 다시 일어선다.":"Each time the Black Brush Society strokes the ground, the fallen dokkaebi rise again.","흑필회 필사꾼":"Black Brush Scribe","책을 다 모으면 네 할멈이 깨어난다고? 누가 그러더냐.":"Gather the whole book and your granny will wake? Who told you that?","몰락 양반":"Fallen Yangban","우리 집안은 족보에서 파였다. 역적 하나 났다고 삼대가 통째로 지워졌지. 그분이 다시 적어 주겠다고 하셨다.":"Our family name was gouged from the genealogy. One traitor, and three generations were erased. He promised to write us back in.","꼬마야, 그 책… 다 모으면 누가 기뻐할지 생각은 해 봤느냐.":"Little one, that book… have you thought who will rejoice once it is whole?","장승의 먹을 씻어 내자 두 장승이 원래 얼굴로 돌아왔다. 천하대장군, 지하여장군. 나는 이름을 한 번 더 불렀다. 이번엔 대충이 아니었다.":"When I washed the ink from the jangseung, both regained their true faces. Cheonha Daejanggun. Jiha Yeojanggun. I called their names once more. This time, I did not mumble them.","사당에서 되찾은 장들을 책에 묶었다. 이상했다. 봉인한 장들의 가장자리에서 검은 먹이 조금씩 번지고 있었다. 위령으로 보낸 군관의 장만 깨끗했다.":"I bound the pages won back at the shrine into the book. Something was strange. Black ink was slowly creeping from the edges of the sealed pages. Only the page of the officer I had laid to rest was clean.","책이 낫는 중이야. 책장이 다 모이면 할머니도 깨어나실 거야.":"The book is healing. When all its pages are gathered, Grandmother will wake, too.","그날 밤, 책 맨 끝의 빈 장 위로 검은 먹이 저절로 번져 나와 한 줄을 썼다.":"That night, black ink seeped unbidden onto the blank last page and wrote a single line.","잘했다, 작은 문지기야. 다음 종이는 더 넓구나.":"Well done, little gatekeeper. The next sheet is wider still.","먹은 연기가 되어 장승 사이를 지나, 고을로 가는 길로 낮게 깔려 흘러갔다.":"The ink turned to smoke, slipped between the jangseung, and crept low along the road to the county town.","나는 저 먹을 따라간다. 너는?":"I'm following that ink. And you?","고을로 가자. 찾을 책장이 아직 많이 남았어.":"To the county town, then. Many pages are still missing.","{0}부 · 집과 마을 — 끝이 아니다. {1}부 고을로 이어진다.":"Part {0} · Home and Village — not the end. The tale goes on in Part {1}: The County Town.","{0}장 · 집":"Chapter {0} · Home","{0}장 · 뒷산 석굴":"Chapter {0} · Back Hill Cave","{0}장 · 동구 밖 석빙고": "Chapter {0} · Outskirts Icehouse","{0}장 · 장터 대장간":"Chapter {0} · Market Forge","{0}장 · 개울가 늪":"Chapter {0} · Creekside Marsh","{0}장 · 상엿집 아래 저승길": "Chapter {0} · Underworld Path","{0}장 · 마을 어귀 장승": "Chapter {0} · Jangseung Gate","서장 · 그믐밤의 사당":"Prologue · The Shrine on a Moonless Night","말날":"Horse Day","곳간의 구렁이":"Serpent in the Granary","묵은 벼루 냄새":"Scent of an Old Inkstone","대들보 귀신":"Ghost of the Crossbeam","고쳐 쓴 글씨":"Rewritten Letters","떠돌이 토벌꾼":"Wandering Bounty Hunter","씨름판":"The Wrestling Ring","닳은 관솔불":"The Dwindling Pine Torch","흑필회":"Black Brush Society","지워진 이름들":"The Erased Names","여름 얼음":"Summer Ice","먹선비":"The Ink Scholar","네가 풀었다고 믿느냐":"You Think You Freed Them?","다섯 번째 매듭":"The Fifth Knot","막걸리 사발":"A Bowl of Makgeolli","서쪽 갈대밭":"The Western Reeds","거꾸로 나오는 말":"Words Spoken Backward","시조의 글씨":"The Founder's Hand","이름을 묻다":"Asking a Name","위령":"Lay to Rest","나란히 선 칼":"Blades Side by Side","족보에서 파인 이름":"The Name Gouged Out","다음 종이는 더 넓구나":"The Next Sheet Is Wider","두 패의 왕":"King of Two Camps","바람 없는 등불":"Lantern in Still Air","얼음 속 군사들":"Soldiers in the Ice","서리 낀 장군":"The Frosted General","거꾸로 말하는 여우":"The Backward-Talking Fox","동전 목걸이 두꺼비":"Toad with the Coin Necklace","이름 없는 자":"The Nameless One","소머리와 말머리":"Ox-Head and Horse-Head","저승사자의 칼":"The Jeoseung Saja's Blade","다시 일어서는 도깨비":"The Dokkaebi Rise Again","집":"Home","뒷산 석굴":"Back Hill Cave","동구 밖 석빙고": "Outskirts Icehouse","장터 대장간":"Market Forge","개울가 늪":"Creekside Marsh","상엿집 아래 저승길": "Underworld Path","마을 어귀 장승": "Jangseung Gate","이름 되찾기":"Reclaimed Names","이름만 앎":"Name Only","아직 모름":"Unknown","위령함":"Laid to rest","봉인함":"Sealed","쓰러진 것에서 덧칠한 먹 냄새가 난다. 어떻게 할까.":"The fallen one reeks of overpainted ink. What will you do?","책에 묶는다 · 반디의 빛이 밝아진다":"Bind it to the book · Bandi's light grows brighter","그 장 가장자리에 먹이 번진다":"Ink bleeds along the edge of its page","먹을 씻고 원래 이름을 불러 보낸다":"Wash off the ink, call its true name, and send it on","반디가 길을 더 잘 찾는다":"Bandi finds the way more surely","어느 쪽도 손해는 없어요. 받는 도움이 다를 뿐.":"Neither choice costs you. Only the aid you receive differs.","반디의 빛이 조금 밝아졌다":"Bandi's light grew a little brighter","먹이 씻겨 나갔다":"The ink washed away","부엌 불귀":"Kitchen Fire Wraith","장독대 귀신":"Jar Terrace Ghost","곳간 구렁이":"Storehouse Serpent","뒷간 웃음판":"Privy Cacklers","덧칠된 장승":"Overpainted Jangseung","조왕 할미":"Jowang Halmi","터주 대감":"Teoju Daegam","업 구렁이":"Eop Serpent","측신":"Cheuksin","석빙고의 늙은 군관":"Old Officer of the Icehouse","저승 옥졸 둘":"Two Netherworld Jailers","석굴 도깨비들":"Cave Dokkaebi","천하대장군 · 지하여장군":"Cheonha Daejanggun · Jiha Yeojanggun","{0}부 끝 · 다음 이야기: 고을":"End of Part {0} · Next Tale: The County Town","반디의 빛 {0}단계":"Bandi's Light Lv. {0}","위령 {0}":"Laid to rest {0}","탐색 도움 {0}단계":"Search Aid Lv. {0}","석굴 갈림길에서 도깨비 두 패가 한꺼번에 몰려왔다. 그때 붉은 댕기를 맨 젊은 무사가 그 한가운데로 뛰어들었다.":"At a fork in the stone cave, two bands of dokkaebi swarmed in at once. Then a young warrior with a red hair ribbon leapt into their very midst.","길은 내가 열겠다. 너는 저 안쪽 우두머리만 보고 가라.":"I'll open the way. You keep your eyes on the chief in the back, and go.","혼자서 저 많은 걸요?":"All of those, by yourself?","난 앞만 벤다. 뒤는 네 등불이 비춰 주겠지.":"A blade need only cut what's ahead. Your lantern will light what's behind.","무사의 칼이 지나간 자리로 좁은 길이 열렸다. 반디가 그 길을 따라 먼저 날아갔다.":"Where the warrior's blade had passed, a narrow path opened. Bandi flew down it first.","칼은 장터 대장간에 맡겨 둔다. 또 길이 막히면 거기로 찾아와라.":"I'll be leaving my sword at the market Forge. If your way is blocked again, come find me there.","얼음 기둥 너머에서 화살 하나가 날아와, 기둥 위쪽의 검은 먹 실만 끊고 지나갔다. 활을 든 여인이 얼음 언덕 위에서 내려왔다.":"An arrow flew from beyond the ice pillar and severed only the black ink threads at its top. A woman bearing a bow came down from the icy rise.","먹 실만 끊으면 얼음이 녹아. 사람은 안 다쳐.":"Cut just the ink threads and the ice melts. No one gets hurt.","먹 실은 내가 끊을게. 넌 녹아 나온 사람들을 밖으로 데려가 줘. 셋 세면, 한 사람씩 꺼내는 거야.":"I'll cut the threads. You lead the people out as they thaw. On the count of three, pull them out one by one.","하나, 둘…":"One, two…","하나, 둘, 셋. 화살이 날았고, 얼음 속 군사 하나가 숨을 몰아쉬며 쓰러졌다. 나는 그 팔을 어깨에 걸었다.":"One, two, three. The arrow flew, and a soldier tumbled from the ice, gasping for breath. I slung his arm over my shoulder.","손이 차네. 다 끝나면 화롯가에서 좀 녹여.":"Your hands are cold. When this is all over, warm them by the brazier.","연이 남기고 간 불가사리들이 장꾼들의 수레로 몰려들었다. 그 앞에 긴 창을 든 이가 버티고 섰다.":"The bulgasari Yeon had left behind swarmed the merchants' carts. Before them, someone with a long spear stood firm.","다들 수레 뒤로! 이 창 안쪽으론 한 놈도 못 들어온다.":"Get behind the carts! Not one of them gets past this spear.","지붕 위에서 탕, 하고 화약 터지는 소리가 났다. 맨 앞 불가사리의 철 껍질이 깨졌다.":"Bang! Gunpowder cracked from a rooftop. The iron shell of the foremost bulgasari split.","껍질은 내가 깬다. 깨진 틈에 네 등불을 비춰. 거기가 숨 쉬는 구멍이야.":"I'll break their shells. Shine your lantern into the cracks. That's where they breathe.","비췄어요!":"Got it lit!","나는 등불을 깨진 틈에 바짝 들이댔다. 불빛이 스며들자 불가사리가 삼킨 쇠붙이를 토해 내고 주저앉았다. 장꾼들이 그제야 숨을 돌렸다.":"I thrust my lantern close to the crack. As the light seeped in, the bulgasari spat up the iron it had swallowed and sank down. Only then did the merchants breathe again.","장날은 지켰군. 다음 장날엔 국밥이나 한 그릇 사게.":"Market day is saved. Next market day, you can buy me a bowl of gukbap.","독 안개 속에서 누군가 내 소매를 잡아끌었다. 약초 바구니를 멘 아이였다.":"In the poison mist, someone tugged at my sleeve. It was a child with an herb basket.","숨 참고, 이 잎부터 씹어. 쓰긴 한데, 안개 때문에 목이 상하진 않을 거야.":"Hold your breath. Chew this leaf. It's bitter, but the mist can't hurt your throat.","너는 왜 여기 있어?":"Why are you here?","여기서 캔 미나리로 우리 집 약값을 댔거든. 늪이 되고 나선 하나도 못 캐.":"The water parsley in this stream paid for my family's medicine. Since it turned to swamp, I can't pick a single sprig.","안개 짙은 쪽은 내가 맡을게. 넌 늪 주인을 찾아.":"I'll handle where the mist is thick. You find the master of the swamp.","아이가 지나간 자리마다 쑥 태우는 연기가 피어올라, 독 안개가 조금씩 물러났다.":"Wherever the child passed, smoke of burning mugwort rose, and little by little the poison mist drew back.","판관의 문 앞에서 방울 소리가 났다. 흰 옷의 무녀가 계단 아래에서 천천히 올라왔다.":"Bells chimed before the Judge's gate. A shaman in white slowly climbed the steps from below.","저승 문은 억지로 여는 게 아니야. 이름을 대야 열려.":"The gates of the underworld aren't to be forced. They open when you give a name.","제 이름이요?":"My name?","너의 이름, 그리고 네가 지켜야 할 사람들 이름. 내가 방울을 흔들게. 소리가 멎을 때마다 하나씩 불러.":"Your name, and the names of those you must protect. I'll shake my bells. Each time they fall silent, call one.","방울이 멎을 때마다 나는 내 이름과 집 식구들의 이름을 차례로 불렀다. 판관의 문이 천천히 열렸다.":"Each time the bells fell silent, I called my own name, then the names of my family, one by one. The Judge's gate slowly opened.","잘 기억해 둬. 이름을 부르는 건, 언젠가 보내 주는 일이 되거든.":"Remember this well. To call a name is, someday, to let someone go.","장승 앞으로 누런 부적 한 장이 바람을 타고 날아와 붙었다. 부적 둘레만 덧칠된 먹이 조금 묽어졌다.":"A yellow talisman rode the wind and clung to the front of the jangseung. Only around it did the overpainted ink grow a little thinner.","덧칠은 씻을 수 있다. 다만 부적은 먹을 묽게 할 뿐이야. 이름을 불러 주는 건 네 몫이다.":"The overpainting can be washed away. But a talisman only thins the ink. Calling the name falls to you.","다 씻으려면 얼마나 걸려요?":"How long to wash it all off?","흑필회가 붓을 들고 있는 한 끝이 없지. 그러니 붓부터 꺾어야 한다.":"There's no end while the Black Brush Society wields its brushes. So, the brushes first.","나는 등불을 들어 부적 둘레에 드러난 먹줄을 비추었다. 먹줄 끝에 필사꾼의 붓끝이 보였다. 무영이 칼을 들었고, 도사가 부적을 날렸고, 나는 그 붓끝을 향해 달려들었다.":"I raised my lantern to the ink line laid bare around the talisman. At its end I saw the tip of a scribe's brush. Muyeong raised his sword, the Taoist sage sent talismans flying, and I rushed at that brush tip.","그날 새벽, 고을 쪽 길에서 바닷바람 냄새를 풍기는 수군 장수가 말을 몰고 왔다. 말발굽에 엉겨 붙은 먹 덩이가 꿈틀대자, 장수는 둥근 방패로 그것을 밀어내고 칼을 한 번 그어 끊었다.":"At dawn that day, a naval commander smelling of sea wind rode up the road from town. When a clot of ink stuck to the horse's hoof began to writhe, the commander shoved it off with a round shield and cut it apart with one stroke.","여기 사당지기가 있느냐? 바닷가 포구까지 먹이 번졌다. 바닷물은 검게 물들고, 그물엔 이름 없는 것들이 걸려 올라온다.":"Is the Shrine Keeper here? Ink has spread to the harbor. The sea is turning black, and the nets haul up nameless things.","바다까지요?":"Even to the sea?","먹은 고을을 지나 포구까지 흘러갔다. 고을에서 다시 보자. 그땐 그 책이 필요할 거다.":"That ink has flowed past the town, all the way to the harbor. We'll meet again in town. We'll need that book by then.","장수는 말머리를 돌려 새벽 안개 속으로 사라졌다.":"The commander turned the horse about and vanished into the dawn mist.","인연 · 길을 여는 칼":"Bond · The Path-Opening Blade","인연 · 먹 실을 끊는 화살":"Bond · The Thread-Cutting Arrow","인연 · 장날을 지킨 둘":"Bond · Two Who Saved Market Day","인연 · 쑥 연기":"Bond · Mugwort Smoke","인연 · 이름을 대는 방울":"Bond · The Name-Calling Bells","인연 · 먹을 묽게 하는 부적":"Bond · The Ink-Thinning Talisman","인연 · 포구의 먹":"Bond · Ink at the Harbor","인연 · ":"Bond · ","인연":"Bond","인연 {0}":"Bond {0}","2장 · 뒷산 석굴":"Chapter 2 · Back Hill Cave","3장 · 동구 밖 석빙고": "Chapter 3 · Outskirts Icehouse","4장 · 장터 대장간":"Chapter 4 · Market Forge","5장 · 개울가 늪":"Chapter 5 · Creekside Marsh","6장 · 저승길":"Chapter 6 · The Road to the Underworld","7장 · 마을 어귀 장승": "Chapter 7 · Jangseung Gate","7장 · 새벽 고을 길":"Chapter 7 · The Town Road at Dawn","길을 여는 칼":"The Blade That Clears the Way","먹 실을 끊는 화살":"The Arrow That Severs Ink Threads","장날을 지킨 둘":"The Two Who Guarded Market Day","이름을 대는 방울":"The Bell That Calls Names","먹을 묽게 하는 부적":"The Ink-Thinning Talisman","포구의 먹":"Ink at the Harbor","! 엽전 +":"! Coins +","${un === \"endlessHard\" ? \"어려움\" : \"매우 어려움\"}":"${un === \"endlessHard\" ? \"Hard\" : \"Very Hard\"}","% · 공격력 +":"% · Attack +","% · 수 +":"% · Count +","' · 위력 ×":"' · Power ×","' 난이도가 열렸어요! (보상":"' difficulty unlocked! (Rewards","'. 대신 판 내내":"'. In return, for the whole run","({0} 할인)":"({0} off)","({0}회 은전":"({0} pulls, jade","(기본 능력 ×":"(Base stats ×","(눌러서 바꾸기 · 보물·펫·칭호·기술 장착도 그대로 가져가요)":"(Tap to change · equipped relics, pets, titles, and skills carry over)","(늑대인간/구미호 중 하나)":"(Werewolf or gumiho)","(마우스 쪽으로)":"(Toward the mouse)","(보상 ×":"(Rewards ×","(복원)":"(Restored)","(브라우저 주소창 없이 게임 창으로 열리고, 항상 최신판이에요)":"(Opens in a game window with no address bar, always up to date)","(비기)":"(Secret Art)","(뺌)":"(Removed)","(스토리를 진행해야만 얻어요)":"(Obtained only through story progress)","(없음)":"(None)","(오늘":"(Today","(요괴 {0}%·정예 {1}%·우두머리 {2}%)":"(Yokai {0}%·Elite {1}%·Boss {2}%)","(이번 판 {0}번 · 오늘":"({0} this run · Today","(잠깐 무적) · 품속 물건":"(brief invincibility) · Pocket item","(체험)":"(Trial)","(한 번 더 벼렸다)":"(Tempered once more)","(혼불·엽전 ×":"(Soulfire·coins ×","). 같은 최신 파일을 쓰세요":"). Use the same latest file","+엽전 {0}":"+{0} coins","--- 최근 오류 ---":"--- Recent errors ---",". 늦어도 벌은 없어요.":". There's no penalty for being late.",". 처음 화면 임무에서 받기":". Claim from Missions on the title screen",". 하나 써 보세요":". Try using one","/ 다음 강화":"/ Next blessing",": Google Play 결제로 사요. 산 지 {0}일이 지나지 않았고 쓰지 않은 상품은 청약을 철회할 수 있어요. 받자마자 쓰는 은전·꾸러미를 일부 썼거나 기간이 시작된 상품(주막 단골패 등)은 철회가 제한될 수 있으며, 사기 전에 상점에 알려요.":": Purchased through Google Play. Unused items can be withdrawn within {0} days of purchase. Withdrawal may be limited for partly used jade·bundles that are usable upon receipt, or for items whose period has begun (such as the Tavern Regular Pass); the shop will tell you before you buy.","Claude가 함께 지었어요.":"Crafted together with Claude.","M 키":"M key","MB · 와이파이 권장":"MB · Wi-Fi recommended","MB) · 받는 동안에도 플레이할 수 있어요":"MB) · You can keep playing while it downloads","Play 스토어에서 요괴록을 업데이트하면 새 내용을 즐길 수 있어요. 진행은 그대로 남아 있어요.":"Update Yogoerok on the Play Store to enjoy the new content. Your progress will be kept.","R (비기)":"R (Secret Art)","Space 로":"With Space","Windows가 '알 수 없는 파일' 경고를 띄우면 '추가 정보 → 실행'을 눌러 주세요.":"If Windows shows an 'unknown file' warning, click 'More info → Run anyway'.","ok:신청을 보냈어요 — 상대가 받으면 친구가 돼요":"ok:Request sent — you'll be friends once they accept","ok:친구가 됐어요":"ok:You are now friends","{0} 이상":"{0} or higher","{0}번":"{0}×","{0}장 우두머리를 쓰러뜨리면 열려요":"Defeat the Chapter {0} boss to unlock","{0}장 중간 우두머리를 쓰러뜨리면 열려요":"Defeat the Chapter {0} mid-boss to unlock","{0}회 뽑기: 보물·펫·칭호는 {1}번째까지 중급 이상이 없으면 {2}번째가 중급 이상으로 바뀌어요.":"{0}× Summon: for relics, pets and titles, if the first {1} pulls yield nothing Fine or higher, pull {2} is guaranteed to be Fine or higher.","{0}회 뽑기는 중급 이상 {1}개 보장":"{0}× Summon Pity: {1}+ Fine","}. 게임은 계속 진행돼요":"}. The game will continue","· 비기":"· Secret Art","— 다시 요괴록에":"— Back into the Yogoerok","— 떨어졌다 다시 다가가면 강화 하나 고르기 (한 번)":"— Step away and return to pick one blessing (once)","— 영웅 뽑기로 조각":"— Shards from Hero Summon","— 요괴록에 붉은 도장이 찍혔다 · 도감 피해 +{0}% 열림":"— A red seal marks the Yogoerok · Bestiary damage +{0}% unlocked","— 잠깐 시간이 느려지고 {0}초 동안 공격력 +{1}%. 끊기지 않게 때리면":"— Time slows briefly, attack +{1}% for {0}s. Keep your hits unbroken and","— 점수 두 배":"— Double score","— 져도 잃지 않음":"— Nothing lost on defeat","— 한 갈래를 골라요 (이번 원정 동안)":"— Choose one path (for this expedition)","…상엿집 아래로 내려간다고요? 거기선 누가 불러도 대답하지 마요. 산 사람이 대답하면 이름이 명부에 적힌대요.":"…You're going down beneath the bier house? Whoever calls you there, don't answer. They say if the living reply, their names are written in the register of the dead.","…저승 궁궐까지 갔군요. 거기선 누가 불러도 대답하지 마요. 산 사람이 대답하면 이름이 명부에 적힌대요.":"…So you've gone as far as the palace of the underworld. Whoever calls you there, don't answer. They say if the living reply, their names are written in the register of the dead.","→ 강화 하나":"→ One blessing","→ 엽전 {0}":"→ {0} coins","⏩ 모두 공개":"⏩ Reveal All","⏳ 시련":"⏳ Trial","⏳ 시련의 방":"⏳ Trial Room","① 아래 파일을 받아 실행하면 바탕화면에":"① Download and run the file below, and on your desktop","② 또는 엣지·크롬 주소창 오른쪽의 '앱 설치' 아이콘(⊕)을 눌러도 돼요.":"② Or click the 'Install app' icon (⊕) at the right of the Edge·Chrome address bar.","▶ 광고 보고":"▶ Watch ad","▶ 여기서 시작!":"▶ Start here!","▶ 이어하기":"▶ Continue","☁️ 다른 기기에서 한 진행을 받아 왔어요":"☁️ Loaded progress from another device","☁️ 이 기기 진행이 더 최근이라 서버에 올렸어요":"☁️ This device's progress was newer, so it was uploaded","☁️ 자동 로그인 중…":"☁️ Signing in automatically…","☁️ 접속 중…":"☁️ Connecting…","♾️ 무한의 방 ·":"♾️ Endless Rooms ·","♾️ 무한의 방 협동":"♾️ Endless Rooms Co-op","♾️ 외전 · 무한의 방 · 영웅 선택":"♾️ Side Story · Endless Rooms · Choose Hero","⚔️ {0}대{1} 대전":"⚔️ {0}v{1} Duel","⚔️ 연격":"⚔️ Combo","⚔️ 요괴 속성 상성":"⚔️ Yokai Element Matchups","⚔️ 조합":"⚔️ Synergy","⚠ 이 기기에 진행을 적어 두지 못했어요. 폰 저장 공간을 비운 뒤 다시 해 주세요 (구글 연동이면 구름 저장은 계속돼요)":"⚠ Couldn't save progress on this device. Please free up phone storage and try again (cloud saves continue if linked to Google)","⚠️ 방장과 게임 판이 달라요 (":"⚠️ Your game version differs from the host's (","⚠️ 친구와 게임 판이 달라요":"⚠️ Your game version differs from your friend's","✔ 받음":"✔ Claimed","✨ 전직 변화 '":"✨ Class advance change '","「영웅」 등급 이상 강화 하나 + 엽전 +{0} · 대신 요괴 {1}마리를 쓰러뜨릴 때까지 한 대만 맞아도 쓰러짐":"One 「Hero」-grade or higher blessing + coins +{0} · But until you defeat {1} yokai, a single hit will fell you","」 녹여":"」 melted down","」은 바닥에 놓여요":"」 is left on the floor","가 나왔어요. 이번 판이 끝나면 업데이트해요":" is out. It will update after this run","가 제공하며, 게임을 이용하면 이 약관에 동의한 것으로 봐요.":" provides this game, and by playing it you are deemed to agree to these terms.","가격 엽전":"Price: coins","가까이 순간이동. 나타난 자리를 바로 치기":"Blink in close. Strike right where you appear","가끔 생각해요. 저승 궁궐 명부에 그 양반 이름이 적혀 있을까, 아직 비어 있을까.":"Sometimes I wonder. Is that man's name written in the register at the underworld palace, or is the space still blank?","가득 참!":"Full!","가리기":"Hide","가진 것이 적어도 정직하구나 ·":"Little to your name, yet honest ·","각성":"Awakening","각성: 같은 강화를 끝까지 모은 보답":"Awakening: your reward for maxing out a blessing","갈라진 금을 뻗음":"Sends out splitting cracks","값을 불러오는 중이에요. 잠시 뒤에 다시 눌러 주세요":"Loading the price. Please tap again shortly","강한 요괴가 자주 섞여요":"Strong yokai appear often","강화 '":"Blessing '","강화 (":"Blessing (","강화 {0}개를 들고 시작":"Start with {0} blessings","강화 ·":"Blessing ·","강화 「":"Blessing 「","강화 가능":"Blessing ready","강화 둘 ·":"Two blessings ·","강화 모두 최대! 엽전 +{0}":"All blessings maxed! Coins +{0}","강화 성공! +":"Blessing success! +","강화 실패 (+":"Blessing failed (+","강화 조각 +{0}":"Blessing shards +{0}","강화 하나 · 보부상에게 들러 정비하고 홍살문에 {0}초 서 있으면 다음 우두머리":"One blessing · Resupply at the Peddler, then stand in the Red Gate for {0}s to face the next boss","강화용":"For blessings","강휘 무사님, 칼날이 또 이가 빠졌네. 대장간 할아범한테 맡겨 둘게요. 내일 아침까지 벼려 놓으래요.":"Warrior Ganghwi, your blade's chipped again. I'll leave it with the old smith at the Forge. He says he'll have it honed by morning.","같은 것을 주우면 레벨 업":"Pick up duplicates to level up","같은 기술을 또 뽑으면 한 단 올라요 (피해 +{0}%, 최대 {1}단)":"Draw the same art again to raise it a rank (damage +{0}%, max rank {1})","개 (해금":" (unlock","개 ·":" ·","개 · 혼불 +":" · Soulfire +","개 ×":" ×","개 보상 · 은전 +":" rewards · Jade +","개) · 아주 낮은 확률로 바로 획득":") · Very rare chance to obtain outright","개) · 아직 없는 영웅이면":") · If you don't have this hero yet","개를 모으면 해금 (지금":" to unlock (now","개발자 계정 · 모든 것이 해금되어 있어요":"Developer account · Everything is unlocked","개발자 계정은 지울 수 없어요":"Developer accounts can't be deleted","개발자 맵 · 문이 열렸어요":"Developer map · The gate is open","개발자 맵 나가기":"Leave Dev Map","개발자 허브":"Developer Hub","거는 것 없이 던져요 · 도 +{0} · 개 +{1} · 걸 +{2} · 윷 +{3} · 모 +{4} 엽전":"Throw with no stake · Do +{0} · Gae +{1} · Geol +{2} · Yut +{3} · Mo +{4} coins","거리를 두고 몰아붙이는":"Pressing hard from afar","거인의 밤":"Night of Giants","거칠 양반, 문은 손으로 여는 거예요. 도끼로 말고요. 문짝이 벌써 세 번째예요.":"Master Geochil, doors are opened by hand. Not with an axe. That's the third one already.","검은 갓을 쓴 저승사자가 장부를 넘긴다. \\\"네 이름이 아직 여기 없구나. 원한다면 한 줄 지워 주지… 값은 받겠다.\\\"":"A jeoseung saja in a black gat turns the pages of his ledger. \\\"Your name is not yet written here. If you wish, I'll strike out a line for you… for a price.\\\"","게스트로 하는 중 · 아래 '구글 계정 연동'을 하면 앱을 지워도 남아요":"Playing as guest · Use 'Link Google Account' below to keep your data even if you delete the app","게스트로 하는 중 · 아래 게스트 계정 칸의 아이디·비밀번호를 적어 두세요":"Playing as guest · Write down the ID·password in the guest account box below","게임":"Game","게임 판: v":"Game version: v","겨루기":"Contest","격파 ·":"Defeated ·","결계":"Barrier","결제 확인을 기다리고 있어요. 끝나면 바로 들어와요":"Awaiting payment confirmation. Your purchase will arrive as soon as it's done","결제 확인이 늦어지고 있어요. 조금 뒤 저절로 들어와요":"Payment confirmation is delayed. Your purchase will arrive on its own shortly","결제는 Google Play 로 해요. 산 상품은 계정에 저장돼요. 은전·꾸러미는 사면 바로 들어와 일부를 쓰면, 단골패는 기간이 시작되면 청약철회가 제한될 수 있어요.":"Payments are made through Google Play. Purchases are saved to your account. Jade·bundles arrive instantly; withdrawal may be limited once any part is used, or once a Regular's Pass period begins.","결제를 마치지 못했어요. 잠시 뒤 다시 해 주세요":"Payment didn't go through. Please try again shortly","결제를 취소했어요":"Payment canceled","경험치는 둘 다 받고, 엽전·은전은 주운 사람이 가져요. 상인은 방장만 이용해요.":"Both players gain XP; coins·jade go to whoever picks them up. Only the host can use merchants.","계속":"Continue","계속 ▶":"Continue ▶","계정을 만들지 못했어요 (":"Couldn't create account (","계정을 지웠어요. 그동안 고마웠어요!":"Account deleted. Thank you for playing!","고급 그래픽 끔:":"HD graphics off:","고르면":"If chosen","고마워요":"Thank you","고마워요! 의견이 잘 전해졌어요":"Thank you! Your feedback was delivered","고마워요! 잘 전해졌어요":"Thank you! It was delivered","곧 점검이 시작돼요. 이번 판을 마치면 접속이 잠시 닫혀요":"Maintenance begins soon. Access will close for a while after this run","곰배 아저씨 장작 덕에 겨울 걱정이 없네요. 도끼는… 던지지 말고 패는 데만 써요.":"Thanks to your firewood, Uncle Gombae, winter's no worry. As for the axe… use it for splitting, not throwing.","공격 버튼 둘레의":"Around the attack button","공격력 +":"ATK +","공격력 +{0}% · 최대 체력 -{1}%":"ATK +{0}% · Max HP -{1}%","공격을 끊기지 않게 이어 가면 연격이 쌓여요.":"Keep your attacks flowing without a break, and your combo builds.","공격이 닿기 직전에 구르면":"Roll just before a hit lands","공격이 닿기 직전에 구르면 시간이 멈춘 것처럼 느려진대요. 무영이 그걸 '완벽 회피'라고 부르더라고요.":"They say if you roll just before a hit lands, time slows as if it stood still. Muyeong calls it a 'Perfect Dodge.'","공격이 닿기 직전에 구르면(":"Roll just before a hit lands (","공격이 잘 안 들어갑니다. 반격을 피하세요!":"Your blows barely land. Dodge the counterattack!","공용":"Shared","관문":"Gate","관문 ·":"Gate ·","관문을 넘어갈 때 체력 {0}% 회복 (매우 어려움은 회복 없음).":"Recover {0}% HP when passing a gate (no recovery on Very Hard).","광고 개인정보 설정":"Ad Privacy Settings","광고 보고":"Watch Ad","광고 보고 다시 일어나기":"Watch Ad to Revive","광고 보고 무료 {0}회 더":"Watch Ad: {0} More Free","괴이한 기운":"Eerie Aura","괴이한 기운이 떠다니는 방이 있으면 다가가 봐요. 좋은 일인지 나쁜 일인지는… 골라 봐야 알죠.":"If you find a room where an eerie aura drifts, step closer. Whether it brings fortune or ill... you won't know till you choose.","괴이한 방":"Strange Room","구글":"Google","구글 계정에 연동됨 · 앱을 지워도 이어서 해요":"Google linked · Progress survives reinstall","구글 계정에 연동해 두세요.":"Link your Google account.","구글 계정에 연동했어요. 이제 다른 기기에서도 이어서 해요":"Google account linked. You can now continue on other devices","구글 계정으로 들어가지 못했어요 (":"Couldn't sign in with Google (","구글 계정을 확인하지 못했어요. 잠시 뒤 다시 해 주세요":"Couldn't verify your Google account. Please try again shortly","구르기 버튼으로":"With the dodge button","구르기(":"Dodge roll (","굴러요. 몸이 기억할 때까지.":"Roll. Until your body remembers.","궤짝 보상":"Chest Reward","궤짝 요괴 퇴치! 보상":"Chest yokai vanquished! Reward","궤짝에서 정예 요괴가 튀어나왔다! 쓰러뜨리면 보상":"An elite yokai burst from the chest! Defeat it for a reward","궤짝이 조용해졌다 · 엽전 +{0}":"The chest has gone quiet · Coins +{0}","그 양반이 남긴 게 이 등롱이에요. 신기하죠, 기름을 안 넣어도 꺼지질 않아요.":"This lantern is what that gentleman left behind. Strange, isn't it? It never goes out, though no one feeds it oil.","그 전에 다른 방을 둘러봐도 돼요":"You may explore other rooms first","그 전에 보부상에게 물건을 사 두세요":"Buy from the Peddler before then","그 코드의 방이 없어요":"No room with that code","그거 알아요? 저승사자도 원래는 사람이었대요. 너무 많은 이름을 적다가 자기 이름을 잊었다나.":"Did you know? Even the jeoseung saja were people once. They say they wrote down so many names that they forgot their own.","그거 하나면 저 아래서도 버틸 거요.":"With that alone, you'll hold out even down below.","그동안의 진행은 시험판 기록이라 모든 계정이 처음 상태로 돌아갔어요.":"Earlier progress was test-version data, so all accounts have been reset.","그림 받는 중":"Downloading art","그림은 그대로, 무거운 빛 효과만 빼요: 대부분의 휴대폰":"Same art, without heavy light effects: most phones","그만두고 결과 보기":"Quit & Results","다시 시도":"Try again","그만두면 성적만큼 은전을 받아요":"Quit now to earn jade based on your performance","그만두면 쓰러뜨린 우두머리만큼만 받아요":"Quit now and you're rewarded only for bosses defeated","그만두면 진 것으로 끝나요":"Quitting counts as a loss","그만두면 진 것으로 적고 점수가 깎여요":"Quitting is recorded as a loss and costs points","그믐밤, 사당을 지킬 아이를 고르시오.":"On this moonless night, choose the child who shall guard the shrine.","그믐밤마다 미궁에서 바람 소리가 올라와요. 반디 말로는 찢긴 장들이 서로를 부르는 소리래요.":"On every moonless night, a sound like wind rises from the labyrinth. Bandi says it is the torn pages calling to one another.","근거리":"Melee","근접 영웅은 기본 특성 '근접 투지'로 피해의 일부를 체력으로 흡수해요. '피의 맹세' 같은 강화·전직으로 더 늘어요.":"Melee heroes absorb part of their damage as HP through the innate trait 'Melee Spirit.' Blessings like 'Blood Oath' and class advances raise it further.","근처에 흉흉한 기운이 감돈대요":"They say an ominous air hangs nearby","금기":"Taboo","금빛 계단에 서면 다음 관문":"Stand on the golden stairs for the next gate","기록·보상 없음":"No records or rewards","기본 공격 ·":"Basic Attack ·","기술":"Skill","기술 {0}":"Skill {0}","기술 {0} (보조키)":"Skill {0} (Alt Key)","기술 {0} (비기)":"Skill {0} (Secret Art)","기술 대기":"Skill Cooldown","기술 버튼을 끌어 자리를 고르고 떼면 시전":"Drag the skill button to aim, release to cast","기술 버튼을 끌어서":"Drag the skill button","기술 장착":"Equip Skill","기술 확인 (허수아비)":"Test Skill (Scarecrow)","기술: 마우스 오른쪽 ·":"Skill: Right Click ·","기운":"Energy","기운 ·":"Energy ·","기운 날리기":"Energy Blast","기운 돋우기":"Rouse Energy","기운이 센 요괴는 한 걸음 물러섰다가 쳐요":"Mighty yokai step back before they strike","기운이 아직 성했어요. 혼불 제단에서 힘을 조금 올리고 다시 가요.":"The foe was still too strong. Raise your power a little at the Soulfire Altar, then go again.","기운이 차올라 고르는 힘끼리 짝이 맞으면 '조합'이 열려요. 반디가 그걸 제일 좋아해요.":"When your energy fills and the powers you pick pair up, a 'Combination' opens. Bandi loves that most of all.","길목 주막의 거래":"A Deal at the Roadside Tavern","길일":"Lucky Day","깊은 기운이 몰려온다":"A deep, dark energy surges near","까치가 원망스러운 눈으로 쳐다본다.":"The magpie gazes at you with reproachful eyes.","까치가 짹짹 울며 날아간다… 머리 위로 반짝이는 깃털이 떨어졌다 · 강화 하나 고르기":"The magpie flies off chattering… a shining feather drifts down upon your head · Choose a blessing","꺼짐":"Off","끈을 푼다":"Untie the cord","나가는 곳":"Exit","나중에":"Later","낙석: 그림자를 보고 피하세요.":"Falling rocks: watch the shadows and dodge.","난이도·축제 ×":"Difficulty · Festival ×","날마다 지정 요괴 {0}마리가 바뀌어요. 하나 토벌할 때마다 은전 {1}개, 셋 다 하면 은전 {2}개와 강화 조각 {3}개를 더 받아요.":"{0} target yokai change daily. Earn {1} jade for each one slain, plus {2} jade and {3} blessing shards for all three.","남은":"Left","남은 그림 모두 받기":"Claim All Remaining Art","남은 우두머리":"Bosses Left","남자아이":"Boy","낫 휘두르기: 넓은 원을 그립니다. 원 안쪽 깊숙이 붙으면 오히려 안전.":"Scythe Sweep: carves a wide circle. Pressing deep inside it is actually safe.","낫을 크게 휘두름":"Swings its scythe wide","내 공격력":"My Attack","내 기록 아직 없음":"No record yet","내 체력":"My HP","내 코드를 알려 주거나, 받은 코드를 왼쪽 칸에 넣어 신청해요.":"Share your code, or enter a friend's code in the left box to send a request.","내려치기: 큰 충격. 우두머리 정면 근접은 피하세요.":"Slam: a heavy blow. Don't stand close in front of the boss.","너무 버거웠어요":"It was too much","넋 사냥: 따라오는 혼령. 구르기로 떼어 내세요.":"Soul Hunt: spirits give chase. Shake them off with a dodge roll.","넋을 부채꼴로 흩뿌림":"Scatters souls in a fan","넋을 소용돌이로 뿌림":"Flings souls in a whirl","넓게 내려침":"Strikes down wide","넘기기 · 엽전 +":"Skip · Coins +","넘김 · 엽전 +":"Skipped · Coins +","넷째":"Fourth","녹일 강화가 아직 없어요 · 강화를 얻은 뒤 다시 오세요":"No blessings to melt down yet · Return once you have one","눈보라: 방 전체가 느려집니다. 우두머리 가까이 붙어 짧게 몰아치세요.":"Blizzard: the whole room slows. Close in on the boss and strike in short bursts.","눈보라를 흩뿌림":"Unleashes a blizzard","눈빛이 날카로워졌다 · 치명타 +{0}%":"Your gaze grows keen · Critical hit +{0}%","눈썰미가 있구려.":"You've a sharp eye, I see.","눈앞이 갑갑해요":"It's hard to see","닉네임 정하기":"Set Nickname","닉네임:":"Nickname:","닉네임과 소리·키 설정은 그대로예요. 새로 시작하는 토벌, 잘 부탁해요!":"Your nickname and sound · key settings remain. Here's to a fresh hunt!","닉네임을 넣어 주세요":"Enter a nickname","님 부르기":" · Invite","님과 친구가 됐어요":" is now your friend","님은 지금 다른 일을 하고 있어요":" is busy right now","님은 지금 접속해 있지 않아요":" is not online right now","님을 불렀어요":" has been called","님의 친구 목록에 내가 없어요":" doesn't have you on their friend list","님이 친구 신청을 보냈어요 — 함께하기 › 친구 목록":" sent you a friend request — Co-op › Friend List","다 별로요? 등짐 깊숙한 데서 다른 걸 꺼내 드리리다.":"None to your liking? Let me dig something else out from the bottom of my pack.","다가가면 열려요 · 엽전, 가끔 은전·회복 약초":"Approach to open · Coins, sometimes jade·healing herbs","다가가면 체력을 최대치까지 회복 (보호막 없음, 한 번)":"Approach to fully restore HP (no shield, once)","다른 영웅 시험":"Try Another Hero","다섯":"Five","다섯 장, 장마다 {0}관문 — {1}번째에 중간 우두머리, {2}번째에 장 우두머리. 우두머리를 쓰러뜨리면 홍살문 안에 {3}초 서서 다음으로.":"Five chapters, {0} gates each — mid-boss at gate {1}, chapter boss at gate {2}. Defeat a boss, then stand in the Red Gate for {3}s to move on.","다섯 장을 다 찾아 묶었다고요…? 세상에. 오늘 주막 술은 전부 내가 낼게요. 반디가 우는 건 처음 봤네.":"You found all five pages and bound them...? Heavens. Every drink at the Tavern tonight is on me. I've never seen Bandi cry before.","다섯째":"Fifth","다시 묶어 둔다":"Bind It Again","다시 벼리기":"Reforge","다시 일어나기":"Rise Again","다시 일어나시겠어요?":"Will you rise again?","다시 일어남!":"Risen again!","다시 진열 · 엽전":"Restock · Coins","다음 날 저녁 {0}시":"Next evening at {0}","다음 우두머리 홍살문":"Next Boss Red Gate","다음으로 ▼":"Next ▼","단계":"Tier","단계 보상 ·":"Tier Reward ·","단계:":"Tier:","단비야, 매가 또 주막 닭을 노리더라. 줄 좀 짧게 잡아 줘.":"Danbi, your hawk was eyeing the Tavern's chickens again. Keep it on a shorter leash, will you?","달래 할멈이랑은 오래된 사이예요. 할멈이 요괴록을 지킬 때, 나는 할멈 밥을 지켰거든요.":"Granny Dallae and I go way back. While she watched over the Yogoerok, I watched over her supper.","달마다 새로 시작합니다. 점수의 여섯 할을 잇고, 그 달 가장 높았던 호패만큼 은전과 혼불을 받습니다. 겨루다 나가면 진 것으로 적습니다.":"Each month starts anew. You keep 60% of your score and receive jade and Soulfire for your highest hopae rank that month. Leaving a match counts as a loss.","대기":"Wait","대기실로 (다시 함께)":"To Lobby (Regroup)","대장간 쇠 냄새가 옷에 배었네. 다음은 개울가 늪이에요. 독 안개가 짙으니 해독 약초를 꼭 챙겨요.":"Your clothes smell of iron from the Forge. Next is the marsh by the stream. The poison mist is thick, so be sure to bring antidote herbs.","대전 그만두기":"Quit Duel","대전 패배":"Duel Lost","대전장":"Duel Arena","대표자":"Leader","더 받았어요":"received extra","도 거의 다 꺾였어요. 붉은 바닥만 굴러 피하면 돼요.":" is nearly beaten, too. Just roll clear of the red ground.","도감에 새 요괴":"New Yokai in Bestiary","도감에 새 요괴 ·":"New Yokai in Bestiary ·","도깨비 감투 막걸리":"Dokkaebi Cap Makgeolli","도깨비 상자":"Dokkaebi Chest","도깨비 씨름판 봤어요? 그 외뿔 도깨비, 지면 삐져서 사흘은 안 나와요. 장승 물음은… 우리 마을 아이들도 다 아는 거니 틀리면 창피해요.":"Seen the dokkaebi wrestling ring? That one-horned dokkaebi sulks for three days when he loses. As for the jangseung's riddle... every child in our village knows it, so don't embarrass yourself.","도깨비 윷놀이":"Dokkaebi Yut Game","도깨비 장날":"Dokkaebi Market Day","도깨비 저주가 풀렸다":"The dokkaebi's curse is lifted","도깨비가 껄껄 웃으며 선물을 준다 ·":"The dokkaebi laughs heartily and hands you a gift ·","도깨비가 심심한 듯 하품을 했다.":"The dokkaebi yawned, looking bored.","도깨비들의 신명에 덩달아 기운이 난다 · 혼불 +{0}":"The dokkaebi's merriment lifts your spirits · Soulfire +{0}","도깨비들이 윷놀이 한 판에 끼워 준다. \\\"던져 보게! 나온 만큼 챙겨 주지.\\\"":"The dokkaebi let you join a round of yut. \\\"Go on, throw! You'll get as much as you roll.\\\"","도움 모드 끔":"Assist Mode Off","도움 모드 켬: 쓰러질수록 조금씩 단단해져요":"Assist Mode On: you grow a little tougher each time you fall","도윤 창병님, 창끝이 또 길어진 것 같은데요? 문지방에 걸리니까 비스듬히 들고 들어와요.":"Spearman Doyun, has your spear grown longer again? It catches on the doorframe, so tilt it as you come in.","독 뱉기: 바닥에 독 웅덩이가 남아요. 웅덩이 밖에서 싸우세요.":"Poison Spit: leaves poison pools on the ground. Fight outside them.","독기랑 불길에 덴 자국이 그대로네요. 발밑에 번지는 기운부터 살펴요.":"You still bear the marks of venom and flame. Watch first for what spreads beneath your feet.","독을 뱉음":"Spits poison","돌 껍질":"Stone Shell","돌 껍질로 막은 뒤 반격":"Blocks with stone shell, then counters","돌리면 바로 이어서 해요":"Rotate to resume right away","돌쇠야, 쇠스랑으로 요괴를 잡았다고? 우리 밭 김도 좀 매 줘라.":"Dolsoe, you caught a yokai with a pitchfork? Come weed my field while you're at it.","돌진":"Charge","돌진 전에 멈칫해요. 옆으로 피한 뒤 반격.":"Pauses before charging. Sidestep, then strike back.","돌진·기운 돋우기":"Charge · Rouse Energy","돌파":"Breakthrough","동료가 쓰러졌다":"Your ally has fallen","동서남북 문 표식을 하나씩 밟아라":"Step on each door mark: N, S, E, W","되살리지 못했어요":"Couldn't revive","두 강화를 모두 가지면 레벨이 오를 때 나와요":"Own both blessings and it may appear on level up","둘러싸여도 버티는":"Holds firm even when surrounded","둘러싸이기 전에 뒤로 빠지며 한 마리씩 쳐요":"Fall back before you're surrounded and strike them one at a time","둘레 타격":"Area strike","둘레를 얼림":"Freezes surroundings","둘째":"Second","뒤에서 그림을 모두 받는 중이에요. 그동안 플레이해도 돼요":"Downloading all art in the background. You can keep playing","뒤에서 남은 그림을 모두 받아요":"Download remaining art in background","뒷산 석굴까지 넘었어요? 다음은 동구 밖 석빙고래요. 얼음 창고라 숨이 하얗게 나와요. 따뜻하게 입고 가요.":"You made it past the stone grotto on the back hill? Next is the stone icehouse beyond the village gate, they say. It's so cold in there your breath turns white. Bundle up warm.","들르기만 해도 은전·엽전·혼불을 받아요.":"Just drop by to receive jade, coins, and Soulfire.","등불 상점:":"Lantern Shop:","등불 장대로 가까이서 친다":"Strikes up close with a lantern pole","등불 축복 ×":"Lantern Boon ×","등불 축복:":"Lantern Boon:","등짐을 진 보부상이 쉬어 가는 중이다. \\\"요괴 잡는 데 쓸 만한 물건이 있소. 싸게 드리리다.\\\"":"A Peddler with a heavy pack is resting by the way. \\\"I've goods that'd serve well for catching yokai. I'll let you have them cheap.\\\"","따뜻한 불기운에 몸이 풀렸다":"The fire's warmth eased your body","따뜻한 손길에 상처가 아물었다":"A warm touch closed your wounds","땀을 쏟으며 비웠다 · 체력 {0}% 회복":"Sweated through every bite · Restored {0}% HP","땅 가르기: 일직선 균열. 균열 방향과 비껴서세요.":"Earth Split: a straight fissure. Step aside from its path.","땅에서 불을 뿜음":"Spouts fire from the ground","땅을 내리찍음":"Slams the ground","땅을 흔듦":"Shakes the earth","때릴 때마다 체력을 빨아들임. 맞지 않는 게 최선":"Drains HP with every hit. Best not to get hit","떠다니는 혼불에 다가가면 설화 속 일이 벌어져요. 선택에 따라 보상도, 위험도 달라요.":"Approach a drifting Soulfire and a scene from old tales unfolds. Your choice shapes both reward and risk.","떠돌이 대장간 · 엽전":"Wandering Forge · Coins","떠돌이 대장장이는 기운도 쇠처럼 다시 두드린다지":"They say the wandering smith can reforge your energy like iron","뚝딱: 방망이를 들면 주변에 충격파. 멀리 떨어지세요.":"Bonk: when the club goes up, a shockwave follows all around. Get well away.","뛰어오르기: 착지 지점에 그림자. 착지 직후가 반격 기회.":"Leap: a shadow marks the landing spot. Counter right after it lands.","뛰어올라 내려찍음":"Leaps up and slams down","뜨끈한 국밥 한 그릇":"A piping hot bowl of gukbap","라운드":"Round","라운드 ·":"Round ·","라운드 · 준비":"Round · Ready","레벨 업 강화 다시 뽑기":"Reroll level-up blessings","레벨 업!  Lv.":"Level Up!  Lv.","레벨 업! Lv.":"Level Up! Lv.","레벨이 오르면 강화 하나를 골라요.":"Pick a blessing each time you level up.","레벨이 오를 때 강화 {0}개 중 하나를 골라요. 키는 설정에서 바꿀 수 있어요.":"On level up, pick one of {0} blessings. Keys can be changed in Settings.","레이드 완료!":"Raid Complete!","레이드 우두머리 처치":"Raid boss slain","로 굴러 피해요":" to roll out of harm's way","로 보내 주세요":" — please send it there","로 알려 주세요.":" — please let us know there.","로 움직여 보세요":" to try moving","로그인하면 첫 한 번, 은전 {0}개를 드려요.":"Log in for a one-time gift of {0} jade.","로그인하지 못했어요":"Couldn't log in","를 찾아 주세요":" — please find it","마른 우물에 엽전을 던지면 소원 하나는 들어준다지":"Toss a coin into the dry well, they say, and one wish will be granted","마리":"slain","마리 ·":"slain ·","마리 · 최고 연격":"slain · Best combo","마리. 혼불 냄새가 아직 옷에 남아 있네요.":" yokai. The smell of Soulfire still clings to your clothes.","마리라… 그 정도면 내일 아침 장터에서 이야기꽃이 피겠어요.":" yokai, is it... That'll set tongues wagging at tomorrow's morning market.","마리라니! 주막 앞 혼불이 반딧불 떼처럼 날아다녀요.":" yokai?! The Soulfires outside the Tavern are swirling like a swarm of fireflies.","마리를 차례로 · 사이마다 보부상과 다음 우두머리 홍살문":" bosses in turn · Peddler and next boss's Red Gate between each","마리를 차례로. 우두머리를 쓰러뜨릴 때마다 강화 하나, 보부상에게 엽전으로 정비하고 홍살문에 서면 다음 우두머리가 나와요.":" in turn. Each boss you fell grants a blessing. Spend coins at the Peddler to prepare, then stand at the Red Gate to call the next boss.","마우스 왼쪽 클릭 (누르고 있으면 연속, 커서 쪽으로)":"Left-click (hold to repeat, aims at cursor)","마우스 왼쪽(또는":"Left mouse (or","마우스로 자리를 고르고 떼면 시전 (Esc·오른쪽 클릭 취소)":"Aim with the mouse, release to cast (Esc·right-click to cancel)","마지막 한 마리":"Last One","만신님 방울 소리가 들리면 주막 개가 꼬리를 흔들어요. 요괴는 도망가고.":"When the shaman's bells ring, the tavern dog wags its tail. And the yokai run away.","말라붙은 우물":"Dried-Up Well","맑은 물이 가득 올라왔다 · 체력 전부 회복":"Clear water rose to the brim · HP fully restored","맑은 물이 피로를 씻어 간다":"Clear water washes your weariness away","매달":"Monthly","매일":"Daily","매주":"Weekly","맨 위 큰 고리 버튼":"The big ringed button at the top","머리가 핑 돌더니 손끝에 불이 붙는 것 같다 · 공격력 +{0}%":"Your head spins, and your fingertips seem to catch fire · ATK +{0}%","멀리 뛰어 덮침":"Leaping pounce","멀리서 쏨":"Shoots from afar","멀리서 쏩니다. 먼저 잡으세요.":"Shoots from afar. Take it down first.","멈춤":"Pause","메뉴":"Menu","명)":" players)","명부 이름 표식이 사라지기 전에 밟아라":"Step on the death-register name mark before it fades","몇 초마다 파란 보호막. 깨지면 그때 몰아치기":"Blue shield every few seconds. Break it, then strike hard","모!! 도깨비들이 비명을 지른다 · 엽전 +":"Mo!! The dokkaebi shriek · Coins +","모닥불 가에서 외뿔 도깨비가 씨름 상대를 찾고 있다. \\\"이기면 내 금은보화를 주지! 지면… 네 기운을 좀 얻어 가겠다!\\\"":"By the campfire, a one-horned dokkaebi seeks a wrestling rival. \\\"Win, and my gold and treasures are yours! Lose… and I'll be taking some of your energy!\\\"","모두 끝!":"All done!","모드를 고르면 방 코드가 나와요. 코드를 알려 주거나 친구를 불러요":"Pick a mode to get a room code. Share it or invite a friend","모든 그림을 받았어요. 기다림 없이 시작해요":"All art downloaded. Start with no waiting","모든 우두머리를 쓰러뜨렸어요":"You've felled every boss","몰린 요괴를 한꺼번에 태우는":"Burns a whole crowd of yokai at once","몸 안에 서늘한 힘이 돈다 · 공격력 +{0}%":"A chill power courses through you · ATK +{0}%","몸으로 파고드는":"Closes in tight","무료 {0}회 더":"{0} more free","무리 기세":"Pack Fury","무영 그 사람, 무뚝뚝해 보여도 토벌꾼들 다 돌아올 때까지 주막 앞에서 안 자요. 모르는 척해 줘요.":"That Muyeong may seem gruff, but he won't sleep until every hunter is back, waiting out front of the tavern. Pretend you don't know.","무진 스님은 고기 안 드시죠? 산나물 비빔밥 해 놨어요.":"Monk Mujin, you don't eat meat, do you? I've made you bibimbap with mountain greens.","무한":"Endless","무한의 방 · {0}층 {1}관문":"Endless Rooms · Floor {0}, Gate {1}","무한의 방 · 우두머리 토벌전":"Endless Rooms · Boss Hunt","무한의 방 층 돌파":"Endless Rooms floors cleared","무한의 방이라… 끝이 없다던데, 정말 끝까지 가 볼 셈이에요? 갔다 와서 끝이 어땠는지 꼭 얘기해 줘요.":"The Endless Rooms… They say there's no end. Do you truly mean to reach it? Be sure to tell me what it was like when you return.","문 안에 {0}초":"{0}s in the gate","문 안에 {0}초 서 있으면":"Stand in the gate for {0}s","문 안에 {0}초 서 있으면 다음 관문으로 (매우 어려움: 회복 없음)":"Stand in the gate for {0}s to reach the next gate (Very Hard: no healing)","문 안에 {0}초 서 있으면 다음 관문으로 · 체력 {1}% 회복":"Stand in the gate for {0}s to reach the next gate · Restore {1}% HP","문의:":"Contact:","문의할 때 이 아이디를 알려 주세요.":"Please include this ID when you contact us.","문이 열렸습니다":"The gate is open","문지방도 넘기 전에 쓰러졌어요? 숨부터 고르고 국밥 한 술 떠요.":"Fell before you even crossed the threshold? Catch your breath and have a spoonful of soup and rice.","물 한 잔만 얻어 마신다":"Just ask for a cup of water","물그릇 아래 엽전 꾸러미가 있었다":"A string of coins lay beneath the water bowl","미궁 장사는 목숨 걸고 하는 거라, 값은 좀 쳐 주시오.":"Trading in the labyrinth means risking my neck, so pay a fair price.","미궁 한가운데 등불 켠 주막이 있다. 주모가 국자를 휘두르며 웃는다. \\\"이런 데서 장사가 되냐고요? 목숨 건 손님이 제일 후하거든요.\\\"":"A lantern-lit tavern stands in the heart of the labyrinth. The innkeeper waves her ladle and laughs. \\\"Business, in a place like this? Folk with their lives on the line pay the best.\\\"","미보유":"Not owned","바닥에 번지는 독기·불길 밖으로 먼저 빠져나와요":"First get clear of poison·flames spreading on the ground","바닥이 붉게 물들면 곧 큰 일격이 떨어져요.":"When the ground turns red, a heavy blow is about to fall.","바람 걸음":"Wind Step","바로가기가 생겨요.":"A shortcut will be created.","바위를 떨어뜨림":"Drops boulders","반격!":"Counter!","반디가 그러는데, 요괴록이 다시 묶이면 미궁에 갇힌 넋들도 길을 찾는대요. …그 양반도요.":"Bandi says that once the Yogoerok is bound anew, the souls lost in the labyrinth will find their way. …Even him.","반사":"Reflect","반은 상자 + 은전 · 반은 정예 요괴 둘(쓰러뜨리면 상자 + 은전 {0})":"Half: chest + jade · Half: two elite yokai (defeat for chest + {0} jade)","받는 중":"Claiming","받는 피해 -":"Damage taken -","받음":"Claimed","발걸음이 가벼워졌다 · 이동 속도 +{0}%":"Your steps grow light · Move speed +{0}%","발밑에 내려놨소. 주워 가시오!":"I've set it at your feet. Pick it up!","발밑에 주술":"Hex underfoot","발밑에 주술을 겁니다. 계속 움직이세요.":"It lays a hex beneath your feet. Keep moving.","발밑을 얼음 고리로 가둠":"Traps your feet in a ring of ice","밟으면 주워요":"Step on it to pick up","밤 {0}시부터 아침 {1}시까지는 보내지 않아요":"Nothing is sent from {0}:00 at night to {1}:00 in the morning","밤에는 보내지 않아요. 설정 → 알림에서 언제든 바꿀 수 있어요.":"Nothing is sent at night. Change this anytime in Settings → Notifications.","방 보상 ·":"Room reward ·","방금":"Just now","방망이 내려찍기: 붉은 원이 사라지기 직전에 옆으로 피하세요.":"Club Slam: step aside just before the red circle vanishes.","방망이로 둘레를 두 번 내려침":"Slams its club around itself twice","방어 자세: 이때 공격하면 피해가 크게 줄어요. 기술을 아껴 두세요.":"Guard Stance: attacks do far less damage now. Save your skills.","방에서 나가기":"Leave Room","방울 소리가 주머니를 맴돈다 · 엽전 +{0}%":"Bells chime about your purse · Coins +{0}%","방을 정리하면 다음에 갈 곳을 화살표로 가리켜요 — 우두머리·출구가 옆 방일 때와 홍살문이 열렸을 때":"After clearing a room, an arrow points the way — when the boss or exit is next door, or a Red Gate has opened","방이 가득 찼어요":"The room is full","방장과 연결이 끊어졌어요":"Lost connection to the host","배)":"×)","백야님은 늘 별을 보며 계산하던데, 오늘 점괘는 어때요? 좋다고만 해 줘요.":"Baegya, you're forever reckoning by the stars. What's today's fortune? Just tell me it's good.","백호신장님… 털이 주막 바닥에 한가득이에요. 그래도 그 덩치에 안기면 겨울이 안 춥겠어요.":"General White Tiger… your fur is all over the Tavern floor. Still, snuggled against someone your size, winter wouldn't feel cold.","버튼 · 설정에서":"button · in Settings","버튼(잠깐 무적) · 오른쪽 위":"button (brief invincibility) · top right","번 (판마다)":"× (per run)","번 연속 안 나오면":" misses in a row","번 처치":" kills","번 칸":" slot","번 토벌":"× hunted","번)":"×)","번개 같은 정리!":"Lightning-fast clear!","번째":"th","번째 방 · 판세가 바뀌어요 —":"th room · The tide turns —","번째 방 넘기":"th room cleared","번째 방 첫 도달":"th room first reached","번째 우두머리가 나와요":"th boss appears","번째네요. 혼불 제단에 '등불 심지'를 올려 보고, 요괴 속성의 약점(위쪽 장 이름 옆에 적힌 것)에 맞는 영웅으로 가 봐요.":"th time now. Try raising 'Lantern Wick' at the Soulfire Altar, and bring a hero who strikes the yokai's elemental weakness (shown beside the Chapter name above).","번째엔 꼭 · 지금":"th guaranteed · now","벼락":"Thunderbolt","벽꽝!":"Wall slam!","벽에서 사슬이 날아듦":"Chains fly from the walls","보기":"View","보물 방·우두머리·상인에게서 얻어요":"Found in relic rooms, from bosses, and from merchants","보물 상자 + 강화 하나":"Treasure chest + one blessing","보물·펫":"Relics · Pets","보물이 가득하다! 상자 + 은전":"Brimming with treasure! Chest + jade","보부상 · 다가가면 상점":"Peddler · approach to shop","보부상이 새 물건을 꺼냈다!":"The Peddler brings out new wares!","보상(엽전·경험·혼불)":"Rewards (coins · XP · Soulfire)","보유":"Owned","보장: 영웅이":"Pity: if a hero","복사했어요":"Copied","본편 · 요괴록 이야기":"Main Story · Tales of the Yogoerok","본편 밖 이야기 · 끝없이 내려가는 방":"Side Story · Rooms That Descend Forever","봉냥이, 꼬리 흔들지 말고 앉아. 생선 한 토막 남겨 놨으니까.":"Bongnyangi, stop swishing that tail and sit. I saved you a bit of fish.","봉인 준비 · 쓰러뜨리면 요괴록에":"Seal ready · Defeat to record in Yogoerok","봉인 준비 · 쓰러뜨리면 요괴록에!":"Seal ready · Defeat to record in Yogoerok!","부리는 넋":"Bound Spirits","부채 바람이 몸을 감싼다 · 받는 피해 -{0}%":"The fan's wind wraps around you · Damage taken -{0}%","부활":"Revive","분 남음":"min left","분 동안 혼불 ×":"min of Soulfire ×","분 혼불 ×":"-min Soulfire ×","분신: 진짜는 그림자가 진한 쪽. 범위 공격으로 한꺼번에 지우세요.":"Clones: the real one casts the darker shadow. Wipe them all out with area attacks.","분신을 부름":"Summons clones","분출: 발밑이 붉어지면 곧 터집니다. 제자리에 서 있지 마세요.":"Eruption: if the ground turns red, it's about to burst. Don't stand still.","불 기운 · 물·서리에 약해요":"Fire energy · Weak to water and frost","불 도깨비 왕을 이겼다고! 대장간 쇠 냄새가 옷에 배었네. 넷째 장 늪은 독 안개가 짙으니 해독 약초를 꼭 챙겨요.":"You beat the Fire Dokkaebi King! Your clothes still smell of forge iron. The poison mist lies thick on the Chapter 4 swamp, so be sure to pack antidote herbs.","불가살이":"Bulgasari","불길 파도: 부채꼴로 퍼집니다. 우두머리 뒤쪽이 안전해요.":"Flame Wave: spreads in a fan shape. It's safe behind the boss.","불길을 밀어 보냄":"Sends waves of flame","불덩이 비: 떨어질 자리에 그림자. 그림자가 진해지면 이미 늦어요, 미리 움직이세요.":"Fireball Rain: shadows mark where they'll fall. Once a shadow darkens it's too late, so move early.","불덩이를 떨어뜨림":"Drops fireballs","불벽: 길을 막습니다. 벽이 사라질 때까지 원거리 공격.":"Firewall: blocks the way. Attack from range until it fades.","불벽을 세움":"Raises firewalls","불을 먹는다는 해태가 앞을 막는다. \\\"정직한 자에게는 복을, 거짓된 자에게는 벌을.\\\"":"A haetae, said to devour fire, bars your way. \\\"Fortune to the honest, punishment to the false.\\\"","불이 꺼진 대장간":"The Cold Forge","붉은 끈으로 묶인 상자가 혼자 덜컹거린다. 뚜껑에 삐뚤빼뚤한 글씨 — '열면 큰 복, 대신 열 놈 잡을 때까지 한 대도 맞지 마라.'":"A box bound in red cord rattles on its own. Crooked letters scrawl across the lid — 'Open for great fortune, but take not a single blow till you've felled ten.'","붉은 바닥이 닿기 직전에 구르면 완벽 회피 · {0}초 동안 공격력 +{1}%":"Roll just before a red zone strikes for a Perfect Dodge · ATK +{1}% for {0}s","붉은 영역은 곧 공격이 떨어지는 자리.":"Red zones mark where an attack is about to land.","붉은 영역은 곧 공격이 떨어지는 자리. '구르기' 버튼으로 피해요":"Red zones mark where an attack is about to land. Evade with the 'Dodge Roll' button","비밀번호가 달라요":"Wrong password","비밀번호는 {0}자 이상":"Password: {0}+ characters","빙하: 바닥을 따라 얼음이 뻗어 나옵니다. 벽 쪽으로 피하세요.":"Glacier: ice spreads along the floor. Escape toward the walls.","뽑기 결과":"Summon Results","뽑기 전용":"Summon Only","뽑기·영웅에 쓰는 은전 {0}개 (판이 끝나도 남아요)":"{0} jade for Summons and heroes (kept after the run ends)","뽑기는 게임 안 재화(은전·엽전)로만 하며, 현재 현금 결제는 없어요.":"Summons use only in-game currency (jade and coins). There are currently no cash payments.","뽑기는 은전·엽전으로 해요. 은전은 등불 상점에서 돈을 내고도 살 수 있어, 뽑기는 유료 확률형 아이템에 해당해요(게임산업법 확률 공개).":"Summons use jade or coins. Jade can also be bought with real money at the Lantern Shop, so Summons count as paid randomized items (odds disclosed under the Game Industry Promotion Act).","뽑기에서 이 칸 기술을 뽑으면 여기에 나와요":"Skills for this slot appear here once you get them from Summon","사다함 화랑님, 옷이 금빛이라 미궁에서 너무 눈에 띄지 않아요? …아, 그게 일부러라고요?":"Sir Sadaham of the hwarang, don't those golden robes stand out terribly in the labyrinth? ...Oh, that's on purpose?","사당지기":"Shrine Keeper","사면 바로 먹어요":"Eaten as soon as bought","사면 발밑에 놓여요 · 주우면 지금 들고 있는 품속 물건과 바뀌어요":"Placed at your feet when bought · Pick it up to swap with your carried item","사슬: 묶이면 끌려갑니다. 사슬이 날아올 때 옆으로.":"Chains: if caught, you'll be dragged. Sidestep when they fly.","사업자등록번호":"Business Reg. No.","사용할 수 없는 아이디예요":"This ID is unavailable","산 상품을 다시 확인하고 있어요":"Rechecking your purchases","산 지 {0}일이 지나지 않았고 쓰지 않은 상품은 청약을 철회할 수 있어요(전자상거래법).":"Unused items bought within the last {0} days may be refunded (E-Commerce Act).","삼식이 포졸 나리, 육모방망이 들고 주막 순찰 도는 건 고맙지만… 손님들이 자꾸 숨어요.":"Constable Samsik, it's kind of you to patrol the Tavern with that six-sided club, but... the guests keep hiding.","삼신의 축복":"Samsin's Blessing","삼품 이상이 안 나와도":"Even with no 3rd grade or higher","상대 강함":"Strong Foe","상자가 서운한 듯 덜컹거렸다 · 엽전 +{0}":"The box rattled as if hurt · Coins +{0}","상자에서 도깨비 웃음소리가 터진다 ·":"Dokkaebi laughter bursts from the box ·","상점":"Shop","상점 값 절반 · 엽전 +{0}%":"Half-price shop · Coins +{0}%","상점 앞에 놓인 종을 울리면 보부상이 다른 물건을 꺼낸대요. 엽전이 넉넉할 때 해 봐요.":"They say if you ring the bell by the shop, the Peddler brings out other wares. Try it when your purse is full of coins.","상호":"Business Name","새 소식 · 인스타그램":"News · Instagram","새 업데이트 v":"New update v","새 업데이트가 나왔어요":"A new update is out","새 영웅":"New Hero","새 판":"New Run","새로 시작 (저장 지움)":"Start Over (erases save)","새로 시작해요.":"Starting anew.","새로 얻는 강화":"New blessing","서 있는 자리에 기운을 내리꽂음":"Slams energy down where you stand","서 있으면 다음 관문으로 가요.":"Stand here to go to the next gate.","서리 폭발: 우두머리 둘레가 얼어붙어요. 터지기 전에 거리를 두세요.":"Frost Burst: the area around the boss freezes over. Get clear before it bursts.","서비스를 끝낼 때는 최소 {0}일 전에 게임 안에서 알려요. 그때 남아 있는 유료 은전은 관련 법에 따라 환불해요.":"If the service is to end, we will announce it in-game at least {0} days in advance. Any paid jade left at that time will be refunded as required by applicable law.","석빙고의 늙은 군관… 원래는 이 마을을 지키던 분이었대요. 다음은 장터 대장간이에요. 달군 쇠 불길에 옷자락 조심해요.":"The old officer in the stone icehouse… they say he once guarded this village. The market Forge is next. Mind your hem near the flames of the red-hot iron.","선명도·불빛·파편을 줄이고 덜 자주 그려요: 끊기거나 휴대폰이 뜨거울 때":"Lowers sharpness·lights·debris and draws less often: for stutter or a hot phone","설아 아가씨, 화살 깃이 다 젖었어요. 화롯가에 말려 둘 테니 따뜻한 국 한 그릇 해요.":"Lady Seola, your arrow fletching is soaked through. I'll dry it by the brazier, so have a warm bowl of soup.","설정 — 소리 · 화질 · 화면 ·":"Settings — Sound · Graphics · Display ·","설정에서 언제든 바꿀 수 있어요 · You can change this anytime in Settings":"You can change this anytime in Settings","설치·낙하·순간이동 기술은 자리를 고를 수 있어요.":"You can choose the spot for placed·falling·teleport skills.","설화 아씨 칼춤은 언제 봐도 곱네요. 다음 잔칫날엔 주막 마당에서 한 번만 춰 줘요.":"Lady Seolhwa, your sword dance is lovely every time. Come next feast day, dance it just once in the Tavern yard.","성한 몸으로 단번에 꺾였다고요?":"Unhurt, yet felled in a single blow?","센 기운이 감도는":"Thick with fierce energy","센 요괴":"Strong Yokai","셋째":"Third","소금 표식을 밟아 독을 씻어라":"Step on the salt mark to wash away the poison","소담 아가씨 소환수들이 부엌에서 누룽지를 다 먹었어요. 다음엔 몫을 따로 떼어 둘게요.":"Miss Sodam, your summons ate all the scorched rice in the kitchen. Next time I'll set their share aside.","소리꾼 양반, 한 가락 뽑아 줘요. 요괴 잡은 이야기로요!":"Good minstrel, sing us a tune. One about catching yokai!","소원 엽전":"Wish Coins","소원 엽전 · 엽전":"Wish Coins · Coins","소원:":"Wish:","소환수":"Summons","손님":"Guest","손이 데었지만 칼날이 시뻘겋게 빛난다 · 공격력 +":"Your hand is burned, but the blade glows red-hot · ATK +","수련":"Level","수련이 올랐어요 ·":"Level up ·","숙련":"Mastery","순간 이동":"Teleport","순간 이동함":"Teleports","순간이동합니다. 나타난 자리를 바로 치세요.":"It teleports. Strike where it appears at once.","순위표는 구글 계정을 연동하면 함께 올라가요. 내 기록은 이 기기에 남아 있어요.":"Link a Google account to post to the leaderboard too. Your records remain on this device.","순위표를 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.":"Couldn't load the leaderboard. Please open it again shortly.","숨은 상자 발견!":"Hidden chest found!","숨은 업적":"Hidden Achievement","숫자판":"Number Pad","쉬는 동안에도 혼불이 쌓여요 · 시간당":"Soulfire gathers even while you rest · per hour","쉼터":"Rest Spot","스토리 {0}장 우두머리를 쓰러뜨리면 열려요":"Defeat the Story Chapter {0} boss to unlock","스토리에서 방 {0}개를 정리하면 열려요":"Clear {0} rooms in Story to unlock","승리!":"Victory!","시련 실패":"Trial Failed","시련 실패…":"Trial failed…","시련 통과! 상자 + 강화":"Trial passed! Chest + blessing","시련의 방 시계는 생각보다 빨리 가요. 문 열자마자 가장 센 기술부터!":"The clock in a trial room runs faster than you'd think. Lead with your strongest skill the moment the door opens!","시작!":"Start!","시작하기":"Start","시즌 영웅":"Season Hero","실시간 조명·빛 번짐·색 보정까지 모두: 최신 휴대폰":"Everything, incl. real-time lighting·bloom·color grading: newest phones","심판: 넓은 범위를 표시한 뒤 내리칩니다. 표시 밖으로.":"Judgment: marks a wide area, then strikes. Get outside the mark.","싸움":"Battle","쌓인 혼불을 받으러 오세요. 더는 쌓이지 않아요.":"Come collect your Soulfire. No more can gather.","쓰러뜨린 요괴의 넋은 혼불이 되어 남아요. 판에서 쓰러져도 혼불은 그대로. 바쳐서 토벌대 모두를 강하게.":"The spirits of slain yokai linger as Soulfire. Even if you fall in a run, it stays with you. Offer it to strengthen your whole hunting party.","쓰러지면 잠시 뒤 폭발. 피하세요":"Explodes shortly after falling. Get clear","쓰러질 때마다 받는 피해 -{0}%, 최대 -{1}% · 스토리·무한의 방, 지금 -":"Each fall: damage taken -{0}%, max -{1}% · Story·Endless Rooms, now -","씨름판 금 안에서 맞서면 봉인":"Fight inside the ssireum ring to Seal","아궁이 불 표식을 밟아 추위를 녹여라":"Step on the hearth fire mark to thaw the cold","아래 확률은 게임이 실제로 뽑을 때 쓰는 값에서 자동으로 만든 표예요.":"The rates below are generated automatically from the values the game actually uses for each Summon.","아이디 또는 비밀번호가 달라요":"Wrong ID or password","아이디: ${esc(ACCOUNT)}":"ID: ${esc(ACCOUNT)}","아이디가 달라요":"Wrong ID","아이디는 {0}자까지":"ID: up to {0} characters","아이디와 따로, 게임에서 보일 이름이에요 ({0}자까지)":"Your in-game name, separate from your ID (up to {0} characters)","아이디와 비밀번호를 넣어 주세요":"Enter your ID and password","아직 쌓인 혼불이 없어요. 조금 뒤에 다시 와요":"No Soulfire has gathered yet. Come back a little later.","아직 알려진 이야기가 없다.":"No tales are known yet.","아직 친구가 없어요. 함께하기 첫 화면의 친구 목록에서 코드를 주고받아 맺어요.":"No friends yet. Trade codes in the friends list on the first Co-op screen to add one.","아직 함께 걷는 이가 없어요":"No one walks with you yet","안 가 본 방":"Unvisited room","알 수 없는 파일":"Unknown file","알겠어요":"Got it","알림 허용":"Allow alerts","앱 받기":"Get App","앱 설치":"Install App","야명은 언제 들어왔는지도 모르게 앉아 있네. 술값은… 이미 놓고 갔군. 대단하다.":"Yamyeong's sitting there, and I never even saw you come in. As for your tab... already paid and left on the table. Remarkable.","약수 우물":"Spring Well","약수 우물 · 다가가면 회복":"Spring Well · Approach to heal","약점!":"Weak point!","약초":"Herbs","약초 {0}개":"Herbs ×{0}","약해진 몸":"Weakened Body","어둠 속에서 고운 여인이 푸른 구슬을 내민다. \\\"이 구슬을 머금으면 힘이 솟을 거예요… 대신 조금, 아주 조금만 생기를 주세요.\\\"":"In the dark, a lovely woman holds out a blue bead. \\\"Hold this bead in your mouth, and strength will well up within you... Only give me a little of your life, just a very little.\\\"","어둠 속에서 굿판이 벌어지고 있다. 무당이 북을 치며 묻는다. \\\"무슨 액을 막아 줄꼬?\\\"":"A shaman's rite is under way in the dark. Beating her drum, the shaman asks, \\\"What ill fortune shall I ward off for you?\\\"","어렵거나 쉬움":"Harder or easier","어사 나리, 마패는 잘 챙기셨죠? 지난번엔 주막에 두고 가서 내가 뛰어갔잖아요.":"Inspector, sir, you do have your horse badge, don't you? Last time you left it at the Tavern and I had to run after you.","어서 와요, 사당 아이. 그믐밤에 혼자 등불 들고 나섰다더니 얼굴이 하얗네. 쓰러져도 괜찮아요 — 요괴 넋은 혼불로 남으니, 제단에 바치고 다시 가 봐요.":"Come in, child of the shrine. I heard you set out alone with a lantern on a moonless night, and look how pale you are. It's all right if you fall — yokai spirits linger on as Soulfire, so offer it at the altar and try again.","어제":"Yesterday","어찌 졌는지 모르겠어요":"Not sure how I lost","언어를 선택해 주세요 · Choose your language":"Please select a language · Choose your language","언젠가 다섯 장이 다 모이면, 나도 등롱 들고 한 번 내려가 볼 거예요. 그 양반 마중하러.":"Someday, when all five pages are gathered, I'll take up a lantern and go down there myself. To welcome that man back.","얻는 법:":"How to get:","얻는 혼불 {0}배":"Soulfire gained ×{0}","얼음 감옥: 발밑 원에 갇히면 움직일 수 없어요. 원이 생기면 바로 벗어나세요.":"Ice Prison: If the circle underfoot traps you, you can't move. Get out as soon as it appears.","얼음 장군까지 넘었어요? 그 장군, 원래는 이 마을을 지키던 분이었대요. 원한을 풀어 줬으니 이제 편히 쉬시겠지.":"You even got past the Ice General? They say he once guarded this village. Now that his grudge is undone, he can surely rest in peace.","얼음 줄기를 뻗음":"Sends out lines of ice","얼음 창을 날림":"Hurls ice spears","얼음창: 일직선으로 날아옵니다. 대각선으로 다가가세요.":"Ice Spear: Flies in a straight line. Approach diagonally.","업데이트":"Update","업데이트 완료. 새 내용은 처음 화면 '공지'에서 볼 수 있어요":"Update complete. See what's new under 'Notices' on the title screen.","업어치기를 당했다… 체력 -{0}%":"You got thrown over the shoulder... HP -{0}%","없는 아이디예요. '새 계정 만들기'를 눌러 주세요":"That ID doesn't exist. Tap 'Create New Account'.","없음":"None","없음 →":"None →","에 능함 ·":" specialist ·","에 바치면 모든 영웅이 영구히 강해져요.":" — offer it there to make all heroes permanently stronger.","에 약해요":" is its weakness","에 약해요 · 체력 {0}% 회복":" is its weakness · Restores {0}% HP","에게 쓰러짐":" struck you down","에서 끊기면 엽전을 받고, 연격이 높을수록 많이 받아요.":" — when the combo breaks, you get coins. The higher the combo, the more you get.","여럿을 부리는":"Commands many","여섯째":"Sixth","여우불: 휘어 날아옵니다. 마지막 순간에 구르세요.":"Foxfire: Flies in a curve. Roll at the last moment.","여우불을 사방으로 뿌림":"Scatters foxfire all around","여우비… 꼬리는 좀 감춰요. 손님들이 놀라서 술값도 안 내고 도망가요.":"Yeoubi... do hide that tail. My guests take fright and run off without paying for their drinks.","여인이 꼬리를 감추며 사라졌다 · 체력 {0}% 회복":"The woman tucked away her tail and vanished · Restored {0}% HP","여자아이":"Girl","연결 오류:":"Connection error:","연결하는 중…":"Connecting…","연동하지 못했어요 (":"Couldn't link (","연속 베기: 세 번째 휘두름이 가장 셉니다. 두 번 맞은 뒤 뒤로 구르세요.":"Combo Slash: the third swing hits hardest. After two hits, roll backward.","연습 끝내기":"End Training","연습장 · 허수아비":"Training Ground · Scarecrow","연습장에서 손풀기":"Warm up in Training","연습장은 기록·보상 없이 마음껏 시험해요":"Experiment freely in the Training Ground; no records or rewards","연승 덤 +":"Win streak bonus +","연화 아가씨 방울 소리 들으면 마음이 편해져요. 오늘 밤엔 주막 처마에도 한 번 흔들어 줘요.":"Lady Yeonhwa, the sound of your bells sets my heart at ease. Ring them once beneath the Tavern eaves tonight, won't you?","열면 큰 복, 대신 열 놈 잡을 때까지 한 대도 맞지 마라.":"Open it for great fortune, but take not a single blow until you have felled ten.","엽전 +{0} (상자 밑에 떨어진 것)":"Coins +{0} (fallen beneath the chest)","엽전 +{0} · 도깨비 저주 {1}":"Coins +{0} · Dokkaebi curse {1}","엽전 +{0} · 이번 판 받는 피해 +{1}%":"Coins +{0} · Damage taken this run +{1}%","엽전 -{0} → 체력 {1}% 회복":"Coins -{0} → Restore {1}% HP","엽전 -{0} → 품속 물건 하나":"Coins -{0} → One pocket item","엽전: 원정 중 상점에서 써요":"Coins: spend at shops during expeditions","엽전·은전 줍기 범위":"Coin & jade pickup range","엽전과 은전":"Coins and Jade","엽전이 바닥에 닿자 우물이 답했다":"As the coin struck bottom, the well answered","영웅 (":"Hero (","영웅 강화(최대 +":"Hero blessing (max +","영웅 뽑기 · 조각":"Hero Summon · Shards","영웅 상세 화면에서 내 영웅의 속성을 볼 수 있어요.":"You can see your hero's element on the hero details screen.","영웅이 나오면":"If a hero appears","예) {0}장 우두머리 방에서 화면이 멈췄어요 / 궁수가 너무 약해요":"e.g. The screen froze in the Chapter {0} boss room / The archer is too weak","예요.":".","오늘 남은 구매:":"Purchases left today:","오늘 은전 받는 승리는 다 채웠습니다":"You've claimed all of today's jade-earning wins","오늘 하루 보지 않기":"Hide for today","오늘은 요괴":"Today, yokai","오늘의 괴담 ×{0}":"Daily Tale ×{0}","오늘의 괴담은 날마다 영웅이 바뀌어요. 아직 못 만난 영웅도 써 볼 수 있으니 꼭 해 봐요.":"The Daily Tale brings a different hero each day. You can even try ones you haven't met yet, so do give it a go.","오늘의 토벌령 확인했어요? 지정 요괴를 잡으면 은전을 꽤 주던데.":"Seen today's Bounty? I hear hunting the marked yokai pays a fair bit of jade.","오래 버티는":"Long-lasting","오른 Alt":"Right Alt","오른 Ctrl":"Right Ctrl","오른 Shift":"Right Shift","오른쪽 큰 버튼":"Large right button","오른쪽 큰 칼 버튼을 누르고 있으면 가까운 요괴를 공격해요":"Hold the large sword button on the right to attack nearby yokai","오방 부적 ·":"Five-Color Talisman ·","오방색 매듭 추를 멀리 던진다":"Hurls a five-colored knotted weight far","온라인 {0}대{1} 대전":"Online {0}v{1} Duel","온라인 연결 도구(PeerJS)를 불러오지 못했어요. 인터넷에 연결한 뒤 게임을 다시 열어 주세요.":"Couldn't load the online connection tool (PeerJS). Please connect to the internet and reopen the game.","완벽 회피":"Perfect Dodge","완벽 회피!":"Perfect Dodge!","완성":"Complete","완주":"Run Complete","완주!":"Run Complete!","외상 장부에 이름을 적는다":"Sign your name in the credit ledger","외전 · 무한의 방":"Side Tale · Endless Rooms","외전 · 무한의 방: 본편 밖 이야기. 문을 골라 끝없이 내려가요. {0}번째 방마다 우두머리.":"Side Tale · Endless Rooms: a story beyond the main one. Choose a door and descend without end. A boss every {0} rooms.","왼 Alt":"Left Alt","왼 Ctrl":"Left Ctrl","왼스틱 이동 · 오른스틱 조준 · A 공격 · B 구르기 · X/Y/RB/RT 기술 · LB 품속 물건 · LT 표적 바꾸기 · Start 멈춤":"Left stick move · Right stick aim · A attack · B dodge roll · X/Y/RB/RT skills · LB pocket item · LT switch target · Start pause","왼쪽 아래 원을 끌어서 움직여 보세요":"Drag the circle at the lower left to move","요괴":"Yokai","요괴 공격 자리에 굵은 테두리와 빗금 — 색 구분이 어렵거나 작은 화면일 때":"Bold outlines and hatching on yokai attack zones — for color vision difficulty or small screens","요괴 공격력 +{0}%":"Yokai ATK +{0}%","요괴 떼":"Yokai Swarm","요괴 발이 빨라져요":"Yokai move faster","요괴 잡는 것도 좋지만 몸이 먼저예요. 약수 우물 보이면 꼭 들러요.":"Hunting yokai is all well and good, but your health comes first. If you spot a spring well, be sure to stop by.","요괴 체력 +{0}%":"Yokai HP +{0}%","요괴 체력 -{0}% · 공격력 +{1}%":"Yokai HP -{0}% · ATK +{1}%","요괴가 떨굼":"Dropped by yokai","요괴가 떼로 몰려와요":"Yokai come in swarms","요괴들이 다시 꿈틀거려요":"The yokai are stirring again","요괴록 v":"Yogoerok v","요괴록 개발팀":"Yogoerok Dev Team","요괴록 토벌 기록":"Yogoerok Hunt Record","요괴록(이하 '게임')은":"Yogoerok (the \"Game\")","요괴록.apk":"Yogoerok.apk","요괴록_기록.png":"Yogoerok_Record.png","요괴록_바로가기_만들기.cmd":"Yogoerok_Create_Shortcut.cmd","요괴를 모두 잡으면 문이 열려요. 문 안으로 걸어가면 다음 방":"Defeat all yokai to open the door. Walk through it to reach the next room","요괴를 모두 잡으면 문이 열려요. 문 안으로 걸어가면 다음 방.":"Defeat all yokai to open the door. Walk through it to reach the next room.","요괴마다 약한 기운이 있어요. 장 이름 아래를 보세요":"Each yokai has an energy it is weak to. Look below the Chapter name","요즘 미궁 바람이 달라졌어요. 당신들이 장을 하나씩 되찾을 때마다 조금씩 따뜻해져요.":"The winds of the labyrinth have changed of late. With every Chapter you reclaim, they grow a little warmer.","용암: 바닥에 오래 남습니다. 싸울 자리를 미리 넓게 잡으세요.":"Lava: It lingers on the ground. Give yourself plenty of room to fight.","우두머리":"Boss","우두머리 ·":"Boss ·","우두머리 기운":"Boss Energy","우두머리 음악 크기":"Boss Music Volume","우두머리 처치!":"Boss Slain!","우두머리 토벌!":"Boss Vanquished!","우두머리 토벌전":"Boss Hunt","우두머리 토벌전 협동":"Co-op Boss Hunt","우두머리 토벌전: 장 우두머리":"Boss Hunt: Chapter Bosses","우두머리·상점·기술 확인":"Test bosses, shop, skills","우두머리·이야기":"Bosses · Story","우두머리가 숨을 고를 때가 기회예요. 붉은 바닥이 사라지는 순간 몰아쳐요.":"When the boss stops to catch its breath, that is your chance. Strike hard the moment the red ground fades.","우두머리까지":"To the Boss","우두머리를 잡으면 홍살문이 열려요. 다른 방을 더 둘러봐도 되고, 준비가 되면":"Slay the boss and the Red Gate will open. You may explore other rooms, and when you are ready,","우리 바깥양반도 토벌꾼이었어요. 등불 하나 들고 미궁에 내려가서… 다섯째 장 어딘가에서 소식이 끊겼죠.":"My husband was a yokai hunter too. He went down into the labyrinth with a single lantern… and somewhere in the fifth Chapter, word of him ceased.","우물 아래 손짓이 멈췄다.":"The beckoning hand down in the well has gone still.","우물물 표식을 밟아 불을 꺼라":"Step on the well-water mark to douse the flames","우편함":"Mailbox","움직이는 방향으로 짧게 굴러 잠깐 무적 (":"Roll a short way as you move, briefly invincible (","원정 상점":"Expedition Shop","원정 성공":"Expedition Complete","원정 안에서 줍는 엽전은 그 판의 장터에서 쓰고, 판이 끝나면 성적만큼 여기 엽전으로 들어와요":"Coins found on an expedition are spent at that run's market. When the run ends, you receive coins here based on your performance","원정을 그만뒀어요":"Expedition abandoned","원정을 두 번 마치면 열려요":"Unlocks after two expeditions","월 토벌 시즌":"Monthly Hunt Season","월영 아씨, 달빛 아래 칼춤은 언제 봐도 서늘하게 고와요. 오늘은 보름이라 더 세겠네.":"Lady Wolyeong, your sword dance in the moonlight is ever so chillingly lovely. The moon is full tonight, so you'll be all the stronger.","위: 우두머리 · 오른쪽: 상점·보물·우물 · 왼쪽: 기술 확인 · 아래: 품속 물건 진열":"Top: Boss · Right: Shop, relics, well · Left: Skill testing · Bottom: Item display","위쪽 시계가 {0}이 되기 전에 요괴를 모두 정리하면":"Clear out all yokai before the clock above reaches {0}, and","유료로 산 은전은 산 날부터 {0}년 동안 쓸 수 있어요. 환불된 결제로 받은 재화는 회수할 수 있어요.":"Purchased jade can be used for {0} years from the date of purchase. Currency received from refunded payments may be reclaimed.","유리 칼날":"Glass Blade","유지)":"kept)","윷을 던진다":"Throw the yut sticks","으로":"with","으로 빠져나와요":"to slip out","으로 피해요":"to dodge","은 곧 공격이 떨어지는 자리예요.":"marks where an attack is about to land.","은 기술,":"for skill,","은 기술, 맨 위":" is a skill, the top","은 남아요. 처음 화면":" will remain. Title screen","은 비기 ·":" is a secret art ·","은 비기,":" is a secret art,","은 주운 물건이에요.":" is an item you picked up.","은전":"Jade","은전 +":"Jade +","은전 {0}":"Jade {0}","은전 {0} · 혼불 {1}":"Jade {0} · Soulfire {1}","은전 {0} · 혼불 {1} · 시즌 완주!":"Jade {0} · Soulfire {1} · Season complete!","은전 보상":"Jade Reward","은전: 판이 끝나도 남아요 — 뽑기(영웅·기술·보물·펫·칭호)에 써요.":"Jade: kept after a run ends — used for Summon (hero·skill·relic·pet·title).","은전·꾸밈·편의 상품":"Jade · Cosmetics · Convenience","은전·엽전·조각·물건 등 게임 안 재화는 게임 안에서만 쓰는 것으로, 현금으로 바꾸거나 다른 사람에게 팔 수 없어요.":"In-game goods such as jade, coins, shards, and items are for use within the game only. They cannot be exchanged for cash or sold to others.","은전·엽전처럼 받자마자 쓸 수 있는 상품은 일부를 썼다면 철회가 어려울 수 있어요.":"For goods usable upon receipt, such as jade and coins, withdrawal of purchase may be difficult once any portion has been used.","은전이 모자라요 · 상점에서 엽전을 은전으로 바꿀 수 있어요(하루 몇 개까지)":"Not enough jade · You can trade coins for jade in the shop (limited per day)","을 끌어 이동 ·":" drag to move ·","을 누르고 있으면 기본 공격 (가까운 요괴를 알아서 조준)":" hold for basic attack (auto-aims at nearby yokai)","을 켜면 공격 버튼을 안 눌러도 돼요":" turn this on and you need not press the attack button","을(를) 받았어요":" received","을지문덕 장군님! 살수에서 이긴 얘기 또 해 주세요. 손님들이 그 얘기만 들으면 술을 더 시켜요.":"General Eulji Mundeok! Do tell the tale of your victory at Salsu once more. Every time the guests hear it, they order more drink.","음악: 한입 미스터리 채널 국악 · 장별 음악·효과음·우두머리 음성":"Music: 한입 미스터리 channel gugak · Chapter music·SFX·boss voices","의 공격이 빨라집니다":"'s attacks grow faster","의 독기·불길에 쓰러짐":": felled by its venom and flames","의 돌 껍질이 깨집니다":"'s stone shell shatters","의 저주":"'s Curse","의 큰 일격에 쓰러짐":": felled by its mighty blow","이 결제는 다른 계정에서 이미 받았어요. 처음 받은 계정으로 들어가 주세요":"This purchase was already claimed on another account. Please sign in with the account that first received it","이 관문 끝에 장 우두머리가 기다린다":"The chapter boss waits at the end of this gate","이 기기에 로그인된 구글 계정이 없어요. 기기 설정에서 구글 계정을 먼저 넣어 주세요":"No Google account is signed in on this device. Please add one in your device settings first","이 나오면":" appears,","이 나왔어요. 업데이트를 받아야 계속할 수 있어요.":" is out. You must update to continue.","이 달라요. 관문에 들어설 때 '불 기운 · 물·서리에 약해요'처럼 뜨면, 물·서리 기운을 지닌 영웅이 조금 더 세게 때려요(영웅 기운은 영웅 정보에).":" differs. If you see something like 'Fire energy · Weak to water·frost' on entering a gate, heroes with water·frost energy hit a little harder (see Hero Info for each hero's energy).","이 미궁은":"This labyrinth","이 쌓이고, {0} 이상에서 끊기면 엽전을 받아요.":" builds up, and if it breaks at {0} or more, you earn coins.","이 장으로 출정":"Enter This Chapter","이 주막요? 원래는 미궁 입구를 지키던 등불 사당 자리예요. 등불이 꺼진 날 사당은 무너지고, 나는 그 터에 솥을 걸었죠.":"This tavern? A lantern shrine once stood here, guarding the mouth of the labyrinth. The day its lantern went out, the shrine fell, and I hung my cauldron upon its ground.","이겼다! 엽전 +{0} ·":"Victory! Coins +{0} ·","이동 속도 +":"Move Speed +","이동 속도 +{0}% · 재사용 -{1}%":"Move Speed +{0}% · Cooldown -{1}%","이름 붙은 버튼":"Labeled buttons","이리 와":"Come here","이미 있는 아이디예요":"That ID is already taken","이번 관문 끝에는 층 우두머리!":"A floor boss awaits at the end of this gate!","이번 관문 지도를 크게 볼 수 있어요. 안 가 본 방과 홍살문 위치가 보여요.":"View a larger map of this gate. It shows unvisited rooms and Red Gate locations.","이번 주":"This Week","이번 주 기세 ·":"This Week's Momentum ·","이번 주 길한 영웅 ·":"This Week's Featured Hero ·","이번 주 길한 영웅:":"This week's Featured Hero:","이번 주 무한의 방 ·":"This Week's Endless Rooms ·","이번 주 첫 기록을 남겨 보세요! 무한의 방에서 깊이 내려갈수록 위로 올라가요.":"Set your first record this week! The deeper you go in the Endless Rooms, the higher you rank.","이번 주 최고를 넘었어요 ·":"New weekly best ·","이번 판 최대 체력 -{0}% → 공격력 +{1}%, 치명타 +{2}%":"This run: Max HP -{0}% → ATK +{1}%, Crit +{2}%","이벤트":"Events","이전 진행을 되살렸어요":"Previous progress restored","이제 혼자서도 충분해요":"You can manage on your own now","인스타그램":"Instagram","인스타그램에서":"On Instagram","인터넷 연결을 확인하고 다시 해 주세요":"Check your internet connection and try again","인터넷 연결이 필요해요":"Internet connection required","일 ·":"d ·","일 뒤 바뀜":"d until change","일 뒤 새로 시작해요.":" days until a fresh start.","일 만이네요, 토벌꾼 양반! 주막 선물: 은전 {0} · 혼불 {1}":" days since I last saw you, good hunter! A gift from the Tavern: jade {0} · Soulfire {1}","일곱 장을 다 찾아 묶었다고요…? 세상에. 오늘 주막 술은 전부 내가 낼게요. 반디가 우는 건 처음 봤네.":"You found all seven pages and bound them…? Heavens. Every drink at the Tavern is on me tonight. I've never seen Bandi cry before.","일째":" days","일째 이어가기":"-day streak, keep going","일째 이어짐":"-day streak","일행을 기다려요 (":"Waiting for party (","임무 ·":"Mission ·","임무 달성 ·":"Mission Complete ·","임무는":"The mission","잇달아 베며 파고듦":"Slashes in succession, pressing in","자기 자신과의 싸움 · 이기면 엽전 {0}배 ·":"Battle against yourself · Win for {0}× coins ·","자리를 지키며 끊어 내는":"Standing firm and cutting down","자정에만 열리는 푸른 등불: 엽전 +{0}%":"Blue lantern lit only at midnight: coins +{0}%","잠긴 장":"Locked Chapter","잠김":"Locked","잠시 뒤에 다시 해 주세요 (로그인 시도가 너무 많아요)":"Please try again shortly (too many login attempts)","잠시 문제가 생겼소. 그대로 이어 해도 되고, 이상하면 게임을 다시 켜 주시오.":"A small mishap has occurred. You may carry on, but if aught seems amiss, pray restart the game.","장 ·":"Chapter ·","장 사이사이 이야기 장면이 나오고, 앞 장 우두머리를 쓰러뜨리면 이야기 지도에서 다음 장이 열려요.":"Story scenes play between chapters. Defeat a chapter's boss to open the next one on the story map.","장 우두머리":"Chapter Boss","장 우두머리 · 쓰러뜨리면 그 힘 하나를 얻는다":"Chapter Boss · Defeat it to claim one of its powers","장 우두머리 다섯 연속":"Five Chapter Bosses in a Row","장 우두머리를 쓰러뜨리면 열려요":"Defeat the Chapter Boss to unlock","장 첫 도달":"First time reaching Chapter","장마다 요괴":"Yokai in each chapter","장마다 요괴의 속성이 달라요. 약점 속성(관문 시작 때 표시)으로 때리면 피해":"Yokai elements differ by chapter. Strike with their weakness (shown as the gate begins) for damage","장마다 우두머리들을 줄줄이 상대하다니 배짱 한번 좋네. 다음엔 펫이랑 보물도 잘 맞춰 가요.":"Taking on every chapter's boss one after another? You've got nerve. Next time, match your pet and relics well, too.","장부에서 이름 한 줄이 사라졌다 · 부활 +{0}":"A name has vanished from the ledger · Revive +{0}","장에서 그리 오래 버티고도요… 오늘은 요괴들이 독하게 물고 늘어졌네요.":"And after holding out so long in that chapter… The yokai sank their teeth in deep today.","장에서만 벌써":"in this chapter alone, already","재사용 대기":"Cooldown","저격: 붉은 선이 그어진 뒤 쏩니다. 선 방향과 수직으로 움직이세요.":"Sniper: fires after a red line appears. Move at a right angle to the line.","저승 문턱에서 등불 하나가 손짓해요.":"At the threshold of the underworld, a lantern beckons.","저승길에서 돌아왔네요. 이제 마을 어귀만 남았어요. 누가 장승 얼굴에 먹칠을 해 놨대요. 조심해요.":"Back from the road to the underworld, I see. Only the village entrance remains. They say someone's smeared ink on the jangseung's faces. Take care.","저승차사 나리가 우리 편이라니, 세상 참 오래 살고 볼 일이에요. 장부에 내 이름은 없죠? 없는 거죠?":"The jeoseung saja himself on our side? Live long enough and you'll see everything. My name isn't in that ledger, is it? It isn't, right?","저장했어요 ·":"Saved ·","저주 받은 관문":"Cursed Gate","저주가 내렸어요":"A curse has fallen","전자우편":"Email","전투 기록":"Battle Log","전화":"Phone","점 ·":"pts ·","점)":"pts)","점검이 끝났어요. 다시 즐겨 주세요":"Maintenance is complete. Enjoy the game again","정예 무리":"Elite Pack","정예 요괴 {0}배":"Elite yokai {0}×","정예 요괴가 섞였어요 · 세게 때리니 붙으면 비켜요":"Elite yokai among them · They hit hard, so dodge if they close in","정하기":"Confirm","제단에 혼불 바친 거 봤어요. 등불이 한결 밝아졌네. 그 불빛이 미궁 아래까지 닿는대요.":"I saw you offer Soulfire at the altar. The lanterns burn much brighter now. They say that light reaches all the way down into the labyrinth.","제법":"Not bad","조각 +":"Shards +","조금만 더 적어 주세요":"Please write a little more","조합":"Synergy","조합 ·":"Synergy ·","조합 완성 ·":"Synergy Complete ·","조합까지 하나 ·":"One from Synergy ·","졸개 부르기: 졸개부터 정리해야 우두머리에게 집중할 수 있어요.":"Summons minions: clear them first so you can focus on the boss.","졸개를 부름":"Summons minions","종 · {0}종당":"kinds · per {0} kinds","종장":"Finale","좋아요!":"Great!","좋은 물건 고르셨소!":"Ah, a fine choice you've made!","주막 단골들이 그러는데, 미궁은 들어갈 때마다 길이 바뀐대요. 그래서 질리지가 않는다나.":"The tavern regulars say the maze changes its paths every time you enter. That's why they never tire of it, or so they claim.","주막 단골패 {0}일":"Regular's Tag: {0} Days","주막 소문 ·":"Tavern Rumor ·","주막 창고가 가득 차거나 출석 보상이 있을 때만 알려 드려요.":"We'll only notify you when the Tavern Storehouse is full or an attendance reward is waiting.","주모가 혀를 차며 물을 떠 준다":"The innkeeper clucks her tongue and fetches you some water","주소":"Address","주우면 들고 있던 「":"Picking this up replaces your 「","중간 우두머리":"Mid-Boss","중간 우두머리 ·":"Mid-Boss ·","중간 우두머리 · 쓰러뜨리면 다음 관문으로":"Mid-Boss · Defeat it to reach the next gate","중급 이상의 품속 물건을 받았다 (바닥에서 줍기)":"A Fine or higher pocket item dropped—pick it up off the floor","지그재그로 날아옴":"Zigzag flight","지그재그로 날아와요. 범위 공격이 잘 맞아요.":"Flies in zigzags. Area attacks work well.","지금":"Now","지금 추천":"Recommended Now","지금:":"Now:","지금은 보낼 수 없어요.":"Can't send right now.","지금은 준비 중이에요":"Coming soon","지나간 자리에 불길을 남기며 돌진":"Charges, leaving a trail of fire","지난 달 등급전:":"Last month's ranked:","지난 등급전을 끝내지 않고 나가 진 것으로 적었습니다 (":"You left your last ranked match unfinished, so it was recorded as a loss (","지난번 빚을 갚았어요 · 그 관문을 넘어 혼불 +{0}":"Old score settled · Cleared that gate: Soulfire +{0}","지난번에 꺾였던 자리예요 · 이번엔 넘어 봐요":"This is where you fell last time · Get past it now","지속 피해":"Damage over time","지우는 중…":"Deleting…","지정 요괴를 토벌하면 은전 {0} · 셋 다 토벌하면 은전 +{1}, 강화 조각 +{2} (매일 새로)":"Hunt a marked yokai for {0} jade · Hunt all three for jade +{1}, blessing shards +{2} (resets daily)","지진: 방 전체 흔들림 뒤 바위가 떨어져요. 계속 움직이세요.":"Quake: the whole room shakes, then rocks fall. Keep moving.","집 안 다섯 신을 다 묶었다면서요! 반디가 신나서 주막을 세 바퀴나 돌더라니까. 다음은 뒷산 석굴이에요. 어두우니 등불 심지 넉넉히 챙겨요.":"I hear you've bound all five gods of the house! Bandi was so thrilled, it circled the tavern three times. Next is the stone cave on the back hill. It's dark in there, so take plenty of lamp wicks.","짙은 안개":"Thick Fog","짚신 장군… 허수아비가 걸어 다니는 건 아무리 봐도 안 익숙하네. 비 오는 날엔 처마 밑에 있어요, 젖으면 큰일 나요.":"General Straw Sandal… No matter how often I see it, a walking scarecrow is a strange sight. Stay under the eaves on rainy days. It'd be a disaster if you got soaked.","짝을 찾았어요. 준비되면 출발하세요":"Match found. Set out when ready","짧은 광고를 보면":"Watch a short ad to","쫓아옴":"Chases you","쫓아와 붙습니다. 뒤로 물러나며 치세요.":"It chases and clings close. Strike while backing away.","찜함":"Wishlisted","찢긴 요괴록 이야기":"Tale of the Torn Yogoerok","찢어진 요괴록을 다시 묶어 줘서 고마워요.":"Thank you for binding the torn Yogoerok back together.","차가운 손이 손목을 잡아챘다! 체력 -{0}%":"A cold hand seized your wrist! HP -{0}%","착용 중":"Equipped","참가 ·":"Joined ·","채널의 국악과":"channel's gugak music and","처음엔 이것부터":"Start with this","천뢰 장군님 오시면 하늘이 우르릉해서 장독 뚜껑부터 덮어요. 이제 버릇이 됐어요.":"Whenever General Cheonroe visits, the sky starts rumbling, so I cover the crock jars first. It's become a habit.","천하대장군과 지하여장군이 길을 막고 묻는다. \\\"우리 땅의 이야기를 아는 자만 지나가라.\\\"":"Cheonha Daejanggun and Jiha Yeojanggun bar the way. \\\"Only those who know the tales of our land may pass.\\\"","철매 포수, 화약 냄새 나는 옷은 밖에서 털고 들어와요. 부엌 아궁이에 불붙으면 어쩌려고.":"Gunner Cheolmae, shake out those powder-stinking clothes before you come in. What if the kitchen hearth sets them off?","첫 걸음 가호 — 처음 나선 길이라 땅의 기운이 딱 한 번 일으켜 세워 준다":"First Step Ward — on your first journey, the earth's energy will raise you up, just once","첫 겨룸":"First Bout","첫 원정 안내":"First Expedition Guide","첫 원정을 마치면 열려요":"Unlocks after your first expedition","첫째":"First","첫째 장을 되찾았다면서요! 반디가 신나서 주막을 세 바퀴나 돌더라니까. 다음 장은 얼음 동굴이에요. 따뜻하게 입고 가요.":"I hear you've won back the first chapter! Bandi was so thrilled, it circled the tavern three times. The next chapter is the ice cave. Dress warmly.","청운 도사님, 부적 몇 장만 주막 기둥에 붙여 줘요. 요즘 쥐 요괴가 곳간을 넘봐요.":"Sage Cheongun, paste a few talismans on the Tavern posts, won't you? Rat yokai have been eyeing my storehouse of late.","체력 -{0}% → 이번 판 공격력 +{1}% · 벼랑 끝 각오":"HP -{0}% → ATK +{1}% this run · Resolve at the brink","체력 {0}% 회복 · 많이 다친 몸에 더 잘 듣는다":"Restore {0}% HP · Works better on the badly wounded","체력 절반으로 이 자리에서 다시 일어나요.":"Rise again right here with half HP.","초 (전":"s (was","초 ·":"s ·","초 안에 모두 정리하면 보물 상자 + 강화 하나":"s to clear all: relic chest + 1 blessing","초)":"s)","초당":"per sec","초롱아, 네가 준 약초로 끓인 차가 제일 잘 팔려. 이번엔 값을 쳐 줄게.":"Chorong, the tea I brew from your herbs sells best of all. This time, I'll pay you for them.","초월":"Transcend","최고 기록!":"New Record!","최고 단계 ·":"Max Level ·","최근":"Recent","최대 체력 +":"Max HP +","추가 정보 → 실행":"More info → Run anyway","출구":"Exit","출구를 찾았어요!":"You found the exit!","출발 ·":"Start ·","출발 · {0}방마다 우두머리":"Start · Boss every {0} rooms","출발 · 우두머리":"Start · Boss","출발 · 최고":"Start · Best","출시 전 문의 메일이 이곳에 적혀요":"A contact email will be listed here before release","층 도착!":"F reached!","층 우두머리":"Floor Boss","층마다 {0}관문 · 관문 끝마다 중간 우두머리 · {1}관문에 층 우두머리":"{0} gates per floor · Mid-boss at each gate's end · Floor Boss at gate {1}","치고 빠지는":"Hit-and-run","치명타 피해":"Crit Damage","치명타 확률 +":"Crit Chance +","친구가 나갔어요":"Your friend left","친구가 아직 안 들어왔어요":"Your friend hasn't joined yet","칼 버튼 둘레의":"Around the sword button,","칼 버튼 둘레의 이름 붙은 버튼이 기술이에요. 하나 써 보세요":"The named buttons around the sword button are your skills. Try one!","켜면 근처 요괴를 기본 공격으로 알아서 공격 — 기술·구르기는 직접":"When on, basic attacks hit nearby yokai automatically — skills and dodge rolls are up to you","켜짐":"On","코드":"Code","코드 {0}자리를 넣어 주세요":"Enter the {0}-character code","코드:":"Code:","크게 맞거나 우두머리를 쓰러뜨릴 때":"On taking a heavy hit or felling a boss","큰 고리 버튼":"Big ring button","큰 공격 앞에는 바닥이 붉게 물들어요. 그때":"The ground turns red before a big attack. When it does,","큰 도약: 화면이 흔들리며 착지. 착지 지점 둘레가 위험합니다.":"Great Leap: lands with a screen-shaking crash. Beware the area around the landing spot.","키 · 대기":"key · Cooldown","키로 풀기":"key to break free","키로 풀어요":"key to break free","키로도 고를 수 있어요":"keys also work to choose","키를 누르세요…":"Press a key…","키를 누른 채":"Hold the key","키를 누른 채 마우스로 자리를 고르고 떼면 시전 (Esc·오른쪽 클릭 취소)":"Hold the key, aim with the mouse, release to cast (Esc·right-click to cancel)","토벌":"Hunt","토벌 완료":"Hunt Complete","토벌꾼":"Yokai Hunter","토벌꾼님, 미궁의 등불이 꺼지기 전에 돌아와 주세요.":"Hunter, please return before the labyrinth's lantern goes dark.","토벌꾼들이 쓰러져 돌아올 때마다 혼불이 조금씩 남아요. 그게 다 그 사람들 용기예요. 그래서 제단에 바치는 거고요.":"Each time the hunters fall and come back, a little Soulfire lingers. All of it is their courage. That is why we offer it at the altar.","토벌령":"Bounty","토벌하면 그 요괴에게 피해":"to deal bonus damage to it:","토벌한 요괴는 도감에 기록돼요. 같은 요괴를":"Slain yokai are recorded in the Bestiary. Slay the same yokai","통신판매업 신고번호":"E-commerce Reg. No.","틀렸다!":"Wrong!","판 · 가장 많이 잡은 판":"runs · Most kills in a run","판 시작 엽전 +":"Starting coins +","판에서 쓰러져도":"Even if you fall in a run","판에서 얻는 혼불 +":"Soulfire per run +","판을 할 때마다 경험이 쌓여요 (방·처치·완주·오늘의 괴담). 시즌은":"Every run earns experience (rooms · kills · clears · Daily Tale). The season","판이 끝날 때 '다음 목표'에서 얼마나 남았는지 볼 수 있어요.":"When a run ends, check 'Next Goal' to see how far you have left.","팔림":"Sold","패 · 오늘 은전 받는 승리":"L · Jade wins today","패배":"Defeat","퐁당, 소원이 닿았다 · 치명타 +{0}%":"Plop, your wish was heard · Critical hit +{0}%","품속":"Pocket","품속 물건":"Pocket Item","품속 물건 ·":"Pocket Item ·","품속 물건 버튼으로 써요 · 대기":"Use with the Pocket Item button · Cooldown","품속 물건 없음":"No pocket item","품속 물건 없음: 요괴·상자·보부상에게서 얻어요":"No pocket item: get one from yokai, chests, or the Peddler","품속 물건 잠금 / 풀기":"Lock / Unlock Item","품속 물건 진열":"Pocket Item Display","품속 물건 체험 {0}":"Pocket Item Trial {0}","품속 물건 칸의 자물쇠를 눌러 풀어요":"Tap the lock on the Pocket Item slot to unlock it","품속 물건은 하나만 들 수 있어요. 같은 것을 또 주우면 한 단계 세져요.":"You can carry only one pocket item. Picking up the same one again makes it one level stronger.","피해 +{0}%":"Damage +{0}%","필요한 그림만 먼저 받아요":"Downloads only the needed art first","필요한 그림만 받아요":"Downloads only the needed art","핏빛 보름달":"Blood-Red Full Moon","하나":"One","한 번 더 누르면 그만둬요":"Press again to quit","한 번 더 누르면 되살려요 (지금 진행은 대신 남겨 둠)":"Press again to restore (current progress is kept as a backup)","한 줄로 길게 꿰뚫음":"Pierces in a long line","한 파일판: 모든 그림이 이미 들어 있어요":"Single-file version: all art is already included","한 판에 요괴":"Yokai in one run","한순간 몰아치는":"A sudden, furious rush","한입 미스터리":"Bite-Sized Mystery","한테 걸렸군요. 그런 놈은 한 걸음 물러섰다 쳐요.":" caught you, I see. With that sort, step back once, then strike.","한테 당했다니, 다음엔 제가 그놈 버릇 이야기라도 들려줄게요.":" got the better of you? Next time, I'll tell you a thing or two about its habits.","할머니가 실 한 가닥을 손목에 묶어 준다 · 강화 고르기":"Granny ties a single thread around your wrist · Choose a blessing","함께 가는 정보: 게임 버전":"Info sent along: game version","함께하기로 가기":"Go to Co-op","함정·지형":"Traps · Terrain","해금!":"Unlocked!","해랑 수군장님, 바닷바람 냄새가 나네요. 미궁에도 바다가 있나요?":"Captain Haerang, you smell of the sea breeze. Is there a sea in the labyrinth too?","해모수님이 오시면 주막이 대낮처럼 밝아져요. 기름값이 굳어서 좋네.":"When Lord Haemosu visits, the Tavern grows bright as noon. Saves me a fine bit on lamp oil.","해와 달이 된 오누이":"The Siblings Who Became Sun and Moon","해태가 고개를 끄덕인다 · 엽전 +":"The haetae nods · Coins +","해태가 눈치채지 못했다 · 엽전 +{0}":"The haetae didn't notice · Coins +{0}","해태의 눈이 번쩍인다! 엽전 절반을 빼앗겼다":"The haetae's eyes flash! Half your coins are taken","허수아비로 기술을 시험해 보세요 · 양옆 방에 품속 물건 체험 · 기록·보상 없음":"Test your skills on the scarecrows · Try pocket items in the side rooms · No records or rewards","혀 낚아채기: 일직선으로 끌어당겨요. 정면에 서지 마세요.":"Tongue Snatch: drags you in along a straight line. Don't stand in front.","혀를 길게 뻗음":"Lashes out its long tongue","협동: 두 사람이 같은 방에서 함께 싸워요. 둘이면 요괴가 조금 더 많고 튼튼해져요. 한 명이 쓰러지면 다음 관문에서 체력 {0}%로 일어나요.":"Co-op: two players fight side by side in the same room. With two, yokai are a bit more numerous and tougher. A fallen player rises at the next gate with {0}% HP.","혼령 소용돌이: 돌며 퍼지는 탄막. 빈틈을 따라 바깥으로 도세요.":"Spirit Vortex: a spiraling barrage. Follow the gaps and circle outward.","혼불 ×":"Soulfire ×","혼불 두 배":"Double Soulfire","혼불 제단 '넷째 부적'은 비싸도 값을 해요. 강화를 넷 중에 고르면 판이 확 달라지거든요.":"The 'Fourth Talisman' at the Soulfire Altar is pricey but worth it. Picking from four blessings changes the whole run.","혼불 제단 ·":"Soulfire Altar ·","혼불 풍년":"Soulfire Harvest","혼자 먼저 출발":"Go Ahead Alone","홍살문":"Red Gate","홍살문 · {0}초 서 있기":"Red Gate · Stand {0}s","홍살문이 열렸어요. 다른 방을 둘러본 뒤 문 안에 {0}초 서 있으면 다음으로":"The Red Gate is open. Explore other rooms, then stand inside the gate for {0}s to move on","화련 아가씨, 날개 접고 들어와요. 지난번에 처마 끝이 그을렸어요.":"Lady Hwaryeon, fold your wings before you come in. Last time you scorched the eaves.","화면이 자주 끊겨서 화질을 '절전'으로 바꿨어요. 설정에서 바꿀 수 있어요":"Frequent stutter detected, so graphics were set to 'Power Saver'. You can change this in Settings","화질:":"Graphics:","확률":"Chance","확률로":"chance it's","확률로 바로 해금":"chance to unlock instantly","확인":"OK","확인되지 않은 결제라 지급하지 않았어요. 문의:":"This payment could not be verified, so nothing was granted. Contact:","환불·취소된 결제가 있어 그 결제로 받은 것을 거두었어요":"A payment was refunded or canceled, so the items from it have been removed","환불은 Google Play 주문 내역에서 신청하거나":"Request refunds from your Google Play order history, or","회복 약초 ({0}%)":"Healing Herb ({0}%)","회복·보호막":"Healing · Shield","회차":"Cycle","획득! (":"Obtained! (","획득:":"Obtained:","휠 클릭":"Wheel Click","휴대폰을 가로로 돌려 주세요":"Please turn your phone sideways","휴대폰이 뜨거워져서 잠시 화질을 보통으로 낮췄어요. 식으면 되돌려요":"Your phone is heating up, so graphics are set to Medium for now. They'll return once it cools","휴대폰이 많이 뜨거워져서 잠시 화질을 절전으로 낮췄어요. 식으면 되돌려요":"Your phone is very hot, so graphics are set to Power Saver for now. They'll return once it cools","휴대폰이 식어서 화질을 되돌렸어요":"Your phone has cooled, so graphics are restored","흑운 양반… 그 원혼 구슬, 주막 안에서는 좀 넣어 두면 안 될까요? 손님들이 자꾸 오싹하대요.":"Master Heugun… could you put that vengeful-spirit orb away while in the tavern? My guests keep getting the shivers.","희미한 등불 아래 할머니가 실을 감고 있다. \\\"먼 길 가는구나. 무엇이 필요하냐?\\\"":"Beneath a dim lantern, an old woman winds her thread. \\\"A long road lies ahead of you. What is it you need?\\\"","힘 올리기가 아리송해요":"Unsure how to grow stronger","🆕 새 버전 v":"🆕 New version v","🌅 스토리 완료!":"🌅 Story Complete!","🌙 괴담":"🌙 Tale","🌙 오늘의 괴담 점수":"🌙 Daily Tale Score","🌙 자정의 미궁":"🌙 Midnight Labyrinth","🎁 임무":"🎁 Missions","🎮 게임패드 연결됨 · A 공격 · B 구르기 · X/Y/RB/RT 기술 · LB 품속 물건":"🎮 Gamepad connected · A Attack · B Dodge Roll · X/Y/RB/RT Skills · LB Pocket Item","🎮 비밀 명령어! 토벌꾼의 축복 · 은전 +{0}":"🎮 Secret command! Bounty Hunter's Blessing · Jade +{0}","🎮 이미 받은 비밀 명령어예요":"🎮 Secret command already claimed","🎯 연습 끝":"🎯 Practice Over","🎯 연습장":"🎯 Training Ground","🎯 연습장 · 모든 영웅 체험":"🎯 Training Ground · Try All Heroes","🎯 임무 달성!":"🎯 Mission Complete!","🎯 체험해 보기 ▶":"🎯 Try It ▶","🎰 영웅 뽑기 ({0}회 은전":"🎰 Hero Summon ({0}× Jade","🏆 대전 승리!":"🏆 Duel Won!","🏮 비밀 쪽지":"🏮 Secret Note","🏮 비밀 쪽지 보상 · 은전 +{0}":"🏮 Secret Note reward · Jade +{0}","🏮 시즌 보상을 모두 받았어요":"🏮 All season rewards claimed","🏮 주막 창고에서 혼불":"🏮 Soulfire from the Tavern Storehouse","🏮 첫 원정 안내":"🏮 First Expedition Guide","🏮 토벌 시즌 경험 +":"🏮 Bounty Season XP +","🏮 토벌 완료 도장! 혼불 +{0}":"🏮 Bounty complete stamp! Soulfire +{0}","🏮 혼불 공양 · 은전 +{0}":"🏮 Soulfire Offering · Jade +{0}","🏷 칭호 뽑기":"🏷 Title Summon","🏺 보물 뽑기":"🏺 Relic Summon","🐉 우두머리 토벌전 ·":"🐉 Boss Hunt ·","🐉 우두머리 토벌전 · 영웅 선택":"🐉 Boss Hunt · Choose Hero","🐉 우두머리 토벌전 완료!":"🐉 Boss Hunt Complete!","🐉 우두머리 토벌전 협동":"🐉 Co-op Boss Hunt","🐾 펫 뽑기":"🐾 Pet Summon","🐾 펫 획득!":"🐾 Pet Obtained!","👥 {0}인 협동 — 요괴 체력 +":"👥 {0}-player co-op — Yokai HP +","👻 괴이한 방":"👻 Strange Room","💥 강화 실패 (+":"💥 Blessing Failed (+","💨 완벽 회피":"💨 Perfect Dodge","💻 PC에서 앱처럼 실행하기":"💻 Run like an app on PC","💾 저장된 스토리가 있어요":"💾 You have a saved story","📅 출석":"📅 Check-in","📍 위치 지정 기술":"📍 Ground-Target Skill","📍 위치 지정:":"📍 Targeting:","📖 본편 · 요괴록 이야기 · 영웅 선택":"📖 Main Story · Tales of Yogoerok · Choose Hero","📖 새 요괴:":"📖 New Yokai:","📖 스토리 협동":"📖 Story Co-op","📖 요괴록 정식판 시작":"📖 Start Yogoerok Full Version","📜 {0}부 끝 · 다음 이야기: 고을":"📜 End of Part {0} · Next Tale: The Village","📜 기술":"📜 Skills","📜 기술 뽑기 (칸마다 따로)":"📜 Skill Summon (per slot)","📜 기술 뽑기:":"📜 Skill Summon:","📜 설화":"📜 Folktales","📜 오늘의 토벌령":"📜 Daily Bounty","📜 오늘의 토벌령 완수! 은전 +{0} ·":"📜 Daily Bounty complete! Jade +{0} ·","📜 이번 판 강화":"📜 Blessings This Run","📜 토벌령 달성:":"📜 Bounty Achieved:","📥 바로가기 만들기 파일 받기":"📥 Download shortcut maker","📴 인터넷 없음 · 연결되면 저장을 맞춰요":"📴 Offline · your save will sync later","📸 기록 카드를 저장했어요":"📸 Record card saved","🔊 소리":"🔊 Sound","🔒 매우 어려움: 어려움으로 {0}층 우두머리까지 토벌하면 열려요 (보상 ×{1})":"🔒 Very Hard: defeat bosses up to Floor {0} on Hard to unlock (rewards ×{1})","🔒 어려움: 보통 이상으로 무한의 방 {0}층 우두머리({1}회차)를 토벌하면 열려요 (보상 ×{2})":"🔒 Hard: defeat the Endless Rooms Floor {0} boss (cycle {1}) on Normal or higher to unlock (rewards ×{2})","🔒 잠금 중:":"🔒 Locked:","🔒 잠금 중이라 줍지 않아요 (":"🔒 Locked, so it won't be picked up (","🔒 품속 물건 잠금":"🔒 Lock Carried Item","🔓 무한의 방 '":"🔓 Endless Rooms '","🔓 새 영웅 해금:":"🔓 New Hero Unlocked:","🔓 새로 열렸어요:":"🔓 Newly Unlocked:","🔓 품속 물건 잠금 풀림":"🔓 Carried Item Unlocked","🔥 혼불 제단":"🔥 Soulfire Altar","🗺️ 큰 지도":"🗺️ Full Map","🛠 개발자 맵":"🛠 Developer Map","🛠 개발자 맵 · 영웅 선택":"🛠 Developer Map · Choose Hero","🛠 개발자 맵 끝":"🛠 Developer Map Ended","🪙 은전 +":"🪙 Jade +","🪙 은전 {0}개":"🪙 {0} Jade","🪙 은전 {0}개 묶음":"🪙 Bundle of {0} Jade","🪙 은전: 원정 성적 · 요괴·상자·우두머리 · 임무 · 출석 ·":"🪙 Jade: expedition results · yokai·chests·bosses · quests · check-in ·","🪞 거울 대결!":"🪞 Mirror Duel!","석빙고의 늙은 군관… 원래는 이 마을을 지키던 분이었대요. 다음은 장터 대장간이에요. 벌건 쇳불에 옷자락 조심해요.":"The old officer in the stone icehouse… they say he once guarded this village. Next is the Forge at the market. Mind your sleeves near the red-hot iron.","어서 와요, 사당 아이. 그믐밤에 혼자 등불 들고 나섰다더니 얼굴이 하얗네. 쓰러져도 괜찮아요. 요괴 넋은 혼불로 남으니, 사당 제단에 올리고 기운 추슬러 또 가 봐요.":"Come in, child of the shrine. I heard you set out alone with a lantern on a moonless night, and look how pale you are. It's all right if you fall. A yokai's spirit lingers as Soulfire, so offer it at the shrine altar, gather your strength, and go again.","일곱 장을 다 찾아 묶었다고요…? 세상에. 오늘 주막 따뜻한 밥은 내가 낼게요. 반디가 우는 건 처음 봤네.":"You found all seven pages and bound them together…? Goodness me. Your warm supper at the Tavern is on me tonight. I've never seen Bandi cry before.","…상엿집 아래로 내려간다고요? 거기선 누가 불러도 대답하지 마요. 산 사람이 저승의 부름에 답하면 돌아올 길을 잃는다잖아요.":"…You're going down beneath the bier house? Whoever calls to you there, don't answer. They say the living who answer the call of the underworld lose their way back.","{0}초 동안 반디 빛이 곁을 돌며 초당 {1}% 피해, 요괴를 느리게 함":"Firefly lights circle you for {0}s, dealing {1}% damage per second and slowing yokai","{0}초 동안 선 자리에 등불을 세워 초당 {1}% 피해, 요괴를 느리게 함 + 최대 체력 {2}% 보호막":"Plant a lantern where you stand for {0}s: {1}% damage per second, slows yokai + shield worth {2}% max HP","겨눈 곳 둘레에 등불 {0}개가 떨어져 각 {1}% 피해, 최대 체력 {2}% 보호막":"{0} lanterns fall around the target, {1}% damage each + shield worth {2}% max HP","다른 아이 고르기":"Choose the other child","다섯 매듭의 빛이 다섯 번 퍼져 각 {0}% 피해, 최대 체력 {1}% 보호막":"Light of the five knots bursts five times, {0}% damage each + shield worth {1}% max HP","뒤로 구르며 잠깐 무적, 앞으로 매듭 추를 던져 {0}% 피해 + 밀쳐냄":"Roll back, briefly invincible, and throw a knot weight forward for {0}% damage + knockback","뒷걸음 매듭":"Backstep Knot","등불 명인":"Lantern Master","등불 무사":"Lantern Warrior","등불 세우기":"Plant Lantern","등불 휘두르기":"Lantern Sweep","등불지기":"Lantern Keeper","매듭 명인":"Knot Master","매듭 추 {0}개를 부채꼴로 던져 각 {1}% 피해, 맞은 요괴는 느려짐":"Throw {0} knot weights in a fan, {1}% damage each, slowing yokai hit","매듭꾼":"Knot Thrower","매듭지기":"Knot Keeper","반디 부르기":"Call Fireflies","사당 문지기":"Shrine Gatekeeper","앞걸음 후리기":"Forward Swing","앞으로 내달리며 잠깐 무적, 지나간 적에게 {0}% 피해":"Dash forward, briefly invincible, dealing {0}% damage to enemies passed","오방 매듭 묶기":"Five-Color Bind","오방 매듭꾼":"Five-Color Knotter","온 마을의 등불":"Lanterns of the Village","요괴록지기":"Keeper of the Yogoerok","이름을 부르는 이":"Caller of Names","이름지기":"Name Keeper","장대를 한 바퀴 크게 휘둘러 {0}% 피해 + 밀쳐냄":"Swing the pole in a full circle for {0}% damage + knockback","큰 등불꾼":"Great Lanternist","큰 등불지기":"Great Lantern Keeper","지금 받는 힘":"Active bonuses","아직 끼운 것이 없어요. 아래에서 눌러 끼워 보세요.":"Nothing equipped yet. Tap an item below to equip it.","/{0} 우두머리":"/{0} bosses","잡은 요괴를 누르면 설화가 열려요 · {0}번 요령 · {1}번 토벌 완료 도장":"Tap a defeated yokai to read its tale · {0} wins: tips · {1} wins: completion stamp","여자아이는 아직 준비 중이에요":"The girl is not ready yet","왼쪽 아래 원을 끌어요":"Drag the circle at the lower left","누르고 있으면 가까운 요괴를 알아서 노려요":"Hold it down to auto-target the nearest yokai","기술 셋":"Three Skills","칼 버튼 둘레의 이름 붙은 버튼":"The named buttons around the sword button","구르는 동안 잠깐 무적":"Briefly invincible while rolling","주운 물건을 써요":"Use the item you picked up","설정 → 화면 버튼 설정에서 크기를 바꿔요":"Resize buttons in Settings → Button Layout","비기":"Ultimate","장마다 {0}관문 — {1}번째에 중간 우두머리, {2}번째에 장 우두머리. 우두머리를 쓰러뜨리면 홍살문 안에 {3}초 서서 다음으로.":"{0} gates per chapter: a mid-boss at gate {1} and the chapter boss at gate {2}. After a boss falls, stand inside the Red Gate for {3}s to move on.","{0}초":"{0}s","· {0}일 뒤 바뀜":"· changes in {0} days","우두머리 토벌전: 장 우두머리 {0}마리를 차례로. 우두머리를 쓰러뜨릴 때마다 강화 하나, 보부상에게 엽전으로 정비하고 홍살문에 서면 다음 우두머리가 나와요.":"Boss Hunt: face {0} chapter bosses in turn. Each kill grants one boon; spend yeopjeon at the peddler, then stand in the Red Gate to call the next boss.","삼품 이상이 안 나와도 {0}번째엔 꼭 · 지금 {1}/{2}":"Grade A or better guaranteed by pull {0} · now {1}/{2}","삼품 이상이 안 나와도 {0}번째엔 꼭 · 지금":"Grade A or better guaranteed by pull {0} · now","C급 영웅이 나오면":"When a Grade C hero appears,","B급 영웅이 나오면":"When a Grade B hero appears,","오품 영웅이 나오면":"When a Grade C hero appears,","사품 영웅이 나오면":"When a Grade B hero appears,","삼품 영웅이 나오면":"When a Grade A hero appears,","이품 영웅이 나오면":"When a Grade S hero appears,","일품 영웅이 나오면":"When a Grade SS hero appears,","얼":"Ice","표":"Mark","도감에 새 요괴 {0}마리":"{0} new Yokai in Bestiary","레벨 업! Lv.{0}":"Level Up! Lv.{0}","방 보상":"Room reward","보물 획득":"Relic found","🔮 보물 획득":"🔮 Relic found","펫 획득":"Pet joined","🐾 펫 획득":"🐾 Pet joined","칭호 획득":"Title earned","🏅 칭호 획득":"🏅 Title earned","연격 {0}! 엽전 +{1}":"Combo {0}! Coins +{1}","임무 달성":"Mission Complete","{0}초마다 불꽃을 쏘아 {1}% 피해":"Every {0}s, fires a flame for {1}% damage","불태움":"Burns","불길 자취 Lv.{0}: 돌진으로 스친 요괴를 한 번 더 벰 (돌진 피해의 {1}%). 멈춘 뒤 잠깐 다치지 않음 ×{2}":"Flame Trail Lv.{0}: Slashes yokai you dash past once more ({1}% of dash damage). Brief invulnerability after stopping ×{2}","창술가":"Spear Adept","방패창병":"Shield Spearman","용창사":"Dragon Lancer","철벽창장":"Ironwall Spear Captain","창신":"Spear God","수호대장":"Guardian Captain","용창선":"Dragon Lance Sage","철옹대장":"Iron Bastion General","창제":"Spear Emperor","만세수호장":"Eternal Guardian General","저격수":"Sharpshooter","화약장":"Powder Master","명포수":"Master Gunner","홍이포장":"Great Cannon Captain","총신":"God of the Matchlock","천둥포장":"Thunder Cannon Captain","신포수":"Divine Gunner","천둥포대장":"Thunder Cannon General","포신":"God of Cannons","벽력신포장":"Lightning Cannon Lord","권사":"Fist Fighter","금강승":"Diamond Monk","권성":"Fist Saint","불괴금강":"Unbreakable Diamond","권신":"Fist God","금강불괴존":"Indestructible One","권선":"Fist Immortal","금강역사":"Diamond Guardian","무극권제":"Boundless Fist Emperor","금강불괴신":"Indestructible Diamond God","약초의원":"Herb Healer","독초꾼":"Poison Gatherer","명의":"Renowned Physician","독술사":"Poison Adept","신의":"Divine Physician","백초선":"Sage of a Hundred Herbs","어의":"Royal Physician","백독술사":"Master of a Hundred Poisons","의성":"Saint of Medicine","백초신선":"Immortal of a Hundred Herbs","화부도사":"Fire Talisman Taoist","결계도사":"Ward Taoist","진인":"True Adept","결계진인":"True Ward Adept","천사":"Celestial Master","대결계사":"Grand Warder","태을진인":"Taeeul True Adept","천라결계사":"Heavenly Net Warder","옥황진인":"Jade Heaven Adept","만겁결계주":"Lord of Eternal Wards","치유무녀":"Healing Shaman","대만신":"Great Mansin","생명무녀":"Life Shaman","신모":"Divine Mother","천신무녀":"Heaven Spirit Shaman","천무녀":"Heavenly Shaman","생명신모":"Divine Mother of Life","천신모":"Heavenly Divine Mother","낭도":"Nangdo","풍류도":"Pungnyudo","국선":"Gukseon","풍월주":"Pungwolju","호국화랑":"Guardian Hwarang","호국풍월주":"Guardian Pungwolju","국선대사":"Grand Gukseon","화랑대왕":"Hwarang King","호국대국선":"Grand Guardian Gukseon","수군검사":"Navy Swordsman","방패수군":"Navy Shieldman","수군장군":"Navy General","철갑수군":"Ironclad Marine","해신장":"Sea God General","거북선대장":"Turtle Ship Captain","해룡장":"Sea Dragon General","거북선 제독":"Turtle Ship Admiral","사해용왕장":"Dragon King General of the Four Seas","삼도수군통제사":"Supreme Naval Commander","선물":"Gift","쿠폰 선물":"Coupon Gift","쿠폰":"Coupon","오늘까지":"Last day","없는 쿠폰이에요":"This coupon doesn't exist","이미 받은 쿠폰이에요":"You already claimed this coupon","사용 기간이 아닌 쿠폰이에요":"This coupon isn't valid right now","쿠폰 번호를 다시 확인해 주세요":"Please check the coupon code","잠시 뒤 다시 입력해 주세요":"Please try again in a little while","범위 +{0}%":"Area +{0}%","방마다 보호막 {0}%":"Shield {0}% each room","{0}일 남음":"{0} days left","이번 주 기세":"This week's curse","보상 {0}배":"Rewards ×{0}","다음 {0}방 동안":"for the next {0} rooms","조합 완성":"Synergy complete","잠금 중":"Locked","{0}분 동안 혼불 ×{1}":"Soulfire ×{1} for {0} min","우두머리 {0}마리를 차례로":"{0} Bosses in a row","사이마다 보부상과 다음 우두머리 홍살문":"a Peddler and the next Boss gate in between","{0}초 안에 모두 정리하면 보물 상자 + 강화 하나":"Clear all within {0}s for a treasure chest + 1 Blessing","최고 기록! {0}초 (전 {1}초)":"New best! {0}s (was {1}s)","일행을 기다려요 ({0}/{1})":"Waiting for your party ({0}/{1})","준비":"Ready","{0}회차 {1}층 도착!":"Loop {0} · Floor {1} reached!","{0}층 도착!":"Floor {0} reached!","{0}층 {1}관문":"Floor {0} Gate {1}","봉인 {0}/{1}":"Seal {0}/{1}","요괴록에 붉은 도장이 찍혔다":"Stamped in red in the Yogoerok","도감 피해 +{0}% 열림":"Bestiary damage +{0}% unlocked","저장했어요":"Saved","이번 주 최고를 넘었어요":"You beat this week's best","판세가 바뀌어요":"The tide turns","체력 조금 회복":"Restores a little HP","새 업데이트 v{0}가 나왔어요. 이번 판이 끝나면 업데이트해요":"Update v{0} is out. It will install after this run","v{0} 업데이트 완료. 새 내용은 처음 화면 '공지'에서 볼 수 있어요":"Updated to v{0}. See what's new in 'Notices' on the main screen","은전 +{0}":"Jade +{0}","판이 끝나도 남아요":"kept after the run","무한의 방 '어려움' 난이도가 열렸어요! (보상 {0}배)":"Endless Rooms 'Hard' unlocked! (Rewards ×{0})","무한의 방 '지옥' 난이도가 열렸어요! (보상 {0}배)":"Endless Rooms 'Hell' unlocked! (Rewards ×{0})","새 버전 v{0}: 이번 판이 끝나면 자동으로 바뀌어요":"New version v{0}: it will switch over after this run","새 영웅 해금":"New Hero unlocked","강화 실패 (+{0} 유지)":"Upgrade failed (stays at +{0})","임무 {0}개 보상":"{0} Mission rewards","토벌령 달성":"Hunt Order complete","오늘의 토벌령 완수! 은전 +{0}":"All of today's Hunt Orders done! Jade +{0}","{0}단계 보상":"Tier {0} reward","{0}일 만이네요, 토벌꾼 양반! 주막 선물":"It's been {0} days, hunter! A gift from the tavern","주막 창고에서 혼불 {0}을 받았어요":"Got {0} Soulfire from the Tavern Storehouse","주막 창고에서 혼불 {0}를 받았어요":"Got {0} Soulfire from the Tavern Storehouse","남자 아이는 아직 준비 중이에요":"The boy isn't ready yet","여자 아이는 아직 준비 중이에요":"The girl isn't ready yet","🔒 잠금 중":"🔒 Locked","🪙 은전 +{0}":"🪙 Jade +{0}","🆕 새 버전 v{0}: 이번 판이 끝나면 자동으로 바뀌어요":"🆕 New version v{0}: it will switch over after this run","🔓 새 영웅 해금":"🔓 New Hero unlocked","💥 강화 실패 (+{0} 유지)":"💥 Upgrade failed (stays at +{0})","🎁 임무 {0}개 보상":"🎁 {0} Mission rewards","📜 토벌령 달성":"📜 Hunt Order complete","📜 오늘의 토벌령 완수! 은전 +{0}":"📜 All of today's Hunt Orders done! Jade +{0}","🏮 {0}단계 보상":"🏮 Tier {0} reward","🏮 {0}일 만이네요, 토벌꾼 양반! 주막 선물":"🏮 It's been {0} days, hunter! A gift from the tavern","🏮 주막 창고에서 혼불 {0}을 받았어요":"🏮 Got {0} Soulfire from the Tavern Storehouse","🏮 주막 창고에서 혼불 {0}를 받았어요":"🏮 Got {0} Soulfire from the Tavern Storehouse","🔓 무한의 방 '어려움' 난이도가 열렸어요! (보상 {0}배)":"🔓 Endless Rooms 'Hard' unlocked! (Rewards ×{0})","🔓 무한의 방 '지옥' 난이도가 열렸어요! (보상 {0}배)":"🔓 Endless Rooms 'Hell' unlocked! (Rewards ×{0})","🌑 저주 받은 관문":"🌑 Cursed Gate","🌑 저주가 내렸어요":"🌑 A curse has fallen","🩸 저주 받은 관문":"🩸 Cursed Gate","🩸 저주가 내렸어요":"🩸 A curse has fallen","🥀 저주 받은 관문":"🥀 Cursed Gate","🥀 저주가 내렸어요":"🥀 A curse has fallen","💨 저주 받은 관문":"💨 Cursed Gate","💨 저주가 내렸어요":"💨 A curse has fallen","💀 저주 받은 관문":"💀 Cursed Gate","💀 저주가 내렸어요":"💀 A curse has fallen","🛡️ 저주 받은 관문":"🛡️ Cursed Gate","🛡️ 저주가 내렸어요":"🛡️ A curse has fallen","💥 저주 받은 관문":"💥 Cursed Gate","💥 저주가 내렸어요":"💥 A curse has fallen","🔒 저주 받은 관문":"🔒 Cursed Gate","🔒 저주가 내렸어요":"🔒 A curse has fallen","첫째 격파":"1st down","둘째 격파":"2nd down","셋째 격파":"3rd down","넷째 격파":"4th down","다섯째 격파":"5th down","여섯째 격파":"6th down","남은 우두머리 둘":"2 Bosses left","남은 우두머리 셋":"3 Bosses left","남은 우두머리 넷":"4 Bosses left","남은 우두머리 다섯":"5 Bosses left","남은 우두머리 여섯":"6 Bosses left","{0}분 동안 혼불":"for {0} min, Soulfire","{0}일 만이네요, 토벌꾼 양반! 주막 선물: 은전 {1} · 혼불 {2}":"It's been {0} days, hunter! A gift from the tavern: Jade {1} · Soulfire {2}","🏮 {0}일 만이네요, 토벌꾼 양반! 주막 선물: 은전 {1} · 혼불 {2}":"🏮 It's been {0} days, hunter! A gift from the tavern: Jade {1} · Soulfire {2}","봉인의 저주: 기술·품속 물건 대기 시간 +{0}%":"Curse of Sealing: Skill & Pocket Item cooldowns +{0}%","대신 경험치·엽전 {0}배":"but XP & Coins ×{0}","한 갈래를 골라요 (이번 원정 동안)":"Choose a path (for this run)","{0}차 전직":"Class Advance {0}","⚔️ {0}차 전직":"⚔️ Class Advance {0}","날선":"Keen","깊은":"Deep","극(極)":"Apex","체력 +{0}%":"HP +{0}%","해태가 고개를 끄덕인다":"The Haetae nods","시련의 방":"Trial Room","시련 {0}초":"Trial {0}s","스토리 {0}장 첫 도달":"Story Chapter {0} reached for the first time","엽전 {0}: 가진 강화 하나를 녹여 새 강화로 (한 번)":"{0} coins: melt one Blessing into a new one (once)","엽전 {0} — 떨어졌다 다시 다가가면 강화 하나 고르기 (한 번)":"{0} coins — step away and come back to choose a Blessing (once)","엽전 {0} → 강화 하나":"{0} coins → 1 Blessing","판에서 주운 은전":"Jade found this run","· 우두머리 {0}":"· Bosses {0}","난이도·축제 ×{0}":"Difficulty & Festival ×{0}","사당지기 숙련":"Shrine Keeper Mastery","↑ 올랐어요! 공격력·체력 +{0}%":"↑ Rank up! Attack & HP +{0}%","🏮 토벌 시즌 경험 +{0} ·":"🏮 Hunt Season XP +{0} ·","토벌 시즌 경험 +{0} ·":"Hunt Season XP +{0} ·","{0}단계 달성!":"Tier {0} reached!","보상을 받으세요":"Claim your reward","이번 판:":"This run:","균형":"Balance","누런 부적 {0}":"Yellow Talisman ×{0}","흰 부적 {0}":"White Talisman ×{0}","푸른 부적 {0}":"Blue Talisman ×{0}","검은 부적 {0}":"Black Talisman ×{0}","붉은 부적 {0}":"Red Talisman ×{0}","· 무한의 방 {0}":"· Endless Rooms {0}","가장 아팠던 것":"Hurt you most","무한의 방 {0}번째 방 첫 도달":"Endless Room {0} reached for the first time","남은 이야기 {0}편 · 장을 나아가면 열려요": "{0} left · Clear chapters to unlock","… 남은 이야기 {0}편 · 장을 나아가면 열려요": "… {0} left · Clear chapters to unlock","짧은 광고를 보면 체력 절반으로 이 자리에서 다시 일어나요.":"Watch a short ad to rise again right here with half HP.","(이번 판 {0}번 · 오늘 {1}번)":"({0} per run · {1} left today)","엽전 {0} · 사기":"Buy · {0} coins","네 기둥 표식을 동서남북 하나씩 밟아라":"Step on the four pillar marks: north, south, east, west","둘이서 일곱 장의 이야기를": "Seven Chapters, Together", "언젠가 찢긴 장이 다 모이면, 나도 등롱 들고 한 번 내려가 볼 거예요. 그 양반 마중하러.": "Someday, when every torn page is found, I'll take up a lantern and go down there myself. To meet my husband on the way home.", "{0}·{1}장": "Chapters {0}–{1}", "{0}·{1}장 중간 우두머리": "Chapter {0}–{1} Mid-Boss", "{0}·{1}장 우두머리": "Chapter {0}–{1} Boss", "요괴록 {0}·{1}장 도감 완성 ({2}종)": "Complete the Yogoerok Chapter {0}–{1} Bestiary ({2} types)", "{0}·{1}장 도감 {2}종 완성": "Chapter {0}–{1} bestiary: all {2} types", "{0}장 도감 {1}종 완성": "Chapter {0} bestiary: all {1} types", "[특수] 스토리 {0}장 최종 우두머리 처치": "[Special] Defeat the final boss of Story Chapter {0}","요괴록 도감 {0}종 채우기": "Record {0} yokai in the Yogoerok bestiary","· {0}/{1} · {2}번 토벌": "· {0}/{1} · defeated ×{2}", "· {0}번 토벌": "· defeated ×{0}", "{0}번 토벌": "defeated ×{0}", "도장까지 {0}번": "{0} more for the stamp", "{0}번 처치": "defeated ×{0}","가시 갑옷 + 돌 피부 → 받는 피해 -{0}%, 반사 +{1}%": "Thorn Armor + Stone Skin → Damage taken -{0}%, reflect +{1}%", "피의 맹세 + 가벼운 손 → 피해 흡수 +{0}%, 공격 속도 +{1}%": "Blood Oath + Nimble Hands → Lifesteal +{0}%, attack speed +{1}%", "부적 다발 + 산울림 → 기술 대기 -{0}%, 산울림 +{1}%": "Talisman Bundle + Mountain Echo → Skill cooldown -{0}%, Mountain Echo +{1}%","소리 설정":"Sound","의병": "Righteous Volunteer", "쟁기꾼": "Plowman", "의병장": "Volunteer Captain", "철농부": "Iron Farmer", "의병대장": "Volunteer Commander", "풍년신": "Harvest Spirit", "의병대원수": "Grand Marshal of Volunteers", "풍년대신": "Great Harvest Spirit", "홍의장군": "Red-Robed General", "농신": "God of Farming", "포교": "Constable", "순라군": "Night Patrolman", "포도부장": "Police Lieutenant", "종사관": "Chief Inspector", "포도대장": "Police Commissioner", "금부도사": "Royal Tribunal Officer", "포도대장군": "Grand Police Commissioner", "의금부 판사": "Royal Tribunal Judge", "좌포청 대장군": "General of the Left Police Bureau", "금부대신": "Royal Tribunal Minister", "도끼꾼": "Axeman", "산사람": "Mountain Man", "산적두목": "Bandit Chief", "산신 도끼": "Mountain God's Axe", "산신령": "Mountain Spirit", "금도끼 장사": "Golden Axe Strongman", "산군": "Lord of the Mountain", "금도끼 신선": "Golden Axe Immortal", "산신대왕": "Great Mountain King", "은도끼 산신": "Silver Axe Mountain God", "검무랑": "Sword Dancer", "부채무희": "Fan Dancer", "교방 명기": "Star of the Royal Academy", "칼춤 명인": "Blade Dance Expert", "논개": "Nongae", "검무 대가": "Grand Sword Dancer", "검무 명인": "Sword Dance Virtuoso", "칼춤 대가": "Blade Dance Grandmaster", "의기 논개": "Nongae the Righteous", "검무 성인": "Sword Dance Saint", "수의": "Royal Agent", "봉명사신": "Envoy by Royal Order", "어사또": "Lord Inspector", "직지사": "Special Inspector", "도어사": "Chief Royal Inspector", "영의정": "Chief State Councillor", "팔도어사": "Inspector of the Eight Provinces", "대제학": "Royal Grand Scholar", "암행대어사": "Grand Secret Inspector", "영의정 대감": "His Excellency the Chief Councillor", "고수": "Drummer", "광대": "Clown", "명창": "Master Singer", "소리 명인": "Pansori Expert", "국창": "Royal Singer", "가왕": "King of Song", "가객": "Song Poet", "판소리 명인": "Pansori Virtuoso", "가신": "God of Song", "만고가왕": "Eternal King of Song", "말갈 기병장": "Malgal Cavalry Captain", "철기 대장": "Iron Cavalry Commander", "고구려 대모달": "Goguryeo Daemodal", "막리지 장군": "Makriji General", "살수의 영웅": "Hero of the Salsu", "천하 명장": "Greatest General Under Heaven", "살수대첩 영웅": "Victor of the Battle of Salsu", "막리지 대장군": "Makriji Grand General", "고구려 군신": "Goguryeo God of War", "천하대원수": "Grand Marshal Under Heaven", "태양 사수": "Sun Archer", "오룡 기수": "Five-Dragon Rider", "천손": "Heaven's Descendant", "해의 사자": "Messenger of the Sun", "태양왕": "Sun King", "천손대왕": "Great King of Heaven's Line", "오룡천자": "Five-Dragon Son of Heaven", "천제 해모수": "Haemosu, Son of the Heavenly Emperor", "일월천왕": "Heavenly King of Sun and Moon", "허수아비": "Scarecrow", "짚단 무사": "Straw Warrior", "허수아비 대장": "Scarecrow Captain", "들판 수호자": "Field Guardian", "만년 허수아비": "Ageless Scarecrow", "허수아비 대원수": "Scarecrow Marshal", "들판 대수호자": "Great Field Guardian", "허수아비 왕": "Scarecrow King", "천년 허수아비": "Thousand-Year Scarecrow", "혼령술사": "Spirit Caller", "망령수호자": "Wraith Keeper", "사령군주": "Lord of the Dead", "혼의 방패": "Soul Shield", "명계왕": "Netherworld King", "불사군주": "Undying Lord", "명계군주": "Netherworld Lord", "불사대군": "Undying Prince", "저승왕": "King of the Underworld", "불멸군주": "Immortal Lord", "그림자 칼": "Shadow Blade", "은둔자": "Recluse", "야차": "Yaksha", "그림자 장막": "Shadow Veil", "무영살": "Shadowless Killer", "그림자 왕": "Shadow King", "무영야차": "Shadowless Yaksha", "그림자 군주": "Shadow Lord", "무형살신": "Formless Slayer", "어둠의 왕": "King of Darkness", "음양박사": "Yin-Yang Scholar", "식신술사": "Familiar Caller", "태극사": "Taegeuk Adept", "대식신사": "High Familiar Caller", "천문사": "Astronomer", "신령술사": "Divine Spirit Caller", "태극천사": "Taegeuk Celestial Master", "십이식신주": "Master of Twelve Familiars", "음양천존": "Yin-Yang Celestial Lord", "만신령주": "Lord of Ten Thousand Spirits", "영수사": "Spirit Beast Tamer", "계약자": "Pactbearer", "영수왕": "Spirit Beast King", "대계약자": "High Pactbearer", "사신수주": "Keeper of the Four Guardians", "천계약자": "Heavenly Pactbearer", "사신수왕": "King of the Four Guardians", "천상계약자": "Celestial Pactbearer", "사신천주": "Heavenly Lord of the Four Guardians", "만수계약주": "Pact Lord of All Beasts", "부월장": "Battle-Axe Captain", "철갑부장": "Ironclad Axe Captain", "광부장": "Raging Axe Captain", "불괴부장": "Unbreakable Axe Captain", "천부신장": "Heavenly Axe General", "철벽신장": "Iron Wall General", "광천신장": "Raging Sky General", "철갑천장": "Ironclad Heavenly General", "파천부신": "Sky-Splitting Axe God", "불괴천신": "Unbreakable Heavenly God", "월검": "Moon Blade", "월영무": "Moonshadow Dancer", "만월검": "Full Moon Blade", "월광무희": "Moonlight Dancer", "월신검": "Moon God's Blade", "천월무희": "Heavenly Moon Dancer", "월하검선": "Sword Immortal Beneath the Moon", "월광선녀": "Moonlight Fairy", "월신검제": "Moon God Sword Emperor", "항아": "Hanga, Moon Maiden", "뇌장": "Lightning Captain", "번개수호": "Lightning Guard", "천뢰장": "Skythunder Captain", "뇌전방패": "Lightning Shield", "뇌신장군": "Thunder God General", "천둥수호신": "Thunder Guardian", "뇌공": "Lord of Thunder", "뇌전수호신": "Lightning Guardian God", "뇌신": "Thunder God", "천둥천왕": "Heavenly King of Thunder", "차사": "Chasa", "명부지기": "Keeper of the Death Ledger", "대차사": "High Chasa", "명부판관": "Ledger Magistrate", "염라사자": "Yeomra's Messenger", "명부대왕": "Great King of the Ledger", "저승대사자": "Grand Underworld Messenger", "명부시왕": "One of the Ten Underworld Kings", "저승왕 차사": "Chasa of the Underworld King", "염라대왕": "Great King Yeomra", "야수": "Beast", "수호수인": "Guardian Beastman", "대야수": "Great Beast", "강철수인": "Steel Beastman", "수왕": "Beast King", "수호왕": "Guardian King", "야수왕": "King of Wild Beasts", "강철수왕": "Steel Beast King", "백수신": "God of a Hundred Beasts", "만수수호신": "Guardian God of All Beasts", "매잡이": "Falconer", "덫사냥꾼": "Trapper", "응사": "Master Falconer", "숲의 수호자": "Forest Guardian", "천응": "Heavenly Falcon", "사냥왕": "Hunting King", "해동청": "Haedongcheong Falcon", "숲의 왕": "King of the Forest", "천응신": "Heavenly Falcon God", "산군 사냥왕": "Hunting King of the Mountain", "백호검": "White Tiger Blade", "백호방패": "White Tiger Shield", "백호대장": "White Tiger Captain", "백호수호신": "White Tiger Guardian", "백호천신": "White Tiger Heavenly God", "서방수호신": "Guardian God of the West", "백호천장": "White Tiger Heavenly General", "서방천왕": "Heavenly King of the West", "백호대신": "Great White Tiger God", "서방대수호신": "Great Guardian God of the West", "불꽃무녀": "Flame Shaman", "주작사제": "Vermilion Bird Priestess", "불사무녀": "Undying Shaman", "주작천녀": "Vermilion Bird Celestial", "남방수호신": "Guardian God of the South", "주작선녀": "Vermilion Bird Fairy", "불사조무녀": "Phoenix Shaman", "주작천신": "Vermilion Bird Heavenly God", "남방대수호신": "Great Guardian God of the South", "· 나중에 설정에서 구글 계정에 연동할 수 있어요": "You can link a Google account later in Settings","문 안에 {0}초 서 있으면 {1}번째 우두머리가 나와요": "Stand in the gate for {0}s to call boss {1}", "자동 로그인": "Stay logged in", "이어서 내려가기": "Continue descending", "이번 주 최고 {0}번째": "This week's best: room {0}", "최고 {0}번째": "Best: room {0}", "끝없는 방 · {0}": "Endless rooms · {0}", "출발할 때마다": "Each time you set out,", "늑대인간(남)": "Werewolf (male)", "구미호(여)": "Gumiho (female)", "모습이 그때그때 정해져요. 늑대인간은 근접 발톱, 구미호는 여우 구슬(원거리)": "your form is chosen anew. The werewolf fights with claws up close; the gumiho casts fox orbs from afar", "숙련 {0}": "Mastery {0}", "다음 단계까지 약 {0}판": "About {0} runs to the next tier", "· 다음 단계까지 약 {0}판 ·": "· About {0} runs to the next tier ·", "다음 단계까지 약 {0}판 ·": "About {0} runs to the next tier ·", "출발 · 최고 {0}번째 방 넘기": "Set out · Beat room {0}", "금기 {0}": "Taboos {0}", "금기 {0}개": "{0} Taboos", "금기 {0}개 · 혼불 +{1}%": "{0} Taboos · Soulfire +{1}%", "{0}/{1}단계": "Tier {0}/{1}", "오늘 남은 구매: {0}개": "Left to buy today: {0}", "사기": "Buy", "이전 진행 되살리기 · {0}": "Restore earlier progress · {0}", "게스트 계정": "Guest account", "난이도": "Difficulty", "· 난이도": "· Difficulty", "(보상 ×{0})": "(Rewards ×{0})", "새 신청 {0}": "New requests {0}", "도깨비 저주 {0}": "Dokkaebi curse {0}", "({0}회차)": "(Cycle {0})", "{0}회차": "Cycle {0}", "기본 대기 {0}초 → {1}초": "Base cooldown {0}s → {1}s", "(기본 {0}초)": "(base {0}s)", "우두머리 처치": "Boss defeated", "점수": "Score", "이 영웅으로 원정 준비": "Prepare a run with this hero", "조각 {0} · 최대 강화": "Shards {0} · Max upgrade", "우두머리 {0}": "Bosses {0}", "무한의 방 {0}": "Endless Rooms {0}", "금기 {0}개 ×{1}": "{0} Taboos ×{1}", "넋 거두기 +{0}": "Soul gathering +{0}", "지금 할 수 있어요": "Available now", "혼불 공양": "Soulfire Offering", "제단을 모두 밝혔어요. 남는 혼불 {0}을 바치면 은전 {1}개": "The altar is fully lit. Offer {0} spare Soulfire for {1} jade", "공양하기 (🔥 {0} → 은전 {1})": "Offer (🔥 {0} → {1} jade)", "손이 데었지만 칼날이 시뻘겋게 빛난다": "Your hand is burned, but the blade glows red-hot", "{0}장에서만 벌써 {1}번째네요. 혼불 제단에 '등불 심지'를 올려 보고, 요괴 속성의 약점(위쪽 장 이름 옆에 적힌 것)에 맞는 영웅으로 가 봐요.": "That's {1} times now in Chapter {0} alone. Try raising 'Lantern Wick' at the Soulfire Altar, and bring a hero who suits the yokai's weakness (it's written beside the chapter name up top).", "한 판에 요괴 {0}마리라니! 주막 앞 혼불이 반딧불 떼처럼 날아다녀요.": "{0} yokai in a single run! The soulfire outside the tavern is swarming like fireflies.", "오늘은 요괴 {0}마리. 혼불 냄새가 아직 옷에 남아 있네요.": "{0} yokai today. The scent of soulfire still clings to your clothes.", "{0}마리라… 그 정도면 내일 아침 장터에서 이야기꽃이 피겠어요.": "{0} of them… That'll have the whole market talking tomorrow morning.", "{0}장에서 그리 오래 버티고도요… 오늘은 요괴들이 독하게 물고 늘어졌네요.": "And after holding out so long in Chapter {0}… The yokai were vicious today.", "우두머리 기운 {0}% 남음": "Boss had {0}% HP left", "우두머리까지 {0}관문": "{0} gates from the boss", "큰 공격 앞에는 바닥이 붉게 물들어요. 그때 구르기 버튼으로 빠져나와요": "The ground turns red before a big attack. Use the Dodge Roll button to escape", "큰 공격 앞에는 바닥이 붉게 물들어요. 그때 구르기로 빠져나와요": "The ground turns red before a big attack. Dodge roll out of it", "바닥이 붉게 물들면 곧 큰 일격이 떨어져요. 구르기 버튼으로 피해요": "When the ground turns red, a heavy blow is coming. Avoid it with the Dodge Roll button", "바닥이 붉게 물들면 곧 큰 일격이 떨어져요. 구르기로 피해요": "When the ground turns red, a heavy blow is coming. Dodge roll away", "오늘 최고": "Today's best", "점": "pts", "{0}일째 이어짐": "{0}-day streak", "어제 {0}점": "Yesterday: {0} pts", "{0}일째 이어가기": "keep a {0}-day streak going", "오늘 최고 {0}": "Today's best {0}", "오늘 첫 도전 보상: 은전 +{0} · 혼불 +{1} (내일 새 괴담이 열려요)": "First-try reward: jade +{0} · Soulfire +{1} (a new tale opens tomorrow)", "· {0}번이면 토벌 완료 도장": "· {0} wins earn the completion stamp", "{0}번이면 토벌 완료 도장": "{0} wins earn the completion stamp", "최고 기록": "Best record", "({0}/{1}: 세 번 잡으면 열려요)": "({0}/{1}: opens after three wins)", "다음까지 {0}": "{0} to next", "부활 {0}": "Revives {0}", "내 기록": "My record", "{0}분": "{0} min", "때": "When", "모드": "Mode", "시간": "Time", "우두머리 토벌전 {0}마리": "Boss Hunt: {0} bosses", "⚔️ 이 영웅은 충분히 강해요. 추천 난이도": "⚔️ This hero is strong enough. Suggested difficulty", "이 영웅은 충분히 강해요. 추천 난이도": "This hero is strong enough. Suggested difficulty", "(혼불·엽전 ×{0})": "(Soulfire & coins ×{0})", "{0}월 {1}일": "{0}/{1}", "재사용 대기 {0}초": "Cooldown {0}s", "앞 장의 우두머리를 쓰러뜨리면 열려요.": "Defeat the previous chapter's boss to unlock.", "무엇이 걸렸어요? ·": "What went wrong? ·", "무한 {0}": "Endless {0}", "우두머리 토벌전 {0} / {1}": "Boss Hunt {0} / {1}", "그림 받는 중 {0}%": "Downloading art {0}%", "받는 중 {0}% (전체 약 {1}MB) · 받는 동안에도 플레이할 수 있어요": "Downloading {0}% (about {1}MB in all) · You can play while it downloads", "카드": "card", "온라인 최신판 열기": "Open the latest online version", "파일 받기": "Download file", "({0}~{1} 키)": "(keys {0}–{1})", "지금 Lv.{0} → Lv.{1}": "Now Lv.{0} → Lv.{1}", "오늘 처음 거둬 +{0}": "first today +{0}","{0}종 · 1종당 {1}%": "{0} kinds · {1}% each", "— 영웅 뽑기로 조각 {0}개를 모으면 해금 (지금 {1}개) · 아주 낮은 확률로 바로 획득": "— unlocks with {0} shards from Hero Summon (you have {1}) · very small chance to get outright","오른쪽 큰 버튼을 누르고 있으면 가까운 요괴를 공격해요": "Hold the big button on the right to attack nearby yokai", "큰 버튼 둘레의 이름 붙은 버튼이 기술이에요. 하나 써 보세요": "The named buttons around the big button are your skills. Try one!", "큰 버튼 둘레의 이름 붙은 버튼": "The named buttons around the big button", "오른쪽 큰 버튼 (누르고 있으면 연속, 가까운 요괴 쪽으로)": "Big button on the right (hold to keep attacking, aims at the nearest yokai)", "{0}장을 마치면 열림":"Unlocks after Ch. {0}","홍살문 안에 1초 서 있으면 다음 관문으로":"Stand in the red gate for 1s to move on","모두 받기":"Claim All","불편한 점, 버그, 좋았던 점을":"Tell us about bugs, annoyances, and what you liked via","설정 → 의견 보내기":"Settings → Send Feedback","펫 얻기":"Getting pets","공지창":"Notice board","소원 우물":"Wishing well","처음이라면":"New here? Start with","쓰러져도":"Even if you fall,","구석구석 탐험":"Explore every corner","탐험하는 지도":"A map to explore","새 영웅 획득 연출":"New hero reveal","판 초반 끊김 크게 줄임":"Far less stutter early in a run","우두머리 등장":"Boss entrance","수묵 붓글씨 로고":"Ink-brush logo",", 같은 계열이면":", or the same element for",", 장 도감을 다 채우면 칭호와 은전을 받아요.":". Fill a chapter's bestiary for a title and jade.","! 잠깐 시간이 느려지고 {0}초 동안 공격력이 {1}% 올라요.":"! Time slows for a moment and your attack rises {1}% for {0}s.","로 이번 관문 지도를 크게 볼 수 있어요. 안 가 본 방과 홍살문 위치가 보여요.":" opens a large map of this gate, showing unexplored rooms and the red gate.","를 누르면 이번 관문 지도를 크게 볼 수 있어요. 안 가 본 방과 홍살문 위치가 보여요.":" to open a large map of this gate, showing unexplored rooms and the red gate.","(판이 끝난 결과 화면에도 있어요)로 보내 주세요. 하나하나 읽고 고쳐요.":"(also on the results screen). We read every message and act on it.",": 한 관문의 방을 모두 돌면 엽전과 혼불을 더 받아요.":": visit every room in a gate to earn extra coins and Soulfire.",": 큰 지도에는 가 본 방과 바로 옆 방만 보여요. 안내 화살표는 설정에서 켤 수 있고, 우두머리·출구가 바로 옆일 때만 길을 가리켜요.":": the large map shows only rooms you have visited and those next to you. Guide arrows can be turned on in Settings and point the way only when the boss or exit is next door.",": 열면 무엇을 얻었는지 바로 보여 줘요.":": opening one now shows right away what you got.","은 발밑 부적 결계로 바뀌었어요.":" is now a talisman ward at your feet.",": 낮은 등급은 쉬운 임무로, 높은 등급은 어려운 임무로 얻어요. 작은 지도를 누르면 큰 지도가 열려요.":": low grades come from easy missions, high grades from hard ones. Tap the mini-map to open the large map.",": 뽑기에서 새 영웅이 나오면 전체 화면으로 맞이해요. 조각도 금빛으로 반짝여요.":": a new hero from a summon is welcomed full screen, and shards glitter gold too.",": 업데이트와 소식을 여기서 바로 볼 수 있어요(메인 위 '공지').":": see updates and news right here ('Notices' at the top of the main screen).",": 그림을 미리 풀어 두어 최신 폰에서 첫 {0}초 끊김이 거의 사라졌어요.":": art is prepared in advance, so the first {0} seconds now run almost stutter-free on recent phones.",": 쉬는 방에 가끔 나타나요. 엽전으로 가진 강화 하나를 다른 강화로 다시 벼려요.":": sometimes appears in rest rooms. Spend coins to reforge one of your blessings into another.",": 약수를 마신 뒤 마른 우물에 엽전을 던지면 강화 하나를 골라요(가끔 나타나요).":": after drinking the spring water, toss a coin into the dry well to pick a blessing (appears now and then).",": 이름 아래에 그 요괴의 내력 한 줄이 나와요.":": a line of the yokai's lore appears under its name.",", 혼불 제단·주막 창고·설정·함께하기 화면 그림을 새로 다듬었어요.":", and refreshed art for the Soulfire Altar, Tavern Storehouse, Settings, and Play Together screens.","부터 시작해요. {0}장 우두머리를 쓰러뜨리면 무한의 방·대전·함께하기가 열려요.":". Defeat the Chapter {0} boss to unlock Endless Rooms, Duel, and Play Together.","은 남아요. 혼불 제단에 바치면 모든 영웅이 강해져요.":" stays with you. Offer it at the Soulfire Altar to make every hero stronger.","상대 강함:":"Opponent:","겨루기:":"Contest:","1대1 대전":"1v1 Duel","보상(엽전·경험·혼불) 쉬움 ×{0} · 보통 ×{1}":"Rewards (coins · EXP · Soulfire): Easy ×{0} · Normal ×{1}","보상(엽전·경험·혼불) 쉬움 ×{0} · 보통 ×{1} · 어려움 ×{2}":"Rewards (coins · EXP · Soulfire): Easy ×{0} · Normal ×{1} · Hard ×{2}","방장이 '함께 출발'을 누르면 시작돼요":"Starts when the host taps 'Start Together'","싸움은 계속돼요":"The fight goes on","우두머리 토벌전 완료!":"Boss Hunt Complete!","우두머리 토벌전 실패":"Boss Hunt Failed","출발 · 우두머리 {0}연속":"Start · {0} bosses in a row","출발 · 우두머리 {0}연속 · {1}번 토벌":"Start · {0} bosses in a row · cleared {1}×","쓰러짐 ·":"Down ·","나감 ·":"Left ·","반디: \"잘했어! 봉인이 법도야.\"":"Bandi: \"Well done! Sealing is the rule.\"","잘했어! 봉인이 법도야.":"Well done! Sealing is the rule.","경험치는 둘 다 받아요. 쓰러뜨린 사람이 더 많이 받아요. 엽전·은전은 주운 사람이 가져요. 상인은 방장만 이용해요.":"Both of you gain EXP. Whoever lands the kill gains more. Coins and Jade go to whoever picks them up. Only the host can use merchants.","기술 뽑기: {0}번 칸":"Skill Summon: Slot {0}","보물 뽑기":"Relic Summon","펫 뽑기":"Pet Summon","칭호 뽑기":"Title Summon","보유 +{0}":"Owned +{0}","숨은 보상":"Hidden reward","랜덤 획득 (요괴 {0}%·정예 {1}%·우두머리 {2}%)":"Random drop (yokai {0}%, elites {1}%, bosses {2}%)","월간 임무는 매달 새로 시작해요.":"Monthly quests reset every month.","스토리 {0}장":"Story Chapter {0}","도!":"Do!","개!":"Gae!","걸!":"Geol!","윷!":"Yut!","모!":"Mo!","도! 엽전 +{0}":"Do! Coins +{0}","개! 엽전 +{0}":"Gae! Coins +{0}","걸! 엽전 +{0}":"Geol! Coins +{0}","윷! 엽전 +{0}":"Yut! Coins +{0}","모! 엽전 +{0}":"Mo! Coins +{0}","상자에서 도깨비 웃음소리가 터진다":"Dokkaebi laughter bursts from the box","이겼다! 엽전 +{0}":"You won! Coins +{0}","토벌 {0}번":"Defeated {0} times","토벌 요령":"Hunting Tips","연습장 종료":"Training Over","🎉 오늘 최고 기록!":"🎉 Best score today!","오늘 최고 기록!":"Best score today!","{0}장 공기는 어땠어요? 다음엔 국밥 든든히 먹고 가요.":"How was the air in Chapter {0}? Next time, fill up on hot soup before you go.","{0}층 공기는 어땠어요? 다음엔 국밥 든든히 먹고 가요.":"How was the air on Floor {0}? Next time, fill up on hot soup before you go.","모!! 도깨비들이 비명을 지른다":"Mo!! The dokkaebi shriek in dismay","✨ 모든 기술이 '초월'로 바뀜 · 위력 +{0}%":"✨ All skills become 'Transcendent' · Power +{0}%","✨ 모든 기술이 '초월'로 바뀜 · 대기 -{0}% · 위력 +{1}%":"✨ All skills become 'Transcendent' · Cooldown -{0}% · Power +{1}%","모든 기술이 '초월'로 바뀜 · 위력 +{0}%":"All skills become Transcendent · Power +{0}%","모든 기술이 '초월'로 바뀜 · 대기 -{0}% · 위력 +{1}%":"All skills become Transcendent · Cooldown -{0}% · Power +{1}%","✨ 모든 스킬이 '초월'로 바뀜 · 위력 +{0}%":"✨ All skills become 'Transcendent' · Power +{0}%","✨ 모든 스킬이 '초월'로 바뀜 · 대기 -{0}% · 위력 +{1}%":"✨ All skills become 'Transcendent' · Cooldown -{0}% · Power +{1}%","모든 스킬이 '초월'로 바뀜 · 위력 +{0}%":"All skills become Transcendent · Power +{0}%","모든 스킬이 '초월'로 바뀜 · 대기 -{0}% · 위력 +{1}%":"All skills become Transcendent · Cooldown -{0}% · Power +{1}%","은전이 {0}% 더 자주 떨어짐":"Jade drops {0}% more often","엽전 +{0}%, 은전이 {1}% 더 자주 떨어짐":"Coins +{0}%, jade drops {1}% more often","{0}초마다 방망이로 내리쳐 폭발 ({1}%), 은전이 {2}% 더 자주 떨어짐":"Slams its club every {0}s for an explosion ({1}%), jade drops {2}% more often","최대 체력 +{0}%. {1}초마다 체력 {2}% 회복 + 보호막 {3}%":"Max HP +{0}%. Every {1}s, restores {2}% HP + shield {3}%","치명타 +{0}%. {1}초마다 번개 사슬이 적 {2}명을 침 ({3}%)":"Crit +{0}%. Every {1}s, chain lightning strikes {2} enemies ({3}%)","길한 영웅 {0}%":"Lucky hero {0}%","그 밖 {0}%":"Others {0}%","피해 {0}배":"Damage ×{0}","강화 +{0} · 능력 {1}배":"Upgrade +{0} · stats ×{1}","새 업데이트 v{0}이 나왔어요. 이번 판이 끝나면 업데이트해요":"Update v{0} is out. It will install after this run"};

// 11-21 영어 번역층 (출시 전 해외판 준비). 코드 곳곳의 한국어를 다 고치지 않고, 화면에 나오는 글자를 그 자리에서 바꾼다.
// - 문서의 글(텍스트 노드·placeholder·title·aria-label)은 MutationObserver 로, 판 화면 글(canvas fillText)은 함수 감싸기로.
// - 사전 키는 '숫자를 {0},{1}… 로 바꾼 한국어' → 같은 꼴이면 숫자만 바꿔 끼움 ("체력 +12%" ↔ "체력 +{0}%").
// - 기본은 꺼짐(한국어). 설정의 언어에서 English 를 고르면 켜짐. I18N.collect 가 켜지면 사전에 없는 글을 모은다(번역 만들기용).
const I18N = (() => {
  const HAN = /[가-힣]/;
  let lang = "ko";
  try { lang = localStorage.getItem("ygr_lang") || "ko"; } catch (e) { }
  const D = (typeof I18N_EN !== "undefined" && I18N_EN) || {};
  const miss = new Set(), seen = new WeakSet(), cache = new Map();
  const norm = (s) => { const nums = []; const k = s.replace(/\d+(?:[.,]\d+)*/g, (m) => { nums.push(m); return "{" + (nums.length - 1) + "}"; }); return [k, nums]; };
  /* 이름·숫자가 끼는 글: 조각을 다시 번역해 하나라도 한글이면 쓰지 않음 */
  const SKP = { "날선": "Keen", "깊은": "Deep", "극(極)": "Apex", "각성": "Awakened", "초월": "Transcendent", "벼린": "Honed" };
  const RULES = [ [/^([^ ]+(?: [^ ]+)?) 해금!$/, (a) => a + " unlocked!"], [/^(.+) 조각 \+(\d+)(?: \((강화용|\d+\/\d+)\))?$/, (a, n, k) => a + " shards +" + n + (k ? " (" + k + ")" : "")], [/^(.+) → 엽전 (\d+)$/, (a, n) => a + " → " + n + " coins"], [/^([^·]*[가-힣][^·]*) Lv\.(\d+)$/, (a, n) => a + " Lv." + n], [/^강화 「(.+)」$/, (a) => "Blessing '" + a + "'"], [/^지난번 고른 길 · 「(.+)」$/, (a) => "Last time you chose: '" + a + "'"], [/^(.+) (\d+)단계: (.+)$/, (a, n, b) => a + " Lv." + n + ": " + b], [/^(.+)한테 당했어요\? 큰 놈들은 때리기 전에 바닥이 붉게 물들어요\. 그 순간 (.+) 굴러요\. 몸이 기억할 때까지\.$/, (a, k) => a + " got you? The big ones turn the ground red before they strike. Roll at that moment, until your body remembers."], [/^(.+) 고유$/, (a) => a + " only"], [/^(\D*[가-힣].*) (\d+\/\d+)$/, (a, b) => a + " " + b], [/^얻는 법: (.+)$/, (a) => "How to get: " + a], [/^수련 (\d+)$/, (n) => "Level Up! Lv." + n], [/^토벌꾼(\d+)$/, (n) => "Hunter" + n], /* 12-30 별명이 낀 알림: 셋째 칸 1 = 별명은 옮기지 않음 */ [/^(.{1,16}) 님과 친구가 됐어요$/, (n) => "You and " + n + " are now friends", 1], [/^(.{1,16}) 님이 친구 신청을 보냈어요 — 함께하기 › 친구 목록$/, (n) => n + " sent a friend request — Co-op › Friends", 1], [/^(.{1,16}) 님은 지금 접속해 있지 않아요$/, (n) => n + " isn't online right now", 1], [/^(.{1,16}) 님은 지금 다른 일을 하고 있어요$/, (n) => n + " is busy right now", 1], [/^(.{1,16}) 님의 친구 목록에 내가 없어요$/, (n) => "You're not on " + n + "'s friend list", 1], [/^(.{1,16}) 님을 불렀어요$/, (n) => "Invited " + n, 1], [/^(.{1,16}) 님 부르기$/, (n) => "Invite " + n, 1], [/^(\S{1,16}) 부르기$/, (n) => "Invite " + n, 1], [/^([가-힣]+) 연습장에서 손풀기$/, (a) => "Train as " + a],
    [/^(?:펫 획득!) (.+)$/, (a) => "Pet joined! " + a], [/^(.+) 획득!( \([A-Za-z0-9]+\))?$/, (a, k) => a + " acquired!" + (k || "")],
    [/^(.+)의 공격이 빨라집니다$/, (a) => a + " attacks faster"], [/^(.+)의 돌 껍질이 깨집니다$/, (a) => a + "'s stone shell breaks"],
    [/^(그림자|서리|불|독|저승|번개|빛|땅|바람|물|나무) 속성$/, (a) => a, 0, (x) => tr(x + " 기운")],
    [/^\[(조합|오방 부적)\] (.+?) → (.+)$/, (k, a, d) => "[" + k + "] " + a + " → " + d], [/^([^→[\]]+\+[^→]+?) → (.+)$/, (a, d) => a + " → " + d],
    [/^([가-힣][가-힣 ]*(?: \d+)?)\+([가-힣][가-힣 ]*(?: \d+)?)$/, (a, c) => a + " + " + c],
    [/^(.+?) Lv\.(\d+): (.+?)( ×\d+)?$/, (a, l, d, x) => a + " Lv." + l + ": " + d + (x || "")],
    [/^새 요괴: (.+)$/, (a) => "New yokai: " + a, 0, list], [/^소원: (.+)$/, (a) => "Wish: " + a], [/^🔓 새로 열렸어요: (.+)$/, (a) => "🔓 Unlocked: " + a, 0, (x) => x.split(", ").map((y) => tr(y.trim())).join(", ")], [/^조합 (?!완성)(.+)$/, (a) => "Synergy: " + a, 0, list], [/^📖 (새 요괴: .+?) ⚔️ (조합 .+)$/, (a, c) => "📖 " + a + " ⚔️ " + c], [/^이번 판: (.+)$/, (a) => "This run: " + a],
    [/^새 영웅 (.+?) \((.+?)\): (.+)$/, (a, j, r) => "New Hero " + a + " (" + j + "): " + r], [/^(.+) (\d+\/\d+)$/, (a, n) => a + " " + n],
    /* 12-30 이름이 끼는 글(쓰러진 까닭·주모 말·PC 배우기) */
    [/^(.+)의 독기·불길에 쓰러짐$/, (a) => "Felled by the poison or flames of " + a], [/^(.+)의 큰 일격에 쓰러짐$/, (a) => "Felled by a heavy blow from " + a], [/^(.+)에게 쓰러짐$/, (a) => "Felled by " + a],
    [/^성한 몸으로 단번에 꺾였다고요\? (.+), 그놈 한 방은 피하는 게 먼저예요\.$/, (a) => "Struck down in one blow from full health? With " + a + ", dodging that big hit comes first."],
    [/^(.+)도 거의 다 꺾였어요\. 붉은 바닥만 굴러 피하면 돼요\.$/, (a) => a + " was nearly finished too. Just roll out of the red ground."],
    [/^(.+) 기운이 아직 성했어요\. 혼불 제단에서 힘을 조금 올리고 다시 가요\.$/, (a) => a + " still had plenty of strength. Build yourself up at the Soulfire Altar and go again."],
    [/^(.+), 절반쯤은 꺾었네요\. 큰 공격 뒤 숨 고를 때 붙어서 때려요\.$/, (a) => "You got " + a + " about halfway down. Close in while it catches its breath after a big attack."],
    [/^센 기운이 감도는 (.+)한테 걸렸군요\. 그런 놈은 한 걸음 물러섰다 쳐요\.$/, (a) => "An elite " + a + " got you. Take a step back before you strike that kind."],
    [/^(.+)한테 당했다니, 다음엔 제가 그놈 버릇 이야기라도 들려줄게요\.$/, (a) => "Beaten by " + a + "? Next time I'll tell you about its habits."],
    [/^지금 (.+) → (.+)$/, (a, b) => "Now " + a + " → " + b], [/^마우스 왼쪽\(또는 (.+)\)으로 마우스 쪽을 공격해요$/, (a) => "Left-click (or " + a + ") to attack toward the cursor"],
    [/^기술: 마우스 오른쪽 · (.+) · (.+)\. 하나 써 보세요$/, (a, b) => "Skills: right-click · " + a + " · " + b + ". Try one"], [/^붉은 영역은 곧 공격이 떨어지는 자리\. (.+)로 굴러 피해요$/, (a) => "Red areas are about to be hit. Press " + a + " to roll away"],
    [/^(?:🔒 )?잠금 중: 다른 품속 물건을 밟아도 바뀌지 않아요 \((.+) 키 또는 칸의 자물쇠로 풀기\)$/, (a) => "🔒 Locked: stepping on another pocket item won't swap it (unlock with " + a + " or the slot's padlock)"],
    [/^(?:🔓 )?(.+) 키 또는 칸의 자물쇠로 잠그면 다른 품속 물건을 밟아도 바뀌지 않아요$/, (a) => "🔓 Lock it with " + a + " or the slot's padlock so stepping on another pocket item won't swap it"],
    [/^"틀렸다!" 장승의 호통에 몸이 휘청인다 · 체력 -15% \(정답: (.+)\)$/, (a) => "\"Wrong!\" The jangseung's roar staggers you · HP -15% (answer: " + a + ")"],
    [/^뽑기 전용 (.+) 영웅$/, (a) => a + " hero, summon only"], [/^(\S+) 영웅 \((\d+)명\)$/, (a, n) => a + " heroes (" + n + ")"],
    [/^움직이는 방향으로 짧게 굴러 잠깐 무적 \((.+)\)$/, (a) => "Roll briefly in your moving direction, invincible for a moment (" + a + ")"],
    [/^([^가-힣A-Za-z0-9\s([·+\-{↑→'"「]+) (.+)$/, (e, a) => e + " " + a],
  ];
  function list(x) { return x.split("·").map((y) => tr(y.trim())).join(", "); }
  function rule(c, put) {
    const q = c.match(/^(날선|깊은|극\(極\)|각성|초월|벼린) (.+)$/); if (q) { const a = tr(q[2]); if (!HAN.test(a)) { put(SKP[q[1]] + " " + a); return true; } }
    for (const [re, mk, raw, f] of RULES) { const m = c.match(re); if (!m) continue; if (raw) { const nm = m[1]; put(mk(HAN.test(nm) && D[nm] ? D[nm] : nm)); return true; } const v = m.slice(1).map((x) => (x && HAN.test(x) ? (f || tr)(x) : x)); if (v.some((x) => x && HAN.test(x))) continue; put(mk(...v)); return true; }
    return false;
  }
  function tr(s) {
    if (!s || !HAN.test(s)) return s;
    const c = cache.get(s); if (c !== undefined) return c;
    const lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0], core = s.trim();
    const [k, nums] = norm(core); let out = s;
    const e = D[core] != null ? D[core] : D[k]; /* 12-27 숫자까지 똑같은 글이 사전에 있으면 그것 먼저(12월 → December) */
    if (e != null) out = lead + e.replace(/\{(\d+)\}/g, (m, i) => (nums[+i] != null ? nums[+i] : m)) + tail;
    else if (/^\[[^\]]+\] .+$/.test(core) && (() => { const m = core.match(/^\[([^\]]+)\] (.+)$/), a = tr(m[1]), b = tr(m[2]); if (HAN.test(a) || HAN.test(b)) return false; out = lead + "[" + a + "] " + b + tail; return true; })()) { }
    else if (/^주우면 들고 있던 「[^」]+」[은는] 바닥에 놓여요$/.test(core) && (() => { const b = tr(core.match(/「([^」]+)」/)[1]); if (HAN.test(b)) return false; out = lead + "Picking this up drops your " + b + tail; return true; })()) { }
    /* 12-27 이름이 끼는 알림: '강휘 강화 성공! +2'·'… 기운 · 불·땅에 약해요' */
    else if (/^(?:\S+ )?.+ 강화 (?:성공! \+\d+|실패 \(\+\d+ 유지\))$/.test(core) && (() => { const m = core.match(/^([^가-힣A-Za-z0-9]* ?)(.+) 강화 (성공! \+(\d+)|실패 \(\+(\d+) 유지\))$/); if (!m) return false; const a = tr(m[2]); if (HAN.test(a)) return false; out = lead + m[1] + a + (m[4] ? " upgraded! +" + m[4] : " upgrade failed (stays at +" + m[5] + ")") + tail; return true; })()) { }
    else if (/^이번 주 기세 · .+?\(.+\) · 보상 [\d.]+배$/.test(core) && (() => { const m = core.match(/^이번 주 기세 · (.+?)\((.+)\) · 보상 ([\d.]+)배$/), a = tr(m[1]), d = tr(m[2]); if (HAN.test(a) || HAN.test(d)) return false; out = lead + "This Week's Momentum · " + a + " (" + d + ") · Rewards ×" + m[3] + tail; return true; })()) { }
    else if (/^[가-힣]+(?:·[가-힣]+)*에 약해요$/.test(core) && (() => { const ts = core.slice(0, -5).replace(/에$/, "").split("·").map((x) => D[x.trim()]); if (ts.some((x) => x == null)) return false; out = lead + "Weak to " + ts.join(" · ") + tail; return true; })()) { }
    else if (core.includes(" · ") && (() => { const ts = core.split(" · ").map((x) => { const kk = norm(x)[0], y = D[kk] != null ? D[kk] : D[kk + " ·"] != null ? D[kk + " ·"].replace(/\s*·\s*$/, "") : null; if (y != null) { const nn = norm(x)[1]; return y.replace(/\{(\d+)\}/g, (m, i) => (nn[+i] != null ? nn[+i] : m)); } const z = tr(x); return HAN.test(z) ? null : z; }); if (ts.some((t) => t === null)) return false; out = lead + ts.join(" · ") + tail; return true; })()) { } /* 12-23 Fable 재검수: '1 관문 · 그림자 기운 · 빛·번개에 약해요'·'소원: 강화 둘 · 피의 저주' 가 가운뎃점(·) 나누기에 걸려 한국어로 남음 → ' · ' 로만 먼저 나눠 조각을 통째로 */
    else if (/^강화 '[^']+': .+$/.test(core) && (() => { const m = core.match(/^강화 '([^']+)': (.+)$/), a = D[m[1]], d = tr(m[2]); if (a == null || HAN.test(d)) return false; out = lead + "Blessing '" + a + "': " + d + tail; return true; })()) { } /* 12-23 Fable 재검수: 강화 이름: 설명 글에서 설명 안 '(60%) ' 가 조각 나누기에 걸려 한국어로 남던 것 */
    else if (/^강화 '[^']+'·'[^']+'\. 대신 판 내내 .+ \(.+\)$/.test(core) && (() => { const m = core.match(/^강화 '([^']+)'·'([^']+)'\. 대신 판 내내 (.+?) \((.+)\)$/), a = D[m[1]], b2 = D[m[2]], c = D[m[3]], d = tr(m[4]); if (a == null || b2 == null || c == null || HAN.test(d)) return false; out = lead + "Blessings '" + a + "' · '" + b2 + "'. In return, a " + c + " lingers all run (" + d.charAt(0).toLowerCase() + d.slice(1) + ")" + tail; return true; })()) { } /* 12-23 위험한 거래 글(강화 둘 + 저주) 조합 376가지가 통째 사전에 없으면 한국어로 남던 것 → 조각 이름으로 맞춤 */
    else if (core.includes(" — ") && (() => { const ts = core.split(" — ").map((x) => { const y = tr1(x); if (y !== null) return y; const z = tr(x); return HAN.test(z) ? null : z; }); if (ts.some((t) => t === null)) return false; out = lead + ts.join(" — ") + tail; return true; })()) { }
    else { // 사전에 통째로 없으면 구분자( · , : , — , 쉼표, 가운뎃점)로 나눠 조각마다 번역해서 이어 붙임 (예: "강화 이름 Lv.2: 효과 ×3")
      const parts = core.split(/( · |: | — |, |·| \(|\) |\)$| ×)/); let all = parts.length > 1;
      const tp = parts.map((x) => { if (!HAN.test(x)) return x; const y = tr1(x); if (y === null) { all = false; return x; } return y; });
      if (all) out = lead + tp.join("") + tail; else if (rule(core, (x) => { out = lead + x + tail; })) { } /* 12-27 다른 방법이 모두 안 될 때만: 이름 끼는 글 */ else if (I18N.collect) miss.add(k);
    }
    if (cache.size > 20000) cache.clear(); cache.set(s, out); return out;
  }
  function tr1(x) { const lead = x.match(/^\s*/)[0], tail = x.match(/\s*$/)[0], c = x.trim(); let [k, nums] = norm(c); let e = D[k];
    if (e == null) { const q = c.match(/^강화 '([^']+)'$/); if (q && D[q[1]] != null) return lead + "Blessing '" + D[q[1]] + "'" + tail;
      const q2 = c.match(/^'([^']+)'$/); if (q2 && D[q2[1]] != null) return lead + "'" + D[q2[1]] + "'" + tail;
      const q4 = c.match(/^([A-Za-z0-9 ]+) 키$/); if (q4) return lead + q4[1] + " key" + tail;
      const q3 = c.match(/^대신 판 내내 (.+)$/); if (q3 && D[q3[1]] != null) return lead + "but " + D[q3[1]] + " lingers all run" + tail; }
    if (e == null) { const m = c.match(/^(.*?)\s*Lv\.(\d+)$/); if (m && D[norm(m[1])[0]] != null) return lead + D[norm(m[1])[0]] + " Lv." + m[2] + tail; return null; }
    return lead + e.replace(/\{(\d+)\}/g, (mm, i) => (nums[+i] != null ? nums[+i] : mm)) + tail; }
  const on = () => lang === "en" || I18N.collect;
  function node(n) {
    if (n.nodeType === 3) { if (HAN.test(n.nodeValue)) { const t = tr(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; } return; }
    if (n.nodeType !== 1 || n.tagName === "SCRIPT" || n.tagName === "STYLE") return;
    for (const a of ["placeholder", "title", "aria-label", "alt"]) { const v = n.getAttribute && n.getAttribute(a); if (v && HAN.test(v)) n.setAttribute(a, tr(v)); }
    if (n.tagName === "TEXTAREA" || n.tagName === "INPUT") return;
    for (let c = n.firstChild; c; c = c.nextSibling) node(c);
  }
  function start() {
    if (!on() || I18N._mo) return;
    document.documentElement.lang = lang === "en" ? "en" : "ko";
    node(document.body);
    I18N._mo = new MutationObserver((ms) => { for (const m of ms) { if (m.type === "characterData") node(m.target); else for (const a of m.addedNodes) node(a); } });
    I18N._mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    const P = CanvasRenderingContext2D.prototype;
    for (const f of ["fillText", "strokeText", "measureText"]) { const o = P[f]; P[f] = function (t, ...a) { return o.call(this, typeof t === "string" ? tr(t) : t, ...a); }; }
  }
  const I18N = { tr, start, get lang() { return lang; }, collect: false, miss,
    set(l) { lang = l; try { localStorage.setItem("ygr_lang", l); } catch (e) { } location.reload(); },
    dump() { return [...miss]; } };
  // 등급 이름 '영웅'은 캐릭터 '영웅'과 같은 글자라 사전으로는 구분이 안 됨 → 영어일 때 등급 이름만 직접 바꿈
  if (lang === "en") { const RN = { "일반": "Common", "희귀": "Rare", "영웅": "Epic", "전설": "Legendary", "보스 전용": "Boss" };
    for (const T of [typeof RARITY !== "undefined" && RARITY, typeof ACT_TIER !== "undefined" && ACT_TIER]) if (T) for (const k in T) if (T[k] && RN[T[k].name]) T[k].name = RN[T[k].name]; }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else setTimeout(start, 0);
  return I18N;
})();

// 11-21 공지창 (상업용 게임 방식: 접속하면 새 공지가 있을 때 자동으로 뜸 · 왼쪽 목록/오른쪽 내용 · '오늘 하루 보지 않기' · 메인 위 '공지' 버튼에 빨간 점)
// 새 공지는 맨 위에 추가하고 id 를 올린다. 영어는 en 에 직접 적는다(번역 사전을 거치지 않음).
const NOTICES = [
  { id: 3, type: "공지", date: "2026-11-21", img: "ui_mode_story",
    title: "요괴록 CBT(시험판)에 오신 것을 환영해요",
    body: ["요괴록을 먼저 해 봐 주셔서 고마워요. 지금은 정식 출시 전 시험판이에요.",
      "불편한 점, 버그, 좋았던 점을 <b>설정 → 의견 보내기</b>(판이 끝난 결과 화면에도 있어요)로 보내 주세요. 하나하나 읽고 고쳐요.",
      "시험판 기간에는 균형(난이도·보상)이 자주 바뀔 수 있어요.",
      "정식 출시 때 시험판 진행 기록을 어떻게 할지는 따로 공지로 알려 드려요.",
      "문의: wjdaudrn091600@gmail.com"],
    en: { title: "Welcome to the Yogoerok CBT (test build)",
      body: ["Thank you for playing Yogoerok early. This is a test build before the official launch.",
        "Please send anything that felt off, bugs, or things you enjoyed via <b>Settings → Send Feedback</b> (also on the results screen after a run). We read every one.",
        "Balance (difficulty and rewards) may change often during the test.",
        "How test progress will be handled at launch will be announced separately.",
        "Contact: wjdaudrn091600@gmail.com"] } },
  { id: 5, type: "업데이트", date: "2026-11-21", img: "ui_c_altar",
    title: "3.1 업데이트: 더 매끄럽게, 더 조선답게",
    body: ["<b>구석구석 탐험</b>: 한 관문의 방을 모두 돌면 엽전과 혼불을 더 받아요.",
      "<b>탐험하는 지도</b>: 큰 지도에는 가 본 방과 바로 옆 방만 보여요. 안내 화살표는 설정에서 켤 수 있고, 우두머리·출구가 바로 옆일 때만 길을 가리켜요.",
      "<b>보물상자</b>: 열면 무엇을 얻었는지 바로 보여 줘요. <b>보호막</b>은 발밑 부적 결계로 바뀌었어요.",
      "<b>펫 얻기</b>: 낮은 등급은 쉬운 임무로, 높은 등급은 어려운 임무로 얻어요. 작은 지도를 누르면 큰 지도가 열려요.",
      "<b>새 영웅 획득 연출</b>: 뽑기에서 새 영웅이 나오면 전체 화면으로 맞이해요. 조각도 금빛으로 반짝여요.",
      "<b>공지창</b>: 업데이트와 소식을 여기서 바로 볼 수 있어요(메인 위 '공지').","<b>판 초반 끊김 크게 줄임</b>: 그림을 미리 풀어 두어 최신 폰에서 첫 30초 끊김이 거의 사라졌어요.",
      "<b>떠돌이 대장간</b>: 쉬는 방에 가끔 나타나요. 엽전으로 가진 강화 하나를 다른 강화로 다시 벼려요.",
      "<b>소원 우물</b>: 약수를 마신 뒤 마른 우물에 엽전을 던지면 강화 하나를 골라요(가끔 나타나요).",
      "<b>우두머리 등장</b>: 이름 아래에 그 요괴의 내력 한 줄이 나와요.",
      "<b>수묵 붓글씨 로고</b>, 혼불 제단·주막 창고·설정·함께하기 화면 그림을 새로 다듬었어요.",
      "우두머리 토벌전는 스토리 2장 우두머리를 쓰러뜨리면 열려요.",
      "강화가 아주 많이 쌓이면 넘는 몫은 절반만 붙어요(한쪽으로 지나치게 강해지는 것 방지).",
      "English (beta) — 설정 → 언어에서 고를 수 있어요."],
    en: { title: "Update 3.1 — Smoother, and more Joseon",
      body: ["<b>Explore every corner</b> — visit every room in a stage for bonus coins and Soulfire.",
        "<b>Explore the map</b> — the big map now shows only rooms you have visited and the rooms right next to them. The guide arrow can be turned on in Settings and only points the way when the boss or exit is next door.",
        "<b>Treasure chests</b> now show what you got. <b>Shields</b> now appear as a talisman ward at your feet.",
        "<b>Pets</b> — lower-grade pets come from easier missions, higher-grade pets from harder ones. Tap the mini-map to open the big map.",
        "<b>New hero reveal</b> — when you summon a new hero, it gets a full-screen welcome. Shards sparkle in gold, too.",
        "<b>Notices</b> — check updates and news right here ('Notices' at the top of the main screen).","<b>Much less stutter at the start of a run</b> — images are now pre-decoded, so the first 30 seconds are smooth on modern phones.",
        "<b>Wandering Forge</b> — sometimes appears in rest rooms. Spend coins to reforge one of your blessings into another.",
        "<b>Wishing Well</b> — after drinking from the spring, toss coins into the dry well to pick a blessing (appears sometimes).",
        "<b>Boss entrances</b> — a line of each yokai's lore now appears under its name.",
        "New <b>ink-brush logo</b>, and refreshed art for the Soulfire Altar, Tavern Storehouse, Settings and Co-op screens.",
        "Boss Raid unlocks after defeating the Chapter 2 boss in Story.",
        "When blessings stack very high, the excess counts for half (prevents runaway builds).",
        "English (beta) — choose it in Settings → Language."] } },
  { id: 1, type: "안내", date: "2026-11-21", img: "ui_c_daily",
    title: "알아 두면 좋은 것",
    body: ["처음이라면 <b>스토리</b>부터 시작해요. 1장 우두머리를 쓰러뜨리면 무한의 방·대전·함께하기가 열려요.",
      "쓰러져도 <b>혼불</b>은 남아요. 혼불 제단에 바치면 모든 영웅이 강해져요.",
      "구르는 동안에는 공격을 맞지 않아요. 붉은 영역은 곧 공격이 떨어지는 자리예요.",
      "폰이 뜨겁거나 끊기면 설정 → 그래픽·성능에서 '절전 모드'나 '저사양 모드'를 켜 보세요."],
    en: { title: "Good to know",
      body: ["New here? Start with <b>Story</b>. Defeating the Chapter 1 boss unlocks Endless Rooms, Duel and Co-op.",
        "Even if you fall, your <b>Soulfire</b> remains. Offer it at the Soulfire Altar to strengthen every hero.",
        "You can't be hit while dodge-rolling. Red areas mark where attacks are about to land.",
        "If your phone gets hot or stutters, try 'Power Saving' or 'Low-spec Mode' in Settings → Graphics · Performance."] } },
];

;(window.__JV = window.__JV || {})["js/collect.js"] = "f3d943b5d2";
