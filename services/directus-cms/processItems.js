import extracFilesFromItems from "./extractFilesFromItems";
import getAssetUrl from "./getAssetUrl";

async function processItems(key, items) {
  const filteredItems = items.filter((item) => item.key === key);
  const files = extracFilesFromItems(filteredItems);
  const imagesContent = await Promise.all(files.map(async (item) => {
    const url = await getAssetUrl({ fileId: item.id });
    return {
      url,
      id: item.id,
      title: item.title,
      description: item.description,
      tags: item.tags,
    };
  }));
  return imagesContent;
};

export default processItems;