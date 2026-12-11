const $=id=>document.getElementById(id);
let state={name:"Мандрівник",klass:"warrior",level:1,hp:100,energy:100,xp:0,enemy:60,potions:2};
const classNames={warrior:"Воїн",mage:"Маг",assassin:"Вбивця"};
document.querySelectorAll(".class").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".class").forEach(x=>x.classList.remove("selected"));btn.classList.add("selected");state.klass=btn.dataset.class}));
function save(){localStorage.setItem("shliakh-save",JSON.stringify(state))}
function render(){ $("heroTitle").textContent=state.name;$("heroClass").textContent=classNames[state.klass]+" · Рівень "+state.level;$("level").textContent=state.level;$("hp").textContent=state.hp+" / 100";$("energy").textContent=state.energy+" / 100";$("xp").textContent=state.xp+" / 100 XP";$("enemyHp").textContent=state.enemy+" / 60 HP";$("hpbar").style.width=state.hp+"%";$("energybar").style.width=state.energy+"%";$("xpbar").style.width=state.xp+"%";$("enemybar").style.width=(state.enemy/60*100)+"%";save()}
function msg(t){$("message").textContent=t}
$("begin").onclick=()=>{state.name=$("heroName").value.trim()||"Мандрівник";$("create").classList.add("hidden");$("game").classList.remove("hidden");render();msg("Пригода почалася. Переможи лісового упиря!")};
function enemyHit(){let damage=state.klass==="warrior"?7:state.klass==="assassin"?10:9;state.hp=Math.max(0,state.hp-damage);if(state.hp===0)msg("Ти програв бій. Натисни «Створити іншого героя», щоб почати знову.");else msg("Ворог завдав "+damage+" шкоди у відповідь.");render()}
function win(){state.xp+=35;state.enemy=0;msg("Перемога! Ти отримав 35 XP. Онови пригоду, щоб знайти нового ворога.");if(state.xp>=100){state.level++;state.xp-=100;msg("Новий рівень! Тепер ти рівня "+state.level+".")}render()}
$("attack").onclick=()=>{if(state.enemy<=0||state.hp<=0)return;let d=state.klass==="warrior"?18:state.klass==="assassin"?16:14;state.enemy=Math.max(0,state.enemy-d);if(state.enemy===0)win();else{msg("Ти завдав "+d+" шкоди.");enemyHit()}};
$("special").onclick=()=>{if(state.enemy<=0||state.hp<=0)return;if(state.energy<20){msg("Недостатньо енергії!");return}state.energy-=20;let d=state.klass==="mage"?32:28;state.enemy=Math.max(0,state.enemy-d);if(state.enemy===0)win();else{msg("Особлива навичка завдала "+d+" шкоди.");enemyHit()}};
$("potion").onclick=()=>{if(state.potions<=0||state.hp<=0)return;state.potions--;state.hp=Math.min(100,state.hp+30);msg("Зілля відновило 30 здоров'я. Залишилося: "+state.potions);enemyHit()};
$("reset").onclick=()=>{localStorage.removeItem("shliakh-save");location.reload()};
const old=localStorage.getItem("shliakh-save");if(old){try{state={...state,...JSON.parse(old)}}catch(e){}}
