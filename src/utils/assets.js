export function resolveAssetUrl(assetPath) {
  if (!assetPath) {
    return `${import.meta.env.BASE_URL}images/signatureMen.jpeg`;
  }
  if (
    assetPath.startsWith('http://') ||
    assetPath.startsWith('https://') ||
    assetPath.startsWith('data:')
  ) {
    return assetPath;
  }
  const clean = assetPath.replace(/^\.\//, '').replace(/^\//, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}
