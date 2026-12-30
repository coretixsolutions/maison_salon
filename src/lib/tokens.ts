/** JS mirror of the layering tokens in globals.css. */
export const zIndex = {
  base: 0,
  raised: 10,
  sticky: 30,
  header: 40,
  overlay: 60,
  modal: 70,
  toast: 80,
  intro: 90,
} as const;

/** Layout constants shared by components. */
export const layout = {
  headerHeight: 76,
  headerHeightMobile: 64,
  mobileBreakpoint: 1024,
} as const;
