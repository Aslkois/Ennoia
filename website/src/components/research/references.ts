/** A cited work. Only real, checkable references: authors, title, year and a link. */
export interface Reference {
  id: string;
  authors: string;
  title: string;
  year: number;
  /** Venue or archive, such as "arXiv 1910.02054". */
  venue?: string;
  href: string;
}
