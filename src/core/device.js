const inArtifact = !!(window.claude && window.claude.use);
export const localServer =
  import.meta.env?.MODE !== "pages" &&
  ["http:", "https:"].includes(location.protocol) &&
  ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
const lsGet = (k) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const lsSet = (k, v) => {
  try {
    localStorage.setItem(k, v);
    return true;
  } catch {
    return false;
  }
};
const isTouch =
  (window.matchMedia && matchMedia("(any-pointer: coarse)").matches) || navigator.maxTouchPoints > 1;

export { lsGet, lsSet, inArtifact, isTouch };
