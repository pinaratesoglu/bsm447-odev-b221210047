export function formatValue(value, unit = '') {
  if (!value || String(value).trim().toLowerCase() === 'unknown') {
    return 'Bilinmiyor';
  }
  return unit ? `${value} ${unit}` : String(value);
}
