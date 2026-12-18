
const $ = id => document.getElementById(id);

const classNames = {
  warrior: "Воїн",
  mage: "Маг",
  assassin: "Вбивця"
};

const rarityNames = {
  common: "Звичайний",
  uncommon: "Незвичайний",
  rare: "Рідкісний",
  epic: "Епічний",
  legendary: "Легендарний",
  mythic: "Міфічний"
};

const statNames = {
  strength: "Сила",
  agility: "Спритність",
  intelligence: "Інтелект",
  vitality: "Витривалість"
};

const classStats = {
  warrior: { strength: 5, agility: 3, intelligence: 2, vitality: 5 },
  mage: { strength: 2, agility: 3, intelligence: 6, vitality: 4 },
  assassin: { strength: 3, agility: 6, intelligence: 3, vitality: 3 }
};

const classSkills = {
  warrior: [
    { id: "power_strike", name: "Нищівний удар", description: "Потужний фізичний удар.", level: 1, cost: 15, multiplier: 1.8 },
    { id: "shield_bash", name: "Удар щитом", description: "Сильна атака з підвищеною силою.", level: 3, cost: 22, multiplier: 2.2 },
    { id: "berserker", name: "Лють берсерка", description: "Надзвичайно потужний удар.", level: 5, cost: 30, multiplier: 3 }
  ],
  mage: [
    { id: "fireball", name: "Вогняна куля", description: "Магічна атака вогнем.", level: 1, cost: 15, multiplier: 2 },
    { id: "ice_spear", name: "Крижаний спис", description: "Потужна магічна атака.", level: 3, cost: 22, multiplier: 2.5 },
    { id: "arcane_explosion", name: "Арканний вибух", description: "Величезна магічна шкода.", level: 5, cost: 30, multiplier: 3.2 }
  ],
  assassin: [
    { id: "backstab", name: "Удар у спину", description: "Швидка атака з шансом критичного удару.", level: 1, cost: 15, multiplier: 2 },
    { id: "shadow_cut", name: "Тіньовий розріз", description: "Смертельний удар із тіні.", level: 3, cost: 22, multiplier: 2.5 },
    { id: "death_mark", name: "Мітка смерті", description: "Надзвичайно сильна атака.", level: 5, cost: 30, multiplier: 3.2 }
  ]
};

const regions = [
  {
    name: "Темне місто",
    level: 1,
    description: "Безпечне місце для відпочинку та підготовки.",
    enemies: []
  },
  {
    name: "Проклятий ліс",
    level: 1,
    description: "Ліс, де серед дерев ховаються темні створіння.",
    enemies: [
      { name: "Лісовий упир", hp: 60, damage: 7, xp: 35, gold: 15 },
      { name: "Темний вовк", hp: 85, damage: 10, xp: 45, gold: 22 },
      { name: "Король лісу", hp: 150, damage: 15, xp: 90, gold: 55, boss: true }
    ]
  },
  {
    name: "Забуті печери",
    level: 3,
    description: "Підземелля, повні небезпечних істот і скарбів.",
    enemies: [
      { name: "Печерний павук", hp: 120, damage: 13, xp: 60, gold: 30 },
      { name: "Кістяний демон", hp: 160, damage: 17, xp: 75, gold: 40 },
      { name: "Стародавній голем", hp: 260, damage: 24, xp: 140, gold: 90, boss: true }
    ]
  },
  {
    name: "Замок смерті",
    level: 5,
    description: "Колишня фортеця, де панує нежить.",
    enemies: [
      { name: "Темний лицар", hp: 230, damage: 22, xp: 90, gold: 55 },
      { name: "Некромант", hp: 280, damage: 25, xp: 110, gold: 70 },
      { name: "Володар смерті", hp: 420, damage: 34, xp: 200, gold: 150, boss: true }
    ]
  },
  {
    name: "Прокляті землі",
    level: 7,
    description: "Найнебезпечніший край відомого світу.",
    enemies: [
      { name: "Пекельний звір", hp: 380, damage: 30, xp: 140, gold: 90 },
      { name: "Демон руйнування", hp: 460, damage: 36, xp: 170, gold: 120 },
      { name: "Древній руйнівник", hp: 700, damage: 48, xp: 300, gold: 250, boss: true }
    ]
  }
];

const itemTemplates = [
  { name: "Іржавий меч", type: "weapon", attack: 3, rarity: "common" },
  { name: "Мисливський кинджал", type: "weapon", attack: 5, rarity: "uncommon" },
  { name: "Сталевий меч", type: "weapon", attack: 8, rarity: "rare" },
  { name: "Меч темряви", type: "weapon", attack: 13, rarity: "epic" },
  { name: "Клинок смерті", type: "weapon", attack: 20, rarity: "legendary" },
  { name: "Клинок руйнівника", type: "weapon", attack: 30, rarity: "mythic" },
  { name: "Стара шкіряна броня", type: "armor", defense: 2, rarity: "common" },
  { name: "Броня мисливця", type: "armor", defense: 4, rarity: "uncommon" },
  { name: "Сталева броня", type: "armor", defense: 7, rarity: "rare" },
  { name: "Обладунок темряви", type: "armor", defense: 12, rarity: "epic" },
  { name: "Лати володаря", type: "armor", defense: 18, rarity: "legendary" },
  { name: "Броня руйнівника", type: "armor", defense: 27, rarity: "mythic" }
];

/* СЮЖЕТНІ КВЕСТИ */

const questDefinitions = [
  {
    npc: "Старійшина Арден",
    title: "Сліди темряви",
    description: "Темний ліс заполонили лісові упирі. Знищ трьох, щоб захистити місто.",
    target: "Лісовий упир",
    required: 3,
    rewardXp: 60,
    rewardGold: 35,
    rewardPotions: 1,
    dialogue: "Мандрівнику, місту загрожує небезпека. Допоможи нам очистити ліс."
  },
  {
    npc: "Мисливець Варг",
    title: "Полювання на вовків",
    description: "Темні вовки стали надто сміливими. Переможи двох.",
    target: "Темний вовк",
    required: 2,
    rewardXp: 80,
    rewardGold: 50,
    rewardPotions: 1,
    dialogue: "Я давно полюю на цих створінь. Покажи, на що здатен!"
  },
  {
    npc: "Коваль Борен",
    title: "Король проклятого лісу",
    description: "У глибині лісу живе Король лісу. Переможи його та принеси місту спокій.",
    target: "Король лісу",
    required: 1,
    rewardXp: 150,
    rewardGold: 100,
    rewardPotions: 2,
    dialogue: "Лише перемога над Королем лісу доведе, що ти справжній герой."
  }
];

const defaultState = {
  name: "Мандрівник",
  klass: "warrior",
  level: 1,
  hp: 100,
  energy: 100,
  xp: 0,
  gold: 0,
  potions: 2,
  regionIndex: 0,
  enemyIndex: 0,
  enemyHp: 0,
  inventory: [],
  weapon: null,
  armor: null,
  started: false,
  stats: { strength: 5, agility: 3, intelligence: 2, vitality: 5 },
  statPoints: 0,
  skillPoints: 0,
  skills: {},
  quests: {
    stage: 0,
    accepted: false,
    progress: 0
  }
};

let state = { ...defaultState };

function maxHp() {
  return 100 + state.stats.vitality * 10 + (state.level - 1) * 5;
}

function maxEnergy() {
  return 100;
}

function normalizeProgression() {
  if (!classStats[state.klass]) state.klass = "warrior";

  if (!state.stats || typeof state.stats !== "object") {
    state.stats = { ...classStats[state.klass] };
  } else {
    state.stats = { ...classStats[state.klass], ...state.stats };
  }

  Object.keys(statNames).forEach(key => {
    const value = Number(state.stats[key]);
    state.stats[key] = Number.isFinite(value)
      ? Math.max(0, Math.floor(value))
      : classStats[state.klass][key];
  });

  state.statPoints = Math.max(0, Number(state.statPoints) || 0);
  state.skillPoints = Math.max(0, Number(state.skillPoints) || 0);

  if (!state.skills || typeof state.skills !== "object") {
    state.skills = {};
  }

  Object.keys(state.skills).forEach(id => {
    state.skills[id] = Math.max(0, Math.min(5, Math.floor(Number(state.skills[id]) || 0)));
  });

  unlockSkills();

  state.hp = Math.max(0, Math.min(maxHp(), Number(state.hp) || 0));
  state.energy = Math.max(0, Math.min(maxEnergy(), Number(state.energy) || 0));
}

function normalizeQuests() {
  if (!state.quests || typeof state.quests !== "object") {
    state.quests = { stage: 0, accepted: false, progress: 0 };
  }

  state.quests.stage = Math.max(
    0,
    Math.min(questDefinitions.length, Math.floor(Number(state.quests.stage) || 0))
  );

  state.quests.accepted = Boolean(state.quests.accepted);

  state.quests.progress = Math.max(
    0,
    Math.floor(Number(state.quests.progress) || 0)
  );

  if (state.quests.stage >= questDefinitions.length) {
    state.quests.accepted = false;
    state.quests.progress = 0;
  }
}

function unlockSkills() {
  const skills = classSkills[state.klass] || [];

  skills.forEach(skill => {
    if (state.level >= skill.level && !state.skills[skill.id]) {
      state.skills[skill.id] = 1;
    }
  });
}

function loadGame() {
  const saved = localStorage.getItem("shliakh-save");

  if (!saved) return;

  try {
    const data = JSON.parse(saved);
    state = { ...defaultState, ...data };

    if (!Array.isArray(state.inventory)) state.inventory = [];

    if (
      !Number.isInteger(state.regionIndex) ||
      state.regionIndex < 0 ||
      state.regionIndex >= regions.length
    ) {
      state.regionIndex = 0;
    }

    const enemies = regions[state.regionIndex].enemies;

    if (
      !Number.isInteger(state.enemyIndex) ||
      state.enemyIndex < 0 ||
      state.enemyIndex >= enemies.length
    ) {
      state.enemyIndex = 0;
    }

    if (state.started === undefined) {
      state.started = Boolean(data.name);
    }

    if (state.enemyHp < 0) state.enemyHp = 0;

    normalizeProgression();
    normalizeQuests();
  } catch (error) {
    state = {
      ...defaultState,
      stats: { ...defaultState.stats },
      skills: {},
      quests: { ...defaultState.quests }
    };
  }
}

function save() {
  normalizeQuests();
  localStorage.setItem("shliakh-save", JSON.stringify(state));
}

function currentRegion() {
  return regions[state.regionIndex];
}

function currentEnemy() {
  const region = currentRegion();
  return region.enemies[state.enemyIndex] || null;
}

function equippedAttack() {
  return state.weapon ? state.weapon.attack || 0 : 0;
}

function equippedDefense() {
  return state.armor ? state.armor.defense || 0 : 0;
}

function classAttack() {
  if (state.klass === "warrior") return 10;
  if (state.klass === "assassin") return 8;
  return 7;
}

function totalAttack() {
  let attack = classAttack() + state.level * 2 +
    equippedAttack() + state.stats.strength * 1.5;

  if (state.klass === "assassin") {
    attack += state.stats.agility * 0.5;
  }

  return Math.floor(attack);
}

function totalMagicAttack() {
  return Math.floor(
    classAttack() + state.level * 2 +
    equippedAttack() + state.stats.intelligence * 2
  );
}

function totalDefense() {
  return equippedDefense() + Math.floor(state.stats.vitality * 0.5);
}

function criticalChance() {
  return Math.min(50, 5 + state.stats.agility);
}

function dodgeChance() {
  return Math.min(35, 2 + state.stats.agility * 0.7);
}

function msg(text) {
  $("message").textContent = text;
}

/* ПАНЕЛЬ РОЗВИТКУ ПЕРСОНАЖА */

function createDevelopmentPanel() {
  if ($("characterDevelopment")) return;

  const panel = document.createElement("section");
  panel.id = "characterDevelopment";

  panel.innerHTML = `
    <div class="development-card">
      <h2>⚔️ Розвиток персонажа</h2>

      <div class="development-summary">
        <div><span>Очки характеристик</span><strong id="statPoints">0</strong></div>
        <div><span>Очки навичок</span><strong id="skillPoints">0</strong></div>
      </div>

      <h3>Характеристики</h3>
      <div id="statsList"></div>

      <h3>Бойові показники</h3>
      <div id="combatDetails"></div>

      <h3>Навички класу</h3>
      <div id="skillsList"></div>
    </div>
  `;

  $("heroTitle").insertAdjacentElement("afterend", panel);

  const style = document.createElement("style");
  style.textContent = `
    #characterDevelopment { margin:18px 0; }
    .development-card {
      background:rgba(20,18,30,.95);
      border:1px solid #55436e;
      border-radius:14px;
      padding:15px;
      color:#eee;
    }
    .development-card h2 { margin:0 0 14px; font-size:20px; }
    .development-card h3 { margin:18px 0 10px; color:#d7b5ff; font-size:16px; }
    .development-summary { display:flex; gap:10px; flex-wrap:wrap; }
    .development-summary div {
      flex:1; min-width:120px; background:#30263e;
      padding:10px; border-radius:9px;
    }
    .development-summary span { display:block; font-size:12px; color:#c1b6ce; }
    .development-summary strong { display:block; font-size:21px; margin-top:5px; }
    .stat-row {
      display:flex; justify-content:space-between; align-items:center;
      gap:8px; background:#292431; padding:9px; margin:6px 0; border-radius:8px;
    }
    .stat-row strong { color:#f1d29a; }
    .stat-actions { display:flex; align-items:center; gap:7px; }
    .stat-actions button,.skill-card button {
      background:#65438d; color:white; border:0;
      border-radius:7px; padding:8px 12px; font-weight:bold;
    }
    .stat-actions button:disabled,.skill-card button:disabled { opacity:.4; }
    .combat-detail {
      padding:7px 9px; background:#292431;
      border-radius:7px; margin:5px 0; color:#e4d9ed;
    }
    .skill-card {
      background:#292431; border:1px solid #51405f;
      border-radius:9px; padding:11px; margin:8px 0;
    }
    .skill-card.locked { opacity:.55; }
    .skill-card strong { color:#e6c6ff; }
    .skill-card p { font-size:13px; margin:7px 0; color:#c8c0d0; }
    .skill-card small { display:block; margin:5px 0 9px; color:#e4bd7d; }
    .skill-actions { display:flex; gap:8px; flex-wrap:wrap; }
    .skill-actions button { flex:1; }
  `;

  document.head.appendChild(style);

  panel.addEventListener("click", event => {
    const statButton = event.target.closest("[data-stat]");
    const upgradeButton = event.target.closest("[data-upgrade]");
    const skillButton = event.target.closest("[data-skill]");

    if (statButton) increaseStat(statButton.dataset.stat);
    if (upgradeButton) upgradeSkill(upgradeButton.dataset.upgrade);
    if (skillButton) useClassSkill(skillButton.dataset.skill);
  });
}

function renderDevelopmentPanel() {
  createDevelopmentPanel();

  $("statPoints").textContent = state.statPoints;
  $("skillPoints").textContent = state.skillPoints;

  $("statsList").innerHTML = Object.keys(statNames).map(key => `
    <div class="stat-row">
      <div>${statNames[key]} <strong>${state.stats[key]}</strong></div>
      <div class="stat-actions">
        <button data-stat="${key}" ${state.statPoints <= 0 ? "disabled" : ""}>+1</button>
      </div>
    </div>
  `).join("");

  $("combatDetails").innerHTML = `
    <div class="combat-detail">⚔️ Фізична атака: ${totalAttack()}</div>
    <div class="combat-detail">✨ Магічна атака: ${totalMagicAttack()}</div>
    <div class="combat-detail">🛡️ Захист: ${totalDefense()}</div>
    <div class="combat-detail">❤️ Максимальне здоров'я: ${maxHp()}</div>
    <div class="combat-detail">💥 Критичний шанс: ${criticalChance()}%</div>
    <div class="combat-detail">💨 Шанс ухилення: ${dodgeChance().toFixed(1)}%</div>
  `;

  $("skillsList").innerHTML = classSkills[state.klass].map(skill => {
    const unlocked = state.level >= skill.level;
    const rank = state.skills[skill.id] || 0;
    const canUpgrade = unlocked && rank < 5 && state.skillPoints > 0;
    const canUse = unlocked && state.hp > 0 &&
      state.enemyHp > 0 && currentEnemy() &&
      state.energy >= skill.cost;

    return `
      <div class="skill-card ${unlocked ? "" : "locked"}">
        <strong>${skill.name}</strong>
        <p>${skill.description}</p>
        <small>
          ${unlocked ? "Ранг: " + rank + "/5" : "Відкриється на " + skill.level + " рівні"}
          · Енергія: ${skill.cost}
        </small>
        <div class="skill-actions">
          <button data-skill="${skill.id}" ${canUse ? "" : "disabled"}>Використати</button>
          <button data-upgrade="${skill.id}" ${canUpgrade ? "" : "disabled"}>Покращити</button>
        </div>
      </div>
    `;
  }).join("");
}

function increaseStat(stat) {
  if (!Object.prototype.hasOwnProperty.call(statNames, stat)) return;

  if (state.statPoints <= 0) {
    msg("У тебе немає вільних очок характеристик!");
    return;
  }

  const oldMaxHp = maxHp();

  state.stats[stat]++;
  state.statPoints--;

  const newMaxHp = maxHp();

  if (stat === "vitality") {
    state.hp = Math.min(newMaxHp, state.hp + (newMaxHp - oldMaxHp));
  }

  msg("Характеристику «" + statNames[stat] + "» покращено!");
  render();
}

function upgradeSkill(id) {
  const skill = classSkills[state.klass].find(item => item.id === id);

  if (!skill || state.level < skill.level) return;

  const rank = state.skills[id] || 0;

  if (rank >= 5) {
    msg("Ця навичка вже має максимальний ранг!");
    return;
  }

  if (state.skillPoints <= 0) {
    msg("У тебе немає очок навичок!");
    return;
  }

  state.skills[id] = rank + 1;
  state.skillPoints--;

  msg("Навичку «" + skill.name + "» покращено до рангу " + state.skills[id] + "!");
  render();
}

function useClassSkill(id) {
  const skill = classSkills[state.klass].find(item => item.id === id);

  if (!skill || state.level < skill.level) return;

  const rank = state.skills[id] || 0;
  const enemy = currentEnemy();

  if (!enemy || state.hp <= 0 || state.enemyHp <= 0) return;

  if (state.energy < skill.cost) {
    msg("Недостатньо енергії для цієї навички!");
    return;
  }

  state.energy -= skill.cost;

  const baseAttack = state.klass === "mage"
    ? totalMagicAttack()
    : totalAttack();

  const multiplier = skill.multiplier + (rank - 1) * 0.25;
  let damage = Math.floor(baseAttack * multiplier);
  let extraMessage = "";

  if (state.klass === "assassin" && Math.random() < 0.35) {
    damage = Math.floor(damage * 1.5);
    extraMessage = " Критичний удар!";
  }

  if (state.klass === "warrior") {
    damage += state.stats.strength;
  }

  state.enemyHp = Math.max(0, state.enemyHp - damage);

  if (state.enemyHp <= 0) {
    win();
    return;
  }

  msg("Навичка «" + skill.name + "» завдала " + damage + " шкоди!" + extraMessage);
  render();
  enemyHit();
}

/* ІНВЕНТАР */

function renderInventory() {
  $("weaponName").textContent = state.weapon ? state.weapon.name : "Немає";
  $("armorName").textContent = state.armor ? state.armor.name : "Немає";

  if (state.inventory.length === 0) {
    $("inventory").innerHTML =
      '<p class="muted">Поки що інвентар порожній. Перемагай монстрів, щоб знаходити предмети!</p>';
    return;
  }

  $("inventory").innerHTML = state.inventory.map(item => {
    const isWeapon = item.type === "weapon";
    const bonus = isWeapon
      ? `⚔️ +${item.attack} до атаки`
      : `🛡️ +${item.defense} до захисту`;

    return `
      <div class="item rarity-${item.rarity}">
        <div class="item-top">
          <span class="item-name">${item.name}</span>
          <span class="rarity-text-${item.rarity}">${rarityNames[item.rarity]}</span>
        </div>
        <div class="item-type">${isWeapon ? "⚔️ Зброя" : "🛡️ Броня"}</div>
        <div class="item-bonus">${bonus}</div>
        <button class="secondary" data-equip="${item.id}">Одягнути</button>
      </div>
    `;
  }).join("");

  document.querySelectorAll("[data-equip]").forEach(button => {
    button.addEventListener("click", () => equipItem(button.dataset.equip));
  });
}

function equipItem(id) {
  const index = state.inventory.findIndex(item => String(item.id) === String(id));
  if (index === -1) return;

  const item = state.inventory.splice(index, 1)[0];

  if (item.type === "weapon") {
    if (state.weapon) state.inventory.push(state.weapon);
    state.weapon = item;
  } else if (item.type === "armor") {
    if (state.armor) state.inventory.push(state.armor);
    state.armor = item;
  }

  msg("Ти одягнув предмет: " + item.name + "!");
  render();
}

/* ПРЕДМЕТИ */

function randomItem() {
  const chance = Math.random();
  let rarity;

  if (chance < 0.38) rarity = "common";
  else if (chance < 0.65) rarity = "uncommon";
  else if (chance < 0.83) rarity = "rare";
  else if (chance < 0.94) rarity = "epic";
  else if (chance < 0.99) rarity = "legendary";
  else rarity = "mythic";

  const options = itemTemplates.filter(item => item.rarity === rarity);
  const template = options[Math.floor(Math.random() * options.length)];

  return {
    ...template,
    id: Date.now() + Math.floor(Math.random() * 100000)
  };
}

/* КВЕСТИ ТА NPC */

function createQuestPanel() {
  if ($("questPanel")) return;

  const panel = document.createElement("section");
  panel.id = "questPanel";

  panel.innerHTML = `
    <div class="quest-main">
      <h2>📜 Квести та завдання</h2>
      <p class="quest-intro">
        Досліджуй світ, допомагай мешканцям
        і відкривай історію Шляху Руйнівника.
      </p>
      <div id="questProgress"></div>
      <h3>👥 Мешканці Темного міста</h3>
      <div id="npcList"></div>
    </div>
  `;

  $("characterDevelopment").insertAdjacentElement("afterend", panel);

  const style = document.createElement("style");
  style.textContent = `
    #questPanel { margin:18px 0; color:#eee; }
    .quest-main {
      background:rgba(20,18,30,.96);
      border:1px solid #665080;
      border-radius:14px;
      padding:15px;
    }
    .quest-main h2 { margin:0 0 10px; color:#e5c7ff; font-size:20px; }
    .quest-main h3 { color:#d7b5ff; margin-top:20px; }
    .quest-intro { color:#c6bdce; font-size:13px; }
    .quest-card {
      background:#292431;
      border:1px solid #51405f;
      border-radius:10px;
      padding:12px;
      margin:10px 0;
    }
    .quest-card h4 { color:#f0d39e; margin:0 0 8px; }
    .quest-card p { color:#d0c8d8; font-size:13px; }
    .quest-card small { color:#d9b8ff; display:block; margin:8px 0; }
    .quest-card button {
      background:#65438d;
      color:white;
      border:0;
      border-radius:7px;
      padding:10px 14px;
      font-weight:bold;
      width:100%;
      margin-top:8px;
    }
    .quest-card button:disabled { opacity:.4; }
    .quest-card.completed { opacity:.6; border-color:#547b55; }
    .quest-card.locked { opacity:.45; }
    .quest-status { color:#e7c68c; font-size:12px; }
    .quest-bar {
      height:8px;
      background:#17141e;
      border-radius:8px;
      overflow:hidden;
      margin:8px 0;
    }
    .quest-bar div { height:100%; background:#a56cdb; }
    .quest-rewards { color:#a9d69a; font-size:12px; }
  `;

  document.head.appendChild(style);

  panel.addEventListener("click", event => {
    const button = event.target.closest("[data-quest-action]");
    if (!button || button.disabled) return;

    if (button.dataset.questAction === "accept") acceptQuest();
    if (button.dataset.questAction === "turnin") turnInQuest();
  });
}

function renderQuestPanel() {
  createQuestPanel();
  normalizeQuests();

  const questState = state.quests;
  const stage = questState.stage;

  if (stage >= questDefinitions.length) {
    $("questProgress").innerHTML = `
      <div class="quest-card completed">
        <h4>🏆 Сюжетний ланцюжок завершено!</h4>
        Ти допоміг мешканцям Темного міста
        та переміг Короля лісу.
        <p>Попереду ще багато пригод...</p>
      </div>
    `;
  } else {
    const quest = questDefinitions[stage];
    const percent = Math.min(100, questState.progress / quest.required * 100);

    $("questProgress").innerHTML = `
      <div class="quest-card">
        <h4>Поточний сюжетний етап</h4>
        <strong>${quest.title}</strong>
        <p>${quest.description}</p>
        ${
          questState.accepted
            ? `
              <div class="quest-status">
                Прогрес: ${questState.progress}/${quest.required}
              </div>
              <div class="quest-bar">
                <div style="width:${percent}%"></div>
              </div>
            `
            : `<div class="quest-status">Поговори з NPC, щоб отримати завдання.</div>`
        }
      </div>
    `;
  }

  $("npcList").innerHTML = questDefinitions.map((quest, index) => {
    const completed = index < stage;
    const locked = index > stage;
    const active = index === stage && stage < questDefinitions.length;

    let status = "";
    let button = "";

    if (completed) {
      status = "✅ Завдання виконано";
    } else if (locked) {
      status = "🔒 Ще не доступно";
    } else if (active && !questState.accepted) {
      status = "🟡 Нове завдання";
      button = `
        <button data-quest-action="accept"
          ${state.regionIndex !== 0 ? "disabled" : ""}>
          Поговорити та взяти завдання
        </button>
      `;
    } else if (active && questState.accepted) {
      if (questState.progress >= quest.required) {
        status = "🟢 Завдання виконано — можна здати";
        button = `
          <button data-quest-action="turnin"
            ${state.regionIndex !== 0 ? "disabled" : ""}>
            Отримати нагороду
          </button>
        `;
      } else {
        status = "⚔️ Завдання в процесі";
      }
    }

    return `
      <div class="quest-card ${completed ? "completed" : ""} ${locked ? "locked" : ""}">
        <h4>👤 ${quest.npc}</h4>
        <strong>${quest.title}</strong>
        <p>${quest.dialogue}</p>
        <div class="quest-status">${status}</div>
        ${
          active && questState.accepted
            ? `<small>Прогрес: ${questState.progress}/${quest.required}</small>`
            : ""
        }
        <div class="quest-rewards">
          Нагорода: ${quest.rewardXp} XP ·
          ${quest.rewardGold} золота ·
          ${quest.rewardPotions} зілля
        </div>
        ${button}
      </div>
    `;
  }).join("");

  if (state.regionIndex !== 0 && stage < questDefinitions.length) {
    $("questProgress").insertAdjacentHTML(
      "beforeend",
      `<p class="quest-status">Повернися до Темного міста, щоб спілкуватися з NPC.</p>`
    );
  }
}

function acceptQuest() {
  normalizeQuests();

  if (state.regionIndex !== 0) {
    msg("Щоб поговорити з NPC, повернися до Темного міста.");
    return;
  }

  if (state.quests.stage >= questDefinitions.length || state.quests.accepted) return;

  state.quests.accepted = true;
  state.quests.progress = 0;

  const quest = questDefinitions[state.quests.stage];
  msg("Ти прийняв завдання «" + quest.title + "» від " + quest.npc + "!");
  render();
}

function registerQuestKill(enemy) {
  normalizeQuests();

  if (!enemy || !state.quests.accepted) return;

  const quest = questDefinitions[state.quests.stage];
  if (!quest || enemy.name !== quest.target) return;
  if (state.quests.progress >= quest.required) return;

  state.quests.progress++;

  msg(
    "Прогрес квесту «" + quest.title + "»: " +
    state.quests.progress + "/" + quest.required + "!"
  );
}

function turnInQuest() {
  normalizeQuests();

  if (state.regionIndex !== 0) {
    msg("Повернися до Темного міста, щоб здати завдання.");
    return;
  }

  const quest = questDefinitions[state.quests.stage];

  if (
    !quest ||
    !state.quests.accepted ||
    state.quests.progress < quest.required
  ) {
    msg("Ти ще не виконав це завдання!");
    return;
  }

  state.xp += quest.rewardXp;
  state.gold += quest.rewardGold;
  state.potions += quest.rewardPotions;

  let message =
    "Завдання «" + quest.title + "» завершено! " +
    "Нагорода: +" + quest.rewardXp + " XP, +" +
    quest.rewardGold + " золота, +" +
    quest.rewardPotions + " зілля.";

  while (state.xp >= 100) {
    state.xp -= 100;
    message += levelUp();
  }

  state.quests.stage++;
  state.quests.accepted = false;
  state.quests.progress = 0;

  msg(message);
  render();
}

/* БОЙОВА СИСТЕМА */

function enemyHit() {
  if (state.hp <= 0) return;

  const enemy = currentEnemy();
  if (!enemy) return;

  if (Math.random() * 100 < dodgeChance()) {
    msg("Ти ухилився від атаки ворога!");
    render();
    return;
  }

  const damage = Math.max(1, enemy.damage - totalDefense());
  state.hp = Math.max(0, state.hp - damage);

  if (state.hp === 0) {
    msg("Ти програв бій! Повернися до міста та відпочинь.");
  } else {
    msg("Ворог завдав тобі " + damage + " шкоди!");
  }

  render();
}

function levelUp() {
  state.level++;
  state.statPoints += 3;
  state.skillPoints += 1;

  state.hp = Math.min(maxHp(), state.hp + 10);
  state.energy = Math.min(maxEnergy(), state.energy + 10);

  unlockSkills();

  return " Новий рівень: " + state.level +
    "! +3 очки характеристик, +1 очко навичок.";
}

function win() {
  const enemy = currentEnemy();
  if (!enemy) return;

  state.enemyHp = 0;

  /* Зарахування перемоги для активного квесту */
  registerQuestKill(enemy);

  state.xp += enemy.xp;
  state.gold += enemy.gold;

  let message =
    "Перемога над " + enemy.name +
    "! +" + enemy.xp + " XP та +" + enemy.gold + " золота.";

  while (state.xp >= 100) {
    state.xp -= 100;
    message += levelUp();
  }

  const dropChance = enemy.boss ? 1 : 0.65;

  if (Math.random() < dropChance) {
    const item = randomItem();
    state.inventory.push(item);

    message += " Знайдено предмет: " + item.name +
      " (" + rarityNames[item.rarity] + ")!";
  } else {
    message += " Цього разу предмет не випав.";
  }

  msg(message);
  render();
}

function playerAttack(isSpecial) {
  const enemy = currentEnemy();

  if (!enemy || state.hp <= 0 || state.enemyHp <= 0) return;

  if (isSpecial && state.energy < 20) {
    msg("Недостатньо енергії!");
    return;
  }

  let damage = state.klass === "mage" ? totalMagicAttack() : totalAttack();

  if (isSpecial) {
    state.energy -= 20;
    damage = Math.floor(damage * (state.klass === "mage" ? 2.5 : 2));
  }

  let criticalMessage = "";

  if (Math.random() * 100 < criticalChance()) {
    damage = Math.floor(damage * 1.5);
    criticalMessage = " Критичний удар!";
  }

  state.enemyHp = Math.max(0, state.enemyHp - damage);

  if (state.enemyHp <= 0) {
    win();
  } else {
    msg(
      "Ти завдав " + damage + " шкоди. " +
      (isSpecial ? "Особлива атака!" : "Удар!") +
      criticalMessage
    );

    render();
    enemyHit();
  }
}

function usePotion() {
  if (state.potions <= 0 || state.hp >= maxHp() || state.hp <= 0) {
    msg("Зілля зараз не можна використати.");
    return;
  }

  state.potions--;
  state.hp = Math.min(maxHp(), state.hp + 30);

  msg("Зілля відновило 30 здоров'я!");
  render();

  if (currentEnemy() && state.enemyHp > 0) enemyHit();
}

function rest() {
  state.hp = maxHp();
  state.energy = maxEnergy();

  msg("Ти відпочив. Здоров'я та енергія повністю відновлені.");
  render();
}

/* РЕГІОНИ */

function renderRegions() {
  document.querySelectorAll(".region").forEach(button => {
    const index = Number(button.dataset.region);
    const region = regions[index];
    const locked = state.level < region.level;

    button.classList.toggle("selected", index === state.regionIndex);
    button.disabled = locked;

    const originalNames = [
      "🏰 Темне місто",
      "🌲 Проклятий ліс",
      "🕳️ Забуті печери",
      "🏯 Замок смерті",
      "🔥 Прокляті землі"
    ];

    button.textContent = locked
      ? `${originalNames[index]} 🔒 Рівень ${region.level}`
      : originalNames[index];
  });
}

function enterRegion(index) {
  const region = regions[index];
  if (!region) return;

  if (state.level < region.level) {
    msg("Цей регіон відкривається з рівня " + region.level + ".");
    return;
  }

  state.regionIndex = index;
  state.enemyIndex = 0;
  state.enemyHp = region.enemies.length ? region.enemies[0].hp : 0;

  msg(index === 0
    ? "Ти повернувся до Темного міста."
    : "Ти увійшов до регіону: " + region.name + "!");

  render();
}

function nextEnemy() {
  const region = currentRegion();

  if (!region.enemies.length || state.enemyHp > 0 || state.hp <= 0) return;

  state.enemyIndex = (state.enemyIndex + 1) % region.enemies.length;
  state.enemyHp = currentEnemy().hp;

  msg("На тебе чекає новий ворог: " + currentEnemy().name + "!");
  render();
}

/* ІНТЕРФЕЙС */

function render() {
  $("heroTitle").textContent = state.name;
  $("heroClass").textContent = classNames[state.klass] + " · Рівень " + state.level;

  $("level").textContent = state.level;
  $("hp").textContent = state.hp + " / " + maxHp();
  $("energy").textContent = state.energy + " / " + maxEnergy();
  $("xp").textContent = state.xp + " / 100 XP";
  $("gold").textContent = state.gold;
  $("potions").textContent = state.potions;

  $("hpbar").style.width = Math.min(100, state.hp / maxHp() * 100) + "%";
  $("energybar").style.width = state.energy / maxEnergy() * 100 + "%";
  $("xpbar").style.width = state.xp + "%";

  $("attackStat").textContent = totalAttack();
  $("defenseStat").textContent = totalDefense();

  const region = currentRegion();
  const enemy = currentEnemy();

  $("regionInfo").textContent =
    region.description + " Відкривається з рівня " + region.level + ".";

  if (!enemy) {
    $("enemyName").textContent = "Темне місто";
    $("enemyDescription").textContent =
      "Тут ти можеш відпочити та підготуватися до битви.";
    $("enemyHealthArea").classList.add("hidden");
  } else {
    $("enemyName").textContent = enemy.boss ? "👑 " + enemy.name : enemy.name;
    $("enemyDescription").textContent = enemy.boss
      ? "БОС РЕГІОНУ — небезпечний противник!"
      : "Небезпечний противник. Будь обережний!";

    $("enemyHealthArea").classList.remove("hidden");

    if (state.enemyHp <= 0) {
      $("enemyHp").textContent = "0 / " + enemy.hp + " HP";
      $("enemybar").style.width = "0%";
    } else {
      $("enemyHp").textContent = state.enemyHp + " / " + enemy.hp + " HP";
      $("enemybar").style.width = (state.enemyHp / enemy.hp * 100) + "%";
    }

    $("enemyLevel").textContent = enemy.boss ? "👑 Бос регіону" : "Монстр регіону";
  }

  $("attack").disabled = !enemy || state.hp <= 0 || state.enemyHp <= 0;
  $("special").disabled = !enemy || state.hp <= 0 || state.enemyHp <= 0 || state.energy < 20;
  $("potion").disabled = state.hp <= 0 || state.potions <= 0 || state.hp >= maxHp();
  $("nextEnemy").disabled = !enemy || state.hp <= 0 || state.enemyHp > 0;
  $("rest").disabled = state.hp >= maxHp() && state.energy >= maxEnergy();

  renderInventory();
  renderRegions();
  renderDevelopmentPanel();
  renderQuestPanel();

  save();
}

/* ПОЧАТОК ГРИ */

function resetGame() {
  if (!confirm("Точно почати гру спочатку? Увесь прогрес буде втрачено.")) return;

  localStorage.removeItem("shliakh-save");
  location.reload();
}

document.querySelectorAll(".class").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".class").forEach(item => {
      item.classList.remove("selected");
    });

    button.classList.add("selected");
    state.klass = button.dataset.class;
  });
});

document.querySelectorAll(".region").forEach(button => {
  button.addEventListener("click", () => {
    enterRegion(Number(button.dataset.region));
  });
});

$("begin").addEventListener("click", () => {
  state.name = $("heroName").value.trim() || "Мандрівник";
  state.started = true;

  state.stats = { ...classStats[state.klass] };
  state.statPoints = 0;
  state.skillPoints = 0;
  state.skills = {};

  state.quests = {
    stage: 0,
    accepted: false,
    progress: 0
  };

  unlockSkills();

  state.hp = maxHp();
  state.energy = maxEnergy();

  $("create").classList.add("hidden");
  $("game").classList.remove("hidden");

  msg("Ти в Темному місті. Обери регіон і вирушай у пригоду!");
  render();
});

$("attack").addEventListener("click", () => playerAttack(false));
$("special").addEventListener("click", () => playerAttack(true));
$("potion").addEventListener("click", usePotion);
$("nextEnemy").addEventListener("click", nextEnemy);
$("rest").addEventListener("click", rest);
$("reset").addEventListener("click", resetGame);

/* ЗАПУСК */

loadGame();

if (state.started) {
  $("create").classList.add("hidden");
  $("game").classList.remove("hidden");

  if (currentEnemy() && state.enemyHp <= 0) {
    state.enemyHp = currentEnemy().hp;
  }

  render();
} else {
  $("create").classList.remove("hidden");
  $("game").classList.add("hidden");
}
