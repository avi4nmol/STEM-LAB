const components = [
  {name:"Arduino UNO", type:"board", icon:"⌘", desc:"The classic starting point for electronics and robotics.", best:"Beginners, school projects, automation, robotics", tryIt:"LED circuits, sensors, motors and basic programming", tags:["Digital I/O","Analog","PWM"]},
  {name:"Arduino Nano", type:"board", icon:"▣", desc:"A compact Arduino board designed for projects where space matters.", best:"Small robots, compact prototypes, wearables", tryIt:"Compact sensor and robotics builds", tags:["Compact","Embedded","Arduino"]},
  {name:"Arduino Mega", type:"board", icon:"▤", desc:"More pins and more memory for larger projects.", best:"Robotics, automation, multiple sensors", tryIt:"Multi-sensor robot or control panel", tags:["Many Pins","Automation","Robotics"]},
  {name:"ESP32", type:"board", icon:"◉", desc:"A powerful microcontroller with built-in Wi-Fi and Bluetooth.", best:"IoT, smart devices, wireless projects", tryIt:"Connected sensor dashboard", tags:["Wi-Fi","Bluetooth","IoT"]},
  {name:"ESP8266", type:"board", icon:"◎", desc:"A popular low-cost Wi-Fi microcontroller platform.", best:"Simple IoT and web-controlled devices", tryIt:"Browser-controlled LED or relay demo", tags:["Wi-Fi","Low Cost","IoT"]},
  {name:"Raspberry Pi", type:"board", icon:"⌁", desc:"A small single-board computer capable of running a complete operating system.", best:"Python, computer vision, AI, robotics", tryIt:"Camera, server or Python robot project", tags:["Linux","Python","AI"]},
  {name:"HC-SR04", type:"sensor", icon:"◌", desc:"Measures distance using ultrasonic waves.", best:"Parking sensors, obstacle detection, robots", tryIt:"Distance meter or obstacle detector", tags:["Distance","Ultrasonic","Input"]},
  {name:"LDR", type:"sensor", icon:"☼", desc:"Detects changes in light intensity.", best:"Automatic lights and light-following projects", tryIt:"Automatic night light", tags:["Light","Analog","Input"]},
  {name:"DHT11 / DHT22", type:"sensor", icon:"⌁", desc:"Measures temperature and humidity.", best:"Weather and environmental projects", tryIt:"Mini weather station", tags:["Temperature","Humidity","Environment"]},
  {name:"PIR Sensor", type:"sensor", icon:"◉", desc:"Detects movement from nearby objects and people.", best:"Automatic lights and motion alarms", tryIt:"Motion-triggered light", tags:["Motion","Detection","Input"]},
  {name:"MQ Series", type:"sensor", icon:"≈", desc:"Educational gas and air-quality-related measurement modules.", best:"Environmental monitoring prototypes", tryIt:"Air-quality experiment", tags:["Gas","Air","Analog"]},
  {name:"Soil Moisture", type:"sensor", icon:"◒", desc:"Measures moisture levels in soil.", best:"Plant monitoring and watering concepts", tryIt:"Smart plant monitor", tags:["Soil","Environment","Analog"]},
  {name:"IR Sensor", type:"sensor", icon:"◐", desc:"Detects infrared signals or nearby objects depending on the module.", best:"Line-following robots and obstacle detection", tryIt:"Line-following robot", tags:["IR","Robotics","Input"]},
  {name:"L298N", type:"module", icon:"▥", desc:"A motor driver module for controlling compatible DC motors and loads.", best:"Robotics and motor experiments", tryIt:"Two-wheel robot", tags:["Motor","Driver","Robotics"]},
  {name:"Relay Module", type:"module", icon:"▤", desc:"Lets a microcontroller control compatible external electrical loads.", best:"Switching and automation concepts", tryIt:"Low-voltage automation demo", tags:["Relay","Switching","Automation"]},
  {name:"Servo Motor", type:"module", icon:"↻", desc:"A motor designed for controlled angular movement.", best:"Robotic arms, gates, pan-tilt systems", tryIt:"Automatic gate or pan-tilt", tags:["Motor","Angle","Robotics"]},
  {name:"DC Motor", type:"module", icon:"↻", desc:"Provides continuous rotational movement.", best:"Cars, fans, robots and prototypes", tryIt:"Mini robot car", tags:["Motor","Motion","Mechanics"]},
  {name:"Stepper Motor", type:"module", icon:"◫", desc:"Moves in controlled steps.", best:"Position control and automation", tryIt:"Simple position-control rig", tags:["Motor","Position","Automation"]},
  {name:"Buzzer", type:"module", icon:"♫", desc:"Produces sound signals.", best:"Alarms, timers, games and notifications", tryIt:"Mini reaction game", tags:["Sound","Output","Signals"]},
  {name:"RFID Module", type:"module", icon:"⌁", desc:"Reads compatible RFID tags and cards.", best:"Identification and access-control prototypes", tryIt:"Educational access demo", tags:["RFID","Wireless","Input"]},
  {name:"OLED Display", type:"module", icon:"▦", desc:"A small, high-contrast display for showing information.", best:"Dashboards, clocks and portable devices", tryIt:"Sensor dashboard", tags:["Display","OLED","Output"]},
  {name:"LCD Display", type:"module", icon:"▥", desc:"Displays text and basic information.", best:"Meters, menus and monitoring", tryIt:"Digital meter", tags:["Display","Text","Output"]},
  {name:"Keypad", type:"module", icon:"▦", desc:"Provides a simple button-based input system.", best:"Password systems, calculators and control panels", tryIt:"PIN-controlled project", tags:["Input","Keys","Control"]},
  {name:"RTC Module", type:"module", icon:"◷", desc:"Keeps track of time and date.", best:"Digital clocks, data logging and scheduling", tryIt:"Digital clock", tags:["Time","Logging","Clock"]},
  {name:"Resistor", type:"electronic", icon:"⌁", desc:"Limits current and helps create voltage relationships in circuits.", best:"Every beginner circuit", tryIt:"LED current-limiting circuit", tags:["Passive","Current","Voltage"]},
  {name:"LED", type:"electronic", icon:"✦", desc:"A simple light-emitting component for indicators and displays.", best:"Indicators, displays and first circuits", tryIt:"Blinking LED", tags:["Light","Output","Starter"]},
  {name:"Capacitor", type:"electronic", icon:"║", desc:"Stores electrical energy temporarily and is often used for filtering and timing.", best:"Filtering and timing concepts", tryIt:"Smooth a simple circuit signal", tags:["Passive","Filter","Energy"]},
  {name:"Diode", type:"electronic", icon:"▷", desc:"Allows current to flow primarily in one direction.", best:"Protection and rectification circuits", tryIt:"Basic rectifier experiment", tags:["Protection","Rectification","Passive"]},
  {name:"Transistor", type:"electronic", icon:"△", desc:"A semiconductor device used for switching and amplification.", best:"Switching and amplification concepts", tryIt:"LED switching circuit", tags:["Switch","Amplify","Semiconductor"]},
  {name:"Potentiometer", type:"electronic", icon:"◒", desc:"An adjustable resistor used to control values such as brightness in suitable circuits.", best:"User controls and analog experiments", tryIt:"LED brightness control", tags:["Analog","Control","Input"]},
  {name:"Push Button", type:"electronic", icon:"●", desc:"A simple input component for interacting with a circuit.", best:"Interactive beginner projects", tryIt:"Button-controlled LED", tags:["Input","Control","Starter"]},
  {name:"Breadboard", type:"electronic", icon:"▦", desc:"A reusable prototyping board for building circuits without soldering.", best:"Rapid prototyping and learning", tryIt:"Your first complete circuit", tags:["Prototype","No Solder","Starter"]},
  {name:"Digital Multimeter", type:"tool", icon:"▣", desc:"A measurement tool for learning voltage, current, resistance and continuity.", best:"Testing and troubleshooting", tryIt:"Measure a simple battery or circuit", tags:["Measure","Debug","Tool"]},
  {name:"Wire Stripper", type:"tool", icon:"✂", desc:"A tool used to remove insulation from wires.", best:"Preparing wires for projects", tryIt:"Prepare a custom wire set", tags:["Tool","Wiring","Workshop"]},
  {name:"Soldering Iron", type:"tool", icon:"⚡", desc:"A heat tool used for making soldered electronic connections.", best:"Permanent prototypes and PCB work", tryIt:"With appropriate supervision, solder a simple board", tags:["Tool","Solder","Workshop"]},
  {name:"USB Cable", type:"tool", icon:"⟲", desc:"Used for programming, communication and powering compatible development boards.", best:"Arduino, ESP32 and board workflows", tryIt:"Upload your first program", tags:["Power","Data","Programming"]}
];

const projects = [
  {name:"Automatic Night Light", icon:"◐", desc:"Use light intensity to automatically control an LED and learn analog input plus automatic control.", parts:["Arduino","LDR","LED"]},
  {name:"Smart Plant Monitor", icon:"🌱", desc:"Measure soil moisture and show the plant's environment on a display.", parts:["Arduino / ESP32","Soil Sensor","Display"]},
  {name:"Distance Meter", icon:"◎", desc:"Measure distance with ultrasonic waves and turn data into a live readout.", parts:["Arduino","HC-SR04","OLED / LCD"]},
  {name:"Line-Following Robot", icon:"◉", desc:"Combine infrared sensors, motors and decision-making to make a robot follow a path.", parts:["Arduino","IR Sensors","Motor Driver","Motors"]},
  {name:"Mini Weather Station", icon:"☁", desc:"Collect environmental data and display temperature and humidity.", parts:["ESP32 / Arduino","DHT11 / DHT22","Display"]},
  {name:"Smart Home Prototype", icon:"⌂", desc:"Explore automation and IoT concepts with connected sensors and compatible loads.", parts:["ESP32","Sensors","LEDs / Loads"]}
];

const grid = document.getElementById("componentGrid");
const search = document.getElementById("componentSearch");
const filterBtns = [...document.querySelectorAll(".filter-btn")];
const modal = document.getElementById("componentModal");
const toast = document.getElementById("toast");

function labelFor(type){
  return ({board:"Board",sensor:"Sensor",module:"Module",electronic:"Electronics",tool:"Tool"})[type] || type;
}

function renderComponents(filter="all", query=""){
  const q = query.trim().toLowerCase();
  const items = components.filter(c => {
    const filterMatch = filter === "all" || c.type === filter;
    const queryMatch = !q || [c.name,c.desc,c.best,...c.tags].join(" ").toLowerCase().includes(q);
    return filterMatch && queryMatch;
  });

  grid.innerHTML = items.length ? items.map((c,i)=>`
    <article class="component-card magnetic-card" data-name="${c.name}" tabindex="0" aria-label="Open details for ${c.name}">
      <div class="component-top">
        <div class="component-icon">${c.icon}</div>
        <div class="component-type">${labelFor(c.type)}</div>
      </div>
      <div>
        <h3>${c.name}</h3>
        <p>${c.desc}</p>
        <div class="component-arrow">↗</div>
      </div>
    </article>
  `).join("") : `<div style="grid-column:1/-1;padding:60px 10px;text-align:center;color:#74747b">No components found. Try a different search.</div>`;

  [...grid.querySelectorAll(".component-card")].forEach(card => {
    const open = () => showComponent(card.dataset.name);
    card.addEventListener("click", open);
    card.addEventListener("keydown", e => { if(e.key === "Enter" || e.key === " ") open(); });
    card.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
    card.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
  });
}

function showComponent(name){
  const c = components.find(x => x.name === name);
  if(!c) return;
  document.getElementById("modalCategory").textContent = labelFor(c.type);
  document.getElementById("modalIcon").textContent = c.icon;
  document.getElementById("modalTitle").textContent = c.name;
  document.getElementById("modalDescription").textContent = c.desc;
  document.getElementById("modalBestFor").textContent = c.best;
  document.getElementById("modalTry").textContent = c.tryIt;
  document.getElementById("modalTags").innerHTML = c.tags.map(t=>`<span>${t}</span>`).join("");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
  showToast(`${c.name} selected — let's build.`);
}

function closeModal(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow="";
}

function showToast(text){
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(()=>toast.classList.remove("show"),1600);
}

filterBtns.forEach(btn => btn.addEventListener("click",()=>{
  filterBtns.forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
  renderComponents(btn.dataset.filter, search.value);
}));

search.addEventListener("input",()=>{
  renderComponents(document.querySelector(".filter-btn.active").dataset.filter, search.value);
});

document.querySelector(".modal-close").addEventListener("click", closeModal);
document.querySelector(".modal-backdrop").addEventListener("click", closeModal);
window.addEventListener("keydown", e => { if(e.key === "Escape") closeModal(); });

document.getElementById("projectGrid").innerHTML = projects.map((p,i)=>`
  <article class="project-card reveal">
    <div class="project-bg"></div>
    <span class="project-id">0${i+1}</span>
    <div class="project-icon">${p.icon}</div>
    <h3>${p.name}</h3>
    <p>${p.desc}</p>
    <div class="project-components">${p.parts.map(x=>`<span>${x}</span>`).join("")}</div>
  </article>
`).join("");

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

window.addEventListener("scroll",()=>{
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max ? (window.scrollY/max)*100 : 0;
  document.querySelector(".scroll-progress span").style.width = pct+"%";
},{passive:true});

let mouseX=window.innerWidth/2, mouseY=window.innerHeight/2, ringX=mouseX, ringY=mouseY;
window.addEventListener("mousemove",e=>{
  mouseX=e.clientX; mouseY=e.clientY;
  document.querySelector(".cursor-dot").style.left=mouseX+"px";
  document.querySelector(".cursor-dot").style.top=mouseY+"px";
});
function animateRing(){
  ringX += (mouseX-ringX)*0.16; ringY += (mouseY-ringY)*0.16;
  const ring=document.querySelector(".cursor-ring");
  ring.style.left=ringX+"px"; ring.style.top=ringY+"px";
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll("a,button,.magnetic,.magnetic-card").forEach(el=>{
  el.addEventListener("mouseenter",()=>document.body.classList.add("cursor-hover"));
  el.addEventListener("mouseleave",()=>document.body.classList.remove("cursor-hover"));
});

document.querySelectorAll(".magnetic").forEach(el=>{
  el.addEventListener("mousemove", e=>{
    const r=el.getBoundingClientRect();
    const x=e.clientX-r.left-r.width/2;
    const y=e.clientY-r.top-r.height/2;
    el.style.transform=`translate(${x*.08}px,${y*.08}px)`;
  });
  el.addEventListener("mouseleave",()=>el.style.transform="");
});

const loader = document.querySelector(".loader");
window.addEventListener("load",()=>setTimeout(()=>loader.classList.add("done"),900));

renderComponents();

const hero = document.querySelector(".hero");
window.addEventListener("scroll",()=>{
  const y=window.scrollY;
  hero.style.setProperty("--hero-shift", `${Math.min(y*0.12,90)}px`);
  document.querySelector(".hero-copy").style.transform=`translateY(${Math.min(y*.08,65)}px)`;
  document.querySelector(".hero-orbit").style.transform=`translateY(${Math.min(y*.16,110)}px) rotate(${y*.05}deg)`;
},{passive:true});

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener("click",()=>{
    const target=document.querySelector(a.getAttribute("href"));
    if(target) showToast("Let's explore.");
  })
});
