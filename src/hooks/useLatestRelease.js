import { useState, useEffect } from 'react';

const FALLBACK_RELEASE = {
  version: 'v1.0.1',
  fileName: 'MVSS-Setup-1.0.1.exe',
  downloadUrl:
    'https://github.com/Niharikaca/mvss-installer/releases/download/v1.0.1/MVSS-Setup-1.0.1.exe',
};

let cachedPromise = null;

function fetchLatestRelease() {
  if (!cachedPromise) {
    cachedPromise = fetch(
      'https://api.github.com/repos/Niharikaca/mvss-installer/releases?per_page=10',
      { cache: 'no-store' }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((releases) => {
        if (!Array.isArray(releases)) return FALLBACK_RELEASE;

        for (const rel of releases) {
          if (!rel || rel.draft || !Array.isArray(rel.assets)) continue;
          const exeAsset = rel.assets.find(
            (asset) =>
              typeof asset.name === 'string' &&
              asset.name.toLowerCase().endsWith('.exe') &&
              asset.browser_download_url
          );
          if (exeAsset) {
            return {
              version: rel.tag_name || FALLBACK_RELEASE.version,
              fileName: exeAsset.name,
              downloadUrl: exeAsset.browser_download_url,
            };
          }
        }

        return FALLBACK_RELEASE;
      })
      .catch(() => FALLBACK_RELEASE);
  }
  return cachedPromise;
}

/**
 * Fetches the newest published MVSS Windows installer release (.exe) from GitHub Releases,
 * bypassing browser cache and falling back to v1.0.1 if the request fails.
 */
export function useLatestRelease() {
  const [release, setRelease] = useState(FALLBACK_RELEASE);

  useEffect(() => {
    let active = true;
    fetchLatestRelease().then((latest) => {
      if (active && latest) {
        setRelease(latest);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return release;
}
