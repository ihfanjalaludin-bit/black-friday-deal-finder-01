// Bargain Beacon — filtering and sorting. Pure functions over the deal list:
// given the deals and a state object, return the deals to show, in order.

export function discountOf(deal) {
  if (!deal.was || deal.was <= 0) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savingOf(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function filterDeals(deals, state) {
  const q = (state.q || "").trim().toLowerCase();
  return deals.filter((deal) => {
    if (state.category && deal.category !== state.category) return false;
    if (state.store && deal.store !== state.store) return false;
    if (state.minDiscount && discountOf(deal) < state.minDiscount) return false;
    if (state.newLowsOnly && deal.verdict !== "new-low") return false;
    if (q) {
      const hay = (deal.title + " " + deal.store + " " + deal.category).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function sortDeals(deals, key) {
  const list = deals.slice();
  switch (key) {
    case "saving":
      return list.sort((a, b) => savingOf(b) - savingOf(a));
    case "price-asc":
      return list.sort((a, b) => a.price - b.price);
    case "price-desc":
      return list.sort((a, b) => b.price - a.price);
    case "name":
      return list.sort((a, b) => a.title.localeCompare(b.title));
    case "discount":
    default:
      return list.sort((a, b) => discountOf(b) - discountOf(a) || savingOf(b) - savingOf(a));
  }
}

export function uniqueValues(deals, field) {
  return [...new Set(deals.map((deal) => deal[field]))].sort();
}

export function verdictLabel(verdict) {
  switch (verdict) {
    case "new-low": return "New low";
    case "strong": return "Strong price";
    case "routine": return "Routine sale";
    case "inflated": return "Inflated list";
    default: return verdict;
  }
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short", day: "numeric", year: "numeric",
    hour: "numeric", minute: "2-digit", timeZoneName: "short", timeZone: "UTC",
  });
}
