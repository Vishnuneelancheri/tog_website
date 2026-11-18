import { useEffect, useState } from 'react';
import { DEFAULT_CONFIG } from '../data/siteData.js';

/**
 * Loads /config.json at runtime (from the public/ folder once deployed).
 * This lets whoever hosts the site edit the showreel URL or a project's
 * video URL by editing that one JSON file on the server -- no rebuild,
 * no redeploy. Falls back to DEFAULT_CONFIG if the file is missing,
 * unreachable, or malformed.
 */
export function useSiteConfig() {
  const [config, setConfig] = useState(DEFAULT_CONFIG);

  useEffect(() => {
    let cancelled = false;

    fetch('/config.json', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error('config.json not found');
        return res.json();
      })
      .then((json) => {
        if (cancelled) return;
        setConfig({
          showreelUrl: json.showreelUrl || DEFAULT_CONFIG.showreelUrl,
          projectVideos: json.projectVideos || {},
        });
      })
      .catch(() => {
        // No config.json deployed yet, or it failed to load — use defaults.
        if (!cancelled) setConfig(DEFAULT_CONFIG);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return config;
}
