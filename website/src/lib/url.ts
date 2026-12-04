/** Prefix an internal path with the deployment base (e.g. /Ennoia/). */
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const p = path.replace(/^\//, '');
  return p ? `${base}/${p}` : `${base}/`;
}

/** The public source repository. */
export const REPO = 'https://github.com/Aslkois/Ennoia';
export const LICENSE_URL = `${REPO}/blob/main/LICENSE`;
