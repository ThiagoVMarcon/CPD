async function getAssetUrl({ fileId }) {
  const result = `${process.env.DIRECTUS_URL || process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${fileId}`;
  return result;
}

export default getAssetUrl;