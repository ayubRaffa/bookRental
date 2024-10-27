
export const CACHES = {
  default: 1000 * 60 * 60 * 12, // 12 h
  lessChanging: 1000 * 60 * 60 * 24, // 1 day
  notChanging: 1000 * 60 * 60 * 24 * 4, // 4 day
  garbage: 1000 * 60,
  staleTime: 1000 * 60 * 60 * 6, // 6 h
} as const