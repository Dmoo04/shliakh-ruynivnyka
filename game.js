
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
  started: false
};

let state = { ...defaultState };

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
  } catch (error) {
    state = { ...defaultState };
  }
}

function save() {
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
  return classAttack() + equippedAttack() + state.level * 2;
}

function totalDefense() {
  return equippedDefense();
}

function msg(text) {
  $("message").textContent = text;
}

function renderInventory() {
  $("weaponName").textContent = state.weapon
    ? state.weapon.name
    : "Немає";

  $("armorName").textContent = state.armor
    ? state.armor.name
    : "Немає";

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
          <span class="rarity-text-${item.rarity}">
            ${rarityNames[item.rarity]}
          </span>
        </div>
        <div class="item-type">
          ${isWeapon ? "⚔️ Зброя" : "🛡️ Броня"}
        </div>
        <div class="item-bonus">${bonus}</div>
        <button class="secondary" data-equip="${item.id}">
          Одягнути
        </button>
      </div>
    `;
  }).join("");

  document.querySelectorAll("[data-equip]").forEach(button => {
    button.addEventListener("click", () => {
      equipItem(button.dataset.equip);
    });
  });
}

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

function render() {
  $("heroTitle").textContent = state.name;
  $("heroClass").textContent =
    classNames[state.klass] + " · Рівень " + state.level;

  $("level").textContent = state.level;
  $("hp").textContent = state.hp + " / 100";
  $("energy").textContent = state.energy + " / 100";
  $("xp").textContent = state.xp + " / 100 XP";
  $("gold").textContent = state.gold;
  $("potions").textContent = state.potions;

  $("hpbar").style.width = state.hp + "%";
  $("energybar").style.width = state.energy + "%";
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
    $("enemyName").textContent = enemy.boss
      ? "👑 " + enemy.name
      : enemy.name;

    $("enemyDescription").textContent = enemy.boss
      ? "БОС РЕГІОНУ — небезпечний противник!"
      : "Небезпечний противник. Будь обережний!";

    $("enemyHealthArea").classList.remove("hidden");

    if (state.enemyHp <= 0) {
      $("enemyHp").textContent = "0 / " + enemy.hp + " HP";
      $("enemybar").style.width = "0%";
    } else {
      $("enemyHp").textContent =
        state.enemyHp + " / " + enemy.hp + " HP";

      $("enemybar").style.width =
        (state.enemyHp / enemy.hp * 100) + "%";
    }

    $("enemyLevel").textContent =
      enemy.boss ? "👑 Бос регіону" : "Монстр регіону";
  }

  $("attack").disabled = !enemy || state.hp <= 0 || state.enemyHp <= 0;
  $("special").disabled = !enemy || state.hp <= 0 ||
    state.enemyHp <= 0 || state.energy < 20;
  $("potion").disabled = state.hp <= 0 ||
    state.potions <= 0 || state.hp >= 100;
  $("nextEnemy").disabled = !enemy || state.hp <= 0 ||
    state.enemyHp > 0;
  $("rest").disabled = state.hp >= 100 && state.energy >= 100;

  renderInventory();
  renderRegions();
  save();
}

function equipItem(id) {
  const index = state.inventory.findIndex(
    item => String(item.id) === String(id)
  );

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

function randomItem() {
  const chance = Math.random();

  let rarity;

  if (chance < 0.38) rarity = "common";
  else if (chance < 0.65) rarity = "uncommon";
  else if (chance < 0.83) rarity = "rare";
  else if (chance < 0.94) rarity = "epic";
  else if (chance < 0.99) rarity = "legendary";
  else rarity = "mythic";

  const options = itemTemplates.filter(
    item => item.rarity === rarity
  );

  const template = options[
    Math.floor(Math.random() * options.length)
  ];

  return {
    ...template,
    id: Date.now() + Math.floor(Math.random() * 100000)
  };
}

function enemyHit() {
  if (state.hp <= 0) return;

  const enemy = currentEnemy();
  if (!enemy) return;

  const damage = Math.max(1, enemy.damage - totalDefense());

  state.hp = Math.max(0, state.hp - damage);

  if (state.hp === 0) {
    msg("Ти програв бій! Повернися до міста та відпочинь.");
  } else {
    msg("Ворог завдав тобі " + damage + " шкоди!");
  }

  render();
}

function win() {
  const enemy = currentEnemy();

  state.enemyHp = 0;
  state.xp += enemy.xp;
  state.gold += enemy.gold;

  let message =
    "Перемога над " + enemy.name +
    "! +" + enemy.xp + " XP та +" + enemy.gold + " золота.";

  while (state.xp >= 100) {
    state.xp -= 100;
    state.level++;
    message += " Новий рівень: " + state.level + "!";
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

  let damage = totalAttack();

  if (isSpecial) {
    state.energy -= 20;
    damage = Math.floor(damage * (state.klass === "mage" ? 2.5 : 2));
  }

  state.enemyHp = Math.max(0, state.enemyHp - damage);

  if (state.enemyHp <= 0) {
    win();
  } else {
    msg(
      "Ти завдав " + damage + " шкоди. " +
      (isSpecial ? "Особлива навичка!" : "Удар!")
    );
    render();
    enemyHit();
  }
}

function usePotion() {
  if (state.potions <= 0 || state.hp >= 100 || state.hp <= 0) {
    msg("Зілля зараз не можна використати.");
    return;
  }

  state.potions--;
  state.hp = Math.min(100, state.hp + 30);

  msg("Зілля відновило 30 здоров'я!");
  render();

  if (currentEnemy() && state.enemyHp > 0) {
    enemyHit();
  }
}

function rest() {
  state.hp = 100;
  state.energy = 100;

  msg("Ти відпочив. Здоров'я та енергія повністю відновлені.");
  render();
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
  state.enemyHp = region.enemies.length
    ? region.enemies[0].hp
    : 0;

  msg(index === 0
    ? "Ти повернувся до Темного міста."
    : "Ти увійшов до регіону: " + region.name + "!");

  render();
}

function nextEnemy() {
  const region = currentRegion();

  if (!region.enemies.length || state.enemyHp > 0 || state.hp <= 0) {
    return;
  }

  state.enemyIndex =
    (state.enemyIndex + 1) % region.enemies.length;

  state.enemyHp = currentEnemy().hp;

  msg("На тебе чекає новий ворог: " + currentEnemy().name + "!");
  render();
}

function resetGame() {
  if (!confirm("Точно почати гру спочатку? Увесь прогрес буде втрачено.")) {
    return;
  }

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
