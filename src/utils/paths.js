export function resolveRoutePath(url) {
  if (!url || url === '#') return '#';
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  const clean = url.replace(/^\.\//, '').replace(/^\//, '');
  return `/${clean}`;
}
