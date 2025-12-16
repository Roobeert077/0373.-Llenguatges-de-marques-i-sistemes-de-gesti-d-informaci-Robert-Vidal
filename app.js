const $ = (s) => document.querySelector(s);

const profiles = [
  {
    name: "Robert “Neón Layout”",
    role: "Hechicero del Layout & Domador de Selectores",
    status: "Legendario",
    cls: "Arquitecto CSS",
    affinity: "Neón",
    power: "S+",
    energy: 98,
    precisionPct: 95,
    rankPct: 92,
    letter: { precision: "A+", rank: "S" },
    hash: "#C0DE-NE0N",
    mission: { title: "Misión activa", body: "Pulir microinteracciones y dominar la especificidad sin caer en !important." }
  },
  {
    name: "Robert “Gridmancer”",
    role: "Maestro del CSS Grid & Rituales Responsivos",
    status: "Épico",
    cls: "Táctico UI",
    affinity: "Cian",
    power: "S",
    energy: 92,
    precisionPct: 88,
    rankPct: 86,
    letter: { precision: "A", rank: "A" },
    hash: "#GR1D-9A9A",
    mission: { title: "Contrato de la rejilla", body: "Diseña una UI adaptable con grid areas y breakpoints elegantes." }
  },
  {
    name: "Robert “ShadowSmith”",
    role: "Forjador de Sombras & Microinteracciones",
    status: "Novato Prometedor",
    cls: "Ilusionista",
    affinity: "Violeta",
    power: "A+",
    energy: 86,
    precisionPct: 82,
    rankPct: 78,
    letter: { precision: "B+", rank: "B" },
    hash: "#SHDW-1NK",
    mission: { title: "Sombras vivas", body: "Crea profundidad real con sombras, blur y capas sin ensuciar el diseño." }
  },
  {
    name: "Robert “SelectorBane”",
    role: "Cazador de Bugs & Domador de Especificidad",
    status: "Legendario",
    cls: "Exorcista",
    affinity: "Verde",
    power: "S+",
    energy: 97,
    precisionPct: 96,
    rankPct: 94,
    letter: { precision: "A+", rank: "S" },
    hash: "#SPEC-0R",
    mission: { title: "Exorcismo CSS", body: "Elimina estilos fantasma y haz que los componentes sean predecibles." }
  }
];

function clamp(n, a, b){ return Math.max(a, Math.min(b, n)); }

function setBar(el, pct){
  const v = clamp(pct, 0, 100) / 100;
  el.style.setProperty("--p", String(v));
}

function apply(p){
  $("#heroName").textContent = p.name;
  $("#heroRole").textContent = p.role;

  $("#status").textContent = p.status;
  $("#className").textContent = p.cls;
  $("#affinity").textContent = p.affinity;
  $("#powerValue").textContent = p.power;

  $("#energy").textContent = `${p.energy}%`;
  $("#precision").textContent = p.letter.precision;
  $("#rank").textContent = p.letter.rank;

  setBar($("#barEnergy"), p.energy);
  setBar($("#barPrecision"), p.precisionPct);
  setBar($("#barRank"), p.rankPct);

  $("#hash").textContent = p.hash;

  $("#panelStatus").textContent = p.status;
  $("#panelClass").textContent = p.cls;
  $("#panelAffinity").textContent = p.affinity;

  $("#missionTitle").textContent = p.mission.title;
  $("#missionBody").textContent = p.mission.body;

  $("#heroId").textContent = `FRONT-${Math.random().toString(16).slice(2,4).toUpperCase()}`;

  const dot = $(".badge__dot");
  dot.style.background = p.status === "Legendario" ? "var(--good)" : "var(--warn)";
  dot.style.boxShadow = p.status === "Legendario"
    ? "0 0 0 6px rgba(34,197,94,.14)"
    : "0 0 0 6px rgba(245,158,11,.14)";
}

function toast(msg){
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  document.body.appendChild(el);
  requestAnimationFrame(()=> el.classList.add("toast--in"));
  setTimeout(()=>{
    el.classList.remove("toast--in");
    setTimeout(()=> el.remove(), 250);
  }, 1200);
}

const style = document.createElement("style");
style.textContent = `
.toast{
  position: fixed;
  left: 50%;
  bottom: 18px;
  transform: translateX(-50%) translateY(12px);
  background: rgba(10,16,35,.72);
  border: 1px solid rgba(255,255,255,.18);
  border-radius: 999px;
  padding: 10px 14px;
  font-weight: 900;
  backdrop-filter: blur(12px);
  opacity: 0;
  transition: opacity .25s ease, transform .25s ease;
  z-index: 999;
  box-shadow: 0 16px 40px rgba(0,0,0,.35);
}
:root[data-theme="light"] .toast{
  background: rgba(255,255,255,.78);
  border-color: rgba(7,18,47,.16);
  color: rgba(7,18,47,.92);
  box-shadow: 0 16px 40px rgba(7,18,47,.16);
}
.toast--in{
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}
`;
document.head.appendChild(style);

function roll(){
  const p = profiles[Math.floor(Math.random() * profiles.length)];
  apply(p);
  toast("Re-rol aplicado ⚡");
}

$("#randomize").addEventListener("click", roll);

$("#actionBtn").addEventListener("click", () => {
  const missions = [
    "Refactoriza el componente sin romper el layout.",
    "Convierte el hover en una microinteracción premium.",
    "Haz accesible el botón con foco visible impecable.",
    "Optimiza sombras y blur para que no pese."
  ];
  $("#missionTitle").textContent = "Nueva misión";
  $("#missionBody").textContent = missions[Math.floor(Math.random()*missions.length)];
  toast("Misión actualizada ✨");
});

$("#allyBtn").addEventListener("click", () => toast("Alianza formada 🤝"));

function setTheme(theme){
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if(meta) meta.setAttribute("content", theme === "light" ? "#f7f8ff" : "#070913");
}

$("#toggleTheme").addEventListener("click", (e) => {
  const root = document.documentElement;
  const isLight = root.getAttribute("data-theme") === "light";
  setTheme(isLight ? "dark" : "light");
  e.currentTarget.setAttribute("aria-pressed", String(!isLight));
  toast(isLight ? "Modo oscuro activado" : "Modo claro activado");
});

const card = $("#heroCard");

function setTiltFromEvent(ev){
  const rect = card.getBoundingClientRect();
  const x = (ev.clientX - rect.left) / rect.width;
  const y = (ev.clientY - rect.top) / rect.height;

  const tiltY = (x - 0.5) * 10;
  const tiltX = (0.5 - y) * 8;

  document.documentElement.style.setProperty("--tiltX", `${tiltX}deg`);
  document.documentElement.style.setProperty("--tiltY", `${tiltY}deg`);
  document.documentElement.style.setProperty("--mx", `${x * 100}%`);
  document.documentElement.style.setProperty("--my", `${y * 100}%`);
  document.documentElement.style.setProperty("--glow", `1`);
}

function resetTilt(){
  document.documentElement.style.setProperty("--tiltX", `0deg`);
  document.documentElement.style.setProperty("--tiltY", `0deg`);
  document.documentElement.style.setProperty("--glow", `.95`);
}

card.addEventListener("mousemove", setTiltFromEvent);
card.addEventListener("mouseleave", resetTilt);

setTheme("dark");
apply(profiles[0]);
