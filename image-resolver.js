const imageCache = new Map();

async function resolvePlaceImage(imageKey, placeName, locationName) {
  const cacheKey = `${locationName}|${placeName}`;

  if (imageCache.has(cacheKey)) {
    return imageCache.get(cacheKey);
  }

  if (typeof VERIFIED_IMAGES !== "undefined" && VERIFIED_IMAGES[imageKey]) {
    imageCache.set(cacheKey, VERIFIED_IMAGES[imageKey]);
    return VERIFIED_IMAGES[imageKey];
  }

  return null;
}
