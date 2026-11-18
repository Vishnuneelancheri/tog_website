import { useEffect, useState } from 'react';

/**
 * Default image map. These are all local, bundled-with-the-site paths under
 * public/images/, so even if images.json fails to load (or hasn't been
 * deployed yet), the site always has something to show -- nothing depends
 * on a third-party image host being reachable.
 */
export const DEFAULT_IMAGES = {
  brand: {
    logo: '/images/brand/logo.png',
    hero: '/images/brand/hero-portrait.jpg',
    aboutStudio: '/images/brand/about-studio.jpg',
    photographer: '/images/brand/photographer.jpg',
    captureEditorial: '/images/brand/capture-editorial.jpg',
  },
  services: {
    'Pre-Production': '/images/placeholder/service-pre-production.jpg',
    Production: '/images/placeholder/service-production.jpg',
    'Post-Production': '/images/placeholder/service-post-production.jpg',
    'Digital Marketing': '/images/placeholder/service-digital-marketing.jpg',
    'Brand Development': '/images/placeholder/service-brand-development.jpg',
    'Web Development': '/images/placeholder/service-web-development.jpg',
    'Mobile App Development': '/images/placeholder/service-mobile-app-development.jpg',
    'Consulting Services': '/images/placeholder/service-consulting-services.jpg',
  },
  videoTypes: {
    '01': '/images/placeholder/videotype-01.jpg',
    '02': '/images/placeholder/videotype-02.jpg',
    '03': '/images/placeholder/videotype-03.jpg',
    '04': '/images/placeholder/videotype-04.jpg',
    '05': '/images/placeholder/videotype-05.jpg',
    '06': '/images/placeholder/videotype-06.jpg',
    '07': '/images/placeholder/videotype-07.jpg',
    '08': '/images/placeholder/videotype-08.jpg',
    '09': '/images/placeholder/videotype-09.jpg',
    10: '/images/placeholder/videotype-10.jpg',
    11: '/images/placeholder/videotype-11.jpg',
    12: '/images/placeholder/videotype-12.jpg',
    13: '/images/placeholder/videotype-13.jpg',
    14: '/images/placeholder/videotype-14.jpg',
    15: '/images/placeholder/videotype-15.jpg',
  },
  projects: {
    1: '/images/placeholder/project-1.jpg',
    2: '/images/placeholder/project-2.jpg',
    3: '/images/placeholder/project-3.jpg',
    4: '/images/placeholder/project-4.jpg',
    5: '/images/placeholder/project-5.jpg',
    6: '/images/placeholder/project-6.jpg',
    7: '/images/placeholder/project-7.jpg',
    8: '/images/placeholder/project-8.jpg',
    9: '/images/placeholder/project-9.jpg',
  },
};

/**
 * Loads /images.json at runtime (from the public/ folder once deployed).
 * Lets whoever hosts the site swap out any image -- hero, service cards,
 * video-type thumbnails, project thumbnails -- by editing that one JSON
 * file (or pointing a key at an external URL) with no rebuild required.
 */
export function useSiteImages() {
  const [images, setImages] = useState(DEFAULT_IMAGES);

  useEffect(() => {
    let cancelled = false;

    fetch('/images.json', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error('images.json not found');
        return res.json();
      })
      .then((json) => {
        if (cancelled) return;
        setImages({
          brand: { ...DEFAULT_IMAGES.brand, ...(json.brand || {}) },
          services: { ...DEFAULT_IMAGES.services, ...(json.services || {}) },
          videoTypes: { ...DEFAULT_IMAGES.videoTypes, ...(json.videoTypes || {}) },
          projects: { ...DEFAULT_IMAGES.projects, ...(json.projects || {}) },
        });
      })
      .catch(() => {
        if (!cancelled) setImages(DEFAULT_IMAGES);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return images;
}
