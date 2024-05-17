async function getAssetUrl({ fileId }) {
  const result = `${process.env.DIRECTUS_URL}/assets/${fileId}`;
  return result;
}

export default getAssetUrl;