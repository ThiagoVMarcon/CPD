import { readItems } from "@directus/sdk";
import directus from "./directus";

async function getItemsCollection({ key, fields }) {
  const filter = {};

  if (key) {
    filter.key = {
      _eq: key,
    };
  }

  if (Array.isArray(key)) {
    filter.key = {
      _in: key,
    };
  }

  const items = await directus.request(
    readItems(
      process.env.DIRECTUS_SITE_COLLECTION ||
        process.env.NEXT_PUBLIC_DIRECTUS_SITE_COLLECTION,
      {
        filter,
        fields: fields || "*",
      }
    )
  );

  const extractedFiles = items.map((item) => ({
    ...item,
    files: item.files.map((file, index) => ({
      fileUrl: `${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${file.directus_files_id.id}`,
      fileName: file.directus_files_id.title || "",
      fileDescription: file.directus_files_id.description || "",
      fileType: file.directus_files_id.type || "",
      fileTags: file.directus_files_id.tags || "",
      filePosition: index,
    })),
  }));

  return extractedFiles;
}

export default getItemsCollection;
