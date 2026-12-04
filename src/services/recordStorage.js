const KEY = 'natal-recorde';
export function readRecord() {
  try { return Number(localStorage.getItem(KEY)) || 0; } catch { return 0; }
}
export function saveRecord(value) {
  try { localStorage.setItem(KEY, String(value)); } catch { /* Storage may be unavailable. */ }
}
