const API_BASE =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? '/api' : 'http://localhost:5000/api');

const BACKEND_ORIGIN = API_BASE.replace(/\/api\/?$/, '');

export function getImageSrc(imgPath) {
  if (!imgPath) return '/images/hero-banner.jpg';
  if (imgPath.startsWith('http://') || imgPath.startsWith('https://')) return imgPath;
  if (imgPath.startsWith('/uploads')) return `${BACKEND_ORIGIN}${imgPath}`;
  return imgPath;
}
