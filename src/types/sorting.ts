export interface SortingQuery<T extends string> {
  sortBy?: T;
  sortOrder?: "asc" | "desc";
}

export type SortOrder = "asc" | "desc";
