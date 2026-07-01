export function uniqueEmail(prefix = 'qa.portfolio') {
  return `${prefix}+${Date.now()}@example.com`;
}
