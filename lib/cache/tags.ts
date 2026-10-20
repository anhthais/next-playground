export const catalogTag = 'catalog';
export const studioImageLibraryTag = 'studio:image-library';

export function categoryTag(slug: string) {
  return `category:${slug}`;
}

export function productTag(id: string) {
  return `product:${id}`;
}
