const priceFormatter = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "EUR",
  notation: "compact",
  maximumFractionDigits: 1,
});

export const formatPrice = (price: number) => priceFormatter.format(price);

export const pad = (n: number) => String(n).padStart(2, "0");
