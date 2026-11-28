// Bargain Beacon — rendering. Builds the deal cards and the detail page
// from the deal data, using only DOM text (no innerHTML from data) except
// for the fixed templates below, which carry no deal text.

import { discountOf, money, verdictLabel, checkedLabel } from "./filters.js";

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

export function renderStats(statsEl, shown, total, state) {
  const parts = [];
  parts.push(`Showing ${shown} of ${total} deals`);
  if (state.category) parts.push(`in ${state.category}`);
  if (state.store) parts.push(`at ${state.store}`);
  if (state.minDiscount) parts.push(`${state.minDiscount}% off or more`);
  if (state.newLowsOnly) parts.push(`new lows only`);
  if (state.q) parts.push(`matching “${state.q}”`);
  statsEl.innerHTML = "";
  const strong = el("strong", null, parts.join(" · "));
  statsEl.appendChild(strong);
}

export function renderCard(deal) {
  const card = el("article", "card");

  const top = el("div", "card-top");
  top.appendChild(el("span", "card-store", deal.store));
  top.appendChild(el("span", "card-cat", deal.category));
  card.appendChild(top);

  const title = el("h3");
  const titleLink = el("a", null, deal.title);
  titleLink.href = "#/deal/" + deal.id;
  title.appendChild(titleLink);
  card.appendChild(title);

  const priceRow = el("div", "price-row");
  priceRow.appendChild(el("span", "price-now", money(deal.price)));
  priceRow.appendChild(el("span", "price-was", money(deal.was)));
  priceRow.appendChild(el("span", "price-off", "-" + discountOf(deal) + "%"));
  card.appendChild(priceRow);

  const badge = el("span", "badge badge-" + deal.verdict, verdictLabel(deal.verdict));
  const badgeWrap = el("div");
  badgeWrap.appendChild(badge);
  card.appendChild(badgeWrap);

  card.appendChild(el("p", "evidence", deal.evidence));

  const meta = el("p", "card-meta");
  meta.appendChild(document.createTextNode("Checked "));
  const time = el("time", null, checkedLabel(deal.checked));
  time.dateTime = deal.checked;
  meta.appendChild(time);
  meta.appendChild(document.createTextNode(" · " + deal.source));
  card.appendChild(meta);

  const link = el("a", "card-link", "See it at " + deal.store + " →");
  link.href = deal.url;
  link.target = "_blank";
  link.rel = "noopener";
  card.appendChild(link);

  return card;
}

export function renderGrid(gridEl, emptyEl, deals) {
  gridEl.innerHTML = "";
  emptyEl.hidden = deals.length !== 0;
  for (const deal of deals) gridEl.appendChild(renderCard(deal));
}

export function renderDetail(detailEl, deal) {
  detailEl.innerHTML = "";
  const back = el("a", "back", "← Back to all deals");
  back.href = "#/";
  detailEl.appendChild(back);

  detailEl.appendChild(el("h2", null, deal.title));
  const badge = el("span", "badge badge-" + deal.verdict, verdictLabel(deal.verdict));
  const badgeWrap = el("div");
  badgeWrap.appendChild(badge);
  detailEl.appendChild(badgeWrap);

  const priceRow = el("div", "price-row");
  priceRow.appendChild(el("span", "price-now", money(deal.price)));
  priceRow.appendChild(el("span", "price-was", money(deal.was)));
  priceRow.appendChild(el("span", "price-off", "-" + discountOf(deal) + "% — you save " + money(deal.was - deal.price)));
  detailEl.appendChild(priceRow);

  const dl = document.createElement("dl");
  const rows = [
    ["Store", deal.store],
    ["Category", deal.category],
    ["Verdict", verdictLabel(deal.verdict) + " — " + deal.evidence],
    ["Checked", checkedLabel(deal.checked)],
    ["Source", deal.source],
  ];
  for (const [term, value] of rows) {
    dl.appendChild(el("dt", null, term));
    dl.appendChild(el("dd", null, value));
  }
  detailEl.appendChild(dl);

  const link = el("a", "card-link", "Buy it at " + deal.store + " →");
  link.href = deal.url;
  link.target = "_blank";
  link.rel = "noopener";
  detailEl.appendChild(link);

  detailEl.hidden = false;
}
