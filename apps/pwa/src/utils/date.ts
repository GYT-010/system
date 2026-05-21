export function nowIso() {
  return new Date().toISOString();
}

export function toDateKey(dateIso: string) {
  return dateIso.slice(0, 10);
}
