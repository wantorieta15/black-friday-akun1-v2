// TabelHemat — format angka dan harga (satu tugas: format saja).
export function formatUsd(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function formatUsdShort(n) {
  if (Number.isInteger(n)) return "$" + n.toLocaleString("en-US");
  return formatUsd(n);
}

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savingsUsd(deal) {
  return Math.round(deal.was - deal.price);
}
