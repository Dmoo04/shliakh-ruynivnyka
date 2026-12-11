
const $ = id => document.getElementById(id);

let state = {
  name: "Мандрівник",
  klass: "warrior",
  level: 1,
  hp: 100,
  energy: 100,
  xp: 0,
  gold: 0,
  potions: 3,
  enemyIndex: 0,
  enemy: 60
};

const classNames = {
  warrior: "Воїн",
  mage: "Маг",
  assassin: "Вбивця"
};

const enemies = [
  {name:"Лісовий упир",hp:60,damage:7,xp:35,gold:12},
  {name:"Темний вовк",hp:85,damage:10,xp:45,gold:18},
  {name:"Проклятий лицар",hp:120,damage:14,xp:65,gold:30},
  {name:"Кістяний демон",hp:160,damage:18,xp:90,gold:45},
  {name:"Володар темряви",hp:250,damage:24,xp:150,gold:100}
];

function currentEnemy(){
  return enemies[state.enemyIndex % enemies.length];
}

function save(){
  localStorage.setItem("shliakh-save",JSON.stringify(state));
}

function render(){
  const enemy=currentEnemy();

  $("heroTitle").textContent=state.name;
  $("heroClass").textContent=classNames[state.klass]+" · Рівень "+state.level;
  $("level").textContent=state.level;
  $("hp").textContent=state.hp+" / 100";
  $("energy").textContent=state.energy+" / 100";
  $("xp").textContent=state.xp+" / 100 XP";
  $("enemyHp").textContent=state.enemy+" / "+enemy.hp+" HP";

  $("hpbar").style.width=state.hp+"%";
  $("energybar").style.width=state.energy+"%";
  $("xpbar").style.width=state.xp+"%";
  $("enemybar").style.width=(state.enemy/enemy.hp*100)+"%";

  const enemyName=$("enemyName");
  if(enemyName) enemyName.textContent=enemy.name;

  const gold=$("gold");
  if(gold) gold.textContent=state.gold;

  const potions=$("potions");
  if(potions) potions.textContent=state.potions;

  save();
}

function msg(t){
  $("message").textContent=t;
}

document.querySelectorAll(".class").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".class").forEach(x=>x.classList.remove("selected"));
    btn.classList.add("selected");
    state.klass=btn.dataset.class;
  });
});

$("begin").onclick=()=>{
  state.name=$("heroName").value.trim()||"Мандрівник";
  $("create").classList.add("hidden");
  $("game").classList.remove("hidden");
  render();
  msg("Пригода почалася! На тебе чекає "+currentEnemy().name+".");
};

function enemyHit(){
  const damage=currentEnemy().damage;
  state.hp=Math.max(0,state.hp-damage);

  if(state.hp===0){
    msg("Ти програв бій. Відпочинь і спробуй знову.");
  }else{
    msg("Ворог завдав "+damage+" шкоди!");
  }
  render();
}

function win(){
  const enemy=currentEnemy();

  state.xp+=enemy.xp;
  state.gold+=enemy.gold;
  state.enemy=0;

  msg("Перемога! +"+enemy.xp+" XP, +"+enemy.gold+" золота.");

  while(state.xp>=100){
    state.xp-=100;
    state.level++;
    state.hp=100;
    state.energy=100;
    msg("Новий рівень! Тепер ти рівня "+state.level+".");
  }

  render();
}

$("attack").onclick=()=>{
  if(state.enemy<=0||state.hp<=0)return;

  const damage=state.klass==="warrior"?18:
    state.klass==="assassin"?16:14;

  state.enemy=Math.max(0,state.enemy-damage);

  if(state.enemy===0)win();
  else{
    msg("Ти завдав "+damage+" шкоди.");
    enemyHit();
  }
};

$("special").onclick=()=>{
  if(state.enemy<=0||state.hp<=0)return;

  if(state.energy<20){
    msg("Недостатньо енергії!");
    return;
  }

  state.energy-=20;

  const damage=state.klass==="mage"?32:28;
  state.enemy=Math.max(0,state.enemy-damage);

  if(state.enemy===0)win();
  else{
    msg("Особлива навичка завдала "+damage+" шкоди!");
    enemyHit();
  }
};

$("potion").onclick=()=>{
  if(state.potions<=0||state.hp<=0||state.hp>=100)return;

  state.potions--;
  state.hp=Math.min(100,state.hp+30);

  msg("Зілля відновило 30 здоров'я.");
  render();

  if(state.enemy>0)enemyHit();
};

const nextEnemy=$("nextEnemy");
if(nextEnemy){
  nextEnemy.onclick=()=>{
    if(state.enemy>0){
      msg("Спочатку переможи поточного ворога!");
      return;
    }

    state.enemyIndex++;
    state.enemy=currentEnemy().hp;
    state.hp=100;
    state.energy=Math.min(100,state.energy+20);

    render();
    msg("Новий противник: "+currentEnemy().name+"!");
  };
}

$("reset").onclick=()=>{
  localStorage.removeItem("shliakh-save");
  location.reload();
};

const old=localStorage.getItem("shliakh-save");
if(old){
  try{
    state={...state,...JSON.parse(old)};
  }catch(e){}
}
