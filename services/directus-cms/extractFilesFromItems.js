
function extracFilesFromItems(itens) {
  const images = []
  itens.forEach(item => {
    if (item.files.length) {
      item.files.forEach(file => {
        images.push(file.directus_files_id);
      })
    }
  });
  return images;
}

export default extracFilesFromItems