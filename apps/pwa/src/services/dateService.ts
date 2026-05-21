const zhDateFormatter = new Intl.DateTimeFormat('zh-CN', {
  month: 'long',
  day: 'numeric',
  weekday: 'long'
});

export function getTodayIsoDate(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

export function formatTodayLabel(date = new Date()) {
  return zhDateFormatter.format(date);
}
