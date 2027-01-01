const railEl = document.getElementById("sky-rail");
document.body.appendChild(railEl);
document.querySelectorAll(".mini-panel").forEach((p) => document.body.appendChild(p));

railEl.addEventListener("pointerenter", () => railEl.classList.add("is-hover-paused"));
railEl.addEventListener("pointerleave", () => railEl.classList.remove("is-hover-paused"));
railEl.addEventListener("touchstart", () => railEl.classList.add("is-hover-paused"), { passive: true });
railEl.addEventListener("touchend", () => {
  setTimeout(() => railEl.classList.remove("is-hover-paused"), 1200);
}, { passive: true });

const rail = document.getElementById("sky-rail");
const panels = [...document.querySelectorAll(".mini-panel")];
const step1 = document.getElementById("order-step-1");
const step2 = document.getElementById("order-step-2");


function resetOrderButtons() {
  step2.hidden = true;
  step1.hidden = false;
}

function closeAllPanels() {
  panels.forEach((p) => (p.hidden = true));
  resetOrderButtons();
  rail.classList.remove("is-paused");
}

document.querySelectorAll("[data-open-panel]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const target = document.getElementById(btn.dataset.openPanel);
    const wasHidden = target.hidden;
    closeAllPanels();
    if (wasHidden) {
      target.hidden = false;
      rail.classList.add("is-paused");
    }
  });
});

document.querySelectorAll("[data-close-panel]").forEach((btn) => {
  btn.addEventListener("click", closeAllPanels);
});

document.querySelectorAll("[data-close-on-call]").forEach((link) => {
  link.addEventListener("click", () => closeAllPanels());
});

document.getElementById("ask-order-call").addEventListener("click", () => {
  step1.hidden = true;
  step2.hidden = false;
});

document.getElementById("abort-order-call").addEventListener("click", resetOrderButtons);
document.getElementById("confirm-order-call").addEventListener("click", () => closeAllPanels());

const LAT = 58.94055960142313;
const LON = 23.582505208397095;


const mapBox = document.getElementById("map-box");
const mapIframe = document.getElementById("map-iframe");

const osmUrl = new URL("/export/embed.html", "https://www.openstreetmap.org");
osmUrl.searchParams.set("bbox", `${LON - 0.01},${LAT - 0.004},${LON + 0.01},${LAT + 0.004}`);
osmUrl.searchParams.set("layer", "mapnik");
osmUrl.searchParams.set("marker", `${LAT},${LON}`);

document.querySelectorAll("[data-route]").forEach((link) => {
  const mode = link.dataset.route;
  if (mode === "waze") {
    const wazeUrl = new URL("/ul", "https://waze.com");
    wazeUrl.searchParams.set("ll", `${LAT},${LON}`);
    wazeUrl.searchParams.set("navigate", "yes");
    link.href = wazeUrl.toString();
  } else {
    const gUrl = new URL("/maps/dir/", "https://www.google.com");
    gUrl.searchParams.set("api", "1");
    gUrl.searchParams.set("destination", `${LAT},${LON}`);
    gUrl.searchParams.set("travelmode", mode);
    link.href = gUrl.toString();
  }
});

document.getElementById("open-map-btn").addEventListener("click", () => {
  if (!mapIframe.getAttribute("src")) {
    mapIframe.setAttribute("src", osmUrl.toString());
  }
  mapBox.hidden = false;
});

function hideMap() {
  mapBox.hidden = true;
}

document.getElementById("close-map-btn").addEventListener("click", hideMap);
mapBox.addEventListener("dblclick", hideMap);


const parts = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Tallinn",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false
}).formatToParts(new Date());
const getPart = (t) => parts.find((p) => p.type === t).value;
const isWeekday = ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(getPart("weekday"));
const mins = Number(getPart("hour")) * 60 + Number(getPart("minute"));
const statusEl = document.getElementById("cafe-status");
statusEl.textContent =
  isWeekday && mins >= 600 && mins < 960
    ? "Uuemõisa bistroo · Avatud kuni 16:00"
    : "Uuemõisa bistroo · E–R 10:00–16:00";
