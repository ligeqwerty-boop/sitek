export type PhotoCategory = 'all' | 'studio' | 'city' | 'stories';

export type PhotoOrientation = 'vertical' | 'horizontal';

export type RowLayout = 'triptych' | 'diptych' | 'panorama';

export interface PhotoItem {
  id: string;
  number: string;
  src: string;
  alt: string;
  category: Exclude<PhotoCategory, 'all'>;
  categoryLabel: string;
  orientation: PhotoOrientation;
  /** Subtle edge crop for images that have thin white borders baked into the source file */
  trimEdge?: 'subtle' | 'medium';
  /** Focal point adjustment for vertical grid framing */
  objectPosition?: string;
}

export interface EditorialRow {
  id: string;
  category: Exclude<PhotoCategory, 'all'>;
  layout: RowLayout;
  photoIds: string[];
}
