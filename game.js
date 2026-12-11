
const $ = id => document.getElementById(id);

const classNames = {
  warrior: "Воїн",
  mage: "Маг",
  assassin: "Вбивця"
};

const regions = [
  {
    name: "🏰 Темне місто",
    description: "Безпечна столиця. Тут можна відпочити та підготуватися до пригод.",
    level: 1,
    enemies: []
  },
  {
    name: "🌲 Проклятий ліс",
    description: "Темний ліс, у якому живуть прокляті створіння.",
    level: 1,
    enemies: [
      {name:"Лісовий упир",hp:60,damage:7,xp:35,gold:12,icon:"☠️",description:"Слабкий, але підступний ворог."},
      {name:"Темний вовк",hp:85,damage:10,xp:45,gold:18,icon:"🐺",description:"Швидкий хижак нічного лісу."},
      {name:"Королева павуків",hp:120,damage:13,xp:65,gold:30,icon:"🕷️",description:"Господарка павутинного лігва.",boss:true}
    ]
  },
  {
    name: "⛰️ Забуті печери",
    description: "Підземелля, де прокинулися стародавні чудовиська.",
    level: 3,
    enemies: [
      {name:"Печерний гоблін",hp:110,damage:13,xp:60,gold:25,icon:"👺",description:"Злий мешканець підземель."},
      {name:"Кам'яний голем",hp:160,damage:17,xp:85,gold:40,icon:"🗿",description:"Стародавній охоронець печер."},
      {name:"Дракон печер",hp:230,damage:23,xp:130,gold:70,icon:"🐉",description:"Жах підземного світу.",boss:true}
    ]
  },
  {
    name: "💀 Замок смерті",
    description: "Похмура фортеця, яку охороняють лицарі темряви.",
    level: 5,
    enemies: [
      {name:"Темний лицар",hp:190,damage:20,xp:100,gold:55,icon:"💀",description:"Воїн проклятого королівства."},
      {name:"Некромант",hp:230,damage:24,xp:130,gold:75,icon:"🧙",description:"Майстер забороненої магії."},
      {name:"Король смерті",hp:330,damage:30,xp:200,gold:120,icon:"👑",description:"Володар проклятого замку.",boss:true}
    ]
  },
  {
    name: "🔥 Прокляті землі",
    description: "Земля демонів. Тут мешкають найнебезпечніші вороги.",
    level: 8,
    enemies: [
      {name:"Вогняний демон",hp:300,damage:28,xp:180,gold:100,icon:"👹",description:"Створіння з полум'я."},
      {name:"Пекельний велетень",hp:400,damage:34,xp:230,gold:140,icon:"🔥",description:"Гігант, що руйнує все навколо."},
      {name:"Володар темряви",hp:550,damage:42,xp:350,gold:250,icon:"🐲",description:"Наймогутніший бос проклятих земель.",boss:true}
    ]
  }
];

let state = {
  name: "Мандрівник",
  klass: "warrior",
  level: 1,
  hp: 100,
  energy: 100,
  xp: 0,
  gold: 0,
  potions: 3,
  regionIndex: 1,
  enemyIndex: 0,
  enemy: 60
};

function currentRegion() {
  return regions[state.regionIndex];
}

function currentEnemy() {
  const list = currentRegion().enemies;
  if (!list.length) return null;
  return list[state.enemyIndex % list.length];
}

function save() {
  localStorage.setItem("shliakh-save", JSON.stringify(state));
}

function msg(text) {
  $("message").textContent = text;
}

function render() {
  const region = currentRegion();
  const enemy = currentEnemy();

  $("heroTitle").textContent = state.name;
  $("heroClass").textContent =
    classNames[state.klass] + " · Рівень " + state.level;
  $("level").textContent = state.level;

  $("hp").textContent = state.hp + " / 100";
  $("energy").textContent = state.energy + " / 100";
  $("xp").textContent = state.xp + " / 100 XP";

  $("hpbar").style.width = state.hp + "%";
  $("energybar").style.width = state.energy + "%";
  $("xpbar").style.width = state.xp + "%";

  $("gold").textContent = state.gold;
  $("potions").textContent = state.potions;

  $("worldName").textContent = region.name;
  $("worldDescription").textContent = region.description;

  document.querySelectorAll(".region").forEach(btn => {
    const index = Number(btn.dataset.region);
    const locked = state.level < regions[index].level;

    btn.classList.toggle("selected", index === state.regionIndex);
    btn.classList.toggle("locked", locked);

    const labels = [
      "🏰 Темне місто",
      "🌲 Проклятий ліс",
      "⛰️ Забуті печери",
      "💀 Замок смерті",
      "🔥 Прокляті землі"
    ];

    btn.textContent =
      (locked ? "🔒 " : "") +
      labels[index] +
      " · Рівень " + regions[index].level;
  });

  if (!enemy) {
    $("enemyLocation").textContent = "БЕЗПЕЧНА ЗОНА";
    $("monsterIcon").textContent = "🏰";
    $("enemyName").textContent = "Темне місто";
    $("enemyDescription").textContent = "Тут немає ворогів. Ти в безпеці.";
    $("enemyHp").textContent = "Безпечна зона";
    $("enemybar").style.width = "0%";
  } else {
    $("enemyLocation").textContent =
      (enemy.boss ? "БОС · " : "ВОРОГ · ") + region.name;
    $("monsterIcon").textContent = enemy.icon;
    $("enemyName").textContent = enemy.name;
    $("enemyDescription").textContent = enemy.description;
    $("enemyHp").textContent = state.enemy + " / " + enemy.hp + " HP";
    $("enemybar").style.width =
      (state.enemy / enemy.hp * 100) + "%";
  }

  const safe = !enemy;

  $("attack").disabled = safe || state.enemy <= 0 || state.hp <= 0;
  $("special").disabled = safe || state.enemy <= 0 || state.hp <= 0;
  $("potion").disabled =
    state.potions <= 0 || state.hp <= 0 || state.hp >= 100;
  $("nextEnemy").disabled = safe || state.enemy > 0;
  $("rest").disabled = state.hp >= 100 && state.energy >= 100;

  save();
}

function enemyHit() {
  const enemy = currentEnemy();
  if (!enemy || state.enemy <= 0 || state.hp <= 0) return;

  state.hp = Math.max(0, state.hp - enemy.damage);

  if (state.hp === 0) {
    msg("Ти програв бій. Відпочинь, щоб відновити сили.");
  } else {
    msg(enemy.name + " завдав тобі " + enemy.damage + " шкоди!");
  }

  render();
}

function win() {
  const enemy = currentEnemy();
  if (!enemy) return;

  state.xp += enemy.xp;
  state.gold += enemy.gold;
  state.enemy = 0;

  msg("Перемога! +" + enemy.xp + " XP та +" + enemy.gold + " золота.");

  while (state.xp >= 100) {
    state.xp -= 100;
    state.level++;
    state.hp = 100;
    state.energy = 100;
    msg("Новий рівень! Тепер ти рівня " + state.level + "!");
  }

  render();
}

function playerAttack(special) {
  const enemy = currentEnemy();

  if (!enemy || state.enemy <= 0 || state.hp <= 0) return;

  let damage;

  if (special) {
    if (state.energy < 20) {
      msg("Недостатньо енергії! Потрібно 20.");
      return;
    }

    state.energy -= 20;
    damage = state.klass === "mage" ? 32 :
             state.klass === "assassin" ? 30 : 28;
  } else {
    damage = state.klass === "warrior" ? 18 :
             state.klass === "assassin" ? 16 : 14;
  }

  state.enemy = Math.max(0, state.enemy - damage);

  if (state.enemy === 0) {
    win();
  } else {
    msg("Ти завдав " + damage + " шкоди!");
    render();
    enemyHit();
  }
}

function usePotion() {
  if (state.potions <= 0 || state.hp <= 0 || state.hp >= 100) return;

  state.potions--;
  state.hp = Math.min(100, state.hp + 30);

  msg("Зілля відновило 30 здоров'я!");
  render();

  if (state.enemy > 0) enemyHit();
}

function rest() {
  state.hp = 100;
  state.energy = 100;
  render();
  msg("Ти відпочив. Здоров'я та енергія відновлені!");
}

function enterRegion(index) {
  const region = regions[index];

  if (state.level < region.level) {
    msg("Ця локація відкриється з " + region.level + " рівня!");
    return;
  }

  state.regionIndex = index;
  state.enemyIndex = 0;
  state.enemy = region.enemies.length ? region.enemies[0].hp : 0;

  render();

  msg(region.enemies.length
    ? "Ти прибув до локації: " + region.name
    : "Ти прибув до безпечного Темного міста!");
}

function nextEnemy() {
  const region = currentRegion();

  if (!region.enemies.length) {
    msg("У безпечному місті немає ворогів.");
    return;
  }

  if (state.enemy > 0) {
    msg("Спочатку переможи поточного ворога!");
    return;
  }

  state.enemyIndex++;

  const enemy = currentEnemy();
  state.enemy = enemy.hp;

  render();
  msg("На тебе нападає: " + enemy.name + "!");
}

function resetGame() {
  if (!confirm("Точно створити нового героя? Старий прогрес буде втрачено.")) return;

  localStorage.removeItem("shliakh-save");
  location.reload();
}

document.querySelectorAll(".class").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".class").forEach(x =>
      x.classList.remove("selected")
    );

    btn.classList.add("selected");
    state.klass = btn.dataset.class;
  });
});

document.querySelectorAll(".region").forEach(btn => {
  btn.addEventListener("click", () => {
    enterRegion(Number(btn.dataset.region));
  });
});

$("begin").onclick = () => {
  state.name = $("heroName").value.trim() || "Мандрівник";

  $("create").classList.add("hidden");
  $("game").classList.remove("hidden");

  render();

  msg(currentEnemy()
    ? "Пригода почалася! На тебе чекає " + currentEnemy().name + "."
    : "Ти в безпечному Темному місті. Обери регіон для пригод!");
};

$("attack").onclick = () => playerAttack(false);
$("special").onclick = () => playerAttack(true);
$("potion").onclick = usePotion;
$("nextEnemy").onclick = nextEnemy;
$("rest").onclick = rest;
$("reset").onclick = resetGame;

const oldSave = localStorage.getItem("shliakh-save");

if (oldSave) {
  try {
    const saved = JSON.parse(oldSave);
    state = {...state, ...saved};
  } catch (error) {
    console.log("Не вдалося завантажити збереження.");
  }
}

if (!regions[state.regionIndex]) {
  state.regionIndex = 1;
}

const savedEnemy = currentEnemy();

if (savedEnemy &&
    (!Number.isFinite(state.enemy) || state.enemy > savedEnemy.hp)) {
  state.enemy = savedEnemy.hp;
}

if (!savedEnemy) {
  state.enemy = 0;
}

document.querySelectorAll(".class").forEach(btn => {
  btn.classList.toggle("selected", btn.dataset.class === state.klass);
});
