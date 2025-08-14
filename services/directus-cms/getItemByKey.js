import { readItems } from "@directus/sdk";
import directus from "./directus";

async function getItemByKey({ key, fields }) {
  if (!key) {
    throw new Error("getItemByKey: 'key' é obrigatório");
  }

  const collectionName =
    process.env.DIRECTUS_SITE_COLLECTION ||
    process.env.NEXT_PUBLIC_DIRECTUS_SITE_COLLECTION;

  const items = await directus.request(
    readItems(collectionName, {
      filter: { key: { _eq: key } },
      fields: fields || "*",
      limit: 1,
    })
  );

  const item = items?.[0];
  if (!item) return null;

  const mappedFiles = (item.files || []).map((file, index) => ({
    fileUrl: `${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${file.directus_files_id.id}`,
    fileName: file.directus_files_id.title || "",
    fileDescription: file.directus_files_id.description || "",
    fileType: file.directus_files_id.type || "",
    fileTags: file.directus_files_id.tags || "",
    filePosition: index,
  }));

  return { ...item, files: mappedFiles };
}

export default getItemByKey;


