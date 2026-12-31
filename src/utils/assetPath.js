/**
 * Resolve the root base path of the site, even when hosted under a subpath
 * (e.g. GitHub Pages `/chuc-mung-20-11/2`) or locally at `/2/`.
 */
export function getRootBase() {
  const path = window.location.pathname;
  if (/\/2(\/index\.html)?\/?$/.test(path)) {
    return path.replace(/\/2(\/index\.html)?\/?$/, '/');
  }
  return './';
}

export function rootAsset(relativePath) {
  const clean = relativePath.replace(/^\.?\//, '');
  const base = getRootBase();
  return base === './' ? `./${clean}` : `${base}${clean}`;
}
