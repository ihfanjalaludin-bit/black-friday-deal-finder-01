// Bargain Beacon — boot and routing. Reads the controls, keeps the filter
// state, renders the grid, and shows a deal's detail page on #/deal/<id>.

import { deals } from "./data.js";
import { filterDeals, sortDeals, uniqueValues } from "./filters.js";
import { renderStats, renderGrid, renderDetail } from "./render.js";

const state = {
  q: "",
  category: "",
  store: "",
  minDiscount: 0,
  sort: "discount",
  newLowsOnly: false,
};

const qInput = document.getElementById("q");
const categorySel = document.getElementById("category");
const storeSel = document.getElementById("store");
const discountSel = document.getElementById("discount");
const sortSel = document.getElementById("sort");
const newLowsBox = document.getElementById("newlows");
const gridEl = document.getElementById("grid");
const emptyEl = document.getElementById("empty");
const statsEl = document.getElementById("stats");
const detailEl = document.getElementById("detail");
const controlsEl = document.querySelector(".controls");

function fillSelect(select, values) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
}

fillSelect(categorySel, uniqueValues(deals, "category"));
fillSelect(storeSel, uniqueValues(deals, "store"));

function refresh() {
  const shown = sortDeals(filterDeals(deals, state), state.sort);
  renderStats(statsEl, shown.length, deals.length, state);
  renderGrid(gridEl, emptyEl, shown);
}

function route() {
  const hash = location.hash || "#/";
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = deals.find((d) => d.id === match[1]);
    if (deal) {
      controlsEl.hidden = true;
      gridEl.hidden = true;
      emptyEl.hidden = true;
      statsEl.hidden = true;
      renderDetail(detailEl, deal);
      document.title = deal.title + " — Bargain Beacon";
      window.scrollTo(0, 0);
      return;
    }
  }
  controlsEl.hidden = false;
  gridEl.hidden = false;
  detailEl.hidden = true;
  statsEl.hidden = false;
  document.title = "Bargain Beacon — Real Black Friday Deals, Checked Today";
  refresh();
}

qInput.addEventListener("input", () => { state.q = qInput.value; refresh(); });
categorySel.addEventListener("change", () => { state.category = categorySel.value; refresh(); });
storeSel.addEventListener("change", () => { state.store = storeSel.value; refresh(); });
discountSel.addEventListener("change", () => { state.minDiscount = Number(discountSel.value); refresh(); });
sortSel.addEventListener("change", () => { state.sort = sortSel.value; refresh(); });
newLowsBox.addEventListener("change", () => { state.newLowsOnly = newLowsBox.checked; refresh(); });
window.addEventListener("hashchange", route);

route();
