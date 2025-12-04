// src/utils/formatPrice.js
export function formatPrice(value) {
  const num = Number(value) || 0;
  const hasDecimals = Math.abs(num - Math.trunc(num)) > 0;

  return num.toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
  });
}
