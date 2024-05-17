import { readItems } from '@directus/sdk';
import directus from './directus';

async function getItems({ key, fields }) {
  const filter = {};

  if (key) {
    filter.key = {
      _eq: key
    };
  }

  if (Array.isArray(key)) {
    filter.key = {
      _in: key
    };
  }

  return directus.request(readItems(process.env.DIRECTUS_SITE_COLECTION || process.env.NEXT_PUBLIC_DIRECTUS_SITE_COLECTION, {
    filter,
    fields: fields || '*',
  }));
}

export default getItems;