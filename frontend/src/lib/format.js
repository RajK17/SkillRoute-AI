export function formatPrice(price) {
  if (price == null) return "";
  return price === 0 ? "Free" : `$${price.toLocaleString("en-US")}`;
}
